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


  T.push({
    id: 'x18m3quadeqapp03',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const step = R.pick([1, 2]);
        const x = step === 1 ? R.int(6, 22) : R.int(4, 18);
        const y = x + step;
        const P = x * y;
        const typeStr = step === 1 ? '연속하는 두 자연수' : (x % 2 === 0 ? '연속하는 두 짝수' : '연속하는 두 홀수');
        const ask = R.int(0, 2);
        const askStr = ['이 두 수의 합을', '두 수 중 큰 수를', '두 수 중 작은 수를'][ask];
        const ans = [x + y, y, x][ask];
        return {
          question: `${typeStr}의 곱이 $${P}$일 때, ${askStr} 구하세요.`,
          answer: ans,
          solution: `작은 수를 $x$라 하면 $x(x+${step})=${P}$에서 $x^{2}+${step === 1 ? '' : '2'}x-${P}=0$, $(x-${x})(x+${y})=0$이다. $x>0$이므로 두 수는 $${x}$, ${H.m(y, '이고')} 구하는 값은 $${ans}$이다.`
        };
      } else if (mode === 1) {
        const step = R.pick([1, 2]);
        const x = step === 1 ? R.int(4, 16) : R.int(2, 14);
        const y = x + step;
        const S = x * x + y * y;
        const typeStr = step === 1 ? '연속하는 두 자연수' : (x % 2 === 0 ? '연속하는 두 짝수' : '연속하는 두 홀수');
        const ask = R.int(0, 2);
        const askStr = ['두 수의 합을', '두 수의 곱을', '두 수 중 큰 수를'][ask];
        const ans = [x + y, x * y, y][ask];
        return {
          question: `${typeStr}의 제곱의 합이 $${S}$일 때, ${askStr} 구하세요.`,
          answer: ans,
          solution: `작은 수를 $x$라 하면 $x^{2}+(x+${step})^{2}=${S}$에서 $x^{2}+${step === 1 ? '' : '2'}x-${x * y}=0$, $(x-${x})(x+${y})=0$이다. $x>0$이므로 두 수는 $${x}$, ${H.m(y, '이고')} 구하는 값은 $${ans}$이다.`
        };
      } else if (mode === 2) {
        const x = R.int(3, 14);
        const m = R.pick([2, 3]);
        const bigSq = (x + 2) * (x + 2);
        const prod = m * x * (x + 1);
        const diff = prod - bigSq;
        if (diff === 0) return this.gen(R);
        const cmp = diff > 0 ? `$${diff}$만큼 작다` : `$${-diff}$만큼 크다`;
        const ask = R.int(0, 2);
        const askStr = ['가장 작은 수를', '가장 큰 수를', '세 자연수의 합을'][ask];
        const ans = [x, x + 2, 3 * x + 3][ask];
        const aCoef = m - 1, bCoef = m - 4, cCoef = -4 - diff;
        const polyTex = H.poly([[aCoef, 'x^{2}'], [bCoef, 'x'], [cCoef, '']]);
        return {
          question: `연속하는 세 자연수에서 가장 큰 수의 제곱이 다른 두 수의 곱의 $${m}$배보다 ${cmp}고 할 때, ${askStr} 구하세요.`,
          answer: ans,
          solution: `가장 작은 수를 $x$라 하면 $(x+2)^{2}=${m}x(x+1)${H.sign(-diff)}$에서 $${polyTex}=0$이다. 이를 풀면 양의 정수 $x=${x}$이므로 세 자연수는 $${x}$, $${x + 1}$, ${H.m(x + 2, '이고')} 구하는 값은 $${ans}$이다.`
        };
      } else {
        const x = R.int(4, 15);
        const S = (x - 1) * (x - 1) + x * x + (x + 1) * (x + 1);
        const ask = R.int(0, 1);
        const askStr = ask === 0 ? '가운데 수를' : '세 자연수의 합을';
        const ans = ask === 0 ? x : 3 * x;
        return {
          question: `연속하는 세 자연수의 제곱의 합이 $${S}$일 때, ${askStr} 구하세요.`,
          answer: ans,
          solution: `세 자연수를 $x-1$, $x$, $x+1$이라 하면 $(x-1)^{2}+x^{2}+(x+1)^{2}=${S}$에서 $3x^{2}+2=${S}$, $x^{2}=${x * x}$이다. $x>0$이므로 $x=${x}$이고 구하는 값은 $${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'x18m3quadeqapp04',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const x = R.int(3, 18);
        const d = R.int(3, 15);
        const y = x + d;
        const P = x * y;
        const ask = R.int(0, 2);
        const askStr = ['이 두 자연수의 합을', '두 자연수 중 큰 수를', '두 자연수 중 작은 수를'][ask];
        const ans = [x + y, y, x][ask];
        return {
          question: `차가 $${d}$이고 곱이 $${P}$인 두 자연수가 있습니다. ${askStr} 구하세요.`,
          answer: ans,
          solution: `작은 수를 $x$라 하면 큰 수는 $x+${d}$이므로 $x(x+${d})=${P}$에서 $x^{2}+${d}x-${P}=0$, $(x-${x})(x+${y})=0$이다. $x>0$이므로 두 자연수는 $${x}$, ${H.m(y, '이고')} 구하는 값은 $${ans}$이다.`
        };
      } else if (mode === 1) {
        const x = R.int(3, 16);
        const y = x + R.int(2, 12);
        const S = x + y;
        const P = x * y;
        const ask = R.int(0, 2);
        const askStr = ['두 자연수의 차를', '두 자연수 중 큰 수를', '두 자연수의 제곱의 합을'][ask];
        const ans = [y - x, y, x * x + y * y][ask];
        return {
          question: `합이 $${S}$이고 곱이 $${P}$인 두 자연수가 있습니다. ${askStr} 구하세요.`,
          answer: ans,
          solution: `한 수를 $x$라 하면 다른 수는 $${S}-x$이므로 $x(${S}-x)=${P}$에서 $x^{2}-${S}x+${P}=0$, $(x-${x})(x-${y})=0$이다. 따라서 두 수는 $${x}$, ${H.m(y, '이고')} 구하는 값은 $${ans}$이다.`
        };
      } else if (mode === 2) {
        const x = R.int(3, 14);
        const d = R.int(2, 10);
        const y = x + d;
        const Q = x * x + y * y;
        const ask = R.int(0, 1);
        const askStr = ask === 0 ? '두 자연수의 곱을' : '두 자연수의 합을';
        const ans = ask === 0 ? x * y : x + y;
        return {
          question: `차가 $${d}$이고 제곱의 합이 $${Q}$인 두 자연수가 있습니다. ${askStr} 구하세요.`,
          answer: ans,
          solution: `작은 수를 $x$라 하면 $x^{2}+(x+${d})^{2}=${Q}$에서 $2x^{2}+${2 * d}x-${Q - d * d}=0$, $x^{2}+${d}x-${x * y}=0$이다. $x>0$이므로 두 자연수는 $${x}$, ${H.m(y, '이고')} 구하는 값은 $${ans}$이다.`
        };
      } else {
        const x = R.int(4, 18);
        const k = R.int(2, 8);
        const c = x * x - k * x;
        const cmp = c > 0 ? `$${c}$만큼 큽니다` : `$${-c}$만큼 작습니다`;
        return {
          question: `어떤 자연수의 제곱은 그 자연수의 $${k}$배보다 ${cmp}. 이 자연수를 구하세요.`,
          answer: x,
          solution: `어떤 자연수를 $x$라 하면 $x^{2}=${k}x${H.sign(c)}$에서 $x^{2}-${k}x${H.sign(-c)}=0$, $(x-${x})(x+${x - k})=0$이다. $x$는 자연수이므로 $${x}$이다.`
        };
      }
    }
  });


  ;


  ;


  ;


  ;

  return {
    unit: 'm3_quadeqapp',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["x18m3quadeqapp03","x18m3quadeqapp04"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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


  ;


  T.push({
    id: 'm3quadeqappa5903',
    gen(R) {
      const p = R.int(1, 9), s = R.pick([-1, 1]);
      const rads = [
        [1, 2], [1, 3], [1, 5], [1, 6], [1, 7], [1, 10], [1, 11],
        [2, 2], [2, 3], [2, 5], [2, 7], [3, 2], [3, 3], [4, 3]
      ];
      const [q, d] = R.pick(rads);
      const inside = R.int(0, 1) === 1 && q > 1;
      const radGiven = inside ? `\\sqrt{${q * q * d}}` : (q === 1 ? `\\sqrt{${d}}` : `${q}\\sqrt{${d}}`);
      const radSimp = q === 1 ? `\\sqrt{${d}}` : `${q}\\sqrt{${d}}`;
      const given = `${p}${s === 1 ? '+' : '-'}${radGiven}`;
      const ans = `$${p}${s === 1 ? '-' : '+'}${radSimp}$`;
      const w = [
        `$${p}${s === 1 ? '+' : '-'}${radSimp}$`,
        `$-${p}${s === 1 ? '-' : '+'}${radSimp}$`,
        `$-${p}${s === 1 ? '+' : '-'}${radSimp}$`,
        `$${p + 1}${s === 1 ? '-' : '+'}${radSimp}$`,
        `$${p}${s === 1 ? '-' : '+'}\\sqrt{${d + 1}}$`,
        `$-${p + 1}${s === 1 ? '-' : '+'}${radSimp}$`
      ];
      const ch = H.choices(R, ans, w);
      const question = `이차방정식 $ax^{2}+bx+c=0$의 한 근이 ${H.m(given)}일 때, 다른 한 근을 고르세요. (단, $a$, $b$, $c$는 유리수이다.)`;
      const solution = `계수가 유리수인 이차방정식의 한 근이 $${given}${inside ? '=' + p + (s === 1 ? '+' : '-') + radSimp : ''}$이면 다른 한 근은 ${ans}이다.`;
      return { question, choices: ch.choices, answer: ch.answer, solution };
    }
  });


  ;


  T.push({
    id: 'm3quadeqappa5905',
    gen(R) {
      const small = R.int(3, 18), diff = R.int(2, 15), big = small + diff;
      const prod = small * big;
      const askBig = R.int(0, 1) === 1;
      const ans = askBig ? big : small;
      const target = askBig ? '큰 수' : '작은 수';
      const question = `차가 ${H.m(diff, '이고')} 곱이 ${H.m(prod)}인 두 자연수 중 ${target}를 구하세요.`;
      const solution = `작은 수를 $x$라 하면 큰 수는 $x+${diff}$이므로 $x(x+${diff})=${prod}$, $x^{2}+${diff}x-${prod}=0$, $(x+${big})(x-${small})=0$이다. $x>0$이므로 $x=${small}$이고 두 자연수는 $${small}$, $${big}$이다. 따라서 ${target}는 $${ans}$이다.`;
      return { question, answer: ans, solution };
    }
  });


  ;


  T.push({
    id: 'm3quadeqappa5907',
    gen(R) {
      const n = R.int(3, 20), m = n + 1, sqSum = n * n + m * m, half = (sqSum - 1) / 2;
      const askBig = R.int(0, 1) === 1;
      const ans = askBig ? m : n;
      const target = askBig ? '큰 수' : '작은 수';
      const question = `연속하는 두 자연수의 제곱의 합이 ${H.m(sqSum)}일 때, 두 자연수 중 ${target}를 구하세요.`;
      const solution = `연속하는 두 자연수를 $x$, $x+1$이라 하면 $x^{2}+(x+1)^{2}=${sqSum}$에서 $x^{2}+x-${half}=0$, $(x+${m})(x-${n})=0$이다. $x$는 자연수이므로 $x=${n}$이고 두 자연수는 $${n}$, $${m}$이다. 따라서 ${target}는 $${ans}$이다.`;
      return { question, answer: ans, solution };
    }
  });


  T.push({
    id: 'm3quadeqappa5908',
    gen(R) {
      const n = R.int(3, 18), k = R.pick([2, 3]);
      const bigSq = (n + 2) * (n + 2), otherProd = n * (n + 1);
      const diff = k * otherProd - bigSq;
      const cmp = diff >= 0 ? `${H.m(diff, '만큼')} 작다고` : `${H.m(-diff, '만큼')} 크다고`;
      const A = k - 1, B = k - 4, C = -(4 + diff);
      const eq = H.poly([[A, 'x^{2}'], [B, 'x'], [C, '']]) + '=0';
      const question = `연속하는 세 자연수가 있습니다. 가장 큰 자연수의 제곱이 다른 두 수의 곱의 $${k}$배보다 ${cmp} 할 때, 이 세 자연수 중 가장 작은 수를 구하세요.`;
      const solution = `가장 작은 자연수를 $x$라 하면 세 자연수는 $x$, $x+1$, $x+2$이므로 $(x+2)^{2}=${k}x(x+1)${diff === 0 ? '' : H.sign(-diff)}$이다. 정리하면 $${eq}$이고 $x$는 자연수이므로 $x=${n}$이다.`;
      return { question, answer: n, solution };
    }
  });


  ;

  return {
    unit: 'm3_quadeqapp',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m3quadeqappa5903","m3quadeqappa5905","m3quadeqappa5907","m3quadeqappa5908"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  const S_DIST = [
    ['아이스크림', '개', '학생', '명'], ['초콜릿', '개', '친구', '명'], ['귤', '개', '학생', '명'], ['공책', '권', '학생', '명'], ['문화상품권', '장', '청취자', '명'],
    ['연필', '자루', '학생', '명'], ['사과', '개', '학생', '명'], ['사탕', '개', '어린이', '명'], ['지우개', '개', '학생', '명'], ['볼펜', '자루', '회원', '명'],
    ['쿠키', '개', '친구', '명'], ['도넛', '개', '학생', '명'], ['마카롱', '개', '친구', '명'], ['스티커', '장', '어린이', '명'], ['색연필', '자루', '학생', '명'],
    ['젤리', '개', '친구', '명'], ['배', '개', '이웃', '명'], ['감', '개', '학생', '명'], ['밤', '개', '친구', '명'], ['호두', '개', '회원', '명'],
    ['책갈피', '개', '학생', '명'], ['엽서', '장', '참가자', '명'], ['풍선', '개', '어린이', '명'], ['비타민', '정', '회원', '명'], ['음료수', '병', '선수', '명'],
    ['수건', '장', '참가자', '명'], ['배지', '개', '부원', '명'], ['형광펜', '자루', '학생', '명'], ['떡', '개', '이웃', '명'], ['빵', '개', '봉사자', '명'],
    ['요구르트', '병', '어린이', '명'], ['우유', '팩', '학생', '명'], ['주스', '캔', '참가자', '명'], ['만두', '개', '부원', '명'], ['김밥', '줄', '선수', '명']
  ];

  ;

  const S_CIRC = [
    '원', '원 모양의 화단', '원 모양의 연못', '원 모양의 잔디밭', '원 모양의 광장',
    '원 모양의 피자', '원 모양의 식탁보', '원 모양의 시계판', '원 모양의 방석', '원 모양의 거울',
    '원 모양의 쟁반', '원 모양의 매트', '원 모양의 무대', '원 모양의 분수대', '원 모양의 수영장',
    '원 모양의 꽃밭', '원 모양의 표적판', '원 모양의 냄비 받침', '원 모양의 코스터', '원 모양의 러그',
    '원 모양의 모래터', '원 모양의 스케이트장', '원 모양의 돔 바닥', '원 모양의 천막 바닥', '원 모양의 공원',
    '원 모양의 호수', '원 모양의 정원', '원 모양의 타일', '원 모양의 간판', '원 모양의 접시',
    '원 모양의 뚜껑', '원 모양의 바퀴 단면', '원 모양의 패드', '원 모양의 원판', '원 모양의 쉼터'
  ];

  const S_RECT = [
    ['꽃밭', 'm'], ['정사각형', 'cm'], ['텃밭', 'm'], ['잔디밭', 'm'], ['화단', 'm'],
    ['색종이', 'cm'], ['도화지', 'cm'], ['주차장', 'm'], ['운동장', 'm'], ['마당', 'm'],
    ['타일', 'cm'], ['나무판', 'cm'], ['유리판', 'cm'], ['철판', 'cm'], ['아크릴판', 'cm'],
    ['천 조각', 'cm'], ['가죽 조각', 'cm'], ['고무판', 'cm'], ['골판지', 'cm'], ['우드락', 'cm'],
    ['배구 코트', 'm'], ['모래사장', 'm'], ['쉼터', 'm'], ['바닥재', 'cm'], ['벽지', 'cm'],
    ['포스터 용지', 'cm'], ['캔버스', 'cm'], ['식탁 매트', 'cm'], ['손수건', 'cm'], ['방석 커버', 'cm'],
    ['농장 부지', 'm'], ['온실 바닥', 'm'], ['창고 바닥', 'm'], ['테라스', 'm'], ['평상', 'm']
  ];

  ;

  ;


  T.push({
    id: 'm3quadeqapp01',
    gen(R) {
      const mode = R.int(0, 2);
      const target = R.int(0, 2);
      let a, b, c, D;
      if (target === 1) {
        const p = R.int(1, 3), q = R.nz(-5, 5);
        a = p * p; b = 2 * p * q; c = q * q; D = 0;
      } else {
        a = R.int(1, 5); b = R.nz(-10, 10);
        if (target === 2) {
          const maxC = Math.floor((b * b - 1) / (4 * a));
          c = R.int(-6, Math.min(6, maxC));
          if (c === 0) c = -1;
        } else {
          const minC = Math.floor(b * b / (4 * a)) + 1;
          c = R.int(Math.max(1, minC), Math.max(1, minC) + 5);
        }
        D = b * b - 4 * a * c;
      }
      const cnt = D > 0 ? 2 : D === 0 ? 1 : 0;
      const eq = `${H.poly([[a, 'x^{2}'], [b, 'x'], [c, '']])}=0`;

      if (mode === 0) {
        const ans = D + cnt;
        return {
          question: `다음은 이차방정식 $${eq}$의 서로 다른 근의 개수를 구하는 과정입니다. $b^{2}-4ac$의 값을 $A$, 서로 다른 근의 개수를 $B$라 할 때, $A+B$의 값을 구하세요.\n방정식: $${eq}$`,
          answer: ans,
          solution: `이차방정식 $${eq}$에서 $a=${a}$, $b=${b}$, $c=${c}$이므로 $A=b^{2}-4ac=${H.par(b)}^{2}-4\\times${a}\\times${H.par(c)}=${D}$이다. 따라서 서로 다른 근의 개수는 $B=${cnt}$이므로 $A+B=${D}+${cnt}=${ans}$이다.`
        };
      }
      const qTxt = mode === 1
        ? `이차방정식 $${eq}$의 서로 다른 근의 개수를 구하세요.`
        : `이차방정식 $${eq}$은 몇 개의 서로 다른 근을 갖는지 구하세요.`;
      return {
        question: qTxt,
        answer: cnt,
        solution: `$b^{2}-4ac=${H.par(b)}^{2}-4\\times${a}\\times${H.par(c)}=${D}${D > 0 ? '>0' : D === 0 ? '=0' : '<0'}$이므로 서로 다른 근의 개수는 $${cnt}$이다.`
      };
    }
  });


  ;


  ;


  T.push({
    id: 'm3quadeqapp04',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const r1 = R.nz(-8, 8);
        let r2 = R.nz(-8, 8);
        if (r2 === r1) r2 = r1 + 1 || 2;
        const a = -(r1 + r2), b = r1 * r2;
        const ans = a + b;
        return {
          question: `두 수 $${r1}$, ${H.m(r2, '을를')} 근으로 하는 $x$에 대한 이차방정식을 $x^{2}+ax+b=0$의 꼴로 나타낼 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하세요.`,
          answer: ans,
          solution: `두 근이 $${r1}$, $${r2}$이고 $x^{2}$의 계수가 $1$인 이차방정식은 $(x${H.sign(-r1)})(x${H.sign(-r2)})=0$, 즉 $${H.poly([[1, 'x^{2}'], [a, 'x'], [b, '']])}=0$이다. 따라서 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`
        };
      }
      if (mode === 1) {
        const r1 = R.nz(-5, 5);
        const d = R.pick([2, 3, 4]);
        const n = R.pick(d === 2 ? [-3, -1, 1, 3] : d === 3 ? [-4, -2, -1, 1, 2, 4] : [-3, -1, 1, 3]);
        const aNum = -(r1 * d + n), bNum = r1 * n;
        const eqAns = `$${H.poly([[1, 'x^{2}'], [[aNum, d], 'x'], [[bNum, d], '']])}=0$`;
        const w = [
          `$${H.poly([[1, 'x^{2}'], [[-aNum, d], 'x'], [[bNum, d], '']])}=0$`,
          `$${H.poly([[1, 'x^{2}'], [[aNum, d], 'x'], [[-bNum, d], '']])}=0$`,
          `$${H.poly([[1, 'x^{2}'], [[-aNum, d], 'x'], [[-bNum, d], '']])}=0$`,
          `$${H.poly([[1, 'x^{2}'], [aNum, 'x'], [bNum, '']])}=0$`,
          `$${H.poly([[1, 'x^{2}'], [-aNum, 'x'], [bNum, '']])}=0$`
        ];
        const ch = H.choices(R, eqAns, w);
        return {
          question: `두 수 $${r1}$, ${H.m(H.frac(n, d), '을를')} 근으로 하는 $x$에 대한 이차방정식을 $x^{2}+ax+b=0$의 꼴로 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `구하는 이차방정식은 $(x${H.sign(-r1)})\\left(x${n > 0 ? '-' : '+'}${H.frac(Math.abs(n), d)}\\right)=0$이므로 전개하면 ${eqAns}이다.`
        };
      }
      if (mode === 2) {
        const k = R.int(2, 5);
        const r1 = R.nz(-7, 7);
        let r2 = R.nz(-7, 7);
        if (r2 === r1) r2 = r1 + 1 || 2;
        const B = -k * (r1 + r2), C = k * r1 * r2;
        const ans = k + B + C;
        return {
          question: `두 근이 $${r1}$, $${r2}$이고 $x^{2}$의 계수가 $${k}$인 이차방정식을 $ax^{2}+bx+c=0$의 꼴로 나타낼 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하세요.`,
          answer: ans,
          solution: `구하는 이차방정식은 $${k}(x${H.sign(-r1)})(x${H.sign(-r2)})=0$에서 $${H.poly([[k, 'x^{2}'], [B, 'x'], [C, '']])}=0$이다. 따라서 $a=${k}$, $b=${B}$, $c=${C}$이므로 $a+b+c=${ans}$이다.`
        };
      }
      const sub = R.int(0, 1);
      if (sub === 0) {
        const k = R.pick([1, 1, 2, 3, 4]);
        const r = R.nz(-9, 9);
        const B = -2 * k * r, C = k * r * r;
        const ans = B + C;
        return {
          question: `$x=${r}$${H.josa(r, '을를')} 중근으로 갖고 $x^{2}$의 계수가 $${k}$인 이차방정식을 $${k === 1 ? '' : k}x^{2}+bx+c=0$의 꼴로 나타낼 때, 상수 $b$, $c$에 대하여 $b+c$의 값을 구하세요.`,
          answer: ans,
          solution: `$x=${r}$${H.josa(r, '을를')} 중근으로 갖고 $x^{2}$의 계수가 $${k}$인 이차방정식은 $${k === 1 ? '' : k}(x${H.sign(-r)})^{2}=0$, 즉 $${H.poly([[k, 'x^{2}'], [B, 'x'], [C, '']])}=0$이다. 따라서 $b=${B}$, $c=${C}$이므로 $b+c=${ans}$이다.`
        };
      }
      const d = R.pick([2, 3, 4]);
      const k = d * d;
      const n = R.pick(d === 2 ? [-3, -1, 1, 3] : d === 3 ? [-4, -2, -1, 1, 2, 4] : [-3, -1, 1, 3]);
      const B = -2 * d * n, C = n * n;
      const ans = k + B + C;
      return {
        question: `중근이 $${H.frac(n, d)}$이고 $x^{2}$의 계수가 $${k}$인 $x$에 대한 이차방정식을 $ax^{2}+bx+c=0$의 꼴로 나타낼 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하세요.`,
        answer: ans,
        solution: `구하는 이차방정식은 $${k}\\left(x${n > 0 ? '-' : '+'}${H.frac(Math.abs(n), d)}\\right)^{2}=0$, 즉 $${H.poly([[k, 'x^{2}'], [B, 'x'], [C, '']])}=0$이다. 따라서 $a=${k}$, $b=${B}$, $c=${C}$이므로 $a+b+c=${ans}$이다.`
      };
    }
  });


  T.push({
    id: 'm3quadeqapp05',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const diff = R.int(2, 8);
        const r1 = R.nz(-7, 6);
        const r2 = r1 + diff;
        const b = -(r1 + r2);
        const shift = R.int(-3, 3);
        const m = r1 * r2 - shift;
        const cStr = `+m${shift ? H.sign(shift) : ''}`;
        const eq = `${H.poly([[1, 'x^{2}'], [b, 'x']])}${cStr}=0`;
        return {
          question: `이차방정식 $${eq}$의 두 근의 차가 $${diff}$일 때, 상수 $m$의 값을 구하세요.`,
          answer: m,
          solution: `두 근을 $\\alpha$, $\\alpha+${diff}$라 하면 두 근의 합이 $${-b}$이므로 $\\alpha+(\\alpha+${diff})=${-b}$에서 $\\alpha=${r1}$이다. 따라서 두 근은 $${r1}$, $${r2}$이고 두 근의 곱은 $m${shift ? H.sign(shift) : ''}=${r1 * r2}$이므로 $m=${m}$이다.`
        };
      }
      if (mode === 1) {
        const a = R.pick([2, 3]);
        const diff = R.int(1, 5);
        const n1 = R.nz(-5, 4);
        const n2 = n1 + a * diff;
        const b = -(n1 + n2);
        const mNum = n1 * n2, mDen = a;
        const eq = `${H.poly([[a, 'x^{2}'], [b, 'x']])}+m=0`;
        if (mNum % mDen === 0) {
          const ans = mNum / mDen;
          return {
            question: `이차방정식 $${eq}$의 두 근의 차가 $${diff}$일 때, 상수 $m$의 값을 구하세요.`,
            answer: ans,
            solution: `두 근을 $\\alpha$, $\\alpha+${diff}$라 하면 두 근의 합은 $2\\alpha+${diff}=${H.frac(-b, a)}$이므로 $\\alpha=${H.frac(n1, a)}$이다. 두 근의 곱은 $${H.frac(n1, a)}\\times${H.frac(n2, a)}=\\frac{m}{${a}}$이므로 $m=${ans}$이다.`
          };
        }
        const ansStr = `$${H.frac(mNum, mDen)}$`;
        const w = [
          `$${H.frac(-mNum, mDen)}$`, `$${H.frac(mNum, mDen * a)}$`, `$${H.frac(-mNum, mDen * a)}$`,
          `$${mNum}$`, `$-${mNum}$`, `$${H.frac(mNum + mDen, mDen)}$`, `$${H.frac(mNum - mDen, mDen)}$`
        ];
        const ch = H.choices(R, ansStr, w);
        return {
          question: `이차방정식 $${eq}$의 두 근의 차가 $${diff}$일 때, 상수 $m$의 값을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `두 근을 $\\alpha$, $\\alpha+${diff}$라 하면 두 근의 합은 $2\\alpha+${diff}=${H.frac(-b, a)}$에서 $\\alpha=${H.frac(n1, a)}$이다. 두 근의 곱은 $\\frac{m}{${a}}=${H.frac(mNum, a * a)}$이므로 $m=${H.frac(mNum, mDen)}$이다.`
        };
      }
      if (mode === 2) {
        const [p, q] = R.pick([[1, 2], [1, 3], [1, 4], [2, 3], [2, 5], [3, 4], [3, 5], [5, 7]]);
        const a = R.pick([1, 1, 2, 3]);
        const k = R.nz(-3, 3);
        const b = -a * (p + q) * k;
        const m = a * p * q * k * k;
        const eq = `${H.poly([[a, 'x^{2}'], [b, 'x']])}+m=0`;
        return {
          question: `이차방정식 $${eq}$의 두 근의 비가 $${p}:${q}$일 때, 상수 $m$의 값을 구하세요.`,
          answer: m,
          solution: `두 근을 $${p}\\alpha$, $${q}\\alpha$라 하면 두 근의 합은 $${p + q}\\alpha=${H.frac(-b, a)}$이므로 $\\alpha=${k}$이다. 따라서 두 근은 $${p * k}$, $${q * k}$이고 두 근의 곱은 $\\frac{m}{${a}}=${p * q * k * k}$이므로 $m=${m}$이다.`
        };
      }
      const [p, q] = R.pick([[1, 2], [1, 3], [2, 3], [3, 4], [3, 5], [2, 5]]);
      const k = R.int(1, 4);
      const c = p * q * k * k;
      const m = (p + q) * k;
      const signM = R.pick([1, -1]);
      const eq = `x^{2}${signM > 0 ? '+m' : '-m'}x+${c}=0`;
      return {
        question: `이차방정식 $${eq}$의 두 근의 비가 $${p}:${q}$가 되는 양수 $m$의 값을 구하세요.`,
        answer: m,
        solution: `두 근을 $${p}\\alpha$, $${q}\\alpha$라 하면 두 근의 곱은 $${p * q}\\alpha^{2}=${c}$에서 $\\alpha=\\pm ${k}$이다. $m>0$이므로 두 근의 합에서 $m=${p + q}\\times${k}=${m}$이다.`
      };
    }
  });


  ;


  T.push({
    id: 'm3quadeqapp07',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const x = R.int(3, 18);
        const d = R.int(2, 14);
        const y = x + d;
        const P = x * y;
        const askBig = R.int(0, 1);
        const ans = askBig ? y : x;
        return {
          question: `차가 $${d}$이고 곱이 $${P}$인 두 자연수 중 ${askBig ? '큰' : '작은'} 수를 구하세요.`,
          answer: ans,
          solution: `작은 수를 $x$라 하면 큰 수는 $x+${d}$이므로 $x(x+${d})=${P}$에서 $x^{2}+${d}x-${P}=0$, $(x+${y})(x-${x})=0$이다. $x>0$이므로 두 자연수는 $${x}$, $${y}$이고 ${askBig ? '큰' : '작은'} 수는 $${ans}$이다.`
        };
      }
      if (mode === 1) {
        const x = R.int(5, 22);
        const P = x * (x + 1);
        const askSum = R.int(0, 1);
        const ans = askSum ? 2 * x + 1 : x;
        return {
          question: `연속하는 두 자연수의 곱이 $${P}$일 때, 이 두 자연수${askSum ? '의 합을' : ' 중 작은 수를'} 구하세요.`,
          answer: ans,
          solution: `연속하는 두 자연수를 $x$, $x+1$이라 하면 $x(x+1)=${P}$에서 $x^{2}+x-${P}=0$, $(x+${x + 1})(x-${x})=0$이다. $x$는 자연수이므로 두 자연수는 $${x}$, $${x + 1}$이고 구하는 값은 $${ans}$이다.`
        };
      }
      if (mode === 2) {
        const x = R.int(3, 16);
        const S = x * x + (x + 1) * (x + 1);
        const askBig = R.int(0, 1);
        const ans = askBig ? x + 1 : x;
        return {
          question: `연속하는 두 자연수의 제곱의 합이 $${S}$일 때, 두 자연수 중 ${askBig ? '큰' : '작은'} 수를 구하세요.`,
          answer: ans,
          solution: `연속하는 두 자연수를 $x$, $x+1$이라 하면 $x^{2}+(x+1)^{2}=${S}$에서 $2x^{2}+2x-${S - 1}=0$, $x^{2}+x-${(S - 1) / 2}=0$이므로 $(x+${x + 1})(x-${x})=0$이다. $x$는 자연수이므로 $x=${x}$이고 ${askBig ? '큰' : '작은'} 수는 $${ans}$이다.`
        };
      }
      const k = R.pick([2, 3]);
      const x = R.int(3, 15);
      const diff = k * x * (x + 1) - (x + 2) * (x + 2);
      const cmpStr = diff >= 0 ? `$${diff}$만큼 작다고` : `$${-diff}$만큼 크다고`;
      return {
        question: `연속하는 세 자연수가 있습니다. 가장 큰 자연수의 제곱이 다른 두 수의 곱의 $${k}$배보다 ${cmpStr} 할 때, 세 자연수 중 가장 작은 수를 구하세요.`,
        answer: x,
        solution: `연속하는 세 자연수를 $x$, $x+1$, $x+2$라 하면 $(x+2)^{2}=${k}x(x+1)${diff === 0 ? '' : H.sign(-diff)}에서 $${H.poly([[k - 1, 'x^{2}'], [k - 4, 'x'], [-4 - diff, '']])}=0$이다. $x$는 자연수이므로 가장 작은 수는 $x=${x}$이다.`
      };
    }
  });


  T.push({
    id: 'm3quadeqapp08',
    gen(R) {
      const sc = R.pick(S_DIST);
      const [item, iUnit, person, pUnit] = sc;
      const x = R.int(6, 18);
      const isMore = R.int(0, 1);
      const d = isMore ? R.int(1, 6) : R.int(1, x - 3);
      const perPerson = isMore ? x + d : x - d;
      const N = x * perPerson;
      const cmp = isMore ? `$${d}$만큼 많을 때` : `$${d}$만큼 적다고 할 때`;

      return {
        scene: item,
        question: `${item} $${N}$${H.m(iUnit, '을를')} 몇 명의 ${person}들에게 남김없이 똑같이 나누어 주려고 합니다. 한 사람에게 돌아가는 ${item}의 수가 전체 ${person}의 수보다 ${cmp}, ${person}의 수는 모두 몇 ${pUnit}인지 구하세요.`,
        answer: x,
        solution: `${person}의 수를 $x$라 하면 한 사람이 받는 ${item}의 수는 $x${H.sign(isMore ? d : -d)}$이므로 $x(x${H.sign(isMore ? d : -d)})=${N}$에서 $x^{2}${H.sign(isMore ? d : -d)}x-${N}=0$이다. $x>0$이므로 $x=${x}$이다.`
      };
    }
  });


  ;


  T.push({
    id: 'm3quadeqapp10',
    gen(R) {
      const sc = R.pick(S_CIRC);
      const r = R.int(2, 12);
      const x = R.int(1, 9);
      const isInc = R.int(0, 2) !== 0 || r <= 4;
      const ans = isInc ? x : R.int(1, r - 1);
      const dA = isInc ? (r + ans) * (r + ans) - r * r : r * r - (r - ans) * (r - ans);
      const unit = R.pick(['m', 'cm']);

      return {
        scene: sc,
        question: `반지름의 길이가 $${r}$${unit}인 ${sc}의 반지름의 길이를 $x$${unit}만큼 ${isInc ? '늘였더니' : '줄였더니'} 넓이가 $${dA}\\pi$${unit}$^{2}$만큼 ${isInc ? '넓어졌습니다' : '줄어들었습니다'}. $x$의 값을 구하세요.`,
        answer: ans,
        solution: `변화한 뒤의 반지름의 길이는 $(${r}${isInc ? '+' : '-'}x)$${unit}이므로 $\\pi(${r}${isInc ? '+' : '-'}x)^{2}${isInc ? '-' : '+'}\\pi\\times${r}^{2}=${isInc ? '' : '-'}${dA}\\pi$에서 $x^{2}${isInc ? '+' : '-'}${2 * r}x-${dA}=0$이다. $x>0$이므로 $x=${ans}$이다.`
      };
    }
  });


  T.push({
    id: 'm3quadeqapp11',
    gen(R) {
      const [item, unit] = R.pick(S_RECT);
      const x = R.int(4, 16);
      const mode = R.int(0, 1);
      let a, b;
      if (mode === 0) {
        a = R.int(1, x - 2);
        b = R.int(1, 9);
      } else {
        a = R.int(1, x - 2);
        b = a;
      }
      const swap = R.int(0, 1);
      const d1 = swap ? b : -a;
      const d2 = swap ? -a : b;
      const A = (x + d1) * (x + d2);
      const str1 = d1 > 0 ? `$${d1}$${unit}만큼 늘이고` : `$${-d1}$${unit}만큼 줄이고`;
      const str2 = d2 > 0 ? `$${d2}$${unit}만큼 늘였더니` : `$${-d2}$${unit}만큼 줄였더니`;

      return {
        scene: item,
        question: `정사각형 모양의 ${item}에서 가로의 길이를 ${str1} 세로의 길이를 ${str2} 넓이가 $${A}$${unit}$^{2}$인 직사각형이 되었습니다. 처음 정사각형 모양의 ${item}의 한 변의 길이는 몇 ${unit}인지 구하세요.`,
        answer: x,
        solution: `처음 정사각형의 한 변의 길이를 $x$${unit}라 하면 $(x${H.sign(d1)})(x${H.sign(d2)})=${A}$에서 $${H.poly([[1, 'x^{2}'], [d1 + d2, 'x'], [d1 * d2 - A, '']])}=0$이다. $x>${a}$이므로 $x=${x}$이다.`
      };
    }
  });


  ;


  ;


  ;

  return {
    unit: 'm3_quadeqapp',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m3quadeqapp01","m3quadeqapp04","m3quadeqapp10","m3quadeqapp11"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);


/*F1_LINKED*/;(function(R0,H){const keep=new Set(["f1_91_04_02_m3_f3a_u2_2_1_001", "f1_91_04_02_m3_f3a_u2_2_1_007", "f1_91_04_02_m3_f3a_u2_2_1_009", "f1_91_04_02_m3_f3a_u2_2_1_017", "f1_91_04_02_m3_f3a_u2_2_1_018", "f1_91_04_02_m3_f3a_u2_2_1_019", "f1_91_04_02_m3_f3a_u2_2_1_020", "f1_91_04_02_m3_f3a_u2_2_2_007", "f1_91_04_02_m3_f3a_u2_2_2_008", "f1_91_04_02_m3_f3a_u2_2_2_009", "f1_91_04_02_m3_f3a_u2_2_2_016", "f1_91_04_02_m3_f3a_u2_2_2_017", "f1_91_04_02_m3_f3a_u2_2_2_019", "f1_91_04_02_m3_f3a_u2_2_3_001", "f1_91_04_02_m3_f3a_u2_2_3_009", "f1_91_04_02_m3_f3a_u2_2_3_016", "f1_91_04_02_m3_f3a_u2_2_3_018", "f1_91_04_02_m3_f3b_u2_2_1_009", "f1_91_04_02_m3_f3b_u2_2_1_018", "f1_91_04_02_m3_f3b_u2_2_2_016", "f1_91_04_02_m3_f3b_u2_2_3_016", "f1_91_04_02_m3_f3b_u2_2_3_018", "f1_91_04_02_m3_f3b_u2_2_3_019", "f1_91_04_02_m3_f3c_u3_1_3_013", "f1_91_04_02_m3_f3d_u2_2_1_001", "f1_91_04_02_m3_f3d_u2_2_1_016", "f1_91_04_02_m3_f3d_u2_2_1_018", "f1_91_04_02_m3_f3d_u2_2_2_017", "f1_91_04_02_m3_f3d_u2_2_2_020", "f1_91_04_02_m3_f3d_u2_2_3_016", "f1_91_04_02_m3_f3d_u2_2_3_017", "f1_91_04_02_m3_f3d_u2_2_3_018", "f1_91_04_02_m3_f3e_u2_2_1_016", "f1_91_04_02_m3_f3e_u2_2_1_018", "f1_91_04_02_m3_f3e_u2_2_2_017", "f1_91_04_02_m3_f3e_u2_2_2_018", "f1_91_04_02_m3_f3e_u2_2_2_019", "f1_91_04_02_m3_f3e_u2_2_3_001", "f1_91_04_02_m3_f3e_u2_2_3_017", "f1_91_04_02_m3_f3e_u2_2_3_018", "f1_91_04_02_m3_f3f_u2_2_1_001", "f1_91_04_02_m3_f3f_u2_2_1_011", "f1_91_04_02_m3_f3f_u2_2_1_015", "f1_91_04_02_m3_f3f_u2_2_1_019", "f1_91_04_02_m3_f3f_u2_2_2_001", "f1_91_04_02_m3_f3f_u2_2_2_014", "f1_91_04_02_m3_f3f_u2_2_2_015", "f1_91_04_02_m3_f3f_u2_2_2_018", "f1_91_04_02_m3_f3f_u2_2_2_019", "f1_91_04_02_m3_f3f_u2_2_3_007", "f1_91_04_02_m3_f3f_u2_2_3_011", "f1_91_04_02_m3_f3g_u3_1_1_017", "f1_91_04_02_m3_f3g_u3_1_1_018", "f1_91_04_02_m3_f3g_u3_1_1_019", "f1_91_04_02_m3_f3g_u3_1_1_020", "f1_91_04_02_m3_f3g_u3_1_2_015", "f1_91_04_02_m3_f3g_u3_1_2_017", "f1_91_04_02_m3_f3g_u3_1_2_019", "f1_91_04_02_m3_f3g_u3_1_2_020", "f1_91_04_02_m3_f3g_u3_1_3_020", "f1_91_04_02_m3_f3h_u2_2_1_015", "f1_91_04_02_m3_f3h_u2_2_1_016", "f1_91_04_02_m3_f3h_u2_2_1_019", "f1_91_04_02_m3_f3h_u2_2_2_015", "f1_91_04_02_m3_f3h_u2_2_2_016", "f1_91_04_02_m3_f3h_u2_2_2_017", "f1_91_04_02_m3_f3h_u2_2_2_018", "f1_91_04_02_m3_f3h_u2_2_3_006", "f1_91_04_02_m3_f3h_u2_2_3_015", "f1_91_04_02_m3_f3i_u3_1_1_001", "f1_91_04_02_m3_f3i_u3_1_1_014", "f1_91_04_02_m3_f3i_u3_1_1_015", "f1_91_04_02_m3_f3i_u3_1_1_017", "f1_91_04_02_m3_f3i_u3_1_1_018", "f1_91_04_02_m3_f3i_u3_1_2_014", "f1_91_04_02_m3_f3i_u3_1_2_018", "f1_91_04_02_m3_f3i_u3_1_2_019", "f1_91_04_02_m3_f3i_u3_1_2_020", "f1_91_04_02_m3_f3i_u3_1_3_014", "f1_91_04_02_m3_f3i_u3_1_3_015", "f1_91_04_02_m3_f3j_u2_2_1_016", "f1_91_04_02_m3_f3j_u2_2_1_018", "f1_91_04_02_m3_f3j_u2_2_1_019", "f1_91_04_02_m3_f3j_u2_2_2_015", "f1_91_04_02_m3_f3j_u2_2_2_017"]);const R=g=>{g.types=g.types.filter(t=>keep.has(t.id));if(g.types.length)R0(g)};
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
"f1_91_04_02_m3_f3a_u2_2_1_001":function() {
  const _l_res = (function() {
  const c1 = randInt(2, 6), c2 = randInt(2, 5), c3 = randInt(1, 5), c4 = randInt(1, 4);
  const poolT = [
    `${c1}x^{2}=x^{2}+${c2}`,
    `x(x-${c3})=${c4}`,
    `${c1}x^{2}-${c2}x=0`,
    `(x+${c3})^{2}=2x`
  ];
  const poolF = [
    `${c1}-x^{3}=x^{2}`,
    `x^{2}+${c3}=x^{2}+x`,
    `x^{2}-${c2}x=x^{2}+1`,
    `(x+${c3})(x-1)=x^{2}`,
    `\\dfrac{1}{x^{2}}+x=${c2}`
  ];
  const k = pick([2, 3]);
  const chosenT = shuffle(poolT).slice(0, k);
  const chosenF = shuffle(poolF).slice(0, 5 - k);
  const all = shuffle(chosenT.map(s => ({ s, ok: true })).concat(chosenF.map(s => ({ s, ok: false }))));
  const marks = ['ㄱ.', 'ㄴ.', 'ㄷ.', 'ㄹ.', 'ㅁ.'];
  const listStr = all.map((o, i) => `${marks[i]} $${o.s}$`).join(' ');
  const ansMarks = all.map((o, i) => o.ok ? marks[i][0] : null).filter(Boolean).join(', ');
  return {
    stem: `다음 $<$보기$>$에서 $x$에 대한 이차방정식인 것의 개수를 구하시오.\n$<$보기$>$ ${listStr}`,
    choices: [],
    answer: String(k),
    solution: `모두 좌변으로 이항하여 정리했을 때 $(x$에 대한 이차식$)=0$ 꼴이 되는 것은 ${ansMarks}의 ${k}개이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_1_007":function() {
  const _l_res = (function() {
  const w = pick([30, 40, 50, 60]);
  const a = randInt(3, Math.floor(w / 4) - 1);
  const b = w / 2 - a;
  const area = 2 * a * b;
  const mat = pick(['양철판', '철판', '알루미늄판', '함석판']);
  const fig = (() => {
    const W = 280, H = 135;
    let body = `<rect x="40" y="38" width="200" height="58" fill="none" stroke="#111" stroke-width="1.5"/>`;
    body += `<rect x="90" y="38" width="100" height="58" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>`;
    body += PT.line(90, 22, 90, 38, { dash: '3,2', sw: 1 });
    body += PT.line(190, 22, 190, 38, { dash: '3,2', sw: 1 });
    body += PT.text(65, 25, 'x cm', { fs: 11, col: '#dc2626' });
    body += PT.text(215, 25, 'x cm', { fs: 11, col: '#dc2626' });
    body += PT.line(40, 112, 240, 112, { sw: 1, col: '#555' });
    body += PT.text(140, 124, `${w} cm`, { fs: 12 });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 폭이 $${w}\\,\\mathrm{cm}$인 ${mat}의 양쪽을 같은 길이만큼 직각으로 접어 올려 단면의 색칠한 부분의 넓이가 $${area}\\,\\mathrm{cm}^{2}$가 되도록 물받이를 만들려고 한다. 이때 높이가 될 수 있는 값의 합은 몇 $\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(w / 2),
    solution: `높이를 $x\\,\\mathrm{cm}$라 하면 $x(${w}-2x)=${area}$, 즉 $2x^{2}-${w}x+${area}=0$이다.\n근과 계수의 관계(또는 두 근 $x=${a},\\,${b}$)에 의해 높이의 합은 $${a}+${b}=${w / 2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_1_009":function() {
  const _l_res = (function() {
  const row = randInt(6, 12);
  const col = row + randInt(3, 8);
  const sum = row + col, total = row * col;
  const name = pick(['수영이네', '민준이네', '서연이네', '지훈이네']);
  const place = pick(['강당', '체육관', '시청각실', '소극장']);
  return {
    stem: `${name} 학교에서는 행사를 준비하기 위해 ${place}에 직사각형 형태로 좌석을 배치하려고 한다. 세로줄의 수가 가로줄의 수보다 많고, 세로줄의 수와 가로줄의 수의 합이 $${sum}$이 되도록 $${total}$명의 좌석을 배치할 때, 가로줄의 수를 구하시오.`,
    choices: [],
    answer: String(row),
    solution: `가로줄의 수를 $x$라 하면 세로줄의 수는 ${sum}-x이다.\n$x(${sum}-x)=${total}$, $x^{2}-${sum}x+${total}=0$, $(x-${row})(x-${col})=0$\n가로줄이 더 적으므로 $x=${row}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_1_010":function() {
  const _l_res = (function() {
  const n = randInt(7, 16);
  const diag = n * (n - 3) / 2;
  return {
    stem: `$n$각형의 대각선의 총 개수는 $\\dfrac{n(n-3)}{2}$이다. 대각선이 모두 $${diag}$개인 다각형이 $n$각형일 때, $n$의 값을 구하시오.`,
    choices: [],
    answer: String(n),
    solution: `$\\dfrac{n(n-3)}{2}=${diag}$에서 $n^{2}-3n-${2 * diag}=0$, $(n-${n})(n+${n - 3})=0$\n$n\\ge 3$이므로 $n=${n}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_1_017":function() {
  const _l_res = (function() {
  const y = randInt(9, 17);
  const diff = randInt(2, 6);
  const prod = y * (y + diff);
  const names = pick([['은경이', '은주'], ['수진', '수아'], ['민서', '민지'], ['지우', '지안']]);
  const mc = makeChoices(`$${y}$살`, [`$${y - 2}$살`, `$${y - 1}$살`, `$${y + 1}$살`, `$${y + 2}$살`, `$${y + diff}$살`]);
  return {
    stem: `자매인 ${names[0]}와 ${names[1]}는 $${diff}$살 터울이고, 두 사람의 나이를 곱했더니 $${prod}$이 되었다. 동생인 ${names[0]}의 나이를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `동생의 나이를 $x$살이라 하면 $x(x+${diff})=${prod}$, $x^{2}+${diff}x-${prod}=0$\n$(x-${y})(x+${y + diff})=0$이고 $x>0$이므로 $x=${y}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_1_018":function() {
  const _l_res = (function() {
  const bp = randInt(3, 7);
  const ap = bp + randInt(2, 6);
  const len = ap + bp;
  const area = ap * ap + bp * bp;
  const fig = (() => {
    const W = 260, H = 190;
    const scale = 160 / len;
    const xA = 45, xP = xA + ap * scale, xB = xA + len * scale, y0 = 155;
    let body = `<rect x="${xA}" y="${y0 - ap * scale}" width="${ap * scale}" height="${ap * scale}" fill="#e0f2fe" stroke="#111" stroke-width="1.4"/>`;
    body += `<rect x="${xP}" y="${y0 - bp * scale}" width="${bp * scale}" height="${bp * scale}" fill="#fef3c7" stroke="#111" stroke-width="1.4"/>`;
    body += PT.line(xA, y0, xB, y0, { sw: 2 });
    body += PT.dot(xA, y0); body += PT.dot(xP, y0); body += PT.dot(xB, y0);
    body += PT.text(xA, y0 + 15, 'A'); body += PT.text(xP, y0 + 15, 'P'); body += PT.text(xB, y0 + 15, 'B');
    body += PT.text((xA + xB) / 2, y0 + 28, `${len} cm`, { fs: 11 });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 길이가 $${len}\\,\\mathrm{cm}$인 선분 $AB$ 위에 $\\overline{AP}>\\overline{BP}$가 되도록 점 $P$를 잡아 $\\overline{AP}$, $\\overline{BP}$를 한 변으로 하는 정사각형을 하나씩 만들었다. 두 정사각형의 넓이의 합이 $${area}\\,\\mathrm{cm}^{2}$일 때, $\\overline{AP}$의 길이는 몇 $\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(ap),
    solution: `$\\overline{AP}=x\\,\\mathrm{cm}$라 하면 $x^{2}+(${len}-x)^{2}=${area}$, $x^{2}-${len}x+${(len * len - area) / 2}=0$\n$(x-${ap})(x-${bp})=0$이고 $\\overline{AP}>\\overline{BP}$이므로 $x=${ap}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_1_019":function() {
  const _l_res = (function() {
  const t1 = randInt(2, 4);
  const t2 = t1 + randInt(2, 5);
  const v = 5 * (t1 + t2);
  const h = 5 * t1 * t2;
  const obj = pick(['소방 호스로부터 나온 물', '분수대에서 뿜어져 나온 물줄기', '수직으로 쏘아 올린 물로켓']);
  return {
    stem: `${obj}의 $t$초 후의 지상으로부터의 높이가 $(${v}t-5t^{2})\\,\\mathrm{m}$라고 할 때, 처음으로 $${h}\\,\\mathrm{m}$의 높이에 도달하는 것은 몇 초 후인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(t1),
    solution: `${v}t-5t^{2}=${h}에서 $t^{2}-${t1 + t2}t+${t1 * t2}=0$, $(t-${t1})(t-${t2})=0$\n처음으로 도달하는 시각이므로 $t=${t1}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_1_020":function() {
  const _l_res = (function() {
  const x = randInt(6, 14);
  const a = randInt(1, 4);
  const b = randInt(1, Math.min(4, x - 3));
  const area = (x + a) * (x - b);
  const fig = (() => {
    const W = 220, H = 180;
    let body = `<rect x="40" y="30" width="110" height="110" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/>`;
    body += `<rect x="40" y="30" width="135" height="85" fill="none" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4,2"/>`;
    body += PT.text(162, 130, `+${a} cm`, { fs: 11, col: '#2563eb' });
    body += PT.text(22, 128, `-${b} cm`, { fs: 11, col: '#dc2626' });
    body += PT.text(95, 154, 'x cm', { fs: 12 });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같은 정사각형에서 가로의 길이를 $${a}\\,\\mathrm{cm}$ 늘이고, 세로의 길이를 $${b}\\,\\mathrm{cm}$ 줄였더니 넓이가 $${area}\\,\\mathrm{cm}^{2}$가 되었다. 이때 처음 정사각형의 한 변의 길이는 몇 $\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(x),
    solution: `처음 한 변의 길이를 $x\\,\\mathrm{cm}$라 하면 $(x+${a})(x-${b})=${area}$\n$x^{2}+${a - b}x-${area + a * b}=0$, $(x-${x})(x+${x + a - b})=0$이므로 $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_2_007":function() {
  const _l_res = (function() {
  const c = randInt(2, 4);
  const w0 = randInt(5, 10);
  const diff = randInt(3, 6);
  const l0 = w0 + diff;
  const vol = c * w0 * l0;
  const origL = l0 + 2 * c;
  const fig = (() => {
    const W = 250, H = 170;
    let body = `<rect x="35" y="25" width="180" height="120" fill="#fef9c3" stroke="#111" stroke-width="1.5"/>`;
    const cs = 22;
    for (const [cx, cy] of [[35,25],[215-cs,25],[35,145-cs],[215-cs,145-cs]]) {
      body += `<rect x="${cx}" y="${cy}" width="${cs}" height="${cs}" fill="#fff" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>`;
    }
    body += PT.text(46, 15, `${c} cm`, { fs: 11, col: '#dc2626' });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 가로의 길이가 세로의 길이보다 $${diff}\\,\\mathrm{cm}$ 더 긴 직사각형 모양의 종이가 있다. 이 종이의 네 귀퉁이에서 한 변의 길이가 $${c}\\,\\mathrm{cm}$인 정사각형 모양을 잘라 내어 부피가 $${vol}\\,\\mathrm{cm}^{3}$인 뚜껑 없는 상자를 만들려고 한다. 처음 직사각형의 가로의 길이는 몇 $\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(origL),
    solution: `처음 가로의 길이를 $x\\,\\mathrm{cm}$라 하면 세로는 $(x-${diff})\\,\\mathrm{cm}$이다.\n$${c}(x-${2 * c})(x-${diff + 2 * c})=${vol}$, $(x-${origL})(x-${2 * c - w0})=0$\n$x>${diff + 2 * c}$이므로 $x=${origL}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_2_008":function() {
  const _l_res = (function() {
  const x = randInt(2, 6);
  const w = randInt(25, 45), h = randInt(18, 30);
  const area = (w - x) * (h - x);
  const fig = (() => {
    const W = 250, H = 170;
    let body = `<rect x="35" y="25" width="180" height="115" fill="#bbf7d0" stroke="#111" stroke-width="1.5"/>`;
    body += `<rect x="35" y="72" width="180" height="18" fill="#e5e7eb" stroke="#64748b" stroke-width="1"/>`;
    body += `<rect x="115" y="25" width="18" height="115" fill="#e5e7eb" stroke="#64748b" stroke-width="1"/>`;
    body += PT.text(125, 154, `${w} m`, { fs: 11 });
    body += PT.text(18, 82, `${h} m`, { fs: 11 });
    body += PT.text(124, 81, 'x', { fs: 11, col: '#dc2626' });
    return PT.svg(W, H, body);
  })();
  const mc = makeChoices(`$${x}\\,\\mathrm{m}$`, [`$${x - 1}\\,\\mathrm{m}$`, `$${x + 1}\\,\\mathrm{m}$`, `$${x + 2}\\,\\mathrm{m}$`, `$${x + 3}\\,\\mathrm{m}$`]);
  return {
    stem: `다음 그림과 같이 가로의 길이가 $${w}\\,\\mathrm{m}$, 세로의 길이가 $${h}\\,\\mathrm{m}$인 직사각형 모양의 밭에 폭이 같은 길을 만들었다. 길을 제외한 밭의 넓이가 $${area}\\,\\mathrm{m}^{2}$일 때, 길의 폭은 몇 $\\mathrm{m}$인가?`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `길의 폭을 $x\\,\\mathrm{m}$라 하면 $(${w}-x)(${h}-x)=${area}$\n$x^{2}-${w + h}x+${w * h - area}=0$, $(x-${x})(x-${w + h - x})=0$\n$0<x<${h}$이므로 $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_2_009":function() {
  const _l_res = (function() {
  const n = randInt(6, 15);
  const diff = randInt(3, 10);
  const total = n * (n + diff);
  const item = pick(['연필', '볼펜', '사탕', '초콜릿']);
  const box = pick(['필통', '상자', '바구니', '봉투']);
  return {
    stem: `${item} $${total}$개를 몇 개의 ${box}에 똑같이 나누어 담으려고 한다. 한 ${box}에 넣는 ${item}의 개수가 ${box}의 개수보다 $${diff}$개 더 많을 때, ${box}의 개수를 구하시오.`,
    choices: [],
    answer: String(n),
    solution: `${box}의 개수를 $x$라 하면 $x(x+${diff})=${total}$, $(x-${n})(x+${n + diff})=0$\n$x>0$이므로 $x=${n}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_2_010":function() {
  const _l_res = (function() {
  const n = randInt(10, 24);
  const s = n * (n + 1) / 2;
  const mc = makeChoices(`$${n}$`, [`$${n - 2}$`, `$${n - 1}$`, `$${n + 1}$`, `$${n + 2}$`]);
  return {
    stem: `자연수 $1$에서 $n$까지의 합은 $\\dfrac{n(n+1)}{2}$이다. 합이 $${s}$일 때, $n$의 값은?`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$\\dfrac{n(n+1)}{2}=${s}$에서 $n^{2}+n-${2 * s}=0$, $(n-${n})(n+${n + 1})=0$\n$n>0$이므로 $n=${n}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_2_016":function() {
  const _l_res = (function() {
  const x = randInt(3, 8);
  const y0 = randInt(3, 6);
  const o0 = y0 + randInt(4, 8);
  const diff = (o0 + x) ** 2 - 2 * ((y0 + x) ** 2);
  const signStr = diff >= 0 ? `${diff}살만큼 크다` : `${-diff}살만큼 작다`;
  const eqSign = diff >= 0 ? `+${diff}` : `${diff}`;
  return {
    stem: `현재 형의 나이는 $${o0}$살, 동생의 나이는 $${y0}$살이다. 형의 나이의 제곱이 동생의 나이의 제곱의 $2$배보다 $${Math.abs(diff)}$살만큼 ${diff >= 0 ? '커지는' : '작아지는'} 것은 몇 년 후인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(x),
    solution: `$x$년 후라 하면 $(${o0}+x)^{2}=2(${y0}+x)^{2}${eqSign}$\n정리하면 $x^{2}+${4 * y0 - 2 * o0}x+${2 * y0 * y0 + diff - o0 * o0}=0$이므로 양수 해 $x=${x}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_2_017":function() {
  const _l_res = (function() {
  const bp = randInt(4, 9);
  const ap = bp + randInt(2, 6);
  const len = ap + bp;
  const area = ap * ap + bp * bp;
  const fig = (() => {
    const W = 260, H = 190;
    const scale = 160 / len;
    const xA = 45, xP = xA + ap * scale, xB = xA + len * scale, y0 = 155;
    let body = `<rect x="${xA}" y="${y0 - ap * scale}" width="${ap * scale}" height="${ap * scale}" fill="#e0f2fe" stroke="#111" stroke-width="1.4"/>`;
    body += `<rect x="${xP}" y="${y0 - bp * scale}" width="${bp * scale}" height="${bp * scale}" fill="#fce7f3" stroke="#111" stroke-width="1.4"/>`;
    body += PT.line(xA, y0, xB, y0, { sw: 2 });
    body += PT.dot(xA, y0); body += PT.dot(xP, y0); body += PT.dot(xB, y0);
    body += PT.text(xA, y0 + 15, 'A'); body += PT.text(xP, y0 + 15, 'P'); body += PT.text(xB, y0 + 15, 'B');
    body += PT.text((xA + xB) / 2, y0 + 28, `${len} cm`, { fs: 11 });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 길이가 $${len}\\,\\mathrm{cm}$인 선분 $AB$ 위에 $\\overline{AP}>\\overline{BP}$가 되도록 점 $P$를 잡아 $\\overline{AP}$와 $\\overline{BP}$를 한 변으로 하는 정사각형 두 개를 만들었다. 두 정사각형의 넓이의 합이 $${area}\\,\\mathrm{cm}^{2}$일 때, $\\overline{AP}$의 길이는 몇 $\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(ap),
    solution: `$\\overline{AP}=x\\,\\mathrm{cm}$라 하면 $x^{2}+(${len}-x)^{2}=${area}$\n$(x-${ap})(x-${bp})=0$이고 $\\overline{AP}>\\overline{BP}$이므로 $x=${ap}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_2_018":function() {
  const _l_res = (function() {
  const t1 = randInt(2, 4);
  const t2 = t1 + randInt(2, 5);
  const v = 5 * (t1 + t2);
  const h = 5 * t1 * t2;
  const mc = makeChoices(`$${t1}$초`, [`$${t1 - 1}$초`, `$${t1 + 1}$초`, `$${t2}$초`, `$${t2 + 1}$초`]);
  return {
    stem: `지면에서 쏘아 올린 물로켓의 $t$초 후의 높이는 $(${v}t-5t^{2})\\,\\mathrm{m}$이다. 쏘아 올린 물로켓의 높이가 처음으로 $${h}\\,\\mathrm{m}$에 도달하는 데 걸리는 시간은?`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$${v}t-5t^{2}=${h}$에서 $t^{2}-${t1 + t2}t+${t1 * t2}=0$, $(t-${t1})(t-${t2})=0$\n처음으로 도달하는 시간이므로 $${t1}$초이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_2_019":function() {
  const _l_res = (function() {
  const t = randInt(2, 6);
  const b = randInt(3, 6);
  const a = 2 * b + t;
  const fig = (() => {
    const W = 220, H = 140;
    let body = `<rect x="45" y="30" width="130" height="75" fill="#e0e7ff" stroke="#111" stroke-width="1.5"/>`;
    body += PT.text(110, 120, `${a} cm`, { fs: 11 });
    body += PT.text(24, 68, `${b} cm`, { fs: 11 });
    return PT.svg(W, H, body);
  })();
  const mc = makeChoices(`$${t}$초 후`, [`$${t - 1}$초 후`, `$${t + 1}$초 후`, `$${t + 2}$초 후`, `$${t + 0.5}$초 후`]);
  return {
    stem: `가로, 세로의 길이가 각각 $${a}\\,\\mathrm{cm}$, $${b}\\,\\mathrm{cm}$인 직사각형에서 가로의 길이는 매초 $1\\,\\mathrm{cm}$씩 줄어들고, 세로의 길이는 매초 $2\\,\\mathrm{cm}$씩 늘어날 때, 처음 직사각형과 넓이가 같아지는 때는 몇 초 후인가?`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$t$초 후라 하면 $(${a}-t)(${b}+2t)=${a * b}$\n$-2t^{2}+${2 * a - b}t=0$에서 $t>0$이므로 $t=${t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_3_001":function() {
  const _l_res = (function() {
  const c1 = randInt(2, 6), c2 = randInt(2, 5), c3 = randInt(1, 5);
  const poolT = [
    `${c1}x^{2}=0`,
    `${c1}x^{2}-x=x^{2}+${c2}`,
    `-x^{2}+${c2}x=0`,
    `(x+${c3})^{2}=${c1}x`
  ];
  const poolF = [
    `x^{2}+${c2}x-${c3}=x+x^{2}`,
    `${c1}x^{2}-x=${c1}x^{2}+3`,
    `(x-1)(x+${c3})=x^{2}`
  ];
  const k = pick([2, 3]);
  const chosenT = shuffle(poolT).slice(0, k);
  const chosenF = shuffle(poolF).slice(0, 4 - k);
  const all = shuffle(chosenT.map(s => ({ s, ok: true })).concat(chosenF.map(s => ({ s, ok: false }))));
  const marks = ['ㄱ.', 'ㄴ.', 'ㄷ.', 'ㄹ.'];
  const listStr = all.map((o, i) => `${marks[i]} $${o.s}$`).join(' ');
  const ansMarks = all.map((o, i) => o.ok ? marks[i][0] : null).filter(Boolean).join(', ');
  return {
    stem: `다음 $<$보기$>$ 중에서 이차방정식인 것의 개수를 구하시오.\n$<$보기$>$ ${listStr}`,
    choices: [],
    answer: String(k),
    solution: `모두 좌변으로 이항하여 정리했을 때 이차식이 남는 방정식은 ${ansMarks}의 ${k}개이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_3_009":function() {
  const _l_res = (function() {
  const x = randInt(2, 5);
  const w = randInt(20, 40), h = randInt(15, 28);
  const area = (w - x) * (h - x);
  const fig = (() => {
    const W = 250, H = 165;
    let body = `<rect x="35" y="25" width="180" height="110" fill="#dcfce7" stroke="#111" stroke-width="1.5"/>`;
    body += `<rect x="35" y="72" width="180" height="16" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>`;
    body += `<rect x="118" y="25" width="16" height="110" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>`;
    body += PT.text(125, 150, `${w} m`, { fs: 11 });
    body += PT.text(18, 80, `${h} m`, { fs: 11 });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 가로의 길이와 세로의 길이가 각각 $${w}\\,\\mathrm{m}$, $${h}\\,\\mathrm{m}$인 직사각형 모양의 땅에 폭이 일정한 도로를 만들려고 한다. 도로를 제외한 땅의 넓이가 $${area}\\,\\mathrm{m}^{2}$일 때, 도로의 폭은 몇 $\\mathrm{m}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(x),
    solution: `도로의 폭을 $x\\,\\mathrm{m}$라 하면 $(${w}-x)(${h}-x)=${area}$\n$x^{2}-${w + h}x+${w * h - area}=0$, $(x-${x})(x-${w + h - x})=0$이므로 $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_3_010":function() {
  const _l_res = (function() {
  const n = randInt(8, 18);
  const total = n * (n + 1) / 2;
  const fig = (() => {
    const W = 240, H = 95;
    let body = '';
    const groups = [[1, 35], [2, 95], [3, 165]];
    for (const [lv, gx] of groups) {
      for (let r = 0; r < lv; r++) {
        for (let c = 0; c <= r; c++) {
          const cx = gx + (c - r / 2) * 14, cy = 22 + r * 14;
          body += `<circle cx="${cx}" cy="${cy}" r="5" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1"/>`;
        }
      }
      body += PT.text(gx, 78, `${lv}단계`, { fs: 11 });
    }
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 나무 조각을 삼각형 모양으로 쌓아 올릴 때, $n$단계에서의 나무 조각의 개수는 $\\dfrac{n(n+1)}{2}$이다. 나무 조각의 개수가 $${total}$일 때는 몇 단계인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(n),
    solution: `$\\dfrac{n(n+1)}{2}=${total}$에서 $n^{2}+n-${2 * total}=0$, $(n-${n})(n+${n + 1})=0$\n$n>0$이므로 $n=${n}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_3_016":function() {
  const _l_res = (function() {
  const y = randInt(12, 20);
  const diff = randInt(2, 4);
  const o = y + diff;
  const k = randInt(12, 20);
  const c = o * o - k * y;
  const names = pick([['수현이', '정인이'], ['민재', '태호'], ['하은이', '유진이']]);
  return {
    stem: `${names[0]}는 ${names[1]}보다 $${diff}$살 더 많다. ${names[0]}의 나이의 제곱은 ${names[1]}의 나이의 $${k}$배보다 $${c}$살이 더 많을 때, ${names[0]}의 나이와 ${names[1]}의 나이의 합을 구하시오.`,
    choices: [],
    answer: String(o + y),
    solution: `${names[1]}의 나이를 $x$살이라 하면 $(x+${diff})^{2}=${k}x+${c}$\n$x^{2}+${2 * diff - k}x+${diff * diff - c}=0$에서 양의 근 $x=${y}$이므로 합은 $${o}+${y}=${o + y}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_3_017":function() {
  const _l_res = (function() {
  const t = randInt(5, 10);
  const tNeg = randInt(1, 3);
  const v = 5 * (t - tNeg);
  const h0 = 5 * t * tNeg;
  const mc = makeChoices(`$${t}$초 후`, [`$${t - 2}$초 후`, `$${t - 1}$초 후`, `$${t + 1}$초 후`, `$${t + 2}$초 후`]);
  return {
    stem: `지면으로부터 $${h0}\\,\\mathrm{m}$의 높이에서 초속 $${v}\\,\\mathrm{m}$로 위로 던져 올린 물체의 $t$초 후의 높이는 $(-5t^{2}+${v}t+${h0})\\,\\mathrm{m}$가 된다고 한다. 이 물체가 지면에 떨어지는 것은 던진 지 몇 초 후인지 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$-5t^{2}+${v}t+${h0}=0$에서 $t^{2}-${t - tNeg}t-${t * tNeg}=0$, $(t-${t})(t+${tNeg})=0$\n$t>0$이므로 $${t}$초 후이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_3_018":function() {
  const _l_res = (function() {
  const t = randInt(3, 8);
  const b = randInt(4, 8);
  const a = 2 * b + t;
  const mc = makeChoices(`$${t}$초 후`, [`$${t - 2}$초 후`, `$${t - 1}$초 후`, `$${t + 1}$초 후`, `$${t + 2}$초 후`]);
  return {
    stem: `가로, 세로의 길이가 각각 $${a}\\,\\mathrm{cm}$, $${b}\\,\\mathrm{cm}$인 직사각형에서 가로의 길이는 매초 $1\\,\\mathrm{cm}$씩 줄어들고, 세로의 길이는 매초 $2\\,\\mathrm{cm}$씩 늘어날 때, 처음 직사각형과 넓이가 같아지는 것은 몇 초 후인지 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$t$초 후라 하면 $(${a}-t)(${b}+2t)=${a * b}$\n$-2t^{2}+${2 * a - b}t=0$에서 $t>0$이므로 $t=${t}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3a_u2_2_3_019":function() {
  const _l_res = (function() {
  const be = randInt(3, 5);
  const bd = be + randInt(2, 5);
  const leg = be + bd;
  const area = be * bd;
  const fig = (() => {
    const W = 220, H = 200;
    const Bx = 40, By = 165, L = 130;
    const Ax = Bx, Ay = By - L, Cx = Bx + L, Cy = By;
    const Dx = Bx + bd * L / leg, Dy = By;
    const Fx = Bx, Fy = By - be * L / leg;
    const Ex = Dx, Ey = Fy;
    let body = `<polygon points="${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}" fill="none" stroke="#111" stroke-width="1.6"/>`;
    body += `<rect x="${Bx}" y="${Ey}" width="${Dx - Bx}" height="${By - Ey}" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>`;
    body += PT.rightAngle(Bx, By, Ax, Ay, Cx, Cy, 9);
    body += PT.text(Ax - 12, Ay, 'A'); body += PT.text(Bx - 12, By + 6, 'B'); body += PT.text(Cx + 12, Cy, 'C');
    body += PT.text(Dx, Dy + 14, 'D'); body += PT.text(Ex + 10, Ey - 8, 'E'); body += PT.text(Fx - 12, Fy, 'F');
    return PT.svg(W, H, body);
  })();
  const mc = makeChoices(`$${bd}\\,\\mathrm{cm}$`, [`$${be}\\,\\mathrm{cm}$`, `$${bd - 1}\\,\\mathrm{cm}$`, `$${bd + 1}\\,\\mathrm{cm}$`, `$${bd + 2}\\,\\mathrm{cm}$`]);
  return {
    stem: `다음 그림과 같이 $\\overline{AB}=\\overline{BC}=${leg}\\,\\mathrm{cm}$인 직각이등변삼각형 $ABC$의 세 변 위에 점 $D$, $E$, $F$가 하나씩 있고, $\\overline{BD}>\\overline{BE}$이다. 직사각형 $BEFD$의 넓이가 $${area}\\,\\mathrm{cm}^{2}$일 때, $\\overline{BD}$의 길이를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$\\overline{BD}=x\\,\\mathrm{cm}$라 하면 $\\overline{BE}=${leg}-x$이므로 $x(${leg}-x)=${area}$\n$(x-${bd})(x-${be})=0$이고 $\\overline{BD}>\\overline{BE}$이므로 $x=${bd}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3b_u2_2_1_009":function() {
  const _l_res = (function() {
  const p = randInt(2, 5);
  const r = randInt(p + 2, p + 6);
  const A = p + r, B = r, C = p - r;
  const cVal = p * p - r * r;
  const n1 = pick(['찬우', '민수', '지호']), n2 = pick(['정원이', '서연이', '유나']);
  return {
    stem: `다음은 ${n1}와 ${n2}가 서로 다른 방법으로 이차방정식 $(x-${p})^{2}-${r * r}=0$을 푸는 과정을 나타낸 것이다.\n${n1}: 괄호를 풀어 정리하면 $x^{2}-${2 * p}x${cVal}=0$, $(x+${-C})(x-A)=0$ $\\therefore x=${C}$ 또는 $x=A$\n${n2}: 좌변의 $-${r * r}$을 우변으로 이항하면 $(x-${p})^{2}=${r * r}$, $x-${p}=\\pm B$ $\\therefore x=C$ 또는 $x=${A}$\n이때 $A+B+C$의 값을 구하시오.`,
    choices: [],
    answer: String(A + B + C),
    solution: `$(x+${-C})(x-${A})=0$에서 $A=${A}$, $x-${p}=\\pm ${B}$에서 $B=${B}$, $C=${p}-${B}=${C}$이다.\n따라서 $A+B+C=${A}+${B}+(${C})=${A + B + C}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3b_u2_2_1_015":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  const a = 6 * k, b = 8 * k, c = 10 * k;
  const s = a + b + c;
  const mc = makeChoices(`$${s}$`, [`$${s - 6}$`, `$${s - 2}$`, `$${s + 2}$`, `$${s + 6}$`]);
  return {
    stem: `세 짝수가 공차 $${2 * k}$인 등차수열을 이루며 연속해 있을 때(또는 연속한 세 $${2 * k}$의 배수일 때), 작은 두 수의 제곱의 합이 가장 큰 수의 제곱과 같다면 이 세 수의 합을 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `가운데 수를 $x$라 하면 $(x-${2 * k})^{2}+x^{2}=(x+${2 * k})^{2}$\n$x^{2}-${8 * k}x=0$에서 $x>0$이므로 $x=${b}$이고, 세 수의 합은 $${3 * b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3b_u2_2_1_018":function() {
  const _l_res = (function() {
  const s = randInt(8, 16);
  const diff = randInt(3, 7);
  const area = s * s + (s + diff) ** 2;
  const mc = makeChoices(`$${s}\\,\\mathrm{m}$`, [`$${s - 2}\\,\\mathrm{m}$`, `$${s - 1}\\,\\mathrm{m}$`, `$${s + 1}\\,\\mathrm{m}$`, `$${s + 2}\\,\\mathrm{m}$`]);
  return {
    stem: `크고 작은 두 개의 정사각형이 있다. 두 정사각형의 넓이의 합은 $${area}\\,\\mathrm{m}^{2}$이고, 큰 정사각형의 한 변의 길이는 작은 정사각형의 한 변의 길이보다 $${diff}\\,\\mathrm{m}$만큼 길다. 작은 정사각형의 한 변의 길이를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `작은 정사각형의 한 변의 길이를 $x\\,\\mathrm{m}$라 하면 $x^{2}+(x+${diff})^{2}=${area}$\n$x^{2}+${diff}x-${(area - diff * diff) / 2}=0$, $(x-${s})(x+${s + diff})=0$이므로 $x=${s}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3b_u2_2_1_019":function() {
  const _l_res = (function() {
  const t = randInt(4, 9);
  const v = 5 * t;
  const sport = pick(['골프 경기에서 한 선수가 공을 쳤을 때', '야구에서 공을 수직으로 쳤을 때', '축구에서 공을 높이 찼을 때']);
  const mc = makeChoices(`$${t}$초`, [`$${t - 2}$초`, `$${t - 1}$초`, `$${t + 1}$초`, `$${t + 2}$초`]);
  return {
    stem: `${sport}, $x$초 후의 공의 높이가 $(-5x^{2}+${v}x)\\,\\mathrm{m}$라고 한다. 이 공이 땅에 떨어질 때까지 걸린 시간을 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$-5x^{2}+${v}x=0$에서 $-5x(x-${t})=0$\n$x>0$이므로 $${t}$초가 걸린다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3b_u2_2_2_004":function() {
  const _l_res = (function() {
  const r1 = -randInt(2, 4);
  const r2n = randInt(5, 9);
  const b = -(2 * r1 + r2n), c = r1 * r2n;
  const maxInt = Math.floor((r2n - 1) / 2);
  const cnt = maxInt - (r1 + 1) + 1;
  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);
  const mc = makeChoices(`$${cnt}$개`, [`$${cnt - 2}$개`, `$${cnt - 1}$개`, `$${cnt + 1}$개`, `$${cnt + 2}$개`]);
  return {
    stem: `이차방정식 $2x^{2}${bStr}${c}=0$의 두 해 사이에 있는 정수의 개수를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$(x${r1 < 0 ? '+' + (-r1) : '-' + r1})(2x-${r2n})=0$에서 두 해는 $${r1}$과 $\\dfrac{${r2n}}{2}$이다.\n사이에 있는 정수는 $${r1 + 1}$부터 $${maxInt}$까지 모두 $${cnt}$개이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3b_u2_2_2_016":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const diff = randInt(2, 6);
  const b = a + diff;
  const sumSq = a * a + b * b;
  return {
    stem: `두 자연수의 차는 $${diff}$이고, 그 두 수의 제곱의 합은 $${sumSq}$이다. 이 두 자연수의 합을 구하시오.`,
    choices: [],
    answer: String(a + b),
    solution: `작은 수를 $x$라 하면 $x^{2}+(x+${diff})^{2}=${sumSq}$\n$(x-${a})(x+${b})=0$이므로 두 수는 $${a}$, $${b}$이고 합은 $${a + b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3b_u2_2_2_017":function() {
  const _l_res = (function() {
  const [a, b, c] = pick([[5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15]]);
  const diff = b - a;
  const fig = (() => {
    const W = 200, H = 180;
    let body = `<circle cx="100" cy="90" r="65" fill="#fef3c7" stroke="#111" stroke-width="1.5"/>`;
    body += `<rect x="52" y="48" width="96" height="84" fill="#fff" stroke="#2563eb" stroke-width="1.5"/>`;
    body += PT.line(52, 132, 148, 48, { dash: '3,2', col: '#dc2626' });
    body += PT.text(100, 145, `x+${diff} cm`, { fs: 11 });
    body += PT.text(165, 90, 'x cm', { fs: 11 });
    body += PT.text(92, 82, `${c}`, { fs: 11, col: '#dc2626' });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 밑면인 원의 지름의 길이가 $${c}\\,\\mathrm{cm}$인 원기둥 모양의 통나무를 잘라 내어 밑면이 가로의 길이가 $(x+${diff})\\,\\mathrm{cm}$, 세로의 길이가 $x\\,\\mathrm{cm}$인 직사각형 모양의 기둥을 만들려고 한다. 이 직사각형의 가로의 길이는 몇 $\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(b),
    solution: `$x^{2}+(x+${diff})^{2}=${c}^{2}$에서 $x^{2}+${diff}x-${(c * c - diff * diff) / 2}=0$\n$x>0$이므로 $x=${a}$이고, 가로의 길이는 $${a}+${diff}=${b}\\,\\mathrm{cm}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3b_u2_2_3_015":function() {
  const _l_res = (function() {
  const x = randInt(6, 14);
  const L = 4 * x;
  const area = 2 * x * x;
  const fig = (() => {
    const W = 240, H = 145;
    let body = PT.line(25, 30, 215, 30, { sw: 3, col: '#475569' });
    body += `<rect x="55" y="30" width="130" height="80" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>`;
    body += PT.text(120, 18, '벽면', { fs: 11, col: '#475569' });
    body += PT.text(198, 70, 'x m', { fs: 11 });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 벽에 길이가 $${L}\\,\\mathrm{m}$인 철망을 모두 사용하여 울타리를 만들었다. 벽면에는 울타리를 만들지 않는다. 울타리 안쪽의 땅이 넓이가 $${area}\\,\\mathrm{m}^{2}$인 직사각형 모양일 때, 이 땅의 세로의 길이는 몇 $\\mathrm{m}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(x),
    solution: `세로의 길이를 $x\\,\\mathrm{m}$라 하면 가로는 $(${L}-2x)\\,\\mathrm{m}$이다.\n$x(${L}-2x)=${area}$에서 $(x-${x})^{2}=0$이므로 $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3b_u2_2_3_016":function() {
  const _l_res = (function() {
  const d1 = randInt(8, 18);
  const d2 = d1 + 7;
  const prod = d1 * d2;
  const names = pick([['수현이', '혜수'], ['지민이', '하늘이'], ['도윤이', '시우']]);
  const month = pick([5, 6, 7, 8, 9]);
  const mc = makeChoices(`$${d1 + d2}$`, [`$${d1 + d2 - 2}$`, `$${d1 + d2 - 1}$`, `$${d1 + d2 + 1}$`, `$${d1 + d2 + 2}$`]);
  return {
    stem: `${names[0]}와 ${names[1]}의 생일은 모두 $${month}$월이고, ${names[1]}가 ${names[0]}보다 $1$주 후 같은 요일에 태어났다고 한다. 두 사람의 생일 날짜의 곱이 $${prod}$일 때, 두 사람의 생일 날짜의 합을 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `${names[0]}의 생일을 $x$일이라 하면 $x(x+7)=${prod}$, $(x-${d1})(x+${d2})=0$\n$x=${d1}$이므로 두 날짜는 $${d1}$, $${d2}$이고 합은 $${d1 + d2}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3b_u2_2_3_017":function() {
  const _l_res = (function() {
  const t1 = randInt(2, 4);
  const t2 = t1 + randInt(2, 5);
  const v = 5 * (t1 + t2), h = 5 * t1 * t2;
  const mc = makeChoices(`$${t1}$초 후`, [`$${t1 - 1}$초 후`, `$${t1 + 1}$초 후`, `$${t2}$초 후`, `$${t2 + 1}$초 후`]);
  return {
    stem: `지면에서 초속 $${v}\\,\\mathrm{m}$로 쏘아 올린 폭죽의 $t$초 후의 높이가 $(${v}t-5t^{2})\\,\\mathrm{m}$라고 한다. 폭죽의 높이가 처음으로 $${h}\\,\\mathrm{m}$가 되는 때는 쏘아 올린 지 몇 초 후인지 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$${v}t-5t^{2}=${h}$에서 $(t-${t1})(t-${t2})=0$\n처음으로 도달하는 때는 $${t1}$초 후이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3b_u2_2_3_018":function() {
  const _l_res = (function() {
  const x = randInt(2, 4);
  const ab = 2 * x + randInt(4, 7);
  const bc = 2 * x + randInt(6, 10);
  const area = (ab - x) * (bc - 2 * x) / 2;
  const fig = (() => {
    const W = 220, H = 175;
    let body = `<polygon points="40,25 40,145 190,145" fill="none" stroke="#111" stroke-width="1.6"/>`;
    body += `<polygon points="40,70 40,145 130,145" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>`;
    body += PT.rightAngle(40, 145, 40, 25, 190, 145, 9);
    body += PT.text(28, 25, 'A'); body += PT.text(28, 145, 'B'); body += PT.text(200, 145, 'C');
    body += PT.text(28, 70, 'P', { col: '#dc2626' }); body += PT.text(130, 158, 'Q', { col: '#dc2626' });
    return PT.svg(W, H, body);
  })();
  const mc = makeChoices(`$${x}\\,\\mathrm{cm}$`, [`$${x - 1}\\,\\mathrm{cm}$`, `$\\dfrac{${2 * x + 1}}{2}\\,\\mathrm{cm}$`, `$${x + 1}\\,\\mathrm{cm}$`, `$${x + 2}\\,\\mathrm{cm}$`]);
  return {
    stem: `다음 그림과 같이 $\\overline{AB}=${ab}\\,\\mathrm{cm}$, $\\overline{BC}=${bc}\\,\\mathrm{cm}$, $\\angle B=90^{\\circ}$인 직각삼각형 $ABC$에서 $\\overline{CQ}=2\\overline{AP}$가 되도록 두 점 $P$, $Q$를 $\\overline{AB}$, $\\overline{BC}$ 위에 잡았다. $\\triangle PBQ$의 넓이가 $${area}\\,\\mathrm{cm}^{2}$일 때, $\\overline{AP}$의 길이를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$\\overline{AP}=x\\,\\mathrm{cm}$라 하면 $\\dfrac{1}{2}(${ab}-x)(${bc}-2x)=${area}$\n$x=${x}$($0<x<${ab}$)이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3b_u2_2_3_019":function() {
  const _l_res = (function() {
  const c = randInt(2, 4);
  const b = randInt(6, 12);
  const x = b + 2 * c;
  const vol = c * b * b;
  const fig = (() => {
    const W = 200, H = 180;
    let body = `<rect x="35" y="20" width="130" height="130" fill="#fef9c3" stroke="#111" stroke-width="1.5"/>`;
    for (const [cx, cy] of [[35,20],[143,20],[35,128],[143,128]]) {
      body += `<rect x="${cx}" y="${cy}" width="22" height="22" fill="#fff" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>`;
    }
    body += PT.text(100, 165, 'x cm', { fs: 11 });
    body += PT.text(46, 10, `${c} cm`, { fs: 10, col: '#dc2626' });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 한 변의 길이가 $x\\,\\mathrm{cm}$인 정사각형 모양의 종이의 네 모서리에서 한 변의 길이가 $${c}\\,\\mathrm{cm}$인 정사각형을 잘라 내어 뚜껑이 없는 상자를 만들었다. 이 상자의 부피가 $${vol}\\,\\mathrm{cm}^{3}$일 때, $x$의 값을 구하시오.`,
    choices: [],
    answer: String(x),
    solution: `$${c}(x-${2 * c})^{2}=${vol}$에서 $(x-${2 * c})^{2}=${b * b}$\n$x>${2 * c}$이므로 $x-${2 * c}=${b}$, 즉 $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3c_u3_1_1_017":function() {
  const _l_res = (function() {
  const n = randInt(5, 12);
  const diff = 2 * n * (n + 1) - (n + 2) ** 2;
  const mc = makeChoices(`$${n + 2}$`, [`$${n}$`, `$${n + 1}$`, `$${n + 3}$`, `$${n + 4}$`]);
  return {
    stem: `연속하는 세 자연수가 있다. 가장 큰 수의 제곱이 다른 두 수의 곱의 $2$배보다 $${diff}$만큼 작다고 할 때, 가장 큰 자연수를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `가장 큰 자연수를 $x$라 하면 $x^{2}=2(x-1)(x-2)-${diff}$\n$x^{2}-6x+${4 - diff}=0$에서 $(x-${n + 2})(x+${n - 4})=0$이므로 $x=${n + 2}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3c_u3_1_1_019":function() {
  const _l_res = (function() {
  const t = randInt(3, 6);
  const v = 10 * t, h = 5 * t * t;
  const mc = makeChoices(`$${t}$초 후`, [`$${t - 2}$초 후`, `$${t - 1}$초 후`, `$${t + 1}$초 후`, `$${t + 2}$초 후`]);
  return {
    stem: `물 로켓을 초속 $${v}\\,\\mathrm{m}$로 지면에서 수직으로 발사할 때, $t$초 후의 높이가 $(${v}t-5t^{2})\\,\\mathrm{m}$라고 한다. 이 물 로켓이 지면에서 $${h}\\,\\mathrm{m}$ 높이에 있는 것은 발사한 지 몇 초 후인지 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$${v}t-5t^{2}=${h}$에서 $t^{2}-${2 * t}t+${t * t}=0$, $(t-${t})^{2}=0$이므로 $t=${t}$초 후이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3c_u3_1_3_004":function() {
  const _l_res = (function() {
  const n = randInt(6, 12);
  const diag = n * (n - 3) / 2;
  const list = [];
  for (let k = n - 4; k <= n + 1; k++) list.push(`$${k}$`);
  return {
    stem: `정$n$각형의 대각선의 개수는 $\\dfrac{n(n-3)}{2}$이다. $n$의 값이 ${list.join(', ')}일 때, 대각선의 개수가 $${diag}$개인 정$n$각형의 $n$의 값을 구하시오.`,
    choices: [],
    answer: String(n),
    solution: `$\\dfrac{n(n-3)}{2}=${diag}$에서 $n^{2}-3n-${2 * diag}=0$, $(n-${n})(n+${n - 3})=0$\n$n\\ge 3$이므로 $n=${n}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3c_u3_1_3_013":function() {
  const _l_res = (function() {
  const x = randInt(4, 10);
  const a = randInt(2, 5);
  const area = (x + a) ** 2;
  const fig = (() => {
    const W = 200, H = 175;
    let body = `<rect x="35" y="25" width="95" height="95" fill="#e0f2fe" stroke="#111" stroke-width="1.4"/>`;
    body += `<rect x="35" y="25" width="130" height="130" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,2"/>`;
    body += PT.text(82, 132, 'x cm', { fs: 11 });
    body += PT.text(148, 132, `+${a} cm`, { fs: 10, col: '#2563eb' });
    body += PT.text(18, 72, 'x cm', { fs: 11 });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `한 변의 길이가 $x\\,\\mathrm{cm}$인 정사각형이 있다. 다음 그림과 같이 이 정사각형의 가로의 길이와 세로의 길이를 모두 $${a}\\,\\mathrm{cm}$씩 늘였더니 넓이가 $${area}\\,\\mathrm{cm}^{2}$가 되었다. $x$의 값을 구하시오.`,
    choices: [],
    answer: String(x),
    solution: `$(x+${a})^{2}=${area}$에서 $x+${a}=${x + a}$($x>0$)이므로 $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3c_u3_1_3_017":function() {
  const _l_res = (function() {
  const k = randInt(4, 12);
  const a = 2 * k, b = 2 * k + 2;
  const prod = a * b, sum = a + b;
  const mc = makeChoices(`$${sum}$`, [`$${sum - 4}$`, `$${sum - 2}$`, `$${sum + 2}$`, `$${sum + 4}$`]);
  return {
    stem: `연속하는 두 양의 짝수의 곱이 $${prod}$일 때, 두 짝수의 합은?`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `두 짝수를 $x$, $x+2$라 하면 $x(x+2)=${prod}$, $(x-${a})(x+${b})=0$\n$x=${a}$이므로 두 짝수는 $${a}$, $${b}$이고 합은 $${sum}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3c_u3_1_3_018":function() {
  const _l_res = (function() {
  const bp = randInt(3, 6);
  const ap = bp + randInt(2, 5);
  const len = ap + bp;
  const area = ap * ap + bp * bp;
  const fig = (() => {
    const W = 250, H = 180;
    const s = 155 / len;
    const xA = 45, xP = xA + ap * s, xB = xA + len * s, y0 = 150;
    let body = `<rect x="${xA}" y="${y0 - ap * s}" width="${ap * s}" height="${ap * s}" fill="#e0f2fe" stroke="#111" stroke-width="1.4"/>`;
    body += `<rect x="${xP}" y="${y0 - bp * s}" width="${bp * s}" height="${bp * s}" fill="#fef3c7" stroke="#111" stroke-width="1.4"/>`;
    body += PT.line(xA, y0, xB, y0, { sw: 2 });
    body += PT.text(xA, y0 + 14, 'A'); body += PT.text(xP, y0 + 14, 'P'); body += PT.text(xB, y0 + 14, 'B');
    body += PT.text((xA + xB) / 2, y0 + 26, `${len} cm`, { fs: 11 });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 길이가 $${len}\\,\\mathrm{cm}$인 $\\overline{AB}$ 위에 $\\overline{AP}>\\overline{BP}$가 되도록 점 $P$를 잡아 $\\overline{AP}$, $\\overline{BP}$를 한 변으로 하는 정사각형을 만들었다. 두 정사각형의 넓이의 합이 $${area}\\,\\mathrm{cm}^{2}$일 때, $\\overline{AP}$의 길이는 몇 $\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(ap),
    solution: `$\\overline{AP}=x\\,\\mathrm{cm}$라 하면 $x^{2}+(${len}-x)^{2}=${area}$, $(x-${ap})(x-${bp})=0$\n$\\overline{AP}>\\overline{BP}$이므로 $x=${ap}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3c_u3_1_3_019":function() {
  const _l_res = (function() {
  const t = randInt(6, 14);
  const v = 5 * t;
  const mc = makeChoices(`$${t}$초 후`, [`$${t - 2}$초 후`, `$${t - 1}$초 후`, `$${t + 1}$초 후`, `$${t + 2}$초 후`]);
  return {
    stem: `초속 $${v}\\,\\mathrm{m}$로 지면에서 수직으로 쏘아 올린 물 로켓의 $t$초 후의 높이는 $(${v}t-5t^{2})\\,\\mathrm{m}$라고 한다. 물 로켓이 지면에 떨어지는 것은 쏘아 올린 지 몇 초 후인가?`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$${v}t-5t^{2}=0$에서 $-5t(t-${t})=0$\n$t>0$이므로 $${t}$초 후이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3d_u2_2_1_001":function() {
  const _l_res = (function() {
  const c1 = randInt(2, 5), c2 = randInt(2, 5);
  const poolT = [`x-${c1}=${c2}x^{2}`, `x(x+1)=${c2}`, `${c1}x^{2}-${c2}x=x^{2}`];
  const poolF = [`x^{2}+${c1}=x(x+${c2})`, `${c1}x^{2}+1=${c1}x(x^{2}-x)`, `(x+${c1})^{2}=x^{2}+${c2}`];
  const k = pick([1, 2, 3]);
  const all = shuffle(shuffle(poolT).slice(0, k).map(s => ({ s, ok: true })).concat(shuffle(poolF).slice(0, 4 - k).map(s => ({ s, ok: false }))));
  const marks = ['ㄱ.', 'ㄴ.', 'ㄷ.', 'ㄹ.'];
  const listStr = all.map((o, i) => `${marks[i]} $${o.s}$`).join(' ');
  return {
    stem: `다음 중 $x$에 대한 이차방정식인 것의 개수를 구하시오.\n${listStr}`,
    choices: [],
    answer: String(k),
    solution: `모두 좌변으로 이항해 정리했을 때 $(x$에 대한 이차식$)=0$ 꼴인 것은 ${k}개이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3d_u2_2_1_015":function() {
  const _l_res = (function() {
  const n = randInt(4, 10);
  const sumSq = n * n + (n + 1) ** 2;
  const sum = 2 * n + 1;
  const mc = makeChoices(`$${sum}$`, [`$${sum - 4}$`, `$${sum - 2}$`, `$${sum + 2}$`, `$${sum + 4}$`]);
  return {
    stem: `연속하는 두 자연수의 제곱의 합이 $${sumSq}$일 때, 두 자연수의 합을 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$x^{2}+(x+1)^{2}=${sumSq}$에서 $(x-${n})(x+${n + 1})=0$\n두 수는 $${n}$, $${n + 1}$이므로 합은 $${sum}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3d_u2_2_1_016":function() {
  const _l_res = (function() {
  const x = randInt(2, 5);
  const w = randInt(4, 8), h = randInt(5, 10);
  const inc = (w + x) * (h + x) - w * h;
  const fig = (() => {
    const W = 220, H = 155;
    let body = `<rect x="40" y="30" width="90" height="65" fill="#bbf7d0" stroke="#111" stroke-width="1.4"/>`;
    body += `<rect x="40" y="30" width="125" height="95" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,2"/>`;
    body += PT.text(85, 62, `${w}m × ${h}m`, { fs: 11 });
    body += PT.text(175, 78, '+x m', { fs: 10, col: '#2563eb' });
    body += PT.text(102, 138, '+x m', { fs: 10, col: '#2563eb' });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `가로의 길이가 $${w}\\,\\mathrm{m}$, 세로의 길이가 $${h}\\,\\mathrm{m}$인 직사각형 모양의 꽃밭이 있다. 다음 그림과 같이 가로의 길이와 세로의 길이를 똑같이 늘였더니 처음 꽃밭의 넓이보다 $${inc}\\,\\mathrm{m}^{2}$만큼 넓어졌다. 늘인 길이는 몇 $\\mathrm{m}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(x),
    solution: `늘인 길이를 $x\\,\\mathrm{m}$라 하면 $(${w}+x)(${h}+x)=${w * h + inc}$\n$x^{2}+${w + h}x-${inc}=0$, $(x-${x})(x+${w + h + x})=0$이므로 $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3d_u2_2_1_017":function() {
  const _l_res = (function() {
  const t = randInt(3, 6);
  const h0 = pick([25, 30, 40, 45]);
  const v = 5 * t - h0 / t;
  // ensure integer v > 0
  const tLand = randInt(4, 8);
  const tNeg = randInt(1, 2);
  const h0b = 5 * tLand * tNeg;
  const k = 5 * (tLand - tNeg);
  const mc = makeChoices(`$${k}$`, [`$${k - 10}$`, `$${k - 5}$`, `$${k + 5}$`, `$${k + 10}$`]);
  return {
    stem: `지면으로부터 $${h0b}\\,\\mathrm{m}$ 높이의 건물 옥상에서 위로 쏘아 올린 폭죽의 $x$초 후의 높이가 $(${h0b}+kx-5x^{2})\\,\\mathrm{m}$이다. 쏘아 올린 지 $${tLand}$초 후에 지면에 떨어질 때, 상수 $k$의 값을 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$x=${tLand}$일 때 높이가 $0$이므로 $${h0b}+${tLand}k-5\\times ${tLand}^{2}=0$\n$${tLand}k=${5 * tLand * tLand - h0b}$이므로 $k=${k}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3d_u2_2_1_018":function() {
  const _l_res = (function() {
  const y = randInt(8, 15);
  const diff = randInt(2, 5);
  const o = y + diff, prod = y * o;
  const names = pick([['병찬이', '병훈이'], ['민준이', '민서'], ['지훈이', '지우']]);
  const mc = makeChoices(`$${o}$살`, [`$${o - 2}$살`, `$${o - 1}$살`, `$${o + 1}$살`, `$${o + 2}$살`]);
  return {
    stem: `${names[0]}는 동생 ${names[1]}보다 $${diff}$살이 많다. 두 사람의 나이의 곱이 $${prod}$일 때, ${names[0]}의 나이를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `${names[0]}의 나이를 $x$살이라 하면 $x(x-${diff})=${prod}$, $(x-${o})(x+${y})=0$\n$x>0$이므로 $${o}$살이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3d_u2_2_2_016":function() {
  const _l_res = (function() {
  const opt = pick([
    { ans: '$12$', dist: ['$6$', '$9$', '$15$', '$18$'], desc: '연속하는 세 정수' },
    { ans: '$24$', dist: ['$12$', '$18$', '$30$', '$36$'], desc: '연속하는 세 짝수' }
  ]);
  const mc = makeChoices(opt.ans, opt.dist);
  return {
    stem: `${opt.desc} 중에서 작은 두 수의 제곱의 합이 가장 큰 수의 제곱과 같다. 다음 중 세 수의 합이 될 수 있는 것을 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `가운데 수를 $x$라 하여 피타고라스 관계식을 세워 풀면 세 수의 합은 ${opt.ans}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3d_u2_2_2_017":function() {
  const _l_res = (function() {
  const x = randInt(2, 6);
  const w = randInt(6, 10), h = randInt(4, 8);
  const area = (w + x) * (h + x);
  return {
    stem: `가로의 길이와 세로의 길이가 각각 $${w}\\,\\mathrm{m}$, $${h}\\,\\mathrm{m}$인 직사각형 모양의 꽃밭이 있다. 가로의 길이와 세로의 길이를 똑같은 길이만큼 더 늘였더니 꽃밭의 넓이가 $${area}\\,\\mathrm{m}^{2}$가 되었다. 늘인 길이는 몇 $\\mathrm{m}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(x),
    solution: `늘인 길이를 $x\\,\\mathrm{m}$라 하면 $(${w}+x)(${h}+x)=${area}$\n$x^{2}+${w + h}x-${area - w * h}=0$, $(x-${x})(x+${w + h + x})=0$이므로 $x=${x}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3d_u2_2_2_019":function() {
  const _l_res = (function() {
  const t = randInt(4, 10);
  const v = 5 * t;
  const mc = makeChoices(`$${t}$초 후`, [`$${t - 2}$초 후`, `$${t - 1}$초 후`, `$${t + 1}$초 후`, `$${t + 2}$초 후`]);
  return {
    stem: `어느 불꽃 축제에서 초속 $${v}\\,\\mathrm{m}$로 지면과 수직이 되게 쏘아 올린 폭죽의 $x$초 후 지면으로부터의 높이는 $(${v}x-5x^{2})\\,\\mathrm{m}$이다. 이 폭죽이 지면에 떨어지는 것은 몇 초 후인지 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$${v}x-5x^{2}=0$에서 $-5x(x-${t})=0$\n$x>0$이므로 $${t}$초 후이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3d_u2_2_2_020":function() {
  const _l_res = (function() {
  const n = randInt(10, 22);
  const diff = randInt(2, 6);
  const total = n * (n + diff);
  const item = pick(['초콜릿', '사탕', '쿠키', '귤']);
  return {
    stem: `${item} $${total}$개를 모든 학생에게 남김없이 똑같이 나누어 주려고 한다. 한 학생에게 돌아가는 ${item} 수는 학생 수보다 $${diff}$개가 많다고 할 때, 학생 수를 구하시오.`,
    choices: [],
    answer: String(n),
    solution: `학생 수를 $x$명이라 하면 $x(x+${diff})=${total}$, $(x-${n})(x+${n + diff})=0$\n$x>0$이므로 $x=${n}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3d_u2_2_3_016":function() {
  const _l_res = (function() {
  const x = randInt(9, 16);
  const a = randInt(2, 4), b = randInt(2, 5);
  const wrong = x * (x + b);
  const right = x * (x - a);
  const mc = makeChoices(`$${right}$`, [`$${right - 10}$`, `$${right - 4}$`, `$${right + 4}$`, `$${right + 10}$`]);
  return {
    stem: `어떤 자연수와 그 수보다 $${a}$만큼 더 작은 수의 곱을 구하려다 잘못하여 $${b}$만큼 더 큰 수와의 곱을 구하였더니 $${wrong}$이 되었다. 처음에 구하려고 했던 수를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `어떤 자연수를 $x$라 하면 $x(x+${b})=${wrong}$, $(x-${x})(x+${x + b})=0$\n$x=${x}$이므로 처음에 구하려던 수는 $${x}\\times(${x}-${a})=${right}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3d_u2_2_3_017":function() {
  const _l_res = (function() {
  const x = randInt(2, 5);
  const w = randInt(24, 38), h = randInt(16, 28);
  const area = (w - x) * (h - x);
  const fig = (() => {
    const W = 250, H = 165;
    let body = `<rect x="35" y="25" width="180" height="110" fill="#dcfce7" stroke="#111" stroke-width="1.5"/>`;
    body += `<rect x="35" y="72" width="180" height="16" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>`;
    body += `<rect x="117" y="25" width="16" height="110" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>`;
    body += PT.text(125, 150, `${w} m`, { fs: 11 });
    body += PT.text(18, 80, `${h} m`, { fs: 11 });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 가로의 길이가 $${w}\\,\\mathrm{m}$, 세로의 길이가 $${h}\\,\\mathrm{m}$인 직사각형 모양의 땅에 폭이 $x\\,\\mathrm{m}$로 일정한 도로를 만들었다. 도로를 뺀 나머지 땅의 넓이가 $${area}\\,\\mathrm{m}^{2}$일 때, $x$의 값을 구하시오.`,
    choices: [],
    answer: String(x),
    solution: `$(${w}-x)(${h}-x)=${area}$에서 $(x-${x})(x-${w + h - x})=0$\n$0<x<${h}$이므로 $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3d_u2_2_3_018":function() {
  const _l_res = (function() {
  const r = randInt(6, 12);
  const c = r + randInt(3, 7);
  const sum = r + c, total = r * c;
  const mc = makeChoices(`$${c}$줄`, [`$${r}$줄`, `$${c - 1}$줄`, `$${c + 1}$줄`, `$${c + 2}$줄`]);
  return {
    stem: `강연회를 준비하기 위해 강당에 직사각형 형태로 좌석을 배치하려고 한다. 세로줄의 수가 가로줄의 수보다 많고, 세로줄의 수와 가로줄의 수의 합이 $${sum}$이 되도록 $${total}$명의 좌석을 배치할 때, 세로줄의 수를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `세로줄의 수를 $x$라 하면 $x(${sum}-x)=${total}$, $(x-${c})(x-${r})=0$\n세로줄이 더 많으므로 $${c}$줄이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3e_u2_2_1_015":function() {
  const _l_res = (function() {
  const n = randInt(5, 14);
  const sumSq = (n - 1) ** 2 + n ** 2 + (n + 1) ** 2;
  const sum = 3 * n;
  const mc = makeChoices(`$${sum}$`, [`$${sum - 6}$`, `$${sum - 3}$`, `$${sum + 3}$`, `$${sum + 6}$`]);
  return {
    stem: `연속하는 세 자연수의 제곱의 합이 $${sumSq}$이다. 이 세 자연수의 합을 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `가운데 수를 $x$라 하면 $(x-1)^{2}+x^{2}+(x+1)^{2}=${sumSq}$\n$3x^{2}+2=${sumSq}$, $x^{2}=${n * n}$이므로 $x=${n}$이고 세 수의 합은 $${sum}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3e_u2_2_1_016":function() {
  const _l_res = (function() {
  const y = randInt(5, 11);
  const diff = randInt(2, 4);
  const o = y + diff;
  const c = 2 * y * y - o * o;
  const n1 = pick(['정아', '지연이', '수빈이']);
  return {
    stem: `${n1}와 언니의 나이의 차는 $${diff}$살이고, 언니의 나이의 제곱은 ${n1}의 나이의 제곱의 $2$배보다 $${Math.abs(c)}$만큼 ${c >= 0 ? '적다' : '많다'}. ${n1}의 나이는 몇 살인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(y),
    solution: `${n1}의 나이를 $x$살이라 하면 $(x+${diff})^{2}=2x^{2}${c >= 0 ? '-' + c : '+' + (-c)}$\n정리하면 $x^{2}-${2 * diff}x-${diff * diff + c}=0$에서 양의 근 $x=${y}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3e_u2_2_1_018":function() {
  const _l_res = (function() {
  const c = randInt(2, 4);
  const b = randInt(6, 12);
  const side = b + 2 * c;
  const vol = c * b * b;
  const fig = (() => {
    const W = 200, H = 175;
    let body = `<rect x="35" y="20" width="130" height="130" fill="#fef3c7" stroke="#111" stroke-width="1.5"/>`;
    for (const [cx, cy] of [[35,20],[143,20],[35,128],[143,128]]) {
      body += `<rect x="${cx}" y="${cy}" width="22" height="22" fill="#fff" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>`;
    }
    body += PT.text(46, 10, `${c} cm`, { fs: 10, col: '#dc2626' });
    return PT.svg(W, H, body);
  })();
  const mc = makeChoices(`$${side}\\,\\mathrm{cm}$`, [`$${side - 2}\\,\\mathrm{cm}$`, `$${side - 1}\\,\\mathrm{cm}$`, `$${side + 1}\\,\\mathrm{cm}$`, `$${side + 2}\\,\\mathrm{cm}$`]);
  return {
    stem: `다음 그림과 같이 정사각형 모양 종이의 네 귀퉁이에서 한 변의 길이가 $${c}\\,\\mathrm{cm}$인 정사각형 모양을 잘라 내어 뚜껑이 없는 직육면체 모양의 상자를 만들었더니 부피가 $${vol}\\,\\mathrm{cm}^{3}$가 되었다. 처음 정사각형 모양 종이의 한 변의 길이를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `처음 한 변의 길이를 $x\\,\\mathrm{cm}$라 하면 $${c}(x-${2 * c})^{2}=${vol}$, $(x-${2 * c})^{2}=${b * b}$\n$x>${2 * c}$이므로 $x=${side}\\,\\mathrm{cm}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3e_u2_2_1_019":function() {
  const _l_res = (function() {
  const r = randInt(2, 6);
  const k = pick([4, 9]);
  const mult = k === 4 ? 1 : 2;
  const d = r * mult;
  const fig = (() => {
    const W = 200, H = 170;
    let body = `<circle cx="100" cy="85" r="62" fill="#dbeafe" stroke="#111" stroke-width="1.4"/>`;
    body += `<circle cx="100" cy="85" r="32" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
    body += PT.line(100, 85, 132, 85);
    body += PT.line(132, 85, 162, 85, { col: '#dc2626' });
    body += PT.text(147, 74, `${d} cm`, { fs: 10, col: '#dc2626' });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 어떤 원의 반지름의 길이를 $${d}\\,\\mathrm{cm}$만큼 늘였더니 전체 넓이가 처음 넓이의 $${k}$배가 되었다. 처음 원의 반지름의 길이는 몇 $\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(r),
    solution: `$\\pi(x+${d})^{2}=${k}\\pi x^{2}$에서 $x+${d}=${k === 4 ? 2 : 3}x$($x>0$)이므로 $x=${r}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3e_u2_2_2_016":function() {
  const _l_res = (function() {
  const k = randInt(2, 8);
  const a = 2 * k, b = 2 * k + 2;
  const sumSq = a * a + b * b, prod = a * b;
  const mc = makeChoices(`$${prod}$`, [`$${prod - 16}$`, `$${prod - 8}$`, `$${prod + 8}$`, `$${prod + 16}$`]);
  return {
    stem: `연속하는 두 양의 짝수의 제곱의 합이 $${sumSq}$이다. 이때 두 짝수의 곱을 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$x^{2}+(x+2)^{2}=${sumSq}$에서 $(x-${a})(x+${b})=0$\n두 수는 $${a}$, $${b}$이므로 곱은 $${prod}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3e_u2_2_2_017":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const diff = randInt(2, 6);
  const b = a + diff;
  const sumSq = a * a + b * b;
  return {
    stem: `두 자연수의 차는 $${diff}$이고 두 수의 제곱의 합은 $${sumSq}$이다. 두 자연수의 합을 구하시오.`,
    choices: [],
    answer: String(a + b),
    solution: `작은 수를 $x$라 하면 $x^{2}+(x+${diff})^{2}=${sumSq}$, $(x-${a})(x+${b})=0$\n두 수는 $${a}$, $${b}$이므로 합은 $${a + b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3e_u2_2_2_018":function() {
  const _l_res = (function() {
  const x = randInt(3, 6);
  const w = randInt(20, 36);
  const b = w - 2 * x;
  const area = x * b;
  const fig = (() => {
    const W = 260, H = 125;
    let body = `<rect x="35" y="30" width="190" height="55" fill="none" stroke="#111" stroke-width="1.5"/>`;
    body += `<rect x="85" y="30" width="90" height="55" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>`;
    body += PT.text(130, 105, `${w} cm`, { fs: 11 });
    return PT.svg(W, H, body);
  })();
  const mc = makeChoices(`$${b}\\,\\mathrm{cm}$`, [`$${b - 4}\\,\\mathrm{cm}$`, `$${b - 2}\\,\\mathrm{cm}$`, `$${b + 2}\\,\\mathrm{cm}$`, `$${b + 4}\\,\\mathrm{cm}$`]);
  return {
    stem: `다음 그림과 같이 너비가 $${w}\\,\\mathrm{cm}$인 양철판의 양쪽을 같은 너비로 직각으로 접어서 단면의 넓이가 $${area}\\,\\mathrm{cm}^{2}$가 되도록 물받이를 만들려고 한다. 물받이의 밑면의 너비가 높이보다 길 때, 밑면의 너비를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `높이를 $x\\,\\mathrm{cm}$라 하면 $x(${w}-2x)=${area}$, $(x-${x})(2x-${b})=0$\n밑면이 높이보다 길므로 $x=${x}$, 밑면은 $${b}\\,\\mathrm{cm}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3e_u2_2_2_019":function() {
  const _l_res = (function() {
  const x = randInt(5, 12);
  const a = randInt(2, 5), b = randInt(1, Math.min(4, x - 3));
  const area = (x + a) * (x - b);
  const fig = (() => {
    const W = 210, H = 165;
    let body = `<rect x="40" y="30" width="95" height="95" fill="#dcfce7" stroke="#111" stroke-width="1.4"/>`;
    body += `<rect x="40" y="30" width="125" height="72" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,2"/>`;
    body += PT.text(88, 138, 'x m', { fs: 11 });
    body += PT.text(150, 118, `+${a} m`, { fs: 10, col: '#2563eb' });
    body += PT.text(22, 110, `-${b} m`, { fs: 10, col: '#dc2626' });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 한 변의 길이가 $x\\,\\mathrm{m}$인 정사각형 모양의 꽃밭을 가로의 길이는 $${a}\\,\\mathrm{m}$ 늘이고, 세로의 길이는 $${b}\\,\\mathrm{m}$ 줄였더니 넓이가 $${area}\\,\\mathrm{m}^{2}$가 되었다. $x$의 값을 구하시오.`,
    choices: [],
    answer: String(x),
    solution: `$(x+${a})(x-${b})=${area}$에서 $(x-${x})(x+${x + a - b})=0$\n$x>${b}$이므로 $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3e_u2_2_2_020":function() {
  const _l_res = (function() {
  const s1 = randInt(3, 6), s2 = s1 + randInt(2, 5);
  const len = s1 + s2, area = s1 * s1 + s2 * s2;
  const fig = (() => {
    const W = 240, H = 175;
    const sc = 150 / len;
    const xA = 45, xP = xA + s2 * sc, xB = xA + len * sc, y0 = 145;
    let body = `<rect x="${xA}" y="${y0 - s2 * sc}" width="${s2 * sc}" height="${s2 * sc}" fill="#e0f2fe" stroke="#111" stroke-width="1.4"/>`;
    body += `<rect x="${xP}" y="${y0 - s1 * sc}" width="${s1 * sc}" height="${s1 * sc}" fill="#fef3c7" stroke="#111" stroke-width="1.4"/>`;
    body += PT.line(xA, y0, xB, y0, { sw: 2 });
    body += PT.text((xA + xB) / 2, y0 + 18, `${len} cm`, { fs: 11 });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 길이가 $${len}\\,\\mathrm{cm}$인 선분을 두 부분으로 나누어 각각을 한 변으로 하는 두 개의 정사각형을 만들었더니 두 정사각형의 넓이의 합이 $${area}\\,\\mathrm{cm}^{2}$가 되었다. 작은 정사각형의 한 변의 길이는 몇 $\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(s1),
    solution: `작은 정사각형의 한 변을 $x\\,\\mathrm{cm}$라 하면 $x^{2}+(${len}-x)^{2}=${area}$, $(x-${s1})(x-${s2})=0$\n작은 변이므로 $x=${s1}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3e_u2_2_3_001":function() {
  const _l_res = (function() {
  const c1 = randInt(2, 5), c2 = randInt(2, 6);
  const poolT = [`x+${c1}=x^{2}+2x`, `${c1}x^{2}-x=x^{2}+${c2}`, `(x-1)(x+${c1})=0`];
  const poolF = [`${c1}x^{2}-${c2}`, `x^{2}+${c1}=x(x+${c2})`, `x^{3}-x^{2}=x^{3}`];
  const k = pick([1, 2, 3]);
  const all = shuffle(shuffle(poolT).slice(0, k).map(s => ({ s, ok: true })).concat(shuffle(poolF).slice(0, 4 - k).map(s => ({ s, ok: false }))));
  const marks = ['ㄱ.', 'ㄴ.', 'ㄷ.', 'ㄹ.'];
  return {
    stem: `다음 $<$보기$>$에서 $x$에 대한 이차방정식인 것의 개수를 구하시오.\n$<$보기$>$ ${all.map((o, i) => `${marks[i]} $${o.s}$`).join(' ')}`,
    choices: [],
    answer: String(k),
    solution: `등식이면서 좌변으로 정리했을 때 $x$에 대한 이차식$=0$ 꼴인 것은 ${k}개이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3e_u2_2_3_017":function() {
  const _l_res = (function() {
  const h = randInt(8, 16);
  const diff = randInt(3, 7);
  const w = h + diff, area = w * h;
  const mc = makeChoices(`$${w}\\,\\mathrm{cm}$`, [`$${w - 2}\\,\\mathrm{cm}$`, `$${w - 1}\\,\\mathrm{cm}$`, `$${w + 1}\\,\\mathrm{cm}$`, `$${w + 2}\\,\\mathrm{cm}$`]);
  return {
    stem: `가로의 길이가 세로의 길이보다 $${diff}\\,\\mathrm{cm}$ 더 긴 직사각형이 있다. 이 직사각형의 넓이가 $${area}\\,\\mathrm{cm}^{2}$일 때, 가로의 길이를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `가로의 길이를 $x\\,\\mathrm{cm}$라 하면 $x(x-${diff})=${area}$, $(x-${w})(x+${h})=0$\n$x>0$이므로 $${w}\\,\\mathrm{cm}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3e_u2_2_3_018":function() {
  const _l_res = (function() {
  const x = randInt(5, 10);
  const w = randInt(40, 60);
  const b = w - 2 * x;
  const area = x * b;
  const fig = (() => {
    const W = 260, H = 125;
    let body = `<rect x="35" y="30" width="190" height="55" fill="none" stroke="#111" stroke-width="1.5"/>`;
    body += `<rect x="85" y="30" width="90" height="55" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>`;
    body += PT.text(130, 105, `${w} cm`, { fs: 11 });
    return PT.svg(W, H, body);
  })();
  const mc = makeChoices(`$${x}\\,\\mathrm{cm}$`, [`$${x - 2}\\,\\mathrm{cm}$`, `$${x - 1}\\,\\mathrm{cm}$`, `$${x + 1}\\,\\mathrm{cm}$`, `$${x + 2}\\,\\mathrm{cm}$`]);
  return {
    stem: `다음 그림과 같이 폭이 $${w}\\,\\mathrm{cm}$인 철판의 양쪽을 같은 길이만큼 직각으로 접어 올려 물받이를 만드는데, 직사각형 모양의 색칠한 부분의 넓이가 $${area}\\,\\mathrm{cm}^{2}$가 되도록 하려고 한다. 물받이의 밑면이 높이보다 길 때, 높이를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `높이를 $x\\,\\mathrm{cm}$라 하면 $x(${w}-2x)=${area}$, $(x-${x})(2x-${b})=0$\n밑면이 더 길므로 $x=${x}\\,\\mathrm{cm}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3f_u2_2_1_001":function() {
  const _l_res = (function() {
  const c1 = randInt(2, 6), c2 = randInt(3, 15);
  const poolT = [`${c1}x^{2}-${c2}=0`, `x(x-${c1})=3`, `${c1}x^{2}+x=x^{2}-1`];
  const poolF = [`x^{2}-${c1}x=x(x-1)`, `x^{2}-4=(x+2)^{2}`, `(x+${c1})(x-2)=x^{2}`];
  const k = pick([1, 2, 3]);
  const all = shuffle(shuffle(poolT).slice(0, k).map(s => ({ s, ok: true })).concat(shuffle(poolF).slice(0, 4 - k).map(s => ({ s, ok: false }))));
  const marks = ['ㄱ.', 'ㄴ.', 'ㄷ.', 'ㄹ.'];
  return {
    stem: `다음 중에서 이차방정식인 것의 개수를 구하시오.\n${all.map((o, i) => `${marks[i]} $${o.s}$`).join(' ')}`,
    choices: [],
    answer: String(k),
    solution: `모두 좌변으로 이항하여 정리했을 때 이차식이 남는 것은 ${k}개이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3f_u2_2_1_011":function() {
  const _l_res = (function() {
  const poolT = [`3x^{2}-5x-1=0`, `x^{2}-4x-3=0`, `2x^{2}+3x-2=0`];
  const poolF = [`x^{2}=6(x-2)`, `9x^{2}-6x+1=0`, `x^{2}+2x+5=0`];
  const k = pick([1, 2, 3]);
  const all = shuffle(shuffle(poolT).slice(0, k).map(s => ({ s, ok: true })).concat(shuffle(poolF).slice(0, 4 - k).map(s => ({ s, ok: false }))));
  const marks = ['ㄱ.', 'ㄴ.', 'ㄷ.', 'ㄹ.'];
  return {
    stem: `다음 이차방정식 중에서 서로 다른 두 근을 갖는 것의 개수를 구하시오.\n${all.map((o, i) => `${marks[i]} $${o.s}$`).join(' ')}`,
    choices: [],
    answer: String(k),
    solution: `판별식 $b^{2}-4ac>0$인 이차방정식의 개수는 ${k}개이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3f_u2_2_1_015":function() {
  const _l_res = (function() {
  const x = randInt(3, 7);
  const s0 = randInt(5, 9);
  const sFut = s0 + x;
  const fFut = Math.floor((sFut * sFut) / 3);
  // Make sure sFut is divisible by 3
  const sF = pick([9, 12, 15]);
  const sNow = randInt(4, sF - 2);
  const xAns = sF - sNow;
  const fNow = (sF * sF) / 3 - xAns;
  const mc = makeChoices(`$${xAns}$년 후`, [`$${xAns - 2}$년 후`, `$${xAns - 1}$년 후`, `$${xAns + 1}$년 후`, `$${xAns + 2}$년 후`]);
  return {
    stem: `현재 아버지의 나이는 $${fNow}$살, 아들의 나이는 $${sNow}$살이다. 아버지의 나이의 $3$배와 아들의 나이의 제곱이 같아지는 것은 몇 년 후인지 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$x$년 후라 하면 $3(${fNow}+x)=(${sNow}+x)^{2}$\n$x^{2}+${2 * sNow - 3}x+${sNow * sNow - 3 * fNow}=0$, $x>0$이므로 $x=${xAns}$년 후이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3f_u2_2_1_018":function() {
  const _l_res = (function() {
  const x = randInt(5, 10);
  const w = 4 * x, area = 2 * x * x;
  const fig = (() => {
    const W = 250, H = 125;
    let body = `<rect x="35" y="30" width="180" height="55" fill="none" stroke="#111" stroke-width="1.5"/>`;
    body += `<rect x="85" y="30" width="80" height="55" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>`;
    body += PT.text(60, 18, 'x cm', { fs: 10, col: '#dc2626' });
    body += PT.text(125, 102, `${w} cm`, { fs: 11 });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 폭이 $${w}\\,\\mathrm{cm}$인 철판의 양쪽을 같은 길이만큼 직각으로 접어 올려 물받이를 만들려고 한다. 접은 부분의 한쪽 길이를 $x\\,\\mathrm{cm}$라 할 때, 단면의 넓이가 $${area}\\,\\mathrm{cm}^{2}$가 되도록 하는 $x$의 값을 구하시오.`,
    choices: [],
    answer: String(x),
    solution: `$x(${w}-2x)=${area}$에서 $(x-${x})^{2}=0$이므로 $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3f_u2_2_1_019":function() {
  const _l_res = (function() {
  const x = randInt(2, 5);
  const w = randInt(22, 34), h = randInt(16, 26);
  const area = (w - x) * (h - x);
  const fig = (() => {
    const W = 250, H = 165;
    let body = `<rect x="35" y="25" width="180" height="110" fill="#bbf7d0" stroke="#111" stroke-width="1.5"/>`;
    body += `<rect x="35" y="72" width="180" height="16" fill="#e5e7eb" stroke="#64748b" stroke-width="1"/>`;
    body += `<rect x="117" y="25" width="16" height="110" fill="#e5e7eb" stroke="#64748b" stroke-width="1"/>`;
    body += PT.text(125, 150, `${w} m`, { fs: 11 });
    body += PT.text(18, 80, `${h} m`, { fs: 11 });
    return PT.svg(W, H, body);
  })();
  const mc = makeChoices(`$${x}$`, [`$${x - 1}$`, `$${x + 1}$`, `$${x + 2}$`, `$${x + 3}$`]);
  return {
    stem: `가로, 세로의 길이가 각각 $${w}\\,\\mathrm{m}$, $${h}\\,\\mathrm{m}$인 직사각형 모양의 잔디밭에 다음 그림과 같이 폭이 $x\\,\\mathrm{m}$로 일정한 길을 냈더니 잔디밭의 넓이가 $${area}\\,\\mathrm{m}^{2}$가 되었다. $x$의 값을 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$(${w}-x)(${h}-x)=${area}$에서 $(x-${x})(x-${w + h - x})=0$\n$0<x<${h}$이므로 $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3f_u2_2_1_020":function() {
  const _l_res = (function() {
  const t = randInt(4, 8);
  const v = (4.9 * t).toFixed(1);
  const mc = makeChoices(`$${t}$초 후`, [`$${t - 2}$초 후`, `$${t - 1}$초 후`, `$${t + 1}$초 후`, `$${t + 2}$초 후`]);
  return {
    stem: `물 로켓을 지면에서 수직인 방향으로 초속 $${v}\\,\\mathrm{m}$로 쏘아 올렸을 때 $x$초 후의 높이는 $(-4.9x^{2}+${v}x)\\,\\mathrm{m}$라 한다. 발사한 지 몇 초 후에 지면에 떨어지는지 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$-4.9x^{2}+${v}x=0$에서 $-4.9x(x-${t})=0$\n$x>0$이므로 $${t}$초 후이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3f_u2_2_2_001":function() {
  const _l_res = (function() {
  const a = randInt(2, 5);
  const poolT = [`(x-${a})(x+4)=0\\;[${a}]`, `x^{2}-${a * a}=0\\;[-${a}]`, `x^{2}-${a}x=0\\;[${a}]`];
  const poolF = [`3x^{2}-9x=0\\;[-3]`, `x^{2}-4=0\\;[4]`, `(x+${a})^{2}=0\\;[${a}]`];
  const k = pick([1, 2, 3]);
  const all = shuffle(shuffle(poolT).slice(0, k).map(s => ({ s, ok: true })).concat(shuffle(poolF).slice(0, 4 - k).map(s => ({ s, ok: false }))));
  const marks = ['ㄱ.', 'ㄴ.', 'ㄷ.', 'ㄹ.'];
  return {
    stem: `다음 중에서 [ ] 안의 수가 주어진 이차방정식의 해인 것의 개수를 구하시오.\n${all.map((o, i) => `${marks[i]} $${o.s}$`).join(' ')}`,
    choices: [],
    answer: String(k),
    solution: `각 수를 대입하여 등식이 성립하는 것은 ${k}개이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3f_u2_2_2_006":function() {
  const _l_res = (function() {
  const c = randInt(2, 6);
  const d = 1;
  let k = 1;
  for (let i = 1; i <= 100; i++) {
    const val = c * i + d;
    const sq = Math.round(Math.sqrt(val));
    if (sq * sq === val) { k = i; break; }
  }
  return {
    stem: `이차방정식 $(x-1)^{2}=${c}k+${d}$의 해가 모두 정수가 되도록 하는 가장 작은 자연수 $k$의 값을 구하시오.`,
    choices: [],
    answer: String(k),
    solution: `$${c}k+${d}$가 제곱수가 되는 가장 작은 자연수 $k$를 찾으면 $k=${k}$일 때 $${c * k + d}=${Math.round(Math.sqrt(c * k + d))}^{2}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3f_u2_2_2_014":function() {
  const _l_res = (function() {
  const a = randInt(3, 8);
  const b = randInt(1, 9);
  const num = 10 * a + b;
  const sum = a + b, diff = num - a * b;
  return {
    stem: `다음을 모두 만족시키는 두 자리의 자연수를 구하시오.\n(가) 십의 자리와 일의 자리의 숫자의 합은 $${sum}$이다.\n(나) 두 자리 자연수는 각 자리의 숫자의 곱보다 $${diff}$만큼 크다.`,
    choices: [],
    answer: String(num),
    solution: `십의 자리 숫자를 $x$라 하면 $10x+(${sum}-x)=x(${sum}-x)+${diff}$\n$x^{2}-${sum - 9}x+${sum - diff}=0$, $x=${a}$이므로 구하는 수는 $${num}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3f_u2_2_2_015":function() {
  const _l_res = (function() {
  const n = randInt(6, 12);
  const diff = randInt(2, 5);
  const total = n * (n - diff);
  const item = pick(['사탕', '초콜릿', '지우개']);
  const mc = makeChoices(`$${n}$명`, [`$${n - 2}$명`, `$${n - 1}$명`, `$${n + 1}$명`, `$${n + 2}$명`]);
  return {
    stem: `어느 수업 시간에 ${item} $${total}$개를 한 모둠의 학생들에게 남김없이 똑같이 나누어 주려고 한다. 한 사람이 받을 ${item} 수가 모둠의 학생 수보다 $${diff}$만큼 적다고 할 때, 모둠의 학생 수를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `학생 수를 $x$명이라 하면 $x(x-${diff})=${total}$, $(x-${n})(x+${n - diff})=0$\n$x>0$이므로 $${n}$명이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3f_u2_2_2_017":function() {
  const _l_res = (function() {
  const a = randInt(3, 6), b = a + randInt(2, 5);
  const len = a + b, area = a * a + b * b;
  const fig = (() => {
    const W = 240, H = 175;
    const sc = 150 / len;
    const xB = 45, xC = xB + b * sc, xE = xB + len * sc, y0 = 145;
    let body = `<rect x="${xB}" y="${y0 - b * sc}" width="${b * sc}" height="${b * sc}" fill="#e0f2fe" stroke="#111" stroke-width="1.4"/>`;
    body += `<rect x="${xC}" y="${y0 - a * sc}" width="${a * sc}" height="${a * sc}" fill="#fef3c7" stroke="#111" stroke-width="1.4"/>`;
    body += PT.line(xB, y0, xE, y0, { sw: 2 });
    body += PT.text(xB, y0 + 14, 'B'); body += PT.text(xC, y0 + 14, 'C'); body += PT.text(xE, y0 + 14, 'E');
    return PT.svg(W, H, body);
  })();
  const mc = makeChoices(`$${b}\\,\\mathrm{cm}$`, [`$${a}\\,\\mathrm{cm}$`, `$${b - 1}\\,\\mathrm{cm}$`, `$${b + 1}\\,\\mathrm{cm}$`, `$${b + 2}\\,\\mathrm{cm}$`]);
  return {
    stem: `다음 그림과 같이 길이가 $${len}\\,\\mathrm{cm}$인 $\\overline{BE}$ 위의 한 점 $C$를 잡아 $\\overline{BC}$와 $\\overline{CE}$를 한 변으로 하는 정사각형을 만들었다. 두 정사각형의 넓이의 합이 $${area}\\,\\mathrm{cm}^{2}$이고 $\\overline{BC}>\\overline{CE}$일 때, $\\overline{BC}$의 길이를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$\\overline{BC}=x\\,\\mathrm{cm}$라 하면 $x^{2}+(${len}-x)^{2}=${area}$, $(x-${b})(x-${a})=0$\n$\\overline{BC}>\\overline{CE}$이므로 $${b}\\,\\mathrm{cm}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3f_u2_2_2_018":function() {
  const _l_res = (function() {
  const t = randInt(2, 6);
  const b = randInt(8, 16);
  const a = 2 * b + t;
  const fig = (() => {
    const W = 220, H = 140;
    let body = `<rect x="40" y="25" width="140" height="80" fill="#e0e7ff" stroke="#111" stroke-width="1.5"/>`;
    body += PT.text(110, 120, `${a} cm`, { fs: 11 });
    body += PT.text(20, 65, `${b} cm`, { fs: 11 });
    return PT.svg(W, H, body);
  })();
  const mc = makeChoices(`$${t}$초 후`, [`$${t - 1}$초 후`, `$${t + 1}$초 후`, `$${t + 2}$초 후`, `$${t + 3}$초 후`]);
  return {
    stem: `다음 그림과 같이 가로, 세로의 길이가 각각 $${a}\\,\\mathrm{cm}$, $${b}\\,\\mathrm{cm}$인 직사각형에서 가로의 길이는 매초 $1\\,\\mathrm{cm}$씩 줄어들고, 세로의 길이는 매초 $2\\,\\mathrm{cm}$씩 늘어날 때, 처음 직사각형과 넓이가 같아지는 것은 몇 초 후인지 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$(${a}-t)(${b}+2t)=${a * b}$에서 $-2t^{2}+${2 * a - b}t=0$\n$t>0$이므로 $${t}$초 후이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3f_u2_2_2_019":function() {
  const _l_res = (function() {
  const c = randInt(2, 4);
  const b = randInt(12, 22);
  const side = b + 2 * c, vol = c * b * b;
  const fig = (() => {
    const W = 200, H = 175;
    let body = `<rect x="35" y="20" width="130" height="130" fill="#fef3c7" stroke="#111" stroke-width="1.5"/>`;
    for (const [cx, cy] of [[35,20],[143,20],[35,128],[143,128]]) {
      body += `<rect x="${cx}" y="${cy}" width="22" height="22" fill="#fff" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>`;
    }
    body += PT.text(46, 10, `${c} cm`, { fs: 10, col: '#dc2626' });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같은 정사각형 모양의 종이의 네 귀퉁이를 한 변의 길이가 $${c}\\,\\mathrm{cm}$인 정사각형 모양으로 잘라 내고 그 나머지로 부피가 $${vol}\\,\\mathrm{cm}^{3}$인 상자를 만들었다. 처음 정사각형 모양의 종이의 한 변의 길이는 몇 $\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(side),
    solution: `$${c}(x-${2 * c})^{2}=${vol}$에서 $(x-${2 * c})^{2}=${b * b}$, $x=${side}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3f_u2_2_2_020":function() {
  const _l_res = (function() {
  const n = randInt(8, 14);
  const diag = n * (n - 3) / 2;
  const names = { 8:'팔각형', 9:'구각형', 10:'십각형', 11:'십일각형', 12:'십이각형', 13:'십삼각형', 14:'십사각형', 15:'십오각형', 16:'십육각형' };
  const mc = makeChoices(names[n], [names[n - 2] || '육각형', names[n - 1] || '칠각형', names[n + 1], names[n + 2]]);
  return {
    stem: `꼭짓점의 개수가 $n$개인 다각형의 대각선의 개수는 $\\dfrac{n(n-3)}{2}$개이다. 대각선의 개수가 $${diag}$개인 다각형을 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$\\dfrac{n(n-3)}{2}=${diag}$에서 $(n-${n})(n+${n - 3})=0$\n$n=${n}$이므로 ${names[n]}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3f_u2_2_3_007":function() {
  const _l_res = (function() {
  const a = randInt(2, 6);
  const c = pick([2, 3, 5, 6, 7]);
  return {
    stem: `이차방정식 $(x-${a})^{2}=${c}k$의 서로 다른 두 근이 정수가 되도록 하는 가장 작은 자연수 $k$의 값을 구하시오.`,
    choices: [],
    answer: String(c),
    solution: `$${c}k$가 $0$이 아닌 제곱수가 되어야 하므로 가장 작은 자연수 $k$는 $${c}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3f_u2_2_3_011":function() {
  const _l_res = (function() {
  const a = randInt(2, 5);
  const p = randInt(1, 4);
  const b = 2 * a * p;
  const c = randInt(1, 5);
  const maxK = a * p * p - c;
  const mc = makeChoices(`$${maxK}$`, [`$${maxK - 2}$`, `$${maxK - 1}$`, `$${maxK + 1}$`, `$${maxK + 2}$`]);
  return {
    stem: `이차방정식 $${a}x^{2}-${b}x+k+${c}=0$이 해를 갖도록 하는 정수 $k$의 값 중에서 가장 큰 수를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `판별식 $\\dfrac{D}{4}=${a * a * p * p}-${a}(k+${c})\\ge 0$에서 $k\\le ${maxK}$이므로 가장 큰 정수는 $${maxK}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3f_u2_2_3_016":function() {
  const _l_res = (function() {
  const r = randInt(2, 5);
  const k = pick([3, 8, 15]);
  const mult = Math.round(Math.sqrt(k + 1)) - 1;
  const x = r * mult;
  const fig = (() => {
    const W = 200, H = 170;
    let body = `<circle cx="100" cy="85" r="62" fill="#dbeafe" stroke="#111" stroke-width="1.4"/>`;
    body += `<circle cx="100" cy="85" r="32" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
    body += PT.line(100, 85, 132, 85);
    body += PT.line(132, 85, 162, 85, { col: '#dc2626' });
    body += PT.text(116, 74, `${r} cm`, { fs: 10 });
    body += PT.text(147, 74, 'x cm', { fs: 10, col: '#dc2626' });
    return PT.svg(W, H, body);
  })();
  const mc = makeChoices(`$${x}$`, [`$${x - 1}$`, `$${x + 1}$`, `$${x + 2}$`, `$${x + 3}$`]);
  return {
    stem: `다음 그림과 같이 반지름의 길이가 $${r}\\,\\mathrm{cm}$인 원에서 반지름의 길이를 $x\\,\\mathrm{cm}$만큼 늘였더니 색칠한 부분의 넓이가 처음 원의 넓이의 $${k}$배가 되었다. $x$의 값을 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$\\pi(${r}+x)^{2}-\\pi\\cdot ${r}^{2}=${k}\\pi\\cdot ${r}^{2}$에서 $(${r}+x)^{2}=${k + 1}\\cdot ${r}^{2}$\n$x>0$이므로 $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3f_u2_2_3_020":function() {
  const _l_res = (function() {
  const n = randInt(8, 16);
  const total = n * (n + 1);
  const fig = (() => {
    const W = 250, H = 95;
    let body = '';
    const xs = [30, 95, 175];
    for (let k = 1; k <= 3; k++) {
      for (let r = 0; r < k; r++) for (let c = 0; c <= k; c++) {
        body += `<circle cx="${xs[k - 1] + c * 11}" cy="${25 + r * 11}" r="4" fill="#1e293b"/>`;
      }
      body += PT.text(xs[k - 1] + k * 5, 76, `[${k}단계]`, { fs: 10 });
    }
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림은 각 단계마다 바둑돌의 개수를 늘려 가며 가로가 세로보다 $1$개 더 많은 직사각형 모양으로 배열한 것이다. 바둑돌 $${total}$개로 이루어진 직사각형은 몇 단계인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(n),
    solution: `$n$단계의 바둑돌 개수는 $n(n+1)=${total}$이므로 $(n-${n})(n+${n + 1})=0$\n$n>0$이므로 $${n}$단계이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3g_u3_1_1_016":function() {
  const _l_res = (function() {
  const n = randInt(5, 12);
  const diff = 2 * n * (n + 1) - (n + 2) ** 2;
  const mc = makeChoices(`$${n + 2}$`, [`$${n}$`, `$${n + 1}$`, `$${n + 3}$`, `$${n + 4}$`]);
  return {
    stem: `연속하는 세 자연수에서 가장 큰 수의 제곱은 다른 두 수의 곱의 $2$배보다 $${diff}$만큼 작다고 한다. 세 수 중 가장 큰 수를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `가장 큰 수를 $x$라 하면 $x^{2}=2(x-1)(x-2)-${diff}$\n$(x-${n + 2})(x+${n - 4})=0$이므로 $x=${n + 2}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3g_u3_1_1_017":function() {
  const _l_res = (function() {
  const y = randInt(8, 15);
  const diff = randInt(2, 5);
  const o = y + diff, k = randInt(6, 10);
  const c = y * y - k * o;
  const name = pick(['수지', '지민이', '서현이']);
  return {
    stem: `${name}의 언니의 나이는 ${name}의 나이보다 $${diff}$살이 많고, ${name}의 나이의 제곱은 언니의 나이의 $${k}$배보다 $${Math.abs(c)}$살이 ${c >= 0 ? '많다' : '적다'}. ${name}의 나이는 몇 살인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(y),
    solution: `${name}의 나이를 $x$살이라 하면 $x^{2}=${k}(x+${diff})${c >= 0 ? '+' + c : c}$\n양의 근을 구하면 $x=${y}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3g_u3_1_1_018":function() {
  const _l_res = (function() {
  const x = randInt(40, 70);
  const a = randInt(15, 30), b = randInt(10, 20);
  const area = (x + a) * (x - b);
  const fig = (() => {
    const W = 210, H = 160;
    let body = `<rect x="40" y="25" width="95" height="95" fill="#e0f2fe" stroke="#111" stroke-width="1.4"/>`;
    body += `<rect x="40" y="25" width="125" height="72" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,2"/>`;
    body += PT.text(150, 110, `+${a}`, { fs: 10, col: '#2563eb' });
    body += PT.text(22, 108, `-${b}`, { fs: 10, col: '#dc2626' });
    return PT.svg(W, H, body);
  })();
  const mc = makeChoices(`$${x}\\,\\mathrm{cm}$`, [`$${x - 10}\\,\\mathrm{cm}$`, `$${x - 5}\\,\\mathrm{cm}$`, `$${x + 5}\\,\\mathrm{cm}$`, `$${x + 10}\\,\\mathrm{cm}$`]);
  return {
    stem: `다음 그림과 같이 정사각형 모양의 게시판을 가로의 길이는 $${a}\\,\\mathrm{cm}$ 늘이고, 세로의 길이는 $${b}\\,\\mathrm{cm}$ 줄였더니 넓이가 $${area}\\,\\mathrm{cm}^{2}$인 직사각형이 되었다. 처음 정사각형 모양 게시판의 한 변의 길이를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `한 변의 길이를 $x\\,\\mathrm{cm}$라 하면 $(x+${a})(x-${b})=${area}$\n$x>${b}$이므로 $x=${x}\\,\\mathrm{cm}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3g_u3_1_1_019":function() {
  const _l_res = (function() {
  const x = randInt(2, 5);
  const bw = randInt(14, 24), bh = randInt(10, 16);
  const w = bw + 2 * x, h = bh + 2 * x, vol = x * bw * bh;
  const fig = (() => {
    const W = 240, H = 160;
    let body = `<rect x="35" y="25" width="170" height="105" fill="#fef9c3" stroke="#111" stroke-width="1.5"/>`;
    for (const [cx, cy] of [[35,25],[183,25],[35,108],[183,108]]) {
      body += `<rect x="${cx}" y="${cy}" width="22" height="22" fill="#fff" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>`;
    }
    body += PT.text(120, 145, `${w} cm`, { fs: 11 });
    body += PT.text(16, 77, `${h} cm`, { fs: 11 });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 가로의 길이, 세로의 길이가 각각 $${w}\\,\\mathrm{cm}$, $${h}\\,\\mathrm{cm}$인 직사각형 모양의 종이의 네 귀퉁이에서 크기가 같은 정사각형 모양을 오려 내어 부피가 $${vol}\\,\\mathrm{cm}^{3}$인 뚜껑 없는 상자를 만들었다. 오려 낸 정사각형의 한 변의 길이는 몇 $\\mathrm{cm}$인지 구하시오. (단, 단위 제외, 정수인 해)`,
    choices: [],
    answer: String(x),
    solution: `$x(${w}-2x)(${h}-2x)=${vol}$을 만족하는 자연수 해를 구하면 $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3g_u3_1_1_020":function() {
  const _l_res = (function() {
  const t1 = randInt(2, 4), t2 = t1 + randInt(2, 4);
  const h0 = randInt(10, 25);
  const v = 5 * (t1 + t2), h = h0 + 5 * t1 * t2;
  const mc = makeChoices(`$${t1}$초, $${t2}$초`, [`$${t1 - 1}$초, $${t2}$초`, `$${t1}$초, $${t2 + 1}$초`, `$${t1 + 1}$초, $${t2 + 1}$초`, `$${t1}$초, $${t2 + 2}$초`]);
  return {
    stem: `지면으로부터 $${h0}\\,\\mathrm{m}$ 높이의 건물 꼭대기에서 똑바로 위로 쏘아 올린 물 로켓이 $t$초 후에 지면으로부터 $(-5t^{2}+${v}t+${h0})\\,\\mathrm{m}$의 높이에 있다고 한다. 높이가 $${h}\\,\\mathrm{m}$가 되는 시각을 모두 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$-5t^{2}+${v}t+${h0}=${h}$에서 $(t-${t1})(t-${t2})=0$\n따라서 $${t1}$초, $${t2}$초이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3g_u3_1_2_013":function() {
  const _l_res = (function() {
  const m = randInt(2, 4);
  const b = 2 * m, m2 = m * m;
  const mc = makeChoices('ㄴ, ㄷ', ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄱ, ㄴ, ㄷ']);
  return {
    stem: `이차방정식 $x^{2}-${b}x+k=0$에 대한 설명으로 옳은 것을 $<$보기$>$에서 모두 고른 것은?\n$<$보기$>$ ㄱ. $k=${m2}$이면 서로 다른 두 근을 갖는다. ㄴ. $k=${m2 - 1}$일 때, 두 근은 모두 정수이다. ㄷ. $k<${m2}$이면 서로 다른 두 근을 갖는다.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `ㄱ. $k=${m2}$이면 중근을 갖는다(거짓).\nㄴ. $x^{2}-${b}x+${m2 - 1}=(x-${m - 1})(x-${m + 1})=0$이므로 두 근이 정수이다(참).\nㄷ. 판별식 $D/4=${m2}-k>0$이므로 참이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3g_u3_1_2_015":function() {
  const _l_res = (function() {
  const a = randInt(5, 12), diff = randInt(3, 6);
  const b = a + diff, prod = a * b, sum = a + b;
  const mc = makeChoices(`$${sum}$`, [`$${sum - 4}$`, `$${sum - 2}$`, `$${sum + 2}$`, `$${sum + 4}$`]);
  return {
    stem: `차가 $${diff}$인 두 자연수의 곱이 $${prod}$일 때, 두 자연수의 합은?`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$x(x+${diff})=${prod}$에서 $(x-${a})(x+${b})=0$\n두 수는 $${a}$, $${b}$이므로 합은 $${sum}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3g_u3_1_2_017":function() {
  const _l_res = (function() {
  const n = randInt(8, 16), diff = randInt(2, 6);
  const total = n * (n - diff);
  const item = pick(['볼펜', '지우개', '사탕']);
  const mc = makeChoices(`$${n}$명`, [`$${n - 2}$명`, `$${n - 1}$명`, `$${n + 1}$명`, `$${n + 2}$명`]);
  return {
    stem: `${item} $${total}$개를 학생들에게 똑같이 나누어 주었다. 한 학생이 받은 ${item}의 수는 학생 수보다 $${diff}$만큼 작다고 할 때, 학생 수는?`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$x(x-${diff})=${total}$에서 $(x-${n})(x+${n - diff})=0$\n$x>0$이므로 $${n}$명이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3g_u3_1_2_019":function() {
  const _l_res = (function() {
  const s = randInt(8, 16), diff = randInt(2, 6);
  const b = s + diff, area = s * s + b * b;
  return {
    stem: `크고 작은 두 개의 정사각형이 있다. 두 정사각형의 넓이의 합은 $${area}\\,\\mathrm{cm}^{2}$이고, 큰 정사각형의 한 변의 길이는 작은 정사각형의 한 변의 길이보다 $${diff}\\,\\mathrm{cm}$만큼 길다. 큰 정사각형의 한 변의 길이는 몇 $\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(b),
    solution: `큰 정사각형의 한 변을 $x\\,\\mathrm{cm}$라 하면 $x^{2}+(x-${diff})^{2}=${area}$, $(x-${b})(x+${s})=0$\n$x>0$이므로 $x=${b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3g_u3_1_2_020":function() {
  const _l_res = (function() {
  const x = randInt(4, 8), w = randInt(30, 46);
  const area = x * (w - 2 * x);
  const fig = (() => {
    const W = 250, H = 120;
    let body = `<rect x="35" y="25" width="180" height="55" fill="none" stroke="#111" stroke-width="1.5"/>`;
    body += `<rect x="85" y="25" width="80" height="55" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>`;
    body += PT.text(125, 98, `${w} cm`, { fs: 11 });
    return PT.svg(W, H, body);
  })();
  const mc = makeChoices(`$${x}\\,\\mathrm{cm}$`, [`$${x - 2}\\,\\mathrm{cm}$`, `$${x - 1}\\,\\mathrm{cm}$`, `$${x + 1}\\,\\mathrm{cm}$`, `$${x + 2}\\,\\mathrm{cm}$`]);
  return {
    stem: `다음 그림과 같이 폭이 $${w}\\,\\mathrm{cm}$인 직사각형 모양의 철판의 양쪽을 같은 높이만큼 직각으로 접어 올려 물받이를 만들려고 한다. 색칠한 부분의 넓이가 $${area}\\,\\mathrm{cm}^{2}$이고 밑면이 높이보다 길 때, 높이를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$x(${w}-2x)=${area}$에서 $(x-${x})(2x-${w - 2 * x})=0$\n밑면이 더 길므로 $x=${x}\\,\\mathrm{cm}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3g_u3_1_3_004":function() {
  const _l_res = (function() {
  const k = pick([1, 2, 4]);
  let cnt = 0;
  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a * a - 4 * k * b >= 0) cnt++;
  const g = gcd(cnt, 36);
  const ans = `$${frac(cnt, 36)}$`;
  const mc = makeChoices(ans, [`$${frac(cnt + 1, 36)}$`, `$${frac(Math.max(1, cnt - 1), 36)}$`, `$${frac(cnt + 2, 36)}$`, `$${frac(Math.max(1, cnt - 2), 36)}$`]);
  return {
    stem: `서로 다른 두 개의 주사위를 동시에 던져서 첫 번째 주사위에서 나온 눈의 수를 $a$, 두 번째 주사위에서 나온 눈의 수를 $b$라고 할 때, 이차방정식 $x^{2}+ax+${k}b=0$이 해를 가질 확률을 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$D=a^{2}-${4 * k}b\\ge 0$을 만족하는 순서쌍 $(a, b)$는 모두 $${cnt}$개이므로 확률은 ${ans}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3g_u3_1_3_019":function() {
  const _l_res = (function() {
  const d = randInt(2, 5);
  const fig = (() => {
    const W = 200, H = 170;
    let body = `<circle cx="100" cy="85" r="62" fill="#dbeafe" stroke="#111" stroke-width="1.4"/>`;
    body += `<circle cx="100" cy="85" r="38" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
    body += PT.line(100, 85, 138, 85);
    body += PT.line(138, 85, 162, 85, { col: '#dc2626' });
    body += PT.text(150, 74, `${d} cm`, { fs: 10, col: '#dc2626' });
    return PT.svg(W, H, body);
  })();
  const ans = `$${d}+${d}\\sqrt{2}\\,\\mathrm{cm}$`;
  const mc = makeChoices(ans, [`$${d}\\sqrt{2}\\,\\mathrm{cm}$`, `$${d}+\\sqrt{2}\\,\\mathrm{cm}$`, `$${2 * d}+\\sqrt{2}\\,\\mathrm{cm}$`, `$${d}+${d}\\sqrt{3}\\,\\mathrm{cm}$`]);
  return {
    stem: `다음 그림과 같이 어떤 원에서 반지름의 길이를 $${d}\\,\\mathrm{cm}$만큼 늘인 원의 넓이는 처음 원의 넓이의 $2$배가 되었다. 처음 원의 반지름의 길이는?`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$\\pi(x+${d})^{2}=2\\pi x^{2}$에서 $x^{2}-${2 * d}x-${d * d}=0$\n$x>0$이므로 $x=${d}+${d}\\sqrt{2}\\,\\mathrm{cm}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3g_u3_1_3_020":function() {
  const _l_res = (function() {
  const c = randInt(2, 4);
  const bw = randInt(8, 14), diff = randInt(3, 6);
  const bh = bw - diff, vol = c * bw * bh;
  const origW = bw + 2 * c;
  const fig = (() => {
    const W = 240, H = 160;
    let body = `<rect x="35" y="25" width="170" height="105" fill="#fef9c3" stroke="#111" stroke-width="1.5"/>`;
    for (const [cx, cy] of [[35,25],[183,25],[35,108],[183,108]]) {
      body += `<rect x="${cx}" y="${cy}" width="22" height="22" fill="#fff" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>`;
    }
    body += PT.text(46, 15, `${c} cm`, { fs: 10, col: '#dc2626' });
    return PT.svg(W, H, body);
  })();
  const mc = makeChoices(`$${origW}\\,\\mathrm{cm}$`, [`$${origW - 2}\\,\\mathrm{cm}$`, `$${origW - 1}\\,\\mathrm{cm}$`, `$${origW + 1}\\,\\mathrm{cm}$`, `$${origW + 2}\\,\\mathrm{cm}$`]);
  return {
    stem: `다음 그림과 같이 가로의 길이가 세로의 길이보다 $${diff}\\,\\mathrm{cm}$ 더 긴 직사각형 모양의 종이가 있다. 이 종이의 네 귀퉁이에서 한 변의 길이가 $${c}\\,\\mathrm{cm}$인 정사각형을 잘라 내어 부피가 $${vol}\\,\\mathrm{cm}^{3}$인 상자를 만들었을 때, 처음 종이의 가로의 길이를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$${c}(x-${2 * c})(x-${diff + 2 * c})=${vol}$에서 $x=${origW}\\,\\mathrm{cm}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3h_u2_2_1_014":function() {
  const _l_res = (function() {
  const n = randInt(4, 11);
  const sumSq = n * n + (n + 1) ** 2, prod = n * (n + 1);
  return {
    stem: `연속하는 두 자연수의 제곱의 합이 $${sumSq}$일 때, 두 자연수의 곱을 구하시오.`,
    choices: [],
    answer: String(prod),
    solution: `$x^{2}+(x+1)^{2}=${sumSq}$에서 $(x-${n})(x+${n + 1})=0$\n두 수는 $${n}$, $${n + 1}$이므로 곱은 $${prod}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3h_u2_2_1_015":function() {
  const _l_res = (function() {
  const x = randInt(8, 14);
  const a = randInt(2, 5), b = randInt(1, 3);
  const area = ((x - a) + x) * (x - b) / 2;
  const fig = (() => {
    const W = 220, H = 145;
    let body = `<polygon points="55,30 145,30 185,115 40,115" fill="#e0f2fe" stroke="#111" stroke-width="1.5"/>`;
    body += PT.line(70, 30, 70, 115, { dash: '3,2' });
    body += PT.text(100, 18, `x-${a} cm`, { fs: 10 });
    body += PT.text(112, 130, `x cm`, { fs: 10 });
    body += PT.text(92, 72, `x-${b} cm`, { fs: 10 });
    return PT.svg(W, H, body);
  })();
  const mc = makeChoices(`$${x}$`, [`$${x - 2}$`, `$${x - 1}$`, `$${x + 1}$`, `$${x + 2}$`]);
  return {
    stem: `다음 그림과 같이 윗변이 $(x-${a})\\,\\mathrm{cm}$, 아랫변이 $x\\,\\mathrm{cm}$, 높이가 $(x-${b})\\,\\mathrm{cm}$인 사다리꼴의 넓이가 $${area}\\,\\mathrm{cm}^{2}$일 때, $x$의 값을 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$\\dfrac{1}{2}(2x-${a})(x-${b})=${area}$에서 양의 근을 구하면 $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3h_u2_2_1_016":function() {
  const _l_res = (function() {
  const x = randInt(2, 5);
  const w = randInt(24, 36), h = randInt(16, 26);
  const area = (w - x) * (h - x);
  const fig = (() => {
    const W = 250, H = 165;
    let body = `<rect x="35" y="25" width="180" height="110" fill="#bbf7d0" stroke="#111" stroke-width="1.5"/>`;
    body += `<rect x="35" y="72" width="180" height="16" fill="#e5e7eb" stroke="#64748b" stroke-width="1"/>`;
    body += `<rect x="117" y="25" width="16" height="110" fill="#e5e7eb" stroke="#64748b" stroke-width="1"/>`;
    body += PT.text(125, 150, `${w} m`, { fs: 11 });
    body += PT.text(18, 80, `${h} m`, { fs: 11 });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 가로 $${w}\\,\\mathrm{m}$, 세로 $${h}\\,\\mathrm{m}$인 직사각형 모양의 공원에 폭이 일정한 길이 있다. 이 길을 제외한 공원의 넓이가 $${area}\\,\\mathrm{m}^{2}$일 때, 길의 폭은 몇 $\\mathrm{m}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(x),
    solution: `$(${w}-x)(${h}-x)=${area}$에서 $(x-${x})(x-${w + h - x})=0$\n$0<x<${h}$이므로 $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3h_u2_2_1_017":function() {
  const _l_res = (function() {
  const t1 = randInt(2, 3), t2 = t1 + randInt(2, 4);
  const v = (4.9 * (t1 + t2)).toFixed(1), h = (4.9 * t1 * t2).toFixed(1);
  return {
    stem: `지면에서 초속 $${v}\\,\\mathrm{m}$로 쏘아 올린 물체의 $t$초 후의 높이가 $(${v}t-4.9t^{2})\\,\\mathrm{m}$라고 한다. 이 물체의 높이가 처음으로 $${h}\\,\\mathrm{m}$가 되는 것은 몇 초 후인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(t1),
    solution: `$${v}t-4.9t^{2}=${h}$에서 $(t-${t1})(t-${t2})=0$\n처음으로 되는 때이므로 $t=${t1}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3h_u2_2_1_018":function() {
  const _l_res = (function() {
  const x = randInt(5, 10);
  const w = 4 * x, area = 2 * x * x;
  const fig = (() => {
    const W = 250, H = 120;
    let body = `<rect x="35" y="25" width="180" height="55" fill="none" stroke="#111" stroke-width="1.5"/>`;
    body += `<rect x="85" y="25" width="80" height="55" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>`;
    body += PT.text(125, 98, `${w} cm`, { fs: 11 });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 폭이 $${w}\\,\\mathrm{cm}$인 철판의 양쪽을 $x\\,\\mathrm{cm}$만큼 직각으로 접어 올려 물받이를 만들려고 한다. 색칠한 부분의 넓이가 $${area}\\,\\mathrm{cm}^{2}$일 때, $x$의 값을 구하시오.`,
    choices: [],
    answer: String(x),
    solution: `$x(${w}-2x)=${area}$에서 $(x-${x})^{2}=0$이므로 $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3h_u2_2_1_019":function() {
  const _l_res = (function() {
  const s = randInt(5, 11), diff = randInt(4, 9);
  const b = s + diff, area = s * s + b * b;
  const fig = (() => {
    const W = 220, H = 150;
    let body = `<rect x="30" y="30" width="90" height="90" fill="#e0f2fe" stroke="#111" stroke-width="1.4"/>`;
    body += `<rect x="130" y="60" width="60" height="60" fill="#fef3c7" stroke="#111" stroke-width="1.4"/>`;
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 크고 작은 두 개의 정사각형이 있다. 두 정사각형의 넓이의 합은 $${area}\\,\\mathrm{cm}^{2}$이고, 큰 정사각형의 한 변의 길이는 작은 정사각형의 한 변의 길이보다 $${diff}\\,\\mathrm{cm}$만큼 길다. 작은 정사각형의 한 변의 길이는 몇 $\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(s),
    solution: `$x^{2}+(x+${diff})^{2}=${area}$에서 $(x-${s})(x+${b})=0$\n$x>0$이므로 $x=${s}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3h_u2_2_2_014":function() {
  const _l_res = (function() {
  const n = randInt(12, 22);
  const prod = n * (n + 1), diff = (n + 1) ** 2 - n * n;
  const mc = makeChoices(`$${diff}$`, [`$${diff - 4}$`, `$${diff - 2}$`, `$${diff + 2}$`, `$${diff + 4}$`]);
  return {
    stem: `연속하는 두 자연수의 곱이 $${prod}$일 때, 이 두 자연수의 제곱의 차를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$x(x+1)=${prod}$에서 $x=${n}$이므로 두 수는 $${n}$, $${n + 1}$이고 제곱의 차는 $${n + 1}^{2}-${n}^{2}=${diff}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3h_u2_2_2_015":function() {
  const _l_res = (function() {
  const y = randInt(6, 12), diff = randInt(2, 4);
  const o = y + diff, c = 2 * y * y - o * o;
  const name = pick(['현지', '민지', '수아']);
  return {
    stem: `언니는 ${name}보다 $${diff}$살 많다고 한다. 언니의 나이를 제곱하면 ${name}의 나이의 제곱의 $2$배보다 $${Math.abs(c)}$만큼 ${c >= 0 ? '작다' : '크다'}고 할 때, 언니의 나이는 몇 살인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(o),
    solution: `${name}의 나이를 $x$살이라 하면 $(x+${diff})^{2}=2x^{2}${c >= 0 ? '-' + c : '+' + (-c)}$\n$x=${y}$이므로 언니의 나이는 $${o}$살이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3h_u2_2_2_016":function() {
  const _l_res = (function() {
  const h = randInt(5, 10), top = randInt(4, 8);
  const area = (top + h) * h / 2;
  return {
    stem: `어떤 사다리꼴의 아랫변의 길이와 높이는 같고, 윗변의 길이는 $${top}\\,\\mathrm{cm}$이다. 이 사다리꼴의 넓이가 $${area}\\,\\mathrm{cm}^{2}$일 때, 높이는 몇 $\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(h),
    solution: `높이를 $x\\,\\mathrm{cm}$라 하면 $\\dfrac{1}{2}(${top}+x)x=${area}$, $(x-${h})(x+${top + h})=0$\n$x>0$이므로 $x=${h}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3h_u2_2_2_017":function() {
  const _l_res = (function() {
  const x = randInt(2, 5), w = randInt(16, 26), h = randInt(12, 18);
  const area = (w - x) * (h - x);
  const fig = (() => {
    const W = 250, H = 165;
    let body = `<rect x="35" y="25" width="180" height="110" fill="#bbf7d0" stroke="#111" stroke-width="1.5"/>`;
    body += `<rect x="35" y="72" width="180" height="16" fill="#e5e7eb" stroke="#64748b" stroke-width="1"/>`;
    body += `<rect x="117" y="25" width="16" height="110" fill="#e5e7eb" stroke="#64748b" stroke-width="1"/>`;
    body += PT.text(125, 150, `${w} m`, { fs: 11 });
    body += PT.text(18, 80, `${h} m`, { fs: 11 });
    return PT.svg(W, H, body);
  })();
  const mc = makeChoices(`$${x}\\,\\mathrm{m}$`, [`$${x - 1}\\,\\mathrm{m}$`, `$${x + 1}\\,\\mathrm{m}$`, `$${x + 2}\\,\\mathrm{m}$`, `$${x + 3}\\,\\mathrm{m}$`]);
  return {
    stem: `다음 그림과 같이 가로의 길이가 $${w}\\,\\mathrm{m}$이고, 세로의 길이가 $${h}\\,\\mathrm{m}$인 직사각형 모양의 잔디밭에 폭이 일정한 산책로를 만들려고 한다. 잔디밭의 넓이가 $${area}\\,\\mathrm{m}^{2}$일 때, 산책로의 폭을 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$(${w}-x)(${h}-x)=${area}$에서 $(x-${x})(x-${w + h - x})=0$\n$0<x<${h}$이므로 $${x}\\,\\mathrm{m}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3h_u2_2_2_018":function() {
  const _l_res = (function() {
  const t1 = randInt(2, 3), t2 = t1 + randInt(2, 4);
  const h0 = randInt(1, 5), v = 5 * (t1 + t2), h = h0 + 5 * t1 * t2;
  return {
    stem: `야구 경기에서 어떤 타자가 친 야구공의 $x$초 후의 높이는 $(-5x^{2}+${v}x+${h0})\\,\\mathrm{m}$이다. 야구공의 높이가 두 번째로 $${h}\\,\\mathrm{m}$가 되는 때는 몇 초 후인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(t2),
    solution: `$-5x^{2}+${v}x+${h0}=${h}$에서 $(x-${t1})(x-${t2})=0$\n두 번째로 되는 때는 $x=${t2}$초 후이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3h_u2_2_2_019":function() {
  const _l_res = (function() {
  const n = randInt(10, 18), diag = n * (n - 3) / 2;
  return {
    stem: `정$n$각형의 대각선의 개수는 $\\dfrac{n(n-3)}{2}$이다. 대각선의 개수가 $${diag}$인 정다각형이 정$n$각형일 때, $n$의 값을 구하시오.`,
    choices: [],
    answer: String(n),
    solution: `$\\dfrac{n(n-3)}{2}=${diag}$에서 $(n-${n})(n+${n - 3})=0$이므로 $n=${n}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3h_u2_2_2_020":function() {
  const _l_res = (function() {
  const d = randInt(2, 5);
  const ans = `$${2 * d}+${d}\\sqrt{2}\\,\\mathrm{cm}$`;
  const mc = makeChoices(ans, [`$${d}+${d}\\sqrt{2}\\,\\mathrm{cm}$`, `$${2 * d}+\\sqrt{2}\\,\\mathrm{cm}$`, `$${d}\\sqrt{2}\\,\\mathrm{cm}$`, `$${2 * d}+${d}\\sqrt{3}\\,\\mathrm{cm}$`]);
  return {
    stem: `어떤 원의 반지름의 길이를 $${d}\\,\\mathrm{cm}$만큼 줄이면 그 원의 넓이는 처음 원의 넓이의 $\\dfrac{1}{2}$이 된다고 한다. 처음 원의 반지름의 길이를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$\\pi(r-${d})^{2}=\\dfrac{1}{2}\\pi r^{2}$에서 $r^{2}-${4 * d}r+${2 * d * d}=0$\n$r>${d}$이므로 $r=${2 * d}+${d}\\sqrt{2}\\,\\mathrm{cm}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3h_u2_2_3_006":function() {
  const _l_res = (function() {
  const a = randInt(2, 5);
  const poolT = [`x^{2}-${2 * a}x=-${a * a}`, `(x+${a})^{2}=0`, `4x^{2}-${4 * a}x+${a * a}=0`];
  const poolF = [`x^{2}-${2 * a}x-${a * a}=0`, `x^{2}+${2 * a}x-${a * a}=0`, `x^{2}+${a * a}=0`];
  const k = pick([1, 2, 3]);
  const all = shuffle(shuffle(poolT).slice(0, k).map(s => `$${s}$`).concat(shuffle(poolF).slice(0, 5 - k).map(s => `$${s}$`)));
  return {
    stem: `다음 다섯 개의 이차방정식 중에서 중근을 갖는 것의 개수를 구하시오.\n${all.join(', ')}`,
    choices: [],
    answer: String(k),
    solution: `좌변으로 이항했을 때 (완전제곱식)$=0$ 꼴이 되는 것은 ${k}개이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3h_u2_2_3_014":function() {
  const _l_res = (function() {
  const x = randInt(5, 11);
  // x(x+1) = 2(3x+3) -> x=6; generalize: x(x+1) = k*(3x+3) - c? No, keep x(x+1)=2(x+x+1+x+2) + d
  const k = pick([2, 3]);
  const d = x * (x + 1) - k * (3 * x + 3);
  const mc = makeChoices(`$${x}$`, [`$${x - 2}$`, `$${x - 1}$`, `$${x + 1}$`, `$${x + 2}$`]);
  return {
    stem: `연속하는 세 자연수가 있다. 작은 두 수의 곱이 세 수의 합의 $${k}$배${d === 0 ? '와 같을' : (d > 0 ? '보다 ' + d + '만큼 클' : '보다 ' + (-d) + '만큼 작을')} 때, 세 자연수 중 가장 작은 수를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `가장 작은 수를 $x$라 하면 $x(x+1)=${k}(3x+3)${d === 0 ? '' : (d > 0 ? '+' + d : d)}$이므로 $x=${x}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3h_u2_2_3_015":function() {
  const _l_res = (function() {
  const y = randInt(4, 9), diff = randInt(2, 5);
  const o = y + diff, c = y * y - 3 * o;
  return {
    stem: `형의 나이는 동생의 나이보다 $${diff}$살이 많다고 한다. 동생의 나이의 제곱은 형의 나이의 $3$배보다 $${Math.abs(c)}$만큼 ${c >= 0 ? '클' : '작을'} 때, 형의 나이는 몇 살인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(o),
    solution: `동생의 나이를 $x$살이라 하면 $x^{2}=3(x+${diff})${c >= 0 ? '+' + c : c}$, $x=${y}$이므로 형의 나이는 $${o}$살이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3h_u2_2_3_016":function() {
  const _l_res = (function() {
  const t = pick([30, 40, 50]);
  const tNeg = pick([10, 15, 20]);
  const v = 5 * (t - tNeg), h0 = 5 * t * tNeg;
  const mc = makeChoices(`$${t}$초 후`, [`$${t - 10}$초 후`, `$${t - 5}$초 후`, `$${t + 5}$초 후`, `$${t + 10}$초 후`]);
  return {
    stem: `지면으로부터 높이가 $${h0}\\,\\mathrm{m}$인 어느 화산이 폭발하여 초속 $${v}\\,\\mathrm{m}$로 용암이 분출되었다. 분출물의 $t$초 후의 높이가 $(-5t^{2}+${v}t+${h0})\\,\\mathrm{m}$일 때, 분출물이 지면에 떨어지는 것은 몇 초 후인지 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$-5t^{2}+${v}t+${h0}=0$에서 $(t-${t})(t+${tNeg})=0$\n$t>0$이므로 $${t}$초 후이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3h_u2_2_3_017":function() {
  const _l_res = (function() {
  const c = randInt(2, 4), b = randInt(5, 10);
  const side = b + 2 * c, vol = c * b * b;
  const fig = (() => {
    const W = 200, H = 175;
    let body = `<rect x="35" y="20" width="130" height="130" fill="#fef3c7" stroke="#111" stroke-width="1.5"/>`;
    for (const [cx, cy] of [[35,20],[143,20],[35,128],[143,128]]) {
      body += `<rect x="${cx}" y="${cy}" width="22" height="22" fill="#fff" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>`;
    }
    body += PT.text(46, 10, `${c} cm`, { fs: 10, col: '#dc2626' });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 정사각형 모양의 종이에서 네 귀퉁이를 한 변의 길이가 $${c}\\,\\mathrm{cm}$인 정사각형 모양으로 잘라 내어 뚜껑이 없는 직육면체 모양의 상자를 만들었다. 이 상자의 부피가 $${vol}\\,\\mathrm{cm}^{3}$일 때, 처음 정사각형의 한 변의 길이는 몇 $\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(side),
    solution: `$${c}(x-${2 * c})^{2}=${vol}$에서 $x-${2 * c}=${b}$, $x=${side}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3h_u2_2_3_018":function() {
  const _l_res = (function() {
  const bp = randInt(4, 7), ap = bp + randInt(2, 5);
  const len = ap + bp, area = ap * ap + bp * bp;
  const fig = (() => {
    const W = 250, H = 180;
    const s = 155 / len;
    const xA = 45, xP = xA + ap * s, xB = xA + len * s, y0 = 150;
    let body = `<rect x="${xA}" y="${y0 - ap * s}" width="${ap * s}" height="${ap * s}" fill="#e0f2fe" stroke="#111" stroke-width="1.4"/>`;
    body += `<rect x="${xP}" y="${y0 - bp * s}" width="${bp * s}" height="${bp * s}" fill="#fef3c7" stroke="#111" stroke-width="1.4"/>`;
    body += PT.line(xA, y0, xB, y0, { sw: 2 });
    body += PT.text(xA, y0 + 14, 'A'); body += PT.text(xP, y0 + 14, 'P'); body += PT.text(xB, y0 + 14, 'B');
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 길이가 $${len}\\,\\mathrm{cm}$인 선분 $AB$ 위에 $\\overline{AP}>\\overline{BP}$가 되도록 점 $P$를 잡아 $\\overline{AP}$와 $\\overline{BP}$를 한 변으로 하는 정사각형을 만들었다. 두 정사각형의 넓이의 합이 $${area}\\,\\mathrm{cm}^{2}$일 때, $\\overline{AP}$의 길이는 몇 $\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(ap),
    solution: `$x^{2}+(${len}-x)^{2}=${area}$에서 $(x-${ap})(x-${bp})=0$이므로 $x=${ap}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3i_u3_1_1_001":function() {
  const _l_res = (function() {
  const c1 = randInt(2, 5), c2 = randInt(2, 6);
  const poolT = [`${c1}x(x+1)=-${c2}x^{2}`, `x^{2}-${c1}=0`, `(x+${c1})^{2}=2x`];
  const poolF = [`x^{2}+${c1}x=${c2}x+x^{2}`, `(x-1)(x+${c1})=x^{2}`, `x^{3}+x^{2}=x^{3}`];
  const k = pick([1, 2, 3]);
  const all = shuffle(shuffle(poolT).slice(0, k).map(s => ({ s, ok: true })).concat(shuffle(poolF).slice(0, 4 - k).map(s => ({ s, ok: false }))));
  const marks = ['ㄱ.', 'ㄴ.', 'ㄷ.', 'ㄹ.'];
  return {
    stem: `다음 $<$보기$>$ 중에서 이차방정식인 것의 개수를 구하시오.\n$<$보기$>$ ${all.map((o, i) => `${marks[i]} $${o.s}$`).join(' ')}`,
    choices: [],
    answer: String(k),
    solution: `모두 좌변으로 이항하여 정리했을 때 $x^{2}$ 항이 살아남는 등식은 ${k}개이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3i_u3_1_1_013":function() {
  const _l_res = (function() {
  const p = randInt(3, 6);
  const c = pick([1, 3, 5]);
  const maxK = Math.floor((p * p - c) / 2);
  return {
    stem: `이차방정식 $x^{2}-${2 * p}x+2k+${c}=0$이 해를 갖도록 하는 정수 $k$의 값 중 가장 큰 수를 구하시오.`,
    choices: [],
    answer: String(maxK),
    solution: `$\\dfrac{D}{4}=${p * p}-(2k+${c})\\ge 0$에서 $k\\le ${frac(p * p - c, 2)}$이므로 가장 큰 정수는 $${maxK}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3i_u3_1_1_014":function() {
  const _l_res = (function() {
  const x = randInt(5, 11);
  const a = randInt(1, 3);
  const rhs = (x - a) ** 2;
  // k*x + c = (x-a)^2
  const k = randInt(3, 7);
  const c = rhs - k * x;
  const mc = makeChoices(`$${x}$`, [`$${x - 2}$`, `$${x - 1}$`, `$${x + 1}$`, `$${x + 2}$`]);
  return {
    stem: `어떤 자연수의 $${k}$배에 $${Math.abs(c)}$을 ${c >= 0 ? '더한' : '뺀'} 수는 어떤 자연수에서 $${a}$을 뺀 수의 제곱과 같다고 한다. 이때 어떤 자연수를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `어떤 자연수를 $x$라 하면 $${k}x${c >= 0 ? '+' + c : c}=(x-${a})^{2}$\n$x>${a}$이므로 $x=${x}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3i_u3_1_1_015":function() {
  const _l_res = (function() {
  const n = randInt(8, 16), diff = randInt(3, 7);
  const total = n * (n - diff);
  const item = pick(['사과', '귤', '오렌지']);
  const mc = makeChoices(`$${n}$명`, [`$${n - 2}$명`, `$${n - 1}$명`, `$${n + 1}$명`, `$${n + 2}$명`]);
  return {
    stem: `${item} $${total}$개를 학생들에게 똑같이 나누어 주려고 한다. 한 명의 학생이 가지게 되는 ${item}의 수가 학생 수보다 $${diff}$만큼 작다고 할 때, 학생 수를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `학생 수를 $x$명이라 하면 $x(x-${diff})=${total}$, $(x-${n})(x+${n - diff})=0$\n$x>0$이므로 $${n}$명이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3i_u3_1_1_017":function() {
  const _l_res = (function() {
  const r = randInt(6, 12), x = randInt(2, r - 2);
  const area = (r - x) ** 2;
  return {
    stem: `반지름의 길이가 $${r}\\,\\mathrm{cm}$인 원의 반지름의 길이를 $x\\,\\mathrm{cm}$만큼 줄였더니 넓이는 $${area}\\pi\\,\\mathrm{cm}^{2}$가 되었다. 이때 $x$의 값을 구하시오.`,
    choices: [],
    answer: String(x),
    solution: `$\\pi(${r}-x)^{2}=${area}\\pi$에서 $(${r}-x)^{2}=${area}$, $0<x<${r}$이므로 $x=${x}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3i_u3_1_1_018":function() {
  const _l_res = (function() {
  const x = randInt(2, 5), w = randInt(26, 40), h = randInt(18, 28);
  const area = (w - x) * (h - x);
  const fig = (() => {
    const W = 250, H = 165;
    let body = `<rect x="35" y="25" width="180" height="110" fill="#bbf7d0" stroke="#111" stroke-width="1.5"/>`;
    body += `<rect x="35" y="72" width="180" height="16" fill="#e5e7eb" stroke="#64748b" stroke-width="1"/>`;
    body += `<rect x="117" y="25" width="16" height="110" fill="#e5e7eb" stroke="#64748b" stroke-width="1"/>`;
    body += PT.text(125, 150, `${w} m`, { fs: 11 });
    body += PT.text(18, 80, `${h} m`, { fs: 11 });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 가로와 세로의 길이가 $${w}\\,\\mathrm{m}$, $${h}\\,\\mathrm{m}$인 직사각형 모양의 꽃밭에 폭이 일정한 산책로를 만들었더니 산책로를 제외한 꽃밭의 넓이가 $${area}\\,\\mathrm{m}^{2}$가 되었다. 산책로의 폭은 몇 $\\mathrm{m}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(x),
    solution: `$(${w}-x)(${h}-x)=${area}$에서 $(x-${x})(x-${w + h - x})=0$\n$0<x<${h}$이므로 $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3i_u3_1_1_019":function() {
  const _l_res = (function() {
  const t1 = randInt(2, 3), t2 = t1 + randInt(2, 4);
  const v = 5 * (t1 + t2), h = 5 * t1 * t2;
  const mc = makeChoices(`$${t1}$초, $${t2}$초`, [`$${t1 - 1}$초, $${t2}$초`, `$${t1}$초, $${t2 + 1}$초`, `$${t1 + 1}$초, $${t2 + 1}$초`, `$${t1}$초, $${t2 + 2}$초`]);
  return {
    stem: `지면에서 초속 $${v}\\,\\mathrm{m}$로 똑바로 위로 쏘아 올린 공의 $t$초 후의 높이가 $(${v}t-5t^{2})\\,\\mathrm{m}$라고 한다. 이 공의 높이가 $${h}\\,\\mathrm{m}$가 되는 시각을 모두 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$${v}t-5t^{2}=${h}$에서 $(t-${t1})(t-${t2})=0$이므로 $${t1}$초, $${t2}$초이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3i_u3_1_1_020":function() {
  const _l_res = (function() {
  const n = randInt(12, 22), s = n * (n + 1) / 2;
  const mc = makeChoices(`$${n}$`, [`$${n - 2}$`, `$${n - 1}$`, `$${n + 1}$`, `$${n + 2}$`]);
  return {
    stem: `$1$부터 자연수 $n$까지의 합은 $\\dfrac{n(n+1)}{2}$이다. $1$부터 어떤 자연수 $n$까지를 모두 더했더니 $${s}$이 되었다. 이때 $n$의 값을 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$\\dfrac{n(n+1)}{2}=${s}$에서 $(n-${n})(n+${n + 1})=0$\n$n>0$이므로 $n=${n}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3i_u3_1_2_013":function() {
  const _l_res = (function() {
  const k = randInt(3, 9);
  const a = 2 * k - 1, b = 2 * k + 1;
  const sumSq = a * a + b * b;
  const mc = makeChoices(`$${b}$`, [`$${b - 4}$`, `$${b - 2}$`, `$${b + 2}$`, `$${b + 4}$`]);
  return {
    stem: `연속하는 두 양의 홀수의 제곱의 합이 $${sumSq}$일 때, 두 홀수 중 큰 수를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$(x-2)^{2}+x^{2}=${sumSq}$에서 $(x-${b})(x+${a})=0$\n$x>0$이므로 큰 수는 $${b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3i_u3_1_2_014":function() {
  const _l_res = (function() {
  const y = randInt(6, 12), diff = randInt(3, 6);
  const o = y + diff, c = o * o - 2 * y * y;
  const mc = makeChoices(`$${o + y}$살`, [`$${o + y - 4}$살`, `$${o + y - 2}$살`, `$${o + y + 2}$살`, `$${o + y + 4}$살`]);
  return {
    stem: `형은 동생보다 $${diff}$살이 많다. 형의 나이의 제곱은 동생의 나이의 제곱의 $2$배보다 $${Math.abs(c)}$이 ${c >= 0 ? '크다' : '작다'}고 할 때, 형제의 나이의 합을 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `동생의 나이를 $x$살이라 하면 $(x+${diff})^{2}=2x^{2}${c >= 0 ? '+' + c : c}$\n$x=${y}$이므로 형은 $${o}$살, 합은 $${o + y}$살이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3i_u3_1_2_017":function() {
  const _l_res = (function() {
  const d = randInt(2, 4);
  const x = 3 * d;
  const areaDiff = (x + d) ** 2 - 2 * ((x - d) ** 2);
  // Let's fix clean: (x+d)^2 = k*(x-d)^2 -> pick x = 3*d => (4d)^2 = 4*(2d)^2!
  const mc = makeChoices(`$${x}\\,\\mathrm{cm}$`, [`$${x - 2}\\,\\mathrm{cm}$`, `$${x - 1}\\,\\mathrm{cm}$`, `$${x + 1}\\,\\mathrm{cm}$`, `$${x + 2}\\,\\mathrm{cm}$`]);
  return {
    stem: `어떤 정사각형에서 각 변의 길이를 $${d}\\,\\mathrm{cm}$씩 늘인 정사각형의 넓이는 각 변의 길이를 $${d}\\,\\mathrm{cm}$씩 줄인 정사각형의 넓이의 $4$배이다. 처음 정사각형의 한 변의 길이를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$(x+${d})^{2}=4(x-${d})^{2}$에서 $x+${d}=2(x-${d})$($x>${d}$)이므로 $x=${x}\\,\\mathrm{cm}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3i_u3_1_2_018":function() {
  const _l_res = (function() {
  const r = randInt(8, 16), x = randInt(2, 5);
  const diff = (r + x) ** 2 - r * r;
  const fig = (() => {
    const W = 200, H = 170;
    let body = `<circle cx="100" cy="85" r="62" fill="#fef3c7" stroke="#111" stroke-width="1.4"/>`;
    body += `<circle cx="100" cy="85" r="38" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
    body += PT.line(100, 85, 138, 85);
    body += PT.line(138, 85, 162, 85, { col: '#dc2626' });
    body += PT.text(119, 74, `${r} cm`, { fs: 10 });
    return PT.svg(W, H, body);
  })();
  const mc = makeChoices(`$${x}\\,\\mathrm{cm}$`, [`$${x - 1}\\,\\mathrm{cm}$`, `$${x + 1}\\,\\mathrm{cm}$`, `$${x + 2}\\,\\mathrm{cm}$`, `$${x + 3}\\,\\mathrm{cm}$`]);
  return {
    stem: `다음 그림과 같이 반지름의 길이가 $${r}\\,\\mathrm{cm}$인 원 모양의 피자 반죽에서 반지름의 길이를 $x\\,\\mathrm{cm}$만큼 늘였더니 넓이가 처음보다 $${diff}\\pi\\,\\mathrm{cm}^{2}$만큼 넓어졌다. $x$의 값을 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$\\pi(${r}+x)^{2}-\\pi\\cdot ${r}^{2}=${diff}\\pi$에서 $(x-${x})(x+${2 * r + x})=0$, $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3i_u3_1_2_019":function() {
  const _l_res = (function() {
  const x = randInt(2, 5), bw = randInt(8, 14), bh = randInt(10, 18);
  const w = bw + 2 * x, h = bh + 2 * x, vol = x * bw * bh;
  const fig = (() => {
    const W = 240, H = 160;
    let body = `<rect x="35" y="25" width="170" height="105" fill="#fef9c3" stroke="#111" stroke-width="1.5"/>`;
    for (const [cx, cy] of [[35,25],[183,25],[35,108],[183,108]]) {
      body += `<rect x="${cx}" y="${cy}" width="22" height="22" fill="#fff" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>`;
    }
    body += PT.text(120, 145, `${w} cm`, { fs: 11 });
    body += PT.text(16, 77, `${h} cm`, { fs: 11 });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 가로, 세로의 길이가 $${w}\\,\\mathrm{cm}$, $${h}\\,\\mathrm{cm}$인 직사각형 모양의 종이의 네 귀퉁이에서 한 변의 길이가 $x\\,\\mathrm{cm}$인 정사각형을 잘라 내어 부피가 $${vol}\\,\\mathrm{cm}^{3}$인 상자를 만들었다. $x$의 값을 구하시오. (단, 정수)`,
    choices: [],
    answer: String(x),
    solution: `$x(${w}-2x)(${h}-2x)=${vol}$을 만족하는 정수 $x$를 구하면 $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3i_u3_1_2_020":function() {
  const _l_res = (function() {
  const t1 = randInt(2, 3), t2 = t1 + randInt(3, 5);
  const h0 = randInt(10, 25), v = 5 * (t1 + t2), h = h0 + 5 * t1 * t2;
  return {
    stem: `지면으로부터 $${h0}\\,\\mathrm{m}$ 높이의 건물 옥상에서 수직으로 쏘아 올린 물 로켓의 $x$초 후 지면으로부터의 높이가 $(-5x^{2}+${v}x+${h0})\\,\\mathrm{m}$이다. 물 로켓이 처음으로 $${h}\\,\\mathrm{m}$의 높이에 도달하는 것은 몇 초 후인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(t1),
    solution: `$-5x^{2}+${v}x+${h0}=${h}$에서 $(x-${t1})(x-${t2})=0$\n처음으로 도달하는 시각이므로 $x=${t1}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3i_u3_1_3_005":function() {
  const _l_res = (function() {
  const k = pick([1, 2]);
  let cnt = 0;
  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a * a === 4 * k * b) cnt++;
  const ans = `$${frac(cnt, 36)}$`;
  const mc = makeChoices(ans, [`$${frac(cnt + 1, 36)}$`, `$${frac(cnt + 2, 36)}$`, `$${frac(cnt + 3, 36)}$`, `$${frac(cnt + 4, 36)}$`]);
  return {
    stem: `한 개의 주사위를 두 번 던져서 처음 나온 눈의 수를 $a$, 두 번째 나온 눈의 수를 $b$라고 할 때, 이차방정식 $x^{2}+ax+${k}b=0$이 중근을 가질 확률을 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$D=a^{2}-${4 * k}b=0$을 만족하는 $(a, b)$는 $${cnt}$개이므로 확률은 ${ans}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3i_u3_1_3_007":function() {
  const _l_res = (function() {
  const p = randInt(3, 5), q = randInt(2, 5);
  const c = p * p - q;
  const mc = makeChoices('라 → 가 → 마 → 나 → 다', [
    '가 → 라 → 마 → 나 → 다',
    '라 → 마 → 가 → 나 → 다',
    '라 → 가 → 나 → 마 → 다',
    '가 → 마 → 라 → 다 → 나'
  ]);
  return {
    stem: `다음은 이차방정식 $x^{2}-${2 * p}x+${c}=0$의 풀이 과정을 다섯 장의 카드에 나누어 적은 것이다. 풀이 순서대로 바르게 나열한 것을 고르시오.\n[가] $x^{2}-${2 * p}x+${p * p}=${q}$\n[나] $x-${p}=\\pm\\sqrt{${q}}$\n[다] $x=${p}\\pm\\sqrt{${q}}$\n[라] $x^{2}-${2 * p}x=-${c}$\n[마] $(x-${p})^{2}=${q}$`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `상수항 이항(라) $\\rightarrow$ 완전제곱식 만들기(가) $\\rightarrow$ 제곱꼴(마) $\\rightarrow$ 제곱근(나) $\\rightarrow$ 해 구하기(다) 순이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3i_u3_1_3_014":function() {
  const _l_res = (function() {
  const a = randInt(4, 8), b = randInt(1, 5);
  const num = 10 * a + b, sum = a + b, diff = num - a * b;
  return {
    stem: `어떤 두 자리 자연수가 있다. 일의 자리 숫자와 십의 자리 숫자의 합은 $${sum}$이고, 원래 두 자리 자연수는 각 자리 숫자의 곱보다 $${diff}$만큼 크다고 할 때, 이 두 자리 자연수를 구하시오.`,
    choices: [],
    answer: String(num),
    solution: `십의 자리 숫자를 $x$라 하면 $10x+(${sum}-x)=x(${sum}-x)+${diff}$, $x=${a}$이므로 $${num}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3i_u3_1_3_015":function() {
  const _l_res = (function() {
  const d1 = randInt(5, 10), diff = randInt(2, 6);
  const d2 = d1 + diff, area = d1 * d2 / 2;
  return {
    stem: `넓이가 $${area}\\,\\mathrm{cm}^{2}$인 마름모가 있다. 이 마름모의 두 대각선의 길이의 차가 $${diff}\\,\\mathrm{cm}$일 때, 두 대각선 중에서 짧은 대각선의 길이는 몇 $\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(d1),
    solution: `$\\dfrac{1}{2}x(x+${diff})=${area}$에서 $(x-${d1})(x+${d2})=0$, $x=${d1}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3i_u3_1_3_020":function() {
  const _l_res = (function() {
  const t = randInt(4, 10), v = 5 * t;
  const mc = makeChoices(`$${t}$초 후`, [`$${t - 2}$초 후`, `$${t - 1}$초 후`, `$${t + 1}$초 후`, `$${t + 2}$초 후`]);
  return {
    stem: `지면에서 초속 $${v}\\,\\mathrm{m}$로 똑바로 위로 쏘아 올린 물체의 $t$초 후의 높이가 $(${v}t-5t^{2})\\,\\mathrm{m}$라고 한다. 이 물체가 지면에 다시 떨어지는 것은 몇 초 후인지 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$${v}t-5t^{2}=0$에서 $-5t(t-${t})=0$, $t=${t}$초 후이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3j_u2_2_1_016":function() {
  const _l_res = (function() {
  const t = randInt(3, 7), b = randInt(3, 7), a = b + t;
  return {
    stem: `가로의 길이가 $${a}\\,\\mathrm{cm}$, 세로의 길이가 $${b}\\,\\mathrm{cm}$인 직사각형에서 가로의 길이는 매초 $1\\,\\mathrm{cm}$씩 줄고 세로의 길이는 매초 $1\\,\\mathrm{cm}$씩 늘어날 때, 넓이가 처음과 같아지는 때는 몇 초 후인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(t),
    solution: `$(${a}-t)(${b}+t)=${a * b}$에서 $-t^{2}+${a - b}t=0$, $t=${t}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3j_u2_2_1_018":function() {
  const _l_res = (function() {
  const c = randInt(2, 4), bh = randInt(5, 10), diff = randInt(2, 5);
  const bw = bh + diff, vol = c * bw * bh, origW = bw + 2 * c;
  const fig = (() => {
    const W = 240, H = 160;
    let body = `<rect x="35" y="25" width="170" height="105" fill="#fef9c3" stroke="#111" stroke-width="1.5"/>`;
    for (const [cx, cy] of [[35,25],[183,25],[35,108],[183,108]]) {
      body += `<rect x="${cx}" y="${cy}" width="22" height="22" fill="#fff" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>`;
    }
    body += PT.text(46, 15, `${c} cm`, { fs: 10, col: '#dc2626' });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림에서 가로의 길이가 세로의 길이보다 $${diff}\\,\\mathrm{cm}$ 더 긴 직사각형 모양의 종이의 네 귀퉁이에서 한 변의 길이가 $${c}\\,\\mathrm{cm}$인 정사각형을 잘라 윗면이 없는 직육면체 상자를 만들었다. 부피가 $${vol}\\,\\mathrm{cm}^{3}$일 때, 처음 종이의 가로의 길이는 몇 $\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(origW),
    solution: `$${c}(x-${2 * c})(x-${diff + 2 * c})=${vol}$에서 $x=${origW}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3j_u2_2_1_019":function() {
  const _l_res = (function() {
  const x = randInt(2, 5), w = randInt(18, 28), h = randInt(14, 22);
  const area = (w - x) * (h - x);
  const fig = (() => {
    const W = 250, H = 165;
    let body = `<rect x="35" y="25" width="180" height="110" fill="#bbf7d0" stroke="#111" stroke-width="1.5"/>`;
    body += `<rect x="35" y="72" width="180" height="16" fill="#e5e7eb" stroke="#64748b" stroke-width="1"/>`;
    body += `<rect x="117" y="25" width="16" height="110" fill="#e5e7eb" stroke="#64748b" stroke-width="1"/>`;
    body += PT.text(125, 150, `${w} m`, { fs: 11 });
    body += PT.text(18, 80, `${h} m`, { fs: 11 });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림에서 가로와 세로의 길이가 각각 $${w}\\,\\mathrm{m}$, $${h}\\,\\mathrm{m}$인 직사각형 모양의 잔디밭에 폭이 일정한 길을 만들었다. 길을 제외한 부분의 넓이가 $${area}\\,\\mathrm{m}^{2}$일 때, 길의 폭은 몇 $\\mathrm{m}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(x),
    solution: `$(${w}-x)(${h}-x)=${area}$에서 $(x-${x})(x-${w + h - x})=0$, $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3j_u2_2_2_008":function() {
  const _l_res = (function() {
  const r1 = -randInt(2, 4), r2 = randInt(2, 5);
  const cnt = r2 - r1 - 1;
  return {
    stem: `이차방정식 $(x-${r2})(x+${-r1 + 2})=2x-${2 * r2}$의 두 근 사이에 있는 정수의 개수를 구하시오.`,
    choices: [],
    answer: String(cnt),
    solution: `정리하면 $(x-${r2})(x+${-r1})=0$이므로 두 근은 $${r1}$, $${r2}$이고 사이의 정수는 $${cnt}$개이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3j_u2_2_2_015":function() {
  const _l_res = (function() {
  const s = randInt(6, 12), diff = randInt(3, 6);
  const total = s * (s + diff);
  const mc = makeChoices(`$${s}$명`, [`$${s - 2}$명`, `$${s - 1}$명`, `$${s + 1}$명`, `$${s + 2}$명`]);
  return {
    stem: `학생 $${total}$명을 같은 수의 학생으로 이루어진 모둠으로 나누었더니 모둠의 수가 한 모둠의 학생 수보다 $${diff}$만큼 많았다. 한 모둠에 속한 학생 수를 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `한 모둠의 학생 수를 $x$명이라 하면 $x(x+${diff})=${total}$, $x=${s}$명이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3j_u2_2_2_017":function() {
  const _l_res = (function() {
  const x = randInt(2, 5), w = randInt(4, 8), h = randInt(3, 6);
  const inc = (w + x) * (h + x) - w * h;
  const fig = (() => {
    const W = 210, H = 150;
    let body = `<rect x="40" y="30" width="90" height="60" fill="#bbf7d0" stroke="#111" stroke-width="1.4"/>`;
    body += `<rect x="40" y="30" width="125" height="90" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,2"/>`;
    body += PT.text(85, 60, `${w}m × ${h}m`, { fs: 10 });
    return PT.svg(W, H, body);
  })();
  return {
    stem: `다음 그림과 같이 가로 $${w}\\,\\mathrm{m}$, 세로 $${h}\\,\\mathrm{m}$인 직사각형 잔디밭의 가로와 세로를 같은 길이만큼 늘였더니 넓이가 처음보다 $${inc}\\,\\mathrm{m}^{2}$ 커졌다. 늘인 길이는 몇 $\\mathrm{m}$인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(x),
    solution: `$(${w}+x)(${h}+x)=${w * h + inc}$에서 $(x-${x})(x+${w + h + x})=0$, $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3j_u2_2_2_019":function() {
  const _l_res = (function() {
  const t = pick([10, 12, 16, 20, 24]);
  const v = t / 2;
  return {
    stem: `지면에서 수직 방향으로 초속 $${v}\\,\\mathrm{m}$로 던진 공의 $x$초 후 높이가 $(-0.5x^{2}+${v}x)\\,\\mathrm{m}$이다. 공이 다시 지면에 도달하는 것은 던진 뒤 몇 초 후인지 구하시오. (단, 단위 제외)`,
    choices: [],
    answer: String(t),
    solution: `$-0.5x^{2}+${v}x=0$에서 $-0.5x(x-${t})=0$, $x=${t}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3j_u2_2_2_020":function() {
  const _l_res = (function() {
  const n = randInt(8, 16), total = n * (n + 1) / 2;
  const fig = (() => {
    const W = 240, H = 95;
    let body = '';
    for (const [lv, gx] of [[1, 35], [2, 95], [3, 165]]) {
      for (let r = 0; r < lv; r++) for (let c = 0; c <= r; c++) {
        body += `<circle cx="${gx + (c - r / 2) * 14}" cy="${22 + r * 14}" r="5" fill="#1e293b"/>`;
      }
    }
    return PT.svg(W, H, body);
  })();
  const mc = makeChoices(`$${n}$번째`, [`$${n - 2}$번째`, `$${n - 1}$번째`, `$${n + 1}$번째`, `$${n + 2}$번째`]);
  return {
    stem: `다음 그림과 같이 바둑돌로 삼각형 모양을 만들 때, $n$번째 삼각형에 놓이는 돌의 수는 $\\dfrac{n(n+1)}{2}$개이다. 바둑돌 $${total}$개를 모두 사용하여 만들 수 있는 삼각형은 몇 번째인지 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$\\dfrac{n(n+1)}{2}=${total}$에서 $(n-${n})(n+${n + 1})=0$, $n=${n}$번째이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3j_u2_2_3_001":function() {
  const _l_res = (function() {
  const r1 = randInt(1, 5), r2 = randInt(r1 + 1, 6);
  const mc = makeChoices(`$\\dfrac{1}{3}$`, [`$\\dfrac{1}{6}$`, `$\\dfrac{1}{2}$`, `$\\dfrac{2}{3}$`, `$\\dfrac{5}{6}$`]);
  return {
    stem: `한 개의 주사위를 던져 나온 눈의 수가 이차방정식 $x^{2}-${r1 + r2}x+${r1 * r2}=0$의 해가 될 확률을 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$(x-${r1})(x-${r2})=0$의 해는 $${r1}$, $${r2}$의 $2$개이므로 확률은 $\\dfrac{2}{6}=\\dfrac{1}{3}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3j_u2_2_3_006":function() {
  const _l_res = (function() {
  const k = pick([2, 4]);
  let cnt = 0;
  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (k * k * a * a === b) cnt++;
  const ans = `$${frac(cnt, 36)}$`;
  const mc = makeChoices(ans, [`$\\dfrac{1}{6}$`, `$\\dfrac{1}{12}$`, `$\\dfrac{1}{18}$`, `$\\dfrac{5}{36}$`]);
  return {
    stem: `한 개의 주사위를 두 번 던져 첫 번째 나온 눈의 수를 $a$, 두 번째 나온 눈의 수를 $b$라고 할 때, 이차방정식 $x^{2}+${2 * k}ax+b=0$이 중근을 가질 확률을 고르시오.`,
    choices: mc.choices,
    answer: mc.answer,
    solution: `$D/4=${k * k}a^{2}-b=0$을 만족하는 $(a, b)$는 $(1, ${k * k})$의 $1$개이므로 확률은 ${ans}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_02_m3_f3j_u2_2_3_008":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), c = pick([5, 7]);
  const r = pick([2, 3, 4]);
  // Find smallest natural k so c*k + 1 is square
  let k = 1;
  while (true) {
    const v = c * k + 1;
    const sq = Math.round(Math.sqrt(v));
    if (sq * sq === v) break;
    k++;
  }
  return {
    stem: `이차방정식 $(x-${a})^{2}=${c}k+1$의 해가 모두 정수가 되도록 하는 가장 작은 자연수 $k$의 값을 구하시오.`,
    choices: [],
    answer: String(k),
    solution: `$${c}k+1$이 제곱수가 되는 가장 작은 자연수 $k$는 $k=${k}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_91_04_02_m3_f3a_u2_2_1_001": 2, "f1_91_04_02_m3_f3a_u2_2_1_007": 4, "f1_91_04_02_m3_f3a_u2_2_1_009": 4, "f1_91_04_02_m3_f3a_u2_2_1_010": 3, "f1_91_04_02_m3_f3a_u2_2_1_017": 3, "f1_91_04_02_m3_f3a_u2_2_1_018": 3, "f1_91_04_02_m3_f3a_u2_2_1_019": 4, "f1_91_04_02_m3_f3a_u2_2_1_020": 3, "f1_91_04_02_m3_f3a_u2_2_2_007": 4, "f1_91_04_02_m3_f3a_u2_2_2_008": 4, "f1_91_04_02_m3_f3a_u2_2_2_009": 4, "f1_91_04_02_m3_f3a_u2_2_2_010": 3, "f1_91_04_02_m3_f3a_u2_2_2_016": 4, "f1_91_04_02_m3_f3a_u2_2_2_017": 4, "f1_91_04_02_m3_f3a_u2_2_2_018": 4, "f1_91_04_02_m3_f3a_u2_2_2_019": 4, "f1_91_04_02_m3_f3a_u2_2_3_001": 2, "f1_91_04_02_m3_f3a_u2_2_3_009": 3, "f1_91_04_02_m3_f3a_u2_2_3_010": 3, "f1_91_04_02_m3_f3a_u2_2_3_016": 4, "f1_91_04_02_m3_f3a_u2_2_3_017": 3, "f1_91_04_02_m3_f3a_u2_2_3_018": 3, "f1_91_04_02_m3_f3a_u2_2_3_019": 4, "f1_91_04_02_m3_f3b_u2_2_1_009": 3, "f1_91_04_02_m3_f3b_u2_2_1_015": 4, "f1_91_04_02_m3_f3b_u2_2_1_018": 4, "f1_91_04_02_m3_f3b_u2_2_1_019": 3, "f1_91_04_02_m3_f3b_u2_2_2_004": 3, "f1_91_04_02_m3_f3b_u2_2_2_016": 4, "f1_91_04_02_m3_f3b_u2_2_2_017": 4, "f1_91_04_02_m3_f3b_u2_2_3_015": 4, "f1_91_04_02_m3_f3b_u2_2_3_016": 4, "f1_91_04_02_m3_f3b_u2_2_3_017": 3, "f1_91_04_02_m3_f3b_u2_2_3_018": 4, "f1_91_04_02_m3_f3b_u2_2_3_019": 4, "f1_91_04_02_m3_f3c_u3_1_1_017": 4, "f1_91_04_02_m3_f3c_u3_1_1_019": 4, "f1_91_04_02_m3_f3c_u3_1_3_004": 3, "f1_91_04_02_m3_f3c_u3_1_3_013": 3, "f1_91_04_02_m3_f3c_u3_1_3_017": 3, "f1_91_04_02_m3_f3c_u3_1_3_018": 4, "f1_91_04_02_m3_f3c_u3_1_3_019": 3, "f1_91_04_02_m3_f3d_u2_2_1_001": 2, "f1_91_04_02_m3_f3d_u2_2_1_015": 3, "f1_91_04_02_m3_f3d_u2_2_1_016": 4, "f1_91_04_02_m3_f3d_u2_2_1_017": 4, "f1_91_04_02_m3_f3d_u2_2_1_018": 3, "f1_91_04_02_m3_f3d_u2_2_2_016": 4, "f1_91_04_02_m3_f3d_u2_2_2_017": 3, "f1_91_04_02_m3_f3d_u2_2_2_019": 3, "f1_91_04_02_m3_f3d_u2_2_2_020": 4, "f1_91_04_02_m3_f3d_u2_2_3_016": 4, "f1_91_04_02_m3_f3d_u2_2_3_017": 3, "f1_91_04_02_m3_f3d_u2_2_3_018": 4, "f1_91_04_02_m3_f3e_u2_2_1_015": 3, "f1_91_04_02_m3_f3e_u2_2_1_016": 4, "f1_91_04_02_m3_f3e_u2_2_1_018": 4, "f1_91_04_02_m3_f3e_u2_2_1_019": 4, "f1_91_04_02_m3_f3e_u2_2_2_016": 3, "f1_91_04_02_m3_f3e_u2_2_2_017": 4, "f1_91_04_02_m3_f3e_u2_2_2_018": 4, "f1_91_04_02_m3_f3e_u2_2_2_019": 3, "f1_91_04_02_m3_f3e_u2_2_2_020": 4, "f1_91_04_02_m3_f3e_u2_2_3_001": 2, "f1_91_04_02_m3_f3e_u2_2_3_017": 3, "f1_91_04_02_m3_f3e_u2_2_3_018": 4, "f1_91_04_02_m3_f3f_u2_2_1_001": 2, "f1_91_04_02_m3_f3f_u2_2_1_011": 3, "f1_91_04_02_m3_f3f_u2_2_1_015": 4, "f1_91_04_02_m3_f3f_u2_2_1_018": 4, "f1_91_04_02_m3_f3f_u2_2_1_019": 4, "f1_91_04_02_m3_f3f_u2_2_1_020": 3, "f1_91_04_02_m3_f3f_u2_2_2_001": 2, "f1_91_04_02_m3_f3f_u2_2_2_006": 4, "f1_91_04_02_m3_f3f_u2_2_2_014": 4, "f1_91_04_02_m3_f3f_u2_2_2_015": 3, "f1_91_04_02_m3_f3f_u2_2_2_017": 4, "f1_91_04_02_m3_f3f_u2_2_2_018": 4, "f1_91_04_02_m3_f3f_u2_2_2_019": 4, "f1_91_04_02_m3_f3f_u2_2_2_020": 3, "f1_91_04_02_m3_f3f_u2_2_3_007": 4, "f1_91_04_02_m3_f3f_u2_2_3_011": 4, "f1_91_04_02_m3_f3f_u2_2_3_016": 4, "f1_91_04_02_m3_f3f_u2_2_3_020": 4, "f1_91_04_02_m3_f3g_u3_1_1_016": 4, "f1_91_04_02_m3_f3g_u3_1_1_017": 4, "f1_91_04_02_m3_f3g_u3_1_1_018": 4, "f1_91_04_02_m3_f3g_u3_1_1_019": 4, "f1_91_04_02_m3_f3g_u3_1_1_020": 3, "f1_91_04_02_m3_f3g_u3_1_2_013": 4, "f1_91_04_02_m3_f3g_u3_1_2_015": 3, "f1_91_04_02_m3_f3g_u3_1_2_017": 3, "f1_91_04_02_m3_f3g_u3_1_2_019": 4, "f1_91_04_02_m3_f3g_u3_1_2_020": 4, "f1_91_04_02_m3_f3g_u3_1_3_004": 4, "f1_91_04_02_m3_f3g_u3_1_3_019": 4, "f1_91_04_02_m3_f3g_u3_1_3_020": 4, "f1_91_04_02_m3_f3h_u2_2_1_014": 3, "f1_91_04_02_m3_f3h_u2_2_1_015": 3, "f1_91_04_02_m3_f3h_u2_2_1_016": 3, "f1_91_04_02_m3_f3h_u2_2_1_017": 4, "f1_91_04_02_m3_f3h_u2_2_1_018": 4, "f1_91_04_02_m3_f3h_u2_2_1_019": 4, "f1_91_04_02_m3_f3h_u2_2_2_014": 3, "f1_91_04_02_m3_f3h_u2_2_2_015": 4, "f1_91_04_02_m3_f3h_u2_2_2_016": 3, "f1_91_04_02_m3_f3h_u2_2_2_017": 4, "f1_91_04_02_m3_f3h_u2_2_2_018": 4, "f1_91_04_02_m3_f3h_u2_2_2_019": 3, "f1_91_04_02_m3_f3h_u2_2_2_020": 4, "f1_91_04_02_m3_f3h_u2_2_3_006": 3, "f1_91_04_02_m3_f3h_u2_2_3_014": 4, "f1_91_04_02_m3_f3h_u2_2_3_015": 4, "f1_91_04_02_m3_f3h_u2_2_3_016": 3, "f1_91_04_02_m3_f3h_u2_2_3_017": 4, "f1_91_04_02_m3_f3h_u2_2_3_018": 4, "f1_91_04_02_m3_f3i_u3_1_1_001": 2, "f1_91_04_02_m3_f3i_u3_1_1_013": 4, "f1_91_04_02_m3_f3i_u3_1_1_014": 3, "f1_91_04_02_m3_f3i_u3_1_1_015": 3, "f1_91_04_02_m3_f3i_u3_1_1_017": 3, "f1_91_04_02_m3_f3i_u3_1_1_018": 3, "f1_91_04_02_m3_f3i_u3_1_1_019": 3, "f1_91_04_02_m3_f3i_u3_1_1_020": 3, "f1_91_04_02_m3_f3i_u3_1_2_013": 3, "f1_91_04_02_m3_f3i_u3_1_2_014": 4, "f1_91_04_02_m3_f3i_u3_1_2_017": 4, "f1_91_04_02_m3_f3i_u3_1_2_018": 4, "f1_91_04_02_m3_f3i_u3_1_2_019": 4, "f1_91_04_02_m3_f3i_u3_1_2_020": 4, "f1_91_04_02_m3_f3i_u3_1_3_005": 4, "f1_91_04_02_m3_f3i_u3_1_3_007": 4, "f1_91_04_02_m3_f3i_u3_1_3_014": 4, "f1_91_04_02_m3_f3i_u3_1_3_015": 4, "f1_91_04_02_m3_f3i_u3_1_3_020": 3, "f1_91_04_02_m3_f3j_u2_2_1_016": 4, "f1_91_04_02_m3_f3j_u2_2_1_018": 4, "f1_91_04_02_m3_f3j_u2_2_1_019": 3, "f1_91_04_02_m3_f3j_u2_2_2_008": 3, "f1_91_04_02_m3_f3j_u2_2_2_015": 3, "f1_91_04_02_m3_f3j_u2_2_2_017": 3, "f1_91_04_02_m3_f3j_u2_2_2_019": 3, "f1_91_04_02_m3_f3j_u2_2_2_020": 3, "f1_91_04_02_m3_f3j_u2_2_3_001": 3, "f1_91_04_02_m3_f3j_u2_2_3_006": 4, "f1_91_04_02_m3_f3j_u2_2_3_008": 4};
const __F1_NAMES={"f1_91_04_02_m3_f3a_u2_2_1_001": "추가 변형 f1_91_04_02_m3_f3a_u2_2_1_001", "f1_91_04_02_m3_f3a_u2_2_1_007": "추가 변형 f1_91_04_02_m3_f3a_u2_2_1_007", "f1_91_04_02_m3_f3a_u2_2_1_009": "추가 변형 f1_91_04_02_m3_f3a_u2_2_1_009", "f1_91_04_02_m3_f3a_u2_2_1_010": "추가 변형 f1_91_04_02_m3_f3a_u2_2_1_010", "f1_91_04_02_m3_f3a_u2_2_1_017": "추가 변형 f1_91_04_02_m3_f3a_u2_2_1_017", "f1_91_04_02_m3_f3a_u2_2_1_018": "추가 변형 f1_91_04_02_m3_f3a_u2_2_1_018", "f1_91_04_02_m3_f3a_u2_2_1_019": "추가 변형 f1_91_04_02_m3_f3a_u2_2_1_019", "f1_91_04_02_m3_f3a_u2_2_1_020": "추가 변형 f1_91_04_02_m3_f3a_u2_2_1_020", "f1_91_04_02_m3_f3a_u2_2_2_007": "추가 변형 f1_91_04_02_m3_f3a_u2_2_2_007", "f1_91_04_02_m3_f3a_u2_2_2_008": "추가 변형 f1_91_04_02_m3_f3a_u2_2_2_008", "f1_91_04_02_m3_f3a_u2_2_2_009": "추가 변형 f1_91_04_02_m3_f3a_u2_2_2_009", "f1_91_04_02_m3_f3a_u2_2_2_010": "추가 변형 f1_91_04_02_m3_f3a_u2_2_2_010", "f1_91_04_02_m3_f3a_u2_2_2_016": "추가 변형 f1_91_04_02_m3_f3a_u2_2_2_016", "f1_91_04_02_m3_f3a_u2_2_2_017": "추가 변형 f1_91_04_02_m3_f3a_u2_2_2_017", "f1_91_04_02_m3_f3a_u2_2_2_018": "추가 변형 f1_91_04_02_m3_f3a_u2_2_2_018", "f1_91_04_02_m3_f3a_u2_2_2_019": "추가 변형 f1_91_04_02_m3_f3a_u2_2_2_019", "f1_91_04_02_m3_f3a_u2_2_3_001": "추가 변형 f1_91_04_02_m3_f3a_u2_2_3_001", "f1_91_04_02_m3_f3a_u2_2_3_009": "추가 변형 f1_91_04_02_m3_f3a_u2_2_3_009", "f1_91_04_02_m3_f3a_u2_2_3_010": "추가 변형 f1_91_04_02_m3_f3a_u2_2_3_010", "f1_91_04_02_m3_f3a_u2_2_3_016": "추가 변형 f1_91_04_02_m3_f3a_u2_2_3_016", "f1_91_04_02_m3_f3a_u2_2_3_017": "추가 변형 f1_91_04_02_m3_f3a_u2_2_3_017", "f1_91_04_02_m3_f3a_u2_2_3_018": "추가 변형 f1_91_04_02_m3_f3a_u2_2_3_018", "f1_91_04_02_m3_f3a_u2_2_3_019": "추가 변형 f1_91_04_02_m3_f3a_u2_2_3_019", "f1_91_04_02_m3_f3b_u2_2_1_009": "추가 변형 f1_91_04_02_m3_f3b_u2_2_1_009", "f1_91_04_02_m3_f3b_u2_2_1_015": "추가 변형 f1_91_04_02_m3_f3b_u2_2_1_015", "f1_91_04_02_m3_f3b_u2_2_1_018": "추가 변형 f1_91_04_02_m3_f3b_u2_2_1_018", "f1_91_04_02_m3_f3b_u2_2_1_019": "추가 변형 f1_91_04_02_m3_f3b_u2_2_1_019", "f1_91_04_02_m3_f3b_u2_2_2_004": "추가 변형 f1_91_04_02_m3_f3b_u2_2_2_004", "f1_91_04_02_m3_f3b_u2_2_2_016": "추가 변형 f1_91_04_02_m3_f3b_u2_2_2_016", "f1_91_04_02_m3_f3b_u2_2_2_017": "추가 변형 f1_91_04_02_m3_f3b_u2_2_2_017", "f1_91_04_02_m3_f3b_u2_2_3_015": "추가 변형 f1_91_04_02_m3_f3b_u2_2_3_015", "f1_91_04_02_m3_f3b_u2_2_3_016": "추가 변형 f1_91_04_02_m3_f3b_u2_2_3_016", "f1_91_04_02_m3_f3b_u2_2_3_017": "추가 변형 f1_91_04_02_m3_f3b_u2_2_3_017", "f1_91_04_02_m3_f3b_u2_2_3_018": "추가 변형 f1_91_04_02_m3_f3b_u2_2_3_018", "f1_91_04_02_m3_f3b_u2_2_3_019": "추가 변형 f1_91_04_02_m3_f3b_u2_2_3_019", "f1_91_04_02_m3_f3c_u3_1_1_017": "추가 변형 f1_91_04_02_m3_f3c_u3_1_1_017", "f1_91_04_02_m3_f3c_u3_1_1_019": "추가 변형 f1_91_04_02_m3_f3c_u3_1_1_019", "f1_91_04_02_m3_f3c_u3_1_3_004": "추가 변형 f1_91_04_02_m3_f3c_u3_1_3_004", "f1_91_04_02_m3_f3c_u3_1_3_013": "추가 변형 f1_91_04_02_m3_f3c_u3_1_3_013", "f1_91_04_02_m3_f3c_u3_1_3_017": "추가 변형 f1_91_04_02_m3_f3c_u3_1_3_017", "f1_91_04_02_m3_f3c_u3_1_3_018": "추가 변형 f1_91_04_02_m3_f3c_u3_1_3_018", "f1_91_04_02_m3_f3c_u3_1_3_019": "추가 변형 f1_91_04_02_m3_f3c_u3_1_3_019", "f1_91_04_02_m3_f3d_u2_2_1_001": "추가 변형 f1_91_04_02_m3_f3d_u2_2_1_001", "f1_91_04_02_m3_f3d_u2_2_1_015": "추가 변형 f1_91_04_02_m3_f3d_u2_2_1_015", "f1_91_04_02_m3_f3d_u2_2_1_016": "추가 변형 f1_91_04_02_m3_f3d_u2_2_1_016", "f1_91_04_02_m3_f3d_u2_2_1_017": "추가 변형 f1_91_04_02_m3_f3d_u2_2_1_017", "f1_91_04_02_m3_f3d_u2_2_1_018": "추가 변형 f1_91_04_02_m3_f3d_u2_2_1_018", "f1_91_04_02_m3_f3d_u2_2_2_016": "추가 변형 f1_91_04_02_m3_f3d_u2_2_2_016", "f1_91_04_02_m3_f3d_u2_2_2_017": "추가 변형 f1_91_04_02_m3_f3d_u2_2_2_017", "f1_91_04_02_m3_f3d_u2_2_2_019": "추가 변형 f1_91_04_02_m3_f3d_u2_2_2_019", "f1_91_04_02_m3_f3d_u2_2_2_020": "추가 변형 f1_91_04_02_m3_f3d_u2_2_2_020", "f1_91_04_02_m3_f3d_u2_2_3_016": "추가 변형 f1_91_04_02_m3_f3d_u2_2_3_016", "f1_91_04_02_m3_f3d_u2_2_3_017": "추가 변형 f1_91_04_02_m3_f3d_u2_2_3_017", "f1_91_04_02_m3_f3d_u2_2_3_018": "추가 변형 f1_91_04_02_m3_f3d_u2_2_3_018", "f1_91_04_02_m3_f3e_u2_2_1_015": "추가 변형 f1_91_04_02_m3_f3e_u2_2_1_015", "f1_91_04_02_m3_f3e_u2_2_1_016": "추가 변형 f1_91_04_02_m3_f3e_u2_2_1_016", "f1_91_04_02_m3_f3e_u2_2_1_018": "추가 변형 f1_91_04_02_m3_f3e_u2_2_1_018", "f1_91_04_02_m3_f3e_u2_2_1_019": "추가 변형 f1_91_04_02_m3_f3e_u2_2_1_019", "f1_91_04_02_m3_f3e_u2_2_2_016": "추가 변형 f1_91_04_02_m3_f3e_u2_2_2_016", "f1_91_04_02_m3_f3e_u2_2_2_017": "추가 변형 f1_91_04_02_m3_f3e_u2_2_2_017", "f1_91_04_02_m3_f3e_u2_2_2_018": "추가 변형 f1_91_04_02_m3_f3e_u2_2_2_018", "f1_91_04_02_m3_f3e_u2_2_2_019": "추가 변형 f1_91_04_02_m3_f3e_u2_2_2_019", "f1_91_04_02_m3_f3e_u2_2_2_020": "추가 변형 f1_91_04_02_m3_f3e_u2_2_2_020", "f1_91_04_02_m3_f3e_u2_2_3_001": "추가 변형 f1_91_04_02_m3_f3e_u2_2_3_001", "f1_91_04_02_m3_f3e_u2_2_3_017": "추가 변형 f1_91_04_02_m3_f3e_u2_2_3_017", "f1_91_04_02_m3_f3e_u2_2_3_018": "추가 변형 f1_91_04_02_m3_f3e_u2_2_3_018", "f1_91_04_02_m3_f3f_u2_2_1_001": "추가 변형 f1_91_04_02_m3_f3f_u2_2_1_001", "f1_91_04_02_m3_f3f_u2_2_1_011": "추가 변형 f1_91_04_02_m3_f3f_u2_2_1_011", "f1_91_04_02_m3_f3f_u2_2_1_015": "추가 변형 f1_91_04_02_m3_f3f_u2_2_1_015", "f1_91_04_02_m3_f3f_u2_2_1_018": "추가 변형 f1_91_04_02_m3_f3f_u2_2_1_018", "f1_91_04_02_m3_f3f_u2_2_1_019": "추가 변형 f1_91_04_02_m3_f3f_u2_2_1_019", "f1_91_04_02_m3_f3f_u2_2_1_020": "추가 변형 f1_91_04_02_m3_f3f_u2_2_1_020", "f1_91_04_02_m3_f3f_u2_2_2_001": "추가 변형 f1_91_04_02_m3_f3f_u2_2_2_001", "f1_91_04_02_m3_f3f_u2_2_2_006": "추가 변형 f1_91_04_02_m3_f3f_u2_2_2_006", "f1_91_04_02_m3_f3f_u2_2_2_014": "추가 변형 f1_91_04_02_m3_f3f_u2_2_2_014", "f1_91_04_02_m3_f3f_u2_2_2_015": "추가 변형 f1_91_04_02_m3_f3f_u2_2_2_015", "f1_91_04_02_m3_f3f_u2_2_2_017": "추가 변형 f1_91_04_02_m3_f3f_u2_2_2_017", "f1_91_04_02_m3_f3f_u2_2_2_018": "추가 변형 f1_91_04_02_m3_f3f_u2_2_2_018", "f1_91_04_02_m3_f3f_u2_2_2_019": "추가 변형 f1_91_04_02_m3_f3f_u2_2_2_019", "f1_91_04_02_m3_f3f_u2_2_2_020": "추가 변형 f1_91_04_02_m3_f3f_u2_2_2_020", "f1_91_04_02_m3_f3f_u2_2_3_007": "추가 변형 f1_91_04_02_m3_f3f_u2_2_3_007", "f1_91_04_02_m3_f3f_u2_2_3_011": "추가 변형 f1_91_04_02_m3_f3f_u2_2_3_011", "f1_91_04_02_m3_f3f_u2_2_3_016": "추가 변형 f1_91_04_02_m3_f3f_u2_2_3_016", "f1_91_04_02_m3_f3f_u2_2_3_020": "추가 변형 f1_91_04_02_m3_f3f_u2_2_3_020", "f1_91_04_02_m3_f3g_u3_1_1_016": "추가 변형 f1_91_04_02_m3_f3g_u3_1_1_016", "f1_91_04_02_m3_f3g_u3_1_1_017": "추가 변형 f1_91_04_02_m3_f3g_u3_1_1_017", "f1_91_04_02_m3_f3g_u3_1_1_018": "추가 변형 f1_91_04_02_m3_f3g_u3_1_1_018", "f1_91_04_02_m3_f3g_u3_1_1_019": "추가 변형 f1_91_04_02_m3_f3g_u3_1_1_019", "f1_91_04_02_m3_f3g_u3_1_1_020": "추가 변형 f1_91_04_02_m3_f3g_u3_1_1_020", "f1_91_04_02_m3_f3g_u3_1_2_013": "추가 변형 f1_91_04_02_m3_f3g_u3_1_2_013", "f1_91_04_02_m3_f3g_u3_1_2_015": "추가 변형 f1_91_04_02_m3_f3g_u3_1_2_015", "f1_91_04_02_m3_f3g_u3_1_2_017": "추가 변형 f1_91_04_02_m3_f3g_u3_1_2_017", "f1_91_04_02_m3_f3g_u3_1_2_019": "추가 변형 f1_91_04_02_m3_f3g_u3_1_2_019", "f1_91_04_02_m3_f3g_u3_1_2_020": "추가 변형 f1_91_04_02_m3_f3g_u3_1_2_020", "f1_91_04_02_m3_f3g_u3_1_3_004": "추가 변형 f1_91_04_02_m3_f3g_u3_1_3_004", "f1_91_04_02_m3_f3g_u3_1_3_019": "추가 변형 f1_91_04_02_m3_f3g_u3_1_3_019", "f1_91_04_02_m3_f3g_u3_1_3_020": "추가 변형 f1_91_04_02_m3_f3g_u3_1_3_020", "f1_91_04_02_m3_f3h_u2_2_1_014": "추가 변형 f1_91_04_02_m3_f3h_u2_2_1_014", "f1_91_04_02_m3_f3h_u2_2_1_015": "추가 변형 f1_91_04_02_m3_f3h_u2_2_1_015", "f1_91_04_02_m3_f3h_u2_2_1_016": "추가 변형 f1_91_04_02_m3_f3h_u2_2_1_016", "f1_91_04_02_m3_f3h_u2_2_1_017": "추가 변형 f1_91_04_02_m3_f3h_u2_2_1_017", "f1_91_04_02_m3_f3h_u2_2_1_018": "추가 변형 f1_91_04_02_m3_f3h_u2_2_1_018", "f1_91_04_02_m3_f3h_u2_2_1_019": "추가 변형 f1_91_04_02_m3_f3h_u2_2_1_019", "f1_91_04_02_m3_f3h_u2_2_2_014": "추가 변형 f1_91_04_02_m3_f3h_u2_2_2_014", "f1_91_04_02_m3_f3h_u2_2_2_015": "추가 변형 f1_91_04_02_m3_f3h_u2_2_2_015", "f1_91_04_02_m3_f3h_u2_2_2_016": "추가 변형 f1_91_04_02_m3_f3h_u2_2_2_016", "f1_91_04_02_m3_f3h_u2_2_2_017": "추가 변형 f1_91_04_02_m3_f3h_u2_2_2_017", "f1_91_04_02_m3_f3h_u2_2_2_018": "추가 변형 f1_91_04_02_m3_f3h_u2_2_2_018", "f1_91_04_02_m3_f3h_u2_2_2_019": "추가 변형 f1_91_04_02_m3_f3h_u2_2_2_019", "f1_91_04_02_m3_f3h_u2_2_2_020": "추가 변형 f1_91_04_02_m3_f3h_u2_2_2_020", "f1_91_04_02_m3_f3h_u2_2_3_006": "추가 변형 f1_91_04_02_m3_f3h_u2_2_3_006", "f1_91_04_02_m3_f3h_u2_2_3_014": "추가 변형 f1_91_04_02_m3_f3h_u2_2_3_014", "f1_91_04_02_m3_f3h_u2_2_3_015": "추가 변형 f1_91_04_02_m3_f3h_u2_2_3_015", "f1_91_04_02_m3_f3h_u2_2_3_016": "추가 변형 f1_91_04_02_m3_f3h_u2_2_3_016", "f1_91_04_02_m3_f3h_u2_2_3_017": "추가 변형 f1_91_04_02_m3_f3h_u2_2_3_017", "f1_91_04_02_m3_f3h_u2_2_3_018": "추가 변형 f1_91_04_02_m3_f3h_u2_2_3_018", "f1_91_04_02_m3_f3i_u3_1_1_001": "추가 변형 f1_91_04_02_m3_f3i_u3_1_1_001", "f1_91_04_02_m3_f3i_u3_1_1_013": "추가 변형 f1_91_04_02_m3_f3i_u3_1_1_013", "f1_91_04_02_m3_f3i_u3_1_1_014": "추가 변형 f1_91_04_02_m3_f3i_u3_1_1_014", "f1_91_04_02_m3_f3i_u3_1_1_015": "추가 변형 f1_91_04_02_m3_f3i_u3_1_1_015", "f1_91_04_02_m3_f3i_u3_1_1_017": "추가 변형 f1_91_04_02_m3_f3i_u3_1_1_017", "f1_91_04_02_m3_f3i_u3_1_1_018": "추가 변형 f1_91_04_02_m3_f3i_u3_1_1_018", "f1_91_04_02_m3_f3i_u3_1_1_019": "추가 변형 f1_91_04_02_m3_f3i_u3_1_1_019", "f1_91_04_02_m3_f3i_u3_1_1_020": "추가 변형 f1_91_04_02_m3_f3i_u3_1_1_020", "f1_91_04_02_m3_f3i_u3_1_2_013": "추가 변형 f1_91_04_02_m3_f3i_u3_1_2_013", "f1_91_04_02_m3_f3i_u3_1_2_014": "추가 변형 f1_91_04_02_m3_f3i_u3_1_2_014", "f1_91_04_02_m3_f3i_u3_1_2_017": "추가 변형 f1_91_04_02_m3_f3i_u3_1_2_017", "f1_91_04_02_m3_f3i_u3_1_2_018": "추가 변형 f1_91_04_02_m3_f3i_u3_1_2_018", "f1_91_04_02_m3_f3i_u3_1_2_019": "추가 변형 f1_91_04_02_m3_f3i_u3_1_2_019", "f1_91_04_02_m3_f3i_u3_1_2_020": "추가 변형 f1_91_04_02_m3_f3i_u3_1_2_020", "f1_91_04_02_m3_f3i_u3_1_3_005": "추가 변형 f1_91_04_02_m3_f3i_u3_1_3_005", "f1_91_04_02_m3_f3i_u3_1_3_007": "추가 변형 f1_91_04_02_m3_f3i_u3_1_3_007", "f1_91_04_02_m3_f3i_u3_1_3_014": "추가 변형 f1_91_04_02_m3_f3i_u3_1_3_014", "f1_91_04_02_m3_f3i_u3_1_3_015": "추가 변형 f1_91_04_02_m3_f3i_u3_1_3_015", "f1_91_04_02_m3_f3i_u3_1_3_020": "추가 변형 f1_91_04_02_m3_f3i_u3_1_3_020", "f1_91_04_02_m3_f3j_u2_2_1_016": "추가 변형 f1_91_04_02_m3_f3j_u2_2_1_016", "f1_91_04_02_m3_f3j_u2_2_1_018": "추가 변형 f1_91_04_02_m3_f3j_u2_2_1_018", "f1_91_04_02_m3_f3j_u2_2_1_019": "추가 변형 f1_91_04_02_m3_f3j_u2_2_1_019", "f1_91_04_02_m3_f3j_u2_2_2_008": "추가 변형 f1_91_04_02_m3_f3j_u2_2_2_008", "f1_91_04_02_m3_f3j_u2_2_2_015": "추가 변형 f1_91_04_02_m3_f3j_u2_2_2_015", "f1_91_04_02_m3_f3j_u2_2_2_017": "추가 변형 f1_91_04_02_m3_f3j_u2_2_2_017", "f1_91_04_02_m3_f3j_u2_2_2_019": "추가 변형 f1_91_04_02_m3_f3j_u2_2_2_019", "f1_91_04_02_m3_f3j_u2_2_2_020": "추가 변형 f1_91_04_02_m3_f3j_u2_2_2_020", "f1_91_04_02_m3_f3j_u2_2_3_001": "추가 변형 f1_91_04_02_m3_f3j_u2_2_3_001", "f1_91_04_02_m3_f3j_u2_2_3_006": "추가 변형 f1_91_04_02_m3_f3j_u2_2_3_006", "f1_91_04_02_m3_f3j_u2_2_3_008": "추가 변형 f1_91_04_02_m3_f3j_u2_2_3_008"};
const __F1_IDS=["f1_91_04_02_m3_f3a_u2_2_1_001", "f1_91_04_02_m3_f3a_u2_2_1_007", "f1_91_04_02_m3_f3a_u2_2_1_009", "f1_91_04_02_m3_f3a_u2_2_1_010", "f1_91_04_02_m3_f3a_u2_2_1_017", "f1_91_04_02_m3_f3a_u2_2_1_018", "f1_91_04_02_m3_f3a_u2_2_1_019", "f1_91_04_02_m3_f3a_u2_2_1_020", "f1_91_04_02_m3_f3a_u2_2_2_007", "f1_91_04_02_m3_f3a_u2_2_2_008", "f1_91_04_02_m3_f3a_u2_2_2_009", "f1_91_04_02_m3_f3a_u2_2_2_010", "f1_91_04_02_m3_f3a_u2_2_2_016", "f1_91_04_02_m3_f3a_u2_2_2_017", "f1_91_04_02_m3_f3a_u2_2_2_018", "f1_91_04_02_m3_f3a_u2_2_2_019", "f1_91_04_02_m3_f3a_u2_2_3_001", "f1_91_04_02_m3_f3a_u2_2_3_009", "f1_91_04_02_m3_f3a_u2_2_3_010", "f1_91_04_02_m3_f3a_u2_2_3_016", "f1_91_04_02_m3_f3a_u2_2_3_017", "f1_91_04_02_m3_f3a_u2_2_3_018", "f1_91_04_02_m3_f3a_u2_2_3_019", "f1_91_04_02_m3_f3b_u2_2_1_009", "f1_91_04_02_m3_f3b_u2_2_1_015", "f1_91_04_02_m3_f3b_u2_2_1_018", "f1_91_04_02_m3_f3b_u2_2_1_019", "f1_91_04_02_m3_f3b_u2_2_2_004", "f1_91_04_02_m3_f3b_u2_2_2_016", "f1_91_04_02_m3_f3b_u2_2_2_017", "f1_91_04_02_m3_f3b_u2_2_3_015", "f1_91_04_02_m3_f3b_u2_2_3_016", "f1_91_04_02_m3_f3b_u2_2_3_017", "f1_91_04_02_m3_f3b_u2_2_3_018", "f1_91_04_02_m3_f3b_u2_2_3_019", "f1_91_04_02_m3_f3c_u3_1_1_017", "f1_91_04_02_m3_f3c_u3_1_1_019", "f1_91_04_02_m3_f3c_u3_1_3_004", "f1_91_04_02_m3_f3c_u3_1_3_013", "f1_91_04_02_m3_f3c_u3_1_3_017", "f1_91_04_02_m3_f3c_u3_1_3_018", "f1_91_04_02_m3_f3c_u3_1_3_019", "f1_91_04_02_m3_f3d_u2_2_1_001", "f1_91_04_02_m3_f3d_u2_2_1_015", "f1_91_04_02_m3_f3d_u2_2_1_016", "f1_91_04_02_m3_f3d_u2_2_1_017", "f1_91_04_02_m3_f3d_u2_2_1_018", "f1_91_04_02_m3_f3d_u2_2_2_016", "f1_91_04_02_m3_f3d_u2_2_2_017", "f1_91_04_02_m3_f3d_u2_2_2_019", "f1_91_04_02_m3_f3d_u2_2_2_020", "f1_91_04_02_m3_f3d_u2_2_3_016", "f1_91_04_02_m3_f3d_u2_2_3_017", "f1_91_04_02_m3_f3d_u2_2_3_018", "f1_91_04_02_m3_f3e_u2_2_1_015", "f1_91_04_02_m3_f3e_u2_2_1_016", "f1_91_04_02_m3_f3e_u2_2_1_018", "f1_91_04_02_m3_f3e_u2_2_1_019", "f1_91_04_02_m3_f3e_u2_2_2_016", "f1_91_04_02_m3_f3e_u2_2_2_017", "f1_91_04_02_m3_f3e_u2_2_2_018", "f1_91_04_02_m3_f3e_u2_2_2_019", "f1_91_04_02_m3_f3e_u2_2_2_020", "f1_91_04_02_m3_f3e_u2_2_3_001", "f1_91_04_02_m3_f3e_u2_2_3_017", "f1_91_04_02_m3_f3e_u2_2_3_018", "f1_91_04_02_m3_f3f_u2_2_1_001", "f1_91_04_02_m3_f3f_u2_2_1_011", "f1_91_04_02_m3_f3f_u2_2_1_015", "f1_91_04_02_m3_f3f_u2_2_1_018", "f1_91_04_02_m3_f3f_u2_2_1_019", "f1_91_04_02_m3_f3f_u2_2_1_020", "f1_91_04_02_m3_f3f_u2_2_2_001", "f1_91_04_02_m3_f3f_u2_2_2_006", "f1_91_04_02_m3_f3f_u2_2_2_014", "f1_91_04_02_m3_f3f_u2_2_2_015", "f1_91_04_02_m3_f3f_u2_2_2_017", "f1_91_04_02_m3_f3f_u2_2_2_018", "f1_91_04_02_m3_f3f_u2_2_2_019", "f1_91_04_02_m3_f3f_u2_2_2_020", "f1_91_04_02_m3_f3f_u2_2_3_007", "f1_91_04_02_m3_f3f_u2_2_3_011", "f1_91_04_02_m3_f3f_u2_2_3_016", "f1_91_04_02_m3_f3f_u2_2_3_020", "f1_91_04_02_m3_f3g_u3_1_1_016", "f1_91_04_02_m3_f3g_u3_1_1_017", "f1_91_04_02_m3_f3g_u3_1_1_018", "f1_91_04_02_m3_f3g_u3_1_1_019", "f1_91_04_02_m3_f3g_u3_1_1_020", "f1_91_04_02_m3_f3g_u3_1_2_013", "f1_91_04_02_m3_f3g_u3_1_2_015", "f1_91_04_02_m3_f3g_u3_1_2_017", "f1_91_04_02_m3_f3g_u3_1_2_019", "f1_91_04_02_m3_f3g_u3_1_2_020", "f1_91_04_02_m3_f3g_u3_1_3_004", "f1_91_04_02_m3_f3g_u3_1_3_019", "f1_91_04_02_m3_f3g_u3_1_3_020", "f1_91_04_02_m3_f3h_u2_2_1_014", "f1_91_04_02_m3_f3h_u2_2_1_015", "f1_91_04_02_m3_f3h_u2_2_1_016", "f1_91_04_02_m3_f3h_u2_2_1_017", "f1_91_04_02_m3_f3h_u2_2_1_018", "f1_91_04_02_m3_f3h_u2_2_1_019", "f1_91_04_02_m3_f3h_u2_2_2_014", "f1_91_04_02_m3_f3h_u2_2_2_015", "f1_91_04_02_m3_f3h_u2_2_2_016", "f1_91_04_02_m3_f3h_u2_2_2_017", "f1_91_04_02_m3_f3h_u2_2_2_018", "f1_91_04_02_m3_f3h_u2_2_2_019", "f1_91_04_02_m3_f3h_u2_2_2_020", "f1_91_04_02_m3_f3h_u2_2_3_006", "f1_91_04_02_m3_f3h_u2_2_3_014", "f1_91_04_02_m3_f3h_u2_2_3_015", "f1_91_04_02_m3_f3h_u2_2_3_016", "f1_91_04_02_m3_f3h_u2_2_3_017", "f1_91_04_02_m3_f3h_u2_2_3_018", "f1_91_04_02_m3_f3i_u3_1_1_001", "f1_91_04_02_m3_f3i_u3_1_1_013", "f1_91_04_02_m3_f3i_u3_1_1_014", "f1_91_04_02_m3_f3i_u3_1_1_015", "f1_91_04_02_m3_f3i_u3_1_1_017", "f1_91_04_02_m3_f3i_u3_1_1_018", "f1_91_04_02_m3_f3i_u3_1_1_019", "f1_91_04_02_m3_f3i_u3_1_1_020", "f1_91_04_02_m3_f3i_u3_1_2_013", "f1_91_04_02_m3_f3i_u3_1_2_014", "f1_91_04_02_m3_f3i_u3_1_2_017", "f1_91_04_02_m3_f3i_u3_1_2_018", "f1_91_04_02_m3_f3i_u3_1_2_019", "f1_91_04_02_m3_f3i_u3_1_2_020", "f1_91_04_02_m3_f3i_u3_1_3_005", "f1_91_04_02_m3_f3i_u3_1_3_007", "f1_91_04_02_m3_f3i_u3_1_3_014", "f1_91_04_02_m3_f3i_u3_1_3_015", "f1_91_04_02_m3_f3i_u3_1_3_020", "f1_91_04_02_m3_f3j_u2_2_1_016", "f1_91_04_02_m3_f3j_u2_2_1_018", "f1_91_04_02_m3_f3j_u2_2_1_019", "f1_91_04_02_m3_f3j_u2_2_2_008", "f1_91_04_02_m3_f3j_u2_2_2_015", "f1_91_04_02_m3_f3j_u2_2_2_017", "f1_91_04_02_m3_f3j_u2_2_2_019", "f1_91_04_02_m3_f3j_u2_2_2_020", "f1_91_04_02_m3_f3j_u2_2_3_001", "f1_91_04_02_m3_f3j_u2_2_3_006", "f1_91_04_02_m3_f3j_u2_2_3_008"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m3_quadeqapp",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();

})(R,H);
})(REGISTER,H);

/* TASK_F9_ATTACH_BEGIN */
(()=>{const P="middle_code_7ceae9030eb4317a7230",A=window.TASK_CODE_PARTS&&window.TASK_CODE_PARTS[P];if(!A)throw Error('middle shared code not loaded: '+P);try{new Function('REGISTER',A.join(''))(REGISTER);}finally{delete window.TASK_CODE_PARTS[P];}})();
/* TASK_F9_ATTACH_END */
// ==BLOCK C2-start==
// dynamic class adapter
(function(REGISTER){
  const __source=(window.__FC2_HELPERS||Object.create(null))["e80de24801c756ff647018241c37e3cbc7e1732566a1f0cb53442ae5568430f6"];if(typeof __source!=="string")throw Error("shared helper missing");
  const __entries = {"fc2_1114":"return (function() {\n  const _l_res = (function() {\n  const c1 = randInt(2, 6), c2 = randInt(2, 5), c3 = randInt(1, 5), c4 = randInt(1, 4);\n  const poolT = [\n    `${c1}x^{2}=x^{2}+${c2}`,\n    `x(x-${c3})=${c4}`,\n    `${c1}x^{2}-${c2}x=0`,\n    `(x+${c3})^{2}=2x`\n  ];\n  const poolF = [\n    `${c1}-x^{3}=x^{2}`,\n    `x^{2}+${c3}=x^{2}+x`,\n    `x^{2}-${c2}x=x^{2}+1`,\n    `(x+${c3})(x-1)=x^{2}`,\n    `\\\\dfrac{1}{x^{2}}+x=${c2}`\n  ];\n  const k = pick([2, 3]);\n  const chosenT = shuffle(poolT).slice(0, k);\n  const chosenF = shuffle(poolF).slice(0, 5 - k);\n  const all = shuffle(chosenT.map(s => ({ s, ok: true })).concat(chosenF.map(s => ({ s, ok: false }))));\n  const marks = ['ㄱ.', 'ㄴ.', 'ㄷ.', 'ㄹ.', 'ㅁ.'];\n  const listStr = all.map((o, i) => `${marks[i]} $${o.s}$`).join(' ');\n  const ansMarks = all.map((o, i) => o.ok ? marks[i][0] : null).filter(Boolean).join(', ');\n  return {\n    stem: `다음 $<$보기$>$에서 $x$에 대한 이차방정식인 것의 개수를 구하시오.\\n$<$보기$>$ ${listStr}`,\n    choices: [],\n    answer: String(k),\n    solution: `모두 좌변으로 이항하여 정리했을 때 $(x$에 대한 이차식$)=0$ 꼴이 되는 것은 ${ansMarks}의 ${k}개이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1115":"return (function() {\n  const _l_res = (function() {\n  const w = pick([30, 40, 50, 60]);\n  const a = randInt(3, Math.floor(w / 4) - 1);\n  const b = w / 2 - a;\n  const area = 2 * a * b;\n  const mat = pick(['양철판', '철판', '알루미늄판', '함석판']);\n  const fig = (() => {\n    const W = 280, H = 135;\n    let body = `<rect x=\"40\" y=\"38\" width=\"200\" height=\"58\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    body += `<rect x=\"90\" y=\"38\" width=\"100\" height=\"58\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.2\"/>`;\n    body += PT.line(90, 22, 90, 38, { dash: '3,2', sw: 1 });\n    body += PT.line(190, 22, 190, 38, { dash: '3,2', sw: 1 });\n    body += PT.text(65, 25, 'x cm', { fs: 11, col: '#dc2626' });\n    body += PT.text(215, 25, 'x cm', { fs: 11, col: '#dc2626' });\n    body += PT.line(40, 112, 240, 112, { sw: 1, col: '#555' });\n    body += PT.text(140, 124, `${w} cm`, { fs: 12 });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 폭이 $${w}\\\\,\\\\mathrm{cm}$인 ${mat}의 양쪽을 같은 길이만큼 직각으로 접어 올려 단면의 색칠한 부분의 넓이가 $${area}\\\\,\\\\mathrm{cm}^{2}$가 되도록 물받이를 만들려고 한다. 이때 높이가 될 수 있는 값의 합은 몇 $\\\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(w / 2),\n    solution: `높이를 $x\\\\,\\\\mathrm{cm}$라 하면 $x(${w}-2x)=${area}$, 즉 $2x^{2}-${w}x+${area}=0$이다.\\n근과 계수의 관계(또는 두 근 $x=${a},\\\\,${b}$)에 의해 높이의 합은 $${a}+${b}=${w / 2}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1116":"return (function() {\n  const _l_res = (function() {\n  const row = randInt(6, 12);\n  const col = row + randInt(3, 8);\n  const sum = row + col, total = row * col;\n  const name = pick(['수영이네', '민준이네', '서연이네', '지훈이네']);\n  const place = pick(['강당', '체육관', '시청각실', '소극장']);\n  return {\n    stem: `${name} 학교에서는 행사를 준비하기 위해 ${place}에 직사각형 형태로 좌석을 배치하려고 한다. 세로줄의 수가 가로줄의 수보다 많고, 세로줄의 수와 가로줄의 수의 합이 $${sum}$이 되도록 $${total}$명의 좌석을 배치할 때, 가로줄의 수를 구하시오.`,\n    choices: [],\n    answer: String(row),\n    solution: `가로줄의 수를 $x$라 하면 세로줄의 수는 ${sum}-x이다.\\n$x(${sum}-x)=${total}$, $x^{2}-${sum}x+${total}=0$, $(x-${row})(x-${col})=0$\\n가로줄이 더 적으므로 $x=${row}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1117":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(7, 16);\n  const diag = n * (n - 3) / 2;\n  return {\n    stem: `$n$각형의 대각선의 총 개수는 $\\\\dfrac{n(n-3)}{2}$이다. 대각선이 모두 $${diag}$개인 다각형이 $n$각형일 때, $n$의 값을 구하시오.`,\n    choices: [],\n    answer: String(n),\n    solution: `$\\\\dfrac{n(n-3)}{2}=${diag}$에서 $n^{2}-3n-${2 * diag}=0$, $(n-${n})(n+${n - 3})=0$\\n$n\\\\ge 3$이므로 $n=${n}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1118":"return (function() {\n  const _l_res = (function() {\n  const y = randInt(9, 17);\n  const diff = randInt(2, 6);\n  const prod = y * (y + diff);\n  const names = pick([['은경이', '은주'], ['수진', '수아'], ['민서', '민지'], ['지우', '지안']]);\n  const mc = makeChoices(`$${y}$살`, [`$${y - 2}$살`, `$${y - 1}$살`, `$${y + 1}$살`, `$${y + 2}$살`, `$${y + diff}$살`]);\n  return {\n    stem: `자매인 ${names[0]}와 ${names[1]}는 $${diff}$살 터울이고, 두 사람의 나이를 곱했더니 $${prod}$이 되었다. 동생인 ${names[0]}의 나이를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `동생의 나이를 $x$살이라 하면 $x(x+${diff})=${prod}$, $x^{2}+${diff}x-${prod}=0$\\n$(x-${y})(x+${y + diff})=0$이고 $x>0$이므로 $x=${y}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1119":"return (function() {\n  const _l_res = (function() {\n  const bp = randInt(3, 7);\n  const ap = bp + randInt(2, 6);\n  const len = ap + bp;\n  const area = ap * ap + bp * bp;\n  const fig = (() => {\n    const W = 260, H = 190;\n    const scale = 160 / len;\n    const xA = 45, xP = xA + ap * scale, xB = xA + len * scale, y0 = 155;\n    let body = `<rect x=\"${xA}\" y=\"${y0 - ap * scale}\" width=\"${ap * scale}\" height=\"${ap * scale}\" fill=\"#e0f2fe\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += `<rect x=\"${xP}\" y=\"${y0 - bp * scale}\" width=\"${bp * scale}\" height=\"${bp * scale}\" fill=\"#fef3c7\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += PT.line(xA, y0, xB, y0, { sw: 2 });\n    body += PT.dot(xA, y0); body += PT.dot(xP, y0); body += PT.dot(xB, y0);\n    body += PT.text(xA, y0 + 15, 'A'); body += PT.text(xP, y0 + 15, 'P'); body += PT.text(xB, y0 + 15, 'B');\n    body += PT.text((xA + xB) / 2, y0 + 28, `${len} cm`, { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 길이가 $${len}\\\\,\\\\mathrm{cm}$인 선분 $AB$ 위에 $\\\\overline{AP}>\\\\overline{BP}$가 되도록 점 $P$를 잡아 $\\\\overline{AP}$, $\\\\overline{BP}$를 한 변으로 하는 정사각형을 하나씩 만들었다. 두 정사각형의 넓이의 합이 $${area}\\\\,\\\\mathrm{cm}^{2}$일 때, $\\\\overline{AP}$의 길이는 몇 $\\\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(ap),\n    solution: `$\\\\overline{AP}=x\\\\,\\\\mathrm{cm}$라 하면 $x^{2}+(${len}-x)^{2}=${area}$, $x^{2}-${len}x+${(len * len - area) / 2}=0$\\n$(x-${ap})(x-${bp})=0$이고 $\\\\overline{AP}>\\\\overline{BP}$이므로 $x=${ap}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1120":"return (function() {\n  const _l_res = (function() {\n  const t1 = randInt(2, 4);\n  const t2 = t1 + randInt(2, 5);\n  const v = 5 * (t1 + t2);\n  const h = 5 * t1 * t2;\n  const obj = pick(['소방 호스로부터 나온 물', '분수대에서 뿜어져 나온 물줄기', '수직으로 쏘아 올린 물로켓']);\n  return {\n    stem: `${obj}의 $t$초 후의 지상으로부터의 높이가 $(${v}t-5t^{2})\\\\,\\\\mathrm{m}$라고 할 때, 처음으로 $${h}\\\\,\\\\mathrm{m}$의 높이에 도달하는 것은 몇 초 후인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(t1),\n    solution: `${v}t-5t^{2}=${h}에서 $t^{2}-${t1 + t2}t+${t1 * t2}=0$, $(t-${t1})(t-${t2})=0$\\n처음으로 도달하는 시각이므로 $t=${t1}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1121":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(6, 14);\n  const a = randInt(1, 4);\n  const b = randInt(1, Math.min(4, x - 3));\n  const area = (x + a) * (x - b);\n  const fig = (() => {\n    const W = 220, H = 180;\n    let body = `<rect x=\"40\" y=\"30\" width=\"110\" height=\"110\" fill=\"#f1f5f9\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    body += `<rect x=\"40\" y=\"30\" width=\"135\" height=\"85\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\" stroke-dasharray=\"4,2\"/>`;\n    body += PT.text(162, 130, `+${a} cm`, { fs: 11, col: '#2563eb' });\n    body += PT.text(22, 128, `-${b} cm`, { fs: 11, col: '#dc2626' });\n    body += PT.text(95, 154, 'x cm', { fs: 12 });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같은 정사각형에서 가로의 길이를 $${a}\\\\,\\\\mathrm{cm}$ 늘이고, 세로의 길이를 $${b}\\\\,\\\\mathrm{cm}$ 줄였더니 넓이가 $${area}\\\\,\\\\mathrm{cm}^{2}$가 되었다. 이때 처음 정사각형의 한 변의 길이는 몇 $\\\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(x),\n    solution: `처음 한 변의 길이를 $x\\\\,\\\\mathrm{cm}$라 하면 $(x+${a})(x-${b})=${area}$\\n$x^{2}+${a - b}x-${area + a * b}=0$, $(x-${x})(x+${x + a - b})=0$이므로 $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1122":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(2, 4);\n  const w0 = randInt(5, 10);\n  const diff = randInt(3, 6);\n  const l0 = w0 + diff;\n  const vol = c * w0 * l0;\n  const origL = l0 + 2 * c;\n  const fig = (() => {\n    const W = 250, H = 170;\n    let body = `<rect x=\"35\" y=\"25\" width=\"180\" height=\"120\" fill=\"#fef9c3\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    const cs = 22;\n    for (const [cx, cy] of [[35,25],[215-cs,25],[35,145-cs],[215-cs,145-cs]]) {\n      body += `<rect x=\"${cx}\" y=\"${cy}\" width=\"${cs}\" height=\"${cs}\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/>`;\n    }\n    body += PT.text(46, 15, `${c} cm`, { fs: 11, col: '#dc2626' });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 가로의 길이가 세로의 길이보다 $${diff}\\\\,\\\\mathrm{cm}$ 더 긴 직사각형 모양의 종이가 있다. 이 종이의 네 귀퉁이에서 한 변의 길이가 $${c}\\\\,\\\\mathrm{cm}$인 정사각형 모양을 잘라 내어 부피가 $${vol}\\\\,\\\\mathrm{cm}^{3}$인 뚜껑 없는 상자를 만들려고 한다. 처음 직사각형의 가로의 길이는 몇 $\\\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(origL),\n    solution: `처음 가로의 길이를 $x\\\\,\\\\mathrm{cm}$라 하면 세로는 $(x-${diff})\\\\,\\\\mathrm{cm}$이다.\\n$${c}(x-${2 * c})(x-${diff + 2 * c})=${vol}$, $(x-${origL})(x-${2 * c - w0})=0$\\n$x>${diff + 2 * c}$이므로 $x=${origL}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1123":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(2, 6);\n  const w = randInt(25, 45), h = randInt(18, 30);\n  const area = (w - x) * (h - x);\n  const fig = (() => {\n    const W = 250, H = 170;\n    let body = `<rect x=\"35\" y=\"25\" width=\"180\" height=\"115\" fill=\"#bbf7d0\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    body += `<rect x=\"35\" y=\"72\" width=\"180\" height=\"18\" fill=\"#e5e7eb\" stroke=\"#64748b\" stroke-width=\"1\"/>`;\n    body += `<rect x=\"115\" y=\"25\" width=\"18\" height=\"115\" fill=\"#e5e7eb\" stroke=\"#64748b\" stroke-width=\"1\"/>`;\n    body += PT.text(125, 154, `${w} m`, { fs: 11 });\n    body += PT.text(18, 82, `${h} m`, { fs: 11 });\n    body += PT.text(124, 81, 'x', { fs: 11, col: '#dc2626' });\n    return PT.svg(W, H, body);\n  })();\n  const mc = makeChoices(`$${x}\\\\,\\\\mathrm{m}$`, [`$${x - 1}\\\\,\\\\mathrm{m}$`, `$${x + 1}\\\\,\\\\mathrm{m}$`, `$${x + 2}\\\\,\\\\mathrm{m}$`, `$${x + 3}\\\\,\\\\mathrm{m}$`]);\n  return {\n    stem: `다음 그림과 같이 가로의 길이가 $${w}\\\\,\\\\mathrm{m}$, 세로의 길이가 $${h}\\\\,\\\\mathrm{m}$인 직사각형 모양의 밭에 폭이 같은 길을 만들었다. 길을 제외한 밭의 넓이가 $${area}\\\\,\\\\mathrm{m}^{2}$일 때, 길의 폭은 몇 $\\\\mathrm{m}$인가?`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `길의 폭을 $x\\\\,\\\\mathrm{m}$라 하면 $(${w}-x)(${h}-x)=${area}$\\n$x^{2}-${w + h}x+${w * h - area}=0$, $(x-${x})(x-${w + h - x})=0$\\n$0<x<${h}$이므로 $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1124":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(6, 15);\n  const diff = randInt(3, 10);\n  const total = n * (n + diff);\n  const item = pick(['연필', '볼펜', '사탕', '초콜릿']);\n  const box = pick(['필통', '상자', '바구니', '봉투']);\n  return {\n    stem: `${item} $${total}$개를 몇 개의 ${box}에 똑같이 나누어 담으려고 한다. 한 ${box}에 넣는 ${item}의 개수가 ${box}의 개수보다 $${diff}$개 더 많을 때, ${box}의 개수를 구하시오.`,\n    choices: [],\n    answer: String(n),\n    solution: `${box}의 개수를 $x$라 하면 $x(x+${diff})=${total}$, $(x-${n})(x+${n + diff})=0$\\n$x>0$이므로 $x=${n}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1125":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(10, 24);\n  const s = n * (n + 1) / 2;\n  const mc = makeChoices(`$${n}$`, [`$${n - 2}$`, `$${n - 1}$`, `$${n + 1}$`, `$${n + 2}$`]);\n  return {\n    stem: `자연수 $1$에서 $n$까지의 합은 $\\\\dfrac{n(n+1)}{2}$이다. 합이 $${s}$일 때, $n$의 값은?`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$\\\\dfrac{n(n+1)}{2}=${s}$에서 $n^{2}+n-${2 * s}=0$, $(n-${n})(n+${n + 1})=0$\\n$n>0$이므로 $n=${n}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1126":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(3, 8);\n  const y0 = randInt(3, 6);\n  const o0 = y0 + randInt(4, 8);\n  const diff = (o0 + x) ** 2 - 2 * ((y0 + x) ** 2);\n  const signStr = diff >= 0 ? `${diff}살만큼 크다` : `${-diff}살만큼 작다`;\n  const eqSign = diff >= 0 ? `+${diff}` : `${diff}`;\n  return {\n    stem: `현재 형의 나이는 $${o0}$살, 동생의 나이는 $${y0}$살이다. 형의 나이의 제곱이 동생의 나이의 제곱의 $2$배보다 $${Math.abs(diff)}$살만큼 ${diff >= 0 ? '커지는' : '작아지는'} 것은 몇 년 후인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(x),\n    solution: `$x$년 후라 하면 $(${o0}+x)^{2}=2(${y0}+x)^{2}${eqSign}$\\n정리하면 $x^{2}+${4 * y0 - 2 * o0}x+${2 * y0 * y0 + diff - o0 * o0}=0$이므로 양수 해 $x=${x}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1127":"return (function() {\n  const _l_res = (function() {\n  const bp = randInt(4, 9);\n  const ap = bp + randInt(2, 6);\n  const len = ap + bp;\n  const area = ap * ap + bp * bp;\n  const fig = (() => {\n    const W = 260, H = 190;\n    const scale = 160 / len;\n    const xA = 45, xP = xA + ap * scale, xB = xA + len * scale, y0 = 155;\n    let body = `<rect x=\"${xA}\" y=\"${y0 - ap * scale}\" width=\"${ap * scale}\" height=\"${ap * scale}\" fill=\"#e0f2fe\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += `<rect x=\"${xP}\" y=\"${y0 - bp * scale}\" width=\"${bp * scale}\" height=\"${bp * scale}\" fill=\"#fce7f3\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += PT.line(xA, y0, xB, y0, { sw: 2 });\n    body += PT.dot(xA, y0); body += PT.dot(xP, y0); body += PT.dot(xB, y0);\n    body += PT.text(xA, y0 + 15, 'A'); body += PT.text(xP, y0 + 15, 'P'); body += PT.text(xB, y0 + 15, 'B');\n    body += PT.text((xA + xB) / 2, y0 + 28, `${len} cm`, { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 길이가 $${len}\\\\,\\\\mathrm{cm}$인 선분 $AB$ 위에 $\\\\overline{AP}>\\\\overline{BP}$가 되도록 점 $P$를 잡아 $\\\\overline{AP}$와 $\\\\overline{BP}$를 한 변으로 하는 정사각형 두 개를 만들었다. 두 정사각형의 넓이의 합이 $${area}\\\\,\\\\mathrm{cm}^{2}$일 때, $\\\\overline{AP}$의 길이는 몇 $\\\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(ap),\n    solution: `$\\\\overline{AP}=x\\\\,\\\\mathrm{cm}$라 하면 $x^{2}+(${len}-x)^{2}=${area}$\\n$(x-${ap})(x-${bp})=0$이고 $\\\\overline{AP}>\\\\overline{BP}$이므로 $x=${ap}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1128":"return (function() {\n  const _l_res = (function() {\n  const t1 = randInt(2, 4);\n  const t2 = t1 + randInt(2, 5);\n  const v = 5 * (t1 + t2);\n  const h = 5 * t1 * t2;\n  const mc = makeChoices(`$${t1}$초`, [`$${t1 - 1}$초`, `$${t1 + 1}$초`, `$${t2}$초`, `$${t2 + 1}$초`]);\n  return {\n    stem: `지면에서 쏘아 올린 물로켓의 $t$초 후의 높이는 $(${v}t-5t^{2})\\\\,\\\\mathrm{m}$이다. 쏘아 올린 물로켓의 높이가 처음으로 $${h}\\\\,\\\\mathrm{m}$에 도달하는 데 걸리는 시간은?`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$${v}t-5t^{2}=${h}$에서 $t^{2}-${t1 + t2}t+${t1 * t2}=0$, $(t-${t1})(t-${t2})=0$\\n처음으로 도달하는 시간이므로 $${t1}$초이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1129":"return (function() {\n  const _l_res = (function() {\n  const t = randInt(2, 6);\n  const b = randInt(3, 6);\n  const a = 2 * b + t;\n  const fig = (() => {\n    const W = 220, H = 140;\n    let body = `<rect x=\"45\" y=\"30\" width=\"130\" height=\"75\" fill=\"#e0e7ff\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    body += PT.text(110, 120, `${a} cm`, { fs: 11 });\n    body += PT.text(24, 68, `${b} cm`, { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  const mc = makeChoices(`$${t}$초 후`, [`$${t - 1}$초 후`, `$${t + 1}$초 후`, `$${t + 2}$초 후`, `$${t + 0.5}$초 후`]);\n  return {\n    stem: `가로, 세로의 길이가 각각 $${a}\\\\,\\\\mathrm{cm}$, $${b}\\\\,\\\\mathrm{cm}$인 직사각형에서 가로의 길이는 매초 $1\\\\,\\\\mathrm{cm}$씩 줄어들고, 세로의 길이는 매초 $2\\\\,\\\\mathrm{cm}$씩 늘어날 때, 처음 직사각형과 넓이가 같아지는 때는 몇 초 후인가?`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$t$초 후라 하면 $(${a}-t)(${b}+2t)=${a * b}$\\n$-2t^{2}+${2 * a - b}t=0$에서 $t>0$이므로 $t=${t}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1130":"return (function() {\n  const _l_res = (function() {\n  const c1 = randInt(2, 6), c2 = randInt(2, 5), c3 = randInt(1, 5);\n  const poolT = [\n    `${c1}x^{2}=0`,\n    `${c1}x^{2}-x=x^{2}+${c2}`,\n    `-x^{2}+${c2}x=0`,\n    `(x+${c3})^{2}=${c1}x`\n  ];\n  const poolF = [\n    `x^{2}+${c2}x-${c3}=x+x^{2}`,\n    `${c1}x^{2}-x=${c1}x^{2}+3`,\n    `(x-1)(x+${c3})=x^{2}`\n  ];\n  const k = pick([2, 3]);\n  const chosenT = shuffle(poolT).slice(0, k);\n  const chosenF = shuffle(poolF).slice(0, 4 - k);\n  const all = shuffle(chosenT.map(s => ({ s, ok: true })).concat(chosenF.map(s => ({ s, ok: false }))));\n  const marks = ['ㄱ.', 'ㄴ.', 'ㄷ.', 'ㄹ.'];\n  const listStr = all.map((o, i) => `${marks[i]} $${o.s}$`).join(' ');\n  const ansMarks = all.map((o, i) => o.ok ? marks[i][0] : null).filter(Boolean).join(', ');\n  return {\n    stem: `다음 $<$보기$>$ 중에서 이차방정식인 것의 개수를 구하시오.\\n$<$보기$>$ ${listStr}`,\n    choices: [],\n    answer: String(k),\n    solution: `모두 좌변으로 이항하여 정리했을 때 이차식이 남는 방정식은 ${ansMarks}의 ${k}개이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1131":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(2, 5);\n  const w = randInt(20, 40), h = randInt(15, 28);\n  const area = (w - x) * (h - x);\n  const fig = (() => {\n    const W = 250, H = 165;\n    let body = `<rect x=\"35\" y=\"25\" width=\"180\" height=\"110\" fill=\"#dcfce7\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    body += `<rect x=\"35\" y=\"72\" width=\"180\" height=\"16\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"1\"/>`;\n    body += `<rect x=\"118\" y=\"25\" width=\"16\" height=\"110\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"1\"/>`;\n    body += PT.text(125, 150, `${w} m`, { fs: 11 });\n    body += PT.text(18, 80, `${h} m`, { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 가로의 길이와 세로의 길이가 각각 $${w}\\\\,\\\\mathrm{m}$, $${h}\\\\,\\\\mathrm{m}$인 직사각형 모양의 땅에 폭이 일정한 도로를 만들려고 한다. 도로를 제외한 땅의 넓이가 $${area}\\\\,\\\\mathrm{m}^{2}$일 때, 도로의 폭은 몇 $\\\\mathrm{m}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(x),\n    solution: `도로의 폭을 $x\\\\,\\\\mathrm{m}$라 하면 $(${w}-x)(${h}-x)=${area}$\\n$x^{2}-${w + h}x+${w * h - area}=0$, $(x-${x})(x-${w + h - x})=0$이므로 $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1132":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(8, 18);\n  const total = n * (n + 1) / 2;\n  const fig = (() => {\n    const W = 240, H = 95;\n    let body = '';\n    const groups = [[1, 35], [2, 95], [3, 165]];\n    for (const [lv, gx] of groups) {\n      for (let r = 0; r < lv; r++) {\n        for (let c = 0; c <= r; c++) {\n          const cx = gx + (c - r / 2) * 14, cy = 22 + r * 14;\n          body += `<circle cx=\"${cx}\" cy=\"${cy}\" r=\"5\" fill=\"#93c5fd\" stroke=\"#1d4ed8\" stroke-width=\"1\"/>`;\n        }\n      }\n      body += PT.text(gx, 78, `${lv}단계`, { fs: 11 });\n    }\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 나무 조각을 삼각형 모양으로 쌓아 올릴 때, $n$단계에서의 나무 조각의 개수는 $\\\\dfrac{n(n+1)}{2}$이다. 나무 조각의 개수가 $${total}$일 때는 몇 단계인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(n),\n    solution: `$\\\\dfrac{n(n+1)}{2}=${total}$에서 $n^{2}+n-${2 * total}=0$, $(n-${n})(n+${n + 1})=0$\\n$n>0$이므로 $n=${n}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1133":"return (function() {\n  const _l_res = (function() {\n  const y = randInt(12, 20);\n  const diff = randInt(2, 4);\n  const o = y + diff;\n  const k = randInt(12, 20);\n  const c = o * o - k * y;\n  const names = pick([['수현이', '정인이'], ['민재', '태호'], ['하은이', '유진이']]);\n  return {\n    stem: `${names[0]}는 ${names[1]}보다 $${diff}$살 더 많다. ${names[0]}의 나이의 제곱은 ${names[1]}의 나이의 $${k}$배보다 $${c}$살이 더 많을 때, ${names[0]}의 나이와 ${names[1]}의 나이의 합을 구하시오.`,\n    choices: [],\n    answer: String(o + y),\n    solution: `${names[1]}의 나이를 $x$살이라 하면 $(x+${diff})^{2}=${k}x+${c}$\\n$x^{2}+${2 * diff - k}x+${diff * diff - c}=0$에서 양의 근 $x=${y}$이므로 합은 $${o}+${y}=${o + y}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1134":"return (function() {\n  const _l_res = (function() {\n  const t = randInt(5, 10);\n  const tNeg = randInt(1, 3);\n  const v = 5 * (t - tNeg);\n  const h0 = 5 * t * tNeg;\n  const mc = makeChoices(`$${t}$초 후`, [`$${t - 2}$초 후`, `$${t - 1}$초 후`, `$${t + 1}$초 후`, `$${t + 2}$초 후`]);\n  return {\n    stem: `지면으로부터 $${h0}\\\\,\\\\mathrm{m}$의 높이에서 초속 $${v}\\\\,\\\\mathrm{m}$로 위로 던져 올린 물체의 $t$초 후의 높이는 $(-5t^{2}+${v}t+${h0})\\\\,\\\\mathrm{m}$가 된다고 한다. 이 물체가 지면에 떨어지는 것은 던진 지 몇 초 후인지 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$-5t^{2}+${v}t+${h0}=0$에서 $t^{2}-${t - tNeg}t-${t * tNeg}=0$, $(t-${t})(t+${tNeg})=0$\\n$t>0$이므로 $${t}$초 후이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1135":"return (function() {\n  const target = Math.floor(Math.random() * 6) + 3;\n  const b = 2 * (Math.floor(Math.random() * 3) + 2);\n  const a = target + b / 2;\n  const seconds = (2 * a - b) / 2;\n\n  const options = [seconds - 2, seconds - 1, seconds, seconds + 1, seconds + 2];\n  for (let i = options.length - 1; i > 0; i--) {\n    const j = Math.floor(Math.random() * (i + 1));\n    [options[i], options[j]] = [options[j], options[i]];\n  }\n\n  return {\n    stem: `가로와 세로의 길이가 각각 $${a}\\\\,\\\\mathrm{cm}$, $${b}\\\\,\\\\mathrm{cm}$인 직사각형에서 가로는 매초 $1\\\\,\\\\mathrm{cm}$씩 줄어들고 세로는 매초 $2\\\\,\\\\mathrm{cm}$씩 늘어납니다. 처음 이후 넓이가 다시 처음과 같아지는 것은 몇 초 후인지 고르시오.`,\n    choices: options.map(x => `$${x}$초 후`),\n    answer: [\"①\", \"②\", \"③\", \"④\", \"⑤\"][options.indexOf(seconds)],\n    solution: `$x$초 후의 넓이를 처음 넓이와 같게 놓으면 $(${a}-x)(${b}+2x)=${a * b}$입니다. 정리하면 $-2x^{2}+${2 * a - b}x=0$, 즉 $-2x(x-${seconds})=0$입니다. 처음 이후이므로 $x=${seconds}$, 따라서 $${seconds}$초 후입니다.`\n  };\n})();","fc2_1136":"return (function() {\n  const _l_res = (function() {\n  const be = randInt(3, 5);\n  const bd = be + randInt(2, 5);\n  const leg = be + bd;\n  const area = be * bd;\n  const fig = (() => {\n    const W = 220, H = 200;\n    const Bx = 40, By = 165, L = 130;\n    const Ax = Bx, Ay = By - L, Cx = Bx + L, Cy = By;\n    const Dx = Bx + bd * L / leg, Dy = By;\n    const Fx = Bx, Fy = By - be * L / leg;\n    const Ex = Dx, Ey = Fy;\n    let body = `<polygon points=\"${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/>`;\n    body += `<rect x=\"${Bx}\" y=\"${Ey}\" width=\"${Dx - Bx}\" height=\"${By - Ey}\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.4\"/>`;\n    body += PT.rightAngle(Bx, By, Ax, Ay, Cx, Cy, 9);\n    body += PT.text(Ax - 12, Ay, 'A'); body += PT.text(Bx - 12, By + 6, 'B'); body += PT.text(Cx + 12, Cy, 'C');\n    body += PT.text(Dx, Dy + 14, 'D'); body += PT.text(Ex + 10, Ey - 8, 'E'); body += PT.text(Fx - 12, Fy, 'F');\n    return PT.svg(W, H, body);\n  })();\n  const mc = makeChoices(`$${bd}\\\\,\\\\mathrm{cm}$`, [`$${be}\\\\,\\\\mathrm{cm}$`, `$${bd - 1}\\\\,\\\\mathrm{cm}$`, `$${bd + 1}\\\\,\\\\mathrm{cm}$`, `$${bd + 2}\\\\,\\\\mathrm{cm}$`]);\n  return {\n    stem: `다음 그림과 같이 $\\\\overline{AB}=\\\\overline{BC}=${leg}\\\\,\\\\mathrm{cm}$인 직각이등변삼각형 $ABC$의 세 변 위에 점 $D$, $E$, $F$가 하나씩 있고, $\\\\overline{BD}>\\\\overline{BE}$이다. 직사각형 $BEFD$의 넓이가 $${area}\\\\,\\\\mathrm{cm}^{2}$일 때, $\\\\overline{BD}$의 길이를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$\\\\overline{BD}=x\\\\,\\\\mathrm{cm}$라 하면 $\\\\overline{BE}=${leg}-x$이므로 $x(${leg}-x)=${area}$\\n$(x-${bd})(x-${be})=0$이고 $\\\\overline{BD}>\\\\overline{BE}$이므로 $x=${bd}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1137":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5);\n  const r = randInt(p + 2, p + 6);\n  const A = p + r, B = r, C = p - r;\n  const cVal = p * p - r * r;\n  const n1 = pick(['찬우', '민수', '지호']), n2 = pick(['정원이', '서연이', '유나']);\n  return {\n    stem: `다음은 ${n1}와 ${n2}가 서로 다른 방법으로 이차방정식 $(x-${p})^{2}-${r * r}=0$을 푸는 과정을 나타낸 것이다.\\n${n1}: 괄호를 풀어 정리하면 $x^{2}-${2 * p}x${cVal}=0$, $(x+${-C})(x-A)=0$ $\\\\therefore x=${C}$ 또는 $x=A$\\n${n2}: 좌변의 $-${r * r}$을 우변으로 이항하면 $(x-${p})^{2}=${r * r}$, $x-${p}=\\\\pm B$ $\\\\therefore x=C$ 또는 $x=${A}$\\n이때 $A+B+C$의 값을 구하시오.`,\n    choices: [],\n    answer: String(A + B + C),\n    solution: `$(x+${-C})(x-${A})=0$에서 $A=${A}$, $x-${p}=\\\\pm ${B}$에서 $B=${B}$, $C=${p}-${B}=${C}$이다.\\n따라서 $A+B+C=${A}+${B}+(${C})=${A + B + C}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1138":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n  const a = 6 * k, b = 8 * k, c = 10 * k;\n  const s = a + b + c;\n  const mc = makeChoices(`$${s}$`, [`$${s - 6}$`, `$${s - 2}$`, `$${s + 2}$`, `$${s + 6}$`]);\n  return {\n    stem: `세 짝수가 공차 $${2 * k}$인 등차수열을 이루며 연속해 있을 때(또는 연속한 세 $${2 * k}$의 배수일 때), 작은 두 수의 제곱의 합이 가장 큰 수의 제곱과 같다면 이 세 수의 합을 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `가운데 수를 $x$라 하면 $(x-${2 * k})^{2}+x^{2}=(x+${2 * k})^{2}$\\n$x^{2}-${8 * k}x=0$에서 $x>0$이므로 $x=${b}$이고, 세 수의 합은 $${3 * b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1139":"return (function() {\n  const _l_res = (function() {\n  const s = randInt(8, 16);\n  const diff = randInt(3, 7);\n  const area = s * s + (s + diff) ** 2;\n  const mc = makeChoices(`$${s}\\\\,\\\\mathrm{m}$`, [`$${s - 2}\\\\,\\\\mathrm{m}$`, `$${s - 1}\\\\,\\\\mathrm{m}$`, `$${s + 1}\\\\,\\\\mathrm{m}$`, `$${s + 2}\\\\,\\\\mathrm{m}$`]);\n  return {\n    stem: `크고 작은 두 개의 정사각형이 있다. 두 정사각형의 넓이의 합은 $${area}\\\\,\\\\mathrm{m}^{2}$이고, 큰 정사각형의 한 변의 길이는 작은 정사각형의 한 변의 길이보다 $${diff}\\\\,\\\\mathrm{m}$만큼 길다. 작은 정사각형의 한 변의 길이를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `작은 정사각형의 한 변의 길이를 $x\\\\,\\\\mathrm{m}$라 하면 $x^{2}+(x+${diff})^{2}=${area}$\\n$x^{2}+${diff}x-${(area - diff * diff) / 2}=0$, $(x-${s})(x+${s + diff})=0$이므로 $x=${s}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1140":"return (function() {\n  const _l_res = (function() {\n  const t = randInt(4, 9);\n  const v = 5 * t;\n  const sport = pick(['골프 경기에서 한 선수가 공을 쳤을 때', '야구에서 공을 수직으로 쳤을 때', '축구에서 공을 높이 찼을 때']);\n  const mc = makeChoices(`$${t}$초`, [`$${t - 2}$초`, `$${t - 1}$초`, `$${t + 1}$초`, `$${t + 2}$초`]);\n  return {\n    stem: `${sport}, $x$초 후의 공의 높이가 $(-5x^{2}+${v}x)\\\\,\\\\mathrm{m}$라고 한다. 이 공이 땅에 떨어질 때까지 걸린 시간을 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$-5x^{2}+${v}x=0$에서 $-5x(x-${t})=0$\\n$x>0$이므로 $${t}$초가 걸린다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1141":"return (function() {\n  const _l_res = (function() {\n  const r1 = -randInt(2, 4);\n  const r2n = randInt(5, 9);\n  const b = -(2 * r1 + r2n), c = r1 * r2n;\n  const maxInt = Math.floor((r2n - 1) / 2);\n  const cnt = maxInt - (r1 + 1) + 1;\n  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);\n  const mc = makeChoices(`$${cnt}$개`, [`$${cnt - 2}$개`, `$${cnt - 1}$개`, `$${cnt + 1}$개`, `$${cnt + 2}$개`]);\n  return {\n    stem: `이차방정식 $2x^{2}${bStr}${c}=0$의 두 해 사이에 있는 정수의 개수를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$(x${r1 < 0 ? '+' + (-r1) : '-' + r1})(2x-${r2n})=0$에서 두 해는 $${r1}$과 $\\\\dfrac{${r2n}}{2}$이다.\\n사이에 있는 정수는 $${r1 + 1}$부터 $${maxInt}$까지 모두 $${cnt}$개이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1142":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(4, 10);\n  const diff = randInt(2, 6);\n  const b = a + diff;\n  const sumSq = a * a + b * b;\n  return {\n    stem: `두 자연수의 차는 $${diff}$이고, 그 두 수의 제곱의 합은 $${sumSq}$이다. 이 두 자연수의 합을 구하시오.`,\n    choices: [],\n    answer: String(a + b),\n    solution: `작은 수를 $x$라 하면 $x^{2}+(x+${diff})^{2}=${sumSq}$\\n$(x-${a})(x+${b})=0$이므로 두 수는 $${a}$, $${b}$이고 합은 $${a + b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1143":"return (function() {\n  const _l_res = (function() {\n  const [a, b, c] = pick([[5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15]]);\n  const diff = b - a;\n  const fig = (() => {\n    const W = 200, H = 180;\n    let body = `<circle cx=\"100\" cy=\"90\" r=\"65\" fill=\"#fef3c7\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    body += `<rect x=\"52\" y=\"48\" width=\"96\" height=\"84\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"1.5\"/>`;\n    body += PT.line(52, 132, 148, 48, { dash: '3,2', col: '#dc2626' });\n    body += PT.text(100, 145, `x+${diff} cm`, { fs: 11 });\n    body += PT.text(165, 90, 'x cm', { fs: 11 });\n    body += PT.text(92, 82, `${c}`, { fs: 11, col: '#dc2626' });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 밑면인 원의 지름의 길이가 $${c}\\\\,\\\\mathrm{cm}$인 원기둥 모양의 통나무를 잘라 내어 밑면이 가로의 길이가 $(x+${diff})\\\\,\\\\mathrm{cm}$, 세로의 길이가 $x\\\\,\\\\mathrm{cm}$인 직사각형 모양의 기둥을 만들려고 한다. 이 직사각형의 가로의 길이는 몇 $\\\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(b),\n    solution: `$x^{2}+(x+${diff})^{2}=${c}^{2}$에서 $x^{2}+${diff}x-${(c * c - diff * diff) / 2}=0$\\n$x>0$이므로 $x=${a}$이고, 가로의 길이는 $${a}+${diff}=${b}\\\\,\\\\mathrm{cm}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1144":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(6, 14);\n  const L = 4 * x;\n  const area = 2 * x * x;\n  const fig = (() => {\n    const W = 240, H = 145;\n    let body = PT.line(25, 30, 215, 30, { sw: 3, col: '#475569' });\n    body += `<rect x=\"55\" y=\"30\" width=\"130\" height=\"80\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"1.6\"/>`;\n    body += PT.text(120, 18, '벽면', { fs: 11, col: '#475569' });\n    body += PT.text(198, 70, 'x m', { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 벽에 길이가 $${L}\\\\,\\\\mathrm{m}$인 철망을 모두 사용하여 울타리를 만들었다. 벽면에는 울타리를 만들지 않는다. 울타리 안쪽의 땅이 넓이가 $${area}\\\\,\\\\mathrm{m}^{2}$인 직사각형 모양일 때, 이 땅의 세로의 길이는 몇 $\\\\mathrm{m}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(x),\n    solution: `세로의 길이를 $x\\\\,\\\\mathrm{m}$라 하면 가로는 $(${L}-2x)\\\\,\\\\mathrm{m}$이다.\\n$x(${L}-2x)=${area}$에서 $(x-${x})^{2}=0$이므로 $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1145":"return (function() {\n  const _l_res = (function() {\n  const d1 = randInt(8, 18);\n  const d2 = d1 + 7;\n  const prod = d1 * d2;\n  const names = pick([['수현이', '혜수'], ['지민이', '하늘이'], ['도윤이', '시우']]);\n  const month = pick([5, 6, 7, 8, 9]);\n  const mc = makeChoices(`$${d1 + d2}$`, [`$${d1 + d2 - 2}$`, `$${d1 + d2 - 1}$`, `$${d1 + d2 + 1}$`, `$${d1 + d2 + 2}$`]);\n  return {\n    stem: `${names[0]}와 ${names[1]}의 생일은 모두 $${month}$월이고, ${names[1]}가 ${names[0]}보다 $1$주 후 같은 요일에 태어났다고 한다. 두 사람의 생일 날짜의 곱이 $${prod}$일 때, 두 사람의 생일 날짜의 합을 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `${names[0]}의 생일을 $x$일이라 하면 $x(x+7)=${prod}$, $(x-${d1})(x+${d2})=0$\\n$x=${d1}$이므로 두 날짜는 $${d1}$, $${d2}$이고 합은 $${d1 + d2}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1146":"return (function() {\n  const _l_res = (function() {\n  const t1 = randInt(2, 4);\n  const t2 = t1 + randInt(2, 5);\n  const v = 5 * (t1 + t2), h = 5 * t1 * t2;\n  const mc = makeChoices(`$${t1}$초 후`, [`$${t1 - 1}$초 후`, `$${t1 + 1}$초 후`, `$${t2}$초 후`, `$${t2 + 1}$초 후`]);\n  return {\n    stem: `지면에서 초속 $${v}\\\\,\\\\mathrm{m}$로 쏘아 올린 폭죽의 $t$초 후의 높이가 $(${v}t-5t^{2})\\\\,\\\\mathrm{m}$라고 한다. 폭죽의 높이가 처음으로 $${h}\\\\,\\\\mathrm{m}$가 되는 때는 쏘아 올린 지 몇 초 후인지 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$${v}t-5t^{2}=${h}$에서 $(t-${t1})(t-${t2})=0$\\n처음으로 도달하는 때는 $${t1}$초 후이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1147":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(2, 4);\n  const ab = 2 * x + randInt(4, 7);\n  const bc = 2 * x + randInt(6, 10);\n  const area = (ab - x) * (bc - 2 * x) / 2;\n  const fig = (() => {\n    const W = 220, H = 175;\n    let body = `<polygon points=\"40,25 40,145 190,145\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/>`;\n    body += `<polygon points=\"40,70 40,145 130,145\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.3\"/>`;\n    body += PT.rightAngle(40, 145, 40, 25, 190, 145, 9);\n    body += PT.text(28, 25, 'A'); body += PT.text(28, 145, 'B'); body += PT.text(200, 145, 'C');\n    body += PT.text(28, 70, 'P', { col: '#dc2626' }); body += PT.text(130, 158, 'Q', { col: '#dc2626' });\n    return PT.svg(W, H, body);\n  })();\n  const mc = makeChoices(`$${x}\\\\,\\\\mathrm{cm}$`, [`$${x - 1}\\\\,\\\\mathrm{cm}$`, `$\\\\dfrac{${2 * x + 1}}{2}\\\\,\\\\mathrm{cm}$`, `$${x + 1}\\\\,\\\\mathrm{cm}$`, `$${x + 2}\\\\,\\\\mathrm{cm}$`]);\n  return {\n    stem: `다음 그림과 같이 $\\\\overline{AB}=${ab}\\\\,\\\\mathrm{cm}$, $\\\\overline{BC}=${bc}\\\\,\\\\mathrm{cm}$, $\\\\angle B=90^{\\\\circ}$인 직각삼각형 $ABC$에서 $\\\\overline{CQ}=2\\\\overline{AP}$가 되도록 두 점 $P$, $Q$를 $\\\\overline{AB}$, $\\\\overline{BC}$ 위에 잡았다. $\\\\triangle PBQ$의 넓이가 $${area}\\\\,\\\\mathrm{cm}^{2}$일 때, $\\\\overline{AP}$의 길이를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$\\\\overline{AP}=x\\\\,\\\\mathrm{cm}$라 하면 $\\\\dfrac{1}{2}(${ab}-x)(${bc}-2x)=${area}$\\n$x=${x}$($0<x<${ab}$)이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1148":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(2, 4);\n  const b = randInt(6, 12);\n  const x = b + 2 * c;\n  const vol = c * b * b;\n  const fig = (() => {\n    const W = 200, H = 180;\n    let body = `<rect x=\"35\" y=\"20\" width=\"130\" height=\"130\" fill=\"#fef9c3\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    for (const [cx, cy] of [[35,20],[143,20],[35,128],[143,128]]) {\n      body += `<rect x=\"${cx}\" y=\"${cy}\" width=\"22\" height=\"22\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/>`;\n    }\n    body += PT.text(100, 165, 'x cm', { fs: 11 });\n    body += PT.text(46, 10, `${c} cm`, { fs: 10, col: '#dc2626' });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 한 변의 길이가 $x\\\\,\\\\mathrm{cm}$인 정사각형 모양의 종이의 네 모서리에서 한 변의 길이가 $${c}\\\\,\\\\mathrm{cm}$인 정사각형을 잘라 내어 뚜껑이 없는 상자를 만들었다. 이 상자의 부피가 $${vol}\\\\,\\\\mathrm{cm}^{3}$일 때, $x$의 값을 구하시오.`,\n    choices: [],\n    answer: String(x),\n    solution: `$${c}(x-${2 * c})^{2}=${vol}$에서 $(x-${2 * c})^{2}=${b * b}$\\n$x>${2 * c}$이므로 $x-${2 * c}=${b}$, 즉 $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1149":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(5, 12);\n  const diff = 2 * n * (n + 1) - (n + 2) ** 2;\n  const mc = makeChoices(`$${n + 2}$`, [`$${n}$`, `$${n + 1}$`, `$${n + 3}$`, `$${n + 4}$`]);\n  return {\n    stem: `연속하는 세 자연수가 있다. 가장 큰 수의 제곱이 다른 두 수의 곱의 $2$배보다 $${diff}$만큼 작다고 할 때, 가장 큰 자연수를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `가장 큰 자연수를 $x$라 하면 $x^{2}=2(x-1)(x-2)-${diff}$\\n$x^{2}-6x+${4 - diff}=0$에서 $(x-${n + 2})(x+${n - 4})=0$이므로 $x=${n + 2}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1150":"return (function() {\n  const _l_res = (function() {\n  const t = randInt(3, 6);\n  const v = 10 * t, h = 5 * t * t;\n  const mc = makeChoices(`$${t}$초 후`, [`$${t - 2}$초 후`, `$${t - 1}$초 후`, `$${t + 1}$초 후`, `$${t + 2}$초 후`]);\n  return {\n    stem: `물 로켓을 초속 $${v}\\\\,\\\\mathrm{m}$로 지면에서 수직으로 발사할 때, $t$초 후의 높이가 $(${v}t-5t^{2})\\\\,\\\\mathrm{m}$라고 한다. 이 물 로켓이 지면에서 $${h}\\\\,\\\\mathrm{m}$ 높이에 있는 것은 발사한 지 몇 초 후인지 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$${v}t-5t^{2}=${h}$에서 $t^{2}-${2 * t}t+${t * t}=0$, $(t-${t})^{2}=0$이므로 $t=${t}$초 후이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1151":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(6, 12);\n  const diag = n * (n - 3) / 2;\n  const list = [];\n  for (let k = n - 4; k <= n + 1; k++) list.push(`$${k}$`);\n  return {\n    stem: `정$n$각형의 대각선의 개수는 $\\\\dfrac{n(n-3)}{2}$이다. $n$의 값이 ${list.join(', ')}일 때, 대각선의 개수가 $${diag}$개인 정$n$각형의 $n$의 값을 구하시오.`,\n    choices: [],\n    answer: String(n),\n    solution: `$\\\\dfrac{n(n-3)}{2}=${diag}$에서 $n^{2}-3n-${2 * diag}=0$, $(n-${n})(n+${n - 3})=0$\\n$n\\\\ge 3$이므로 $n=${n}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1152":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(4, 10);\n  const a = randInt(2, 5);\n  const area = (x + a) ** 2;\n  const fig = (() => {\n    const W = 200, H = 175;\n    let body = `<rect x=\"35\" y=\"25\" width=\"95\" height=\"95\" fill=\"#e0f2fe\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += `<rect x=\"35\" y=\"25\" width=\"130\" height=\"130\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"4,2\"/>`;\n    body += PT.text(82, 132, 'x cm', { fs: 11 });\n    body += PT.text(148, 132, `+${a} cm`, { fs: 10, col: '#2563eb' });\n    body += PT.text(18, 72, 'x cm', { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `한 변의 길이가 $x\\\\,\\\\mathrm{cm}$인 정사각형이 있다. 다음 그림과 같이 이 정사각형의 가로의 길이와 세로의 길이를 모두 $${a}\\\\,\\\\mathrm{cm}$씩 늘였더니 넓이가 $${area}\\\\,\\\\mathrm{cm}^{2}$가 되었다. $x$의 값을 구하시오.`,\n    choices: [],\n    answer: String(x),\n    solution: `$(x+${a})^{2}=${area}$에서 $x+${a}=${x + a}$($x>0$)이므로 $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1153":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(4, 12);\n  const a = 2 * k, b = 2 * k + 2;\n  const prod = a * b, sum = a + b;\n  const mc = makeChoices(`$${sum}$`, [`$${sum - 4}$`, `$${sum - 2}$`, `$${sum + 2}$`, `$${sum + 4}$`]);\n  return {\n    stem: `연속하는 두 양의 짝수의 곱이 $${prod}$일 때, 두 짝수의 합은?`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `두 짝수를 $x$, $x+2$라 하면 $x(x+2)=${prod}$, $(x-${a})(x+${b})=0$\\n$x=${a}$이므로 두 짝수는 $${a}$, $${b}$이고 합은 $${sum}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1154":"return (function() {\n  const _l_res = (function() {\n  const bp = randInt(3, 6);\n  const ap = bp + randInt(2, 5);\n  const len = ap + bp;\n  const area = ap * ap + bp * bp;\n  const fig = (() => {\n    const W = 250, H = 180;\n    const s = 155 / len;\n    const xA = 45, xP = xA + ap * s, xB = xA + len * s, y0 = 150;\n    let body = `<rect x=\"${xA}\" y=\"${y0 - ap * s}\" width=\"${ap * s}\" height=\"${ap * s}\" fill=\"#e0f2fe\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += `<rect x=\"${xP}\" y=\"${y0 - bp * s}\" width=\"${bp * s}\" height=\"${bp * s}\" fill=\"#fef3c7\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += PT.line(xA, y0, xB, y0, { sw: 2 });\n    body += PT.text(xA, y0 + 14, 'A'); body += PT.text(xP, y0 + 14, 'P'); body += PT.text(xB, y0 + 14, 'B');\n    body += PT.text((xA + xB) / 2, y0 + 26, `${len} cm`, { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 길이가 $${len}\\\\,\\\\mathrm{cm}$인 $\\\\overline{AB}$ 위에 $\\\\overline{AP}>\\\\overline{BP}$가 되도록 점 $P$를 잡아 $\\\\overline{AP}$, $\\\\overline{BP}$를 한 변으로 하는 정사각형을 만들었다. 두 정사각형의 넓이의 합이 $${area}\\\\,\\\\mathrm{cm}^{2}$일 때, $\\\\overline{AP}$의 길이는 몇 $\\\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(ap),\n    solution: `$\\\\overline{AP}=x\\\\,\\\\mathrm{cm}$라 하면 $x^{2}+(${len}-x)^{2}=${area}$, $(x-${ap})(x-${bp})=0$\\n$\\\\overline{AP}>\\\\overline{BP}$이므로 $x=${ap}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1155":"return (function() {\n  const _l_res = (function() {\n  const t = randInt(6, 14);\n  const v = 5 * t;\n  const mc = makeChoices(`$${t}$초 후`, [`$${t - 2}$초 후`, `$${t - 1}$초 후`, `$${t + 1}$초 후`, `$${t + 2}$초 후`]);\n  return {\n    stem: `초속 $${v}\\\\,\\\\mathrm{m}$로 지면에서 수직으로 쏘아 올린 물 로켓의 $t$초 후의 높이는 $(${v}t-5t^{2})\\\\,\\\\mathrm{m}$라고 한다. 물 로켓이 지면에 떨어지는 것은 쏘아 올린 지 몇 초 후인가?`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$${v}t-5t^{2}=0$에서 $-5t(t-${t})=0$\\n$t>0$이므로 $${t}$초 후이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1156":"return (function() {\n  const _l_res = (function() {\n  const c1 = randInt(2, 5), c2 = randInt(2, 5);\n  const poolT = [`x-${c1}=${c2}x^{2}`, `x(x+1)=${c2}`, `${c1}x^{2}-${c2}x=x^{2}`];\n  const poolF = [`x^{2}+${c1}=x(x+${c2})`, `${c1}x^{2}+1=${c1}x(x^{2}-x)`, `(x+${c1})^{2}=x^{2}+${c2}`];\n  const k = pick([1, 2, 3]);\n  const all = shuffle(shuffle(poolT).slice(0, k).map(s => ({ s, ok: true })).concat(shuffle(poolF).slice(0, 4 - k).map(s => ({ s, ok: false }))));\n  const marks = ['ㄱ.', 'ㄴ.', 'ㄷ.', 'ㄹ.'];\n  const listStr = all.map((o, i) => `${marks[i]} $${o.s}$`).join(' ');\n  return {\n    stem: `다음 중 $x$에 대한 이차방정식인 것의 개수를 구하시오.\\n${listStr}`,\n    choices: [],\n    answer: String(k),\n    solution: `모두 좌변으로 이항해 정리했을 때 $(x$에 대한 이차식$)=0$ 꼴인 것은 ${k}개이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1157":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(4, 10);\n  const sumSq = n * n + (n + 1) ** 2;\n  const sum = 2 * n + 1;\n  const mc = makeChoices(`$${sum}$`, [`$${sum - 4}$`, `$${sum - 2}$`, `$${sum + 2}$`, `$${sum + 4}$`]);\n  return {\n    stem: `연속하는 두 자연수의 제곱의 합이 $${sumSq}$일 때, 두 자연수의 합을 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$x^{2}+(x+1)^{2}=${sumSq}$에서 $(x-${n})(x+${n + 1})=0$\\n두 수는 $${n}$, $${n + 1}$이므로 합은 $${sum}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1159":"return (function() {\n  const _l_res = (function() {\n  const t = randInt(3, 6);\n  const h0 = pick([25, 30, 40, 45]);\n  const v = 5 * t - h0 / t;\n                         \n  const tLand = randInt(4, 8);\n  const tNeg = randInt(1, 2);\n  const h0b = 5 * tLand * tNeg;\n  const k = 5 * (tLand - tNeg);\n  const mc = makeChoices(`$${k}$`, [`$${k - 10}$`, `$${k - 5}$`, `$${k + 5}$`, `$${k + 10}$`]);\n  return {\n    stem: `지면으로부터 $${h0b}\\\\,\\\\mathrm{m}$ 높이의 건물 옥상에서 위로 쏘아 올린 폭죽의 $x$초 후의 높이가 $(${h0b}+kx-5x^{2})\\\\,\\\\mathrm{m}$이다. 쏘아 올린 지 $${tLand}$초 후에 지면에 떨어질 때, 상수 $k$의 값을 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$x=${tLand}$일 때 높이가 $0$이므로 $${h0b}+${tLand}k-5\\\\times ${tLand}^{2}=0$\\n$${tLand}k=${5 * tLand * tLand - h0b}$이므로 $k=${k}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1160":"return (function() {\n  const _l_res = (function() {\n  const y = randInt(8, 15);\n  const diff = randInt(2, 5);\n  const o = y + diff, prod = y * o;\n  const names = pick([['병찬이', '병훈이'], ['민준이', '민서'], ['지훈이', '지우']]);\n  const mc = makeChoices(`$${o}$살`, [`$${o - 2}$살`, `$${o - 1}$살`, `$${o + 1}$살`, `$${o + 2}$살`]);\n  return {\n    stem: `${names[0]}는 동생 ${names[1]}보다 $${diff}$살이 많다. 두 사람의 나이의 곱이 $${prod}$일 때, ${names[0]}의 나이를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `${names[0]}의 나이를 $x$살이라 하면 $x(x-${diff})=${prod}$, $(x-${o})(x+${y})=0$\\n$x>0$이므로 $${o}$살이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1161":"return (function() {\n  const _l_res = (function() {\n  const opt = pick([\n    { ans: '$12$', dist: ['$6$', '$9$', '$15$', '$18$'], desc: '연속하는 세 정수' },\n    { ans: '$24$', dist: ['$12$', '$18$', '$30$', '$36$'], desc: '연속하는 세 짝수' }\n  ]);\n  const mc = makeChoices(opt.ans, opt.dist);\n  return {\n    stem: `${opt.desc} 중에서 작은 두 수의 제곱의 합이 가장 큰 수의 제곱과 같다. 다음 중 세 수의 합이 될 수 있는 것을 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `가운데 수를 $x$라 하여 피타고라스 관계식을 세워 풀면 세 수의 합은 ${opt.ans}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1162":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(2, 6);\n  const w = randInt(6, 10), h = randInt(4, 8);\n  const area = (w + x) * (h + x);\n  return {\n    stem: `가로의 길이와 세로의 길이가 각각 $${w}\\\\,\\\\mathrm{m}$, $${h}\\\\,\\\\mathrm{m}$인 직사각형 모양의 꽃밭이 있다. 가로의 길이와 세로의 길이를 똑같은 길이만큼 더 늘였더니 꽃밭의 넓이가 $${area}\\\\,\\\\mathrm{m}^{2}$가 되었다. 늘인 길이는 몇 $\\\\mathrm{m}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(x),\n    solution: `늘인 길이를 $x\\\\,\\\\mathrm{m}$라 하면 $(${w}+x)(${h}+x)=${area}$\\n$x^{2}+${w + h}x-${area - w * h}=0$, $(x-${x})(x+${w + h + x})=0$이므로 $x=${x}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1163":"return (function() {\n  const _l_res = (function() {\n  const t = randInt(4, 10);\n  const v = 5 * t;\n  const mc = makeChoices(`$${t}$초 후`, [`$${t - 2}$초 후`, `$${t - 1}$초 후`, `$${t + 1}$초 후`, `$${t + 2}$초 후`]);\n  return {\n    stem: `어느 불꽃 축제에서 초속 $${v}\\\\,\\\\mathrm{m}$로 지면과 수직이 되게 쏘아 올린 폭죽의 $x$초 후 지면으로부터의 높이는 $(${v}x-5x^{2})\\\\,\\\\mathrm{m}$이다. 이 폭죽이 지면에 떨어지는 것은 몇 초 후인지 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$${v}x-5x^{2}=0$에서 $-5x(x-${t})=0$\\n$x>0$이므로 $${t}$초 후이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1164":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(10, 22);\n  const diff = randInt(2, 6);\n  const total = n * (n + diff);\n  const item = pick(['초콜릿', '사탕', '쿠키', '귤']);\n  return {\n    stem: `${item} $${total}$개를 모든 학생에게 남김없이 똑같이 나누어 주려고 한다. 한 학생에게 돌아가는 ${item} 수는 학생 수보다 $${diff}$개가 많다고 할 때, 학생 수를 구하시오.`,\n    choices: [],\n    answer: String(n),\n    solution: `학생 수를 $x$명이라 하면 $x(x+${diff})=${total}$, $(x-${n})(x+${n + diff})=0$\\n$x>0$이므로 $x=${n}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1165":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(9, 16);\n  const a = randInt(2, 4), b = randInt(2, 5);\n  const wrong = x * (x + b);\n  const right = x * (x - a);\n  const mc = makeChoices(`$${right}$`, [`$${right - 10}$`, `$${right - 4}$`, `$${right + 4}$`, `$${right + 10}$`]);\n  return {\n    stem: `어떤 자연수와 그 수보다 $${a}$만큼 더 작은 수의 곱을 구하려다 잘못하여 $${b}$만큼 더 큰 수와의 곱을 구하였더니 $${wrong}$이 되었다. 처음에 구하려고 했던 수를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `어떤 자연수를 $x$라 하면 $x(x+${b})=${wrong}$, $(x-${x})(x+${x + b})=0$\\n$x=${x}$이므로 처음에 구하려던 수는 $${x}\\\\times(${x}-${a})=${right}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1166":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(2, 5);\n  const w = randInt(24, 38), h = randInt(16, 28);\n  const area = (w - x) * (h - x);\n  const fig = (() => {\n    const W = 250, H = 165;\n    let body = `<rect x=\"35\" y=\"25\" width=\"180\" height=\"110\" fill=\"#dcfce7\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    body += `<rect x=\"35\" y=\"72\" width=\"180\" height=\"16\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"1\"/>`;\n    body += `<rect x=\"117\" y=\"25\" width=\"16\" height=\"110\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"1\"/>`;\n    body += PT.text(125, 150, `${w} m`, { fs: 11 });\n    body += PT.text(18, 80, `${h} m`, { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 가로의 길이가 $${w}\\\\,\\\\mathrm{m}$, 세로의 길이가 $${h}\\\\,\\\\mathrm{m}$인 직사각형 모양의 땅에 폭이 $x\\\\,\\\\mathrm{m}$로 일정한 도로를 만들었다. 도로를 뺀 나머지 땅의 넓이가 $${area}\\\\,\\\\mathrm{m}^{2}$일 때, $x$의 값을 구하시오.`,\n    choices: [],\n    answer: String(x),\n    solution: `$(${w}-x)(${h}-x)=${area}$에서 $(x-${x})(x-${w + h - x})=0$\\n$0<x<${h}$이므로 $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1167":"return (function() {\n  const _l_res = (function() {\n  const r = randInt(6, 12);\n  const c = r + randInt(3, 7);\n  const sum = r + c, total = r * c;\n  const mc = makeChoices(`$${c}$줄`, [`$${r}$줄`, `$${c - 1}$줄`, `$${c + 1}$줄`, `$${c + 2}$줄`]);\n  return {\n    stem: `강연회를 준비하기 위해 강당에 직사각형 형태로 좌석을 배치하려고 한다. 세로줄의 수가 가로줄의 수보다 많고, 세로줄의 수와 가로줄의 수의 합이 $${sum}$이 되도록 $${total}$명의 좌석을 배치할 때, 세로줄의 수를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `세로줄의 수를 $x$라 하면 $x(${sum}-x)=${total}$, $(x-${c})(x-${r})=0$\\n세로줄이 더 많으므로 $${c}$줄이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1168":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(5, 14);\n  const sumSq = (n - 1) ** 2 + n ** 2 + (n + 1) ** 2;\n  const sum = 3 * n;\n  const mc = makeChoices(`$${sum}$`, [`$${sum - 6}$`, `$${sum - 3}$`, `$${sum + 3}$`, `$${sum + 6}$`]);\n  return {\n    stem: `연속하는 세 자연수의 제곱의 합이 $${sumSq}$이다. 이 세 자연수의 합을 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `가운데 수를 $x$라 하면 $(x-1)^{2}+x^{2}+(x+1)^{2}=${sumSq}$\\n$3x^{2}+2=${sumSq}$, $x^{2}=${n * n}$이므로 $x=${n}$이고 세 수의 합은 $${sum}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1169":"return (function() {\n  const _l_res = (function() {\n  const y = randInt(5, 11);\n  const diff = randInt(2, 4);\n  const o = y + diff;\n  const c = 2 * y * y - o * o;\n  const n1 = pick(['정아', '지연이', '수빈이']);\n  return {\n    stem: `${n1}와 언니의 나이의 차는 $${diff}$살이고, 언니의 나이의 제곱은 ${n1}의 나이의 제곱의 $2$배보다 $${Math.abs(c)}$만큼 ${c >= 0 ? '적다' : '많다'}. ${n1}의 나이는 몇 살인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(y),\n    solution: `${n1}의 나이를 $x$살이라 하면 $(x+${diff})^{2}=2x^{2}${c >= 0 ? '-' + c : '+' + (-c)}$\\n정리하면 $x^{2}-${2 * diff}x-${diff * diff + c}=0$에서 양의 근 $x=${y}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1170":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(2, 4);\n  const b = randInt(6, 12);\n  const side = b + 2 * c;\n  const vol = c * b * b;\n  const fig = (() => {\n    const W = 200, H = 175;\n    let body = `<rect x=\"35\" y=\"20\" width=\"130\" height=\"130\" fill=\"#fef3c7\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    for (const [cx, cy] of [[35,20],[143,20],[35,128],[143,128]]) {\n      body += `<rect x=\"${cx}\" y=\"${cy}\" width=\"22\" height=\"22\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/>`;\n    }\n    body += PT.text(46, 10, `${c} cm`, { fs: 10, col: '#dc2626' });\n    return PT.svg(W, H, body);\n  })();\n  const mc = makeChoices(`$${side}\\\\,\\\\mathrm{cm}$`, [`$${side - 2}\\\\,\\\\mathrm{cm}$`, `$${side - 1}\\\\,\\\\mathrm{cm}$`, `$${side + 1}\\\\,\\\\mathrm{cm}$`, `$${side + 2}\\\\,\\\\mathrm{cm}$`]);\n  return {\n    stem: `다음 그림과 같이 정사각형 모양 종이의 네 귀퉁이에서 한 변의 길이가 $${c}\\\\,\\\\mathrm{cm}$인 정사각형 모양을 잘라 내어 뚜껑이 없는 직육면체 모양의 상자를 만들었더니 부피가 $${vol}\\\\,\\\\mathrm{cm}^{3}$가 되었다. 처음 정사각형 모양 종이의 한 변의 길이를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `처음 한 변의 길이를 $x\\\\,\\\\mathrm{cm}$라 하면 $${c}(x-${2 * c})^{2}=${vol}$, $(x-${2 * c})^{2}=${b * b}$\\n$x>${2 * c}$이므로 $x=${side}\\\\,\\\\mathrm{cm}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1171":"return (function() {\n  const _l_res = (function() {\n  const r = randInt(2, 6);\n  const k = pick([4, 9]);\n  const mult = k === 4 ? 1 : 2;\n  const d = r * mult;\n  const fig = (() => {\n    const W = 200, H = 170;\n    let body = `<circle cx=\"100\" cy=\"85\" r=\"62\" fill=\"#dbeafe\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += `<circle cx=\"100\" cy=\"85\" r=\"32\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += PT.line(100, 85, 132, 85);\n    body += PT.line(132, 85, 162, 85, { col: '#dc2626' });\n    body += PT.text(147, 74, `${d} cm`, { fs: 10, col: '#dc2626' });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 어떤 원의 반지름의 길이를 $${d}\\\\,\\\\mathrm{cm}$만큼 늘였더니 전체 넓이가 처음 넓이의 $${k}$배가 되었다. 처음 원의 반지름의 길이는 몇 $\\\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(r),\n    solution: `$\\\\pi(x+${d})^{2}=${k}\\\\pi x^{2}$에서 $x+${d}=${k === 4 ? 2 : 3}x$($x>0$)이므로 $x=${r}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1172":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 8);\n  const a = 2 * k, b = 2 * k + 2;\n  const sumSq = a * a + b * b, prod = a * b;\n  const mc = makeChoices(`$${prod}$`, [`$${prod - 16}$`, `$${prod - 8}$`, `$${prod + 8}$`, `$${prod + 16}$`]);\n  return {\n    stem: `연속하는 두 양의 짝수의 제곱의 합이 $${sumSq}$이다. 이때 두 짝수의 곱을 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$x^{2}+(x+2)^{2}=${sumSq}$에서 $(x-${a})(x+${b})=0$\\n두 수는 $${a}$, $${b}$이므로 곱은 $${prod}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1173":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(4, 10);\n  const diff = randInt(2, 6);\n  const b = a + diff;\n  const sumSq = a * a + b * b;\n  return {\n    stem: `두 자연수의 차는 $${diff}$이고 두 수의 제곱의 합은 $${sumSq}$이다. 두 자연수의 합을 구하시오.`,\n    choices: [],\n    answer: String(a + b),\n    solution: `작은 수를 $x$라 하면 $x^{2}+(x+${diff})^{2}=${sumSq}$, $(x-${a})(x+${b})=0$\\n두 수는 $${a}$, $${b}$이므로 합은 $${a + b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1174":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(3, 6);\n  const w = randInt(20, 36);\n  const b = w - 2 * x;\n  const area = x * b;\n  const fig = (() => {\n    const W = 260, H = 125;\n    let body = `<rect x=\"35\" y=\"30\" width=\"190\" height=\"55\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    body += `<rect x=\"85\" y=\"30\" width=\"90\" height=\"55\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.2\"/>`;\n    body += PT.text(130, 105, `${w} cm`, { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  const mc = makeChoices(`$${b}\\\\,\\\\mathrm{cm}$`, [`$${b - 4}\\\\,\\\\mathrm{cm}$`, `$${b - 2}\\\\,\\\\mathrm{cm}$`, `$${b + 2}\\\\,\\\\mathrm{cm}$`, `$${b + 4}\\\\,\\\\mathrm{cm}$`]);\n  return {\n    stem: `다음 그림과 같이 너비가 $${w}\\\\,\\\\mathrm{cm}$인 양철판의 양쪽을 같은 너비로 직각으로 접어서 단면의 넓이가 $${area}\\\\,\\\\mathrm{cm}^{2}$가 되도록 물받이를 만들려고 한다. 물받이의 밑면의 너비가 높이보다 길 때, 밑면의 너비를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `높이를 $x\\\\,\\\\mathrm{cm}$라 하면 $x(${w}-2x)=${area}$, $(x-${x})(2x-${b})=0$\\n밑면이 높이보다 길므로 $x=${x}$, 밑면은 $${b}\\\\,\\\\mathrm{cm}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1175":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(5, 12);\n  const a = randInt(2, 5), b = randInt(1, Math.min(4, x - 3));\n  const area = (x + a) * (x - b);\n  const fig = (() => {\n    const W = 210, H = 165;\n    let body = `<rect x=\"40\" y=\"30\" width=\"95\" height=\"95\" fill=\"#dcfce7\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += `<rect x=\"40\" y=\"30\" width=\"125\" height=\"72\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"4,2\"/>`;\n    body += PT.text(88, 138, 'x m', { fs: 11 });\n    body += PT.text(150, 118, `+${a} m`, { fs: 10, col: '#2563eb' });\n    body += PT.text(22, 110, `-${b} m`, { fs: 10, col: '#dc2626' });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 한 변의 길이가 $x\\\\,\\\\mathrm{m}$인 정사각형 모양의 꽃밭을 가로의 길이는 $${a}\\\\,\\\\mathrm{m}$ 늘이고, 세로의 길이는 $${b}\\\\,\\\\mathrm{m}$ 줄였더니 넓이가 $${area}\\\\,\\\\mathrm{m}^{2}$가 되었다. $x$의 값을 구하시오.`,\n    choices: [],\n    answer: String(x),\n    solution: `$(x+${a})(x-${b})=${area}$에서 $(x-${x})(x+${x + a - b})=0$\\n$x>${b}$이므로 $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1176":"return (function() {\n  const _l_res = (function() {\n  const s1 = randInt(3, 6), s2 = s1 + randInt(2, 5);\n  const len = s1 + s2, area = s1 * s1 + s2 * s2;\n  const fig = (() => {\n    const W = 240, H = 175;\n    const sc = 150 / len;\n    const xA = 45, xP = xA + s2 * sc, xB = xA + len * sc, y0 = 145;\n    let body = `<rect x=\"${xA}\" y=\"${y0 - s2 * sc}\" width=\"${s2 * sc}\" height=\"${s2 * sc}\" fill=\"#e0f2fe\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += `<rect x=\"${xP}\" y=\"${y0 - s1 * sc}\" width=\"${s1 * sc}\" height=\"${s1 * sc}\" fill=\"#fef3c7\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += PT.line(xA, y0, xB, y0, { sw: 2 });\n    body += PT.text((xA + xB) / 2, y0 + 18, `${len} cm`, { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 길이가 $${len}\\\\,\\\\mathrm{cm}$인 선분을 두 부분으로 나누어 각각을 한 변으로 하는 두 개의 정사각형을 만들었더니 두 정사각형의 넓이의 합이 $${area}\\\\,\\\\mathrm{cm}^{2}$가 되었다. 작은 정사각형의 한 변의 길이는 몇 $\\\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(s1),\n    solution: `작은 정사각형의 한 변을 $x\\\\,\\\\mathrm{cm}$라 하면 $x^{2}+(${len}-x)^{2}=${area}$, $(x-${s1})(x-${s2})=0$\\n작은 변이므로 $x=${s1}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1177":"return (function() {\n  const _l_res = (function() {\n  const c1 = randInt(2, 5), c2 = randInt(2, 6);\n  const poolT = [`x+${c1}=x^{2}+2x`, `${c1}x^{2}-x=x^{2}+${c2}`, `(x-1)(x+${c1})=0`];\n  const poolF = [`${c1}x^{2}-${c2}`, `x^{2}+${c1}=x(x+${c2})`, `x^{3}-x^{2}=x^{3}`];\n  const k = pick([1, 2, 3]);\n  const all = shuffle(shuffle(poolT).slice(0, k).map(s => ({ s, ok: true })).concat(shuffle(poolF).slice(0, 4 - k).map(s => ({ s, ok: false }))));\n  const marks = ['ㄱ.', 'ㄴ.', 'ㄷ.', 'ㄹ.'];\n  return {\n    stem: `다음 $<$보기$>$에서 $x$에 대한 이차방정식인 것의 개수를 구하시오.\\n$<$보기$>$ ${all.map((o, i) => `${marks[i]} $${o.s}$`).join(' ')}`,\n    choices: [],\n    answer: String(k),\n    solution: `등식이면서 좌변으로 정리했을 때 $x$에 대한 이차식$=0$ 꼴인 것은 ${k}개이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1178":"return (function() {\n  const _l_res = (function() {\n  const h = randInt(8, 16);\n  const diff = randInt(3, 7);\n  const w = h + diff, area = w * h;\n  const mc = makeChoices(`$${w}\\\\,\\\\mathrm{cm}$`, [`$${w - 2}\\\\,\\\\mathrm{cm}$`, `$${w - 1}\\\\,\\\\mathrm{cm}$`, `$${w + 1}\\\\,\\\\mathrm{cm}$`, `$${w + 2}\\\\,\\\\mathrm{cm}$`]);\n  return {\n    stem: `가로의 길이가 세로의 길이보다 $${diff}\\\\,\\\\mathrm{cm}$ 더 긴 직사각형이 있다. 이 직사각형의 넓이가 $${area}\\\\,\\\\mathrm{cm}^{2}$일 때, 가로의 길이를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `가로의 길이를 $x\\\\,\\\\mathrm{cm}$라 하면 $x(x-${diff})=${area}$, $(x-${w})(x+${h})=0$\\n$x>0$이므로 $${w}\\\\,\\\\mathrm{cm}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1179":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(5, 10);\n  const w = randInt(40, 60);\n  const b = w - 2 * x;\n  const area = x * b;\n  const fig = (() => {\n    const W = 260, H = 125;\n    let body = `<rect x=\"35\" y=\"30\" width=\"190\" height=\"55\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    body += `<rect x=\"85\" y=\"30\" width=\"90\" height=\"55\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.2\"/>`;\n    body += PT.text(130, 105, `${w} cm`, { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  const mc = makeChoices(`$${x}\\\\,\\\\mathrm{cm}$`, [`$${x - 2}\\\\,\\\\mathrm{cm}$`, `$${x - 1}\\\\,\\\\mathrm{cm}$`, `$${x + 1}\\\\,\\\\mathrm{cm}$`, `$${x + 2}\\\\,\\\\mathrm{cm}$`]);\n  return {\n    stem: `다음 그림과 같이 폭이 $${w}\\\\,\\\\mathrm{cm}$인 철판의 양쪽을 같은 길이만큼 직각으로 접어 올려 물받이를 만드는데, 직사각형 모양의 색칠한 부분의 넓이가 $${area}\\\\,\\\\mathrm{cm}^{2}$가 되도록 하려고 한다. 물받이의 밑면이 높이보다 길 때, 높이를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `높이를 $x\\\\,\\\\mathrm{cm}$라 하면 $x(${w}-2x)=${area}$, $(x-${x})(2x-${b})=0$\\n밑면이 더 길므로 $x=${x}\\\\,\\\\mathrm{cm}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1180":"return (function() {\n  const _l_res = (function() {\n  const c1 = randInt(2, 6), c2 = randInt(3, 15);\n  const poolT = [`${c1}x^{2}-${c2}=0`, `x(x-${c1})=3`, `${c1}x^{2}+x=x^{2}-1`];\n  const poolF = [`x^{2}-${c1}x=x(x-1)`, `x^{2}-4=(x+2)^{2}`, `(x+${c1})(x-2)=x^{2}`];\n  const k = pick([1, 2, 3]);\n  const all = shuffle(shuffle(poolT).slice(0, k).map(s => ({ s, ok: true })).concat(shuffle(poolF).slice(0, 4 - k).map(s => ({ s, ok: false }))));\n  const marks = ['ㄱ.', 'ㄴ.', 'ㄷ.', 'ㄹ.'];\n  return {\n    stem: `다음 중에서 이차방정식인 것의 개수를 구하시오.\\n${all.map((o, i) => `${marks[i]} $${o.s}$`).join(' ')}`,\n    choices: [],\n    answer: String(k),\n    solution: `모두 좌변으로 이항하여 정리했을 때 이차식이 남는 것은 ${k}개이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1181":"return (function() {\n  const _l_res = (function() {\n  const poolT = [`3x^{2}-5x-1=0`, `x^{2}-4x-3=0`, `2x^{2}+3x-2=0`];\n  const poolF = [`x^{2}=6(x-2)`, `9x^{2}-6x+1=0`, `x^{2}+2x+5=0`];\n  const k = pick([1, 2, 3]);\n  const all = shuffle(shuffle(poolT).slice(0, k).map(s => ({ s, ok: true })).concat(shuffle(poolF).slice(0, 4 - k).map(s => ({ s, ok: false }))));\n  const marks = ['ㄱ.', 'ㄴ.', 'ㄷ.', 'ㄹ.'];\n  return {\n    stem: `다음 이차방정식 중에서 서로 다른 두 근을 갖는 것의 개수를 구하시오.\\n${all.map((o, i) => `${marks[i]} $${o.s}$`).join(' ')}`,\n    choices: [],\n    answer: String(k),\n    solution: `판별식 $b^{2}-4ac>0$인 이차방정식의 개수는 ${k}개이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1182":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(3, 7);\n  const s0 = randInt(5, 9);\n  const sFut = s0 + x;\n  const fFut = Math.floor((sFut * sFut) / 3);\n                                     \n  const sF = pick([9, 12, 15]);\n  const sNow = randInt(4, sF - 2);\n  const xAns = sF - sNow;\n  const fNow = (sF * sF) / 3 - xAns;\n  const mc = makeChoices(`$${xAns}$년 후`, [`$${xAns - 2}$년 후`, `$${xAns - 1}$년 후`, `$${xAns + 1}$년 후`, `$${xAns + 2}$년 후`]);\n  return {\n    stem: `현재 아버지의 나이는 $${fNow}$살, 아들의 나이는 $${sNow}$살이다. 아버지의 나이의 $3$배와 아들의 나이의 제곱이 같아지는 것은 몇 년 후인지 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$x$년 후라 하면 $3(${fNow}+x)=(${sNow}+x)^{2}$\\n$x^{2}+${2 * sNow - 3}x+${sNow * sNow - 3 * fNow}=0$, $x>0$이므로 $x=${xAns}$년 후이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1183":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(5, 10);\n  const w = 4 * x, area = 2 * x * x;\n  const fig = (() => {\n    const W = 250, H = 125;\n    let body = `<rect x=\"35\" y=\"30\" width=\"180\" height=\"55\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    body += `<rect x=\"85\" y=\"30\" width=\"80\" height=\"55\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.2\"/>`;\n    body += PT.text(60, 18, 'x cm', { fs: 10, col: '#dc2626' });\n    body += PT.text(125, 102, `${w} cm`, { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 폭이 $${w}\\\\,\\\\mathrm{cm}$인 철판의 양쪽을 같은 길이만큼 직각으로 접어 올려 물받이를 만들려고 한다. 접은 부분의 한쪽 길이를 $x\\\\,\\\\mathrm{cm}$라 할 때, 단면의 넓이가 $${area}\\\\,\\\\mathrm{cm}^{2}$가 되도록 하는 $x$의 값을 구하시오.`,\n    choices: [],\n    answer: String(x),\n    solution: `$x(${w}-2x)=${area}$에서 $(x-${x})^{2}=0$이므로 $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1184":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(2, 5);\n  const w = randInt(22, 34), h = randInt(16, 26);\n  const area = (w - x) * (h - x);\n  const fig = (() => {\n    const W = 250, H = 165;\n    let body = `<rect x=\"35\" y=\"25\" width=\"180\" height=\"110\" fill=\"#bbf7d0\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    body += `<rect x=\"35\" y=\"72\" width=\"180\" height=\"16\" fill=\"#e5e7eb\" stroke=\"#64748b\" stroke-width=\"1\"/>`;\n    body += `<rect x=\"117\" y=\"25\" width=\"16\" height=\"110\" fill=\"#e5e7eb\" stroke=\"#64748b\" stroke-width=\"1\"/>`;\n    body += PT.text(125, 150, `${w} m`, { fs: 11 });\n    body += PT.text(18, 80, `${h} m`, { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  const mc = makeChoices(`$${x}$`, [`$${x - 1}$`, `$${x + 1}$`, `$${x + 2}$`, `$${x + 3}$`]);\n  return {\n    stem: `가로, 세로의 길이가 각각 $${w}\\\\,\\\\mathrm{m}$, $${h}\\\\,\\\\mathrm{m}$인 직사각형 모양의 잔디밭에 다음 그림과 같이 폭이 $x\\\\,\\\\mathrm{m}$로 일정한 길을 냈더니 잔디밭의 넓이가 $${area}\\\\,\\\\mathrm{m}^{2}$가 되었다. $x$의 값을 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$(${w}-x)(${h}-x)=${area}$에서 $(x-${x})(x-${w + h - x})=0$\\n$0<x<${h}$이므로 $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1185":"return (function() {\n  const _l_res = (function() {\n  const t = randInt(4, 8);\n  const v = (4.9 * t).toFixed(1);\n  const mc = makeChoices(`$${t}$초 후`, [`$${t - 2}$초 후`, `$${t - 1}$초 후`, `$${t + 1}$초 후`, `$${t + 2}$초 후`]);\n  return {\n    stem: `물 로켓을 지면에서 수직인 방향으로 초속 $${v}\\\\,\\\\mathrm{m}$로 쏘아 올렸을 때 $x$초 후의 높이는 $(-4.9x^{2}+${v}x)\\\\,\\\\mathrm{m}$라 한다. 발사한 지 몇 초 후에 지면에 떨어지는지 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$-4.9x^{2}+${v}x=0$에서 $-4.9x(x-${t})=0$\\n$x>0$이므로 $${t}$초 후이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1186":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5);\n  const poolT = [`(x-${a})(x+4)=0\\\\;[${a}]`, `x^{2}-${a * a}=0\\\\;[-${a}]`, `x^{2}-${a}x=0\\\\;[${a}]`];\n  const poolF = [`3x^{2}-9x=0\\\\;[-3]`, `x^{2}-4=0\\\\;[4]`, `(x+${a})^{2}=0\\\\;[${a}]`];\n  const k = pick([1, 2, 3]);\n  const all = shuffle(shuffle(poolT).slice(0, k).map(s => ({ s, ok: true })).concat(shuffle(poolF).slice(0, 4 - k).map(s => ({ s, ok: false }))));\n  const marks = ['ㄱ.', 'ㄴ.', 'ㄷ.', 'ㄹ.'];\n  return {\n    stem: `다음 중에서 [ ] 안의 수가 주어진 이차방정식의 해인 것의 개수를 구하시오.\\n${all.map((o, i) => `${marks[i]} $${o.s}$`).join(' ')}`,\n    choices: [],\n    answer: String(k),\n    solution: `각 수를 대입하여 등식이 성립하는 것은 ${k}개이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1187":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(2, 6);\n  const d = 1;\n  let k = 1;\n  for (let i = 1; i <= 100; i++) {\n    const val = c * i + d;\n    const sq = Math.round(Math.sqrt(val));\n    if (sq * sq === val) { k = i; break; }\n  }\n  return {\n    stem: `이차방정식 $(x-1)^{2}=${c}k+${d}$의 해가 모두 정수가 되도록 하는 가장 작은 자연수 $k$의 값을 구하시오.`,\n    choices: [],\n    answer: String(k),\n    solution: `$${c}k+${d}$가 제곱수가 되는 가장 작은 자연수 $k$를 찾으면 $k=${k}$일 때 $${c * k + d}=${Math.round(Math.sqrt(c * k + d))}^{2}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1188":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(3, 8);\n  const b = randInt(1, 9);\n  const num = 10 * a + b;\n  const sum = a + b, diff = num - a * b;\n  return {\n    stem: `다음을 모두 만족시키는 두 자리의 자연수를 구하시오.\\n(가) 십의 자리와 일의 자리의 숫자의 합은 $${sum}$이다.\\n(나) 두 자리 자연수는 각 자리의 숫자의 곱보다 $${diff}$만큼 크다.`,\n    choices: [],\n    answer: String(num),\n    solution: `십의 자리 숫자를 $x$라 하면 $10x+(${sum}-x)=x(${sum}-x)+${diff}$\\n$x^{2}-${sum - 9}x+${sum - diff}=0$, $x=${a}$이므로 구하는 수는 $${num}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1189":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(6, 12);\n  const diff = randInt(2, 5);\n  const total = n * (n - diff);\n  const item = pick(['사탕', '초콜릿', '지우개']);\n  const mc = makeChoices(`$${n}$명`, [`$${n - 2}$명`, `$${n - 1}$명`, `$${n + 1}$명`, `$${n + 2}$명`]);\n  return {\n    stem: `어느 수업 시간에 ${item} $${total}$개를 한 모둠의 학생들에게 남김없이 똑같이 나누어 주려고 한다. 한 사람이 받을 ${item} 수가 모둠의 학생 수보다 $${diff}$만큼 적다고 할 때, 모둠의 학생 수를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `학생 수를 $x$명이라 하면 $x(x-${diff})=${total}$, $(x-${n})(x+${n - diff})=0$\\n$x>0$이므로 $${n}$명이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1190":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(3, 6), b = a + randInt(2, 5);\n  const len = a + b, area = a * a + b * b;\n  const fig = (() => {\n    const W = 240, H = 175;\n    const sc = 150 / len;\n    const xB = 45, xC = xB + b * sc, xE = xB + len * sc, y0 = 145;\n    let body = `<rect x=\"${xB}\" y=\"${y0 - b * sc}\" width=\"${b * sc}\" height=\"${b * sc}\" fill=\"#e0f2fe\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += `<rect x=\"${xC}\" y=\"${y0 - a * sc}\" width=\"${a * sc}\" height=\"${a * sc}\" fill=\"#fef3c7\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += PT.line(xB, y0, xE, y0, { sw: 2 });\n    body += PT.text(xB, y0 + 14, 'B'); body += PT.text(xC, y0 + 14, 'C'); body += PT.text(xE, y0 + 14, 'E');\n    return PT.svg(W, H, body);\n  })();\n  const mc = makeChoices(`$${b}\\\\,\\\\mathrm{cm}$`, [`$${a}\\\\,\\\\mathrm{cm}$`, `$${b - 1}\\\\,\\\\mathrm{cm}$`, `$${b + 1}\\\\,\\\\mathrm{cm}$`, `$${b + 2}\\\\,\\\\mathrm{cm}$`]);\n  return {\n    stem: `다음 그림과 같이 길이가 $${len}\\\\,\\\\mathrm{cm}$인 $\\\\overline{BE}$ 위의 한 점 $C$를 잡아 $\\\\overline{BC}$와 $\\\\overline{CE}$를 한 변으로 하는 정사각형을 만들었다. 두 정사각형의 넓이의 합이 $${area}\\\\,\\\\mathrm{cm}^{2}$이고 $\\\\overline{BC}>\\\\overline{CE}$일 때, $\\\\overline{BC}$의 길이를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$\\\\overline{BC}=x\\\\,\\\\mathrm{cm}$라 하면 $x^{2}+(${len}-x)^{2}=${area}$, $(x-${b})(x-${a})=0$\\n$\\\\overline{BC}>\\\\overline{CE}$이므로 $${b}\\\\,\\\\mathrm{cm}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1191":"return (function() {\n  const _l_res = (function() {\n  const t = randInt(2, 6);\n  const b = randInt(8, 16);\n  const a = 2 * b + t;\n  const fig = (() => {\n    const W = 220, H = 140;\n    let body = `<rect x=\"40\" y=\"25\" width=\"140\" height=\"80\" fill=\"#e0e7ff\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    body += PT.text(110, 120, `${a} cm`, { fs: 11 });\n    body += PT.text(20, 65, `${b} cm`, { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  const mc = makeChoices(`$${t}$초 후`, [`$${t - 1}$초 후`, `$${t + 1}$초 후`, `$${t + 2}$초 후`, `$${t + 3}$초 후`]);\n  return {\n    stem: `다음 그림과 같이 가로, 세로의 길이가 각각 $${a}\\\\,\\\\mathrm{cm}$, $${b}\\\\,\\\\mathrm{cm}$인 직사각형에서 가로의 길이는 매초 $1\\\\,\\\\mathrm{cm}$씩 줄어들고, 세로의 길이는 매초 $2\\\\,\\\\mathrm{cm}$씩 늘어날 때, 처음 직사각형과 넓이가 같아지는 것은 몇 초 후인지 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$(${a}-t)(${b}+2t)=${a * b}$에서 $-2t^{2}+${2 * a - b}t=0$\\n$t>0$이므로 $${t}$초 후이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1192":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(2, 4);\n  const b = randInt(12, 22);\n  const side = b + 2 * c, vol = c * b * b;\n  const fig = (() => {\n    const W = 200, H = 175;\n    let body = `<rect x=\"35\" y=\"20\" width=\"130\" height=\"130\" fill=\"#fef3c7\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    for (const [cx, cy] of [[35,20],[143,20],[35,128],[143,128]]) {\n      body += `<rect x=\"${cx}\" y=\"${cy}\" width=\"22\" height=\"22\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/>`;\n    }\n    body += PT.text(46, 10, `${c} cm`, { fs: 10, col: '#dc2626' });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같은 정사각형 모양의 종이의 네 귀퉁이를 한 변의 길이가 $${c}\\\\,\\\\mathrm{cm}$인 정사각형 모양으로 잘라 내고 그 나머지로 부피가 $${vol}\\\\,\\\\mathrm{cm}^{3}$인 상자를 만들었다. 처음 정사각형 모양의 종이의 한 변의 길이는 몇 $\\\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(side),\n    solution: `$${c}(x-${2 * c})^{2}=${vol}$에서 $(x-${2 * c})^{2}=${b * b}$, $x=${side}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1193":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(8, 14);\n  const diag = n * (n - 3) / 2;\n  const names = { 8:'팔각형', 9:'구각형', 10:'십각형', 11:'십일각형', 12:'십이각형', 13:'십삼각형', 14:'십사각형', 15:'십오각형', 16:'십육각형' };\n  const mc = makeChoices(names[n], [names[n - 2] || '육각형', names[n - 1] || '칠각형', names[n + 1], names[n + 2]]);\n  return {\n    stem: `꼭짓점의 개수가 $n$개인 다각형의 대각선의 개수는 $\\\\dfrac{n(n-3)}{2}$개이다. 대각선의 개수가 $${diag}$개인 다각형을 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$\\\\dfrac{n(n-3)}{2}=${diag}$에서 $(n-${n})(n+${n - 3})=0$\\n$n=${n}$이므로 ${names[n]}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1194":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 6);\n  const c = pick([2, 3, 5, 6, 7]);\n  return {\n    stem: `이차방정식 $(x-${a})^{2}=${c}k$의 서로 다른 두 근이 정수가 되도록 하는 가장 작은 자연수 $k$의 값을 구하시오.`,\n    choices: [],\n    answer: String(c),\n    solution: `$${c}k$가 $0$이 아닌 제곱수가 되어야 하므로 가장 작은 자연수 $k$는 $${c}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1195":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5);\n  const p = randInt(1, 4);\n  const b = 2 * a * p;\n  const c = randInt(1, 5);\n  const maxK = a * p * p - c;\n  const mc = makeChoices(`$${maxK}$`, [`$${maxK - 2}$`, `$${maxK - 1}$`, `$${maxK + 1}$`, `$${maxK + 2}$`]);\n  return {\n    stem: `이차방정식 $${a}x^{2}-${b}x+k+${c}=0$이 해를 갖도록 하는 정수 $k$의 값 중에서 가장 큰 수를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `판별식 $\\\\dfrac{D}{4}=${a * a * p * p}-${a}(k+${c})\\\\ge 0$에서 $k\\\\le ${maxK}$이므로 가장 큰 정수는 $${maxK}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1196":"return (function() {\n  const _l_res = (function() {\n  const r = randInt(2, 5);\n  const k = pick([3, 8, 15]);\n  const mult = Math.round(Math.sqrt(k + 1)) - 1;\n  const x = r * mult;\n  const fig = (() => {\n    const W = 200, H = 170;\n    let body = `<circle cx=\"100\" cy=\"85\" r=\"62\" fill=\"#dbeafe\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += `<circle cx=\"100\" cy=\"85\" r=\"32\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += PT.line(100, 85, 132, 85);\n    body += PT.line(132, 85, 162, 85, { col: '#dc2626' });\n    body += PT.text(116, 74, `${r} cm`, { fs: 10 });\n    body += PT.text(147, 74, 'x cm', { fs: 10, col: '#dc2626' });\n    return PT.svg(W, H, body);\n  })();\n  const mc = makeChoices(`$${x}$`, [`$${x - 1}$`, `$${x + 1}$`, `$${x + 2}$`, `$${x + 3}$`]);\n  return {\n    stem: `다음 그림과 같이 반지름의 길이가 $${r}\\\\,\\\\mathrm{cm}$인 원에서 반지름의 길이를 $x\\\\,\\\\mathrm{cm}$만큼 늘였더니 색칠한 부분의 넓이가 처음 원의 넓이의 $${k}$배가 되었다. $x$의 값을 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$\\\\pi(${r}+x)^{2}-\\\\pi\\\\cdot ${r}^{2}=${k}\\\\pi\\\\cdot ${r}^{2}$에서 $(${r}+x)^{2}=${k + 1}\\\\cdot ${r}^{2}$\\n$x>0$이므로 $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1197":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(8, 16);\n  const total = n * (n + 1);\n  const fig = (() => {\n    const W = 250, H = 95;\n    let body = '';\n    const xs = [30, 95, 175];\n    for (let k = 1; k <= 3; k++) {\n      for (let r = 0; r < k; r++) for (let c = 0; c <= k; c++) {\n        body += `<circle cx=\"${xs[k - 1] + c * 11}\" cy=\"${25 + r * 11}\" r=\"4\" fill=\"#1e293b\"/>`;\n      }\n      body += PT.text(xs[k - 1] + k * 5, 76, `[${k}단계]`, { fs: 10 });\n    }\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림은 각 단계마다 바둑돌의 개수를 늘려 가며 가로가 세로보다 $1$개 더 많은 직사각형 모양으로 배열한 것이다. 바둑돌 $${total}$개로 이루어진 직사각형은 몇 단계인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(n),\n    solution: `$n$단계의 바둑돌 개수는 $n(n+1)=${total}$이므로 $(n-${n})(n+${n + 1})=0$\\n$n>0$이므로 $${n}$단계이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1198":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(5, 12);\n  const diff = 2 * n * (n + 1) - (n + 2) ** 2;\n  const mc = makeChoices(`$${n + 2}$`, [`$${n}$`, `$${n + 1}$`, `$${n + 3}$`, `$${n + 4}$`]);\n  return {\n    stem: `연속하는 세 자연수에서 가장 큰 수의 제곱은 다른 두 수의 곱의 $2$배보다 $${diff}$만큼 작다고 한다. 세 수 중 가장 큰 수를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `가장 큰 수를 $x$라 하면 $x^{2}=2(x-1)(x-2)-${diff}$\\n$(x-${n + 2})(x+${n - 4})=0$이므로 $x=${n + 2}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1199":"return (function() {\n  const _l_res = (function() {\n  const y = randInt(8, 15);\n  const diff = randInt(2, 5);\n  const o = y + diff, k = randInt(6, 10);\n  const c = y * y - k * o;\n  const name = pick(['수지', '지민이', '서현이']);\n  return {\n    stem: `${name}의 언니의 나이는 ${name}의 나이보다 $${diff}$살이 많고, ${name}의 나이의 제곱은 언니의 나이의 $${k}$배보다 $${Math.abs(c)}$살이 ${c >= 0 ? '많다' : '적다'}. ${name}의 나이는 몇 살인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(y),\n    solution: `${name}의 나이를 $x$살이라 하면 $x^{2}=${k}(x+${diff})${c >= 0 ? '+' + c : c}$\\n양의 근을 구하면 $x=${y}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1200":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(40, 70);\n  const a = randInt(15, 30), b = randInt(10, 20);\n  const area = (x + a) * (x - b);\n  const fig = (() => {\n    const W = 210, H = 160;\n    let body = `<rect x=\"40\" y=\"25\" width=\"95\" height=\"95\" fill=\"#e0f2fe\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += `<rect x=\"40\" y=\"25\" width=\"125\" height=\"72\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"4,2\"/>`;\n    body += PT.text(150, 110, `+${a}`, { fs: 10, col: '#2563eb' });\n    body += PT.text(22, 108, `-${b}`, { fs: 10, col: '#dc2626' });\n    return PT.svg(W, H, body);\n  })();\n  const mc = makeChoices(`$${x}\\\\,\\\\mathrm{cm}$`, [`$${x - 10}\\\\,\\\\mathrm{cm}$`, `$${x - 5}\\\\,\\\\mathrm{cm}$`, `$${x + 5}\\\\,\\\\mathrm{cm}$`, `$${x + 10}\\\\,\\\\mathrm{cm}$`]);\n  return {\n    stem: `다음 그림과 같이 정사각형 모양의 게시판을 가로의 길이는 $${a}\\\\,\\\\mathrm{cm}$ 늘이고, 세로의 길이는 $${b}\\\\,\\\\mathrm{cm}$ 줄였더니 넓이가 $${area}\\\\,\\\\mathrm{cm}^{2}$인 직사각형이 되었다. 처음 정사각형 모양 게시판의 한 변의 길이를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `한 변의 길이를 $x\\\\,\\\\mathrm{cm}$라 하면 $(x+${a})(x-${b})=${area}$\\n$x>${b}$이므로 $x=${x}\\\\,\\\\mathrm{cm}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1201":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(2, 5);\n  const bw = randInt(14, 24), bh = randInt(10, 16);\n  const w = bw + 2 * x, h = bh + 2 * x, vol = x * bw * bh;\n  const fig = (() => {\n    const W = 240, H = 160;\n    let body = `<rect x=\"35\" y=\"25\" width=\"170\" height=\"105\" fill=\"#fef9c3\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    for (const [cx, cy] of [[35,25],[183,25],[35,108],[183,108]]) {\n      body += `<rect x=\"${cx}\" y=\"${cy}\" width=\"22\" height=\"22\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/>`;\n    }\n    body += PT.text(120, 145, `${w} cm`, { fs: 11 });\n    body += PT.text(16, 77, `${h} cm`, { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 가로의 길이, 세로의 길이가 각각 $${w}\\\\,\\\\mathrm{cm}$, $${h}\\\\,\\\\mathrm{cm}$인 직사각형 모양의 종이의 네 귀퉁이에서 크기가 같은 정사각형 모양을 오려 내어 부피가 $${vol}\\\\,\\\\mathrm{cm}^{3}$인 뚜껑 없는 상자를 만들었다. 오려 낸 정사각형의 한 변의 길이는 몇 $\\\\mathrm{cm}$인지 구하시오. (단, 단위 제외, 정수인 해)`,\n    choices: [],\n    answer: String(x),\n    solution: `$x(${w}-2x)(${h}-2x)=${vol}$을 만족하는 자연수 해를 구하면 $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1202":"return (function() {\n  const _l_res = (function() {\n  const t1 = randInt(2, 4), t2 = t1 + randInt(2, 4);\n  const h0 = randInt(10, 25);\n  const v = 5 * (t1 + t2), h = h0 + 5 * t1 * t2;\n  const mc = makeChoices(`$${t1}$초, $${t2}$초`, [`$${t1 - 1}$초, $${t2}$초`, `$${t1}$초, $${t2 + 1}$초`, `$${t1 + 1}$초, $${t2 + 1}$초`, `$${t1}$초, $${t2 + 2}$초`]);\n  return {\n    stem: `지면으로부터 $${h0}\\\\,\\\\mathrm{m}$ 높이의 건물 꼭대기에서 똑바로 위로 쏘아 올린 물 로켓이 $t$초 후에 지면으로부터 $(-5t^{2}+${v}t+${h0})\\\\,\\\\mathrm{m}$의 높이에 있다고 한다. 높이가 $${h}\\\\,\\\\mathrm{m}$가 되는 시각을 모두 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$-5t^{2}+${v}t+${h0}=${h}$에서 $(t-${t1})(t-${t2})=0$\\n따라서 $${t1}$초, $${t2}$초이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1203":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 4);\n  const b = 2 * m, m2 = m * m;\n  const mc = makeChoices('ㄴ, ㄷ', ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄱ, ㄴ, ㄷ']);\n  return {\n    stem: `이차방정식 $x^{2}-${b}x+k=0$에 대한 설명으로 옳은 것을 $<$보기$>$에서 모두 고른 것은?\\n$<$보기$>$ ㄱ. $k=${m2}$이면 서로 다른 두 근을 갖는다. ㄴ. $k=${m2 - 1}$일 때, 두 근은 모두 정수이다. ㄷ. $k<${m2}$이면 서로 다른 두 근을 갖는다.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `ㄱ. $k=${m2}$이면 중근을 갖는다(거짓).\\nㄴ. $x^{2}-${b}x+${m2 - 1}=(x-${m - 1})(x-${m + 1})=0$이므로 두 근이 정수이다(참).\\nㄷ. 판별식 $D/4=${m2}-k>0$이므로 참이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1204":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(5, 12), diff = randInt(3, 6);\n  const b = a + diff, prod = a * b, sum = a + b;\n  const mc = makeChoices(`$${sum}$`, [`$${sum - 4}$`, `$${sum - 2}$`, `$${sum + 2}$`, `$${sum + 4}$`]);\n  return {\n    stem: `차가 $${diff}$인 두 자연수의 곱이 $${prod}$일 때, 두 자연수의 합은?`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$x(x+${diff})=${prod}$에서 $(x-${a})(x+${b})=0$\\n두 수는 $${a}$, $${b}$이므로 합은 $${sum}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1205":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(8, 16), diff = randInt(2, 6);\n  const total = n * (n - diff);\n  const item = pick(['볼펜', '지우개', '사탕']);\n  const mc = makeChoices(`$${n}$명`, [`$${n - 2}$명`, `$${n - 1}$명`, `$${n + 1}$명`, `$${n + 2}$명`]);\n  return {\n    stem: `${item} $${total}$개를 학생들에게 똑같이 나누어 주었다. 한 학생이 받은 ${item}의 수는 학생 수보다 $${diff}$만큼 작다고 할 때, 학생 수는?`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$x(x-${diff})=${total}$에서 $(x-${n})(x+${n - diff})=0$\\n$x>0$이므로 $${n}$명이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1206":"return (function() {\n  const _l_res = (function() {\n  const s = randInt(8, 16), diff = randInt(2, 6);\n  const b = s + diff, area = s * s + b * b;\n  return {\n    stem: `크고 작은 두 개의 정사각형이 있다. 두 정사각형의 넓이의 합은 $${area}\\\\,\\\\mathrm{cm}^{2}$이고, 큰 정사각형의 한 변의 길이는 작은 정사각형의 한 변의 길이보다 $${diff}\\\\,\\\\mathrm{cm}$만큼 길다. 큰 정사각형의 한 변의 길이는 몇 $\\\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(b),\n    solution: `큰 정사각형의 한 변을 $x\\\\,\\\\mathrm{cm}$라 하면 $x^{2}+(x-${diff})^{2}=${area}$, $(x-${b})(x+${s})=0$\\n$x>0$이므로 $x=${b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1207":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(4, 8), w = randInt(30, 46);\n  const area = x * (w - 2 * x);\n  const fig = (() => {\n    const W = 250, H = 120;\n    let body = `<rect x=\"35\" y=\"25\" width=\"180\" height=\"55\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    body += `<rect x=\"85\" y=\"25\" width=\"80\" height=\"55\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.2\"/>`;\n    body += PT.text(125, 98, `${w} cm`, { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  const mc = makeChoices(`$${x}\\\\,\\\\mathrm{cm}$`, [`$${x - 2}\\\\,\\\\mathrm{cm}$`, `$${x - 1}\\\\,\\\\mathrm{cm}$`, `$${x + 1}\\\\,\\\\mathrm{cm}$`, `$${x + 2}\\\\,\\\\mathrm{cm}$`]);\n  return {\n    stem: `다음 그림과 같이 폭이 $${w}\\\\,\\\\mathrm{cm}$인 직사각형 모양의 철판의 양쪽을 같은 높이만큼 직각으로 접어 올려 물받이를 만들려고 한다. 색칠한 부분의 넓이가 $${area}\\\\,\\\\mathrm{cm}^{2}$이고 밑면이 높이보다 길 때, 높이를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$x(${w}-2x)=${area}$에서 $(x-${x})(2x-${w - 2 * x})=0$\\n밑면이 더 길므로 $x=${x}\\\\,\\\\mathrm{cm}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1208":"return (function() {\n  const _l_res = (function() {\n  const k = pick([1, 2, 4]);\n  let cnt = 0;\n  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a * a - 4 * k * b >= 0) cnt++;\n  const g = gcd(cnt, 36);\n  const ans = `$${frac(cnt, 36)}$`;\n  const mc = makeChoices(ans, [`$${frac(cnt + 1, 36)}$`, `$${frac(Math.max(1, cnt - 1), 36)}$`, `$${frac(cnt + 2, 36)}$`, `$${frac(Math.max(1, cnt - 2), 36)}$`]);\n  return {\n    stem: `서로 다른 두 개의 주사위를 동시에 던져서 첫 번째 주사위에서 나온 눈의 수를 $a$, 두 번째 주사위에서 나온 눈의 수를 $b$라고 할 때, 이차방정식 $x^{2}+ax+${k}b=0$이 해를 가질 확률을 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$D=a^{2}-${4 * k}b\\\\ge 0$을 만족하는 순서쌍 $(a, b)$는 모두 $${cnt}$개이므로 확률은 ${ans}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1209":"return (function() {\n  const _l_res = (function() {\n  const d = randInt(2, 5);\n  const fig = (() => {\n    const W = 200, H = 170;\n    let body = `<circle cx=\"100\" cy=\"85\" r=\"62\" fill=\"#dbeafe\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += `<circle cx=\"100\" cy=\"85\" r=\"38\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += PT.line(100, 85, 138, 85);\n    body += PT.line(138, 85, 162, 85, { col: '#dc2626' });\n    body += PT.text(150, 74, `${d} cm`, { fs: 10, col: '#dc2626' });\n    return PT.svg(W, H, body);\n  })();\n  const ans = `$${d}+${d}\\\\sqrt{2}\\\\,\\\\mathrm{cm}$`;\n  const mc = makeChoices(ans, [`$${d}\\\\sqrt{2}\\\\,\\\\mathrm{cm}$`, `$${d}+\\\\sqrt{2}\\\\,\\\\mathrm{cm}$`, `$${2 * d}+\\\\sqrt{2}\\\\,\\\\mathrm{cm}$`, `$${d}+${d}\\\\sqrt{3}\\\\,\\\\mathrm{cm}$`]);\n  return {\n    stem: `다음 그림과 같이 어떤 원에서 반지름의 길이를 $${d}\\\\,\\\\mathrm{cm}$만큼 늘인 원의 넓이는 처음 원의 넓이의 $2$배가 되었다. 처음 원의 반지름의 길이는?`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$\\\\pi(x+${d})^{2}=2\\\\pi x^{2}$에서 $x^{2}-${2 * d}x-${d * d}=0$\\n$x>0$이므로 $x=${d}+${d}\\\\sqrt{2}\\\\,\\\\mathrm{cm}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1210":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(2, 4);\n  const bw = randInt(8, 14), diff = randInt(3, 6);\n  const bh = bw - diff, vol = c * bw * bh;\n  const origW = bw + 2 * c;\n  const fig = (() => {\n    const W = 240, H = 160;\n    let body = `<rect x=\"35\" y=\"25\" width=\"170\" height=\"105\" fill=\"#fef9c3\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    for (const [cx, cy] of [[35,25],[183,25],[35,108],[183,108]]) {\n      body += `<rect x=\"${cx}\" y=\"${cy}\" width=\"22\" height=\"22\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/>`;\n    }\n    body += PT.text(46, 15, `${c} cm`, { fs: 10, col: '#dc2626' });\n    return PT.svg(W, H, body);\n  })();\n  const mc = makeChoices(`$${origW}\\\\,\\\\mathrm{cm}$`, [`$${origW - 2}\\\\,\\\\mathrm{cm}$`, `$${origW - 1}\\\\,\\\\mathrm{cm}$`, `$${origW + 1}\\\\,\\\\mathrm{cm}$`, `$${origW + 2}\\\\,\\\\mathrm{cm}$`]);\n  return {\n    stem: `다음 그림과 같이 가로의 길이가 세로의 길이보다 $${diff}\\\\,\\\\mathrm{cm}$ 더 긴 직사각형 모양의 종이가 있다. 이 종이의 네 귀퉁이에서 한 변의 길이가 $${c}\\\\,\\\\mathrm{cm}$인 정사각형을 잘라 내어 부피가 $${vol}\\\\,\\\\mathrm{cm}^{3}$인 상자를 만들었을 때, 처음 종이의 가로의 길이를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$${c}(x-${2 * c})(x-${diff + 2 * c})=${vol}$에서 $x=${origW}\\\\,\\\\mathrm{cm}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1211":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(4, 11);\n  const sumSq = n * n + (n + 1) ** 2, prod = n * (n + 1);\n  return {\n    stem: `연속하는 두 자연수의 제곱의 합이 $${sumSq}$일 때, 두 자연수의 곱을 구하시오.`,\n    choices: [],\n    answer: String(prod),\n    solution: `$x^{2}+(x+1)^{2}=${sumSq}$에서 $(x-${n})(x+${n + 1})=0$\\n두 수는 $${n}$, $${n + 1}$이므로 곱은 $${prod}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1212":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(8, 14);\n  const a = randInt(2, 5), b = randInt(1, 3);\n  const area = ((x - a) + x) * (x - b) / 2;\n  const fig = (() => {\n    const W = 220, H = 145;\n    let body = `<polygon points=\"55,30 145,30 185,115 40,115\" fill=\"#e0f2fe\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    body += PT.line(70, 30, 70, 115, { dash: '3,2' });\n    body += PT.text(100, 18, `x-${a} cm`, { fs: 10 });\n    body += PT.text(112, 130, `x cm`, { fs: 10 });\n    body += PT.text(92, 72, `x-${b} cm`, { fs: 10 });\n    return PT.svg(W, H, body);\n  })();\n  const mc = makeChoices(`$${x}$`, [`$${x - 2}$`, `$${x - 1}$`, `$${x + 1}$`, `$${x + 2}$`]);\n  return {\n    stem: `다음 그림과 같이 윗변이 $(x-${a})\\\\,\\\\mathrm{cm}$, 아랫변이 $x\\\\,\\\\mathrm{cm}$, 높이가 $(x-${b})\\\\,\\\\mathrm{cm}$인 사다리꼴의 넓이가 $${area}\\\\,\\\\mathrm{cm}^{2}$일 때, $x$의 값을 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$\\\\dfrac{1}{2}(2x-${a})(x-${b})=${area}$에서 양의 근을 구하면 $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1213":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(2, 5);\n  const w = randInt(24, 36), h = randInt(16, 26);\n  const area = (w - x) * (h - x);\n  const fig = (() => {\n    const W = 250, H = 165;\n    let body = `<rect x=\"35\" y=\"25\" width=\"180\" height=\"110\" fill=\"#bbf7d0\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    body += `<rect x=\"35\" y=\"72\" width=\"180\" height=\"16\" fill=\"#e5e7eb\" stroke=\"#64748b\" stroke-width=\"1\"/>`;\n    body += `<rect x=\"117\" y=\"25\" width=\"16\" height=\"110\" fill=\"#e5e7eb\" stroke=\"#64748b\" stroke-width=\"1\"/>`;\n    body += PT.text(125, 150, `${w} m`, { fs: 11 });\n    body += PT.text(18, 80, `${h} m`, { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 가로 $${w}\\\\,\\\\mathrm{m}$, 세로 $${h}\\\\,\\\\mathrm{m}$인 직사각형 모양의 공원에 폭이 일정한 길이 있다. 이 길을 제외한 공원의 넓이가 $${area}\\\\,\\\\mathrm{m}^{2}$일 때, 길의 폭은 몇 $\\\\mathrm{m}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(x),\n    solution: `$(${w}-x)(${h}-x)=${area}$에서 $(x-${x})(x-${w + h - x})=0$\\n$0<x<${h}$이므로 $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1214":"return (function() {\n  const _l_res = (function() {\n  const t1 = randInt(2, 3), t2 = t1 + randInt(2, 4);\n  const v = (4.9 * (t1 + t2)).toFixed(1), h = (4.9 * t1 * t2).toFixed(1);\n  return {\n    stem: `지면에서 초속 $${v}\\\\,\\\\mathrm{m}$로 쏘아 올린 물체의 $t$초 후의 높이가 $(${v}t-4.9t^{2})\\\\,\\\\mathrm{m}$라고 한다. 이 물체의 높이가 처음으로 $${h}\\\\,\\\\mathrm{m}$가 되는 것은 몇 초 후인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(t1),\n    solution: `$${v}t-4.9t^{2}=${h}$에서 $(t-${t1})(t-${t2})=0$\\n처음으로 되는 때이므로 $t=${t1}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1215":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(5, 10);\n  const w = 4 * x, area = 2 * x * x;\n  const fig = (() => {\n    const W = 250, H = 120;\n    let body = `<rect x=\"35\" y=\"25\" width=\"180\" height=\"55\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    body += `<rect x=\"85\" y=\"25\" width=\"80\" height=\"55\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.2\"/>`;\n    body += PT.text(125, 98, `${w} cm`, { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 폭이 $${w}\\\\,\\\\mathrm{cm}$인 철판의 양쪽을 $x\\\\,\\\\mathrm{cm}$만큼 직각으로 접어 올려 물받이를 만들려고 한다. 색칠한 부분의 넓이가 $${area}\\\\,\\\\mathrm{cm}^{2}$일 때, $x$의 값을 구하시오.`,\n    choices: [],\n    answer: String(x),\n    solution: `$x(${w}-2x)=${area}$에서 $(x-${x})^{2}=0$이므로 $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1216":"return (function() {\n  const _l_res = (function() {\n  const s = randInt(5, 11), diff = randInt(4, 9);\n  const b = s + diff, area = s * s + b * b;\n  const fig = (() => {\n    const W = 220, H = 150;\n    let body = `<rect x=\"30\" y=\"30\" width=\"90\" height=\"90\" fill=\"#e0f2fe\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += `<rect x=\"130\" y=\"60\" width=\"60\" height=\"60\" fill=\"#fef3c7\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 크고 작은 두 개의 정사각형이 있다. 두 정사각형의 넓이의 합은 $${area}\\\\,\\\\mathrm{cm}^{2}$이고, 큰 정사각형의 한 변의 길이는 작은 정사각형의 한 변의 길이보다 $${diff}\\\\,\\\\mathrm{cm}$만큼 길다. 작은 정사각형의 한 변의 길이는 몇 $\\\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(s),\n    solution: `$x^{2}+(x+${diff})^{2}=${area}$에서 $(x-${s})(x+${b})=0$\\n$x>0$이므로 $x=${s}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1217":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(12, 22);\n  const prod = n * (n + 1), diff = (n + 1) ** 2 - n * n;\n  const mc = makeChoices(`$${diff}$`, [`$${diff - 4}$`, `$${diff - 2}$`, `$${diff + 2}$`, `$${diff + 4}$`]);\n  return {\n    stem: `연속하는 두 자연수의 곱이 $${prod}$일 때, 이 두 자연수의 제곱의 차를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$x(x+1)=${prod}$에서 $x=${n}$이므로 두 수는 $${n}$, $${n + 1}$이고 제곱의 차는 $${n + 1}^{2}-${n}^{2}=${diff}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1218":"return (function() {\n  const _l_res = (function() {\n  const y = randInt(6, 12), diff = randInt(2, 4);\n  const o = y + diff, c = 2 * y * y - o * o;\n  const name = pick(['현지', '민지', '수아']);\n  return {\n    stem: `언니는 ${name}보다 $${diff}$살 많다고 한다. 언니의 나이를 제곱하면 ${name}의 나이의 제곱의 $2$배보다 $${Math.abs(c)}$만큼 ${c >= 0 ? '작다' : '크다'}고 할 때, 언니의 나이는 몇 살인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(o),\n    solution: `${name}의 나이를 $x$살이라 하면 $(x+${diff})^{2}=2x^{2}${c >= 0 ? '-' + c : '+' + (-c)}$\\n$x=${y}$이므로 언니의 나이는 $${o}$살이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1219":"return (function() {\n  const _l_res = (function() {\n  const h = randInt(5, 10), top = randInt(4, 8);\n  const area = (top + h) * h / 2;\n  return {\n    stem: `어떤 사다리꼴의 아랫변의 길이와 높이는 같고, 윗변의 길이는 $${top}\\\\,\\\\mathrm{cm}$이다. 이 사다리꼴의 넓이가 $${area}\\\\,\\\\mathrm{cm}^{2}$일 때, 높이는 몇 $\\\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(h),\n    solution: `높이를 $x\\\\,\\\\mathrm{cm}$라 하면 $\\\\dfrac{1}{2}(${top}+x)x=${area}$, $(x-${h})(x+${top + h})=0$\\n$x>0$이므로 $x=${h}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1220":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(2, 5), w = randInt(16, 26), h = randInt(12, 18);\n  const area = (w - x) * (h - x);\n  const fig = (() => {\n    const W = 250, H = 165;\n    let body = `<rect x=\"35\" y=\"25\" width=\"180\" height=\"110\" fill=\"#bbf7d0\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    body += `<rect x=\"35\" y=\"72\" width=\"180\" height=\"16\" fill=\"#e5e7eb\" stroke=\"#64748b\" stroke-width=\"1\"/>`;\n    body += `<rect x=\"117\" y=\"25\" width=\"16\" height=\"110\" fill=\"#e5e7eb\" stroke=\"#64748b\" stroke-width=\"1\"/>`;\n    body += PT.text(125, 150, `${w} m`, { fs: 11 });\n    body += PT.text(18, 80, `${h} m`, { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  const mc = makeChoices(`$${x}\\\\,\\\\mathrm{m}$`, [`$${x - 1}\\\\,\\\\mathrm{m}$`, `$${x + 1}\\\\,\\\\mathrm{m}$`, `$${x + 2}\\\\,\\\\mathrm{m}$`, `$${x + 3}\\\\,\\\\mathrm{m}$`]);\n  return {\n    stem: `다음 그림과 같이 가로의 길이가 $${w}\\\\,\\\\mathrm{m}$이고, 세로의 길이가 $${h}\\\\,\\\\mathrm{m}$인 직사각형 모양의 잔디밭에 폭이 일정한 산책로를 만들려고 한다. 잔디밭의 넓이가 $${area}\\\\,\\\\mathrm{m}^{2}$일 때, 산책로의 폭을 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$(${w}-x)(${h}-x)=${area}$에서 $(x-${x})(x-${w + h - x})=0$\\n$0<x<${h}$이므로 $${x}\\\\,\\\\mathrm{m}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1221":"return (function() {\n  const _l_res = (function() {\n  const t1 = randInt(2, 3), t2 = t1 + randInt(2, 4);\n  const h0 = randInt(1, 5), v = 5 * (t1 + t2), h = h0 + 5 * t1 * t2;\n  return {\n    stem: `야구 경기에서 어떤 타자가 친 야구공의 $x$초 후의 높이는 $(-5x^{2}+${v}x+${h0})\\\\,\\\\mathrm{m}$이다. 야구공의 높이가 두 번째로 $${h}\\\\,\\\\mathrm{m}$가 되는 때는 몇 초 후인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(t2),\n    solution: `$-5x^{2}+${v}x+${h0}=${h}$에서 $(x-${t1})(x-${t2})=0$\\n두 번째로 되는 때는 $x=${t2}$초 후이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1222":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(10, 18), diag = n * (n - 3) / 2;\n  return {\n    stem: `정$n$각형의 대각선의 개수는 $\\\\dfrac{n(n-3)}{2}$이다. 대각선의 개수가 $${diag}$인 정다각형이 정$n$각형일 때, $n$의 값을 구하시오.`,\n    choices: [],\n    answer: String(n),\n    solution: `$\\\\dfrac{n(n-3)}{2}=${diag}$에서 $(n-${n})(n+${n - 3})=0$이므로 $n=${n}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1223":"return (function() {\n  const _l_res = (function() {\n  const d = randInt(2, 5);\n  const ans = `$${2 * d}+${d}\\\\sqrt{2}\\\\,\\\\mathrm{cm}$`;\n  const mc = makeChoices(ans, [`$${d}+${d}\\\\sqrt{2}\\\\,\\\\mathrm{cm}$`, `$${2 * d}+\\\\sqrt{2}\\\\,\\\\mathrm{cm}$`, `$${d}\\\\sqrt{2}\\\\,\\\\mathrm{cm}$`, `$${2 * d}+${d}\\\\sqrt{3}\\\\,\\\\mathrm{cm}$`]);\n  return {\n    stem: `어떤 원의 반지름의 길이를 $${d}\\\\,\\\\mathrm{cm}$만큼 줄이면 그 원의 넓이는 처음 원의 넓이의 $\\\\dfrac{1}{2}$이 된다고 한다. 처음 원의 반지름의 길이를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$\\\\pi(r-${d})^{2}=\\\\dfrac{1}{2}\\\\pi r^{2}$에서 $r^{2}-${4 * d}r+${2 * d * d}=0$\\n$r>${d}$이므로 $r=${2 * d}+${d}\\\\sqrt{2}\\\\,\\\\mathrm{cm}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1224":"return (function() {\n  const a = 2 + Math.floor(Math.random() * 4);\n  const truePool = [\n    { eq: `x^{2}-${2*a}x+${a*a}=0`, A: 1, B: -2*a, C: a*a },\n    { eq: `x^{2}+${2*a}x+${a*a}=0`, A: 1, B: 2*a, C: a*a },\n    { eq: `4x^{2}-${4*a}x+${a*a}=0`, A: 4, B: -4*a, C: a*a }\n  ];\n  const falsePool = [\n    { eq: `x^{2}-${2*a}x-${a*a}=0`, A: 1, B: -2*a, C: -a*a },\n    { eq: `x^{2}+${2*a}x-${a*a}=0`, A: 1, B: 2*a, C: -a*a },\n    { eq: `x^{2}+${a*a}=0`, A: 1, B: 0, C: a*a },\n    { eq: `x^{2}-${a*a}=0`, A: 1, B: 0, C: -a*a }\n  ];\n  function shuffle(items) {\n    const result = items.slice();\n    for (let i = result.length - 1; i > 0; i--) {\n      const j = Math.floor(Math.random() * (i + 1));\n      [result[i], result[j]] = [result[j], result[i]];\n    }\n    return result;\n  }\n  const k = 1 + Math.floor(Math.random() * 3);\n  const selected = shuffle(\n    shuffle(truePool).slice(0, k).concat(shuffle(falsePool).slice(0, 5 - k))\n  );\n  const discriminants = selected.map(q => q.B*q.B - 4*q.A*q.C);\n  const count = discriminants.filter(d => d === 0).length;\n  return {\n    stem: `다음 다섯 개의 이차방정식 중에서 중근을 갖는 것의 개수를 구하시오.\\n${selected.map(q => `$${q.eq}$`).join(', ')}`,\n    choices: [],\n    answer: String(count),\n    solution: `각 방정식의 판별식 $D=b^{2}-4ac$는 순서대로 ${discriminants.map(d => `$${d}$`).join(', ')}이다. 판별식이 $0$인 방정식은 ${count}개이므로 중근을 갖는 것은 ${count}개이다.`\n  };\n})();","fc2_1225":"return (function() {\n  const k = 2 + Math.floor(Math.random() * 2);\n  const x = 9 + Math.floor(Math.random() * 5);\n  const d = x * (x + 1) - k * (3 * x + 3);\n  const values = [x - 2, x - 1, x, x + 1, x + 2];\n\n  for (let i = values.length - 1; i > 0; i--) {\n    const j = Math.floor(Math.random() * (i + 1));\n    [values[i], values[j]] = [values[j], values[i]];\n  }\n\n  const other = 3 * k - 1 - x;\n  return {\n    stem: `연속하는 세 자연수가 있다. 작은 두 수의 곱이 세 수의 합의 $${k}$배${d === 0 ? '와 같을' : `보다 ${d}만큼 클`} 때, 세 자연수 중 가장 작은 수를 고르시오.`,\n    choices: values.map(v => `$${v}$`),\n    answer: ['①', '②', '③', '④', '⑤'][values.indexOf(x)],\n    solution: `가장 작은 수를 $t$라 하면 $t(t+1)=${k}(3t+3)${d === 0 ? '' : `+${d}`}$이다. 정리하면 $(t-${x})(t+${-other})=0$이므로 $t=${x}$ 또는 $t=${other}$이다. $t$는 자연수이므로 가장 작은 수는 $${x}$이다.`\n  };\n})();","fc2_1226":"return (function() {\n  const _l_res = (function() {\n  const y = randInt(4, 9), diff = randInt(2, 5);\n  const o = y + diff, c = y * y - 3 * o;\n  return {\n    stem: `형의 나이는 동생의 나이보다 $${diff}$살이 많다고 한다. 동생의 나이의 제곱은 형의 나이의 $3$배보다 $${Math.abs(c)}$만큼 ${c >= 0 ? '클' : '작을'} 때, 형의 나이는 몇 살인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(o),\n    solution: `동생의 나이를 $x$살이라 하면 $x^{2}=3(x+${diff})${c >= 0 ? '+' + c : c}$, $x=${y}$이므로 형의 나이는 $${o}$살이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1227":"return (function() {\n  const _l_res = (function() {\n  const t = pick([30, 40, 50]);\n  const tNeg = pick([10, 15, 20]);\n  const v = 5 * (t - tNeg), h0 = 5 * t * tNeg;\n  const mc = makeChoices(`$${t}$초 후`, [`$${t - 10}$초 후`, `$${t - 5}$초 후`, `$${t + 5}$초 후`, `$${t + 10}$초 후`]);\n  return {\n    stem: `지면으로부터 높이가 $${h0}\\\\,\\\\mathrm{m}$인 어느 화산이 폭발하여 초속 $${v}\\\\,\\\\mathrm{m}$로 용암이 분출되었다. 분출물의 $t$초 후의 높이가 $(-5t^{2}+${v}t+${h0})\\\\,\\\\mathrm{m}$일 때, 분출물이 지면에 떨어지는 것은 몇 초 후인지 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$-5t^{2}+${v}t+${h0}=0$에서 $(t-${t})(t+${tNeg})=0$\\n$t>0$이므로 $${t}$초 후이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1228":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(2, 4), b = randInt(5, 10);\n  const side = b + 2 * c, vol = c * b * b;\n  const fig = (() => {\n    const W = 200, H = 175;\n    let body = `<rect x=\"35\" y=\"20\" width=\"130\" height=\"130\" fill=\"#fef3c7\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    for (const [cx, cy] of [[35,20],[143,20],[35,128],[143,128]]) {\n      body += `<rect x=\"${cx}\" y=\"${cy}\" width=\"22\" height=\"22\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/>`;\n    }\n    body += PT.text(46, 10, `${c} cm`, { fs: 10, col: '#dc2626' });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 정사각형 모양의 종이에서 네 귀퉁이를 한 변의 길이가 $${c}\\\\,\\\\mathrm{cm}$인 정사각형 모양으로 잘라 내어 뚜껑이 없는 직육면체 모양의 상자를 만들었다. 이 상자의 부피가 $${vol}\\\\,\\\\mathrm{cm}^{3}$일 때, 처음 정사각형의 한 변의 길이는 몇 $\\\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(side),\n    solution: `$${c}(x-${2 * c})^{2}=${vol}$에서 $x-${2 * c}=${b}$, $x=${side}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1229":"return (function() {\n  const _l_res = (function() {\n  const bp = randInt(4, 7), ap = bp + randInt(2, 5);\n  const len = ap + bp, area = ap * ap + bp * bp;\n  const fig = (() => {\n    const W = 250, H = 180;\n    const s = 155 / len;\n    const xA = 45, xP = xA + ap * s, xB = xA + len * s, y0 = 150;\n    let body = `<rect x=\"${xA}\" y=\"${y0 - ap * s}\" width=\"${ap * s}\" height=\"${ap * s}\" fill=\"#e0f2fe\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += `<rect x=\"${xP}\" y=\"${y0 - bp * s}\" width=\"${bp * s}\" height=\"${bp * s}\" fill=\"#fef3c7\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += PT.line(xA, y0, xB, y0, { sw: 2 });\n    body += PT.text(xA, y0 + 14, 'A'); body += PT.text(xP, y0 + 14, 'P'); body += PT.text(xB, y0 + 14, 'B');\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 길이가 $${len}\\\\,\\\\mathrm{cm}$인 선분 $AB$ 위에 $\\\\overline{AP}>\\\\overline{BP}$가 되도록 점 $P$를 잡아 $\\\\overline{AP}$와 $\\\\overline{BP}$를 한 변으로 하는 정사각형을 만들었다. 두 정사각형의 넓이의 합이 $${area}\\\\,\\\\mathrm{cm}^{2}$일 때, $\\\\overline{AP}$의 길이는 몇 $\\\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(ap),\n    solution: `$x^{2}+(${len}-x)^{2}=${area}$에서 $(x-${ap})(x-${bp})=0$이므로 $x=${ap}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1230":"return (function() {\n  const _l_res = (function() {\n  const c1 = randInt(2, 5), c2 = randInt(2, 6);\n  const poolT = [`${c1}x(x+1)=-${c2}x^{2}`, `x^{2}-${c1}=0`, `(x+${c1})^{2}=2x`];\n  const poolF = [`x^{2}+${c1}x=${c2}x+x^{2}`, `(x-1)(x+${c1})=x^{2}`, `x^{3}+x^{2}=x^{3}`];\n  const k = pick([1, 2, 3]);\n  const all = shuffle(shuffle(poolT).slice(0, k).map(s => ({ s, ok: true })).concat(shuffle(poolF).slice(0, 4 - k).map(s => ({ s, ok: false }))));\n  const marks = ['ㄱ.', 'ㄴ.', 'ㄷ.', 'ㄹ.'];\n  return {\n    stem: `다음 $<$보기$>$ 중에서 이차방정식인 것의 개수를 구하시오.\\n$<$보기$>$ ${all.map((o, i) => `${marks[i]} $${o.s}$`).join(' ')}`,\n    choices: [],\n    answer: String(k),\n    solution: `모두 좌변으로 이항하여 정리했을 때 $x^{2}$ 항이 살아남는 등식은 ${k}개이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1231":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(3, 6);\n  const c = pick([1, 3, 5]);\n  const maxK = Math.floor((p * p - c) / 2);\n  return {\n    stem: `이차방정식 $x^{2}-${2 * p}x+2k+${c}=0$이 해를 갖도록 하는 정수 $k$의 값 중 가장 큰 수를 구하시오.`,\n    choices: [],\n    answer: String(maxK),\n    solution: `$\\\\dfrac{D}{4}=${p * p}-(2k+${c})\\\\ge 0$에서 $k\\\\le ${frac(p * p - c, 2)}$이므로 가장 큰 정수는 $${maxK}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1232":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(5, 11);\n  const a = randInt(1, 3);\n  const rhs = (x - a) ** 2;\n                      \n  const k = randInt(3, 7);\n  const c = rhs - k * x;\n  const mc = makeChoices(`$${x}$`, [`$${x - 2}$`, `$${x - 1}$`, `$${x + 1}$`, `$${x + 2}$`]);\n  return {\n    stem: `어떤 자연수의 $${k}$배에 $${Math.abs(c)}$을 ${c >= 0 ? '더한' : '뺀'} 수는 어떤 자연수에서 $${a}$을 뺀 수의 제곱과 같다고 한다. 이때 어떤 자연수를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `어떤 자연수를 $x$라 하면 $${k}x${c >= 0 ? '+' + c : c}=(x-${a})^{2}$\\n$x>${a}$이므로 $x=${x}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1233":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(8, 16), diff = randInt(3, 7);\n  const total = n * (n - diff);\n  const item = pick(['사과', '귤', '오렌지']);\n  const mc = makeChoices(`$${n}$명`, [`$${n - 2}$명`, `$${n - 1}$명`, `$${n + 1}$명`, `$${n + 2}$명`]);\n  return {\n    stem: `${item} $${total}$개를 학생들에게 똑같이 나누어 주려고 한다. 한 명의 학생이 가지게 되는 ${item}의 수가 학생 수보다 $${diff}$만큼 작다고 할 때, 학생 수를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `학생 수를 $x$명이라 하면 $x(x-${diff})=${total}$, $(x-${n})(x+${n - diff})=0$\\n$x>0$이므로 $${n}$명이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1234":"return (function() {\n  const _l_res = (function() {\n  const r = randInt(6, 12), x = randInt(2, r - 2);\n  const area = (r - x) ** 2;\n  return {\n    stem: `반지름의 길이가 $${r}\\\\,\\\\mathrm{cm}$인 원의 반지름의 길이를 $x\\\\,\\\\mathrm{cm}$만큼 줄였더니 넓이는 $${area}\\\\pi\\\\,\\\\mathrm{cm}^{2}$가 되었다. 이때 $x$의 값을 구하시오.`,\n    choices: [],\n    answer: String(x),\n    solution: `$\\\\pi(${r}-x)^{2}=${area}\\\\pi$에서 $(${r}-x)^{2}=${area}$, $0<x<${r}$이므로 $x=${x}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1235":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(2, 5), w = randInt(26, 40), h = randInt(18, 28);\n  const area = (w - x) * (h - x);\n  const fig = (() => {\n    const W = 250, H = 165;\n    let body = `<rect x=\"35\" y=\"25\" width=\"180\" height=\"110\" fill=\"#bbf7d0\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    body += `<rect x=\"35\" y=\"72\" width=\"180\" height=\"16\" fill=\"#e5e7eb\" stroke=\"#64748b\" stroke-width=\"1\"/>`;\n    body += `<rect x=\"117\" y=\"25\" width=\"16\" height=\"110\" fill=\"#e5e7eb\" stroke=\"#64748b\" stroke-width=\"1\"/>`;\n    body += PT.text(125, 150, `${w} m`, { fs: 11 });\n    body += PT.text(18, 80, `${h} m`, { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 가로와 세로의 길이가 $${w}\\\\,\\\\mathrm{m}$, $${h}\\\\,\\\\mathrm{m}$인 직사각형 모양의 꽃밭에 폭이 일정한 산책로를 만들었더니 산책로를 제외한 꽃밭의 넓이가 $${area}\\\\,\\\\mathrm{m}^{2}$가 되었다. 산책로의 폭은 몇 $\\\\mathrm{m}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(x),\n    solution: `$(${w}-x)(${h}-x)=${area}$에서 $(x-${x})(x-${w + h - x})=0$\\n$0<x<${h}$이므로 $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1236":"return (function() {\n  const _l_res = (function() {\n  const t1 = randInt(2, 3), t2 = t1 + randInt(2, 4);\n  const v = 5 * (t1 + t2), h = 5 * t1 * t2;\n  const mc = makeChoices(`$${t1}$초, $${t2}$초`, [`$${t1 - 1}$초, $${t2}$초`, `$${t1}$초, $${t2 + 1}$초`, `$${t1 + 1}$초, $${t2 + 1}$초`, `$${t1}$초, $${t2 + 2}$초`]);\n  return {\n    stem: `지면에서 초속 $${v}\\\\,\\\\mathrm{m}$로 똑바로 위로 쏘아 올린 공의 $t$초 후의 높이가 $(${v}t-5t^{2})\\\\,\\\\mathrm{m}$라고 한다. 이 공의 높이가 $${h}\\\\,\\\\mathrm{m}$가 되는 시각을 모두 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$${v}t-5t^{2}=${h}$에서 $(t-${t1})(t-${t2})=0$이므로 $${t1}$초, $${t2}$초이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1237":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(12, 22), s = n * (n + 1) / 2;\n  const mc = makeChoices(`$${n}$`, [`$${n - 2}$`, `$${n - 1}$`, `$${n + 1}$`, `$${n + 2}$`]);\n  return {\n    stem: `$1$부터 자연수 $n$까지의 합은 $\\\\dfrac{n(n+1)}{2}$이다. $1$부터 어떤 자연수 $n$까지를 모두 더했더니 $${s}$이 되었다. 이때 $n$의 값을 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$\\\\dfrac{n(n+1)}{2}=${s}$에서 $(n-${n})(n+${n + 1})=0$\\n$n>0$이므로 $n=${n}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1238":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(3, 9);\n  const a = 2 * k - 1, b = 2 * k + 1;\n  const sumSq = a * a + b * b;\n  const mc = makeChoices(`$${b}$`, [`$${b - 4}$`, `$${b - 2}$`, `$${b + 2}$`, `$${b + 4}$`]);\n  return {\n    stem: `연속하는 두 양의 홀수의 제곱의 합이 $${sumSq}$일 때, 두 홀수 중 큰 수를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$(x-2)^{2}+x^{2}=${sumSq}$에서 $(x-${b})(x+${a})=0$\\n$x>0$이므로 큰 수는 $${b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1239":"return (function() {\n  const _l_res = (function() {\n  const y = randInt(6, 12), diff = randInt(3, 6);\n  const o = y + diff, c = o * o - 2 * y * y;\n  const mc = makeChoices(`$${o + y}$살`, [`$${o + y - 4}$살`, `$${o + y - 2}$살`, `$${o + y + 2}$살`, `$${o + y + 4}$살`]);\n  return {\n    stem: `형은 동생보다 $${diff}$살이 많다. 형의 나이의 제곱은 동생의 나이의 제곱의 $2$배보다 $${Math.abs(c)}$이 ${c >= 0 ? '크다' : '작다'}고 할 때, 형제의 나이의 합을 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `동생의 나이를 $x$살이라 하면 $(x+${diff})^{2}=2x^{2}${c >= 0 ? '+' + c : c}$\\n$x=${y}$이므로 형은 $${o}$살, 합은 $${o + y}$살이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1240":"return (function() {\n  const _l_res = (function() {\n  const d = randInt(2, 4);\n  const x = 3 * d;\n  const areaDiff = (x + d) ** 2 - 2 * ((x - d) ** 2);\n                                                                               \n  const mc = makeChoices(`$${x}\\\\,\\\\mathrm{cm}$`, [`$${x - 2}\\\\,\\\\mathrm{cm}$`, `$${x - 1}\\\\,\\\\mathrm{cm}$`, `$${x + 1}\\\\,\\\\mathrm{cm}$`, `$${x + 2}\\\\,\\\\mathrm{cm}$`]);\n  return {\n    stem: `어떤 정사각형에서 각 변의 길이를 $${d}\\\\,\\\\mathrm{cm}$씩 늘인 정사각형의 넓이는 각 변의 길이를 $${d}\\\\,\\\\mathrm{cm}$씩 줄인 정사각형의 넓이의 $4$배이다. 처음 정사각형의 한 변의 길이를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$(x+${d})^{2}=4(x-${d})^{2}$에서 $x+${d}=2(x-${d})$($x>${d}$)이므로 $x=${x}\\\\,\\\\mathrm{cm}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1241":"return (function() {\n  const _l_res = (function() {\n  const r = randInt(8, 16), x = randInt(2, 5);\n  const diff = (r + x) ** 2 - r * r;\n  const fig = (() => {\n    const W = 200, H = 170;\n    let body = `<circle cx=\"100\" cy=\"85\" r=\"62\" fill=\"#fef3c7\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += `<circle cx=\"100\" cy=\"85\" r=\"38\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += PT.line(100, 85, 138, 85);\n    body += PT.line(138, 85, 162, 85, { col: '#dc2626' });\n    body += PT.text(119, 74, `${r} cm`, { fs: 10 });\n    return PT.svg(W, H, body);\n  })();\n  const mc = makeChoices(`$${x}\\\\,\\\\mathrm{cm}$`, [`$${x - 1}\\\\,\\\\mathrm{cm}$`, `$${x + 1}\\\\,\\\\mathrm{cm}$`, `$${x + 2}\\\\,\\\\mathrm{cm}$`, `$${x + 3}\\\\,\\\\mathrm{cm}$`]);\n  return {\n    stem: `다음 그림과 같이 반지름의 길이가 $${r}\\\\,\\\\mathrm{cm}$인 원 모양의 피자 반죽에서 반지름의 길이를 $x\\\\,\\\\mathrm{cm}$만큼 늘였더니 넓이가 처음보다 $${diff}\\\\pi\\\\,\\\\mathrm{cm}^{2}$만큼 넓어졌다. $x$의 값을 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$\\\\pi(${r}+x)^{2}-\\\\pi\\\\cdot ${r}^{2}=${diff}\\\\pi$에서 $(x-${x})(x+${2 * r + x})=0$, $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1242":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(2, 5), bw = randInt(8, 14), bh = randInt(10, 18);\n  const w = bw + 2 * x, h = bh + 2 * x, vol = x * bw * bh;\n  const fig = (() => {\n    const W = 240, H = 160;\n    let body = `<rect x=\"35\" y=\"25\" width=\"170\" height=\"105\" fill=\"#fef9c3\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    for (const [cx, cy] of [[35,25],[183,25],[35,108],[183,108]]) {\n      body += `<rect x=\"${cx}\" y=\"${cy}\" width=\"22\" height=\"22\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/>`;\n    }\n    body += PT.text(120, 145, `${w} cm`, { fs: 11 });\n    body += PT.text(16, 77, `${h} cm`, { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 가로, 세로의 길이가 $${w}\\\\,\\\\mathrm{cm}$, $${h}\\\\,\\\\mathrm{cm}$인 직사각형 모양의 종이의 네 귀퉁이에서 한 변의 길이가 $x\\\\,\\\\mathrm{cm}$인 정사각형을 잘라 내어 부피가 $${vol}\\\\,\\\\mathrm{cm}^{3}$인 상자를 만들었다. $x$의 값을 구하시오. (단, 정수)`,\n    choices: [],\n    answer: String(x),\n    solution: `$x(${w}-2x)(${h}-2x)=${vol}$을 만족하는 정수 $x$를 구하면 $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1243":"return (function() {\n  const _l_res = (function() {\n  const t1 = randInt(2, 3), t2 = t1 + randInt(3, 5);\n  const h0 = randInt(10, 25), v = 5 * (t1 + t2), h = h0 + 5 * t1 * t2;\n  return {\n    stem: `지면으로부터 $${h0}\\\\,\\\\mathrm{m}$ 높이의 건물 옥상에서 수직으로 쏘아 올린 물 로켓의 $x$초 후 지면으로부터의 높이가 $(-5x^{2}+${v}x+${h0})\\\\,\\\\mathrm{m}$이다. 물 로켓이 처음으로 $${h}\\\\,\\\\mathrm{m}$의 높이에 도달하는 것은 몇 초 후인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(t1),\n    solution: `$-5x^{2}+${v}x+${h0}=${h}$에서 $(x-${t1})(x-${t2})=0$\\n처음으로 도달하는 시각이므로 $x=${t1}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1244":"return (function() {\n  const _l_res = (function() {\n  const k = pick([1, 2]);\n  let cnt = 0;\n  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a * a === 4 * k * b) cnt++;\n  const ans = `$${frac(cnt, 36)}$`;\n  const mc = makeChoices(ans, [`$${frac(cnt + 1, 36)}$`, `$${frac(cnt + 2, 36)}$`, `$${frac(cnt + 3, 36)}$`, `$${frac(cnt + 4, 36)}$`]);\n  return {\n    stem: `한 개의 주사위를 두 번 던져서 처음 나온 눈의 수를 $a$, 두 번째 나온 눈의 수를 $b$라고 할 때, 이차방정식 $x^{2}+ax+${k}b=0$이 중근을 가질 확률을 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$D=a^{2}-${4 * k}b=0$을 만족하는 $(a, b)$는 $${cnt}$개이므로 확률은 ${ans}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1245":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(3, 5), q = randInt(2, 5);\n  const c = p * p - q;\n  const mc = makeChoices('라 → 가 → 마 → 나 → 다', [\n    '가 → 라 → 마 → 나 → 다',\n    '라 → 마 → 가 → 나 → 다',\n    '라 → 가 → 나 → 마 → 다',\n    '가 → 마 → 라 → 다 → 나'\n  ]);\n  return {\n    stem: `다음은 이차방정식 $x^{2}-${2 * p}x+${c}=0$의 풀이 과정을 다섯 장의 카드에 나누어 적은 것이다. 풀이 순서대로 바르게 나열한 것을 고르시오.\\n[가] $x^{2}-${2 * p}x+${p * p}=${q}$\\n[나] $x-${p}=\\\\pm\\\\sqrt{${q}}$\\n[다] $x=${p}\\\\pm\\\\sqrt{${q}}$\\n[라] $x^{2}-${2 * p}x=-${c}$\\n[마] $(x-${p})^{2}=${q}$`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `상수항 이항(라) $\\\\rightarrow$ 완전제곱식 만들기(가) $\\\\rightarrow$ 제곱꼴(마) $\\\\rightarrow$ 제곱근(나) $\\\\rightarrow$ 해 구하기(다) 순이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1246":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(4, 8), b = randInt(1, 5);\n  const num = 10 * a + b, sum = a + b, diff = num - a * b;\n  return {\n    stem: `어떤 두 자리 자연수가 있다. 일의 자리 숫자와 십의 자리 숫자의 합은 $${sum}$이고, 원래 두 자리 자연수는 각 자리 숫자의 곱보다 $${diff}$만큼 크다고 할 때, 이 두 자리 자연수를 구하시오.`,\n    choices: [],\n    answer: String(num),\n    solution: `십의 자리 숫자를 $x$라 하면 $10x+(${sum}-x)=x(${sum}-x)+${diff}$, $x=${a}$이므로 $${num}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1247":"return (function() {\n  const _l_res = (function() {\n  const d1 = randInt(5, 10), diff = randInt(2, 6);\n  const d2 = d1 + diff, area = d1 * d2 / 2;\n  return {\n    stem: `넓이가 $${area}\\\\,\\\\mathrm{cm}^{2}$인 마름모가 있다. 이 마름모의 두 대각선의 길이의 차가 $${diff}\\\\,\\\\mathrm{cm}$일 때, 두 대각선 중에서 짧은 대각선의 길이는 몇 $\\\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(d1),\n    solution: `$\\\\dfrac{1}{2}x(x+${diff})=${area}$에서 $(x-${d1})(x+${d2})=0$, $x=${d1}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1248":"return (function() {\n  const _l_res = (function() {\n  const t = randInt(4, 10), v = 5 * t;\n  const mc = makeChoices(`$${t}$초 후`, [`$${t - 2}$초 후`, `$${t - 1}$초 후`, `$${t + 1}$초 후`, `$${t + 2}$초 후`]);\n  return {\n    stem: `지면에서 초속 $${v}\\\\,\\\\mathrm{m}$로 똑바로 위로 쏘아 올린 물체의 $t$초 후의 높이가 $(${v}t-5t^{2})\\\\,\\\\mathrm{m}$라고 한다. 이 물체가 지면에 다시 떨어지는 것은 몇 초 후인지 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$${v}t-5t^{2}=0$에서 $-5t(t-${t})=0$, $t=${t}$초 후이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1249":"return (function() {\n  const _l_res = (function() {\n  const t = randInt(3, 7), b = randInt(3, 7), a = b + t;\n  return {\n    stem: `가로의 길이가 $${a}\\\\,\\\\mathrm{cm}$, 세로의 길이가 $${b}\\\\,\\\\mathrm{cm}$인 직사각형에서 가로의 길이는 매초 $1\\\\,\\\\mathrm{cm}$씩 줄고 세로의 길이는 매초 $1\\\\,\\\\mathrm{cm}$씩 늘어날 때, 넓이가 처음과 같아지는 때는 몇 초 후인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(t),\n    solution: `$(${a}-t)(${b}+t)=${a * b}$에서 $-t^{2}+${a - b}t=0$, $t=${t}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1250":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(2, 4), bh = randInt(5, 10), diff = randInt(2, 5);\n  const bw = bh + diff, vol = c * bw * bh, origW = bw + 2 * c;\n  const fig = (() => {\n    const W = 240, H = 160;\n    let body = `<rect x=\"35\" y=\"25\" width=\"170\" height=\"105\" fill=\"#fef9c3\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    for (const [cx, cy] of [[35,25],[183,25],[35,108],[183,108]]) {\n      body += `<rect x=\"${cx}\" y=\"${cy}\" width=\"22\" height=\"22\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/>`;\n    }\n    body += PT.text(46, 15, `${c} cm`, { fs: 10, col: '#dc2626' });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림에서 가로의 길이가 세로의 길이보다 $${diff}\\\\,\\\\mathrm{cm}$ 더 긴 직사각형 모양의 종이의 네 귀퉁이에서 한 변의 길이가 $${c}\\\\,\\\\mathrm{cm}$인 정사각형을 잘라 윗면이 없는 직육면체 상자를 만들었다. 부피가 $${vol}\\\\,\\\\mathrm{cm}^{3}$일 때, 처음 종이의 가로의 길이는 몇 $\\\\mathrm{cm}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(origW),\n    solution: `$${c}(x-${2 * c})(x-${diff + 2 * c})=${vol}$에서 $x=${origW}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1251":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(2, 5), w = randInt(18, 28), h = randInt(14, 22);\n  const area = (w - x) * (h - x);\n  const fig = (() => {\n    const W = 250, H = 165;\n    let body = `<rect x=\"35\" y=\"25\" width=\"180\" height=\"110\" fill=\"#bbf7d0\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n    body += `<rect x=\"35\" y=\"72\" width=\"180\" height=\"16\" fill=\"#e5e7eb\" stroke=\"#64748b\" stroke-width=\"1\"/>`;\n    body += `<rect x=\"117\" y=\"25\" width=\"16\" height=\"110\" fill=\"#e5e7eb\" stroke=\"#64748b\" stroke-width=\"1\"/>`;\n    body += PT.text(125, 150, `${w} m`, { fs: 11 });\n    body += PT.text(18, 80, `${h} m`, { fs: 11 });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림에서 가로와 세로의 길이가 각각 $${w}\\\\,\\\\mathrm{m}$, $${h}\\\\,\\\\mathrm{m}$인 직사각형 모양의 잔디밭에 폭이 일정한 길을 만들었다. 길을 제외한 부분의 넓이가 $${area}\\\\,\\\\mathrm{m}^{2}$일 때, 길의 폭은 몇 $\\\\mathrm{m}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(x),\n    solution: `$(${w}-x)(${h}-x)=${area}$에서 $(x-${x})(x-${w + h - x})=0$, $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1252":"return (function() {\n  const _l_res = (function() {\n  const r1 = -randInt(2, 4), r2 = randInt(2, 5);\n  const cnt = r2 - r1 - 1;\n  return {\n    stem: `이차방정식 $(x-${r2})(x+${-r1 + 2})=2x-${2 * r2}$의 두 근 사이에 있는 정수의 개수를 구하시오.`,\n    choices: [],\n    answer: String(cnt),\n    solution: `정리하면 $(x-${r2})(x+${-r1})=0$이므로 두 근은 $${r1}$, $${r2}$이고 사이의 정수는 $${cnt}$개이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1253":"return (function() {\n  const _l_res = (function() {\n  const s = randInt(6, 12), diff = randInt(3, 6);\n  const total = s * (s + diff);\n  const mc = makeChoices(`$${s}$명`, [`$${s - 2}$명`, `$${s - 1}$명`, `$${s + 1}$명`, `$${s + 2}$명`]);\n  return {\n    stem: `학생 $${total}$명을 같은 수의 학생으로 이루어진 모둠으로 나누었더니 모둠의 수가 한 모둠의 학생 수보다 $${diff}$만큼 많았다. 한 모둠에 속한 학생 수를 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `한 모둠의 학생 수를 $x$명이라 하면 $x(x+${diff})=${total}$, $x=${s}$명이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1254":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(2, 5), w = randInt(4, 8), h = randInt(3, 6);\n  const inc = (w + x) * (h + x) - w * h;\n  const fig = (() => {\n    const W = 210, H = 150;\n    let body = `<rect x=\"40\" y=\"30\" width=\"90\" height=\"60\" fill=\"#bbf7d0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n    body += `<rect x=\"40\" y=\"30\" width=\"125\" height=\"90\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"4,2\"/>`;\n    body += PT.text(85, 60, `${w}m × ${h}m`, { fs: 10 });\n    return PT.svg(W, H, body);\n  })();\n  return {\n    stem: `다음 그림과 같이 가로 $${w}\\\\,\\\\mathrm{m}$, 세로 $${h}\\\\,\\\\mathrm{m}$인 직사각형 잔디밭의 가로와 세로를 같은 길이만큼 늘였더니 넓이가 처음보다 $${inc}\\\\,\\\\mathrm{m}^{2}$ 커졌다. 늘인 길이는 몇 $\\\\mathrm{m}$인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(x),\n    solution: `$(${w}+x)(${h}+x)=${w * h + inc}$에서 $(x-${x})(x+${w + h + x})=0$, $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1255":"return (function() {\n  const _l_res = (function() {\n  const t = pick([10, 12, 16, 20, 24]);\n  const v = t / 2;\n  return {\n    stem: `지면에서 수직 방향으로 초속 $${v}\\\\,\\\\mathrm{m}$로 던진 공의 $x$초 후 높이가 $(-0.5x^{2}+${v}x)\\\\,\\\\mathrm{m}$이다. 공이 다시 지면에 도달하는 것은 던진 뒤 몇 초 후인지 구하시오. (단, 단위 제외)`,\n    choices: [],\n    answer: String(t),\n    solution: `$-0.5x^{2}+${v}x=0$에서 $-0.5x(x-${t})=0$, $x=${t}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1256":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(8, 16), total = n * (n + 1) / 2;\n  const fig = (() => {\n    const W = 240, H = 95;\n    let body = '';\n    for (const [lv, gx] of [[1, 35], [2, 95], [3, 165]]) {\n      for (let r = 0; r < lv; r++) for (let c = 0; c <= r; c++) {\n        body += `<circle cx=\"${gx + (c - r / 2) * 14}\" cy=\"${22 + r * 14}\" r=\"5\" fill=\"#1e293b\"/>`;\n      }\n    }\n    return PT.svg(W, H, body);\n  })();\n  const mc = makeChoices(`$${n}$번째`, [`$${n - 2}$번째`, `$${n - 1}$번째`, `$${n + 1}$번째`, `$${n + 2}$번째`]);\n  return {\n    stem: `다음 그림과 같이 바둑돌로 삼각형 모양을 만들 때, $n$번째 삼각형에 놓이는 돌의 수는 $\\\\dfrac{n(n+1)}{2}$개이다. 바둑돌 $${total}$개를 모두 사용하여 만들 수 있는 삼각형은 몇 번째인지 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$\\\\dfrac{n(n+1)}{2}=${total}$에서 $(n-${n})(n+${n + 1})=0$, $n=${n}$번째이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1257":"return (function() {\n  const _l_res = (function() {\n  const r1 = randInt(1, 5), r2 = randInt(r1 + 1, 6);\n  const mc = makeChoices(`$\\\\dfrac{1}{3}$`, [`$\\\\dfrac{1}{6}$`, `$\\\\dfrac{1}{2}$`, `$\\\\dfrac{2}{3}$`, `$\\\\dfrac{5}{6}$`]);\n  return {\n    stem: `한 개의 주사위를 던져 나온 눈의 수가 이차방정식 $x^{2}-${r1 + r2}x+${r1 * r2}=0$의 해가 될 확률을 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$(x-${r1})(x-${r2})=0$의 해는 $${r1}$, $${r2}$의 $2$개이므로 확률은 $\\\\dfrac{2}{6}=\\\\dfrac{1}{3}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1258":"return (function() {\n  const _l_res = (function() {\n  const k = pick([2, 4]);\n  let cnt = 0;\n  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (k * k * a * a === b) cnt++;\n  const ans = `$${frac(cnt, 36)}$`;\n  const mc = makeChoices(ans, [`$\\\\dfrac{1}{6}$`, `$\\\\dfrac{1}{12}$`, `$\\\\dfrac{1}{18}$`, `$\\\\dfrac{5}{36}$`]);\n  return {\n    stem: `한 개의 주사위를 두 번 던져 첫 번째 나온 눈의 수를 $a$, 두 번째 나온 눈의 수를 $b$라고 할 때, 이차방정식 $x^{2}+${2 * k}ax+b=0$이 중근을 가질 확률을 고르시오.`,\n    choices: mc.choices,\n    answer: mc.answer,\n    solution: `$D/4=${k * k}a^{2}-b=0$을 만족하는 $(a, b)$는 $(1, ${k * k})$의 $1$개이므로 확률은 ${ans}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1259":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), c = pick([5, 7]);\n  const r = pick([2, 3, 4]);\n                                                 \n  let k = 1;\n  while (true) {\n    const v = c * k + 1;\n    const sq = Math.round(Math.sqrt(v));\n    if (sq * sq === v) break;\n    k++;\n  }\n  return {\n    stem: `이차방정식 $(x-${a})^{2}=${c}k+1$의 해가 모두 정수가 되도록 하는 가장 작은 자연수 $k$의 값을 구하시오.`,\n    choices: [],\n    answer: String(k),\n    solution: `$${c}k+1$이 제곱수가 되는 가장 작은 자연수 $k$는 $k=${k}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();"};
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
  const __SH = {"fc2_1114":3907209240,"fc2_1115":663220279,"fc2_1116":218765090,"fc2_1117":1481071108,"fc2_1118":451421977,"fc2_1119":41487471,"fc2_1120":4187303045,"fc2_1121":2936766874,"fc2_1122":2909904686,"fc2_1123":1315218550,"fc2_1124":601180255,"fc2_1125":3184836378,"fc2_1126":2484687861,"fc2_1127":1467830150,"fc2_1128":1493781854,"fc2_1129":3024007946,"fc2_1130":4081123186,"fc2_1131":1643598380,"fc2_1132":785094406,"fc2_1133":3474598093,"fc2_1134":4234186011,"fc2_1135":383245793,"fc2_1136":3436788793,"fc2_1137":1921687263,"fc2_1138":3082835101,"fc2_1139":1947740258,"fc2_1140":1924319951,"fc2_1141":2412581960,"fc2_1142":704037588,"fc2_1143":98581707,"fc2_1144":2015297990,"fc2_1145":1942760026,"fc2_1146":1663793819,"fc2_1147":3885203162,"fc2_1148":2680518530,"fc2_1149":1454693399,"fc2_1150":1996524367,"fc2_1151":4008116895,"fc2_1152":1670969493,"fc2_1153":3475034210,"fc2_1154":1467421477,"fc2_1155":2199881355,"fc2_1156":3603652651,"fc2_1157":222934859,"fc2_1159":26970061,"fc2_1160":3563305603,"fc2_1161":2782798224,"fc2_1162":3733188783,"fc2_1163":2965925841,"fc2_1164":2178974909,"fc2_1165":1509597788,"fc2_1166":2145957584,"fc2_1167":1895754156,"fc2_1168":1202646818,"fc2_1169":2952709720,"fc2_1170":3176503408,"fc2_1171":2237384678,"fc2_1172":3141198983,"fc2_1173":2345229082,"fc2_1174":451494708,"fc2_1175":3923783712,"fc2_1176":1277422427,"fc2_1177":2359435147,"fc2_1178":7771909,"fc2_1179":1533706029,"fc2_1180":138251660,"fc2_1181":178534282,"fc2_1182":700379560,"fc2_1183":1945781384,"fc2_1184":2599084483,"fc2_1185":1692582767,"fc2_1186":1179332655,"fc2_1187":2131043840,"fc2_1188":1062466697,"fc2_1189":1402263390,"fc2_1190":1269331515,"fc2_1191":3537904090,"fc2_1192":3702030353,"fc2_1193":1727198458,"fc2_1194":626767321,"fc2_1195":2859974371,"fc2_1196":120647320,"fc2_1197":3168787154,"fc2_1198":2716875679,"fc2_1199":1465290739,"fc2_1200":2927677434,"fc2_1201":1352123351,"fc2_1202":1042365608,"fc2_1203":420780737,"fc2_1204":4272895101,"fc2_1205":1931733597,"fc2_1206":1627986579,"fc2_1207":3147680315,"fc2_1208":2594626521,"fc2_1209":1674109165,"fc2_1210":2120598025,"fc2_1211":3082288995,"fc2_1212":3074884547,"fc2_1213":3539743461,"fc2_1214":4044589398,"fc2_1215":1191814634,"fc2_1216":2850030695,"fc2_1217":2457424089,"fc2_1218":3743764846,"fc2_1219":3140133694,"fc2_1220":1592081982,"fc2_1221":805909541,"fc2_1222":2447727940,"fc2_1223":2449290439,"fc2_1224":2298248072,"fc2_1225":715980049,"fc2_1226":1544838903,"fc2_1227":921925523,"fc2_1228":1147795604,"fc2_1229":1628366836,"fc2_1230":2544900337,"fc2_1231":1675846995,"fc2_1232":3228477389,"fc2_1233":1227130455,"fc2_1234":3222965167,"fc2_1235":3699759728,"fc2_1236":419233330,"fc2_1237":1928829112,"fc2_1238":969514727,"fc2_1239":468960325,"fc2_1240":918474198,"fc2_1241":1495568902,"fc2_1242":596758578,"fc2_1243":2695970483,"fc2_1244":577380364,"fc2_1245":2225279699,"fc2_1246":2414093977,"fc2_1247":3022912627,"fc2_1248":553486334,"fc2_1249":1626353091,"fc2_1250":1960422949,"fc2_1251":2097524331,"fc2_1252":434113520,"fc2_1253":1817736218,"fc2_1254":2029925939,"fc2_1255":2432798485,"fc2_1256":2703578183,"fc2_1257":1577037435,"fc2_1258":4182128342,"fc2_1259":3438150342};
  REGISTER({unit:"m3_quadeqapp", types:__ids.map(id=>({id})), make(id,seed){ const key=String(id); if(!__fns[key]) throw Error('unknown class type '+key); const __callSeed=((Math.imul(seed>>>0,0x9e3779b1)^(__SH[key]>>>0))>>>0); __M.random=__rng(__callSeed); if(__H&&typeof __H.setSeed==='function')__H.setSeed(__callSeed); let raw=null; for(let attempt=0;attempt<20;attempt++){raw=__fns[key](__PT,__H,__G,seed);if(raw)break;} if(!raw) throw Error('empty class output after 20 attempts '+key); const make=()=>{const c0=raw.c??raw.choices??null,c=Array.isArray(c0)&&c0.length?c0.map(String):null;let a=raw.a??raw.answer;if(c){const s=String(a??'').trim(),ix='①②③④⑤'.indexOf(s);if(ix>=0)a=ix+1;else if(Number.isInteger(Number(a))&&Number(a)>=1&&Number(a)<=c.length)a=Number(a);else{const j=c.findIndex(x=>x.trim()===s);a=j>=0?j+1:a;}}else a=String(a??'');const f=raw.figure??raw.figure_svg??raw.svg??null;return {question:String(raw.q??raw.stem??raw.question??''),choices:c,answer:a,solution:String(raw.e??raw.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(f):f)};}; const g=__H&&typeof __H.guard==='function'?__H.guard({make:()=>make()}):null; return g?g.make(key,seed):make(); }});
}) (REGISTER);

// ==BLOCK C2-end==
