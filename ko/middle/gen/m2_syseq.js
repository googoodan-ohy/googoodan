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

  T.push({
    id: 'x10m2syseq01',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const sc = R.pick([
          ['분짜리 음악', '곡', '분', 2, 8],
          ['점짜리 문제', '개', '점', 2, 6],
          ['원짜리 사탕', '개', '원', 300, 900],
          ['원짜리 연필', '자루', '원', 400, 1000]
        ]);
        const step = sc[3] >= 100 ? 100 : 1;
        const p1 = R.int(sc[3] / step, sc[4] / step - 1) * step;
        const p2 = R.int(p1 / step + 1, sc[4] / step) * step;
        const x0 = R.int(2, 7), y0 = R.int(2, 7);
        const totCnt = x0 + y0, totVal = p1 * x0 + p2 * y0;
        const askSum = R.int(0, 1) === 0;
        const ans = askSum ? totCnt + p1 + p2 : p1 + p2 - totCnt;
        const askExpr = askSum ? 'a+b+c' : 'b+c-a';
        const text = sc[2] === '분'
          ? `${p1}분짜리 음악 $x$곡과 ${p2}분짜리 음악 $y$곡을 합하여 총 ${totCnt}곡의 음악을 ${totVal}분 동안 들었습니다.`
          : sc[2] === '점'
          ? `시험에서 ${p1}점짜리 문제 $x$개와 ${p2}점짜리 문제 $y$개를 합하여 총 ${totCnt}개의 문제를 맞혀 ${totVal}점을 받았습니다.`
          : `${p1}${sc[0]} $x$${sc[1]}와 ${p2}${sc[0]} $y$${sc[1]}를 합하여 총 ${totCnt}${sc[1]}를 사고 ${totVal}원을 지불하였습니다.`;
        const question = `다음 문장을 $x$, $y$에 대한 연립방정식으로 나타내면 두 일차방정식 $x+y=a$와 $bx+cy=${totVal}$입니다. 상수 $a$, $b$, $c$에 대하여 $${askExpr}$의 값을 구하세요.\n${text}`;
        const solution = `전체 개수는 $${totCnt}$이므로 $x+y=${totCnt}$에서 $a=${totCnt}$이다. 또한 $${p1}x+${p2}y=${totVal}$에서 $b=${p1}$, $c=${p2}$이므로 $${askExpr}=${ans}$이다.`;
        return { question, answer: ans, solution };
      } else if (mode === 1) {
        const sc = R.pick([
          ['호랑이', '사자', '마리', '동물원에'],
          ['거북이', '토끼', '마리', '동물원에'],
          ['강아지', '고양이', '마리', '공원에'],
          ['사과', '배', '개', '바구니에']
        ]);
        const k = R.int(2, 5);
        const x0 = R.int(2, 6);
        const y0 = k * x0;
        const tot = x0 + y0;
        const ans = tot + k;
        const text = `${sc[3]} ${sc[0]} $x$${sc[2]}${H.josa(sc[2], '과와')} ${sc[1]} $y$${sc[2]}가 있습니다. ${sc[0]}${H.josa(sc[0], '과와')} ${sc[1]}의 수의 합은 ${tot}이고, ${sc[1]}의 수는 ${sc[0]}의 수의 ${k}배입니다.`;
        const question = `다음 문장을 미지수가 $2$개인 연립방정식으로 나타내면 두 일차방정식 $x+y=a$와 $y=bx$입니다. 상수 $a$, $b$에 대하여 $a+b$의 값을 구하세요.\n${text}`;
        const solution = `두 수의 합이 $${tot}$이므로 $x+y=${tot}$에서 $a=${tot}$이고, ${sc[1]}의 수가 ${sc[0]}의 수의 $${k}$배이므로 $y=${k}x$에서 $b=${k}$이다. 따라서 $a+b=${tot}+${k}=${ans}$이다.`;
        return { question, answer: ans, solution };
      } else {
        const sc = R.pick([
          ['남자 회원', '여자 회원', '명', '모임의 회원은 모두'],
          ['남학생', '여학생', '명', '동아리 학생은 모두'],
          ['어른', '학생', '명', '박물관에 입장한 사람은 모두']
        ]);
        const y0 = R.int(4, 12), diff = R.int(1, 7);
        const x0 = y0 + diff, tot = x0 + y0;
        const ans = tot + diff;
        const text = `${sc[0]}이 $x$${sc[2]}, ${sc[1]}이 $y$${sc[2]}입니다. ${sc[3]} ${tot}${sc[2]}이고, ${sc[0]}의 수가 ${sc[1]}의 수보다 ${diff}${sc[2]} 많습니다.`;
        const question = `다음 문장을 미지수가 $2$개인 연립방정식으로 나타내면 두 일차방정식 $x+y=a$와 $x-y=b$입니다. 상수 $a$, $b$에 대하여 $a+b$의 값을 구하세요.\n${text}`;
        const solution = `전체의 합이 $${tot}$이므로 $x+y=${tot}$에서 $a=${tot}$이고, 두 수의 차가 $${diff}$이므로 $x-y=${diff}$에서 $b=${diff}$이다. 따라서 $a+b=${tot}+${diff}=${ans}$이다.`;
        return { question, answer: ans, solution };
      }
    }
  });

  T.push({
    id: 'x10m2syseq02',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const pairs = [[1, 2], [1, 3], [1, 4], [2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 1], [3, 1], [4, 1], [3, 2], [5, 2]];
        const [a, b] = R.pick(pairs);
        const k = R.int(1, 5);
        const r1 = R.int(1, a), r2 = R.int(1, b);
        const c = k * a * b + b * r1 + a * r2 - a * b;
        const sols = [];
        for (let x = 1; a * x < c; x++) {
          if ((c - a * x) % b === 0) sols.push(`(${x}, ${(c - a * x) / b})`);
        }
        const eq = `${H.poly([[a, 'x'], [b, 'y']])}=${c}`;
        const ans = sols.length;
        const question = `$x$, $y$가 자연수일 때, 일차방정식 $${eq}$의 해인 순서쌍 $(x, y)$는 모두 몇 개인지 구하세요.`;
        const solution = `$x$, $y$가 자연수일 때, $${eq}$을 만족시키는 순서쌍 $(x, y)$는 $${sols.join(', ')}$으로 모두 $${ans}$개이다.`;
        return { question, answer: ans, solution };
      } else if (mode === 1) {
        const pairs = [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [3, 2], [5, 2], [4, 3], [5, 3], [5, 4], [2, 7], [7, 2]];
        const [a, b] = R.pick(pairs);
        const x0 = R.int(1, b), y0 = R.int(1, a);
        const c = a * x0 + b * y0;
        const eq = `${H.poly([[a, 'x'], [b, 'y']])}=${c}`;
        const askType = R.int(0, 2);
        const ans = askType === 0 ? x0 + y0 : askType === 1 ? 2 * x0 + y0 : x0 + 2 * y0;
        const askStr = askType === 0 ? 'x+y' : askType === 1 ? '2x+y' : 'x+2y';
        const question = `$x$, $y$가 자연수일 때, 일차방정식 $${eq}$을 만족시키는 $x$, $y$에 대하여 $${askStr}$의 값을 구하세요.`;
        const solution = `$x$, $y$가 자연수일 때 $${eq}$을 만족시키는 해는 $x=${x0}$, $y=${y0}$뿐이므로 $${askStr}=${ans}$이다.`;
        return { question, answer: ans, solution };
      } else {
        const pairs = [[1, 2], [1, 3], [2, 3], [3, 2], [2, 1], [3, 1], [1, 4], [4, 1], [2, 5], [5, 2]];
        const [a, b] = R.pick(pairs);
        const k = R.int(2, 4);
        const r1 = R.int(1, a), r2 = R.int(1, b);
        const c = k * a * b + b * r1 + a * r2 - a * b;
        const xs = [], ys = [], pairsStr = [];
        for (let x = 1; a * x < c; x++) {
          if ((c - a * x) % b === 0) {
            const y = (c - a * x) / b;
            xs.push(x); ys.push(y); pairsStr.push(`(${x}, ${y})`);
          }
        }
        const askX = R.int(0, 1) === 0;
        const target = askX ? 'x' : 'y';
        const arr = askX ? xs : ys;
        const ans = arr.reduce((s, v) => s + v, 0);
        const eq = `${H.poly([[a, 'x'], [b, 'y']])}=${c}`;
        const question = `$x$, $y$가 자연수일 때, 일차방정식 $${eq}$을 만족시키는 모든 $${target}$의 값의 합을 구하세요.`;
        const solution = `$x$, $y$가 자연수일 때 $${eq}$의 해 $(x, y)$는 $${pairsStr.join(', ')}$이다. 따라서 모든 $${target}$의 값의 합은 $${arr.join('+')}=${ans}$이다.`;
        return { question, answer: ans, solution };
      }
    }
  });

  T.push({
    id: 'x10m2syseq03',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const sc = R.pick([
          ['타조', 2, '말', 4, '마리', '다리 수의 합은'],
          ['닭', 2, '소', 4, '마리', '다리 수의 합은'],
          ['고양이', 4, '닭', 2, '마리', '다리 수의 합은'],
          ['세잎클로버', 3, '네잎클로버', 4, '개', '잎의 개수의 합은']
        ]);
        const x0 = R.int(3, 12), y0 = R.int(3, 12);
        const a = sc[1], b = sc[3], c = a * x0 + b * y0;
        const ans = a + b + c;
        const text = `${sc[0]} $x$${sc[4]}와 ${sc[2]} $y$${sc[4]}의 ${sc[5]} ${c}입니다.`;
        const question = `다음 문장을 미지수가 $2$개인 일차방정식 $ax+by=c$로 나타낼 때, 자연수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하세요. (단, $x$의 계수가 $a$, $y$의 계수가 $b$입니다.)\n${text}`;
        const solution = `주어진 문장을 일차방정식으로 나타내면 $${a}x+${b}y=${c}$이므로 $a=${a}$, $b=${b}$, $c=${c}$이다. 따라서 $a+b+c=${a}+${b}+${c}=${ans}$이다.`;
        return { question, answer: ans, solution };
      } else if (mode === 1) {
        const sc = R.pick([
          ['원짜리 동전', '개', '원', 100, 500],
          ['원짜리 아이스크림', '개', '원', 500, 800],
          ['원짜리 연필', '자루', '원', 400, 700],
          ['점짜리 문제', '개', '점', 3, 5]
        ]);
        const isMoney = sc[2] === '원';
        const a = isMoney ? R.pick([100, 200, 300, 400, 500]) : R.int(2, 4);
        const b = isMoney ? R.pick([600, 700, 800, 900, 1000]) : R.int(5, 8);
        const x0 = R.int(2, 8), y0 = R.int(2, 8);
        const c = a * x0 + b * y0;
        const correct = `$${a}x+${b}y=${c}$`;
        const wrongs = [
          `$${b}x+${a}y=${c}$`,
          `$x+y=${c}$`,
          `$${a}x-${b}y=${c}$`,
          `$${a + b}(x+y)=${c}$`,
          `$${a}x+${b}y=${a + b}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        const text = isMoney
          ? `${a}${sc[0]} $x$${sc[1]}와 ${b}${sc[0]} $y$${sc[1]}를 합하면 ${c}원입니다.`
          : `수학 시험에서 ${a}${sc[0]} $x$${sc[1]}와 ${b}${sc[0]} $y$${sc[1]}를 맞혀 ${c}점을 받았습니다.`;
        const question = `다음 문장을 미지수가 $2$개인 일차방정식으로 바르게 나타낸 것을 고르세요.\n${text}`;
        const solution = `${a}${sc[2]}짜리 $x$${sc[1]}와 ${b}${sc[2]}짜리 $y$${sc[1]}의 합이 ${c}${sc[2]}이므로 일차방정식으로 나타내면 $${a}x+${b}y=${c}$이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution };
      } else if (mode === 2) {
        const rel = R.pick(['삼촌', '고모', '이모', '어머니', '아버지']);
        const a = R.int(3, 5), d = R.int(2, 9);
        const isMore = R.int(0, 1) === 0;
        const b = isMore ? d : -d;
        const ans = a + b;
        const text = `${rel}의 나이 $x$살은 나의 나이 $y$살의 ${a}배보다 ${d}살 ${isMore ? '많습니다' : '적습니다'}.`;
        const question = `다음 문장을 일차방정식 $x=ay+b$로 나타낼 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하세요.\n${text}`;
        const eq = H.poly([[a, 'y'], [b, '']]);
        const solution = `주어진 문장을 식으로 나타내면 $x=${eq}$이므로 $a=${a}$, $b=${b}$이다. 따라서 $a+b=${a}+${H.par(b)}=${ans}$이다.`;
        return { question, answer: ans, solution };
      } else {
        const h = R.int(2, 9) * 2;
        const k = h / 2;
        const correct = `$y=${H.poly([[k, 'x']])}$`;
        const wrongs = [
          `$y=${h}x$`,
          `$y=x+${h}$`,
          `$y=x+${k}$`,
          `$x=${k}y$`,
          `$2x+y=${h}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        const text = `밑변의 길이가 $x$cm이고 높이가 ${h}cm인 삼각형의 넓이는 $y\\text{cm}^{2}$입니다.`.replace('\\text{cm}', 'cm');
        const question = `밑변의 길이가 $x$cm이고 높이가 ${h}cm인 삼각형의 넓이가 $y$제곱센티미터일 때, 이를 미지수가 $2$개인 일차방정식으로 바르게 나타낸 것을 고르세요.`;
        const solution = `(삼각형의 넓이)$=\\frac{1}{2}\\times$(밑변의 길이)$\\times$(높이)이므로 $y=\\frac{1}{2}\\times x\\times ${h}$에서 ${correct}이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution };
      }
    }
  });

  T.push({
    id: 'x10m2syseq04',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const x0 = R.nz(-5, 5), y0 = R.nz(-5, 5);
        const a = R.nz(-6, 6), b = R.nz(-6, 6);
        const c = a * x0 + b * y0;
        const findA = R.int(0, 1) === 0;
        const ans = findA ? a : b;
        const eq = findA
          ? `ax${b > 0 ? '+' : ''}${H.poly([[b, 'y']])}=${c}`
          : `${H.poly([[a, 'x']])}+ay=${c}`;
        const cond = R.int(0, 1) === 0
          ? `해가 $(${x0}, ${y0})$일 때`
          : `한 해가 $x=${x0}$, $y=${y0}$일 때`;
        const question = `미지수가 $2$개인 일차방정식 $${eq}$의 ${cond}, 상수 $a$의 값을 구하세요.`;
        const subEq = findA
          ? `${x0}a+${H.par(b * y0)}=${c}`
          : `${a * x0}+${H.par(y0)}a=${c}`;
        const solution = `$x=${x0}$, $y=${y0}$${H.josa(y0, '을를')} 주어진 방정식에 대입하면 $${subEq}$이므로 $a=${ans}$이다.`;
        return { question, answer: ans, solution };
      } else if (mode === 1) {
        const a = R.nz(-5, 5), b = R.nz(-5, 5);
        const x0 = R.nz(-5, 5), y0 = R.nz(-5, 5);
        const c = a * x0 + b * y0;
        const findY = R.int(0, 1) === 0;
        const ans = findY ? y0 : x0;
        const pairStr = findY ? `(${x0}, k)` : `(k, ${y0})`;
        const eq = `${H.poly([[a, 'x'], [b, 'y']])}=${c}`;
        const question = `일차방정식 $${eq}$의 한 해가 $${pairStr}$일 때, 상수 $k$의 값을 구하세요.`;
        const subStr = findY
          ? `${a * x0}+${H.par(b)}k=${c}`
          : `${a}k+${H.par(b * y0)}=${c}`;
        const solution = `주어진 방정식에 $x=${findY ? x0 : 'k'}$, $y=${findY ? 'k' : y0}$${H.josa(findY ? 'k' : y0, '을를')} 대입하면 $${subStr}$이므로 $k=${ans}$이다.`;
        return { question, answer: ans, solution };
      } else {
        const a = R.nz(-4, 4), b = R.nz(-4, 4);
        let m = R.nz(-3, 3), n = R.pick([1, -1, 2]);
        while (a * m + b * n === 0) {
          m = R.nz(-3, 3);
        }
        const k = R.nz(-5, 5);
        const coef = a * m + b * n;
        const c = coef * k;
        const eq = `${H.poly([[a, 'x'], [b, 'y']])}=${c}`;
        const mx = H.poly([[m, 'k']]), ny = H.poly([[n, 'k']]);
        const question = `일차방정식 $${eq}$의 한 해가 $(${mx}, ${ny})$일 때, 상수 $k$의 값을 구하세요.`;
        const solution = `$x=${mx}$, $y=${ny}$${H.josa(ny, '을를')} $${eq}$에 대입하면 $${coef}k=${c}$이므로 $k=${k}$이다.`;
        return { question, answer: k, solution };
      }
    }
  });

  ;

  T.push({
    id: 'x10m2syseq06',
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const x0 = R.nz(-4, 4), y0 = R.nz(-5, 5);
        const a1 = R.int(1, 3), b1 = R.nz(-3, 3);
        let a2 = R.int(1, 3), b2 = R.nz(-3, 3);
        while (a1 * b2 === a2 * b1) {
          b2 = R.nz(-4, 4);
        }
        const c1 = a1 * x0 + b1 * y0, c2 = a2 * x0 + b2 * y0;
        const eq1 = `${H.poly([[a1, 'x'], [b1, 'y']])}=${c1}`;
        const eq2 = `${H.poly([[a2, 'x'], [b2, 'y']])}=${c2}`;
        const correct = `$(${x0}, ${y0})$`;
        const wrongs = [
          `$(${y0}, ${x0})$`,
          `$(${-x0}, ${y0})$`,
          `$(${x0}, ${-y0})$`,
          `$(${x0 + 1}, ${y0 - 1})$`,
          `$(${x0 - 1}, ${y0 + 1})$`,
          `$(${x0 + 2}, ${y0})$`,
          `$(${x0}, ${y0 + 2})$`
        ];
        const ch = H.choices(R, correct, wrongs);
        const question = `다음 두 일차방정식을 모두 만족시키는 연립방정식의 해 $(x, y)$를 고르세요.\n$${eq1}$\n$${eq2}$`;
        const solution = `두 일차방정식에 $x=${x0}$, $y=${y0}$${H.josa(y0, '을를')} 각각 대입하면 두 등식이 모두 성립하므로 연립방정식의 해는 $(${x0}, ${y0})$이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution };
      } else {
        const x0 = R.int(1, 6), y0 = R.int(1, 6);
        const a1 = 1, b1 = R.int(1, 2);
        const a2 = R.int(2, 4), b2 = R.pick([1, 3]);
        const c1 = a1 * x0 + b1 * y0, c2 = a2 * x0 + b2 * y0;
        const eq1 = `${H.poly([[a1, 'x'], [b1, 'y']])}=${c1}`;
        const eq2 = `${H.poly([[a2, 'x'], [b2, 'y']])}=${c2}`;
        const askType = R.int(0, 2);
        const ans = askType === 0 ? x0 + y0 : askType === 1 ? x0 * y0 : 2 * x0 + y0;
        const askStr = askType === 0 ? 'x+y' : askType === 1 ? 'xy' : '2x+y';
        const question = `$x$, $y$가 자연수일 때, 두 일차방정식 $${eq1}$과 $${eq2}$의 공통인 해 $(x, y)$에 대하여 $${askStr}$의 값을 구하세요.`;
        const solution = `$x$, $y$가 자연수일 때 두 일차방정식 $${eq1}$과 $${eq2}$를 동시에 만족시키는 해는 $x=${x0}$, $y=${y0}$이다. 따라서 $${askStr}=${ans}$이다.`;
        return { question, answer: ans, solution };
      }
    }
  });

  T.push({
    id: 'x10m2syseq07',
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const x0 = R.nz(-4, 4), y0 = R.nz(-4, 4);
        const a = R.nz(-5, 5), b = R.nz(-5, 5);
        const c = a * x0 + b * y0;
        const correct = `$${H.poly([[a, 'x'], [b, 'y']])}=${c}$`;
        const wrongs = [];
        const deltas = [1, -1, 2, -2, 3, -3, 4];
        for (const d of deltas) {
          const a2 = a + (d % 2 === 0 ? 1 : 0);
          const b2 = b + (d % 3 === 0 ? -1 : 1);
          const eqW = `$${H.poly([[a2 || 1, 'x'], [b2 || -1, 'y']])}=${(a2 || 1) * x0 + (b2 || -1) * y0 + d}$`;
          wrongs.push(eqW);
        }
        const ch = H.choices(R, correct, wrongs);
        const question = `다음 일차방정식 중 순서쌍 $(${x0}, ${y0})$${H.josa(y0, '을를')} 해로 갖는 것을 고르세요.`;
        const solution = `$x=${x0}$, $y=${y0}$${H.josa(y0, '을를')} ${correct}에 대입하면 $${a}\\times ${H.par(x0)}+${H.par(b)}\\times ${H.par(y0)}=${c}$이 되어 등식이 성립한다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution };
      } else {
        const a = R.nz(-5, 5), b = R.nz(-5, 5);
        const x0 = R.nz(-4, 4), y0 = R.nz(-4, 4);
        const c = a * x0 + b * y0;
        const eq = `${H.poly([[a, 'x'], [b, 'y']])}=${c}`;
        const correct = `$(${x0}, ${y0})$`;
        const wrongs = [
          `$(${x0 + 1}, ${y0})$`,
          `$(${x0}, ${y0 + 1})$`,
          `$(${x0 - 1}, ${y0})$`,
          `$(${x0}, ${y0 - 1})$`,
          `$(${x0 + 1}, ${y0 + (a === -b ? 2 : 1)})$`,
          `$(${x0 - 2}, ${y0})$`
        ];
        const ch = H.choices(R, correct, wrongs);
        const question = `다음 순서쌍 $(x, y)$ 중 일차방정식 $${eq}$에 대입하였을 때 등식이 성립하는 것을 고르세요.`;
        const solution = `일차방정식 $${eq}$에 $x=${x0}$, $y=${y0}$${H.josa(y0, '을를')} 대입하면 좌변과 우변이 모두 $${c}$이 되어 등식이 성립한다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution };
      }
    }
  });

  T.push({
    id: 'x10m2syseq08',
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const x0 = R.int(1, 5), y0 = R.int(1, 5);
        const a = R.int(1, 3), b = R.int(1, 3);
        const c = a * x0 + b * y0;
        const d = R.nz(-3, 3), e = R.nz(-3, 3);
        const k = d * x0 + e * y0;
        const eq1 = `${H.poly([[a, 'x'], [b, 'y']])}=${c}`;
        const eq2 = `${H.poly([[d, 'x'], [e, 'y']])}=k`;
        const question = `순서쌍 $(${x0}, a)$가 두 일차방정식 $${eq1}$과 $${eq2}$의 공통인 해일 때, 상수 $a$, $k$에 대하여 $a+k$의 값을 구하세요.`;
        const solution = `$x=${x0}$, $y=a$를 $${eq1}$에 대입하면 $${a * x0}+${b === 1 ? '' : b}a=${c}$에서 $a=${y0}$이다. 이제 $x=${x0}$, $y=${y0}$${H.josa(y0, '을를')} $${eq2}$에 대입하면 $k=${k}$이므로 $a+k=${y0}+${H.par(k)}=${y0 + k}$이다.`;
        return { question, answer: y0 + k, solution };
      } else {
        const x0 = R.nz(-4, 4), y0 = R.nz(-4, 4);
        const a = R.nz(-4, 4), b = R.nz(-4, 4);
        const m = a * x0 + b * y0;
        const p = R.nz(-4, 4), q = R.nz(-4, 4);
        const n = p * x0 + q * y0;
        const eq1 = `${H.poly([[a, 'x'], [b, 'y']])}=m`;
        const eq2 = `${H.poly([[p, 'x'], [q, 'y']])}=n`;
        const askSum = R.int(0, 1) === 0;
        const ans = askSum ? m + n : m - n;
        const askStr = askSum ? 'm+n' : 'm-n';
        const question = `$x=${x0}$, $y=${y0}$이 두 일차방정식 $${eq1}$과 $${eq2}$을 모두 만족시킬 때, 상수 $m$, $n$에 대하여 $${askStr}$의 값을 구하세요.`;
        const solution = `$x=${x0}$, $y=${y0}$${H.josa(y0, '을를')} 두 방정식에 각각 대입하면 $m=${m}$, $n=${n}$이다. 따라서 $${askStr}=${ans}$이다.`;
        return { question, answer: ans, solution };
      }
    }
  });

  return {
    unit: 'm2_syseq',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["x10m2syseq01","x10m2syseq02","x10m2syseq03","x10m2syseq04","x10m2syseq06","x10m2syseq07","x10m2syseq08"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const SC_CNT = [
    ['타조','말','마리','다리 수',2,4],[ '닭','소','마리','다리 수',2,4],['오리','돼지','마리','다리 수',2,4],
    ['고양이','닭','마리','다리 수',4,2],['토끼','참새','마리','다리 수',4,2],['거미','무당벌레','마리','다리 수',8,6],
    ['세잎클로버','네잎클로버','개','잎의 개수',3,4],['삼각형','사각형','개','꼭짓점의 개수',3,4],
    ['오각형','육각형','개','변의 개수',5,6],['자전거','사륜차','대','바퀴 수',2,4],
    ['세발자전거','두발자전거','대','바퀴 수',3,2],['문어','오징어','마리','다리 수',8,10],
    ['개미','거미','마리','다리 수',6,8],['강아지','병아리','마리','다리 수',4,2],
    ['사슴','학','마리','다리 수',4,2],['양','오리','마리','다리 수',4,2],
    ['삼발이 의자','네발 의자','개','다리 수',3,4],['오각기둥','사각기둥','개','밑면의 변의 수의 합',10,8],
    ['정삼각형','정오각형','개','변의 수의 합',3,5],['정사각형','정육각형','개','꼭짓점의 수의 합',4,6],
    ['3인용 텐트','4인용 텐트','동','수용 인원',3,4],['2인용 보트','5인용 보트','척','탑승 인원',2,5],
    ['6개들이 상자','8개들이 상자','상자','과일 개수',6,8],['4개들이 묶음','10개들이 묶음','묶음','공책 권수',4,10],
    ['5송이 꽃다발','7송이 꽃다발','개','꽃 송이 수',5,7],['3권 세트','5권 세트','세트','책 권수',3,5],
    ['2L 물통','5L 물통','개','물의 양',2,5],['3kg 상자','5kg 상자','개','무게의 합',3,5],
    ['4점짜리 카드','6점짜리 카드','장','점수의 합',4,6],['5칸짜리 기차','8칸짜리 기차','대','객차 칸수',5,8]
  ];
  const SC_PAY = [
    ['100원짜리 동전','500원짜리 동전','개',100,500],['10원짜리 동전','100원짜리 동전','개',10,100],
    ['50원짜리 동전','100원짜리 동전','개',50,100],['500원짜리 아이스크림','800원짜리 음료수','개',500,800],
    ['3000원인 튀김','3500원인 떡볶이','인분',3000,3500],['500원짜리 연필','800원짜리 볼펜','자루',500,800],
    ['1000원짜리 아이스크림','700원짜리 과자','개',1000,700],['300원짜리 사탕','1200원짜리 초콜릿','개',300,1200],
    ['400원짜리 지우개','900원짜리 형광펜','개',400,900],['600원짜리 공책','1500원짜리 파일','개',600,1500],
    ['2000원짜리 김밥','4500원짜리 라면','인분',2000,4500],['1200원짜리 빵','1500원짜리 우유','개',1200,1500],
    ['800원짜리 사과','1200원짜리 배','개',800,1200],['500원짜리 귤','2000원짜리 망고','개',500,2000],
    ['700원짜리 우표','1000원짜리 엽서','장',700,1000],['1500원짜리 양말','2500원짜리 손수건','장',1500,2500],
    ['2500원짜리 아메리카노','3500원짜리 라떼','잔',2500,3500],['4000원짜리 샌드위치','3000원짜리 주스','개',4000,3000],
    ['1000원짜리 색종이','1800원짜리 풀','개',1000,1800],['900원짜리 도화지','600원짜리 먹지','장',900,600],
    ['1300원짜리 주먹밥','2200원짜리 컵라면','개',1300,2200],['3000원짜리 장미','2000원짜리 카네이션','송이',3000,2000],
    ['5000원짜리 어린이표','8000원짜리 어른표','장',5000,8000],['1100원짜리 요구르트','1600원짜리 치즈','개',1100,1600],
    ['200원짜리 구슬','500원짜리 딱지','개',200,500],['1400원짜리 자','2100원짜리 각도기','개',1400,2100],
    ['3200원짜리 햄버거','1800원짜리 감자튀김','개',3200,1800],['2400원짜리 도넛','1600원짜리 핫도그','개',2400,1600],
    ['4500원짜리 퍼즐','6000원짜리 보드게임','개',4500,6000],['7000원짜리 소설책','9000원짜리 만화책','권',7000,9000]
  ];
  const SC_PT = [
    ['수학 시험','문제','문제','개','점',4,5],['수학 시험','문제','문제','개','점',4,7],
    ['농구 경기','3점 슛','1점짜리 자유투','개','점',3,1],['퀴즈 대회','기본 문제','심화 문제','문제','점',2,3],
    ['야구 경기','정훈이가 홈런','기준이가 홈런','번','번',1,1],['축구 경기','승준이가 골','지석이가 골','골','골',1,1],
    ['양궁 경기','안쪽 과녁','바깥 과녁','발','점',10,8],['다트 게임','빨간 영역','파란 영역','번','점',5,3],
    ['배구 경기','공격 득점','블로킹 득점','번','점',1,1],['영어 단어 시험','짧은 단어','긴 단어','개','점',2,4],
    ['과학 시험','객관식','서술형','문제','점',3,5],['국어 시험','일반 문항','고난도 문항','개','점',3,4],
    ['사격 경기','중앙 과녁','주변 과녁','발','점',5,2],['볼링 게임','스트라이크','스페어','번','점',10,7],
    ['탁구 시합','포핸드 득점','백핸드 득점','번','점',1,1],['배드민턴 경기','스매시 득점','드롭샷 득점','번','점',1,1],
    ['역사 퀴즈','초급 문제','고급 문제','개','점',3,6],['상식 퀴즈','O, X 문제','단답형 문제','개','점',2,5],
    ['게임 대회','작은 별','큰 별','개','점',10,25],['보물찾기','파란 종이','노란 종이','장','점',3,7],
    ['독서 마라톤','짧은 동화','긴 소설','권','점',2,5],['환경 캠페인','플라스틱 병','유리병','개','점',1,3],
    ['체육 대회','줄넘기 성공','훌라후프 성공','회','점',2,3],['음악 퀴즈','가사 맞히기','제목 맞히기','번','점',4,3],
    ['미술 대회','스케치 과제','채색 과제','개','점',5,8],['코딩 대회','기초 과제','응용 과제','개','점',10,15],
    ['바둑 대회','예선 승리','본선 승리','번','점',3,5],['태권도 경기','몸통 공격','머리 공격','회','점',2,3],
    ['펜싱 시합','민수가 득점','현우가 득점','번','점',1,1],['핸드볼 경기','전반전 골','후반전 골','골','골',1,1]
  ];
  const SC_REL = [
    ['삼촌','나','나이','살'],['어머니','나','나이','살'],['아버지','동생','나이','살'],['이모','조카','나이','살'],
    ['할아버지','손자','나이','살'],['할머니','손녀','나이','살'],['고모','나','나이','살'],['외삼촌','동생','나이','살'],
    ['큰형','막내','나이','살'],['언니','여동생','나이','살'],['선생님','학생','나이','살'],['코치님','선수','나이','살'],
    ['큰 나무','묘목','높이','m'],['건물','가로등','높이','m'],['탑','비석','높이','m'],['폭포','바위','높이','m'],
    ['대형 버스','승용차','길이','m'],['기차','화물차','길이','m'],['고래','돌고래','몸길이','m'],['악어','도마뱀','몸길이','cm'],
    ['수박','참외','무게','g'],['호박','사과','무게','g'],['쌀자루','밀가루 봉지','무게','kg'],['큰 상자','작은 상자','무게','kg'],
    ['강당','교실','넓이','m^{2}'],['운동장','텃밭','넓이','m^{2}'],['공원','정원','넓이','m^{2}'],['거실','작은방','넓이','m^{2}'],
    ['긴 끈','짧은 끈','길이','cm'],['큰 막대','작은 막대','길이','cm']
  ];
  const SC_SYS1 = [
    ['점심시간마다','분짜리 음악','분짜리 음악','곡','분',4,7],['방송반에서','분짜리 노래','분짜리 노래','곡','분',2,3],
    ['음악회에서','분짜리 연주곡','분짜리 연주곡','곡','분',3,5],['라디오에서','분짜리 광고','분짜리 노래','개','분',1,4],
    ['박물관에','어른','학생','명','원',1500,700],['미술관에','성인','청소년','명','원',2000,1000],
    ['전시회에','어른','어린이','명','원',3000,1500],['동물원에','어른','어린이','명','원',4000,2000],
    ['식물원에','성인','학생','명','원',2500,1200],['과학관에','어른','청소년','명','원',3500,1500],
    ['고궁에','성인','어린이','명','원',1000,500],['수목원에','어른','학생','명','원',3000,2000],
    ['문구점에서','원짜리 볼펜','원짜리 연필','자루','원',800,500],['과일 가게에서','원짜리 사과','원짜리 귤','개','원',1200,400],
    ['빵집에서','원짜리 단팥빵','원짜리 소보로빵','개','원',1500,1200],['분식집에서','원짜리 김밥','원짜리 만두','인분','원',2500,3000],
    ['꽃집에서','원짜리 장미','원짜리 백합','송이','원',1500,2500],['서점에서','원짜리 공책','원짜리 수첩','권','원',1000,600],
    ['마트에서','원짜리 우유','원짜리 주스','개','원',900,1100],['편의점에서','원짜리 사탕','원짜리 젤리','개','원',300,700],
    ['체육관에서','kg짜리 아령','kg짜리 아령','개','kg',2,5],['창고에서','kg짜리 상자','kg짜리 상자','개','kg',3,7],
    ['택배차에','kg짜리 소포','kg짜리 소포','개','kg',4,6],['과수원에서','kg짜리 사과 상자','kg짜리 배 상자','상자','kg',5,10],
    ['캠핑장에','인용 텐트','인용 텐트','동','명',3,5],['수련원에','인실 방','인실 방','개','명',4,6],
    ['유람선에','인용 탁자','인용 탁자','개','명',2,6],['식당에','인용 식탁','인용 식탁','개','명',4,8],
    ['공방에서','cm짜리 리본','cm짜리 리본','개','cm',15,25],['목공소에서','cm짜리 나무판','cm짜리 나무판','개','cm',20,35]
  ];
  const SC_SYS2 = [
    ['동물원에','호랑이','사자','마리'],['동물원에','거북이','토끼','마리'],['공원에','강아지','고양이','마리'],
    ['목장에','양','염소','마리'],['연못에','잉어','붕어','마리'],['농장에','닭','오리','마리'],
    ['수족관에','열대어','금붕어','마리'],['숲속에','다람쥐','청설모','마리'],['초원에','얼룩말','기린','마리'],
    ['모임에','남자 회원','여자 회원','명'],['동아리에','남학생','여학생','명'],['합창단에','1학년','2학년','명'],
    ['봉사단에','어른','학생','명'],['캠프에','초등학생','중학생','명'],['버스에','어른','어린이','명'],
    ['도서관에','소설책','과학책','권'],['책꽂이에','만화책','위인전','권'],['교실에','국어책','수학책','권'],
    ['바구니에','사과','배','개'],['상자에','귤','감','개'],['접시에','딸기','포도','알'],
    ['필통에','연필','볼펜','자루'],['문구함에','지우개','딱풀','개'],['서랍에','공책','수첩','권'],
    ['주차장에','승용차','트럭','대'],['자전거 보관소에','두발자전거','세발자전거','대'],['항구에','여객선','화물선','척'],
    ['화단에','장미','튤립','송이'],['정원에','소나무','단풍나무','그루'],['꽃병에','백합','프리지어','송이']
  ];


  T.push({
    id: 'm2syseq01', gen(R) {
      const a = R.int(2, 9), b = R.int(2, 9), c = R.int(1, 15), d = R.int(2, 7);
      const goods = [
        `x+\\frac{y}{${d}}+${c}=0`, `${a}x=${b}y-${c}`, `${a}x+${b}y=0`, `${a}x-${d}y^{2}=x-${d}y^{2}+${c}`,
        `\\frac{x}{${d}}-y+${c}=0`, `${a}x-${b}y=${c}`, `y=${a}x+${c}`, `\\frac{x}{${a}}+\\frac{y}{${b}}=1`
      ];
      const bads = [
        `xy-${a}y=${c}`, `y\\left(x-${a}\\right)=xy-x`, `\\frac{${c}}{x}-${a}y-${b}=0`, `x^{2}-${2*a}x+${a*a}=0`,
        `xy+${a}y=${c}`, `x^{2}-${a}y=${c}`, `${a}x+${c}=0`, `${a}x+${b}y`, `${a}x+y=${a}x-${c}`, `\\frac{${a}}{x}+\\frac{${b}}{y}=1`
      ];
      const askNot = R.int(0, 1) === 1;
      let correct, wrongs, qText, solText;
      if (!askNot) {
        correct = '$' + R.pick(goods) + '$';
        wrongs = R.sample(bads, 4).map(s => '$' + s + '$');
        qText = '다음 중 미지수가 $2$개인 일차방정식을 고르세요.';
        solText = `식을 정리하였을 때 $\\left($일차식$\\right)=0$ 꼴이고 미지수가 $2$개인 것은 ${correct}이다.`;
      } else {
        correct = '$' + R.pick(bads) + '$';
        wrongs = R.sample(goods, 4).map(s => '$' + s + '$');
        qText = '다음 중 미지수가 $2$개인 일차방정식이 아닌 것을 고르세요.';
        solText = `${correct}은 정리하였을 때 미지수가 $2$개인 일차방정식이 아니다.`;
      }
      const ch = H.choices(R, correct, wrongs);
      return { question: qText, choices: ch.choices, answer: ch.answer, solution: solText };
    }
  });


  T.push({
    id: 'm2syseq02', gen(R) {
      const mode = R.int(0, 1);
      let scene, a, b, c, msg;
      if (mode === 0) {
        const s = R.pick(SC_CNT); scene = s[0] + '_' + s[1];
        a = s[4]; b = s[5];
        const x0 = R.int(2, 9), y0 = R.int(2, 9);
        c = a * x0 + b * y0;
        msg = `${s[0]} $x$${s[2]}${H.josa(s[2],'과와')} ${s[1]} $y$${s[2]}의 ${s[3]}의 합은 $${c}$이다.`;
      } else {
        const s = R.pick(SC_PAY); scene = s[0] + '_' + s[1];
        a = s[3]; b = s[4];
        const x0 = R.int(2, 8), y0 = R.int(2, 8);
        c = a * x0 + b * y0;
        msg = `${s[0]} $x$${s[2]}${H.josa(s[2],'과와')} ${s[1]} $y$${s[2]}${H.josa(s[2],'을를')} 사고 $${c}$원을 지불하였다.`;
      }
      const correct = `$${H.poly([[a,'x'],[b,'y']])}=${c}$`;
      const wrongs = [
        `$${H.poly([[b,'x'],[a,'y']])}=${c}$`,
        `$${H.poly([[a,'x'],[-b,'y']])}=${c}$`,
        `$x+y=${c}$`,
        `$${a+b}xy=${c}$`,
        `$${H.poly([[a,'x'],[b,'y']])}=${c + a}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 문장을 미지수가 $2$개인 일차방정식으로 바르게 나타낸 것을 고르세요.\n${msg}`,
        choices: ch.choices, answer: ch.answer,
        solution: `주어진 조건을 식으로 나타내면 ${correct}이다.`,
        scene
      };
    }
  });


  T.push({
    id: 'm2syseq03', gen(R) {
      const mode = R.int(0, 2);
      let scene, correct, wrongs, msg;
      if (mode === 0) {
        const s = R.pick(SC_PT); scene = s[0] + '_' + s[1];
        const a = s[5], b = s[6], v1 = R.pick([['x','y'],['a','b']]);
        const x0 = R.int(2, 9), y0 = R.int(2, 9), c = a * x0 + b * y0;
        const p1 = a === 1 ? s[1] : `${a}${s[4]}짜리 ${s[1]}`;
        const p2 = b === 1 ? s[2] : `${b}${s[4]}짜리 ${s[2]}`;
        msg = `${s[0]}에서 ${p1} $${v1[0]}$${s[3]}${H.josa(s[3],'과와')} ${p2} $${v1[1]}$${s[3]}${H.josa(s[3],'을를')} 성공하여 모두 $${c}$${s[4]}${H.josa(s[4],'을를')} 얻었다.`;
        correct = `$${H.poly([[a,v1[0]],[b,v1[1]]])}=${c}$`;
        wrongs = [
          `$${H.poly([[a,v1[0]],[-b,v1[1]]])}=${c}$`,
          `$${H.poly([[b,v1[0]],[a,v1[1]]])}=${c + 2}$`,
          `$${v1[0]}+${v1[1]}=${c + a}$`,
          `$${a+b}${v1[0]}${v1[1]}=${c}$`
        ];
      } else if (mode === 1) {
        const s = R.pick(SC_REL); scene = s[0] + '_' + s[1];
        const k = R.int(2, 6), d = R.int(1, 9), more = R.int(0, 1) === 1;
        const word = s[2] === '나이' ? (more ? '많다' : '적다') : (more ? '크다' : '작다');
        msg = `${s[0]}의 ${s[2]} $x$${s[3]}${H.josa(s[3],'은는')} ${s[1]}의 ${s[2]} $y$${s[3]}의 $${k}$배보다 $${d}$${s[3]} ${word}.`;
        correct = `$x=${k}y${more ? '+' : '-'}${d}$`;
        wrongs = [
          `$x=${k}y${more ? '-' : '+'}${d}$`,
          `$y=${k}x${more ? '+' : '-'}${d}$`,
          `$y=${k}x${more ? '-' : '+'}${d}$`,
          `$x=${d}y${more ? '+' : '-'}${k}$`
        ];
      } else {
        const h = R.int(2, 9) * 2; scene = '삼각형넓이_' + h;
        msg = `밑변의 길이가 $x$ cm이고 높이가 $${h}$ cm인 삼각형의 넓이는 $y$ $\\text{cm}^{2}$이다.`.replace('\\text{cm}^{2}', 'cm$^{2}$');
        msg = `밑변의 길이가 $x$ cm이고 높이가 $${h}$ cm인 삼각형의 넓이는 $y$ 제곱센티미터이다.`;
        correct = `$y=${h/2}x$`;
        wrongs = [`$y=${h}x$`, `$y=${2*h}x$`, `$x=${h/2}y$`, `$x+y=${h}$`];
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 문장을 미지수가 $2$개인 일차방정식으로 바르게 나타낸 것을 고르세요.\n${msg}`,
        choices: ch.choices, answer: ch.answer,
        solution: `주어진 문장의 관계를 등식으로 나타내면 ${correct}이다.`,
        scene
      };
    }
  });


  T.push({
    id: 'm2syseq04', gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const x0 = R.nz(-5, 5), y0 = R.nz(-5, 5);
        const a = R.nz(-5, 6), b = R.nz(-5, 6), c = a * x0 + b * y0;
        const eq = `${H.poly([[a,'x'],[b,'y']])}=${c}`;
        const correct = `$\\left(${x0}, ${y0}\\right)$`;
        const wrongs = [];
        for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[2,-1]]) {
          const wx = x0 + dx, wy = y0 + dy;
          if (a * wx + b * wy !== c) wrongs.push(`$\\left(${wx}, ${wy}\\right)$`);
        }
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 순서쌍 $\\left(x, y\\right)$ 중 일차방정식 $${eq}$의 해인 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `일차방정식 $${eq}$에 $x=${x0}$, $y=${y0}$${H.josa(y0,'을를')} 대입하면 등식이 성립하므로 해는 ${correct}이다.`
        };
      } else {
        const a = R.nz(-5, 6), b = R.nz(-5, 6);
        const pts = [[R.nz(-4,4), R.nz(-4,4)]];
        while (pts.length < 5) {
          const p = [R.nz(-5,5), R.nz(-5,5)];
          if (!pts.some(q => a*(q[0]-p[0]) + b*(q[1]-p[1]) === 0)) pts.push(p);
        }
        const c = a * pts[0][0] + b * pts[0][1];
        const eq = `${H.poly([[a,'x'],[b,'y']])}=${c}`;
        const correct = `$\\left(${pts[0][0]}, ${pts[0][1]}\\right)$`;
        const wrongs = pts.slice(1).map(p => `$\\left(${p[0]}, ${p[1]}\\right)$`);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 중 순서쌍을 일차방정식 $${eq}$에 대입하였을 때 등식이 참이 되는 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `${correct}${H.josa(pts[0][1],'을를')} $${eq}$에 대입하면 $${a}\\times${H.par(pts[0][0])}${H.sign(b)}\\times${H.par(pts[0][1])}=${c}$이므로 등식이 성립한다.`
        };
      }
    }
  });


  T.push({
    id: 'm2syseq05', gen(R) {
      const pairs = [[1,2],[1,3],[1,4],[1,5],[2,1],[3,1],[4,1],[5,1],[2,3],[3,2],[2,5],[5,2],[3,4],[4,3],[2,7],[3,5]];
      const [a, b] = R.pick(pairs);
      const cnt = R.int(1, 5);
      const x1 = R.int(1, b), y1 = R.int(1, a);
      const c = a * x1 + b * y1 + a * b * (cnt - 1);
      const sols = [];
      for (let x = 1; a * x < c; x++) {
        if ((c - a * x) % b === 0) sols.push([x, (c - a * x) / b]);
      }
      const eq = `${H.poly([[a,'x'],[b,'y']])}=${c}`;
      const mode = R.int(0, 1);
      if (mode === 0 || sols.length !== 1) {
        const listTex = sols.map(p => `$\\left(${p[0]}, ${p[1]}\\right)$`).join(', ');
        return {
          question: `$x$, $y$가 자연수일 때, 일차방정식 $${eq}$의 해의 개수를 구하세요.`,
          answer: sols.length,
          solution: `$x$, $y$가 자연수일 때 $${eq}$을 만족시키는 순서쌍 $\\left(x, y\\right)$는 ${listTex}이므로 모두 $${sols.length}$개이다.`
        };
      } else {
        const [sx, sy] = sols[0];
        const correct = `$\\left(${sx}, ${sy}\\right)$`;
        const wrongs = [
          `$\\left(${sy}, ${sx}\\right)$`,
          `$\\left(${sx+1}, ${sy}\\right)$`,
          `$\\left(${sx}, ${sy+1}\\right)$`,
          `$\\left(${sx+b}, ${sy+a}\\right)$`,
          `$\\left(${sx+2}, ${sy+1}\\right)$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `$x$, $y$가 자연수일 때, 일차방정식 $${eq}$의 해를 순서쌍 $\\left(x, y\\right)$로 바르게 나타낸 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$x$, $y$에 자연수를 차례로 대입하면 해는 ${correct}이다.`
        };
      }
    }
  });


  T.push({
    id: 'm2syseq06', gen(R) {
      const form = R.int(0, 2);
      const x0 = R.nz(-5, 6), y0 = R.nz(-5, 6), ans = R.nz(-8, 8);
      const givePair = R.int(0, 1) === 1;
      const cond = givePair ? `한 해가 $\\left(${x0}, ${y0}\\right)$일 때` : `한 해가 $x=${x0}$, $y=${y0}$일 때`;
      let eq, vName = R.pick(['a', 'b', 'k']);
      if (form === 0) {
        const b = R.nz(-6, 6), c = ans * x0 + b * y0;
        eq = `${vName}x${H.sign(b === 1 ? '' : b === -1 ? '-' : b)}y=${c}`;
        eq = `${vName}x${b === 1 ? '+y' : b === -1 ? '-y' : H.sign(b) + 'y'}=${c}`;
      } else if (form === 1) {
        const a = R.nz(-6, 6), c = a * x0 + ans * y0;
        eq = `${a === 1 ? 'x' : a === -1 ? '-x' : a + 'x'}+${vName}y=${c}`;
      } else {
        const a = R.nz(-6, 6), b = R.nz(-6, 6);

        const realAns = -(a * x0 + b * y0);
        eq = `${H.poly([[a,'x'],[b,'y']])}+${vName}=0`;
        return {
          question: `일차방정식 $${eq}$의 ${cond}, 상수 $${vName}$의 값을 구하세요.`,
          answer: realAns,
          solution: `$x=${x0}$, $y=${y0}$${H.josa(y0,'을를')} 대입하면 $${a}\\times${H.par(x0)}${H.sign(b)}\\times${H.par(y0)}+${vName}=0$이므로 $${vName}=${realAns}$이다.`
        };
      }
      return {
        question: `일차방정식 $${eq}$의 ${cond}, 상수 $${vName}$의 값을 구하세요.`,
        answer: ans,
        solution: `주어진 방정식에 $x=${x0}$, $y=${y0}$${H.josa(y0,'을를')} 대입하여 풀면 $${vName}=${ans}$이다.`
      };
    }
  });


  T.push({
    id: 'm2syseq07', gen(R) {
      const mode = R.int(0, 1);
      const vName = R.pick(['a', 'k']);
      const ans = R.nz(-6, 6);
      if (mode === 0) {
        const a = R.nz(-5, 6), b = R.nz(-5, 6), known = R.nz(-6, 6);
        const isXKnown = R.int(0, 1) === 1;
        const x0 = isXKnown ? known : ans, y0 = isXKnown ? ans : known;
        const c = a * x0 + b * y0;
        const eq = `${H.poly([[a,'x'],[b,'y']])}=${c}`;
        const pair = isXKnown ? `\\left(${known}, ${vName}\\right)` : `\\left(${vName}, ${known}\\right)`;
        return {
          question: `일차방정식 $${eq}$의 한 해가 $${pair}$일 때, 상수 $${vName}$의 값을 구하세요.`,
          answer: ans,
          solution: `일차방정식 $${eq}$에 $x=${isXKnown ? known : vName}$, $y=${isXKnown ? vName : known}$${H.josa(isXKnown ? vName : known,'을를')} 대입하면 $${vName}=${ans}$이다.`
        };
      } else {
        const m = R.nz(-3, 4), n = R.pick([1, -1, 2]);
        let a = R.nz(-5, 6), b = R.nz(-5, 6);
        if (a * m + b * n === 0) a += 1;
        const x0 = m * ans, y0 = n * ans, c = a * x0 + b * y0;
        const eq = `${H.poly([[a,'x'],[b,'y']])}=${c}`;
        const px = H.poly([[m, vName]]), py = H.poly([[n, vName]]);
        return {
          question: `일차방정식 $${eq}$의 한 해가 $\\left(${px}, ${py}\\right)$일 때, 상수 $${vName}$의 값을 구하세요.`,
          answer: ans,
          solution: `$x=${px}$, $y=${py}$${H.josa(py,'을를')} 대입하면 $${a * m + b * n}${vName}=${c}$이므로 $${vName}=${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'm2syseq08', gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const s = R.pick(SC_SYS1), scene = s[0] + '_' + s[1];
        const p1 = s[5], p2 = s[6], x0 = R.int(3, 9), y0 = R.int(3, 9);
        const totCnt = x0 + y0, totVal = p1 * x0 + p2 * y0;
        const t1 = /^\d/.test(s[1]) ? s[1] : `${p1}${s[4]}인 ${s[1]}`;
        const t2 = /^\d/.test(s[2]) ? s[2] : `${p2}${s[4]}인 ${s[2]}`;
        const label1 = `${p1}${s[1].startsWith('분') || s[1].startsWith('원') || s[1].startsWith('kg') || s[1].startsWith('인') || s[1].startsWith('cm') ? s[1] : '원인 ' + s[1]}`;
        const label2 = `${p2}${s[2].startsWith('분') || s[2].startsWith('원') || s[2].startsWith('kg') || s[2].startsWith('인') || s[2].startsWith('cm') ? s[2] : '원인 ' + s[2]}`;
        const msg = `${s[0]} ${label1} $x$${s[3]}${H.josa(s[3],'과와')} ${label2} $y$${s[3]}${H.josa(s[3],'을를')} 합하여 모두 $${totCnt}$${s[3]}이고, 전체는 $${totVal}$${s[4]}이다.`;
        const ans = totCnt + p1 + p2;
        return {
          question: `다음을 $x$, $y$에 대한 연립방정식으로 나타내면 두 일차방정식 $x+y=a$, $bx+cy=${totVal}$일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하세요.\n${msg}`,
          answer: ans,
          solution: `전체 수가 $${totCnt}$이므로 $x+y=${totCnt}$에서 $a=${totCnt}$이고, $${p1}x+${p2}y=${totVal}$에서 $b=${p1}$, $c=${p2}$이다. 따라서 $a+b+c=${ans}$이다.`,
          scene
        };
      } else if (mode === 1) {
        const s = R.pick(SC_SYS2), scene = s[0] + '_' + s[1] + '_배';
        const k = R.int(2, 5), x0 = R.int(2, 8), y0 = k * x0, tot = x0 + y0;
        const msg = `${s[0]} ${s[1]} $x$${s[3]}${H.josa(s[3],'과와')} ${s[2]} $y$${s[3]}${H.josa(s[3],'이가')} 있다. ${s[1]}${H.josa(s[1],'과와')} ${s[2]}의 수의 합은 $${tot}$이고, ${s[2]}의 수는 ${s[1]}의 수의 $${k}$배이다.`;
        const correct = `$x+y=${tot}$, $y=${k}x$`;
        const wrongs = [
          `$x+y=${tot}$, $x=${k}y$`,
          `$x+y=${tot}$, $y=x+${k}$`,
          `$x-y=${tot}$, $y=${k}x$`,
          `$${k}x+y=${tot}$, $x=y+${k}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 문장을 미지수가 $2$개인 연립일차방정식으로 바르게 나타낸 것을 고르세요.\n${msg}`,
          choices: ch.choices, answer: ch.answer,
          solution: `두 수의 합이 $${tot}$이므로 $x+y=${tot}$이고, ${s[2]}의 수가 ${s[1]}의 수의 $${k}$배이므로 $y=${k}x$이다.`,
          scene
        };
      } else {
        const s = R.pick(SC_SYS2), scene = s[0] + '_' + s[1] + '_차';
        const d = R.int(1, 9), y0 = R.int(3, 12), x0 = y0 + d, tot = x0 + y0;
        const msg = `${s[0]} ${s[1]} $x$${s[3]}${H.josa(s[3],'과와')} ${s[2]} $y$${s[3]}${H.josa(s[3],'이가')} 있다. 전체는 모두 $${tot}$${s[3]}이고, ${s[1]}의 수가 ${s[2]}의 수보다 $${d}$${s[3]} 많다.`;
        const correct = `$x+y=${tot}$, $x=y+${d}$`;
        const wrongs = [
          `$x+y=${tot}$, $y=x+${d}$`,
          `$x+y=${tot}$, $x=${d}y$`,
          `$x-y=${tot}$, $x=y+${d}$`,
          `$x+y=${d}$, $x-y=${tot}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 문장을 미지수가 $2$개인 연립일차방정식으로 바르게 나타낸 것을 고르세요.\n${msg}`,
          choices: ch.choices, answer: ch.answer,
          solution: `전체 수가 $${tot}$이므로 $x+y=${tot}$이고, ${s[1]}의 수가 $${d}$만큼 더 많으므로 $x=y+${d}$이다.`,
          scene
        };
      }
    }
  });


  T.push({
    id: 'm2syseq09', gen(R) {
      const x0 = R.nz(-5, 5), y0 = R.nz(-5, 5);
      const a1 = R.nz(-4, 5), b1 = R.nz(-4, 5);
      let a2 = R.nz(-4, 5), b2 = R.nz(-4, 5);
      if (a1 * b2 === a2 * b1) b2 += 1;
      const c1 = a1 * x0 + b1 * y0, c2 = a2 * x0 + b2 * y0;
      const eq1 = `${H.poly([[a1,'x'],[b1,'y']])}=${c1}`;
      const eq2 = `${H.poly([[a2,'x'],[b2,'y']])}=${c2}`;
      const correct = `$x=${x0}$, $y=${y0}$`;
      const wrongs = [
        `$x=${x0+1}$, $y=${y0}$`,
        `$x=${x0}$, $y=${y0-1}$`,
        `$x=${-x0}$, $y=${y0}$`,
        `$x=${x0}$, $y=${-y0}$`,
        `$x=${y0}$, $y=${x0}$`,
        `$x=${x0-1}$, $y=${y0+1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 중 두 일차방정식 $${eq1}$, $${eq2}$를 모두 만족시키는 연립방정식의 해를 고르세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `두 일차방정식 $${eq1}$, $${eq2}$에 ${correct}${H.josa(y0,'을를')} 대입하면 두 등식이 모두 성립한다.`
      };
    }
  });


  T.push({
    id: 'm2syseq10', gen(R) {
      const x0 = R.int(1, 7), y0 = R.int(1, 7);
      const a1 = R.int(1, 3), b1 = R.pick([1, 2, -1]);
      let a2 = R.int(1, 4), b2 = R.int(1, 4);
      if (a1 * b2 === a2 * b1) b2 += 1;
      const c1 = a1 * x0 + b1 * y0, c2 = a2 * x0 + b2 * y0;
      const eq1 = `${H.poly([[a1,'x'],[b1,'y']])}=${c1}`;
      const eq2 = `${H.poly([[a2,'x'],[b2,'y']])}=${c2}`;
      const mode = R.int(0, 1);
      if (mode === 0) {
        const correct = `$\\left(${x0}, ${y0}\\right)$`;
        const wrongs = [
          `$\\left(${y0}, ${x0}\\right)$`,
          `$\\left(${x0+1}, ${y0}\\right)$`,
          `$\\left(${x0}, ${y0+1}\\right)$`,
          `$\\left(${x0+1}, ${y0+1}\\right)$`,
          `$\\left(${x0+2}, ${y0}\\right)$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `$x$, $y$가 자연수일 때, 다음 연립방정식의 해를 순서쌍 $\\left(x, y\\right)$로 나타낸 것을 고르세요.\n$${eq1}$\n$${eq2}$`,
          choices: ch.choices, answer: ch.answer,
          solution: `두 방정식 $${eq1}$, $${eq2}$의 공통인 자연수 해는 $x=${x0}$, $y=${y0}$이므로 순서쌍으로 나타내면 ${correct}이다.`
        };
      } else {
        const askX = R.int(0, 1) === 1;
        const target = askX ? 'x' : 'y', ans = askX ? x0 : y0;
        return {
          question: `$x$, $y$가 자연수일 때, 다음 연립방정식의 해에서 $${target}$의 값을 구하세요.\n$${eq1}$\n$${eq2}$`,
          answer: ans,
          solution: `두 일차방정식의 공통인 해는 $x=${x0}$, $y=${y0}$이므로 $${target}=${ans}$이다.`
        };
      }
    }
  });

  return H.guard({
    unit: 'm2_syseq', types: T,
    make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); }
  });
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2syseq01", "m2syseq02", "m2syseq04", "m2syseq05", "m2syseq06", "m2syseq07", "m2syseq08", "m2syseq09", "m2syseq10"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

