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
  const OPS = ['<', '>', '\\le', '\\ge'];
  const REV = { '<': '>', '>': '<', '\\le': '\\ge', '\\ge': '\\le' };

  ;

  ;

  ;

  ;

  ;

  ;

  T.push({
    id: 'x12m2ineq07',
    gen(R) {
      const start = R.int(-3, 2);
      const dom = [start, start + 1, start + 2, start + 3, start + 4];
      const a = R.pick([-4, -3, -2, 2, 3, 4]);
      const b = R.nz(-8, 8);
      const midIdx = R.int(1, 3);
      const c = a * dom[midIdx] + b + R.pick([-1, 0, 1]);
      const op = R.pick(OPS);
      const check = (x) => {
        const L = a * x + b;
        return op === '<' ? L < c : op === '>' ? L > c : op === '\\le' ? L <= c : L >= c;
      };
      const sols = dom.filter(check);
      if (sols.length === 0 || sols.length === dom.length) return this.gen(R);
      const expr = `${H.poly([[a, 'x'], [b, '']])} ${op} ${c}`;
      const domStr = dom.map(x => `$${x}$`).join(', ');
      const mode = R.int(0, 1);
      if (mode === 0) {
        const ans = sols.length;
        const question = `$x$의 값이 ${domStr}일 때, 부등식 ${H.m(expr, '을를')} 참이 되게 하는 $x$의 값의 개수를 구하세요.`;
        const solStr = sols.map(x => `$${x}$`).join(', ');
        const solution = `$x$의 값을 각각 대입하면 부등식 ${H.m(expr, '을를')} 만족시키는 $x$의 값은 ${solStr}이므로 모두 $${ans}$개이다.`;
        return { question, answer: ans, solution };
      } else {
        const ans = sols.reduce((acc, v) => acc + v, 0);
        const question = `$x$의 값이 ${domStr}일 때, 부등식 ${H.m(expr, '의')} 해를 모두 더한 값을 구하세요.`;
        const solStr = sols.map(x => `$${x}$`).join(', ');
        const solution = `주어진 $x$의 값을 대입하여 참이 되는 해를 구하면 ${solStr}이다. 따라서 모든 해의 합은 $${ans}$이다.`;
        return { question, answer: ans, solution };
      }
    }
  });

  T.push({
    id: 'x12m2ineq08',
    gen(R) {
      const mode = R.int(0, 1);
      const k = R.nz(-7, 7);
      const op = R.pick(OPS);
      const a = R.nz(-6, 6);
      const c = R.nz(-6, 6);
      if (a === c) return this.gen(R);
      const diff = a - c;
      const b = R.nz(-10, 10);
      const d = diff * k + b;
      const eq = `${H.poly([[a, 'x'], [b, '']])} ${op} ${H.poly([[c, 'x'], [d, '']])}`;
      const resOp = diff > 0 ? op : REV[op];
      if (mode === 0) {
        const askMax = resOp === '\\le' || resOp === '<';
        const ans = resOp === '\\le' ? k : resOp === '<' ? k - 1 : resOp === '\\ge' ? k : k + 1;
        const target = askMax ? '가장 큰 정수 $x$의 값' : '가장 작은 정수 $x$의 값';
        const question = `일차부등식 ${H.m(eq, '을를')} 만족시키는 ${target}을 구하세요.`;
        const solution = `$${eq}$에서 일차항을 좌변으로, 상수항을 우변으로 이항하여 정리하면 $${H.poly([[diff, 'x']])} ${op} ${diff * k}$이므로 $x ${resOp} ${k}$이다. 따라서 구하는 정수는 $${ans}$이다.`;
        return { question, answer: ans, solution };
      } else {
        const isGreater = resOp === '>' || resOp === '\\ge';
        const eqInc = resOp === '\\ge' || resOp === '\\le';
        const outVals = isGreater
          ? [k - 4, k - 3, k - 2, k - 1, ...(eqInc ? [] : [k])]
          : [k + 4, k + 3, k + 2, k + 1, ...(eqInc ? [] : [k])];
        const inVals = isGreater
          ? [k + 1, k + 2, k + 3, k + 4, ...(eqInc ? [k] : [])]
          : [k - 1, k - 2, k - 3, k - 4, ...(eqInc ? [k] : [])];
        const askNot = R.int(0, 1) === 0;
        const correctVal = askNot ? R.pick(outVals) : R.pick(inVals);
        const wrongPool = askNot ? inVals : outVals;
        const ch = H.choices(R, `$${correctVal}$`, wrongPool.map(v => `$${v}$`));
        const tail = askNot ? '해가 아닌 것을 고르세요.' : '해인 것을 고르세요.';
        const question = `다음 중 일차부등식 ${H.m(eq, '의')} ${tail}`;
        const solution = `$${eq}$을 이항하여 정리하면 $${H.poly([[diff, 'x']])} ${op} ${diff * k}$이므로 해는 $x ${resOp} ${k}$이다. 따라서 보기 중 ${askNot ? '해가 아닌 수' : '해인 수'}는 $${correctVal}$이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution };
      }
    }
  });

  return {
    unit: 'm2_ineq',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["x12m2ineq07","x12m2ineq08"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
const OPS = ['<', '>', '\\le', '\\ge'];
const REV = { '<': '>', '>': '<', '\\le': '\\ge', '\\ge': '\\le' };
const FLIP = { '<': '\\le', '>': '\\ge', '\\le': '<', '\\ge': '>' };
const chk = (a, op, b) => op === '<' ? a < b : op === '>' ? a > b : op === '\\le' ? a <= b : a >= b;

const SC_SHOP = [
['사탕','개','껌','개',200,100],['지우개','개','연필','자루',400,200],['젤리','개','초콜릿','개',300,150],['공책','권','볼펜','자루',800,300],
['사과','개','배','개',900,400],['오이','개','양파','개',500,200],['토마토','개','자두','개',600,300],['장미','송이','백합','송이',700,400],
['쿠키','개','도넛','개',1000,400],['머리핀','개','머리끈','개',500,200],['감자','개','양배추','포기',600,400],['귤','개','키위','개',400,300],
['과자','봉지','음료수','캔',900,400],['빵','개','우유','팩',1100,400],['형광펜','자루','자','개',700,300],['색연필','자루','크레파스','자루',500,200],
['스티커','장','엽서','장',400,200],['구슬','개','딱지','장',200,100],['배드민턴공','개','탁구공','개',800,300],['양말','켤레','손수건','장',1200,500],
['김밥','줄','떡볶이','인분',2000,800],['만두','개','순대','인분',600,400],['아이스크림','개','과자','봉지',800,300],['비누','개','치약','개',1000,500],
['수첩','권','메모지','권',700,300],['클립','통','압정','통',500,200],['테이프','개','풀','개',600,200],['건전지','개','전구','개',900,400],
['종이컵','묶음','나무젓가락','묶음',1000,300],['마스크','장','밴드','통',500,300],['풍선','개','리본','개',300,100],['붓','자루','물감','개',1100,400]
];


T.push({
id: 'm2ineq01', gen(R) {
const askNot = R.int(0, 1) === 1;
const makeIneq = (i) => {
const op = R.pick(OPS), a = R.int(1, 9), b = R.int(1, 15), c = R.int(0, 20);
if (i === 0) return `$${H.poly([[a, 'x'], [-b, '']])} ${op} ${c}$`;
if (i === 1) return `$${a} \\times ${b} ${op} ${a * b - R.int(0, 3)}$`;
if (i === 2) return `$${H.poly([[a, 'x'], [b, '']])} ${op} ${c}$`;
if (i === 3) return `$${a + b} ${op} ${a}$`;
return `$${H.poly([[1, 'x'], [-a, '']])} ${op} ${b}$`;
};
const makeNot = (i) => {
const a = R.int(2, 9), b = R.int(1, 12), c = R.int(0, 15);
if (i === 0) return `$${H.poly([[a, 'x'], [-b, '']])} = ${c}$`;
if (i === 1) return `$x - ${b} + ${a}x$`;
if (i === 2) return `$x + ${a}y - ${b} - x$`;
if (i === 3) return `$${a}x = ${b}$`;
return `$${a} \\times ${b} = ${a * b}$`;
};
let cor, wr;
if (!askNot) {
cor = makeIneq(R.int(0, 4));
wr = [0, 1, 2, 3, 4].map(makeNot);
const ch = H.choices(R, cor, wr);
return {
question: '다음 중 부등식인 것을 고르세요.',
choices: ch.choices, answer: ch.answer,
solution: `부등호($<$, $>$, $\\le$, $\\ge$)를 사용하여 수 또는 식의 대소 관계를 나타낸 식은 ${cor}이다.`
};
} else {
cor = makeNot(R.int(0, 4));
wr = [0, 1, 2, 3, 4].map(makeIneq);
const ch = H.choices(R, cor, wr);
return {
question: '다음 중 부등식이 아닌 것을 고르세요.',
choices: ch.choices, answer: ch.answer,
solution: `${cor}은 부등호를 사용하지 않았으므로 부등식이 아니다.`
};
}
}
});


T.push({
id: 'm2ineq02', gen(R) {
const mode = R.int(0, 3);
const opInfo = R.pick([
['이상이다', '\\ge', '크거나 같다'], ['이하이다', '\\le', '작거나 같다'],
['초과이다', '>', '크다'], ['미만이다', '<', '작다']
]);
const useAlt = R.int(0, 1) === 1;
const phrase = useAlt ? `보다 ${opInfo[2]}` : ` ${opInfo[0]}`;
const op = opInfo[1];
let text, cor, wr;
if (mode === 0) {
const useFrac = R.int(0, 1) === 1;
const val = useFrac ? H.frac(R.pick([-1, 1]) * R.int(1, 5), R.int(2, 9)) : String(R.nz(-15, 15));
text = `$x$는 ${H.m(val, useAlt ? '' : '')}${phrase}.`.replace(/\$([^$]+)\$보다/, '$$$1$$보다');
cor = `$x ${op} ${val}$`;
wr = OPS.filter(o => o !== op).map(o => `$x ${o} ${val}$`).concat([`$x ${op} ${val.startsWith('-') ? val.slice(1) : '-' + val}$`]);
} else if (mode === 1) {
const a = R.int(2, 12), b = R.int(5, 30), isAdd = R.int(0, 1) === 1;
text = isAdd ? `${H.m('x', '과와')} ${H.m(a, '의')} 합은 ${H.m(b, '')}${phrase}.` : `$x$에서 ${H.m(a, '을를')} 빼면 ${H.m(b, '')}${phrase}.`;
const lhs = isAdd ? `x+${a}` : `x-${a}`, revLhs = isAdd ? `x-${a}` : `x+${a}`;
cor = `$${lhs} ${op} ${b}$`;
wr = OPS.filter(o => o !== op).map(o => `$${lhs} ${o} ${b}$`).concat([`$${revLhs} ${op} ${b}$`]);
} else if (mode === 2) {
const a = R.int(2, 9), k = R.int(2, 5), b = R.int(10, 30);
text = `$x$에 ${H.m(a, '을를')} 더한 수의 ${k}배는 ${H.m(b, '')}${phrase}.`;
cor = `$${k}(x+${a}) ${op} ${b}$`;
wr = [`$${k}x+${a} ${op} ${b}$`, `$${k}(x-${a}) ${op} ${b}$`, ...OPS.filter(o => o !== op).map(o => `$${k}(x+${a}) ${o} ${b}$`)];
} else {
const a = R.int(10, 25), k = R.int(2, 5), b = R.int(10, 30);
text = `${a}에서 $x$의 ${k}배를 뺀 것은 ${H.m(b, '')}${phrase}.`;
cor = `$${a}-${k}x ${op} ${b}$`;
wr = [`$${k}x-${a} ${op} ${b}$`, `$${a}+${k}x ${op} ${b}$`, ...OPS.filter(o => o !== op).map(o => `$${a}-${k}x ${o} ${b}$`)];
}
const ch = H.choices(R, cor, wr);
return {
question: `다음 문장을 부등식으로 바르게 나타낸 것을 고르세요.\n${text}`,
choices: ch.choices, answer: ch.answer,
solution: `주어진 문장을 부등식으로 나타내면 ${cor}이다.`
};
}
});


T.push({
id: 'm2ineq03', gen(R) {
const sc = R.pick(SC_SHOP);
const [n1, u1, n2, u2, base, step] = sc;
const p1 = base + R.int(0, 4) * step, p2 = base + R.int(1, 5) * step;
const opInfo = R.pick([['이상이다', '\\ge'], ['이하이다', '\\le'], ['초과이다', '>'], ['미만이다', '<']]);
const op = opInfo[1];
const single = R.int(0, 2) === 0;
let text, cor, wr;
if (single) {
const tot = (p1 * R.int(4, 9));
text = `${p1}원짜리 ${n1} $x$${u1}의 값이 ${tot}원 ${opInfo[0]}.`;
cor = `$${p1}x ${op} ${tot}$`;
wr = OPS.filter(o => o !== op).map(o => `$${p1}x ${o} ${tot}$`).concat([`$x+${p1} ${op} ${tot}$`]);
} else {
const cnt = R.int(2, 8);
const tot = p1 * cnt + p2 * R.int(3, 7);
text = `한 ${u1}에 ${p1}원인 ${n1} ${cnt}${u1}${H.josa(u1, '과와')} 한 ${u2}에 ${p2}원인 ${n2} $x$${u2}의 가격은 ${tot}원 ${opInfo[0]}.`;
const c1 = p1 * cnt;
cor = `$${c1}+${p2}x ${op} ${tot}$`;
wr = OPS.filter(o => o !== op).map(o => `$${c1}+${p2}x ${o} ${tot}$`).concat([`$${p1}x+${p2 * cnt} ${op} ${tot}$`, `$${p1}+${p2}x ${op} ${tot}$`]);
}
const ch = H.choices(R, cor, wr);
return {
question: `다음 문장을 부등식으로 바르게 나타낸 것을 고르세요.\n${text}`,
choices: ch.choices, answer: ch.answer, scene: n1,
solution: `전체 가격을 식으로 세우면 ${cor}이다.`
};
}
});


T.push({
id: 'm2ineq04', gen(R) {
const mode = R.int(0, 2);
if (mode === 0) {
const x0 = R.int(-4, 5);
const a = R.nz(-5, 5), b = R.int(-8, 8), c = R.int(1, 5), d = R.int(-8, 8);
const op = R.pick(OPS);
const lv = a * x0 + b, rv = c * x0 + d;
const isTrue = chk(lv, op, rv);
const ineq = `$${H.poly([[a, 'x'], [b, '']])} ${op} ${H.poly([[c, 'x'], [d, '']])}$`;
const ans = lv + rv;
return {
question: `부등식 ${ineq}에 $x=${x0}$을 대입하였을 때, 좌변의 값과 우변의 값의 합을 구하세요.`,
answer: ans,
solution: `$x=${x0}$을 대입하면 좌변은 $${lv}$, 우변은 $${rv}$이므로(${isTrue ? '참' : '거짓'}) 두 값의 합은 $${lv}+${H.par(rv)}=${ans}$이다.`
};
}
const wantTrue = R.int(0, 1) === 1;
const useFrac = mode === 2;
const makeItem = (mustMatch) => {
for (let k = 0; k < 50; k++) {
const x = R.int(-4, 5), op = R.pick(OPS);
if (!useFrac) {
const a = R.nz(-6, 6), b = R.nz(-10, 10), c = R.int(0, 4), d = R.nz(-10, 10);
if (a === c) continue;
const lv = a * x + b, rv = c === 0 ? d : c * x + d;
if (chk(lv, op, rv) === mustMatch) {
const rhs = c === 0 ? String(d) : H.poly([[c, 'x'], [d, '']]);
return `$${H.poly([[a, 'x'], [b, '']])} ${op} ${rhs}\\quad [${x}]$`;
}
} else {
const d1 = R.pick([2, 3, 4, 5]), d2 = R.pick([2, 3, 4, 5, 6]);
if (d1 === d2) continue;
const xVal = d1 * R.nz(-2, 2);
const c1 = R.nz(-3, 3), c2 = R.nz(-3, 3);
const lv = xVal / d1 + c1, rv = c2 - xVal / d2;
if (chk(lv, op, rv) === mustMatch) {
return `$\\frac{x}{${d1}}${H.sign(c1)} ${op} ${c2}-\\frac{x}{${d2}}\\quad [${xVal}]$`;
}
}
}
return mustMatch ? `$2x+1 \\le 5\\quad [1]$` : `$2x+1 > 10\\quad [1]$`;
};
const cor = makeItem(wantTrue);
const wr = [0, 1, 2, 3, 4, 5].map(() => makeItem(!wantTrue));
const ch = H.choices(R, cor, wr);
return {
question: `다음 중 $[\\quad]$ 안의 수가 주어진 부등식의 해${wantTrue ? '인' : '가 아닌'} 것을 고르세요.`,
choices: ch.choices, answer: ch.answer,
solution: `$[\\quad]$ 안의 수를 $x$에 대입하여 부등식이 ${wantTrue ? '참이 되는' : '거짓이 되는'} 것은 ${cor}이다.`
};
}
});


T.push({
id: 'm2ineq05', gen(R) {
const start = R.pick([-2, -1, 0, 1, 5, 10]);
const len = R.pick([4, 5, 6]);
const dom = Array.from({ length: len }, (_, i) => start + i);
const mode = R.int(0, 2);
let ineq, sols = [];
for (let t = 0; t < 40; t++) {
const op = R.pick(OPS);
if (mode === 0) {
const a = R.pick([-5, -3, -2, 1, 2, 3, 5, 8]), b = R.nz(-6, 6);
const mid = dom[R.int(1, len - 2)];
const c = a * mid + b + R.pick([-1, 0, 1]);
ineq = `$${H.poly([[a, 'x'], [b, '']])} ${op} ${c}$`;
sols = dom.filter(x => chk(a * x + b, op, c));
} else if (mode === 1) {
const a = R.int(2, 5), c = a + R.pick([1, 2]), mid = dom[R.int(1, len - 2)];
const b = R.int(1, 9), d = a * mid + b - c * mid;
if (d === 0) continue;
ineq = `$${H.poly([[a, 'x'], [b, '']])} ${op} ${H.poly([[c, 'x'], [d, '']])}$`;
sols = dom.filter(x => chk(a * x + b, op, c * x + d));
} else {
const a = R.int(3, 7), k = R.int(2, 5);
if (a === k) continue;
const d = R.int(2, 6), mid = dom[R.int(1, len - 2)];
const b = a * mid - k * (mid - d);
if (b === 0) continue;
ineq = `$${H.poly([[a, 'x'], [-b, '']])} ${op} ${k}(x-${d})$`;
sols = dom.filter(x => chk(a * x - b, op, k * (x - d)));
}
if (sols.length >= 1 && sols.length <= len - 1) break;
}
const askType = R.int(0, 1);
const domStr = dom.map(x => `$${x}$`).join(', ');
if (askType === 0) {
return {
question: `$x$의 값이 ${domStr}일 때, 부등식 ${ineq}을 만족시키는 $x$의 개수를 구하세요.`,
answer: sols.length,
solution: `주어진 $x$의 값을 대입하여 참이 되는 해는 ${sols.map(x => `$${x}$`).join(', ')}이므로 모두 $${sols.length}$개이다.`
};
} else {
const sum = sols.reduce((s, v) => s + v, 0);
return {
question: `$x$의 값이 ${domStr}일 때, 부등식 ${ineq}의 모든 해의 합을 구하세요.`,
answer: sum,
solution: `주어진 $x$의 값을 대입하여 참이 되는 해는 ${sols.map(x => `$${x}$`).join(', ')}이므로 그 합은 $${sum}$이다.`
};
}
}
});


T.push({
id: 'm2ineq06', gen(R) {
const baseOp = R.pick(OPS);
const revOp = REV[baseOp];
const makeExpr = (isRev) => {
const k = isRev ? R.int(-9, -2) : R.int(2, 9);
const c = R.nz(-9, 9);
const form = R.int(0, 3);
const targetOp = isRev ? revOp : baseOp;
if (form === 0 && !isRev) return [`a${H.sign(c)}`, `b${H.sign(c)}`, targetOp];
if (form === 1) return [`a \\times ${H.par(k)}`, `b \\times ${H.par(k)}`, targetOp];
if (form === 2) return [`a \\div ${H.par(k)}`, `b \\div ${H.par(k)}`, targetOp];
return [`${k}a${H.sign(c)}`, `${k}b${H.sign(c)}`, targetOp];
};
const wantCorrect = R.int(0, 1) === 1;
const buildChoice = (isTrue) => {
const isRev = R.int(0, 1) === 1;
const [L, Rhs, trueOp] = makeExpr(isRev);
const shownOp = isTrue ? trueOp : REV[trueOp];
return `$${L} ${shownOp} ${Rhs}$`;
};
const cor = buildChoice(wantCorrect);
const wr = [];
while (wr.length < 6) wr.push(buildChoice(!wantCorrect));
const ch = H.choices(R, cor, wr);
return {
question: `$a ${baseOp} b$일 때, 다음 중 ${wantCorrect ? '옳은' : '옳지 않은'} 것을 고르세요.`,
choices: ch.choices, answer: ch.answer,
solution: `부등식의 양변에 음수를 곱하거나 음수로 나누면 부등호의 방향이 바뀌므로 ${wantCorrect ? '옳은' : '옳지 않은'} 것은 ${cor}이다.`
};
}
});


;


T.push({
id: 'm2ineq08', gen(R) {
const askNot = R.int(0, 1) === 1;
const makeLin = () => {
const a = R.nz(-6, 6), c = R.nz(-6, 6);
const ca = a === c ? a + 1 : c;
const b = R.nz(-9, 9), d = R.nz(-9, 9), op = R.pick(OPS);
return `$${H.poly([[a, 'x'], [b, '']])} ${op} ${H.poly([[ca, 'x'], [d, '']])}$`;
};
const makeNon = (i) => {
const a = R.int(1, 6), b = R.nz(-9, 9), d = R.nz(-9, 9), op = R.pick(OPS);
if (i % 3 === 0) return `$${H.poly([[a, 'x'], [b, '']])} ${op} ${H.poly([[a, 'x'], [d === b ? d + 1 : d, '']])}$`;
if (i % 3 === 1) return `$${H.poly([[a, 'x'], [b, '']])} = ${d}$`;
return `$x^{2}${H.sign(a)}x ${op} ${d}$`;
};
let cor, wr;
if (!askNot) {
cor = makeLin();
wr = [0, 1, 2, 3, 4].map(makeNon);
const ch = H.choices(R, cor, wr);
return {
question: '다음 중 일차부등식인 것을 고르세요.',
choices: ch.choices, answer: ch.answer,
solution: `우변의 모든 항을 좌변으로 이항하여 정리하였을 때 (일차식)$>0$, $<0$, $\\ge 0$, $\\le 0$ 꼴이 되는 것은 ${cor}이다.`
};
} else {
cor = makeNon(0);
wr = [0, 1, 2, 3, 4].map(makeLin);
const ch = H.choices(R, cor, wr);
return {
question: '다음 중 일차부등식이 아닌 것을 고르세요.',
choices: ch.choices, answer: ch.answer,
solution: `${cor}은 이항하여 정리하면 $x$항이 사라지므로 일차부등식이 아니다.`
};
}
}
});


T.push({
id: 'm2ineq09', gen(R) {
const useA = R.int(0, 3) === 0;
const op = R.pick(OPS);
if (useA) {
const c = R.int(2, 7), k = R.nz(-5, 5);
const a1 = c + 1;
const ineq = `$${a1}x ${op} ${k}a+${c}x$`;
const cor = `$x ${op} ${k}a$`;
const wr = [
`$x ${REV[op]} ${k}a$`, `$x ${op} ${-k}a$`, `$x ${REV[op]} ${-k}a$`,
`$x ${FLIP[op]} ${k}a$`
];
const ch = H.choices(R, cor, wr);
return {
question: `일차부등식 ${ineq}의 해를 고르세요. (단, $a$는 상수)`,
choices: ch.choices, answer: ch.answer,
solution: `$${c}x$를 좌변으로 이항하여 정리하면 ${cor}이다.`
};
}
const x0 = R.nz(-8, 8);
const a = R.nz(-7, 8), c = R.int(-5, 7);
const ca = a === c ? c + 2 : c;
const diff = a - ca;
const b = R.nz(-12, 12);
const d = diff * x0 + b;
const lhs = H.poly([[a, 'x'], [b, '']]);
const rhs = ca === 0 ? String(d) : H.poly([[ca, 'x'], [d, '']]);
const resOp = diff > 0 ? op : REV[op];
const cor = `$x ${resOp} ${x0}$`;
const wr = [
`$x ${REV[resOp]} ${x0}$`, `$x ${resOp} ${-x0}$`, `$x ${REV[resOp]} ${-x0}$`,
`$x ${FLIP[resOp]} ${x0}$`, `$x ${resOp} ${x0 + (x0 > 0 ? 2 : -2)}$`
];
const ch = H.choices(R, cor, wr);
return {
question: `일차부등식 $${lhs} ${op} ${rhs}$를 푸세요.`,
choices: ch.choices, answer: ch.answer,
solution: `$x$항은 좌변으로, 상수항은 우변으로 이항하여 정리하면 $${diff}x ${op} ${diff * x0}$이므로 해는 ${cor}이다.`
};
}
});


;


;


;


;


;

return { unit: 'm2_ineq', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2ineq01","m2ineq02","m2ineq03","m2ineq04","m2ineq05","m2ineq06","m2ineq08","m2ineq09"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

