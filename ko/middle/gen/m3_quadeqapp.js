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

