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
        `x+\\frac{y}{${d}}+${c}=0`, `${a}x=${b}y-${c}`, `${a}x+${b}y=0`, `${a + 2}x+${b}y=${a}x+${c}`,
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
        solText = `식을 정리하였을 때 (일차식)$=0$ 꼴이고 미지수가 $2$개인 것은 ${correct}이다.`;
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


/*F1_LINKED*/;(function(R0,H){const keep=new Set(["f1_81_04_02_m2_f2a_u2_2_1_005", "f1_81_04_02_m2_f2a_u2_2_1_006", "f1_81_04_02_m2_f2a_u2_2_1_007", "f1_81_04_02_m2_f2a_u2_2_1_009", "f1_81_04_02_m2_f2a_u2_2_1_010", "f1_81_04_02_m2_f2a_u2_2_1_011", "f1_81_04_02_m2_f2a_u2_2_1_012", "f1_81_04_02_m2_f2a_u2_2_1_013", "f1_81_04_02_m2_f2a_u2_2_1_014", "f1_81_04_02_m2_f2a_u2_2_1_016", "f1_81_04_02_m2_f2a_u2_2_1_018", "f1_81_04_02_m2_f2a_u2_2_2_006", "f1_81_04_02_m2_f2a_u2_2_2_007", "f1_81_04_02_m2_f2a_u2_2_2_008", "f1_81_04_02_m2_f2a_u2_2_2_010", "f1_81_04_02_m2_f2a_u2_2_2_012", "f1_81_04_02_m2_f2a_u2_2_2_014", "f1_81_04_02_m2_f2a_u2_2_2_015", "f1_81_04_02_m2_f2a_u2_2_3_007", "f1_81_04_02_m2_f2a_u2_2_3_008", "f1_81_04_02_m2_f2a_u2_2_3_009", "f1_81_04_02_m2_f2a_u2_2_3_010", "f1_81_04_02_m2_f2a_u2_2_3_017", "f1_81_04_02_m2_f2b_u2_2_1_004", "f1_81_04_02_m2_f2b_u2_2_1_005", "f1_81_04_02_m2_f2b_u2_2_1_006", "f1_81_04_02_m2_f2b_u2_2_2_005", "f1_81_04_02_m2_f2b_u2_2_2_006", "f1_81_04_02_m2_f2b_u2_2_2_007", "f1_81_04_02_m2_f2b_u2_2_2_019", "f1_81_04_02_m2_f2b_u2_2_3_004", "f1_81_04_02_m2_f2b_u2_2_3_005", "f1_81_04_02_m2_f2b_u2_2_3_006", "f1_81_04_02_m2_f2b_u2_2_3_008", "f1_81_04_02_m2_f2b_u2_2_3_011", "f1_81_04_02_m2_f2b_u2_2_3_016", "f1_81_04_02_m2_f2b_u2_2_3_018", "f1_81_04_02_m2_f2c_u4_1_1_005", "f1_81_04_02_m2_f2c_u4_1_1_006", "f1_81_04_02_m2_f2c_u4_1_1_011", "f1_81_04_02_m2_f2c_u4_1_1_013", "f1_81_04_02_m2_f2c_u4_1_2_005", "f1_81_04_02_m2_f2c_u4_1_2_006", "f1_81_04_02_m2_f2c_u4_1_2_009", "f1_81_04_02_m2_f2c_u4_1_2_010", "f1_81_04_02_m2_f2c_u4_1_2_012", "f1_81_04_02_m2_f2c_u4_1_2_015", "f1_81_04_02_m2_f2c_u4_1_2_017", "f1_81_04_02_m2_f2c_u4_1_3_003", "f1_81_04_02_m2_f2c_u4_1_3_006", "f1_81_04_02_m2_f2c_u4_1_3_012", "f1_81_04_02_m2_f2c_u4_1_3_013", "f1_81_04_02_m2_f2c_u4_1_3_014", "f1_81_04_02_m2_f2c_u4_1_3_015", "f1_81_04_02_m2_f2d_u2_2_1_007", "f1_81_04_02_m2_f2d_u2_2_1_008", "f1_81_04_02_m2_f2d_u2_2_1_011", "f1_81_04_02_m2_f2d_u2_2_2_003", "f1_81_04_02_m2_f2d_u2_2_2_007", "f1_81_04_02_m2_f2d_u2_2_2_012", "f1_81_04_02_m2_f2d_u2_2_2_014", "f1_81_04_02_m2_f2d_u2_2_2_015", "f1_81_04_02_m2_f2d_u2_2_3_006", "f1_81_04_02_m2_f2d_u2_2_3_007", "f1_81_04_02_m2_f2d_u2_2_3_010", "f1_81_04_02_m2_f2d_u2_2_3_014", "f1_81_04_02_m2_f2e_u2_2_1_004", "f1_81_04_02_m2_f2e_u2_2_1_005", "f1_81_04_02_m2_f2e_u2_2_1_006", "f1_81_04_02_m2_f2e_u2_2_1_009", "f1_81_04_02_m2_f2e_u2_2_1_018", "f1_81_04_02_m2_f2e_u2_2_2_006", "f1_81_04_02_m2_f2e_u2_2_2_007", "f1_81_04_02_m2_f2e_u2_2_2_009", "f1_81_04_02_m2_f2e_u2_2_2_013", "f1_81_04_02_m2_f2e_u2_2_3_004", "f1_81_04_02_m2_f2e_u2_2_3_005", "f1_81_04_02_m2_f2e_u2_2_3_006", "f1_81_04_02_m2_f2e_u2_2_3_017", "f1_81_04_02_m2_f2f_u2_2_1_007", "f1_81_04_02_m2_f2f_u2_2_1_008", "f1_81_04_02_m2_f2f_u2_2_1_009", "f1_81_04_02_m2_f2f_u2_2_1_013", "f1_81_04_02_m2_f2f_u2_2_1_014", "f1_81_04_02_m2_f2f_u2_2_1_017", "f1_81_04_02_m2_f2f_u2_2_2_003", "f1_81_04_02_m2_f2f_u2_2_2_004", "f1_81_04_02_m2_f2f_u2_2_2_006", "f1_81_04_02_m2_f2f_u2_2_2_007", "f1_81_04_02_m2_f2f_u2_2_2_013", "f1_81_04_02_m2_f2f_u2_2_2_015", "f1_81_04_02_m2_f2f_u2_2_2_020", "f1_81_04_02_m2_f2f_u2_2_3_005", "f1_81_04_02_m2_f2f_u2_2_3_014", "f1_81_04_02_m2_f2f_u2_2_3_016", "f1_81_04_02_m2_f2f_u2_2_3_017", "f1_81_04_02_m2_f2g_u3_2_1_007", "f1_81_04_02_m2_f2g_u3_2_1_008", "f1_81_04_02_m2_f2g_u3_2_1_009", "f1_81_04_02_m2_f2g_u3_2_1_011", "f1_81_04_02_m2_f2g_u3_2_1_014", "f1_81_04_02_m2_f2g_u3_2_2_005", "f1_81_04_02_m2_f2g_u3_2_2_007", "f1_81_04_02_m2_f2g_u3_2_2_013", "f1_81_04_02_m2_f2g_u3_2_2_018", "f1_81_04_02_m2_f2g_u3_2_3_004", "f1_81_04_02_m2_f2g_u3_2_3_005", "f1_81_04_02_m2_f2g_u3_2_3_010", "f1_81_04_02_m2_f2g_u3_2_3_013", "f1_81_04_02_m2_f2h_u2_2_1_004", "f1_81_04_02_m2_f2h_u2_2_1_006", "f1_81_04_02_m2_f2h_u2_2_1_007", "f1_81_04_02_m2_f2h_u2_2_1_008", "f1_81_04_02_m2_f2h_u2_2_1_009", "f1_81_04_02_m2_f2h_u2_2_1_010", "f1_81_04_02_m2_f2h_u2_2_1_014", "f1_81_04_02_m2_f2h_u2_2_2_004", "f1_81_04_02_m2_f2h_u2_2_2_006", "f1_81_04_02_m2_f2h_u2_2_2_007", "f1_81_04_02_m2_f2h_u2_2_2_008", "f1_81_04_02_m2_f2h_u2_2_2_009", "f1_81_04_02_m2_f2h_u2_2_2_015", "f1_81_04_02_m2_f2h_u2_2_3_002", "f1_81_04_02_m2_f2h_u2_2_3_006", "f1_81_04_02_m2_f2i_u3_2_1_006", "f1_81_04_02_m2_f2i_u3_2_1_008", "f1_81_04_02_m2_f2i_u3_2_2_005", "f1_81_04_02_m2_f2i_u3_2_2_007", "f1_81_04_02_m2_f2i_u3_2_2_009", "f1_81_04_02_m2_f2i_u3_2_2_013", "f1_81_04_02_m2_f2i_u3_2_2_018", "f1_81_04_02_m2_f2i_u3_2_3_005", "f1_81_04_02_m2_f2i_u3_2_3_008", "f1_81_04_02_m2_f2i_u3_2_3_014", "f1_81_04_02_m2_f2j_u2_3_1_011", "f1_81_04_02_m2_f2j_u2_3_1_016", "f1_81_04_02_m2_f2j_u2_3_1_020", "f1_81_04_02_m2_f2j_u2_3_2_006", "f1_81_04_02_m2_f2j_u2_3_2_008", "f1_81_04_02_m2_f2j_u2_3_2_018", "f1_81_04_02_m2_f2j_u2_3_3_009", "f1_81_04_02_m2_f2j_u2_3_3_010"]);const R=g=>{g.types=g.types.filter(t=>keep.has(t.id));if(g.types.length)R0(g)};
(function(REGISTER,H){
(function(){
let __F1_R;
const __F1_RESETS=[];
const Math=Object.create(globalThis.Math);Object.defineProperty(Math,"random",{value:()=>__F1_R.next()});
const __PT_MOD = { exports: {} };
(function(module, exports) {
/**
 * figure_tools.js
 * 중학교 1학년 수학 평면도형 SVG 도형 생성 도구 (의존성 없음, Node.js CommonJS 지원)
 * 스타일 기본값: 흑백(#000000 / #FFFFFF), 선 굵기 2, 점 이름 이탤릭 serif,
 * 직각 표시 · 같은 각 표시 · 같은 길이 표시 · 평행 표시 지원
 */

'use strict';
// ===== FIGSTYLE_BEGIN (자동 삽입: 원본 common/figstyle.js, 여기서 고치지 말 것) =====
/**
 * common/figstyle.js — 그림 도구 책 공통 그림 규칙 (단일 원본, 2026-11-28)
 * 고칠 때는 이 파일만 고친다. common/inject.py 가 units/<단원>/figure_tools.js 의 FIGSTYLE 블록을 갈아 끼운다
 * (compose.py, build_book.py 가 자동 호출). figure_tools.js 안의 블록은 직접 고치지 않는다.
 * 사용법: common/figstyle_spec.md
 */
var FIGSTYLE = (function () {
// ---------- 1. 디자인 값 ----------
const FONT = "'Times New Roman', Georgia, 'Noto Serif KR', 'Malgun Gothic', serif";
const SIZE = { label: 13, side: 13, point: 16, min: 11, max: 19 };          // min/max 는 화면(width) 기준 px
const STROKE = { main: 2, mark: 1.5, dim: 0.9 };                            // 장면 도구(도형 좌표) 단위
const SCREEN_STROKE = [[0.55, 0.85, 0.75], [0.85, 1.2, 1.0], [1.2, 1.6, 1.35], [1.6, 2.75, 1.9]]; // 화면 px [이상, 미만, 맞출 값]
const DASH = { dim: '3,2.4', hidden: '4,3.3' };                             // 장면 도구 단위 (화면 4,3.2 / 5.5,4.5)
const SCREEN_DASH = { dim: [4, 3.2], hidden: [5.5, 4.5] };
const SCALE = { figure: 1.35, text: 0.8, stroke: 0.85 };
const SERIF_FONT = FONT;
const DEFAULT_STROKE = '#000000';
const MARK_STROKE_WIDTH = STROKE.mark;
const TEXT_K = SCALE.text;
const BW = { mode: 'bw', isColor: false, outline: '#000000', unknown: '#000000', given: '#000000', pointText: '#000000',
  rightAngle: '#000000', shade: '#D4D4D8', getGroupColor: () => '#000000', classifyLabel: () => '#000000' };
const createTheme = () => BW;
let __LABEL_BOXES = [];
__F1_RESETS.push(()=>{__LABEL_BOXES=[];});
let __HAS_DOT = false;

// ---------- 2. 그리기 함수 (기본 도구에서 옮김) ----------
function renderFraction(num, den, x, y, options) {
  const o = options || {}, fs = o.fontSize || SIZE.label, fill = o.fill || DEFAULT_STROKE;
  const w = Math.max(String(num).length, String(den).length) * fs * 0.55 + 2;
  const one = (t, yy) => `<text x="${fmt(x)}" y="${fmt(yy)}" font-family="${FONT}" font-size="${fs}" fill="${fill}" text-anchor="middle" dominant-baseline="central"${/^[a-z]$/.test(t) ? ' font-style="italic"' : ''}>${escapeXml(t)}</text>`;
  const sign = o.sign ? `<text x="${fmt(x - w / 2 - fs * 0.4)}" y="${fmt(y)}" font-family="${FONT}" font-size="${fs}" fill="${fill}" text-anchor="middle" dominant-baseline="central">−</text>` : '';
  return sign + one(String(num), y - fs * 0.58) + `<line x1="${fmt(x - w / 2)}" y1="${fmt(y)}" x2="${fmt(x + w / 2)}" y2="${fmt(y)}" stroke="${fill}" stroke-width="${STROKE.dim}" />` + one(String(den), y + fs * 0.62);
}

function rad(deg) {
  return (deg * Math.PI) / 180;
}

function deg(radVal) {
  return (radVal * 180) / Math.PI;
}

function fmt(n) {
  return Number(n.toFixed(2));
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function vecSub(a, b) {
  return { x: a.x - b.x, y: a.y - b.y };
}

function vecLen(v) {
  return Math.hypot(v.x, v.y);
}

function vecUnit(v) {
  const l = vecLen(v) || 1;
  return { x: v.x / l, y: v.y / l };
}

function vecAdd(a, b) {
  return { x: a.x + b.x, y: a.y + b.y };
}

function vecScale(v, s) {
  return { x: v.x * s, y: v.y * s };
}

function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function normalizeAngle(a) {
  const twoPi = Math.PI * 2;
  return ((a % twoPi) + twoPi) % twoPi;
}
/**
 * 수학 표기용 리치 텍스트 렌더링:
 * 영문자 변수/점 이름(단, cm, mm, m 제외)은 이탤릭 serif, 숫자·기호·단위는 정체 serif
 */
function renderMathText(text, x, y, options) {
  const opts = options || {};
  const fontSize = opts.fontSize || 16;
  const anchor = opts.anchor || 'middle';
  const baseline = opts.baseline || 'central';
  const forceItalic = Boolean(opts.italic);
  const fill = opts.fill || DEFAULT_STROKE;
  const fr = /^\s*([-−]?)\s*(?:\((\d+|[a-z])\)|(\d+))\s*\/\s*(?:\((\d+|[a-z])\)|(\d+))\s*$/.exec(String(text));
  if (fr && !opts.rotate) return renderFraction(fr[2] || fr[3], fr[4] || fr[5], x, y, { fontSize, fill, sign: fr[1] });
  const raw = String(text).replace(/ /g, String.fromCharCode(160)); // 띄어쓰기가 사라지지 않게

  let inner = '';
  if (forceItalic) {
    inner = `<tspan font-style="italic">${escapeXml(raw)}</tspan>`;
  } else {
    const tokenRegex = /(cm|mm|[A-Za-z]+|[^A-Za-z]+)/g;
    const tokens = raw.match(tokenRegex) || [raw];
    inner = tokens
      .map((tok) => {
        if (tok === 'cm' || tok === 'mm' || tok === 'm') {
          return `<tspan font-style="normal">${escapeXml(tok)}</tspan>`;
        }
        if (/^[A-Za-z]+$/.test(tok)) {
          return `<tspan font-style="italic">${escapeXml(tok)}</tspan>`;
        }
        return `<tspan font-style="normal">${escapeXml(tok)}</tspan>`;
      })
      .join('');
  }
  // 이탤릭이 필요 없는 글자(예: 3 cm)는 tspan 없이 한 덩어리로 써서 어떤 변환기에서도 겹치지 않게 한다
  if (inner.indexOf('font-style="italic"') < 0) inner = escapeXml(raw);

  // 이탤릭과 보통 글자가 섞이면(x cm) 가운데 정렬 대신 시작 위치를 직접 계산한다 (일부 변환기에서 겹치는 것 방지)
  let tx = x, ta = anchor;
  if (anchor === 'middle' && inner.indexOf('<tspan') >= 0 && /[^A-Za-z]/.test(raw)) {
    const W = { ' ': 0.25, c: 0.44, m: 0.78, i: 0.28, l: 0.28, r: 0.35, t: 0.28 };
    let w = 0;
    for (const ch of raw) w += ch.charCodeAt(0) === 160 ? 0.25 : W[ch] != null ? W[ch] : /[A-Z]/.test(ch) ? 0.66 : 0.5;
    tx = x - (w * fontSize) / 2; ta = 'start';
  }
  return `<text x="${fmt(tx)}" y="${fmt(y)}" font-family="${SERIF_FONT}" font-size="${fontSize}" fill="${fill}" text-anchor="${ta}" dominant-baseline="${baseline}"${opts.rotate ? ` transform="rotate(${fmt(opts.rotate)} ${fmt(x)} ${fmt(y)})"` : ''}>${inner}</text>`;
}
function resolvePoint(pt, pointMap) {
  if (typeof pt === 'string') {
    if (!pointMap[pt]) {
      throw new Error(`알 수 없는 점 이름입니다: "${pt}"`);
    }
    return pointMap[pt];
  }
  if (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {
    return pt;
  }
  throw new Error('점 좌표 또는 점 이름이 올바르지 않습니다.');
}
/**
 * 같은 길이 표시 (tick marks) 렌더링
 */
function renderTicks(p1, p2, count, tickLen, color) {
  const n = count || 1;
  const half = (tickLen || 10) / 2;
  const strokeCol = color || DEFAULT_STROKE;
  const dir = vecUnit(vecSub(p2, p1));
  const perp = { x: -dir.y, y: dir.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const spacing = 4.5;
  const out = [];
  for (let i = 0; i < n; i++) {
    const offset = (i - (n - 1) / 2) * spacing;
    const c = vecAdd(mid, vecScale(dir, offset));
    const a = vecAdd(c, vecScale(perp, half));
    const b = vecAdd(c, vecScale(perp, -half));
    out.push(
      `<line x1="${fmt(a.x)}" y1="${fmt(a.y)}" x2="${fmt(b.x)}" y2="${fmt(b.y)}" stroke="${strokeCol}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linecap="round" />`
    );
  }
  return out.join('\n  ');
}

/**
 * 평행선 표시 (화살촉 모양) 렌더링
 */
function renderParallelMarks(p1, p2, count, reverse, color) {
  const n = count || 1;
  const strokeCol = color || DEFAULT_STROKE;
  let dir = vecUnit(vecSub(p2, p1));
  if (reverse) dir = vecScale(dir, -1);
  const perp = { x: -dir.y, y: dir.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const spacing = 6;
  const size = 6;
  const out = [];
  for (let i = 0; i < n; i++) {
    const offset = (i - (n - 1) / 2) * spacing;
    const tip = vecAdd(mid, vecScale(dir, offset + size * 0.4));
    const left = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, size * 0.75));
    const right = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, -size * 0.75));
    out.push(
      `<polyline points="${fmt(left.x)},${fmt(left.y)} ${fmt(tip.x)},${fmt(tip.y)} ${fmt(right.x)},${fmt(right.y)}" fill="none" stroke="${strokeCol}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linecap="round" stroke-linejoin="round" />`
    );
  }
  return out.join('\n  ');
}

/** 이미 그려진 요소 문자열에서 선분을 모은다 (line, polygon, polyline) */
function collectSegments(els) {
  const segs = [];
  const flat = [].concat(els).join('\n');
  let m;
  const reL = /<line [^>]*?x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/g;
  while ((m = reL.exec(flat))) segs.push([+m[1], +m[2], +m[3], +m[4]]);
  const reC = /<circle cx="([-\d.]+)" cy="([-\d.]+)" r="([-\d.]+)"/g;
  while ((m = reC.exec(flat))) {
    const cx0 = +m[1], cy0 = +m[2], rr = +m[3];
    if (rr > 6) for (let k = 0; k < 48; k++) { const t1 = (k * Math.PI) / 24, t2 = ((k + 1) * Math.PI) / 24; segs.push([cx0 + rr * Math.cos(t1), cy0 + rr * Math.sin(t1), cx0 + rr * Math.cos(t2), cy0 + rr * Math.sin(t2)]); }
  }
  const reP = /<(polygon|polyline) [^>]*?points="([^"]+)"/g;
  while ((m = reP.exec(flat))) {
    const pts = m[2].trim().split(/\s+/).map((t) => t.split(',').map(Number));
    for (let i = 0; i + 1 < pts.length; i++) segs.push([pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]]);
    if (m[1] === 'polygon' && pts.length > 2) segs.push([pts[pts.length - 1][0], pts[pts.length - 1][1], pts[0][0], pts[0][1]]);
  }
  return segs;
}
function boxHits(x0, y0, x1, y1) {
  return __LABEL_BOXES.some((q) => x0 < q.x1 && x1 > q.x0 && y0 < q.y1 && y1 > q.y0);
}
function segHitsRect(sg, x0, y0, x1, y1) {
  const n = Math.max(2, Math.ceil(Math.hypot(sg[2] - sg[0], sg[3] - sg[1]) / 2));
  for (let i = 0; i <= n; i++) {
    const x = sg[0] + ((sg[2] - sg[0]) * i) / n, y = sg[1] + ((sg[3] - sg[1]) * i) / n;
    if (x >= x0 && x <= x1 && y >= y0 && y <= y1) return true;
  }
  return false;
}
/**
 * 각 표시 (직각, 호, 같은 각 기호, 각도 라벨) 렌더링
 */
function renderAngle(vertex, pFrom, pTo, angleSpec, bounds, theme, allEls) {
  const spec = Object.assign({}, angleSpec || {});
  const th = theme || createTheme();
  const u1 = vecUnit(vecSub(pFrom, vertex));
  const u2 = vecUnit(vecSub(pTo, vertex));

  if (spec.type === 'right') {
    const s = spec.size || 12;
    const c1 = vecAdd(vertex, vecScale(u1, s));
    const c2 = vecAdd(c1, vecScale(u2, s));
    const c3 = vecAdd(vertex, vecScale(u2, s));
    return `<polyline points="${fmt(c1.x)},${fmt(c1.y)} ${fmt(c2.x)},${fmt(c2.y)} ${fmt(c3.x)},${fmt(c3.y)}" fill="none" stroke="${th.rightAngle}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linejoin="miter" />`;
  }

  let a1 = Math.atan2(u1.y, u1.x);
  let a2 = Math.atan2(u2.y, u2.x);
  let diff = normalizeAngle(a2 - a1);

  if (!spec.reflex && diff > Math.PI) {
    const tmp = a1;
    a1 = a2;
    a2 = tmp;
    diff = normalizeAngle(a2 - a1);
  } else if (spec.reflex && diff <= Math.PI) {
    const tmp = a1;
    a1 = a2;
    a2 = tmp;
    diff = normalizeAngle(a2 - a1);
  }

  // 호 반지름은 두 변 중 짧은 변의 35%를 넘지 않게 줄인다 (작은 삼각형에서 호가 겹치는 것 방지)
  const sideMin = Math.min(Math.hypot(pFrom.x - vertex.x, pFrom.y - vertex.y), Math.hypot(pTo.x - vertex.x, pTo.y - vertex.y));
  const r = Math.max(6, Math.min((spec.radius || 20) * 0.72, sideMin * 0.28));
  const markCount = spec.markCount || 1;
  const out = [];
  const largeArc = diff > Math.PI ? 1 : 0;

  const labelColor = spec.label ? th.classifyLabel(spec.label) : null;
  let markColor = null;
  if (spec.mark) {
    const groupKey =
      spec.colorGroup != null
        ? `angle-custom-${spec.colorGroup}`
        : spec.mark === 'arc' && markCount > 1
          ? `angle-arc-${markCount}`
          : `angle-${spec.mark}`;
    markColor = th.getGroupColor(groupKey);
  }
  const arcColor = markColor || labelColor || th.outline;
  const symColor = markColor || th.outline;

  if (spec.showArc !== false) {
    const arcs = spec.mark === 'double-arc' ? 2 : spec.mark === 'triple-arc' ? 3 : spec.mark === 'arc' ? markCount : 1;
    for (let i = 0; i < arcs; i++) {
      const ri = r - i * 4;
      if (ri <= 4) continue;
      const sx = vertex.x + ri * Math.cos(a1);
      const sy = vertex.y + ri * Math.sin(a1);
      const ex = vertex.x + ri * Math.cos(a1 + diff);
      const ey = vertex.y + ri * Math.sin(a1 + diff);
      out.push(
        `<path d="M ${fmt(sx)} ${fmt(sy)} A ${fmt(ri)} ${fmt(ri)} 0 ${largeArc} 1 ${fmt(ex)} ${fmt(ey)}" fill="none" stroke="${arcColor}" stroke-width="${MARK_STROKE_WIDTH}" />`
      );
    }
  }

  const midAngle = a1 + diff / 2;
  const many = markCount > 1 && spec.mark && spec.mark !== 'arc';
  const markR = spec.markRadius || (many ? r + 7 : r * 0.65);

  if (spec.mark === 'circle' && !__HAS_DOT) spec.mark = 'dot';
  if (spec.mark === 'dot' || spec.mark === 'circle' || spec.mark === 'cross' || spec.mark === 'triangle') {
    const spread = many ? Math.min(6.5 / markR, diff / (markCount + 0.3)) : diff > 0.45 ? 0.22 : 0.16;
    for (let i = 0; i < markCount; i++) {
      const ang = midAngle + (i - (markCount - 1) / 2) * spread;
      const mx = vertex.x + markR * Math.cos(ang);
      const my = vertex.y + markR * Math.sin(ang);
      if (spec.mark === 'dot') {
        out.push(`<circle cx="${fmt(mx)}" cy="${fmt(my)}" r="2.3" fill="${symColor}" />`);
      } else if (spec.mark === 'circle') {
        out.push(
          `<circle cx="${fmt(mx)}" cy="${fmt(my)}" r="2.6" fill="#FFFFFF" stroke="${symColor}" stroke-width="1.3" />`
        );
      } else if (spec.mark === 'cross') {
        const d = 2.6;
        out.push(
          `<line x1="${fmt(mx - d)}" y1="${fmt(my - d)}" x2="${fmt(mx + d)}" y2="${fmt(my + d)}" stroke="${symColor}" stroke-width="1.3" />`,
          `<line x1="${fmt(mx - d)}" y1="${fmt(my + d)}" x2="${fmt(mx + d)}" y2="${fmt(my - d)}" stroke="${symColor}" stroke-width="1.3" />`
        );
      } else if (spec.mark === 'triangle') {
        const sz = 3.2;
        const pA = { x: mx, y: my - sz };
        const pB = { x: mx - sz * 0.87, y: my + sz * 0.6 };
        const pC = { x: mx + sz * 0.87, y: my + sz * 0.6 };
        out.push(
          `<polygon points="${fmt(pA.x)},${fmt(pA.y)} ${fmt(pB.x)},${fmt(pB.y)} ${fmt(pC.x)},${fmt(pC.y)}" fill="#FFFFFF" stroke="${symColor}" stroke-width="1.2" />`
        );
      }
    }
  }

  if (spec.label) {
    const labelDist = Math.min(spec.labelDistance || r + 14, r + 16);
    let lx = vertex.x + labelDist * Math.cos(midAngle) + (spec.dx || 0);
    let ly = vertex.y + labelDist * Math.sin(midAngle) + (spec.dy || 0);
    let leader = null;
    let smallFs = null;
    // 글자가 선에 걸리지 않게: 후보 위치를 시험해 겹침 없는 곳을 고르고, 안쪽에 없으면 바깥에 놓고 지시선(화살표)을 그린다
    if (allEls && spec.dx == null && spec.dy == null) {
      const segs = collectSegments(allEls);
      const fs = Math.min(spec.fontSize || 13, 13);
      let bw = Math.max(14, String(spec.label).length * fs * 0.6) / 2 + 3;
      let bh = fs * 0.55 + 2.5;
      const hit = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);
      const tryList = (dists, offs) => {
        for (const d of dists) for (const o of offs) {
          const a = midAngle + o;
          const x = vertex.x + d * Math.cos(a), y = vertex.y + d * Math.sin(a);
          if (!hit(x, y)) return { x, y, a, d };
        }
        return null;
      };
      let best = null;
      // 먼저 호에 가장 가까운 자리를 찾는다 (글자 실제 크기로 검사, 자기 각 안에서)
      // 1차: 여유 있게 호 바로 곁, 2차: 좁은 각은 여백을 최소로 해서 최대한 당긴다
      for (const [wk, hk, pad, gap, far] of [[0.5, 0.4, 2.8, 5, 20], [0.48, 0.34, 2, 3.5, 42], [0.43, 0.32, 0.6, 3, 46]]) {
        if (best) break;
        const hw = (Math.max(1.4, String(spec.label).length) * fs * TEXT_K * wk) / 2, hh = fs * TEXT_K * hk;
        const offs = [0, 0.05, -0.05, 0.1, -0.1, 0.16, -0.16, 0.22, -0.22, 0.28, -0.28].filter((o) => Math.abs(o) < diff / 2 - 0.1);
        for (let d = r + 7; d <= Math.min(r + far, sideMin - 9) && !best; d += 1) {
          for (const o of offs) {
            const a = midAngle + o;
            if (d - r < Math.abs(Math.cos(a)) * hw + Math.abs(Math.sin(a)) * hh + gap) continue;
            const x = vertex.x + d * Math.cos(a), y = vertex.y + d * Math.sin(a);
            const W = hw + pad, H = hh + pad;
            if (segs.some((sg) => segHitsRect(sg, x - W, y - H, x + W, y + H)) || boxHits(x - W, y - H, x + W, y + H)) continue;
            best = { x, y, a, d };
            break;
          }
        }
      }
      if (!best && hit(lx, ly)) {
        const inside = [];
        for (let d = r + 10; d <= Math.min(r + 46, sideMin - 11); d += 4) inside.push(d);
        best = tryList(inside, [0, 0.12, -0.12, 0.25, -0.25, 0.4, -0.4].filter((o) => Math.abs(o) < diff / 2 + 0.01));
 // 호에서 멀어졌으면 화살표로 이어 준다
        if (!best) {
          // 좁은 각: 여백을 줄여서 한 번 더 자기 각(부채꼴) 안에서 찾는다. 각 밖에는 화살표 없이 두지 않는다
          const bw0 = bw, bh0 = bh; bw -= 1.5; bh -= 1;
          const deeper = [];
          for (let d = r + 10; d <= Math.min(r + 62, sideMin - 11); d += 2) deeper.push(d);
          best = tryList(deeper, [0, 0.04, -0.04, 0.08, -0.08, 0.14, -0.14, 0.22, -0.22].filter((o) => Math.abs(o) < diff / 2 - 0.02));
          bw = bw0; bh = bh0;
        }
        if (!best) {
          // 화살표보다 먼저: 글자를 조금 줄여 자기 각 안에 넣는다
          const bw1 = bw, bh1 = bh, len = Math.max(1.4, String(spec.label).length);
          for (const f of [11, 10, 9]) {
            bw = (len * f * 0.55) / 2 + 0.5; bh = f * 0.42 + 0.3;
            const ds = [];
            for (let d = r + 4; d <= Math.min(r + 55, sideMin - 5); d += 1) ds.push(d);
            best = tryList(ds, [0, 0.03, -0.03, 0.07, -0.07, 0.12, -0.12, 0.18, -0.18, 0.26, -0.26].filter((o) => Math.abs(o) < diff / 2 - 0.02));
            if (best) { smallFs = f; break; }
          }
          bw = bw1; bh = bh1;
        }
        if (!best) {
          const far = [];
          for (let d = r + 16; d <= r + 70; d += 4) far.push(d);
          best = tryList(far, [0, 0.3, -0.3, 0.6, -0.6, 0.9, -0.9, 1.2, -1.2, 1.6, -1.6, 2.2, -2.2, Math.PI]);
          if (best) leader = best;
        }
      }
      if (best) { lx = best.x; ly = best.y; }
    }
    if (allEls) {
      const fs3 = Math.min(spec.fontSize || 13, 13);
      const bw3 = Math.max(14, String(spec.label).length * fs3 * 0.62) / 2 + 3, bh3 = fs3 * 0.55 + 3;
      __LABEL_BOXES.push({ x0: lx - bw3, y0: ly - bh3, x1: lx + bw3, y1: ly + bh3 });
    }
    if (bounds) {
      expandBounds(bounds, lx, ly, 18);
    }
    if (leader) {
      const ux = Math.cos(leader.a), uy = Math.sin(leader.a);
      const sx = vertex.x + r * 0.55 * Math.cos(midAngle), sy = vertex.y + r * 0.55 * Math.sin(midAngle);
      const ex = lx - ux * 12, ey = ly - uy * 9;
      const lc = labelColor || th.outline;
      out.push(`<line data-leader="1" x1="${fmt(ex)}" y1="${fmt(ey)}" x2="${fmt(sx)}" y2="${fmt(sy)}" stroke="${lc}" stroke-width="1" />`);
      const g = Math.atan2(sy - ey, sx - ex);
      const hx = (t) => sx - 6 * Math.cos(g + t), hy = (t) => sy - 6 * Math.sin(g + t);
      out.push(`<polyline points="${fmt(hx(0.4))},${fmt(hy(0.4))} ${fmt(sx)},${fmt(sy)} ${fmt(hx(-0.4))},${fmt(hy(-0.4))}" fill="none" stroke="${lc}" stroke-width="1" />`);
    }
    out.push(renderMathText(spec.label, lx, ly, { fontSize: smallFs || Math.min(spec.fontSize || 13, 13), fill: labelColor }));
  }

  return out.join('\n  ');
}
function createBounds() {
  return { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
}

function expandBounds(b, x, y, pad) {
  const p = pad || 0;
  if (x - p < b.minX) b.minX = x - p;
  if (y - p < b.minY) b.minY = y - p;
  if (x + p > b.maxX) b.maxX = x + p;
  if (y + p > b.maxY) b.maxY = y + p;
}

function wrapSvg(elements, bounds, options) {
  const opts = options || {};
  const pad = opts.padding != null ? opts.padding : 28;
  const minX = isFinite(bounds.minX) ? bounds.minX - pad : 0;
  const minY = isFinite(bounds.minY) ? bounds.minY - pad : 0;
  const maxX = isFinite(bounds.maxX) ? bounds.maxX + pad : 260;
  const maxY = isFinite(bounds.maxY) ? bounds.maxY + pad : 220;
  const vbW = Math.max(80, fmt(maxX - minX));
  const vbH = Math.max(80, fmt(maxY - minY));
  const width = opts.width || vbW;
  const height = opts.height || vbH;
  const bg = opts.background ? `<rect x="${fmt(minX)}" y="${fmt(minY)}" width="${vbW}" height="${vbH}" fill="${opts.background}" />` : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(minX)} ${fmt(minY)} ${vbW} ${vbH}" width="${width}" height="${height}">
  ${bg}
  ${elements.filter(Boolean).join('\n  ')}
</svg>`;
}
/**
 * 점 라벨 배치: 중심(또는 지정 오프셋) 바깥 방향으로 자동 배치
 */
// 길이 표시 (11/28): 바깥 변 = 점선 호 + 호 가운데 글자, 안쪽 선·짧은 선 = 선에 나란한 글자
function renderSideLength(p1, p2, label, pts, bounds, th, opt) {
  const o = opt || {}, out = [], t = String(label);
  const dx = p2.x - p1.x, dy = p2.y - p1.y, L = Math.hypot(dx, dy) || 1;
  const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
  let nx = -dy / L, ny = dx / L;
  const side = pts.map((q) => (q.x - mx) * nx + (q.y - my) * ny);
  const pos = side.filter((v) => v > 4).length, neg = side.filter((v) => v < -4).length;
  if (pos > neg) { nx = -nx; ny = -ny; }
  const outer = pos === 0 || neg === 0;
  const half = Math.max(8, t.length * 3.4);
  if (outer && L >= half * 2 + 18) {
    const b = o.bulge || Math.max(14, Math.min(24, L * 0.15));
    const cx = mx + nx * b * 2, cy = my + ny * b * 2, lx = mx + nx * b + (o.dx || 0), ly = my + ny * b + (o.dy || 0);
    out.push(`<path d="M ${fmt(p1.x)} ${fmt(p1.y)} Q ${fmt(cx)} ${fmt(cy)} ${fmt(p2.x)} ${fmt(p2.y)}" fill="none" stroke="${th.outline}" stroke-width="0.9" stroke-dasharray="${DASH.dim}" />`);
    out.push(`<rect x="${fmt(lx - half)}" y="${fmt(ly - 7.5)}" width="${fmt(half * 2)}" height="15" fill="#FFFFFF" stroke="none" />`);
    out.push(renderMathText(t, lx, ly, { fontSize: 13, fill: th.pointText }));
    __LABEL_BOXES.push({ x0: lx - half, y0: ly - 9, x1: lx + half, y1: ly + 9 });
    expandBounds(bounds, lx, ly, half + 4);
  } else {
    let ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (ang > 90) ang -= 180;
    if (ang <= -90) ang += 180;
    const d = o.ticks ? 12 : 9, lx = mx + nx * d + (o.dx || 0), ly = my + ny * d + (o.dy || 0);
    out.push(renderMathText(t, lx, ly, { fontSize: 13, fill: th.pointText, rotate: ang }));
    __LABEL_BOXES.push({ x0: lx - 9, y0: ly - 9, x1: lx + 9, y1: ly + 9 });
    expandBounds(bounds, lx, ly, half);
  }
  return out.join('\n  ');
}

function renderPointLabels(pointMap, labelSpecs, center, bounds, theme, allEls) {
  const th = theme || createTheme();
  const out = [];
  const specs = labelSpecs || [];
  const seen = {};
  const segs = allEls ? collectSegments(allEls) : null;
  for (let i = 0; i < specs.length; i++) {
    const item = typeof specs[i] === 'string' ? { point: specs[i] } : specs[i];
    const nameKey = String(item.text || item.label || item.point) + '@' + item.point;
    if (seen[nameKey]) continue;
    seen[nameKey] = true;
    const pt = !pointMap[item.point] && item.x != null && item.y != null ? { x: item.x, y: item.y } : resolvePoint(item.point, pointMap); // 직선 이름처럼 좌표만 있는 글자 허용
    const dir = vecUnit(vecSub(pt, center));
    const offset = item.distance != null ? item.distance : 15;
    let lx = item.x != null ? item.x : pt.x + dir.x * offset + (item.dx || 0);
    let ly = item.y != null ? item.y : pt.y + dir.y * offset + (item.dy || 0);
    // 점 이름이 선이나 다른 글자에 닿으면, 점 둘레의 다른 방향·거리를 시험해 빈 곳으로 옮긴다
    if (segs && item.auto) {
      // 중심 O 같은 점 이름: 선·각도 글자가 없는 빈 곳을 점 둘레에서 찾는다
      lx = item.ax; ly = item.ay;
      const bwA = 11, bhA = 10;
      const badA = (x, y) => segs.some((sg) => segHitsRect(sg, x - bwA, y - bhA, x + bwA, y + bhA)) || boxHits(x - bwA, y - bhA, x + bwA, y + bhA);
      if (badA(lx, ly)) {
        const baseA = Math.atan2(item.ay - pt.y, item.ax - pt.x);
        let foundA = null;
        for (const d of [14, 18, 23, 29]) {
          for (let k = 0; k < 16 && !foundA; k++) {
            const o = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 8);
            const x = pt.x + d * Math.cos(baseA + o), y = pt.y + d * Math.sin(baseA + o);
            if (!badA(x, y)) foundA = { x, y };
          }
          if (foundA) break;
        }
        if (foundA) { lx = foundA.x; ly = foundA.y; }
      }
      __LABEL_BOXES.push({ x0: lx - bwA, y0: ly - bhA, x1: lx + bwA, y1: ly + bhA });
    } else if (segs && item.x == null && item.y == null && item.dx == null && item.dy == null) {
      const txt = String(item.text || item.label || item.point);
      const bw = Math.max(8, txt.length * 9) / 2 + 2, bh = 10;
      const bad = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);
      if (bad(lx, ly)) {
        const base = Math.atan2(dir.y, dir.x);
        let found = null;
        // 좁은 틈에 끼우지 않는다: 먼저 여백이 넉넉한 자리를 찾고, 좌우가 모두 되면 다른 점에서 더 먼 쪽을 고른다
        const others = Object.keys(pointMap).filter((k) => k !== item.point).map((k) => pointMap[k]);
        const farness = (c) => Math.min(...others.map((q) => Math.hypot(q.x - c.x, q.y - c.y)), 999);
        const roomy = (x, y, m) => !segs.some((sg) => segHitsRect(sg, x - bw - m, y - bh - m, x + bw + m, y + bh + m)) && !boxHits(x - bw - m, y - bh - m, x + bw + m, y + bh + m);
        // 점 이름은 도형 바깥쪽 자리를 먼저 찾고, 없을 때만 안쪽을 쓴다
        const dist0 = Math.hypot(pt.x - center.x, pt.y - center.y);
        const outward = (c) => Math.hypot(c.x - center.x, c.y - center.y) >= dist0 + 4;
        for (const [margin, onlyOut] of [[4, true], [0, true], [4, false], [0, false]]) {
          for (const o of [0.4, 0.7, 1.0, 1.3, 1.7, 2.2]) {
            const cands = [];
            for (const d of onlyOut ? [offset, offset + 4, offset + 8, offset + 13, offset + 18] : [offset, offset + 4, offset + 8]) {
              for (const sg of [1, -1]) {
                const c = { x: pt.x + d * Math.cos(base + sg * o), y: pt.y + d * Math.sin(base + sg * o) };
                if (roomy(c.x, c.y, margin) && (!onlyOut || outward(c))) cands.push(c);
              }
              if (cands.length) break;
            }
            if (cands.length) { found = cands.sort((u, v) => farness(v) - farness(u))[0]; break; }
          }
          if (found) break;
        }
        if (found) { lx = found.x; ly = found.y; }
      }
      __LABEL_BOXES.push({ x0: lx - bw, y0: ly - bh, x1: lx + bw, y1: ly + bh });
    }
    expandBounds(bounds, lx, ly, 12);
    out.push(
      renderMathText(item.text || item.label || item.point, lx, ly, {
        fontSize: item.fontSize || 16,
        italic: item.italic != null ? item.italic : /^[A-Za-z]$/.test(item.text || item.label || item.point),
        fill: item.fill || th.pointText
      })
    );
  }
  return out.join('\n  ');
}

// ---------- 3. 새 생성기용 장면 도구 ----------
function enlarge(svg) {
  const k = SCALE.figure, n = (v) => String(Math.round(v * 100) / 100);
  return svg
    .replace(/(<svg [^>]*?width=")([0-9.]+)(" height=")([0-9.]+)"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '"')
    .replace(/font-size="([0-9.]+)"/g, (m, v) => `font-size="${n(v * SCALE.text)}"`)
    .replace(/stroke-width="([0-9.]+)"/g, (m, v) => `stroke-width="${n(v * SCALE.stroke)}"`);
}
function scene(options) {
  const so = options || {}, els = [], boxes = [], bounds = createBounds(), seenNames = {}, used = [];
  const use = () => { __LABEL_BOXES = boxes; };
  const grow = (...ps) => ps.forEach((p) => expandBounds(bounds, p.x, p.y, 6));
  const keep = (...ps) => { grow(...ps); used.push(...ps); };
  const dash = (o) => (o && o.dashed ? ` stroke-dasharray="${DASH.hidden}"` : '');
  const fill = (o) => (o && o.shade ? BW.shade : 'none');
  const S = {
    els, boxes, bounds,
    raw(svgText, ...extent) { els.push(svgText); grow(...extent); return S; },
    line(p, q, o) { keep(p, q); els.push(`<line x1="${fmt(p.x)}" y1="${fmt(p.y)}" x2="${fmt(q.x)}" y2="${fmt(q.y)}" stroke="#000000" stroke-width="${(o && o.width) || STROKE.main}" stroke-linecap="round"${dash(o)} />`); return S; },
    polygon(pts, o) { keep(...pts); els.push(`<polygon points="${pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ')}" fill="${fill(o)}" stroke="#000000" stroke-width="${STROKE.main}" stroke-linejoin="round"${dash(o)} />`); return S; },
    circle(c, r, o) { grow({ x: c.x - r, y: c.y - r }, { x: c.x + r, y: c.y + r }); els.push(`<circle cx="${fmt(c.x)}" cy="${fmt(c.y)}" r="${fmt(r)}" fill="${fill(o)}" stroke="#000000" stroke-width="${STROKE.main}"${dash(o)} />`); return S; },
    dot(p) { keep(p); els.push(`<circle cx="${fmt(p.x)}" cy="${fmt(p.y)}" r="2.6" fill="#000000" />`); return S; },
    ticks(p, q, count) { els.push(renderTicks(p, q, count)); return S; },
    parallel(p, q, count, reverse) { els.push(renderParallelMarks(p, q, count, reverse)); return S; },
    rightAngle(v, p, q, size) { use(); els.push(renderAngle(v, p, q, { type: 'right', size }, bounds, BW, els)); return S; },
    angle(v, p, q, spec) { use(); __HAS_DOT = Boolean(spec && spec.mark === 'dot'); els.push(renderAngle(v, p, q, Object.assign({}, spec), bounds, BW, els)); return S; },
    sideLength(p, q, label, o) { use(); grow(p, q); els.push(renderSideLength(p, q, label, (o && o.points) || used.slice(), bounds, BW, o)); return S; },
    pointNames(map, o) {
      use();
      const list = ((o && o.labels) || Object.keys(map)).map((s) => (typeof s === 'string' ? { point: s } : s))
        .filter((s) => { const k = s.text || s.point; if (seenNames[k]) return false; seenNames[k] = true; return true; });
      const pts = Object.keys(map).map((k) => map[k]);
      const center = (o && o.center) || { x: pts.reduce((a, p) => a + p.x, 0) / (pts.length || 1), y: pts.reduce((a, p) => a + p.y, 0) / (pts.length || 1) };
      els.push(renderPointLabels(map, list, center, bounds, BW, els)); return S;
    },
    text(t, x, y, o) { expandBounds(bounds, x, y, 14); els.push(renderMathText(t, x, y, Object.assign({ fontSize: SIZE.side }, o))); boxes.push({ x0: x - 9, y0: y - 9, x1: x + 9, y1: y + 9 }); return S; },
    fraction(num, den, x, y, o) { expandBounds(bounds, x, y, 16); els.push(renderFraction(num, den, x, y, o)); boxes.push({ x0: x - 9, y0: y - 14, x1: x + 9, y1: y + 14 }); return S; },
    svg() { return enlarge(wrapSvg(els, bounds, so)); }
  };
  return S;
}

// ---------- 4. 자동 일관화 층: 모든 renderFigure 결과에 적용 ----------
function normalize(svg) {
  svg = String(svg);
  const root = /<svg\b[^>]*>/.exec(svg);
  if (!root || root[0].indexOf('data-figstyle') >= 0) return svg;
  const vb = /viewBox=["']\s*[-\d.]+[ ,]+[-\d.]+[ ,]+([\d.]+)/.exec(root[0]), w = /\swidth=["']([\d.]+)(?:px)?["']/.exec(root[0]);
  const k = vb && w && +vb[1] > 0 && +w[1] > 0 ? w[1] / vb[1] : 1;
  const n = (v) => String(Math.round(v * 100) / 100);
  const attr = (s, name) => { const m = new RegExp('(?:^|\\s)' + name + '=(["\'])(.*?)\\1').exec(s); return m ? m[2] : null; };
  svg = svg.replace(/<([a-zA-Z][\w-]*)((?:\s+[^\s<>=\/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)(\s*\/?)>/g, (all, tag, a, end) => {
    if (!a) return all;
    // 글꼴 (고정폭 글꼴은 자리 맞춤용이라 그대로)
    a = a.replace(/(\sfont-family=)(?:"([^"]*)"|'([^']*)')/g, (m, p, v1, v2) => (/mono|courier|consolas/i.test(v1 || v2) ? m : `${p}"${FONT}"`));
    a = a.replace(/(font-family:\s*)(?![^;"]*(?:mono|ourier|onsolas))[^;"]+/g, '$1Times New Roman, Georgia, Malgun Gothic, serif');
    // 글자 크기 하한·상한 (키울 때는 1.2배까지만: 겹침 방지)
    a = a.replace(/(\sfont-size=["']|font-size:\s*)([\d.]+)(?=(?:px)?\s*["';])/g, (m, p, v) => {
      const e = v * k;
      if (e < SIZE.min - 0.05) return p + n(Math.min(SIZE.min / k, v * 1.2));
      if (e > SIZE.max + 0.05) return p + n(SIZE.max / k);
      return m;
    });
    // 선 굵기 (글자의 흰 테두리와 흰 선은 그대로)
    if (tag !== 'text' && tag !== 'tspan' && !/^(#fff(fff)?|white)$/i.test(attr(a, 'stroke') || '')) {
      a = a.replace(/(\sstroke-width=["']|stroke-width:\s*)([\d.]+)(?=(?:px)?\s*["';])/g, (m, p, v) => {
        const e = v * k, b = SCREEN_STROKE.find((r) => e >= r[0] && e < r[1]);
        return b ? p + n(b[2] / k) : m;
      });
    }
    // 점선 간격: 치수용 / 가려진 선용 두 가지 (아주 촘촘한 점선과 긴 간격은 그대로)
    a = a.replace(/(\sstroke-dasharray=["']|stroke-dasharray:\s*)([\d.]+)[ ,]+([\d.]+)(?=\s*["';])/g, (m, p, d1, d2) => {
      const e = d1 * k;
      if (e <= 2.2 || e > 7.5 || d2 * k > 10) return m;
      const t = e <= 4.7 ? SCREEN_DASH.dim : SCREEN_DASH.hidden;
      return p + n(t[0] / k) + ',' + n(t[1] / k);
    });
    // 거의 검정은 검정으로
    a = a.replace(/(\s(?:fill|stroke)=["'])#(?:000|111|111111|111827|222|222222)(?=["'])/g, '$1#000000');
    // 눈금처럼 아주 짧은 선에는 화살표를 달지 않는다
    if (tag === 'line' && /marker-(start|mid|end)=/.test(a) && attr(a, 'data-leader') == null) {
      const len = Math.hypot(attr(a, 'x2') - attr(a, 'x1'), attr(a, 'y2') - attr(a, 'y1')) * k;
      if (len < 14) a = a.replace(/\smarker-(start|mid|end)=(?:"[^"]*"|'[^']*')/g, '');
    }
    return '<' + tag + a + end + '>';
  });
  const hasFamily = /(?:^|\s)font-family=/.test(root[0]);
  return svg.replace(/<svg\b/, `<svg data-figstyle="1"${hasFamily ? '' : ` font-family="${FONT}"`}`);
}
// ---------- 5. 글자 비키기 (11/28 Flash 2차: 선이 길이·각 글자를 가로지름). 중등 단원만 켠다 ----------
// 실선이 지나가는 글자는 가장 가까운 빈자리로 조금(최대 18px) 옮기고, 점선(치수선)만 지나가면 글자에 흰 테두리를 둘러 선을 끊는다.
// 옛 자리에서 새 자리까지 다른 선을 넘지 않으므로 각 글자가 옆 각으로 넘어가지 않는다. 옮길 곳이 없으면 그대로 둔다(검사기 L32 가 잡음).
function declutter(svg) {
  if (/transform=\s*["'](?!rotate)|<pattern\b|<mask|clip-path/.test(svg) || svg.indexOf('<svg', 5) > 0) return svg;
  const at = (s, k) => { const m = new RegExp('(?:^|[ \\t\\n])' + k + '="([^"]*)"').exec(s); return m ? m[1] : null; };
  const root = /<svg\b[^>]*>/.exec(svg)[0];
  const vb = (at(root, 'viewBox') || '').split(/[ ,]+/).map(Number);
  if (vb.length !== 4) return svg;
  const k = parseFloat(at(root, 'width')) / vb[2] || 1;
  const blank = svg.replace(/<(defs|marker)\b[\s\S]*?<\/\1>/g, (m) => ' '.repeat(m.length));
  const T = [], twins = []; // twins: 흰 테두리용으로 따로 깐 같은 글자(본 글자와 함께 움직인다)
  for (const m of blank.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const a = m[1], t = m[2].replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, 'x').trim();
    const fs = +(at(a, 'font-size') || 13), x = +at(a, 'x'), y = +at(a, 'y');
    if (!t || at(a, 'x') == null || !isFinite(x) || !isFinite(y)) continue;
    if (/stroke(="|:\s*)#fff/i.test(a) && /fill(="|:\s*)#fff/i.test(a)) { twins.push({ i: m.index, all: m[0], key: x + ',' + y + t }); continue; }
    const w = [...t].reduce((s, ch) => s + (/[ .,°()\-+−]/.test(ch) ? 0.36 : /[가-힣]/.test(ch) ? 0.95 : 0.52), 0) * fs;
    const an = at(a, 'text-anchor') || 'start';
    const cx = an === 'middle' ? x : an === 'end' ? x - w / 2 : x + w / 2;
    const cy = /central|middle/.test(a) ? y : y - fs * 0.33;
    const r = /rotate\(\s*(-?[\d.]+)(?:[ ,]+(-?[\d.]+)[ ,]+(-?[\d.]+))?/.exec(a);
    const th = r ? (r[1] * Math.PI) / 180 : 0, ox = r ? +(r[2] || 0) : 0, oy = r ? +(r[3] || 0) : 0;
    const wx = r ? ox + (cx - ox) * Math.cos(th) - (cy - oy) * Math.sin(th) : cx;
    const wy = r ? oy + (cx - ox) * Math.sin(th) + (cy - oy) * Math.cos(th) : cy;
    // 길이·각·미지수 식만 옮긴다(눈금 숫자·점 이름 제외)
    const target = /\d.*(°|cm|(?<![a-z])m(?![a-z]))|[xy]\s*°|°\s*[+\-−]/.test(t);
    T.push({ i: m.index, all: m[0], key: x + ',' + y + t, t,x: wx, y: wy, hw: w / 2, hh: fs * 0.3, th, target });
  }
  if (!T.some((b) => b.target)) return svg;
  const seg = [];
  const push = (p, q, dash) => { if (p.concat(q).every(isFinite)) seg.push({ p, q, dash }); };
  for (const m of blank.matchAll(/<(line|polygon|polyline|path|circle)\b([^>]*)>/g)) {
    const tag = m[1], a = m[2], st = at(a, 'stroke');
    if (!st || st === 'none' || /^(#fff(fff)?|white)$/i.test(st) || /transform=/.test(a)) continue;
    const d = /dasharray/.test(a);
    if (tag === 'line') push([+at(a, 'x1'), +at(a, 'y1')], [+at(a, 'x2'), +at(a, 'y2')], d);
    else if (tag === 'circle') {
      const c = [+at(a, 'cx'), +at(a, 'cy')], r = +at(a, 'r');
      for (let j = 0; j < 36; j++) push([c[0] + r * Math.cos(j / 36 * 2 * Math.PI), c[1] + r * Math.sin(j / 36 * 2 * Math.PI)], [c[0] + r * Math.cos((j + 1) / 36 * 2 * Math.PI), c[1] + r * Math.sin((j + 1) / 36 * 2 * Math.PI)], d);
    } else if (tag !== 'path') {
      const P = (at(a, 'points') || '').trim().split(/\s+/).map((s) => s.split(',').map(Number));
      for (let i = 0; i + 1 < P.length; i++) push(P[i], P[i + 1], d);
      if (tag === 'polygon' && P.length > 2) push(P[P.length - 1], P[0], d);
    } else {
      let cur = null, start = null;
      for (const c of (at(a, 'd') || '').matchAll(/([MLQAZHVCmlqazhvc])([^MLQAZHVCmlqazhvc]*)/g)) {
        const v = (c[2].match(/-?[\d.]+/g) || []).map(Number), op = c[1];
        if (op === 'M') { cur = [v[0], v[1]]; start = cur; for (let i = 2; i + 1 < v.length; i += 2) { push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; } }
        else if (op === 'L') for (let i = 0; i + 1 < v.length; i += 2) { if (cur) push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; }
        else if (op === 'Q' && cur) { const s = cur; for (let j = 1; j <= 12; j++) { const u = j / 12, n = [0, 1].map((e) => (1 - u) * (1 - u) * s[e] + 2 * u * (1 - u) * v[e] + u * u * v[2 + e]); push(cur, n, d); cur = n; } }
        else if (op === 'Z' && cur && start) { push(cur, start, d); cur = start; }
        else cur = v.length >= 2 ? [v[v.length - 2], v[v.length - 1]] : null;
      }
    }
  }
  // 선분이 (cx,cy) 중심, 각 th 로 돌아간 상자 안을 지나는 길이
  const inside = (s, cx, cy, hw, hh, th) => {
    const f = (p) => { const dx = p[0] - cx, dy = p[1] - cy; return [dx * Math.cos(th) + dy * Math.sin(th), -dx * Math.sin(th) + dy * Math.cos(th)]; };
    const A = f(s.p), B = f(s.q); let lo = 0, hi = 1;
    for (const e of [0, 1]) {
      const h = e ? hh : hw, v = B[e] - A[e];
      if (Math.abs(v) < 1e-9) { if (Math.abs(A[e]) > h) return 0; continue; }
      let t0 = (-h - A[e]) / v, t1 = (h - A[e]) / v; if (t0 > t1) [t0, t1] = [t1, t0];
      lo = Math.max(lo, t0); hi = Math.min(hi, t1);
    }
    return hi > lo ? (hi - lo) * Math.hypot(B[0] - A[0], B[1] - A[1]) : 0;
  };
  const cross = (a, b, c, d) => {
    const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
    return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0;
  };
  const edits = [];
  for (const b of T) {
    if (!b.target) continue;
    const hit = seg.filter((s) => inside(s, b.x, b.y, b.hw, b.hh, b.th) > 1.5 / k);
    if (!hit.length) continue;
    if (hit.every((s) => s.dash)) {
      if (!/paint-order/.test(b.all) && !twins.some((w) => w.key === b.key)) edits.push({ b, halo: true });
      continue;
    }
    const g = 1 / k;
    let best = null;
    for (let d = 2; d <= 18 && !best; d += 1) {
      for (let j = 0; j < 24 && !best; j++) {
        const x = b.x + d * g * Math.cos(j / 24 * 2 * Math.PI), y = b.y + d * g * Math.sin(j / 24 * 2 * Math.PI);
        if (x - b.hw < vb[0] || x + b.hw > vb[0] + vb[2] || y - b.hh < vb[1] || y + b.hh > vb[1] + vb[3]) continue;
        if (seg.some((s) => inside(s, x, y, b.hw + g, b.hh + g, b.th) > 0)) continue;
        if (T.some((o) => o !== b && Math.abs(o.x - x) < o.hw + b.hw && Math.abs(o.y - y) < o.hh + b.hh + 2 * g)) continue;
        // 글자 가운데를 스치지 않던 선은 넘지 않는다
        if (seg.some((s) => inside(s, b.x, b.y, 1.5 * g, 1.5 * g, 0) === 0 && cross([b.x, b.y], [x, y], s.p, s.q))) continue;
        best = { x, y };
      }
    }
    if (best) { edits.push({ b, dx: best.x - b.x, dy: best.y - b.y }); b.x = best.x; b.y = best.y; }
  }
  const n = (v) => String(Math.round(v * 100) / 100);
  const whites = [];
  for (const e of edits.slice()) if (!e.halo) for (const w of twins) if (w.key === e.b.key) edits.push({ b: w, dx: e.dx, dy: e.dy, twin: true });
  for (const e of edits.sort((p, q) => q.b.i - p.b.i)) {
    const b = e.b;
    let s = b.all;
    if (e.halo) {
      const css = `paint-order:stroke;stroke:#ffffff;stroke-width:${n(5 / k)}px;stroke-linejoin:round;`;
      s = /^<text\b[^>]*\sstyle="/.test(s) ? s.replace(/(\sstyle=")/, '$1' + css) : s.replace('<text', `<text style="${css}"`);
    } else {
      s = s.replace(/(<(?:text|tspan)\b[^>]*?\sx=")(-?[\d.]+)/g, (m, p, v) => p + n(+v + e.dx))
        .replace(/(<(?:text|tspan)\b[^>]*?\sy=")(-?[\d.]+)/g, (m, p, v) => p + n(+v + e.dy))
        .replace(/rotate\(\s*(-?[\d.]+)[ ,]+(-?[\d.]+)[ ,]+(-?[\d.]+)/, (m, r, ox, oy) => `rotate(${r} ${n(+ox + e.dx)} ${n(+oy + e.dy)}`);
      if (!e.twin) whites.push({ x: b.x - e.dx, y: b.y - e.dy, dx: e.dx, dy: e.dy });
    }
    svg = svg.slice(0, b.i) + s + svg.slice(b.i + b.all.length);
  }
  // 옮긴 글자 밑에 깔던 흰 네모도 함께 옮긴다
  if (whites.length) svg = svg.replace(/<rect\b[^>]*>/g, (r) => {
    if (!/fill="(#fff(fff)?|white)"/i.test(r)) return r;
    const x = +at(r, 'x'), y = +at(r, 'y'), w = +at(r, 'width'), h = +at(r, 'height');
    const m = whites.find((q) => h < 30 && Math.abs(x + w / 2 - q.x) < 3 && Math.abs(y + h / 2 - q.y) < 4);
    return m ? r.replace(/(\sx=")[^"]*/, '$1' + n(x + m.dx)).replace(/(\sy=")[^"]*/, '$1' + n(y + m.dy)) : r;
  });
  return svg;
}
function install(mod) {
  const base = mod.exports && mod.exports.renderFigure;
  if (!base || base.__figstyle) return;
  const wrapped = function () { const s = normalize(base.apply(this, arguments)); return api.declutterOn ? declutter(s) : s; };
  wrapped.__figstyle = true;
  mod.exports.renderFigure = wrapped;
}
const using = (boxes, fn) => { __LABEL_BOXES = boxes || []; return fn(); };
// 기본 도구가 자기 글자칸(boxes)을 넘겨 부르는 통로
const core = {
  text: renderMathText, ticks: renderTicks, parallel: renderParallelMarks, segments: collectSegments, segHitsRect, createBounds, expandBounds, wrapSvg,
  angle: (b, hasDot, ...args) => { __HAS_DOT = hasDot; return using(b, () => renderAngle(...args)); },
  sideLength: (b, ...args) => using(b, () => renderSideLength(...args)),
  pointLabels: (b, ...args) => using(b, () => renderPointLabels(...args))
};
const api = { VERSION: '1128', FONT, SIZE, STROKE, DASH, SCALE, scene, normalize, declutter, install, enlarge, fraction: renderFraction, text: renderMathText, core };
return api;
})();
if (typeof module === 'object' && module && /figstyle\.js$/.test(module.filename || '')) module.exports = FIGSTYLE;
/**
 * common/people.js — 초등 문제 그림용 사람 그리기 공통 부품 (단일 원본, 2026-11-28)
 * 순수 SVG 문자열 함수. 외부 이미지·글꼴 없음. 브라우저와 node 둘 다 동작.
 * common/inject.py 가 units/<단원>/figure_tools.js 의 FIGSTYLE 블록 바로 뒤에 넣는다(전역 PEOPLE).
 * 사용법: common/people_spec.md
 *
 *   PEOPLE.person(cx, by, {role, pose, seed, height, facing, item, ...})  -> SVG 조각 (발바닥이 by)
 *   PEOPLE.draw(cx, by, opts)  -> {svg, box:{x0,y0,x1,y1}, attrs}
 *   PEOPLE.row(n 또는 [opts...], {x0, x1, by, height, gap, pose, seed, labels, ...}) -> {svg, xs, height, scale, boxes}
 *   PEOPLE.svg(opts, {height, pad})  -> 사람 한 명 독립 <svg>
 *   PEOPLE.queueScene({count, seed, pose, height, labels, ground}) -> 한 줄 장면 독립 <svg>
 *   PEOPLE.hand(cx, cy, {angle, skin, size, fingers, open}) / PEOPLE.reachArm(p0, p1, {...}) -> 손·팔 조각
 */
var PEOPLE = (function () {
const INK = '#2e2f3e';
const NAMED = { '빨강': '#f05454', '주황': '#ff9933', '노랑': '#ffd43b', '초록': '#5cc46a', '파랑': '#4d94f0', '보라': '#a070e8',
  '분홍': '#ff85b8', '하늘': '#7cc4f2', '청록': '#3fbfae', '남색': '#3d5a99', '검정': '#3a3b48', '하양': '#ffffff', '회색': '#a8aebc',
  '갈색': '#b87d4b', '베이지': '#e9d3a8' };
const SKINS = ['#ffe4cf', '#fcd8bb', '#f6caa5', '#ecb992', '#dda57d'];
const HAIRC = { black: '#2b2523', dark: '#45302a', brown: '#6e4a33', gray: '#a3a2a8', white: '#dcdbe0' };
const TOPS = ['#f05454', '#ff9933', '#ffd43b', '#5cc46a', '#4d94f0', '#a070e8', '#ff85b8', '#3fbfae', '#7cc4f2', '#ffffff', '#3d5a99', '#f6a5c0'];
const PANTS = ['#3d5a99', '#5677b3', '#5b5f6b', '#c9a873', '#3a3b48', '#8a5830'];
const SHOES = ['#3a3b48', '#ffffff', '#f05454', '#4d94f0', '#8a5830', '#ff85b8', '#5cc46a'];
const BAGS = ['#f05454', '#4d94f0', '#ffd43b', '#5cc46a', '#a070e8', '#ff9933', '#ff85b8'];

// 몸 비율(머리 높이 h 단위). heads = 등신
const ROLE = {
  boy:     { heads: 3.9, kid: 1, sex: 'm', cy: .56, R: .42, T: .46, B: .44, chin: 0,   neck: .11, shY: 1.08, sw: .50, waist: 1.85, hipY: 2.30, hipX: .16, legW: .26, armW: .19, hand: .12, up: .60, fore: .55, thigh: .78, shin: .70 },
  girl:    { heads: 3.9, kid: 1, sex: 'f', cy: .56, R: .42, T: .46, B: .44, chin: 0,   neck: .105, shY: 1.08, sw: .47, waist: 1.85, hipY: 2.30, hipX: .155, legW: .245, armW: .18, hand: .115, up: .60, fore: .55, thigh: .78, shin: .70 },
  man:     { heads: 4.9, kid: 0, sex: 'm', cy: .55, R: .37, T: .47, B: .46, chin: .14, neck: .125, shY: 1.15, sw: .66, waist: 2.10, hipY: 2.60, hipX: .16, legW: .285, armW: .21, hand: .13, up: .86, fore: .76, thigh: 1.12, shin: 1.06 },
  woman:   { heads: 4.8, kid: 0, sex: 'f', cy: .55, R: .355, T: .46, B: .45, chin: .16, neck: .11, shY: 1.13, sw: .54, waist: 2.00, hipY: 2.55, hipX: .15, legW: .245, armW: .18, hand: .118, up: .82, fore: .74, thigh: 1.10, shin: 1.05 },
  grandpa: { heads: 4.7, kid: 0, sex: 'm', cy: .55, R: .37, T: .47, B: .46, chin: .12, neck: .125, shY: 1.15, sw: .62, waist: 2.05, hipY: 2.50, hipX: .16, legW: .27, armW: .2, hand: .125, up: .84, fore: .74, thigh: 1.06, shin: 1.02 },
  grandma: { heads: 4.5, kid: 0, sex: 'f', cy: .55, R: .36, T: .46, B: .45, chin: .14, neck: .11, shY: 1.13, sw: .55, waist: 1.95, hipY: 2.40, hipX: .155, legW: .24, armW: .175, hand: .115, up: .78, fore: .70, thigh: 1.00, shin: .98 }
};
const ROLE_KO = { '남자아이': 'boy', '여자아이': 'girl', '아빠': 'man', '남자': 'man', '엄마': 'woman', '여자': 'woman', '할아버지': 'grandpa', '할머니': 'grandma', '선생님': 'woman' };
// 아이 키를 1로 볼 때 어른 키 (row 에서 같은 줄에 섞을 때)
const REL = { boy: 1, girl: 1, man: 1.32, woman: 1.26, grandpa: 1.24, grandma: 1.16 };
const HAIRS = ['short', 'sidepart', 'buzz', 'spiky', 'curly', 'bob', 'ponytail', 'pigtails', 'long', 'bun', 'bald'];
const HAIR_BY_ROLE = {
  boy: ['short', 'sidepart', 'buzz', 'spiky', 'curly', 'short', 'sidepart'],
  girl: ['bob', 'ponytail', 'pigtails', 'long', 'bun', 'ponytail', 'bob', 'curly'],
  man: ['short', 'sidepart', 'buzz', 'curly', 'short'],
  woman: ['bob', 'long', 'ponytail', 'bun', 'curly'],
  grandpa: ['bald', 'buzz', 'sidepart'],
  grandma: ['bun', 'curly', 'bob']
};
// 자세: 각도는 아래쪽 기준, + 는 보는 쪽(facing). [위팔, 아래팔], [넓적다리, 정강이]
const POSE = {
  stand: { armF: [9, 4], armB: [-9, -4], legF: [2, 0], legB: [-2, 0] },
  wave:  { armF: [162, 174], armB: [-9, -4], legF: [2, 0], legB: [-2, 0], open: 1 },
  walk:  { armF: [10, 18], armB: [-16, -8], legF: [19, 8], legB: [-15, -30], side: 1 },
  run:   { armF: [34, 118], armB: [-46, 18], legF: [58, -18], legB: [-24, -42], side: 1, lean: .16 },
  sit:   { armF: [20, 76], armB: [14, 72], legF: [88, 1], legB: [84, -3], side: 1, seat: 1 },
  hold:  { armF: [14, -112], armB: [-14, 112], legF: [2, 0], legB: [-2, 0] },
  back:  { armF: [9, 4], armB: [-9, -4], legF: [2, 0], legB: [-2, 0], back: 1 }
};
const POSES = ['stand', 'wave', 'walk', 'run', 'sit', 'hold', 'back'];
const POSE_KO = { '서기': 'stand', '손들기': 'wave', '손 들기': 'wave', '걷기': 'walk', '달리기': 'run', '앉기': 'sit', '들기': 'hold', '뒷모습': 'back' };
const ITEMS = ['book', 'ball', 'box', 'balloon', 'flag', 'bag'];

const fmt = (v) => String(Math.round(v * 10) / 10);
const rad = (d) => d * Math.PI / 180;
function color(c, def) { if (!c) return def; if (NAMED[c]) return NAMED[c]; return /^(#[0-9a-fA-F]{3,8}|rgb|hsl)/.test(String(c)) ? c : def; }
function rng(seed) {
  let a = 0;
  if (typeof seed === 'string') { for (let i = 0; i < seed.length; i++) a = (a * 31 + seed.charCodeAt(i)) >>> 0; } else a = (Number(seed) || 1) >>> 0;
  a = (a * 2654435761 + 12345) >>> 0;
  const next = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  next(); next();
  return { next, pick: (L) => L[Math.floor(next() * L.length) % L.length], chance: (p) => next() < p };
}
function mix(c1, c2, t) {
  const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2);
  return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

// 문제에 자주 나오는 이름으로 남녀 짐작 (모르는 이름은 seed 로)
const GIRL_NAMES = '서연 하윤 수아 지아 하은 서윤 민서 예린 유나 채원 소희 은지 지현 수빈 다은 예은 서현 나연 유진 혜원 미나 영희 지혜 수진 은서 지은 가은 윤서 소율 아린 하린 예나 서아 채은 지유 다인 수연 민지 보람 소연 지수 은비 혜진 미소 선아 수지 아영 나은 세아 예서 시은 주아 하율 이서 혜인 유리 해린 다현 소윤 민주 나래 슬기 진아 경희 정희 순희 지은이 지윤'.split(' ');
const BOY_NAMES = '민준 도윤 지훈 예준 태오 도현 지호 민수 준서 시우 하준 주원 건우 현우 우진 선우 서준 철수 태민 준호 동현 승민 재민 지성 민호 성민 준우 은우 유준 정우 승우 지환 승현 시윤 준혁 도훈 민재 현준 지후 이준 태윤 우현 진우 영수 상우 동민 준영 민규 태양 한결 시후 로운 지섭 기현 재윤 윤호 경민 형준 석진 영호 동수 길동 진호 승호 태현 민혁 도진 준수 영민 재현 성훈 대한'.split(' ');
function roleFromName(n) {
  if (!n) return null;
  n = String(n).trim();
  const F = { '엄마': 'woman', '어머니': 'woman', '이모': 'woman', '고모': 'woman', '선생님': 'woman', '할머니': 'grandma', '누나': 'girl', '언니': 'girl',
    '아빠': 'man', '아버지': 'man', '삼촌': 'man', '할아버지': 'grandpa', '형': 'boy', '오빠': 'boy' };
  if (F[n]) return F[n];
  if (GIRL_NAMES.indexOf(n) >= 0) return 'girl';
  if (BOY_NAMES.indexOf(n) >= 0) return 'boy';
  return null;
}

// ---------- 1. 속성 정하기 (seed 로 고정) ----------
function resolve(o) {
  o = o || {};
  const r = rng(o.seed == null ? 1 : o.seed);
  let role = ROLE_KO[o.role] || o.role || roleFromName(o.name) || (r.chance(0.5) ? 'boy' : 'girl');
  if (!ROLE[role]) throw new Error('PEOPLE: 모르는 role ' + role);
  const RO = ROLE[role];
  let pose = POSE_KO[o.pose] || o.pose || 'stand';
  if (!POSE[pose]) throw new Error('PEOPLE: 모르는 pose ' + pose);
  const hair = o.hair || r.pick(HAIR_BY_ROLE[role]);
  if (HAIRS.indexOf(hair) < 0) throw new Error('PEOPLE: 모르는 hair ' + hair);
  const old = role === 'grandpa' || role === 'grandma';
  const hairColor = color(o.hairColor, old ? HAIRC[r.pick(['gray', 'white', 'gray'])] : HAIRC[r.pick(['black', 'black', 'dark', 'dark', 'brown'])]);
  const skin = o.skin != null ? (typeof o.skin === 'number' ? SKINS[o.skin % SKINS.length] : o.skin) : SKINS[r.pick([0, 1, 1, 2, 2, 3, 4])];
  // 옷
  let top, sleeve, bottom;
  const tk = r.next();
  if (role === 'boy') { top = 'tee'; sleeve = tk < .6 ? 'short' : 'long'; bottom = r.chance(.6) ? 'pants' : 'shorts'; }
  else if (role === 'girl') { const k = r.next(); top = k < .3 ? 'dress' : 'tee'; sleeve = tk < .6 ? 'short' : 'long'; bottom = top === 'dress' ? 'none' : (k < .62 ? 'skirt' : k < .85 ? 'pants' : 'shorts'); }
  else if (role === 'man') { top = r.chance(.6) ? 'collar' : 'tee'; sleeve = top === 'collar' ? 'long' : (tk < .5 ? 'short' : 'long'); bottom = 'pants'; }
  else if (role === 'woman') { const k = r.next(); top = k < .3 ? 'dress' : k < .65 ? 'collar' : 'tee'; sleeve = tk < .5 ? 'short' : 'long'; bottom = top === 'dress' ? 'none' : (r.chance(.5) ? 'skirt' : 'pants'); }
  else if (role === 'grandpa') { top = 'cardigan'; sleeve = 'long'; bottom = 'pants'; }
  else { top = 'cardigan'; sleeve = 'long'; bottom = 'longskirt'; }
  if (o.top) top = o.top; if (o.sleeve) sleeve = o.sleeve; if (o.bottom) bottom = o.bottom;
  if (top === 'dress') bottom = 'none';
  const topColor = color(o.shirt, r.pick(TOPS));
  let botColor = color(o.pants, (bottom === 'skirt' || bottom === 'longskirt') ? r.pick(old ? ['#8a5830', '#5b5f6b', '#3d5a99', '#a070e8'] : TOPS) : r.pick(PANTS));
  if (botColor === topColor) botColor = bottom === 'pants' || bottom === 'shorts' ? '#3d5a99' : '#5b5f6b';
  const shoes = color(o.shoes, r.pick(old ? ['#3a3b48', '#8a5830'] : SHOES));
  const bag = o.bag != null ? o.bag : (RO.kid && r.chance(.35));
  const bagColor = color(o.bagColor, r.pick(BAGS));
  const glasses = o.glasses != null ? o.glasses : r.chance({ boy: .08, girl: .06, man: .3, woman: .15, grandpa: .65, grandma: .45 }[role]);
  const facing = o.facing === -1 || o.facing === 'left' ? -1 : 1;
  const item = o.item || (pose === 'hold' ? r.pick(['book', 'ball', 'box', 'balloon']) : null);
  if (item && ITEMS.indexOf(item) < 0) throw new Error('PEOPLE: 모르는 item ' + item);
  const itemColor = color(o.itemColor, r.pick(BAGS));
  const back = !!(o.back || POSE[pose].back);
  const hat = !!o.hat, hatColor = color(typeof o.hat === 'string' ? o.hat : o.hatColor, '#f05454');
  return { hat, hatColor, role, pose, hair, hairColor, skin, top, sleeve, bottom, topColor, botColor, shoes, bag, bagColor, glasses, facing, item, itemColor, back,
    tie: r.pick(['#f05454', '#ff85b8', '#ffd43b', '#4d94f0', '#a070e8']), sock: r.chance(.7) ? '#ffffff' : null };
}

// ---------- 2. 그리기 바탕 ----------
function canvas(cx, by, h, f, footY, ow) {
  const out = [];
  const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  const boxes = {}; let sec = 'ground';
  const X = (x) => cx + f * x * h, Y = (y) => by + (y - footY) * h;
  const grow1 = (b, px, py, r) => { b.x0 = Math.min(b.x0, px - r); b.x1 = Math.max(b.x1, px + r); b.y0 = Math.min(b.y0, py - r); b.y1 = Math.max(b.y1, py + r); };
  const grow = (px, py, r) => { grow1(box, px, py, r); grow1(boxes[sec] = boxes[sec] || { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }, px, py, r); };
  const P = (x, y, r) => { const a = X(x), b = Y(y); grow(a, b, (r || 0) * h + ow / 2); return fmt(a) + ',' + fmt(b); };
  const st = (o, fill) => {
    o = o || {};
    let s = ` fill="${fill || 'none'}"`;
    if (o.stroke !== false) s += ` stroke="${o.stroke || INK}" stroke-width="${fmt(o.sw || ow)}" stroke-linejoin="round" stroke-linecap="round"`;
    if (o.opacity != null) s += ` opacity="${o.opacity}"`;
    return s;
  };
  const C = {
    out, box, boxes, X, Y, h, ow,
    section(name) { sec = name; out.push('\u0001' + name); },
    d(cmds) {
      return cmds.map((c) => {
        if (c[0] === 'Z') return 'Z';
        const ps = []; for (let i = 1; i < c.length; i += 2) ps.push(P(c[i], c[i + 1]));
        return c[0] + ps.join(' ');
      }).join(' ');
    },
    path(cmds, fill, o) { out.push(`<path d="${C.d(cmds)}"${st(o, fill)}/>`); },
    poly(pts, fill, o) { C.path(pts.map((p, i) => [i ? 'L' : 'M', p[0], p[1]]).concat([['Z']]), fill, o); },
    blob(pts, fill, o) { C.path(smooth(pts), fill, o); },
    ellipse(x, y, rx, ry, fill, o) {
      o = o || {};
      const rot = (o.rot || 0) * f;
      const a = X(x), b = Y(y), RX = rx * h, RY = ry * h;
      grow(a, b, Math.max(RX, RY) + ow / 2);
      out.push(`<ellipse cx="${fmt(a)}" cy="${fmt(b)}" rx="${fmt(RX)}" ry="${fmt(RY)}"${rot ? ` transform="rotate(${fmt(rot)} ${fmt(a)} ${fmt(b)})"` : ''}${st(o, fill)}/>`);
    },
    // 굵은 외곽선 + 평면색 팔다리 (관절은 둥글게)
    limb(pts, w, fill, o) {
      o = o || {};
      const pp = pts.map((p) => P(p[0], p[1], w / 2)).join(' ');
      if (o.stroke !== false) out.push(`<polyline points="${pp}" fill="none" stroke="${INK}" stroke-width="${fmt(w * h + 2 * ow)}" stroke-linecap="round" stroke-linejoin="round"/>`);
      out.push(`<polyline points="${pp}" fill="none" stroke="${fill}" stroke-width="${fmt(w * h)}" stroke-linecap="round" stroke-linejoin="round"/>`);
    },
    line(pts, w, col) { out.push(`<polyline points="${pts.map((p) => P(p[0], p[1])).join(' ')}" fill="none" stroke="${col || INK}" stroke-width="${fmt(w)}" stroke-linecap="round" stroke-linejoin="round"/>`); },
    raw(s) { out.push(s); }
  };
  return C;
}
// 닫힌 매끈한 곡선(Catmull-Rom → 베지에)
function smooth(pts) {
  const n = pts.length, cmds = [['M', pts[0][0], pts[0][1]]];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    cmds.push(['C', p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]]);
  }
  cmds.push(['Z']);
  return cmds;
}
const arcPts = (cx, cy, rx, ry, a0, a1, n, wob) => {   // 수학 각도(위가 +), y 는 아래가 +
  const L = [];
  for (let i = 0; i <= n; i++) {
    const a = rad(a0 + (a1 - a0) * i / n), k = wob ? (i % 2 ? 1 + wob : 1) : 1;
    L.push([cx + rx * k * Math.cos(a), cy - ry * k * Math.sin(a)]);
  }
  return L;
};
const tr = (L, dx, dy) => L.map((p) => [p[0] + dx, p[1] + dy]);
const mirror = (L) => L.map((p) => [-p[0], p[1]]).reverse();

// ---------- 3. 머리카락 ----------
// 반환: {back: [모양...], front: [모양...]}  모양 = {pts, sharp} 또는 {ell:[x,y,rx,ry,rot], fill}
function hairShapes(A, RO, backView) {
  const R = RO.R, T = RO.T, hc = A.hairColor, st = A.hair;
  const skull = (ex, ey, wob, n) => arcPts(0, -.02, R + ex, T + ey, 192, -12, n || 12, wob);
  const back = [], front = [];
  const add = (L, pts, extra) => L.push(Object.assign({ pts, fill: hc }, extra || {}));
  if (backView) {
    if (st === 'bald') {
      add(front, [[-R - .01, -.12], [-R * .7, .1], [0, .16], [R * .7, .1], [R + .01, -.12], [R + .03, .2], [R * .6, .36], [0, .4], [-R * .6, .36], [-R - .03, .2]]);
      return { back, front };
    }
    const wob = st === 'curly' ? .06 : 0, spiky = st === 'spiky';
    let nape = [[R + .03, .26], [R * .55, .36], [0, .38], [-R * .55, .36], [-R - .03, .26]];
    if (st === 'bob') nape = [[R + .1, .38], [R * .5, .44], [-R * .5, .44], [-R - .1, .38]];
    if (st === 'long') nape = [[R + .14, .95], [R * .4, 1.02], [-R * .4, 1.02], [-R - .14, .95]];
    const top = skull(st === 'buzz' ? .02 : .05, st === 'buzz' ? .03 : .07, wob || (spiky ? .14 : 0), spiky ? 14 : 16);
    add(front, top.concat(nape), { sharp: spiky });
    if (st === 'ponytail') add(front, [[-.1, -.1], [.1, -.1], [.14, .35], [.06, .82], [-.06, .82], [-.14, .35]]);
    if (st === 'pigtails') { add(front, [[R - .05, .0], [R + .3, .25], [R + .16, .66], [R + .02, .3]]); add(front, mirror([[R - .05, .0], [R + .3, .25], [R + .16, .66], [R + .02, .3]])); }
    if (st === 'bun') front.push({ ell: [0, -T + .02, .2, .19], fill: hc });
    if (st === 'ponytail') front.push({ ell: [0, -.1, .07, .05], fill: A.tie });
    return { back, front };
  }
  // 앞모습
  switch (st) {
    case 'short': {
      const u = RO.kid ? 0 : .08;   // 어른은 이마를 더 드러낸다
      add(front, skull(.05, .07).concat([[R + .03, .1 - u * 1.5], [R - .03, .1 - u * 1.5], [R - .04, -.12 - u], [R * .6, -.22 - u], [R * .2, -.18 - u], [-R * .2, -.23 - u], [-R * .6, -.19 - u], [-R + .04, -.12 - u], [-R + .03, .1 - u * 1.5], [-R - .03, .1 - u * 1.5]]));
      break;
    }
    case 'sidepart': {
      const u = RO.kid ? 0 : .06;
      add(front, skull(.06, .08).concat([[R + .03, .08 - u], [R - .03, .08 - u], [R - .05, -.16 - u], [R * .55, -.3 - u * .5], [R * .1, -.3 - u * .5], [-R * .3, -.2 - u], [-R * .7, -.1 - u], [-R + .03, .0 - u], [-R + .03, .08 - u], [-R - .03, .08 - u]]));
      break;
    }
    case 'buzz':
      add(front, skull(.02, .035).concat([[R + .01, -.02], [R - .03, -.02], [R - .06, -.2], [R * .5, -.31], [-R * .5, -.31], [-R + .06, -.2], [-R + .03, -.02], [-R - .01, -.02]]));
      break;
    case 'spiky':
      add(front, skull(.04, .06, .16, 14).concat([[R + .03, .06], [R - .03, .06], [R - .04, -.12], [R * .6, -.24], [R * .38, -.13], [R * .12, -.25], [-R * .14, -.14], [-R * .4, -.25], [-R * .66, -.15], [-R + .04, -.12], [-R + .03, .06], [-R - .03, .06]]), { sharp: true });
      break;
    case 'curly':
      add(front, skull(.08, .09, .07, 18).concat([[R + .07, .14], [R - .02, .1], [R - .04, -.1], [R * .55, -.2], [0, -.17], [-R * .55, -.2], [-R + .04, -.1], [-R + .02, .1], [-R - .07, .14]]));
      break;
    case 'bob':
      add(back, arcPts(0, -.02, R + .11, T + .1, 200, -20, 12).concat([[R + .12, .4], [R * .45, .44], [-R * .45, .44], [-R - .12, .4]]));
      add(front, skull(.07, .09).concat([[R + .1, .34], [R - .01, .34], [R - .03, .0], [R * .6, -.13], [0, -.12], [-R * .6, -.13], [-R + .03, .0], [-R + .01, .34], [-R - .1, .34]]));
      break;
    case 'long':
      add(back, arcPts(0, -.02, R + .12, T + .1, 205, -25, 12).concat([[R + .2, .95], [R * .3, 1.02], [-R * .3, 1.02], [-R - .2, .95]]));
      add(front, skull(.07, .09).concat([[R + .1, .5], [R - .01, .45], [R - .02, .02], [R * .6, -.22], [R * .15, -.36], [0, -T + .1], [-R * .15, -.36], [-R * .6, -.22], [-R + .02, .02], [-R + .01, .45], [-R - .1, .5]]));
      break;
    case 'ponytail':
      add(back, [[-R * .3, -T + .02], [-R - .14, -.3], [-R - .34, .05], [-R - .3, .5], [-R - .2, .66], [-R - .12, .3], [-R * .5, -.1]]);
      add(front, skull(.06, .08).concat([[R + .03, .1], [R - .03, .1], [R - .04, -.12], [R * .45, -.25], [-R * .05, -.17], [-R * .5, -.22], [-R + .04, -.1], [-R + .03, .1], [-R - .03, .1]]));
      front.push({ ell: [-R - .08, -.3, .07, .05, -40], fill: A.tie, late: true });
      break;
    case 'pigtails': {
      const tail = [[R - .04, -.08], [R + .3, .18], [R + .2, .62], [R + .1, .58], [R + .02, .25]];
      add(back, tail); add(back, mirror(tail));
      add(front, skull(.06, .08).concat([[R + .04, .08], [R - .03, .08], [R - .03, -.08], [R * .5, -.2], [R * .1, -.3], [0, -T + .12], [-R * .1, -.3], [-R * .5, -.2], [-R + .03, -.08], [-R + .03, .08], [-R - .04, .08]]));
      front.push({ ell: [R + .06, -.06, .06, .06], fill: A.tie, late: true });
      front.push({ ell: [-R - .06, -.06, .06, .06], fill: A.tie, late: true });
      break;
    }
    case 'bun':
      back.push({ ell: [0, -T - .1, .19, .17], fill: hc });
      add(front, skull(.03, .045).concat([[R + .02, .02], [R - .03, .02], [R - .06, -.18], [R * .5, -.31], [.04, -.28], [-.04, -.28], [-R * .5, -.31], [-R + .06, -.18], [-R + .03, .02], [-R - .02, .02]]));
      break;
    case 'bald':
      front.push({ ell: [R - .02, -.0, .085, .19, 8], fill: hc });
      front.push({ ell: [-R + .02, -.0, .085, .19, -8], fill: hc });
      break;
  }
  return { back, front };
}
function drawShapes(C, L, hx, cy) {
  L.forEach((s) => {
    if (s.ell) { const e = s.ell; C.ellipse(hx + e[0], cy + e[1], e[2], e[3], s.fill, { rot: e[4] || 0 }); return; }
    const pts = tr(s.pts, hx, cy);
    if (s.sharp) C.poly(pts, s.fill); else C.blob(pts, s.fill);
  });
}

// ---------- 4. 물건 ----------
function drawItem(C, A, kind, x, y, s) {
  const ic = A.itemColor;
  if (kind === 'book') {
    C.poly([[x - .32 * s, y - .25 * s], [x + .32 * s, y - .25 * s], [x + .32 * s, y + .25 * s], [x - .32 * s, y + .25 * s]], ic);
    C.poly([[x - .26 * s, y - .19 * s], [x + .02 * s, y - .19 * s], [x + .02 * s, y - .03 * s], [x - .26 * s, y - .03 * s]], '#ffffff', { sw: C.ow * .7 });
    C.line([[x + .22 * s, y - .25 * s], [x + .22 * s, y + .25 * s]], C.ow * .8);
  } else if (kind === 'ball') {
    C.ellipse(x, y, .3 * s, .3 * s, ic);
    C.path([['M', x - .3 * s, y], ['Q', x, y + .12 * s, x + .3 * s, y]], 'none', { sw: C.ow * .8 });
    C.path([['M', x, y - .3 * s], ['Q', x - .1 * s, y, x, y + .3 * s]], 'none', { sw: C.ow * .8 });
  } else if (kind === 'box') {
    C.poly([[x - .3 * s, y - .28 * s], [x + .3 * s, y - .28 * s], [x + .3 * s, y + .28 * s], [x - .3 * s, y + .28 * s]], ic);
    C.poly([[x - .06 * s, y - .28 * s], [x + .06 * s, y - .28 * s], [x + .06 * s, y + .28 * s], [x - .06 * s, y + .28 * s]], '#ffffff', { sw: C.ow * .7 });
  } else if (kind === 'balloon') {
    C.line([[x, y], [x + .05, y - .45], [x - .03, y - .85]], C.ow * .7);
    C.ellipse(x - .03, y - 1.2, .3, .36, ic);
    C.ellipse(x - .12, y - 1.32, .06, .09, '#ffffff', { stroke: false, opacity: .55 });
    C.poly([[x - .07, y - .82], [x + .01, y - .82], [x - .03, y - .87]], ic, { sw: C.ow * .7 });
  } else if (kind === 'flag') {
    C.line([[x, y + .2], [x, y - .95]], C.ow * 1.3, '#8a5830');
    C.poly([[x, y - .95], [x + .5, y - .8], [x, y - .62]], ic);
  } else if (kind === 'bag') {
    C.path([['M', x - .12, y + .02], ['Q', x, y - .16, x + .12, y + .02]], 'none', { sw: C.ow * 1.2 });
    C.poly([[x - .22, y + .02], [x + .22, y + .02], [x + .25, y + .38], [x - .25, y + .38]], ic);
  }
}

// ---------- 5. 사람 한 명 ----------
function draw(cx, by, opts) {
  opts = opts || {};
  const A = resolve(opts);
  const RO = ROLE[A.role];
  const PS = Object.assign({}, POSE[A.pose]);
  if (A.pose === 'hold' && (A.item === 'balloon' || A.item === 'flag')) { PS.armF = [160, 172]; PS.armB = [-9, -4]; }
  if (A.pose === 'hold' && A.item === 'bag') { PS.armF = [8, 3]; PS.armB = [-9, -4]; }
  const H = +(opts.height || 100), h = H / RO.heads, f = A.facing;
  const ow = Math.max(1.1, Math.min(2.3, h * .075));
  const side = !!PS.side, lean = PS.lean || 0;
  const { cy, R, T, B, shY, hipY, hipX: hx0, legW, armW } = RO;
  const hipX = side ? hx0 * .6 : hx0;
  const sw = side ? RO.sw * .9 : RO.sw;
  const LN = (x, y) => [x + lean * (hipY - y), y];         // 상체 기울이기
  // 다리
  const leg = (hip, a) => {
    const k = [hip[0] + RO.thigh * Math.sin(rad(a[0])), hip[1] + RO.thigh * Math.cos(rad(a[0]))];
    const an = [k[0] + RO.shin * Math.sin(rad(a[1])), k[1] + RO.shin * Math.cos(rad(a[1]))];
    return { hip, k, an, a2: a[1] };
  };
  const legB = leg([-hipX, hipY], PS.legB), legF = leg([hipX, hipY], PS.legF);
  const shoeRx = legW * (RO.kid ? .66 : .74), shoeRy = legW * (RO.kid ? .36 : .34);
  const shoe = (L, outward) => {
    if (!side) return { x: L.an[0] + outward * .025, y: L.an[1] + .06, rot: 0, bot: L.an[1] + .06 + shoeRy };
    const t = rad(L.a2), d = [Math.sin(t), Math.cos(t)], toe = [Math.cos(t), -Math.sin(t)];
    const x = L.an[0] + toe[0] * shoeRx * .45 + d[0] * .05, y = L.an[1] + toe[1] * shoeRx * .45 + d[1] * .05;
    const rot = Math.atan2(toe[1], toe[0]) * 180 / Math.PI;
    const ext = Math.sqrt(Math.pow(shoeRx * Math.sin(rad(rot)), 2) + Math.pow(shoeRy * Math.cos(rad(rot)), 2));
    return { x, y, rot, bot: y + ext };
  };
  const shB = shoe(legB, -1), shF = shoe(legF, 1);
  const footY = Math.max(shB.bot, shF.bot);
  const C = canvas(cx, by, h, f, footY, ow);
  const sk = A.skin, skLine = mix(sk, '#8a4a2a', .45);
  C.section('ground');
  // 그림자
  C.ellipse((legB.an[0] + legF.an[0]) / 2, footY, Math.max(.5, Math.abs(legF.an[0] - legB.an[0]) / 2 + .35), .09, '#000', { stroke: false, opacity: .08 });
  // 의자(앉기)
  if (PS.seat && opts.seat !== false) {
    const sy = hipY + legW * .5, sx0 = -.45, sx1 = .5;
    C.limb([[sx0 + .08, sy], [sx0 + .12, footY]], .09, '#b87d4b');
    C.limb([[sx1 - .08, sy], [sx1 - .12, footY]], .09, '#b87d4b');
    C.poly([[sx0, sy], [sx1, sy], [sx1, sy + .13], [sx0, sy + .13]], '#e0b088');
  }
  // 머리 위치
  const head = LN(0, cy), hxp = head[0], hyp = head[1];
  const HS = hairShapes(A, RO, A.back);
  C.section('hairback');
  if (!A.back) drawShapes(C, HS.back, hxp, hyp);
  // 팔 계산
  const shJ = (s) => { const p = LN(s * (sw - .11), shY + .13); return p; };
  const arm = (s, a) => {
    const sp = shJ(s), e = [sp[0] + RO.up * Math.sin(rad(a[0])), sp[1] + RO.up * Math.cos(rad(a[0]))];
    const w = [e[0] + RO.fore * Math.sin(rad(a[1])), e[1] + RO.fore * Math.cos(rad(a[1]))];
    return { sp, e, w, a2: a[1] };
  };
  const aB = arm(-1, PS.armB), aF = arm(1, PS.armF);
  const drawArm = (a) => {
    const pts = [a.sp, a.e, a.w];
    if (A.sleeve === 'long' || A.top === 'cardigan') {
      C.limb(pts, armW * 1.12, A.top === 'cardigan' ? A.topColor : A.topColor);
    } else {
      C.limb(pts, armW, sk);
      const t = .42, m = [a.sp[0] + (a.e[0] - a.sp[0]) * t, a.sp[1] + (a.e[1] - a.sp[1]) * t];
      C.limb([a.sp, m], armW * 1.38, A.top === 'dress' ? A.topColor : A.topColor);
    }
  };
  const drawHand = (a, open) => {
    const t = rad(a.a2), d = [Math.sin(t), Math.cos(t)];
    const hr = RO.hand * (open ? 1.15 : 1);
    const x = a.w[0] + d[0] * hr * .55, y = a.w[1] + d[1] * hr * .55;
    const rot = -a.a2;
    if (open) C.ellipse(x - d[1] * hr * .7 * -1, y + d[0] * hr * .7 * -1, hr * .35, hr * .55, sk, { rot: rot + 35 });
    C.ellipse(x, y, hr * .9, hr * 1.12, sk, { rot });
  };
  // 뒤쪽 팔(옆 자세에서 몸 뒤)
  const noArms = !!opts.noArms;
  C.section('arms');
  if (side && !noArms) { drawArm(aB); drawHand(aB); }
  C.section('legs');
  // 엉덩이(바지)
  const hw = hipX + legW / 2 + (RO.sex === 'f' && !RO.kid ? .07 : .04);
  const pantsLike = A.bottom === 'pants' || A.bottom === 'shorts';
  if (pantsLike) C.path([['M', -hw, hipY - .22], ['L', hw, hipY - .22], ['L', hw + .01, hipY + .06], ['Q', hipX * .4, hipY + .2, 0, hipY + .2], ['Q', -hipX * .4, hipY + .2, -hw - .01, hipY + .06], ['Z']], A.botColor);
  // 다리
  [legB, legF].forEach((L) => {
    const pts = [L.hip, L.k, L.an];
    const along = (t) => t <= .5 ? [L.hip[0] + (L.k[0] - L.hip[0]) * t * 2, L.hip[1] + (L.k[1] - L.hip[1]) * t * 2] : [L.k[0] + (L.an[0] - L.k[0]) * (t - .5) * 2, L.k[1] + (L.an[1] - L.k[1]) * (t - .5) * 2];
    if (A.bottom === 'pants') C.limb(pts, legW * 1.05, A.botColor);
    else {
      C.limb(pts, legW * .92, sk);
      if (A.sock && RO.kid) C.limb([along(.86), L.an], legW * .96, A.sock);
      if (A.bottom === 'shorts') C.limb([L.hip, along(.3)], legW * 1.25, A.botColor);
    }
  });
  // 신발
  [[shB, legB], [shF, legF]].forEach(([s]) => C.ellipse(s.x, s.y, shoeRx, shoeRy, A.shoes, { rot: s.rot }));
  // 치마
  const skirtTop = hipY - .28;
  if (A.bottom === 'skirt' || A.bottom === 'longskirt' || A.top === 'dress') {
    const len = A.bottom === 'longskirt' ? RO.thigh + RO.shin * .7 : (RO.kid ? .62 : RO.thigh * .85);
    const bot = hipY + len - (side ? .05 : 0), top = A.top === 'dress' ? RO.waist : skirtTop;
    const wTop = hw - .02, wBot = hw + .1 + len * .22;
    const sc = A.top === 'dress' ? A.topColor : A.botColor;
    if (PS.seat) {
      // 앉으면 치마가 넓적다리 위를 덮는다
      const kx = Math.max(legF.k[0], legB.k[0]) + legW * .55, ky = hipY - legW * .6;
      const drop = A.bottom === 'longskirt' ? RO.shin * .75 : (RO.kid ? .08 : .2);
      C.path([['M', -wTop, top], ['L', wTop, top], ['Q', kx * .6, ky - .05, kx, ky], ['L', kx + .06, hipY + legW * .5 + drop], ['Q', kx * .5, hipY + legW * .7 + drop, -hw - .06, hipY + .3], ['Z']], sc);
    } else C.path([['M', -wTop, top], ['L', wTop, top], ['L', wBot, bot - .04], ['Q', 0, bot + .06, -wBot, bot - .04], ['Z']], sc);
  }
  C.section('body');
  // 목
  const nw = RO.neck;
  C.poly([LN(-nw, cy + .3), LN(nw, cy + .3), LN(nw, shY + .08), LN(-nw, shY + .08)], sk);
  // 몸통
  const ww = RO.sex === 'f' && !RO.kid ? sw * .74 : sw * .88;
  const hem = A.top === 'dress' ? RO.waist + .06 : hipY + (pantsLike ? .08 : .04);
  const hwT = A.top === 'dress' ? ww : Math.max(hw + .02, RO.sex === 'm' ? sw * .7 : 0);
  const top = shY;
  const tp = [['M', ...LN(-nw - .05, top)], ['L', ...LN(nw + .05, top)], ['C', ...LN(sw - .14, top), ...LN(sw, top + .02), ...LN(sw + .01, top + .2)],
    ['L', ...LN(ww, RO.waist)], ['L', ...LN(hwT, hem)], ['Q', ...LN(0, hem + .04), ...LN(-hwT, hem)], ['L', ...LN(-ww, RO.waist)],
    ['L', ...LN(-sw - .01, top + .2)], ['C', ...LN(-sw, top + .02), ...LN(-sw + .14, top), ...LN(-nw - .05, top)], ['Z']];
  C.path(tp, A.topColor);
  // 옷 세부
  if (!A.back) {
    if (A.top === 'collar') {
      C.path([['M', ...LN(-nw - .03, top - .005)], ['L', ...LN(0, top + .2)], ['L', ...LN(nw + .03, top - .005)], ['Z']], sk, { stroke: false });
      const fl = mix(A.topColor, '#ffffff', .55);
      C.poly([LN(-nw - .06, top - .03), LN(-.015, top + .2), LN(-nw - .15, top + .13)], fl, { sw: ow * .8 });
      C.poly([LN(nw + .06, top - .03), LN(.015, top + .2), LN(nw + .15, top + .13)], fl, { sw: ow * .8 });
      C.line([LN(0, top + .22), LN(0, hem - .05)].map((p) => p), ow * .6, mix(A.topColor, INK, .45));
    } else if (A.top === 'cardigan') {
      C.path([['M', ...LN(-nw - .06, top - .005)], ['L', ...LN(0, top + .42)], ['L', ...LN(nw + .06, top - .005)], ['Z']], '#ffffff', { sw: ow * .8 });
      C.path([['M', ...LN(-nw - .01, top - .005)], ['Q', ...LN(0, top + .12), ...LN(nw + .01, top - .005)], ['Z']], sk, { stroke: false });
      C.line([LN(0, top + .42), LN(0, hem)], ow * .8);
      [.55, .8, 1.05].forEach((t) => { const p = LN(.06, top + t); if (p[1] < hem - .05) C.ellipse(p[0], p[1], .035, .035, mix(A.topColor, INK, .5), { stroke: false }); });
    } else {
      C.path([['M', ...LN(-nw - .03, top - .005)], ['Q', ...LN(0, top + .15), ...LN(nw + .03, top - .005)], ['Z']], sk, { stroke: false });
      C.path([['M', ...LN(-nw - .03, top)], ['Q', ...LN(0, top + .15), ...LN(nw + .03, top)]], 'none', { sw: ow * .85 });
    }
    if (A.top === 'dress') C.line([LN(-ww + .02, RO.waist), LN(ww - .02, RO.waist)], ow * .7, mix(A.topColor, INK, .35));
    if (A.bag) {
      C.limb([LN(-(sw - .2), top + .02), LN(-(sw - .22), top + .62)], .07, A.bagColor);
      C.limb([LN(sw - .2, top + .02), LN(sw - .22, top + .62)], .07, A.bagColor);
    }
  } else {
    if (A.bag) {
      const p0 = LN(-sw * .72, top + .16), p1 = LN(sw * .72, hipY - .12);
      C.path([['M', p0[0] + .1, p0[1]], ['L', p1[0] - .1, p0[1]], ['Q', p1[0], p0[1], p1[0], p0[1] + .1], ['L', p1[0], p1[1] - .08], ['Q', p1[0], p1[1], p1[0] - .1, p1[1]],
        ['L', p0[0] + .1, p1[1]], ['Q', p0[0], p1[1], p0[0], p1[1] - .08], ['L', p0[0], p0[1] + .1], ['Q', p0[0], p0[1], p0[0] + .1, p0[1]], ['Z']], A.bagColor);
      const q0 = LN(-sw * .45, (top + hipY) / 2 + .12), q1 = LN(sw * .45, hipY - .22);
      C.poly([[q0[0], q0[1]], [q1[0], q0[1]], [q1[0], q1[1]], [q0[0], q1[1]]], mix(A.bagColor, '#ffffff', .3), { sw: ow * .8 });
    }
  }
  C.section('arms');
  // 앞 팔
  const fronts = side ? [aF] : [aB, aF];
  if (!noArms) fronts.forEach(drawArm);
  // 물건
  if (A.item) {
    if (A.item === 'balloon' || A.item === 'flag') drawItem(C, A, A.item, aF.w[0], aF.w[1] - .02, 1);
    else if (A.item === 'bag') drawItem(C, A, 'bag', aF.w[0] + .02, aF.w[1] + .06, 1);
    else { const mx = (aB.w[0] + aF.w[0]) / 2, my = (aB.w[1] + aF.w[1]) / 2; drawItem(C, A, A.item, mx, my + .02, RO.kid ? 1 : 1.1); }
  }
  if (!noArms) fronts.forEach((a) => drawHand(a, PS.open && a === aF));
  C.section('head');
  // 머리
  const ear = (s) => C.ellipse(hxp + s * (R - .015), hyp + .07, .075, .105, sk);
  if (side && !A.back) ear(-1); else { ear(-1); ear(1); }
  // 얼굴 윤곽(턱이 조금 좁은 달걀꼴)
  const face = [];
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2, s = Math.sin(a);
    const x = R * Math.cos(a) * (s > 0 ? 1 - RO.chin * s * s : 1), y = s > 0 ? B * s : T * s;
    face.push([hxp + x, hyp + y]);
  }
  C.blob(face, sk);
  if (A.back) {
    drawShapes(C, HS.front, hxp, hyp);
    if (A.hat) C.blob(tr(arcPts(0, -.04, R + .07, T + .11, 186, -6, 10).concat([[R + .07, -.06], [0, -.1], [-R - .07, -.06]]), hxp, hyp), A.hatColor);
  } else {
    const dx = side ? .07 : 0, big = h >= 14;
    const ex = RO.kid ? .155 : .135, ey = RO.kid ? .06 : .05, er = RO.kid ? .048 : .04;
    [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex, hyp + ey, er, er * 1.25, INK, { stroke: false }));
    if (big) [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex + .015, hyp + ey - .02, er * .35, er * .35, '#ffffff', { stroke: false }));
    if (h >= 18) [-1, 1].forEach((s) => C.path([['M', hxp + dx + s * (ex - .07), hyp + ey - .13], ['Q', hxp + dx + s * ex, hyp + ey - .17, hxp + dx + s * (ex + .07), hyp + ey - .12]], 'none', { sw: Math.max(.8, h * .032), stroke: mix(A.hairColor, INK, .3) }));
    if (big) C.path([['M', hxp + dx + .005, hyp + .14], ['Q', hxp + dx + .04, hyp + .2, hxp + dx - .01, hyp + .215]], 'none', { sw: Math.max(.8, h * .028), stroke: skLine });
    C.path([['M', hxp + dx - .075, hyp + .285], ['Q', hxp + dx, hyp + .34, hxp + dx + .075, hyp + .285]], 'none', { sw: Math.max(.9, h * .034), stroke: '#a3463c' });
    if (RO.kid) [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * .25, hyp + .2, .07, .045, '#ff8f8f', { stroke: false, opacity: .3 }));
    if (A.role === 'grandpa' || A.role === 'grandma') [-1, 1].forEach((s) => C.path([['M', hxp + dx + s * .2, hyp + .2], ['Q', hxp + dx + s * .17, hyp + .25, hxp + dx + s * .12, hyp + .3]], 'none', { sw: Math.max(.7, h * .022), stroke: skLine }));
    drawShapes(C, HS.front.filter((s) => !s.late), hxp, hyp);
    drawShapes(C, HS.front.filter((s) => s.late), hxp, hyp);
    if (A.hat) {
      const hc = A.hatColor;
      C.blob(tr(arcPts(0, -.04, R + .07, T + .11, 186, -6, 10).concat([[R + .07, -.1], [R * .4, -.16], [-R * .4, -.16], [-R - .07, -.1]]), hxp, hyp), hc);
      C.ellipse(hxp + (side ? .2 : 0), hyp - .15, side ? R * .8 : R * .92, .075, mix(hc, INK, .25));
      C.ellipse(hxp, hyp - T - .1, .05, .04, mix(hc, INK, .25), { stroke: false });
    }
    if (A.glasses && h >= 10) {
      const gr = RO.kid ? .11 : .1;
      [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex, hyp + ey, gr, gr * .85, 'none', { sw: Math.max(.9, h * .03) }));
      C.line([[hxp + dx - ex + gr, hyp + ey], [hxp + dx + ex - gr, hyp + ey]], Math.max(.9, h * .03));
    }
  }
  // 부분만 그리기: part = 'full'(기본) | 'bust'(머리+몸통) | 'head'(머리만)
  const part = opts.part || 'full';
  const allow = { full: null, bust: { hairback: 1, body: 1, arms: 1, head: 1 }, head: { hairback: 1, head: 1 } }[part];
  let cur = 'ground', body = '';
  C.out.forEach((e) => { if (e.charCodeAt(0) === 1) { cur = e.slice(1); return; } if (!allow || allow[cur]) body += e; });
  let box = C.box;
  if (allow) {
    box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    Object.keys(allow).forEach((k) => { const b = C.boxes[k]; if (b) { box.x0 = Math.min(box.x0, b.x0); box.y0 = Math.min(box.y0, b.y0); box.x1 = Math.max(box.x1, b.x1); box.y1 = Math.max(box.y1, b.y1); } });
  }
  return { svg: `<g class="person" data-role="${A.role}" data-pose="${A.pose}">${body}</g>`, box, attrs: A, height: H,
    joints: { shoulderF: [C.X(aF.sp[0]), C.Y(aF.sp[1])], shoulderB: [C.X(aB.sp[0]), C.Y(aB.sp[1])], handF: [C.X(aF.w[0]), C.Y(aF.w[1])], handB: [C.X(aB.w[0]), C.Y(aB.w[1])],
      head: [C.X(hxp), C.Y(hyp)], armWidth: armW * h, outline: ow } };
}
function person(cx, by, opts) { return draw(cx, by, opts).svg; }
// 머리(얼굴)만 또는 상반신만: (cx, cy) = 얼굴 가운데, size = 얼굴 높이(px)
function head(cx, cy, opts) {
  opts = opts || {};
  const A = resolve(opts), RO = ROLE[A.role];
  const o = Object.assign({ part: 'head' }, opts, { height: (opts.size || 36) / (RO.T + RO.B) * RO.heads });
  const d0 = draw(0, 0, o);
  return draw(cx - d0.joints.head[0], cy - d0.joints.head[1], o).svg;
}
function describe(opts) {
  const A = resolve(opts);
  return { role: A.role, pose: A.pose, hair: A.hair, top: A.top, bottom: A.bottom, glasses: A.glasses, bag: A.bag, item: A.item, back: A.back };
}
function heightFor(role, childPx) { return childPx * (REL[ROLE_KO[role] || role] || 1); }

// ---------- 6. 글자 ----------
function label(t, x, y, size) {
  if (typeof FIGSTYLE !== 'undefined' && FIGSTYLE.text) return FIGSTYLE.text(String(t), x, y, { fontSize: size });
  const e = String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<text x="${fmt(x)}" y="${fmt(y)}" font-size="${size}" text-anchor="middle" dominant-baseline="central" fill="#000000" font-family="'Malgun Gothic', sans-serif">${e}</text>`;
}

// ---------- 7. 한 줄 배치(겹치지 않게) ----------
function row(list, o) {
  o = o || {};
  const n = typeof list === 'number' ? list : list.length;
  const H0 = o.height || 90, roles = o.roles;
  const items = [];
  let prev = [];
  for (let i = 0; i < n; i++) {
    const base = typeof list === 'number' ? {} : (list[i] || {});
    let it, A;
    // 이웃(앞 두 명)과 머리 모양·윗옷 색·역할이 겹치지 않게 seed 를 골라 다양하게
    for (let t = 0; t < 12; t++) {
      it = Object.assign({ seed: 'r' + (o.seed == null ? 1 : o.seed) + '-' + i + '-' + t }, o.pose ? { pose: o.pose } : {}, o.facing != null ? { facing: o.facing } : {},
        roles ? { role: roles[i % roles.length] } : {}, o.item ? { item: o.item } : {}, o.labels && o.labels[i] != null ? { name: o.labels[i] } : {}, base);
      A = resolve(it);
      if (base.seed != null) break;
      if (!prev.some((p) => p.hair === A.hair || p.topColor === A.topColor) && !(prev[0] && prev[0].role === A.role && t < 4 && !roles)) break;
    }
    items.push(it); prev = [A].concat(prev).slice(0, 2);
  }
  const relH = (it) => it.height || H0 * (o.sameHeight ? 1 : (REL[ROLE_KO[it.role] || it.role] || 1));
  const measure = (k) => items.map((it) => { const d = draw(0, 0, Object.assign({}, it, { height: relH(it) * k })); return d.box; });
  let k = 1, B = measure(1);
  const wsum = (bx) => bx.reduce((s, b) => s + (b.x1 - b.x0), 0);
  const avail = o.x1 != null && o.x0 != null ? o.x1 - o.x0 : Infinity;
  const fsL = o.labelSize || Math.max(12, Math.min(18, H0 * .2));
  // 이름표가 서로 닿지 않을 만큼 사이를 둔다(한글 한 자 ≈ 글자 크기)
  const labelGap = (bx) => {
    if (!o.labels) return 0;
    let g = 0;
    for (let i = 0; i + 1 < n; i++) {
      const need = (String(o.labels[i] || '').length + String(o.labels[i + 1] || '').length) * fsL * .5 + fsL * .4;
      g = Math.max(g, need - ((bx[i].x1 - bx[i].x0) + (bx[i + 1].x1 - bx[i + 1].x0)) / 2);
    }
    return g;
  };
  let gap0 = Math.max(o.gap != null ? o.gap : H0 * .06, labelGap(B));
  let total = wsum(B) + gap0 * (n - 1);
  for (let it = 0; it < 3 && total > avail; it++) {
    k *= (avail - gap0 * (n - 1)) / wsum(B); B = measure(k);
    gap0 = Math.max(o.gap != null ? o.gap : H0 * .06, labelGap(B)); total = wsum(B) + gap0 * (n - 1);
  }
  let gap = gap0;
  if (isFinite(avail) && total < avail && n > 1 && o.spread !== false) {
    const extra = Math.min((avail - total) / (n - 1), (o.maxGap != null ? o.maxGap : H0 * .45) - gap0);
    if (extra > 0) { gap += extra; total += extra * (n - 1); }
  }
  let x = isFinite(avail) ? o.x0 + (o.align === 'left' ? 0 : (avail - total) / 2) : (o.x0 || 0);
  const by = o.by || 0, xs = [], boxes = [];
  let out = '';
  items.forEach((it, i) => {
    const cxp = x - B[i].x0;
    const d = draw(cxp, by, Object.assign({}, it, { height: relH(it) * k }));
    out += d.svg; xs.push(cxp); boxes.push(d.box);
    x += (B[i].x1 - B[i].x0) + gap;
  });
  if (o.labels) {
    const fs = fsL;
    const top = Math.min.apply(null, boxes.map((b) => b.y0));
    o.labels.forEach((t, i) => { if (t != null && t !== '' && i < n) out += label(t, xs[i], o.labelPos === 'above' ? top - fs * .75 : by + fs * .95, fs); });
  }
  return { svg: out, xs, height: H0 * k, scale: k, boxes, width: total, gap };
}

// ---------- 8. 독립 svg ----------
function wrap(inner, box, pad) {
  const x0 = box.x0 - pad, y0 = box.y0 - pad, w = box.x1 - box.x0 + 2 * pad, hh = box.y1 - box.y0 + 2 * pad;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(x0)} ${fmt(y0)} ${fmt(w)} ${fmt(hh)}" width="${fmt(w)}" height="${fmt(hh)}"><rect x="${fmt(x0)}" y="${fmt(y0)}" width="${fmt(w)}" height="${fmt(hh)}" fill="#ffffff"/>${inner}</svg>`;
}
function svg(opts, o) {
  o = o || {};
  const d = draw(0, 0, Object.assign({}, opts, { height: o.height || opts.height || 160 }));
  return wrap(d.svg, d.box, o.pad != null ? o.pad : 8);
}
function queueScene(o) {
  o = o || {};
  const H = o.height || 100, n = o.count || 5;
  const r = row(n, Object.assign({}, o, { by: 0, x0: 0 }));
  const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  r.boxes.forEach((b) => { box.x0 = Math.min(box.x0, b.x0); box.y0 = Math.min(box.y0, b.y0); box.x1 = Math.max(box.x1, b.x1); box.y1 = Math.max(box.y1, b.y1); });
  if (o.labels) box.y1 = Math.max(box.y1, H * .45);
  let bg = '';
  if (o.ground) bg = `<rect x="${fmt(box.x0 - 14)}" y="${fmt(-H * .08)}" width="${fmt(box.x1 - box.x0 + 28)}" height="${fmt(H * .2)}" rx="8" fill="#a6e3a1"/>`;
  return wrap(bg + r.svg, box, 12);
}

// ---------- 9. 손·팔 조각 (식탁 장면 등) ----------
function hand(x, y, o) {
  o = o || {};
  // size = 손바닥 폭(px). (x,y) = 손목. angle 0 이면 손가락이 위로.
  const sz = o.size || 14, sk = o.skin || SKINS[1], ow = o.sw || Math.max(1.1, Math.min(2.2, sz * .07)), a = o.angle || 0;
  const tf = (px, py) => { const c = Math.cos(rad(a)), s = Math.sin(rad(a)); return [x + px * c - py * s, y + px * s + py * c]; };
  const P = (px, py) => { const p = tf(px, py); return fmt(p[0]) + ',' + fmt(p[1]); };
  const finger = (p0, p1, w) => `<polyline points="${P(...p0)} ${P(...p1)}" fill="none" stroke="${INK}" stroke-width="${fmt(w + 2 * ow)}" stroke-linecap="round"/><polyline points="${P(...p0)} ${P(...p1)}" fill="none" stroke="${sk}" stroke-width="${fmt(w)}" stroke-linecap="round"/>`;
  const palm = (w, hgt) => `<path d="M${P(-w / 2, -hgt * .55)} Q${P(-w / 2, -hgt * .78)} ${P(-w * .2, -hgt * .78)} L${P(w * .25, -hgt * .78)} Q${P(w / 2, -hgt * .78)} ${P(w / 2, -hgt * .5)} L${P(w * .42, hgt * .05)} Q${P(w * .35, hgt * .25)} ${P(0, hgt * .25)} Q${P(-w * .38, hgt * .25)} ${P(-w * .45, hgt * .02)} Z" fill="${sk}" stroke="${INK}" stroke-width="${fmt(ow)}" stroke-linejoin="round"/>`;
  const fw = sz * .2, W = sz, Hh = sz * .95;
  let s = '';
  if (o.fingers != null) {
    // 손바닥이 보이게 세운 손, fingers = 편 손가락 수(0~5). 검지·중지·약지·새끼·엄지 순으로 편다.
    const up = Math.max(0, Math.min(5, Math.round(o.fingers)));
    const open = new Set([1, 2, 3, 4, 0].slice(0, up));
    const fx = [0, -W * .3, -W * .1, W * .1, W * .3], fl = [0, .95, 1.05, .95, .78];
    for (let i = 1; i < 5; i++) {
      const base = [fx[i], -Hh * .6];
      s += finger(base, open.has(i) ? [fx[i] * 1.08, -Hh * .6 - sz * fl[i] * .72] : [fx[i], -Hh * .72], fw);
    }
    s += palm(W, Hh);
    if (open.has(0)) s += finger([-W * .38, -Hh * .05], [-W * .78, -Hh * .45], fw * 1.05);
    else s += finger([-W * .36, -Hh * .02], [W * .05, -Hh * .3], fw * 1.05);   // 접은 엄지는 손바닥을 가로지른다
    return s;
  }
  // 손등이 보이는 손(물건을 잡거나 뻗은 손)
  for (let i = 1; i < 5; i++) s += finger([(-W * .3 + (i - 1) * W * .2), -Hh * .55], [(-W * .3 + (i - 1) * W * .2) * 1.05, -Hh * .55 - sz * .32], fw);
  s += palm(W, Hh * .9);
  s += finger([-W * .38, -Hh * .1], [-W * .62, -Hh * .45], fw * 1.05);
  return s;
}
function reachArm(p0, p1, o) {
  o = o || {};
  const w = o.width || 16, ow = o.sw || 2, sl = color(o.sleeve, '#4d94f0'), sk = o.skin || SKINS[1];
  const pp = (a, b) => `${fmt(a[0])},${fmt(a[1])} ${fmt(b[0])},${fmt(b[1])}`;
  const m = [p0[0] + (p1[0] - p0[0]) * (o.sleeveRatio || .78), p0[1] + (p1[1] - p0[1]) * (o.sleeveRatio || .78)];
  let s = `<polyline points="${pp(p0, p1)}" fill="none" stroke="${INK}" stroke-width="${fmt(w * .8 + 2 * ow)}" stroke-linecap="round"/><polyline points="${pp(p0, p1)}" fill="none" stroke="${sk}" stroke-width="${fmt(w * .8)}" stroke-linecap="round"/>`;
  s += `<polyline points="${pp(p0, m)}" fill="none" stroke="${INK}" stroke-width="${fmt(w + 2 * ow)}" stroke-linecap="round"/><polyline points="${pp(p0, m)}" fill="none" stroke="${sl}" stroke-width="${fmt(w)}" stroke-linecap="round"/>`;
  const ang = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 180 / Math.PI;
  s += hand(p1[0], p1[1], { size: w * 1.1, skin: sk, sw: ow, angle: ang + 90 });
  return s;
}

return { VERSION: '1128', INK, SKINS, HAIRS, POSES, ITEMS, ROLES: Object.keys(ROLE), REL, draw, person, head, describe, row, svg, queueScene, hand, reachArm, heightFor, label, resolve };
})();
if (typeof module === 'object' && module && /people\.js$/.test(module.filename || '')) module.exports = PEOPLE;
FIGSTYLE.declutterOn = true;
// ===== FIGSTYLE_END =====

const DEFAULT_STROKE = '#000000';
const DEFAULT_STROKE_WIDTH = 2;
const MARK_STROKE_WIDTH = 1.5;
const SHADE_GRAY = '#D4D4D8';
const SERIF_FONT = "'Times New Roman', Georgia, 'Noto Serif KR', serif";

const COLOR_PALETTE = {
  outline: '#1e3a8a',
  unknown: '#dc2626',
  given: '#2563eb',
  pointText: '#000000',
  shade: '#bfdbfe',
  groups: ['#16a34a', '#ea580c', '#7c3aed']
};

function createTheme(spec) {
  const mode = spec && spec.theme === 'color' ? 'color' : 'bw';
  const isColor = mode === 'color';
  const groupMap = {};
  let groupIndex = 0;

  return {
    mode,
    isColor,
    outline: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,
    unknown: isColor ? COLOR_PALETTE.unknown : DEFAULT_STROKE,
    given: isColor ? COLOR_PALETTE.given : DEFAULT_STROKE,
    pointText: isColor ? COLOR_PALETTE.pointText : DEFAULT_STROKE,
    rightAngle: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,
    shade: isColor ? COLOR_PALETTE.shade : SHADE_GRAY,
    getGroupColor(key) {
      if (!isColor) return DEFAULT_STROKE;
      if (!groupMap[key]) {
        groupMap[key] = COLOR_PALETTE.groups[groupIndex % COLOR_PALETTE.groups.length];
        groupIndex += 1;
      }
      return groupMap[key];
    },
    resolveShadeFill(shade, fill) {
      if (shade === 'gray' || shade === true) {
        return isColor ? COLOR_PALETTE.shade : SHADE_GRAY;
      }
      if (isColor && (fill === SHADE_GRAY || fill === 'gray' || fill === 'lightgray')) {
        return COLOR_PALETTE.shade;
      }
      return fill || 'none';
    },
    classifyLabel(label) {
      if (!isColor) return DEFAULT_STROKE;
      const s = String(label == null ? '' : label).trim();
      if (!s) return DEFAULT_STROKE;
      const stripped = s
        .replace(/(?:^|[\d\s.])(cm²|mm²|m²|cm|mm|m)(?![A-Za-z])/g, '')
        .replace(/π/g, '');
      return /[A-Za-z]/.test(stripped) ? COLOR_PALETTE.unknown : COLOR_PALETTE.given;
    }
  };
}

function rad(deg) {
  return (deg * Math.PI) / 180;
}

function deg(radVal) {
  return (radVal * 180) / Math.PI;
}

function fmt(n) {
  return Number(n.toFixed(2));
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function vecSub(a, b) {
  return { x: a.x - b.x, y: a.y - b.y };
}

function vecLen(v) {
  return Math.hypot(v.x, v.y);
}

function vecUnit(v) {
  const l = vecLen(v) || 1;
  return { x: v.x / l, y: v.y / l };
}

function vecAdd(a, b) {
  return { x: a.x + b.x, y: a.y + b.y };
}

function vecScale(v, s) {
  return { x: v.x * s, y: v.y * s };
}

function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function normalizeAngle(a) {
  const twoPi = Math.PI * 2;
  return ((a % twoPi) + twoPi) % twoPi;
}

/**
 * 수학 표기용 리치 텍스트 렌더링:
 * 영문자 변수/점 이름(단, cm, mm, m 제외)은 이탤릭 serif, 숫자·기호·단위는 정체 serif
 */
function renderMathText(text, x, y, options) { return FIGSTYLE.core.text(text, x, y, options); }

/**
 * 두 점이 정의된 맵에서 좌표 추출
 */
function resolvePoint(pt, pointMap) {
  if (typeof pt === 'string') {
    if (!pointMap[pt]) {
      throw new Error(`알 수 없는 점 이름입니다: "${pt}"`);
    }
    return pointMap[pt];
  }
  if (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {
    return pt;
  }
  throw new Error('점 좌표 또는 점 이름이 올바르지 않습니다.');
}

/**
 * 꼭짓점 배열에서 다각형의 바깥쪽 법선/외곽 방향 단위 벡터 계산
 */
function centroidOf(pts) {
  if (!pts.length) return { x: 0, y: 0 };
  let sx = 0;
  let sy = 0;
  for (let i = 0; i < pts.length; i++) {
    sx += pts[i].x;
    sy += pts[i].y;
  }
  return { x: sx / pts.length, y: sy / pts.length };
}

/**
 * 같은 길이 표시 (tick marks) 렌더링
 */
function renderTicks(p1, p2, count, tickLen, color) { return FIGSTYLE.core.ticks(p1, p2, count, tickLen, color); }

/**
 * 평행선 표시 (화살촉 모양) 렌더링
 */
function renderParallelMarks(p1, p2, count, reverse, color) { return FIGSTYLE.core.parallel(p1, p2, count, reverse, color); }

/** 이미 그려진 요소 문자열에서 선분을 모은다 (line, polygon, polyline) */
function collectSegments(els) { return FIGSTYLE.core.segments(els); }
let __LABEL_BOXES = [];
__F1_RESETS.push(()=>{__LABEL_BOXES=[];});
let __HAS_DOT = false;
function boxHits(x0, y0, x1, y1) {
  return __LABEL_BOXES.some((q) => x0 < q.x1 && x1 > q.x0 && y0 < q.y1 && y1 > q.y0);
}
function segHitsRect(sg, x0, y0, x1, y1) { return FIGSTYLE.core.segHitsRect(sg, x0, y0, x1, y1); }

/**
 * 각 표시 (직각, 호, 같은 각 기호, 각도 라벨) 렌더링
 */
function renderAngle(vertex, pFrom, pTo, angleSpec, bounds, theme, allEls) { return FIGSTYLE.core.angle(__LABEL_BOXES, __HAS_DOT, vertex, pFrom, pTo, angleSpec, bounds, theme || createTheme(), allEls); }

function createBounds() { return FIGSTYLE.core.createBounds(); }

function expandBounds(b, x, y, pad) { return FIGSTYLE.core.expandBounds(b, x, y, pad); }

function wrapSvg(elements, bounds, options) { return FIGSTYLE.core.wrapSvg(elements, bounds, options); }

/**
 * 점 라벨 배치: 중심(또는 지정 오프셋) 바깥 방향으로 자동 배치
 */
// 길이 표시 (11/28): 바깥 변 = 점선 호 + 호 가운데 글자, 안쪽 선·짧은 선 = 선에 나란한 글자
function renderSideLength(p1, p2, label, pts, bounds, th, opt) { return FIGSTYLE.core.sideLength(__LABEL_BOXES, p1, p2, label, pts, bounds, th, opt); }

function renderPointLabels(pointMap, labelSpecs, center, bounds, theme, allEls) { return FIGSTYLE.core.pointLabels(__LABEL_BOXES, pointMap, labelSpecs, center, bounds, theme || createTheme(), allEls); }

/**
 * 1. 범용 기하 씬 렌더러 (좌표 기반 완전 제어)
 */
function drawGeometryScene(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const pointMap = Object.assign({}, spec.points || {});
  const bounds = createBounds();
  const els = [];

  const keys = Object.keys(pointMap);
  for (let i = 0; i < keys.length; i++) {
    const p = pointMap[keys[i]];
    expandBounds(bounds, p.x, p.y, 4);
  }

  // 채워진 다각형
  const fills = spec.polygons || [];
  for (let i = 0; i < fills.length; i++) {
    const poly = fills[i];
    const pts = (poly.points || []).map((pt) => resolvePoint(pt, pointMap));
    const ptStr = pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ');
    const fillCol = th.resolveShadeFill(poly.shade, poly.fill);
    const dash = poly.dashed ? ' stroke-dasharray="5,4"' : '';
    els.push(
      `<polygon points="${ptStr}" fill="${fillCol}" stroke="${th.outline}" stroke-width="${poly.strokeWidth || sw}" stroke-linejoin="round"${dash} />`
    );
  }

  // 원 / 부채꼴
  const circles = spec.circles || [];
  for (let i = 0; i < circles.length; i++) {
    const c = circles[i];
    const center = c.center ? resolvePoint(c.center, pointMap) : { x: c.cx, y: c.cy };
    expandBounds(bounds, center.x - c.r, center.y - c.r, 4);
    expandBounds(bounds, center.x + c.r, center.y + c.r, 4);
    const fillCol = th.resolveShadeFill(c.shade, c.fill);
    const dash = c.dashed ? ' stroke-dasharray="5,4"' : '';
    els.push(
      `<circle cx="${fmt(center.x)}" cy="${fmt(center.y)}" r="${fmt(c.r)}" fill="${fillCol}" stroke="${th.outline}" stroke-width="${c.strokeWidth || sw}"${dash} />`
    );
  }

  // 선분
  const lines = spec.lines || [];
  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i];
    const p1 = resolvePoint(ln.from, pointMap);
    const p2 = resolvePoint(ln.to, pointMap);
    expandBounds(bounds, p1.x, p1.y, 4);
    expandBounds(bounds, p2.x, p2.y, 4);
    const dash = ln.dashed ? ' stroke-dasharray="5,4"' : '';
    els.push(
      `<line x1="${fmt(p1.x)}" y1="${fmt(p1.y)}" x2="${fmt(p2.x)}" y2="${fmt(p2.y)}" stroke="${th.outline}" stroke-width="${ln.strokeWidth || sw}" stroke-linecap="round"${dash} />`
    );
    if (ln.ticks) {
      els.push(renderTicks(p1, p2, ln.ticks, undefined, th.getGroupColor(`ticks-${ln.ticks}`)));
    }
    if (ln.parallel) {
      els.push(renderParallelMarks(p1, p2, ln.parallel, ln.parallelReverse, th.getGroupColor(`parallel-${ln.parallel}`)));
    }
    if (ln.label) {
      els.push(renderSideLength(resolvePoint(ln.from, pointMap), resolvePoint(ln.to, pointMap), ln.label, Object.keys(pointMap).map((q) => pointMap[q]), bounds, th, { bulge: ln.bulge, dx: ln.labelDx, dy: ln.labelDy, ticks: ln.ticks }));
    }
  }

  // 점 마커
  const dots = spec.dots || [];
  for (let i = 0; i < dots.length; i++) {
    const p = resolvePoint(dots[i], pointMap);
    els.push(`<circle cx="${fmt(p.x)}" cy="${fmt(p.y)}" r="2.6" fill="${th.pointText}" />`);
  }

  // 각도 표시
  const angles = spec.angles || [];
  for (let i = 0; i < angles.length; i++) {
    const ang = angles[i];
    const v = resolvePoint(ang.vertex, pointMap);
    const p1 = resolvePoint(ang.from, pointMap);
    const p2 = resolvePoint(ang.to, pointMap);
    els.push(renderAngle(v, p1, p2, ang, bounds, th, els));
  }

  // 라벨
  if (spec.labels && spec.labels.length) {
    const center = centroidOf(keys.map((k) => pointMap[k]));
    els.push(renderPointLabels(pointMap, spec.labels, center, bounds, th, els));
  }

  const extraTexts = spec.texts || [];
  for (let i = 0; i < extraTexts.length; i++) {
    const t = extraTexts[i];
    expandBounds(bounds, t.x, t.y, 14);
    els.push(renderMathText(t.text, t.x, t.y, { fontSize: t.fontSize || 15, fill: t.fill || th.classifyLabel(t.text) }));
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 2. 다각형 도형 도구 (정다각형 / 일반 다각형 / 연장선 / 내부 선분 / 각도 / 길이 표시)
 */
function drawPolygon(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const r = spec.radius || 75;
  const pointMap = Object.assign({}, spec.points || {});
  const orderedNames = [];

  if (spec.sides && (!spec.vertices || !spec.vertices.length)) {
    const n = spec.sides;
    const startDeg = spec.startAngle != null ? spec.startAngle : -90 - 180 / n;
    const names = spec.vertexNames || [];
    for (let i = 0; i < n; i++) {
      const a = rad(startDeg + (360 * i) / n);
      const name = names[i] || `P${i + 1}`;
      pointMap[name] = { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
      orderedNames.push(name);
    }
  } else if (Array.isArray(spec.vertices)) {
    for (let i = 0; i < spec.vertices.length; i++) {
      const v = spec.vertices[i];
      if (typeof v === 'string') {
        orderedNames.push(v);
      } else {
        const name = v.name || `P${i + 1}`;
        pointMap[name] = { x: v.x, y: v.y };
        orderedNames.push(name);
      }
    }
  }

  const polyPts = orderedNames.map((n) => resolvePoint(n, pointMap));
  const center = centroidOf(polyPts);
  const bounds = createBounds();
  for (let i = 0; i < polyPts.length; i++) {
    expandBounds(bounds, polyPts[i].x, polyPts[i].y, 6);
  }

  const els = [];

  // 다각형 채우기 (필요 시)
  if (spec.shade === 'gray' || spec.shade === true || spec.fill) {
    const ptStr = polyPts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ');
    els.push(
      `<polygon points="${ptStr}" fill="${th.resolveShadeFill(spec.shade, spec.fill)}" stroke="none" />`
    );
  }

  // 변 그리기 (개별 변에 ticks / parallel / dashed 지원)
  const edgeMap = {};
  // segments 에 준 길이 글자도 같은 방식으로 그린다 (11/28)
  const edgeList = (spec.edges || []).concat((spec.segments || []).filter((g) => g.label != null && !(spec.edges || []).some((e) => (e.from === g.from && e.to === g.to) || (e.from === g.to && e.to === g.from))).map((g) => ({ from: g.from, to: g.to, label: g.label })));
  edgeList.forEach((e) => {
    edgeMap[`${e.from}-${e.to}`] = e;
    edgeMap[`${e.to}-${e.from}`] = e;
  });

  if (polyPts.length >= 2) {
    const pairs = orderedNames.map((a, i) => [a, orderedNames[(i + 1) % orderedNames.length], false]);
    // 변이 아닌 두 점 사이에 준 길이·표시도 그린다 (선은 다시 긋지 않음, 11/28)
    edgeList.forEach((e) => {
      if (pointMap[e.from] && pointMap[e.to] && !pairs.some(([a, b]) => (a === e.from && b === e.to) || (a === e.to && b === e.from))) pairs.push([e.from, e.to, true]);
    });
    for (const [aName, bName, extra] of pairs) {
      const p1 = pointMap[aName];
      const p2 = pointMap[bName];
      const edgeSpec = edgeMap[`${aName}-${bName}`] || {};
      if (edgeSpec.hidden) continue;
      const dash = edgeSpec.dashed ? ' stroke-dasharray="5,4"' : '';
      if (!extra) els.push(
        `<line x1="${fmt(p1.x)}" y1="${fmt(p1.y)}" x2="${fmt(p2.x)}" y2="${fmt(p2.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round"${dash} />`
      );
      if (edgeSpec.ticks) {
        els.push(renderTicks(p1, p2, edgeSpec.ticks, undefined, th.getGroupColor(`ticks-${edgeSpec.ticks}`)));
      }
      if (edgeSpec.parallel) {
        els.push(renderParallelMarks(p1, p2, edgeSpec.parallel, edgeSpec.parallelReverse, th.getGroupColor(`parallel-${edgeSpec.parallel}`)));
      }
      if (edgeSpec.label != null && String(edgeSpec.label) !== '') {
        els.push(renderSideLength(p1, p2, edgeSpec.label, Object.keys(pointMap).map((k) => pointMap[k]), bounds, th, edgeSpec));
      }
    }
  }

  // 변 연장선 (extensions: [{ from, through, length, name, dashed, showDot, labelOffset }])
  const exts = spec.extensions || [];
  for (let i = 0; i < exts.length; i++) {
    const ext = exts[i];
    const pFrom = resolvePoint(ext.from, pointMap);
    const pThrough = resolvePoint(ext.through, pointMap);
    const dir = vecUnit(vecSub(pThrough, pFrom));
    const len = ext.length != null ? ext.length : 45;
    const endPt = vecAdd(pThrough, vecScale(dir, len));
    if (ext.name) {
      pointMap[ext.name] = endPt;
    }
    expandBounds(bounds, endPt.x, endPt.y, 8);
    const dash = ext.dashed ? ' stroke-dasharray="5,4"' : '';
    els.push(
      `<line x1="${fmt(pThrough.x)}" y1="${fmt(pThrough.y)}" x2="${fmt(endPt.x)}" y2="${fmt(endPt.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round"${dash} />`
    );
    if (ext.showDot) {
      const dotPt = vecAdd(pThrough, vecScale(dir, len * 0.65));
      els.push(`<circle cx="${fmt(dotPt.x)}" cy="${fmt(dotPt.y)}" r="2.3" fill="${th.pointText}" />`);
    }
  }

  // 교점 자동 계산 (intersections: [{ name, line1: [A, B], line2: [C, D], extendLines: true }])
  const intersections = spec.intersections || [];
  for (let i = 0; i < intersections.length; i++) {
    const inter = intersections[i];
    const a1 = resolvePoint(inter.line1[0], pointMap);
    const a2 = resolvePoint(inter.line1[1], pointMap);
    const b1 = resolvePoint(inter.line2[0], pointMap);
    const b2 = resolvePoint(inter.line2[1], pointMap);
    const denom = (a1.x - a2.x) * (b1.y - b2.y) - (a1.y - a2.y) * (b1.x - b2.x);
    if (Math.abs(denom) > 1e-6) {
      const px =
        ((a1.x * a2.y - a1.y * a2.x) * (b1.x - b2.x) - (a1.x - a2.x) * (b1.x * b2.y - b1.y * b2.x)) / denom;
      const py =
        ((a1.x * a2.y - a1.y * a2.x) * (b1.y - b2.y) - (a1.y - a2.y) * (b1.x * b2.y - b1.y * b2.x)) / denom;
      const ipt = { x: px, y: py };
      pointMap[inter.name] = ipt;
      expandBounds(bounds, px, py, 8);
      if (inter.drawExtensions !== false) {
        const dash = inter.dashed ? ' stroke-dasharray="5,4"' : '';
        els.push(
          `<line x1="${fmt(a2.x)}" y1="${fmt(a2.y)}" x2="${fmt(px)}" y2="${fmt(py)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round"${dash} />`,
          `<line x1="${fmt(b2.x)}" y1="${fmt(b2.y)}" x2="${fmt(px)}" y2="${fmt(py)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round"${dash} />`
        );
        if (inter.overshoot) {
          const d1 = vecUnit(vecSub(ipt, a1));
          const d2 = vecUnit(vecSub(ipt, b1));
          const o1 = vecAdd(ipt, vecScale(d1, inter.overshoot));
          const o2 = vecAdd(ipt, vecScale(d2, inter.overshoot));
          expandBounds(bounds, o1.x, o1.y, 4);
          expandBounds(bounds, o2.x, o2.y, 4);
          els.push(
            `<line x1="${fmt(px)}" y1="${fmt(py)}" x2="${fmt(o1.x)}" y2="${fmt(o1.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round" />`,
            `<line x1="${fmt(px)}" y1="${fmt(py)}" x2="${fmt(o2.x)}" y2="${fmt(o2.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round" />`
          );
        }
      }
    }
  }

  // 추가 선분 (segments)
  const segments = spec.segments || [];
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    const p1 = resolvePoint(seg.from, pointMap);
    const p2 = resolvePoint(seg.to, pointMap);
    expandBounds(bounds, p1.x, p1.y, 4);
    expandBounds(bounds, p2.x, p2.y, 4);
    const dash = seg.dashed ? ' stroke-dasharray="5,4"' : '';
    els.push(
      `<line x1="${fmt(p1.x)}" y1="${fmt(p1.y)}" x2="${fmt(p2.x)}" y2="${fmt(p2.y)}" stroke="${th.outline}" stroke-width="${seg.strokeWidth || sw}" stroke-linecap="round"${dash} />`
    );
    if (seg.ticks) {
      els.push(renderTicks(p1, p2, seg.ticks, undefined, th.getGroupColor(`ticks-${seg.ticks}`)));
    }
    if (seg.parallel) {
      els.push(renderParallelMarks(p1, p2, seg.parallel, seg.parallelReverse, th.getGroupColor(`parallel-${seg.parallel}`)));
    }
    // 연장선 끝점·교점처럼 뒤에 생기는 점을 잇는 선분의 길이 글자 (11/28 lint)
    if (seg.label != null && String(seg.label) !== '' && [seg.from, seg.to].some((n) => exts.some((e) => e.name === n) || intersections.some((e) => e.name === n))) {
      els.push(renderSideLength(p1, p2, seg.label, Object.keys(pointMap).map((k) => pointMap[k]), bounds, th, seg));
    }
  }

  // 각 표시
  const angles = spec.angles || [];
  for (let i = 0; i < angles.length; i++) {
    const ang = angles[i];
    const v = resolvePoint(ang.vertex, pointMap);
    const p1 = resolvePoint(ang.from, pointMap);
    const p2 = resolvePoint(ang.to, pointMap);
    els.push(renderAngle(v, p1, p2, ang, bounds, th, els));
  }

  // 점 라벨
  if (spec.labels || (spec.vertexNames && spec.vertexNames.length)) {
    els.push(renderPointLabels(pointMap, spec.labels || spec.vertexNames, center, bounds, th, els));
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 3. 삼각형 특화 도형 도구
 */
function drawTriangle(data) {
  const spec = data || {};
  const merged = Object.assign({}, spec);
  if (!merged.vertices && !merged.points) {
    if (spec.preset === 'right') {
      merged.vertices = [
        { name: spec.vertexNames ? spec.vertexNames[0] : 'A', x: 70, y: 50 },
        { name: spec.vertexNames ? spec.vertexNames[1] : 'B', x: 70, y: 165 },
        { name: spec.vertexNames ? spec.vertexNames[2] : 'C', x: 225, y: 165 }
      ];
    } else if (spec.preset === 'isosceles') {
      merged.vertices = [
        { name: spec.vertexNames ? spec.vertexNames[0] : 'A', x: 140, y: 45 },
        { name: spec.vertexNames ? spec.vertexNames[1] : 'B', x: 70, y: 170 },
        { name: spec.vertexNames ? spec.vertexNames[2] : 'C', x: 210, y: 170 }
      ];
    } else if (spec.preset === 'equilateral') {
      const side = 130;
      const h = (side * Math.sqrt(3)) / 2;
      merged.vertices = [
        { name: spec.vertexNames ? spec.vertexNames[0] : 'A', x: 140, y: 175 - h },
        { name: spec.vertexNames ? spec.vertexNames[1] : 'B', x: 140 - side / 2, y: 175 },
        { name: spec.vertexNames ? spec.vertexNames[2] : 'C', x: 140 + side / 2, y: 175 }
      ];
    } else {
      merged.vertices = [
        { name: spec.vertexNames ? spec.vertexNames[0] : 'A', x: 130, y: 48 },
        { name: spec.vertexNames ? spec.vertexNames[1] : 'B', x: 65, y: 170 },
        { name: spec.vertexNames ? spec.vertexNames[2] : 'C', x: 215, y: 170 }
      ];
    }
  }
  return drawPolygon(merged);
}

/**
 * 4. 교차 선분 / 나비모양 / 육망성 도구
 */
function drawIntersectingLines(data) {
  const spec = data || {};
  if (spec.preset === 'hexagram') {
    const cx = spec.cx || 140;
    const cy = spec.cy || 120;
    const r = spec.radius || 80;
    const rot = spec.rotation != null ? spec.rotation : 12;
    const upPts = [];
    const downPts = [];
    for (let i = 0; i < 3; i++) {
      const a1 = rad(-90 + rot + i * 120);
      const a2 = rad(90 + rot + i * 120);
      upPts.push({ x: cx + r * Math.cos(a1), y: cy + r * Math.sin(a1) });
      downPts.push({ x: cx + r * Math.cos(a2), y: cy + r * Math.sin(a2) });
    }
    const pointMap = {
      A: upPts[0],
      C: upPts[2],
      E: upPts[1],
      D: downPts[0],
      F: downPts[2],
      B: downPts[1]
    };
    const angleLabels = spec.angleLabels || ['a', 'b', 'c', 'd', 'e', 'f'];
    const order = ['A', 'B', 'C', 'D', 'E', 'F'];
    const tri1 = ['A', 'C', 'E'];
    const tri2 = ['D', 'F', 'B'];
    const lines = [
      { from: 'A', to: 'C' },
      { from: 'C', to: 'E' },
      { from: 'E', to: 'A' },
      { from: 'D', to: 'F' },
      { from: 'F', to: 'B' },
      { from: 'B', to: 'D' }
    ];
    const angles = [
      { vertex: 'A', from: 'C', to: 'E', label: angleLabels[0], radius: 16, labelDistance: 27 },
      { vertex: 'B', from: 'D', to: 'F', label: angleLabels[1], radius: 16, labelDistance: 27 },
      { vertex: 'C', from: 'E', to: 'A', label: angleLabels[2], radius: 16, labelDistance: 27 },
      { vertex: 'D', from: 'F', to: 'B', label: angleLabels[3], radius: 16, labelDistance: 27 },
      { vertex: 'E', from: 'A', to: 'C', label: angleLabels[4], radius: 16, labelDistance: 27 },
      { vertex: 'F', from: 'B', to: 'D', label: angleLabels[5], radius: 16, labelDistance: 27 }
    ];
    void tri1;
    void tri2;
    void order;
    return drawGeometryScene({
      theme: spec.theme,
      padding: spec.padding,
      width: spec.width,
      height: spec.height,
      background: spec.background,
      points: pointMap,
      lines: lines,
      angles: angles,
      strokeWidth: spec.strokeWidth || DEFAULT_STROKE_WIDTH
    });
  }
  return drawGeometryScene(spec);
}

/**
 * 5. 복합 정다각형 도구 (변을 맞대어 붙인 두 정다각형 등)
 */
function drawCompositePolygons(data) {
  const spec = data || {};
  const sideLen = spec.sideLength || 70;
  const startA = spec.anchorA || { x: 155, y: 75 };
  const startB = spec.anchorB || { x: 155, y: 75 + sideLen };
  const leftSides = spec.leftSides || 5;
  const rightSides = spec.rightSides || 4;

  // 왼쪽 다각형: A -> B를 한 변으로 반시계방향(왼쪽으로) 전개
  function buildRegularFromEdge(p1, p2, n, sideSign) {
    const edgeVec = vecSub(p2, p1);
    const L = vecLen(edgeVec);
    let cur = p2;
    let curDir = vecUnit(edgeVec);
    const turn = ((2 * Math.PI) / n) * sideSign;
    const pts = [p1, p2];
    for (let i = 0; i < n - 2; i++) {
      const cosT = Math.cos(turn);
      const sinT = Math.sin(turn);
      curDir = {
        x: curDir.x * cosT - curDir.y * sinT,
        y: curDir.x * sinT + curDir.y * cosT
      };
      cur = vecAdd(cur, vecScale(curDir, L));
      pts.push(cur);
    }
    return pts;
  }

  const leftPts = buildRegularFromEdge(startA, startB, leftSides, 1);
  const rightPts = buildRegularFromEdge(startA, startB, rightSides, -1);

  const th = createTheme(spec);
  const bounds = createBounds();
  const els = [];
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;

  const leftStr = leftPts.map((p) => {
    expandBounds(bounds, p.x, p.y, 6);
    return `${fmt(p.x)},${fmt(p.y)}`;
  }).join(' ');
  const rightStr = rightPts.map((p) => {
    expandBounds(bounds, p.x, p.y, 6);
    return `${fmt(p.x)},${fmt(p.y)}`;
  }).join(' ');

  els.push(`<polygon points="${leftStr}" fill="none" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`);
  els.push(`<polygon points="${rightStr}" fill="none" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`);

  if (spec.gapAngleLabel) {
    const pLeftNeighbor = leftPts[2];
    const pRightNeighbor = rightPts[2];
    els.push(
      renderAngle(
        startB,
        pLeftNeighbor,
        pRightNeighbor,
        {
          label: spec.gapAngleLabel,
          radius: 16,
          labelDistance: 27
        },
        bounds,
        th
      )
    );
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 6. 원과 부채꼴 도구 (원, 현, 지름, 반지름, 부채꼴 음영, 호 치수 화살표, 평행/길이/각 표시)
 */
/** 현과 원 사이가 너무 붙으면(7px 미만) 원을 키우고, 그래도 좁으면 두 끝점을 벌려 현과 호 사이가 보이게 한다 (각도 글자 값은 그대로) */
function widenThinChords(data) {
  // 중심각 글자가 꼭짓점과 현 사이에 들어가도록 원을 키운다
  if (data && !data.preset && data.pointsOnCircle) {
    const at = {};
    data.pointsOnCircle.forEach((q) => { at[q.name] = q.angle; });
    const segs = (data.chords || []).concat(data.lines || []);
    let need = data.radius || 70;
    (data.angles || []).forEach((g) => {
      if (!g.label || g.reflex || at[g.from] == null || at[g.to] == null) return;
      if (!segs.some((c) => (c.from === g.from && c.to === g.to) || (c.from === g.to && c.to === g.from))) return;
      const h = (Math.abs(((at[g.to] - at[g.from]) % 360 + 540) % 360 - 180) / 2) * Math.PI / 180;
      if (h < 1.3) need = Math.max(need, Math.min(100, 40 / Math.cos(h)));
    });
    if (need > (data.radius || 70)) data = Object.assign({}, data, { radius: need });
  }
  if (data.preset || !data.chords || !data.pointsOnCircle) return data;
  const MIN_GAP = 9, MAX_R = 105, LABEL_GAP = 25;
  const pts = data.pointsOnCircle.map((q) => Object.assign({}, q));
  const byName = {};
  pts.forEach((q) => { byName[q.name] = q; });
  const thin = [];
  let r = data.radius || 70;
  data.chords.forEach((c) => {
    const a0 = byName[c.from], b0 = byName[c.to];
    if (!c.label || !a0 || !b0) return;
    const h = (Math.abs(((b0.angle - a0.angle) % 360 + 540) % 360 - 180) / 2) * Math.PI / 180;
    if (h > 0.3 && h < 1.2) r = Math.max(r, Math.min(115, LABEL_GAP / (1 - Math.cos(h))));
  });
  data.chords.forEach((c) => {
    const a = byName[c.from], b = byName[c.to];
    if (!a || !b) return;
    let d = ((b.angle - a.angle) % 360 + 540) % 360 - 180; // -180~180
    const half = (Math.abs(d) / 2) * Math.PI / 180;
    if (half > 0.01 && r * (1 - Math.cos(half)) < MIN_GAP) thin.push({ a, b, d });
  });
  if (!thin.length) return r !== (data.radius || 70) ? Object.assign({}, data, { radius: r }) : data;
  thin.forEach((t) => { const half = (Math.abs(t.d) / 2) * Math.PI / 180; r = Math.max(r, Math.min(MAX_R, MIN_GAP / (1 - Math.cos(half)))); });
  const used = {};
  (data.chords || []).concat(data.lines || []).forEach((c) => { used[c.from] = (used[c.from] || 0) + 1; used[c.to] = (used[c.to] || 0) + 1; });
  thin.forEach((t) => {
    if (used[t.a.name] > 1 || used[t.b.name] > 1) return; // 지름 등 다른 선과 함께 쓰는 점은 옮기지 않는다
    const need = (Math.acos(1 - MIN_GAP / r) * 180) / Math.PI;
    if (Math.abs(t.d) / 2 < need) {
      const mid = t.a.angle + t.d / 2, sg = t.d >= 0 ? 1 : -1;
      t.a.angle = mid - sg * need;
      t.b.angle = mid + sg * need;
    }
  });
  return Object.assign({}, data, { radius: r, pointsOnCircle: pts });
}

function drawCircleFigure(data) {
  let spec = widenThinChords(data || {});
  const sameSec = (sec) => (spec.angles || []).some((g) => g.label && ((g.from === sec.from && g.to === sec.to) || (g.from === sec.to && g.to === sec.from)));
  if (!spec.preset && (spec.sectors || []).some((q) => q.label && sameSec(q))) spec = Object.assign({}, spec, { radius: Math.max(spec.radius || 70, 105) });
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const r = spec.radius || 70;
  const bounds = createBounds();
  const els = [];

  // 다중 원 지원 (No.147 합동인 두 원, No.150 큰 원 안 두 내접원)
  if (spec.preset === 'congruentPair') {
    const rPair = spec.radius || 42;
    const gap = spec.gap || 10;
    const c1 = { x: cx - rPair - gap / 2, y: cy };
    const c2 = { x: cx + rPair + gap / 2, y: cy };
    expandBounds(bounds, c1.x - rPair, c1.y - rPair, 8);
    expandBounds(bounds, c2.x + rPair, c2.y + rPair, 8);
    els.push(
      `<circle cx="${fmt(c1.x)}" cy="${fmt(c1.y)}" r="${fmt(rPair)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(c1.x)}" cy="${fmt(c1.y)}" r="2.5" fill="${th.pointText}" />`,
      renderMathText((spec.names && spec.names[0]) || 'A', c1.x, c1.y + 15, { fontSize: 16, italic: true, fill: th.pointText }),
      `<circle cx="${fmt(c2.x)}" cy="${fmt(c2.y)}" r="${fmt(rPair)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(c2.x)}" cy="${fmt(c2.y)}" r="2.5" fill="${th.pointText}" />`,
      renderMathText((spec.names && spec.names[1]) || 'B', c2.x, c2.y + 15, { fontSize: 16, italic: true, fill: th.pointText })
    );
    return wrapSvg(els, bounds, spec);
  }

  if (spec.preset === 'twoInnerCircles') {
    const rBig = spec.radius || 72;
    const rSmall = rBig / 2;
    const cLeft = { x: cx - rSmall, y: cy };
    const cRight = { x: cx + rSmall, y: cy };
    expandBounds(bounds, cx - rBig, cy - rBig, 8);
    expandBounds(bounds, cx + rBig, cy + rBig, 8);
    els.push(
      `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(rBig)}" fill="${spec.shade === false ? 'none' : th.shade}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(cLeft.x)}" cy="${fmt(cLeft.y)}" r="${fmt(rSmall)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(cRight.x)}" cy="${fmt(cRight.y)}" r="${fmt(rSmall)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<line x1="${fmt(cx - rBig)}" y1="${fmt(cy)}" x2="${fmt(cx + rBig)}" y2="${fmt(cy)}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.diameterLabel) {
      const arcY = cy - 12;
      const dCol = th.classifyLabel(spec.diameterLabel);
      els.push(
        `<path d="M ${fmt(cx - rBig)} ${fmt(cy)} Q ${fmt(cLeft.x)} ${fmt(arcY - 8)} ${fmt(cx)} ${fmt(cy)}" fill="none" stroke="${dCol}" stroke-width="1.2" stroke-dasharray="3,3" />`,
        renderMathText(spec.diameterLabel, cLeft.x, cy - 16, { fontSize: 14, fill: dCol })
      );
    }
    return wrapSvg(els, bounds, spec);
  }

  const pointMap = { O: { x: cx, y: cy } };
  const angleMap = {};
  const pts = spec.pointsOnCircle || [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const a = rad(p.angle);
    pointMap[p.name] = { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
    angleMap[p.name] = p.angle;
  }

  const isSemicircle = Boolean(spec.semicircle);
  if (isSemicircle) {
    const startA = spec.semiStartAngle != null ? spec.semiStartAngle : 180;
    const endA = spec.semiEndAngle != null ? spec.semiEndAngle : 0;
    expandBounds(bounds, cx - r, cy - r, 8);
    expandBounds(bounds, cx + r, cy + 16, 8);
    const pStart = { x: cx + r * Math.cos(rad(startA)), y: cy + r * Math.sin(rad(startA)) };
    const pEnd = { x: cx + r * Math.cos(rad(endA)), y: cy + r * Math.sin(rad(endA)) };
    // 부채꼴 음영 (반원 위)
    const sectors = spec.sectors || [];
    for (let i = 0; i < sectors.length; i++) {
      const sec = sectors[i];
      const a1 = rad(angleMap[sec.from]);
      const a2 = rad(angleMap[sec.to]);
      const diff = normalizeAngle(a2 - a1);
      const large = diff > Math.PI ? 1 : 0;
      const p1 = pointMap[sec.from];
      const p2 = pointMap[sec.to];
      els.push(
        `<path d="M ${fmt(cx)} ${fmt(cy)} L ${fmt(p1.x)} ${fmt(p1.y)} A ${fmt(r)} ${fmt(r)} 0 ${large} 1 ${fmt(p2.x)} ${fmt(p2.y)} Z" fill="${sec.shade === false ? 'none' : th.shade}" stroke="none" />`
      );
    }
    els.push(
      `<path d="M ${fmt(pStart.x)} ${fmt(pStart.y)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(pEnd.x)} ${fmt(pEnd.y)} Z" fill="none" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`
    );
  } else {
    expandBounds(bounds, cx - r, cy - r, 8);
    expandBounds(bounds, cx + r, cy + r, 8);
    // 부채꼴 음영 (원 내부)
    const sectors = spec.sectors || [];
    for (let i = 0; i < sectors.length; i++) {
      const sec = sectors[i];
      const a1 = rad(angleMap[sec.from] != null ? angleMap[sec.from] : sec.startAngle);
      const a2 = rad(angleMap[sec.to] != null ? angleMap[sec.to] : sec.endAngle);
      const diff = normalizeAngle(a2 - a1);
      const large = diff > Math.PI ? 1 : 0;
      const p1 = { x: cx + r * Math.cos(a1), y: cy + r * Math.sin(a1) };
      const p2 = { x: cx + r * Math.cos(a2), y: cy + r * Math.sin(a2) };
      els.push(
        `<path d="M ${fmt(cx)} ${fmt(cy)} L ${fmt(p1.x)} ${fmt(p1.y)} A ${fmt(r)} ${fmt(r)} 0 ${large} 1 ${fmt(p2.x)} ${fmt(p2.y)} Z" fill="${sec.shade === false ? 'none' : th.shade}" stroke="none" />`
      );
      if (sec.label) {
        const mid = a1 + diff / 2;
        const lr = r * (diff < 0.75 ? 0.78 : sameSec(sec) ? 0.7 : 0.62);
        els.push(renderMathText(sec.label, cx + lr * Math.cos(mid), cy + lr * Math.sin(mid), { fontSize: 14, fill: th.classifyLabel(sec.label) }));
      }
    }
    els.push(
      `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`
    );
  }

  // 중심점 O 표시
  if (spec.showCenter !== false) {
    els.push(`<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.5" fill="${th.pointText}" />`);
  }

  // 반지름 그리기
  const pendingRadius = [];
  const radii = spec.radii || [];
  for (let i = 0; i < radii.length; i++) {
    const item = typeof radii[i] === 'string' ? { to: radii[i] } : radii[i];
    const pTo = resolvePoint(item.to, pointMap);
    const dash = item.dashed ? ' stroke-dasharray="4,3"' : '';
    els.push(
      `<line x1="${fmt(cx)}" y1="${fmt(cy)}" x2="${fmt(pTo.x)}" y2="${fmt(pTo.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round"${dash} />`
    );
    if (item.parallel) {
      els.push(renderParallelMarks({ x: cx, y: cy }, pTo, item.parallel, item.parallelReverse, th.getGroupColor(`parallel-${item.parallel}`)));
    }
    if (item.label) {
      pendingRadius.push({ item, pTo });
    }
  }

  // 현 / 지름 그리기
  const chords = spec.chords || [];
  for (let i = 0; i < chords.length; i++) {
    const ch = chords[i];
    const p1 = resolvePoint(ch.from, pointMap);
    const p2 = resolvePoint(ch.to, pointMap);
    const dash = ch.dashed ? ' stroke-dasharray="4,3"' : '';
    let drawP1 = p1;
    let drawP2 = p2;
    if (ch.extend) {
      const d = vecUnit(vecSub(p2, p1));
      drawP1 = vecAdd(p1, vecScale(d, -ch.extend));
      drawP2 = vecAdd(p2, vecScale(d, ch.extend));
      expandBounds(bounds, drawP1.x, drawP1.y, 8);
      expandBounds(bounds, drawP2.x, drawP2.y, 8);
    }
    els.push(
      `<line x1="${fmt(drawP1.x)}" y1="${fmt(drawP1.y)}" x2="${fmt(drawP2.x)}" y2="${fmt(drawP2.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round"${dash} />`
    );
    if (ch.ticks) {
      els.push(renderTicks(p1, p2, ch.ticks, undefined, th.getGroupColor(`ticks-${ch.ticks}`)));
    }
    if (ch.parallel) {
      els.push(renderParallelMarks(p1, p2, ch.parallel, ch.parallelReverse, th.getGroupColor(`parallel-${ch.parallel}`)));
    }
    if (ch.label) {
      const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
      const d = vecUnit(vecSub(p2, p1));
      const perp = { x: -d.y, y: d.x };
      let nx = perp.x, ny = perp.y;
      const vx = mid.x - cx, vy = mid.y - cy, vd = Math.hypot(vx, vy);
      if (vd > 2) { if (vx * nx + vy * ny < 0) { nx = -nx; ny = -ny; } }
      else if ((ch.labelOffset || 0) < 0) { nx = -nx; ny = -ny; }
      const gapC = r - vd; // 현 가운데에서 원까지의 거리
      // 현과 원 사이가 넓으면 그 사이에, 좁으면 원 바로 바깥에 쓴다
      const dist = vd > r * 0.45 && gapC < 22 ? gapC + 11 : 12;
      let rotC = (Math.atan2(d.y, d.x) * 180) / Math.PI;
      while (rotC > 90) rotC -= 180;
      while (rotC <= -90) rotC += 180;
      // 세로에 가까운 현은 글자를 가로로 쓴다 (글자 폭만큼 옆으로 띄움)
      let off = dist;
      if (Math.abs(rotC) > 65) {
        const hw = Math.max(16, String(ch.label).length * 7) / 2 + 1;
        const side = hw * Math.abs(nx) + 8 * Math.abs(ny) + 4;
        off = gapC >= 2 * side + 2 ? side : Math.max(0, gapC) + side;
        rotC = 0;
      }
      const lx = mid.x + nx * off, ly = mid.y + ny * off;
      expandBounds(bounds, lx, ly, 22);
      __LABEL_BOXES.push({ x0: lx - 12, y0: ly - 12, x1: lx + 12, y1: ly + 12 });
      els.push(renderMathText(ch.label, lx, ly, { fontSize: 14, fill: th.classifyLabel(ch.label), rotate: rotC }));
    }
  }

  // 중심각 및 원주/현 각도 표시
  const angles = spec.angles || [];
  for (let i = 0; i < angles.length; i++) {
    const ang = angles[i];
    const v = resolvePoint(ang.vertex || 'O', pointMap);
    const p1 = resolvePoint(ang.from, pointMap);
    const p2 = resolvePoint(ang.to, pointMap);
    els.push(renderAngle(v, p1, p2, ang, bounds, th, els));
  }

  // 반지름 길이: 선에 붙지 않도록 선 옆의 빈 자리를 찾는다
  pendingRadius.forEach(({ item, pTo }) => {
    const d = vecUnit(vecSub(pTo, { x: cx, y: cy }));
    const perp = { x: -d.y, y: d.x };
    const prefer = (item.labelOffset || -12) < 0 ? -1 : 1;
    const hw = Math.max(16, String(item.label).length * 7) / 2 + 1, hh = 8;
    let rot = (Math.atan2(d.y, d.x) * 180) / Math.PI;
    while (rot > 90) rot -= 180;
    while (rot <= -90) rot += 180;
    const segs = collectSegments(els);
    const c0 = Math.cos((-rot * Math.PI) / 180), s0 = Math.sin((-rot * Math.PI) / 180);
    const hitRot = (x, y) => segs.some((q) => {
      const tr = (px, py) => [x + (px - x) * c0 - (py - y) * s0, y + (px - x) * s0 + (py - y) * c0];
      const p1 = tr(q[0], q[1]), p2 = tr(q[2], q[3]);
      return segHitsRect([p1[0], p1[1], p2[0], p2[1]], x - hw, y - hh, x + hw, y + hh);
    }) || boxHits(x - 8, y - 8, x + 8, y + 8);
    let best = null;
    for (const off of [11, 13]) {
      for (const t of [0.58, 0.66, 0.5, 0.74, 0.42]) {
        for (const sg of [prefer, -prefer]) {
          const x = cx + (pTo.x - cx) * t + perp.x * sg * off, y = cy + (pTo.y - cy) * t + perp.y * sg * off;
          if (!best && !hitRot(x, y)) best = { x, y };
        }
      }
    }
    if (!best) best = { x: (cx + pTo.x) / 2 + perp.x * prefer * 12, y: (cy + pTo.y) / 2 + perp.y * prefer * 12 };
    __LABEL_BOXES.push({ x0: best.x - 12, y0: best.y - 12, x1: best.x + 12, y1: best.y + 12 });
    els.push(renderMathText(item.label, best.x, best.y, { fontSize: 14, fill: th.classifyLabel(item.label), rotate: rot }));
  });

  // 원 바깥쪽 호 길이 치수선 (arcDimensions: [{ from, to, label, offset }])
  const arcDims = spec.arcDimensions || [];
  const dimRange = (dim) => {
    const a1Deg = dim.startAngle != null ? dim.startAngle : angleMap[dim.from];
    const a2Deg = dim.endAngle != null ? dim.endAngle : angleMap[dim.to];
    let a1 = rad(a1Deg);
    let a2 = rad(a2Deg);
    let diff = normalizeAngle(a2 - a1);
    if (dim.ccw) {
      const tmp = a1;
      a1 = a2;
      a2 = tmp;
      diff = normalizeAngle(a2 - a1);
    }
    // 끝점이 같은 각도 표시가 있으면 그 각도가 가리키는 호(보통 작은 쪽)를 쓴다 (ccw 지정이 없을 때)
    if (!dim.ccw && dim.startAngle == null) {
      const angSpec = (spec.angles || []).find((a) => (a.from === dim.from && a.to === dim.to) || (a.from === dim.to && a.to === dim.from));
      if (angSpec) {
        const wantMajor = Boolean(angSpec.reflex);
        if ((diff > Math.PI) !== wantMajor) {
          const tmp2 = a1; a1 = a2; a2 = tmp2;
          diff = normalizeAngle(a2 - a1);
        }
      }
    }
    return { a1, diff };
  };
  const arcLabelPlaced = [];
  for (let i = 0; i < arcDims.length; i++) {
    const dim = arcDims[i];
    let { a1, diff } = dimRange(dim);
    // 이웃한 호와 끝점이 맞닿아 있으면 그 쪽 끝을 안쪽으로 조금 물려서 서로 이어져 보이지 않게 한다
    {
      const ends = [];
      arcDims.forEach((o, k) => { if (k !== i) { const rg = dimRange(o); ends.push(rg.a1, rg.a1 + rg.diff); } });
      const near = (x) => ends.some((e) => Math.abs(normalizeAngle(e - x + Math.PI) - Math.PI) < 0.12);
      const inset = Math.min(5 / (r + (dim.offset || 12)), diff / 4);
      const shS = near(a1), shE = near(a1 + diff);
      if (shS) { a1 += inset; diff -= inset; }
      if (shE) { diff -= inset; }
    }
    const rOut = r + (dim.offset || 12);
    const sPt = { x: cx + rOut * Math.cos(a1), y: cy + rOut * Math.sin(a1) };
    const ePt = { x: cx + rOut * Math.cos(a1 + diff), y: cy + rOut * Math.sin(a1 + diff) };
    const sIn = { x: cx + r * Math.cos(a1), y: cy + r * Math.sin(a1) };
    const eIn = { x: cx + r * Math.cos(a1 + diff), y: cy + r * Math.sin(a1 + diff) };
    // 호 길이 표시: 점선으로 통일하고, 글자는 점선이 끊긴 틈 안(호 위)에 넣는다. 호가 너무 짧으면 바깥에 놓는다.
    const mid0 = a1 + diff / 2;
    const lwFull = Math.max(16, String(dim.label).length * 8.6);
    const lw = lwFull / 2 + 2;
    // 기본은 가로로 쓰고, 가로로 쓰면 선·원에 닿을 때만 호를 따라 눕힌다
    const segsAll = collectSegments(els);
    let horiz = true;
    const gapHalf = (ang) => (horiz ? (Math.abs(Math.sin(ang)) * lwFull / 2 + Math.abs(Math.cos(ang)) * 8 + 4) : lwFull / 2 + 5) / rOut;
    const hitHoriz = (ang) => {
      const x = cx + rOut * Math.cos(ang), y = cy + rOut * Math.sin(ang), bw = lwFull / 2 + 3, bh = 10;
      return segsAll.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);
    };
    const fits = (ang) => ang - gapHalf(ang) > a1 + 0.04 && ang + gapHalf(ang) < a1 + diff - 0.04;
    // 순서: ① 점선 틈에 가로 ② 호 바깥에 가로 ③ 그래도 닿으면 호를 따라 눕힘
    const rH = rOut + 7 + Math.abs(Math.cos(mid0)) * lwFull / 2 + Math.abs(Math.sin(mid0)) * 9;
    const hitOut = () => {
      const x = cx + rH * Math.cos(mid0), y = cy + rH * Math.sin(mid0), bw = lwFull / 2 + 2, bh = 9;
      const own = [[sIn.x, sIn.y, sPt.x, sPt.y], [eIn.x, eIn.y, ePt.x, ePt.y]];
      return segsAll.concat(own).some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);
    };
    let outH = false;
    let slot = null;
    {
      const bw = lwFull * 0.43 + 1, bh = 7;
      for (const k of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5]) {
        const ang = mid0 + k * 0.07;
        if (!fits(ang)) continue;
        const need = Math.max(0, Math.abs(Math.cos(ang)) * (lwFull * 0.43 + 1) + Math.abs(Math.sin(ang)) * 7 + 3 - (rOut - r));
        // 원의 옆쪽에서는 글자가 점선에 걸치도록 바깥으로 옮겨 틈에 가로로 넣는다
        for (const sh of [need, need + 2, need + 4]) {
          const x = cx + (rOut + sh) * Math.cos(ang), y = cy + (rOut + sh) * Math.sin(ang);
          if (segsAll.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh)) continue;
          slot = { ang, sh };
          break;
        }
        if (slot) break;
      }
    }
    if (!slot && (hitHoriz(mid0) || !fits(mid0))) {
      if (!hitOut()) outH = true;
      else horiz = false;
    }
    const clashAt = (ang, rl) => {
      const x = cx + rl * Math.cos(ang), y = cy + rl * Math.sin(ang);
      return arcLabelPlaced.some((q) => Math.abs(q.x - x) < lw + q.w && Math.abs(q.y - y) < 18);
    };
    let mid = slot ? slot.ang : mid0;
    let onArc = Boolean(slot) || (!outH && fits(mid0));
    if (onArc && clashAt(mid, rOut)) {
      const step = Math.max(0.12, 24 / rOut);
      let moved = false;
      for (let k = 1; k <= 8 && !moved; k++) {
        for (const c of [mid0 + k * step, mid0 - k * step]) {
          if (fits(c) && !clashAt(c, rOut)) { mid = c; moved = true; break; }
        }
      }
      if (!moved) onArc = false;
    }
    // 바깥에 놓을 때는 글자 상자의 가까운 모서리가 점선에서 떨어지도록 중심을 더 밖으로 민다
    const rLab = onArc ? rOut + (slot ? slot.sh : 0) : outH ? rH : rOut + 13 + (dim.labelGap ? dim.labelGap - 12 : 0);
    if (!onArc && !outH && clashAt(mid, rLab)) {
      const step = Math.max(0.12, 22 / rLab);
      for (let k = 1; k <= 8; k++) {
        const cand = [mid0 + k * step, mid0 - k * step].filter((c) => Math.abs(c - mid0) < diff / 2 + 0.05);
        const ok = cand.find((c) => !clashAt(c, rLab));
        if (ok != null) { mid = ok; break; }
      }
    }
    const lx = cx + rLab * Math.cos(mid);
    const ly = cy + rLab * Math.sin(mid);
    arcLabelPlaced.push({ x: lx, y: ly, w: lw });
    expandBounds(bounds, sPt.x, sPt.y, 12);
    expandBounds(bounds, ePt.x, ePt.y, 12);
    expandBounds(bounds, lx, ly, 18);

    const dimCol = th.classifyLabel(dim.label);
    const arcPath = (b1, b2) => {
      const p1 = { x: cx + rOut * Math.cos(b1), y: cy + rOut * Math.sin(b1) };
      const p2 = { x: cx + rOut * Math.cos(b2), y: cy + rOut * Math.sin(b2) };
      return `<path d="M ${fmt(p1.x)} ${fmt(p1.y)} A ${fmt(rOut)} ${fmt(rOut)} 0 ${b2 - b1 > Math.PI ? 1 : 0} 1 ${fmt(p2.x)} ${fmt(p2.y)}" fill="none" stroke="${dimCol}" stroke-width="1.2" stroke-dasharray="3,3" />`;
    };
    els.push(
      `<line x1="${fmt(sIn.x)}" y1="${fmt(sIn.y)}" x2="${fmt(sPt.x)}" y2="${fmt(sPt.y)}" stroke="${dimCol}" stroke-width="1" />`,
      `<line x1="${fmt(eIn.x)}" y1="${fmt(eIn.y)}" x2="${fmt(ePt.x)}" y2="${fmt(ePt.y)}" stroke="${dimCol}" stroke-width="1" />`
    );
    if (onArc) {
      const gh = gapHalf(mid);
      els.push(arcPath(a1, mid - gh), arcPath(mid + gh, a1 + diff));
    } else {
      els.push(arcPath(a1, a1 + diff));
    }
    // 호를 따라 읽히도록 접선 방향으로 돌린다 (뒤집혀 보이지 않게 -90~90도로 맞춤)
    let rot = (mid * 180) / Math.PI + 90;
    while (rot > 90) rot -= 180;
    while (rot <= -90) rot += 180;
    els.push(renderMathText(dim.label, lx, ly, { fontSize: 14, fill: dimCol, rotate: outH || (onArc && horiz) ? 0 : rot }));
    // 점 이름 등이 피하도록 호 점선과 호 글자 자리를 기록한다
    for (let t = a1; t <= a1 + diff; t += 0.08) {
      const x = cx + rOut * Math.cos(t), y = cy + rOut * Math.sin(t);
      __LABEL_BOXES.push({ x0: x - 2, y0: y - 2, x1: x + 2, y1: y + 2 });
    }
    const half = outH || (onArc && horiz) ? { w: lw, h: 9 } : { w: 12, h: 12 };
    __LABEL_BOXES.push({ x0: lx - half.w, y0: ly - half.h, x1: lx + half.w, y1: ly + half.h });
  }

  // 점 라벨
  if (spec.labels) {
    const labelList = spec.labels.map((item) => {
      if (typeof item === 'string' && item === 'O') {
        return { point: 'O', auto: true, ax: cx + (spec.centerLabelDx || 0), ay: cy + (spec.centerLabelDy != null ? spec.centerLabelDy : 14) };
      }
      return item;
    });
    els.push(renderPointLabels(pointMap, labelList, { x: cx, y: cy }, bounds, th, els));
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 7. 독립 부채꼴 도구 (No.148, 149 등 부채꼴 AOB + 현 + 반지름 점선 + 호 길이 치수)
 */
function drawSector(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const ox = spec.ox != null ? spec.ox : 85;
  const oy = spec.oy != null ? spec.oy : 175;
  const r = spec.radius || 110;
  const angleDeg = spec.angle != null ? spec.angle : 60;
  const startDeg = spec.startAngle != null ? spec.startAngle : -angleDeg;
  const a1 = rad(startDeg);
  const a2 = rad(startDeg + angleDeg);

  const O = { x: ox, y: oy };
  const A = { x: ox + r * Math.cos(a1), y: oy + r * Math.sin(a1) };
  const B = { x: ox + r * Math.cos(a2), y: oy + r * Math.sin(a2) };
  const bounds = createBounds();
  expandBounds(bounds, O.x, O.y, 12);
  expandBounds(bounds, A.x, A.y, 12);
  expandBounds(bounds, B.x, B.y, 12);
  // 호 전체를 그림 범위에 넣는다(양 끝점만 넣으면 호가 잘림, 11/28)
  for (let t = 0; t <= 36; t++) { const a = a1 + (a2 - a1) * t / 36, rr = r + (spec.arcLabel ? 30 : 6); expandBounds(bounds, ox + rr * Math.cos(a), oy + rr * Math.sin(a), 4); }

  const els = [];
  const fillCol = th.resolveShadeFill(spec.shade, spec.fill);
  const large = angleDeg > 180 ? 1 : 0;

  els.push(
    `<path d="M ${fmt(O.x)} ${fmt(O.y)} L ${fmt(A.x)} ${fmt(A.y)} A ${fmt(r)} ${fmt(r)} 0 ${large} 1 ${fmt(B.x)} ${fmt(B.y)} Z" fill="${fillCol}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`
  );

  if (spec.showChord) {
    els.push(
      `<line x1="${fmt(A.x)}" y1="${fmt(A.y)}" x2="${fmt(B.x)}" y2="${fmt(B.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round" />`
    );
  }

  if (spec.radiusLabel) {
    const midOA = { x: (O.x + A.x) / 2, y: (O.y + A.y) / 2 };
    const dOA = vecUnit(vecSub(A, O));
    const perpOA = { x: dOA.y, y: -dOA.x };
    const lx = midOA.x + perpOA.x * 16;
    const ly = midOA.y + perpOA.y * 16;
    const half = String(spec.radiusLabel).length * 3.6, far = 18 + half * Math.abs(perpOA.x);
    const tx = midOA.x + perpOA.x * far, ty = midOA.y + perpOA.y * far;
    expandBounds(bounds, tx - half, ty, 10); expandBounds(bounds, tx + half, ty, 10);
    const rCol = th.classifyLabel(spec.radiusLabel);
    els.push(
      `<path d="M ${fmt(O.x)} ${fmt(O.y)} Q ${fmt(lx)} ${fmt(ly)} ${fmt(A.x)} ${fmt(A.y)}" fill="none" stroke="${rCol}" stroke-width="1.2" stroke-dasharray="3,3" />`,
      renderMathText(spec.radiusLabel, tx, ty, { fontSize: 14, fill: rCol })
    );
  }

  if (spec.arcLabel) {
    const rOut = r + 14;
    const sPt = { x: ox + rOut * Math.cos(a1), y: oy + rOut * Math.sin(a1) };
    const ePt = { x: ox + rOut * Math.cos(a2), y: oy + rOut * Math.sin(a2) };
    const mid = (a1 + a2) / 2;
    const dA = a2 - a1;
    // 점선으로 통일하고 글자는 점선 틈 안(호 위)에 넣는다. 호가 짧으면 바깥에 놓는다.
    const lwF = Math.max(16, String(spec.arcLabel).length * 8.6);
    const gh = (lwF / 2 + 5) / rOut;
    const onArc = mid - gh > a1 + 0.04 && mid + gh < a2 - 0.04;
    const rL = onArc ? rOut : rOut + 13;
    const lx = ox + rL * Math.cos(mid);
    const ly = oy + rL * Math.sin(mid);
    expandBounds(bounds, sPt.x, sPt.y, 14);
    expandBounds(bounds, ePt.x, ePt.y, 14);
    expandBounds(bounds, lx, ly, 20);
    const aCol = th.classifyLabel(spec.arcLabel);
    const ap = (b1, b2) => {
      const p1 = { x: ox + rOut * Math.cos(b1), y: oy + rOut * Math.sin(b1) };
      const p2 = { x: ox + rOut * Math.cos(b2), y: oy + rOut * Math.sin(b2) };
      return `<path d="M ${fmt(p1.x)} ${fmt(p1.y)} A ${fmt(rOut)} ${fmt(rOut)} 0 ${b2 - b1 > Math.PI ? 1 : 0} 1 ${fmt(p2.x)} ${fmt(p2.y)}" fill="none" stroke="${aCol}" stroke-width="1.2" stroke-dasharray="3,3" />`;
    };
    els.push(
      `<line x1="${fmt(A.x)}" y1="${fmt(A.y)}" x2="${fmt(sPt.x)}" y2="${fmt(sPt.y)}" stroke="${aCol}" stroke-width="1" />`,
      `<line x1="${fmt(B.x)}" y1="${fmt(B.y)}" x2="${fmt(ePt.x)}" y2="${fmt(ePt.y)}" stroke="${aCol}" stroke-width="1" />`
    );
    if (onArc) els.push(ap(a1, mid - gh), ap(mid + gh, a2)); else els.push(ap(a1, a2));
    let rotS = (mid * 180) / Math.PI + 90;
    while (rotS > 90) rotS -= 180;
    while (rotS <= -90) rotS += 180;
    els.push(renderMathText(spec.arcLabel, lx, ly, { fontSize: 14, fill: aCol, rotate: rotS }));
  }

  const names = spec.vertexNames || ['O', 'A', 'B'];
  const pointMap = { [names[0]]: O, [names[1]]: A, [names[2]]: B };
  const side = spec.arcLabel ? 1.1 : 0.35, mid0 = (a1 + a2) / 2, at = (P, a, d) => ({ x: P.x + d * Math.cos(a), y: P.y + d * Math.sin(a) });
  const pO = at(O, mid0 + Math.PI, 15), pA = at(A, a1 - side, 15), pB = at(B, a2 + side, 15);
  els.push(
    renderPointLabels(
      pointMap,
      [
        { point: names[0], x: pO.x, y: pO.y },
        { point: names[1], x: pA.x, y: pA.y },
        { point: names[2], x: pB.x, y: pB.y }
      ],
      O,
      bounds,
      th
    )
  );

  return wrapSvg(els, bounds, spec);
}

/**
 * 8. 입체도형 도구 (구, 사각뿔, 원뿔, 원기둥, 삼각기둥 — 선 굵기 2, 뒷면 점선)
 */
function drawSolid3D(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx || 120;
  const cy = spec.cy || 110;
  const r = spec.radius || 65;
  const bounds = createBounds();
  const els = [];
  const shaded = spec.shade === 'gray' || spec.shade === true;

  if (spec.shape === 'sphere') {
    const ry = r * 0.34;
    expandBounds(bounds, cx - r, cy - r, 8);
    expandBounds(bounds, cx + r, cy + r, 8);
    els.push(
      `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${shaded ? th.shade : '#FFFFFF'}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<path d="M ${fmt(cx - r)} ${fmt(cy)} A ${fmt(r)} ${fmt(ry)} 0 0 1 ${fmt(cx + r)} ${fmt(cy)}" fill="none" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<path d="M ${fmt(cx - r)} ${fmt(cy)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(cx + r)} ${fmt(cy)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`
    );
  } else if (spec.shape === 'square_pyramid') {
    const apex = { x: cx, y: cy - r * 0.95 };
    const pLeft = { x: cx - r * 0.9, y: cy + r * 0.35 };
    const pFront = { x: cx + r * 0.05, y: cy + r * 0.85 };
    const pRight = { x: cx + r * 0.9, y: cy + r * 0.28 };
    const pBack = { x: cx - r * 0.05, y: cy - r * 0.05 };
    [apex, pLeft, pFront, pRight, pBack].forEach((p) => expandBounds(bounds, p.x, p.y, 8));
    els.push(
      `<polygon points="${fmt(apex.x)},${fmt(apex.y)} ${fmt(pLeft.x)},${fmt(pLeft.y)} ${fmt(pFront.x)},${fmt(pFront.y)} ${fmt(pRight.x)},${fmt(pRight.y)}" fill="${shaded ? th.shade : '#FFFFFF'}" stroke="none" />`,
      `<line x1="${fmt(pLeft.x)}" y1="${fmt(pLeft.y)}" x2="${fmt(pBack.x)}" y2="${fmt(pBack.y)}" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<line x1="${fmt(pBack.x)}" y1="${fmt(pBack.y)}" x2="${fmt(pRight.x)}" y2="${fmt(pRight.y)}" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<line x1="${fmt(apex.x)}" y1="${fmt(apex.y)}" x2="${fmt(pBack.x)}" y2="${fmt(pBack.y)}" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<polygon points="${fmt(apex.x)},${fmt(apex.y)} ${fmt(pLeft.x)},${fmt(pLeft.y)} ${fmt(pFront.x)},${fmt(pFront.y)} ${fmt(pRight.x)},${fmt(pRight.y)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      `<line x1="${fmt(apex.x)}" y1="${fmt(apex.y)}" x2="${fmt(pFront.x)}" y2="${fmt(pFront.y)}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
  } else if (spec.shape === 'cone') {
    const apex = { x: cx, y: cy - r * 0.95 };
    const baseY = cy + r * 0.65;
    const rx = r * 0.85;
    const ry = r * 0.28;
    expandBounds(bounds, cx - rx, apex.y, 8);
    expandBounds(bounds, cx + rx, baseY + ry, 8);
    els.push(
      `<path d="M ${fmt(cx - rx)} ${fmt(baseY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx + rx)} ${fmt(baseY)}" fill="none" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<path d="M ${fmt(cx - rx)} ${fmt(baseY)} A ${fmt(rx)} ${fmt(ry)} 0 0 0 ${fmt(cx + rx)} ${fmt(baseY)} L ${fmt(apex.x)} ${fmt(apex.y)} Z" fill="${shaded ? th.shade : 'none'}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`
    );
  } else if (spec.shape === 'cylinder') {
    const topY = cy - r * 0.65;
    const botY = cy + r * 0.65;
    const rx = r * 0.78;
    const ry = r * 0.26;
    expandBounds(bounds, cx - rx, topY - ry, 8);
    expandBounds(bounds, cx + rx, botY + ry, 8);
    els.push(
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="${shaded ? th.shade : 'none'}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<path d="M ${fmt(cx - rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx + rx)} ${fmt(botY)}" fill="none" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<path d="M ${fmt(cx - rx)} ${fmt(topY)} L ${fmt(cx - rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 0 ${fmt(cx + rx)} ${fmt(botY)} L ${fmt(cx + rx)} ${fmt(topY)}" fill="${shaded ? th.shade : 'none'}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
  } else {
    // triangular_prism
    const t1 = [
      { x: cx, y: cy - r * 0.9 },
      { x: cx - r * 0.7, y: cy - r * 0.35 },
      { x: cx + r * 0.7, y: cy - r * 0.35 }
    ];
    const dy = r * 1.1;
    const b1 = t1.map((p) => ({ x: p.x, y: p.y + dy }));
    t1.concat(b1).forEach((p) => expandBounds(bounds, p.x, p.y, 8));
    els.push(
      `<polygon points="${t1.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ')}" fill="${shaded ? th.shade : 'none'}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      `<line x1="${fmt(t1[1].x)}" y1="${fmt(t1[1].y)}" x2="${fmt(b1[1].x)}" y2="${fmt(b1[1].y)}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<line x1="${fmt(t1[2].x)}" y1="${fmt(t1[2].y)}" x2="${fmt(b1[2].x)}" y2="${fmt(b1[2].y)}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<line x1="${fmt(b1[1].x)}" y1="${fmt(b1[1].y)}" x2="${fmt(b1[2].x)}" y2="${fmt(b1[2].y)}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<line x1="${fmt(t1[0].x)}" y1="${fmt(t1[0].y)}" x2="${fmt(b1[0].x)}" y2="${fmt(b1[0].y)}" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<line x1="${fmt(b1[1].x)}" y1="${fmt(b1[1].y)}" x2="${fmt(b1[0].x)}" y2="${fmt(b1[0].y)}" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<line x1="${fmt(b1[2].x)}" y1="${fmt(b1[2].y)}" x2="${fmt(b1[0].x)}" y2="${fmt(b1[0].y)}" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`
    );
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 도구 이름에 따라 동적으로 실행하는 통합 디스패처
 */
// 그림은 크게, 글자는 작게: 도형을 1.35배로 키우고 글자 크기는 0.8배로 줄인다
const TEXT_K = 0.8;
function enlargeFigure(svg) {
  const k = 1.35, lk = 0.85;
  const n = (v) => String(Math.round(v * 100) / 100);
  return svg
    .replace(/(<svg [^>]*?width=")([0-9.]+)(" height=")([0-9.]+)"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '"')
    .replace(/font-size="([0-9.]+)"/g, (m, v) => `font-size="${n(v * TEXT_K)}"`)
    .replace(/stroke-width="([0-9.]+)"/g, (m, v) => `stroke-width="${n(v * lk)}"`);
}

function renderFigure(toolName, data) {
  __HAS_DOT = JSON.stringify(arguments[1] || '').includes('"mark":"dot"');
  __LABEL_BOXES = [];
  const map = {
    drawTriangle,
    drawPolygon,
    drawIntersectingLines,
    drawCompositePolygons,
    drawCircleFigure,
    drawSector,
    drawSolid3D,
    drawGeometryScene
  };
  if (!map[toolName]) {
    throw new Error(`존재하지 않는 그림 도구입니다: "${toolName}"`);
  }
  return enlargeFigure(map[toolName](data));
}

module.exports = {
  drawTriangle,
  drawPolygon,
  drawIntersectingLines,
  drawCompositePolygons,
  drawCircleFigure,
  drawSector,
  drawSolid3D,
  drawGeometryScene,
  renderFigure
};


// ===== NEW_TOOLS ===== a_h_coord21.js
;(function(){const box={exports:{}};(function(module,exports){
/**
 * 중학교 수학 좌표평면·함수·회전 포물선 흑백 SVG 생성기 (K21A)
 *
 * [도구] drawCoordPlaneK21A(input)
 * - 좌표평면, 모눈, 축 이름(한글/단위 포함), 원점, 직선, 이차함수, 원점 중심 회전 이차함수(rotatedParabolas),
 *   반비례 곡선, 원호(arcs), 회전 화살표(curvedArrows), 다각형 및 곡선 영역 색칠(shadedRegions),
 *   점선 수선, 직각 표시, 눈금 숫자, 세로 분수 식 이름표(자신의 선/곡선 끝에 자동 부착 및 겹침 회피)를 그린다.
 *
 * input JSON 형식:
 * {
 *   xRange: [number, number],          // x축 범위 [xmin, xmax] (필수, xmin < xmax)
 *   yRange: [number, number],          // y축 범위 [ymin, ymax] (필수, ymin < ymax)
 *   width?: number,                    // SVG 너비 (기본 380, 긴 변 340~420)
 *   height?: number,                   // SVG 높이 (기본 340)
 *   equalAspect?: boolean,             // 가로·세로 1:1 비율 유지 여부 (원호/회전 문제에 권장)
 *   grid?: { xStep?: number, yStep?: number },
 *   axes?: {
 *     xLabel?: string,                 // x축 이름 (기본 "x", 한글 가능)
 *     yLabel?: string,                 // y축 이름 (기본 "y", 한글 가능)
 *     showOrigin?: boolean,            // 원점 O 표시 여부 (기본 true)
 *     originLabel?: string             // 원점 글자 (기본 "O")
 *   },
 *   ticks?: {
 *     x?: (number | { val: number, label: string })[],
 *     y?: (number | { val: number, label: string })[]
 *   },
 *   polygons?: [{ points: [number, number][], fill?: string, stroke?: boolean }],
 *   shadedRegions?: [{
 *     type: "parabolaSector",          // 원점 회전 포물선과 원호 사이 색칠 영역
 *     a: number,                       // y = a*x^2 의 계수 a (> 0)
 *     xA: number,                      // 점 A의 x좌표 (> 0)
 *     rotDeg: number,                  // 반시계 회전 각도 (도, 예: 135)
 *     fill?: string                    // 채움 색 (기본 "#e5e5e5")
 *   } | {
 *     type: "betweenQuadratics",       // 두 이차함수 y1 = a1(x-h1)^2+k1, y2 = a2(x-h2)^2+k2 사이 영역
 *     q1: { a: number, h: number, k: number },
 *     q2: { a: number, h: number, k: number },
 *     xMin: number,
 *     xMax: number,
 *     fill?: string
 *   }],
 *   lines?: [{ m?: number, b?: number, xVert?: number, xMin?: number, xMax?: number, label?: string, strokeWidth?: number, dash?: boolean }],
 *   quadratics?: [{ a: number, h: number, k: number, xMin?: number, xMax?: number, label?: string, strokeWidth?: number, dash?: boolean }],
 *   rotatedParabolas?: [{ a: number, rotDeg: number, tMin: number, tMax: number, strokeWidth?: number, dash?: boolean }],
 *   arcs?: [{ cx: number, cy: number, r: number, startDeg: number, endDeg: number, strokeWidth?: number, dash?: boolean }],
 *   curvedArrows?: [{ cx: number, cy: number, r: number, startDeg: number, endDeg: number }],
 *   hyperbolas?: [{ k: number, positiveOnly?: boolean, label?: string, strokeWidth?: number, dash?: boolean }],
 *   polylines?: [{ points: [number, number][], strokeWidth?: number, dash?: boolean }],
 *   segments?: [{ x1: number, y1: number, x2: number, y2: number, strokeWidth?: number, dash?: boolean, label?: string }],
 *   dropLines?: [{ x: number, y: number, toX?: boolean, toY?: boolean }],
 *   rightAngles?: [{ vertex: [number, number], p1: [number, number], p2: [number, number], size?: number }],
 *   points?: [{ x: number, y: number, r?: number, dot?: boolean, label?: string, dx?: number, dy?: number }],
 *   labels?: [{ x: number, y: number, text: string, italic?: boolean, dx?: number, dy?: number }]
 * }
 *
 * 입력 예시 (drawCoordPlaneK21A):
 * {
 *   "xRange": [-5.5, 4.5],
 *   "yRange": [-1.5, 6.5],
 *   "equalAspect": true,
 *   "axes": { "xLabel": "x", "yLabel": "y", "showOrigin": true },
 *   "shadedRegions": [{ "type": "parabolaSector", "a": 0.333333, "xA": 3, "rotDeg": 135, "fill": "#e5e5e5" }],
 *   "quadratics": [{ "a": 0.333333, "h": 0, "k": 0 }],
 *   "rotatedParabolas": [{ "a": 0.333333, "rotDeg": 135, "tMin": 0, "tMax": 3 }],
 *   "arcs": [{ "cx": 0, "cy": 0, "r": 4.24264, "startDeg": 45, "endDeg": 180 }],
 *   "curvedArrows": [{ "cx": 0, "cy": 4.7, "r": 1.1, "startDeg": 35, "endDeg": 145 }],
 *   "dropLines": [{ "x": 3, "y": 3, "toX": true, "toY": false }],
 *   "ticks": { "x": [3, { "val": -4.24264, "label": "-3√2" }] },
 *   "points": [
 *     { "x": 3, "y": 3, "dot": false, "label": "A" },
 *     { "x": -4.24264, "y": 0, "dot": false, "label": "A'" }
 *   ]
 * }
 */

function escK21A(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmtNumK21A(n) {
  return Number(n.toFixed(2));
}

function tokenizeMathK21A(str) {
  const s = String(str).trim();
  const tokens = [];
  let i = 0;
  while (i < s.length) {
    if (s[i] === "(") {
      let d = 0, j = i;
      while (j < s.length) {
        if (s[j] === "(") d++;
        else if (s[j] === ")") {
          d--;
          if (d === 0) break;
        }
        j++;
      }
      if (j < s.length && s[j + 1] === "/" && s[j + 2] === "(") {
        let d2 = 0, k = j + 2;
        while (k < s.length) {
          if (s[k] === "(") d2++;
          else if (s[k] === ")") {
            d2--;
            if (d2 === 0) break;
          }
          k++;
        }
        if (k < s.length) {
          tokens.push({
            type: "frac",
            num: s.slice(i + 1, j),
            den: s.slice(j + 3, k)
          });
          i = k + 1;
          continue;
        }
      }
    }
    const rest = s.slice(i);
    const m = rest.match(/^([0-9a-zA-Z]+)\/([0-9a-zA-Z]+)/);
    if (m) {
      tokens.push({ type: "frac", num: m[1], den: m[2] });
      i += m[0].length;
      continue;
    }
    let j = i;
    while (j < s.length) {
      if (s[j] === "(") {
        let d = 0, p = j;
        while (p < s.length) {
          if (s[p] === "(") d++;
          else if (s[p] === ")") {
            d--;
            if (d === 0) break;
          }
          p++;
        }
        if (p < s.length && s[p + 1] === "/" && s[p + 2] === "(") break;
      }
      if (s.slice(j).match(/^([0-9a-zA-Z]+)\/([0-9a-zA-Z]+)/)) break;
      j++;
    }
    if (j === i) j++;
    tokens.push({ type: "text", val: s.slice(i, j) });
    i = j;
  }
  return tokens;
}

function measurePlainK21A(txt, fs) {
  let w = 0;
  for (const ch of String(txt)) {
    if (/[가-힣ㄱ-ㅎㅏ-ㅣ㉠-㉯]/.test(ch)) w += fs * 0.96;
    else if (/[A-Z]/.test(ch)) w += fs * 0.68;
    else if (/[a-z0-9]/.test(ch)) w += fs * 0.56;
    else if (ch === "²" || ch === "³" || ch === "'") w += fs * 0.42;
    else if (ch === "-" || ch === "+" || ch === "=") w += fs * 0.58;
    else if (ch === "√") w += fs * 0.64;
    else w += fs * 0.46;
  }
  return w;
}

function measureMathLabelK21A(text, fs) {
  const tokens = tokenizeMathK21A(text);
  let w = 0;
  let hasFrac = false;
  for (const tk of tokens) {
    if (tk.type === "text") {
      w += measurePlainK21A(tk.val, fs);
    } else {
      hasFrac = true;
      const nw = measurePlainK21A(tk.num, fs * 0.85);
      const dw = measurePlainK21A(tk.den, fs * 0.85);
      w += Math.max(nw, dw, fs * 0.75) + 6;
    }
  }
  const h = hasFrac ? fs * 2.15 : fs * 1.25;
  return { w: Math.max(w, 8), h, tokens, hasFrac };
}

function renderInlineSpansK21A(str, fs, defaultItalic) {
  let out = "";
  const s = String(str);
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === "²" || ch === "³") {
      const sup = ch === "²" ? "2" : "3";
      out += `<tspan dy="${fmtNumK21A(-fs * 0.36)}" font-size="${fmtNumK21A(fs * 0.76)}" font-style="normal">${sup}</tspan><tspan dy="${fmtNumK21A(fs * 0.36)}"></tspan>`;
    } else if (/[a-zA-Z]/.test(ch)) {
      const st = defaultItalic !== false ? "italic" : "normal";
      out += `<tspan font-style="${st}" font-family="Times New Roman, serif">${escK21A(ch)}</tspan>`;
    } else if (ch === "-") {
      out += `<tspan font-style="normal" font-family="Times New Roman, serif">−</tspan>`;
    } else {
      out += `<tspan font-style="normal">${escK21A(ch)}</tspan>`;
    }
  }
  return out;
}

function renderMathLabelK21A(cx, cy, text, fs, defaultItalic) {
  const info = measureMathLabelK21A(text, fs);
  let curX = cx - info.w / 2;
  let svg = `<g class="math-label">`;
  for (const tk of info.tokens) {
    if (tk.type === "text") {
      const tw = measurePlainK21A(tk.val, fs);
      const tx = curX + tw / 2;
      svg += `<text x="${fmtNumK21A(tx)}" y="${fmtNumK21A(cy + fs * 0.34)}" text-anchor="middle" font-size="${fs}" font-family="Times New Roman, Noto Serif KR, serif" fill="#000">${renderInlineSpansK21A(tk.val, fs, defaultItalic)}</text>`;
      curX += tw;
    } else {
      const ffs = fs * 0.86;
      const nw = measurePlainK21A(tk.num, ffs);
      const dw = measurePlainK21A(tk.den, ffs);
      const fw = Math.max(nw, dw, fs * 0.72) + 4;
      const midX = curX + fw / 2;
      const barY = cy - 1;
      svg += `<text x="${fmtNumK21A(midX)}" y="${fmtNumK21A(barY - 4)}" text-anchor="middle" font-size="${fmtNumK21A(ffs)}" font-family="Times New Roman, Noto Serif KR, serif" fill="#000">${renderInlineSpansK21A(tk.num, ffs, defaultItalic)}</text>`;
      svg += `<line x1="${fmtNumK21A(curX + 1.5)}" y1="${fmtNumK21A(barY)}" x2="${fmtNumK21A(curX + fw - 1.5)}" y2="${fmtNumK21A(barY)}" stroke="#000" stroke-width="1.1"/>`;
      svg += `<text x="${fmtNumK21A(midX)}" y="${fmtNumK21A(barY + ffs + 2)}" text-anchor="middle" font-size="${fmtNumK21A(ffs)}" font-family="Times New Roman, Noto Serif KR, serif" fill="#000">${renderInlineSpansK21A(tk.den, ffs, defaultItalic)}</text>`;
      curX += fw + 2;
    }
  }
  svg += `</g>`;
  return { svg, box: { x1: cx - info.w / 2, y1: cy - info.h / 2, x2: cx + info.w / 2, y2: cy + info.h / 2 } };
}

function boxesOverlapK21A(a, b, pad = 2) {
  return !(a.x2 + pad < b.x1 || a.x1 - pad > b.x2 || a.y2 + pad < b.y1 || a.y1 - pad > b.y2);
}

function orientK21A(ax, ay, bx, by, cx, cy) {
  return (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
}

function segsIntersectK21A(x1, y1, x2, y2, x3, y3, x4, y4) {
  const o1 = orientK21A(x1, y1, x2, y2, x3, y3);
  const o2 = orientK21A(x1, y1, x2, y2, x4, y4);
  const o3 = orientK21A(x3, y3, x4, y4, x1, y1);
  const o4 = orientK21A(x3, y3, x4, y4, x2, y2);
  return o1 * o2 < 0 && o3 * o4 < 0;
}

function distPointSegK21A(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(px - x1, py - y1);
  let t = ((px - x1) * dx + (py - y1) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function boxIntersectsSegK21A(box, seg, pad = 2) {
  const x1 = box.x1 - pad, y1 = box.y1 - pad, x2 = box.x2 + pad, y2 = box.y2 + pad;
  if (Math.max(seg.x1, seg.x2) < x1 || Math.min(seg.x1, seg.x2) > x2 ||
      Math.max(seg.y1, seg.y2) < y1 || Math.min(seg.y1, seg.y2) > y2) {
    return false;
  }
  if (seg.x1 >= x1 && seg.x1 <= x2 && seg.y1 >= y1 && seg.y1 <= y2) return true;
  if (seg.x2 >= x1 && seg.x2 <= x2 && seg.y2 >= y1 && seg.y2 <= y2) return true;
  if (segsIntersectK21A(seg.x1, seg.y1, seg.x2, seg.y2, x1, y1, x2, y1)) return true;
  if (segsIntersectK21A(seg.x1, seg.y1, seg.x2, seg.y2, x2, y1, x2, y2)) return true;
  if (segsIntersectK21A(seg.x1, seg.y1, seg.x2, seg.y2, x2, y2, x1, y2)) return true;
  if (segsIntersectK21A(seg.x1, seg.y1, seg.x2, seg.y2, x1, y2, x1, y1)) return true;
  return false;
}

function chooseBestLabelPosK21A(anchorX, anchorY, text, fs, obstacles, prefDx, prefDy, candidates) {
  const info = measureMathLabelK21A(text, fs);
  const hw = info.w / 2, hh = info.h / 2;
  const cands = [];
  if (typeof prefDx === "number" && typeof prefDy === "number") {
    cands.push([prefDx, prefDy]);
  }
  for (const c of candidates) cands.push(c);

  let best = cands[0];
  let bestScore = Infinity;

  for (let idx = 0; idx < cands.length; idx++) {
    const [dx, dy] = cands[idx];
    const cx = anchorX + dx, cy = anchorY + dy;
    const box = { x1: cx - hw, y1: cy - hh, x2: cx + hw, y2: cy + hh };
    let score = idx * 1.5 + Math.hypot(dx, dy) * 0.25;

    for (const b of obstacles.boxes) {
      if (boxesOverlapK21A(box, b, 3)) score += 5000;
    }
    for (const s of obstacles.segs) {
      if (boxIntersectsSegK21A(box, s, 2.5)) score += 1800;
      else {
        const d = distPointSegK21A(cx, cy, s.x1, s.y1, s.x2, s.y2);
        if (d < Math.max(hw, hh) + 5) score += 80;
      }
    }
    for (const p of obstacles.pts) {
      if (p.x >= box.x1 - 3 && p.x <= box.x2 + 3 && p.y >= box.y1 - 3 && p.y <= box.y2 + 3) {
        score += 2500;
      }
    }
    if (score < bestScore) {
      bestScore = score;
      best = [dx, dy];
      if (score < 15) break;
    }
  }
  return { cx: anchorX + best[0], cy: anchorY + best[1], info };
}

function drawCoordPlaneK21A(input) {
  if (!input || !Array.isArray(input.xRange) || !Array.isArray(input.yRange)) {
    throw new Error("drawCoordPlaneK21A: xRange and yRange are required.");
  }
  const [xMin, xMax] = input.xRange;
  const [yMin, yMax] = input.yRange;
  if (!(xMin < xMax && yMin < yMax)) {
    throw new Error("drawCoordPlaneK21A: invalid xRange or yRange.");
  }

  const baseW = input.width || 370;
  const baseH = input.height || 330;
  const padL = 42, padR = 46, padT = 36, padB = 38;
  let plotW = baseW - padL - padR;
  let plotH = baseH - padT - padB;

  if (input.equalAspect) {
    const scale = Math.min(plotW / (xMax - xMin), plotH / (yMax - yMin));
    plotW = scale * (xMax - xMin);
    plotH = scale * (yMax - yMin);
  }

  const toX = (x) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const toY = (y) => padT + ((yMax - y) / (yMax - yMin)) * plotH;
  const scaleX = plotW / (xMax - xMin);
  const scaleY = plotH / (yMax - yMin);

  const obstacles = { segs: [], boxes: [], pts: [] };
  const addSeg = (x1, y1, x2, y2) => {
    obstacles.segs.push({ x1, y1, x2, y2 });
  };

  let bgSvg = "";
  let curveSvg = "";
  let axisSvg = "";
  let fgSvg = "";
  let labelSvg = "";

  // 1. polygons & shadedRegions
  if (Array.isArray(input.polygons)) {
    for (const poly of input.polygons) {
      if (!Array.isArray(poly.points) || poly.points.length < 3) continue;
      const pts = poly.points.map(([x, y]) => `${fmtNumK21A(toX(x))},${fmtNumK21A(toY(y))}`).join(" ");
      const fill = poly.fill || "#e5e5e5";
      const stroke = poly.stroke ? `stroke="#000" stroke-width="1.3"` : `stroke="none"`;
      bgSvg += `<polygon points="${pts}" fill="${escK21A(fill)}" ${stroke}/>`;
      if (poly.stroke) {
        for (let i = 0; i < poly.points.length; i++) {
          const p1 = poly.points[i];
          const p2 = poly.points[(i + 1) % poly.points.length];
          addSeg(toX(p1[0]), toY(p1[1]), toX(p2[0]), toY(p2[1]));
        }
      }
    }
  }

  if (Array.isArray(input.shadedRegions)) {
    for (const reg of input.shadedRegions) {
      const fill = reg.fill || "#e5e5e5";
      if (reg.type === "parabolaSector") {
        const a = reg.a;
        const xA = reg.xA;
        const yA = a * xA * xA;
        const r = Math.hypot(xA, yA);
        const startAng = Math.atan2(yA, xA);
        const rotRad = ((reg.rotDeg || 135) * Math.PI) / 180;
        const endAng = startAng + rotRad;
        const pathPts = [];
        const N = 60;
        for (let i = 0; i <= N; i++) {
          const t = (xA * i) / N;
          pathPts.push([toX(t), toY(a * t * t)]);
        }
        for (let i = 1; i <= N; i++) {
          const ang = startAng + ((endAng - startAng) * i) / N;
          pathPts.push([toX(r * Math.cos(ang)), toY(r * Math.sin(ang))]);
        }
        const cosR = Math.cos(rotRad), sinR = Math.sin(rotRad);
        for (let i = N - 1; i >= 0; i--) {
          const t = (xA * i) / N;
          const u = t, v = a * t * t;
          const rx = u * cosR - v * sinR;
          const ry = u * sinR + v * cosR;
          pathPts.push([toX(rx), toY(ry)]);
        }
        const d = pathPts.map((p, idx) => `${idx === 0 ? "M" : "L"}${fmtNumK21A(p[0])},${fmtNumK21A(p[1])}`).join(" ") + " Z";
        bgSvg += `<path d="${d}" fill="${escK21A(fill)}" stroke="none"/>`;
      } else if (reg.type === "betweenQuadratics") {
        const q1 = reg.q1, q2 = reg.q2;
        const xa = reg.xMin, xb = reg.xMax;
        const N = 60;
        const pathPts = [];
        for (let i = 0; i <= N; i++) {
          const x = xa + ((xb - xa) * i) / N;
          const y = q1.a * (x - q1.h) * (x - q1.h) + q1.k;
          pathPts.push([toX(x), toY(y)]);
        }
        for (let i = N; i >= 0; i--) {
          const x = xa + ((xb - xa) * i) / N;
          const y = q2.a * (x - q2.h) * (x - q2.h) + q2.k;
          pathPts.push([toX(x), toY(y)]);
        }
        const d = pathPts.map((p, idx) => `${idx === 0 ? "M" : "L"}${fmtNumK21A(p[0])},${fmtNumK21A(p[1])}`).join(" ") + " Z";
        bgSvg += `<path d="${d}" fill="${escK21A(fill)}" stroke="none"/>`;
      }
    }
  }

  // 2. grid
  if (input.grid) {
    const xs = input.grid.xStep || 1;
    const ys = input.grid.yStep || 1;
    for (let x = Math.ceil(xMin / xs) * xs; x <= xMax + 1e-9; x += xs) {
      const px = toX(x);
      bgSvg += `<line x1="${fmtNumK21A(px)}" y1="${fmtNumK21A(toY(yMax))}" x2="${fmtNumK21A(px)}" y2="${fmtNumK21A(toY(yMin))}" stroke="#d8d8d8" stroke-width="0.8"/>`;
    }
    for (let y = Math.ceil(yMin / ys) * ys; y <= yMax + 1e-9; y += ys) {
      const py = toY(y);
      bgSvg += `<line x1="${fmtNumK21A(toX(xMin))}" y1="${fmtNumK21A(py)}" x2="${fmtNumK21A(toX(xMax))}" y2="${fmtNumK21A(py)}" stroke="#d8d8d8" stroke-width="0.8"/>`;
    }
  }

  // 3. axes
  const axesCfg = input.axes || {};
  const ox = toX(0), oy = toY(0);
  const xAxisY = Math.max(toY(yMax), Math.min(toY(yMin), oy));
  const yAxisX = Math.max(toX(xMin), Math.min(toX(xMax), ox));

  const xStart = toX(xMin), xEnd = toX(xMax) + 8;
  const yStart = toY(yMin), yEnd = toY(yMax) - 8;

  axisSvg += `<line x1="${fmtNumK21A(xStart)}" y1="${fmtNumK21A(xAxisY)}" x2="${fmtNumK21A(xEnd)}" y2="${fmtNumK21A(xAxisY)}" stroke="#000" stroke-width="1.3"/>`;
  axisSvg += `<polygon points="${fmtNumK21A(xEnd + 6)},${fmtNumK21A(xAxisY)} ${fmtNumK21A(xEnd - 3)},${fmtNumK21A(xAxisY - 3.5)} ${fmtNumK21A(xEnd - 3)},${fmtNumK21A(xAxisY + 3.5)}" fill="#000"/>`;
  addSeg(xStart, xAxisY, xEnd + 6, xAxisY);

  axisSvg += `<line x1="${fmtNumK21A(yAxisX)}" y1="${fmtNumK21A(yStart)}" x2="${fmtNumK21A(yAxisX)}" y2="${fmtNumK21A(yEnd)}" stroke="#000" stroke-width="1.3"/>`;
  axisSvg += `<polygon points="${fmtNumK21A(yAxisX)},${fmtNumK21A(yEnd - 6)} ${fmtNumK21A(yAxisX - 3.5)},${fmtNumK21A(yEnd + 3)} ${fmtNumK21A(yAxisX + 3.5)},${fmtNumK21A(yEnd + 3)}" fill="#000"/>`;
  addSeg(yAxisX, yStart, yAxisX, yEnd - 6);

  // 4. dropLines & segments & rightAngles
  if (Array.isArray(input.dropLines)) {
    for (const dl of input.dropLines) {
      const px = toX(dl.x), py = toY(dl.y);
      if (dl.toX !== false) {
        fgSvg += `<line x1="${fmtNumK21A(px)}" y1="${fmtNumK21A(py)}" x2="${fmtNumK21A(px)}" y2="${fmtNumK21A(xAxisY)}" stroke="#000" stroke-width="1.1" stroke-dasharray="3.5,3"/>`;
        addSeg(px, py, px, xAxisY);
      }
      if (dl.toY !== false) {
        fgSvg += `<line x1="${fmtNumK21A(px)}" y1="${fmtNumK21A(py)}" x2="${fmtNumK21A(yAxisX)}" y2="${fmtNumK21A(py)}" stroke="#000" stroke-width="1.1" stroke-dasharray="3.5,3"/>`;
        addSeg(px, py, yAxisX, py);
      }
    }
  }

  const autoLabels = [];

  if (Array.isArray(input.segments)) {
    for (const seg of input.segments) {
      const x1 = toX(seg.x1), y1 = toY(seg.y1), x2 = toX(seg.x2), y2 = toY(seg.y2);
      const sw = seg.strokeWidth || 1.4;
      const dash = seg.dash ? ` stroke-dasharray="4,3"` : "";
      curveSvg += `<line x1="${fmtNumK21A(x1)}" y1="${fmtNumK21A(y1)}" x2="${fmtNumK21A(x2)}" y2="${fmtNumK21A(y2)}" stroke="#000" stroke-width="${sw}"${dash}/>`;
      addSeg(x1, y1, x2, y2);
      if (seg.label) {
        autoLabels.push({ x: x2, y: y2, text: seg.label, dirX: x2 - x1, dirY: y2 - y1 });
      }
    }
  }

  if (Array.isArray(input.rightAngles)) {
    for (const ra of input.rightAngles) {
      const vx = toX(ra.vertex[0]), vy = toY(ra.vertex[1]);
      const p1x = toX(ra.p1[0]), p1y = toY(ra.p1[1]);
      const p2x = toX(ra.p2[0]), p2y = toY(ra.p2[1]);
      const sz = ra.size || 8;
      const d1 = Math.hypot(p1x - vx, p1y - vy) || 1;
      const d2 = Math.hypot(p2x - vx, p2y - vy) || 1;
      const u1x = ((p1x - vx) / d1) * sz, u1y = ((p1y - vy) / d1) * sz;
      const u2x = ((p2x - vx) / d2) * sz, u2y = ((p2y - vy) / d2) * sz;
      const ax = vx + u1x, ay = vy + u1y;
      const bx = vx + u1x + u2x, by = vy + u1y + u2y;
      const cx = vx + u2x, cy = vy + u2y;
      fgSvg += `<polyline points="${fmtNumK21A(ax)},${fmtNumK21A(ay)} ${fmtNumK21A(bx)},${fmtNumK21A(by)} ${fmtNumK21A(cx)},${fmtNumK21A(cy)}" fill="none" stroke="#000" stroke-width="1.1"/>`;
      addSeg(ax, ay, bx, by);
      addSeg(bx, by, cx, cy);
    }
  }

  // 5. lines
  if (Array.isArray(input.lines)) {
    for (const ln of input.lines) {
      const sw = ln.strokeWidth || 1.6;
      const dash = ln.dash ? ` stroke-dasharray="4.5,3"` : "";
      if (typeof ln.xVert === "number") {
        const px = toX(ln.xVert);
        const y1 = toY(yMin), y2 = toY(yMax);
        curveSvg += `<line x1="${fmtNumK21A(px)}" y1="${fmtNumK21A(y1)}" x2="${fmtNumK21A(px)}" y2="${fmtNumK21A(y2)}" stroke="#000" stroke-width="${sw}"${dash}/>`;
        addSeg(px, y1, px, y2);
        if (ln.label) autoLabels.push({ x: px, y: y2, text: ln.label, dirX: 0, dirY: -1 });
      } else {
        const m = ln.m !== undefined ? ln.m : 0;
        const b = ln.b !== undefined ? ln.b : 0;
        const lxMin = ln.xMin !== undefined ? ln.xMin : xMin;
        const lxMax = ln.xMax !== undefined ? ln.xMax : xMax;
        const pts = [];
        const addIfIn = (x, y) => {
          if (x >= lxMin - 1e-6 && x <= lxMax + 1e-6 && y >= yMin - 1e-6 && y <= yMax + 1e-6) {
            if (!pts.some((p) => Math.hypot(p[0] - x, p[1] - y) < 1e-4)) pts.push([x, y]);
          }
        };
        addIfIn(lxMin, m * lxMin + b);
        addIfIn(lxMax, m * lxMax + b);
        if (Math.abs(m) > 1e-9) {
          addIfIn((yMin - b) / m, yMin);
          addIfIn((yMax - b) / m, yMax);
        }
        if (pts.length >= 2) {
          pts.sort((a, b) => a[0] - b[0]);
          const p1 = pts[0], p2 = pts[pts.length - 1];
          const x1 = toX(p1[0]), y1 = toY(p1[1]), x2 = toX(p2[0]), y2 = toY(p2[1]);
          curveSvg += `<line x1="${fmtNumK21A(x1)}" y1="${fmtNumK21A(y1)}" x2="${fmtNumK21A(x2)}" y2="${fmtNumK21A(y2)}" stroke="#000" stroke-width="${sw}"${dash}/>`;
          addSeg(x1, y1, x2, y2);
          if (ln.label) {
            const pickEnd = ln.labelAt === "start" ? [x1, y1, x1 - x2, y1 - y2] : [x2, y2, x2 - x1, y2 - y1];
            autoLabels.push({ x: pickEnd[0], y: pickEnd[1], text: ln.label, dirX: pickEnd[2], dirY: pickEnd[3] });
          }
        }
      }
    }
  }

  // 6. quadratics
  if (Array.isArray(input.quadratics)) {
    for (const q of input.quadratics) {
      const a = q.a, h = q.h || 0, k = q.k || 0;
      const qxMin = q.xMin !== undefined ? q.xMin : xMin;
      const qxMax = q.xMax !== undefined ? q.xMax : xMax;
      const sw = q.strokeWidth || 1.6;
      const dash = q.dash ? ` stroke-dasharray="4.5,3"` : "";
      const N = 140;
      let segPts = [];
      const allSegs = [];
      for (let i = 0; i <= N; i++) {
        const x = qxMin + ((qxMax - qxMin) * i) / N;
        const y = a * (x - h) * (x - h) + k;
        if (y >= yMin && y <= yMax) {
          segPts.push([toX(x), toY(y)]);
        } else if (segPts.length > 0) {
          if (segPts.length >= 2) allSegs.push(segPts);
          segPts = [];
        }
      }
      if (segPts.length >= 2) allSegs.push(segPts);
      for (const spts of allSegs) {
        const d = spts.map((p, idx) => `${idx === 0 ? "M" : "L"}${fmtNumK21A(p[0])},${fmtNumK21A(p[1])}`).join(" ");
        curveSvg += `<path d="${d}" fill="none" stroke="#000" stroke-width="${sw}"${dash}/>`;
        for (let i = 0; i < spts.length - 1; i += 2) {
          const j = Math.min(i + 2, spts.length - 1);
          addSeg(spts[i][0], spts[i][1], spts[j][0], spts[j][1]);
        }
      }
      if (q.label && allSegs.length > 0) {
        const lastSeg = allSegs[allSegs.length - 1];
        const pEnd = lastSeg[lastSeg.length - 1];
        const pPrev = lastSeg[Math.max(0, lastSeg.length - 4)];
        autoLabels.push({ x: pEnd[0], y: pEnd[1], text: q.label, dirX: pEnd[0] - pPrev[0], dirY: pEnd[1] - pPrev[1] });
      }
    }
  }

  // 7. rotatedParabolas & arcs & curvedArrows
  if (Array.isArray(input.rotatedParabolas)) {
    for (const rp of input.rotatedParabolas) {
      const a = rp.a;
      const rotRad = ((rp.rotDeg || 0) * Math.PI) / 180;
      const cosR = Math.cos(rotRad), sinR = Math.sin(rotRad);
      const tMin = rp.tMin !== undefined ? rp.tMin : 0;
      const tMax = rp.tMax !== undefined ? rp.tMax : 2;
      const sw = rp.strokeWidth || 1.6;
      const dash = rp.dash ? ` stroke-dasharray="4.5,3"` : "";
      const N = 80;
      const pts = [];
      for (let i = 0; i <= N; i++) {
        const t = tMin + ((tMax - tMin) * i) / N;
        const u = t, v = a * t * t;
        const rx = u * cosR - v * sinR;
        const ry = u * sinR + v * cosR;
        pts.push([toX(rx), toY(ry)]);
      }
      const d = pts.map((p, idx) => `${idx === 0 ? "M" : "L"}${fmtNumK21A(p[0])},${fmtNumK21A(p[1])}`).join(" ");
      curveSvg += `<path d="${d}" fill="none" stroke="#000" stroke-width="${sw}"${dash}/>`;
      for (let i = 0; i < pts.length - 1; i += 2) {
        const j = Math.min(i + 2, pts.length - 1);
        addSeg(pts[i][0], pts[i][1], pts[j][0], pts[j][1]);
      }
    }
  }

  if (Array.isArray(input.arcs)) {
    for (const arc of input.arcs) {
      const cx = arc.cx || 0, cy = arc.cy || 0, r = arc.r;
      const sDeg = arc.startDeg, eDeg = arc.endDeg;
      const sw = arc.strokeWidth || 1.6;
      const dash = arc.dash ? ` stroke-dasharray="4.5,3"` : "";
      const N = 72;
      const pts = [];
      for (let i = 0; i <= N; i++) {
        const rad = ((sDeg + ((eDeg - sDeg) * i) / N) * Math.PI) / 180;
        pts.push([toX(cx + r * Math.cos(rad)), toY(cy + r * Math.sin(rad))]);
      }
      const d = pts.map((p, idx) => `${idx === 0 ? "M" : "L"}${fmtNumK21A(p[0])},${fmtNumK21A(p[1])}`).join(" ");
      curveSvg += `<path d="${d}" fill="none" stroke="#000" stroke-width="${sw}"${dash}/>`;
      for (let i = 0; i < pts.length - 1; i += 2) {
        const j = Math.min(i + 2, pts.length - 1);
        addSeg(pts[i][0], pts[i][1], pts[j][0], pts[j][1]);
      }
    }
  }

  if (Array.isArray(input.curvedArrows)) {
    for (const ca of input.curvedArrows) {
      const cx = ca.cx || 0, cy = ca.cy || 0, r = ca.r;
      const sDeg = ca.startDeg, eDeg = ca.endDeg;
      const N = 40;
      const pts = [];
      for (let i = 0; i <= N; i++) {
        const rad = ((sDeg + ((eDeg - sDeg) * i) / N) * Math.PI) / 180;
        pts.push([toX(cx + r * Math.cos(rad)), toY(cy + r * Math.sin(rad))]);
      }
      const d = pts.map((p, idx) => `${idx === 0 ? "M" : "L"}${fmtNumK21A(p[0])},${fmtNumK21A(p[1])}`).join(" ");
      curveSvg += `<path d="${d}" fill="none" stroke="#000" stroke-width="1.5"/>`;
      const pEnd = pts[pts.length - 1];
      const pPrev = pts[pts.length - 3];
      const ang = Math.atan2(pEnd[1] - pPrev[1], pEnd[0] - pPrev[0]);
      const headLen = 7;
      const hx1 = pEnd[0] - headLen * Math.cos(ang - 0.45);
      const hy1 = pEnd[1] - headLen * Math.sin(ang - 0.45);
      const hx2 = pEnd[0] - headLen * Math.cos(ang + 0.45);
      const hy2 = pEnd[1] - headLen * Math.sin(ang + 0.45);
      curveSvg += `<polygon points="${fmtNumK21A(pEnd[0])},${fmtNumK21A(pEnd[1])} ${fmtNumK21A(hx1)},${fmtNumK21A(hy1)} ${fmtNumK21A(hx2)},${fmtNumK21A(hy2)}" fill="#000"/>`;
      for (let i = 0; i < pts.length - 1; i += 2) {
        const j = Math.min(i + 2, pts.length - 1);
        addSeg(pts[i][0], pts[i][1], pts[j][0], pts[j][1]);
      }
    }
  }

  // 8. points
  if (Array.isArray(input.points)) {
    for (const pt of input.points) {
      const px = toX(pt.x), py = toY(pt.y);
      obstacles.pts.push({ x: px, y: py });
      if (pt.dot !== false) {
        const r = pt.r || 3;
        fgSvg += `<circle cx="${fmtNumK21A(px)}" cy="${fmtNumK21A(py)}" r="${r}" fill="#000"/>`;
      }
    }
  }

  // 9. axis labels & origin label
  const xLabelStr = axesCfg.xLabel !== undefined ? axesCfg.xLabel : "x";
  const yLabelStr = axesCfg.yLabel !== undefined ? axesCfg.yLabel : "y";

  if (xLabelStr) {
    const isKor = /[가-힣()]/.test(xLabelStr);
    const pos = chooseBestLabelPosK21A(
      xEnd + 2,
      xAxisY,
      xLabelStr,
      13.5,
      obstacles,
      undefined,
      undefined,
      [[0, 18], [-12, 18], [10, 14], [0, -16]]
    );
    const rendered = renderMathLabelK21A(pos.cx, pos.cy, xLabelStr, 13.5, !isKor);
    labelSvg += rendered.svg;
    obstacles.boxes.push(rendered.box);
  }

  if (yLabelStr) {
    const isKor = /[가-힣()]/.test(yLabelStr);
    const pos = chooseBestLabelPosK21A(
      yAxisX,
      yEnd - 4,
      yLabelStr,
      13.5,
      obstacles,
      undefined,
      undefined,
      [[-18, 4], [18, 4], [-26, 8], [0, -14]]
    );
    const rendered = renderMathLabelK21A(pos.cx, pos.cy, yLabelStr, 13.5, !isKor);
    labelSvg += rendered.svg;
    obstacles.boxes.push(rendered.box);
  }

  if (axesCfg.showOrigin !== false) {
    const oText = axesCfg.originLabel || "O";
    const pos = chooseBestLabelPosK21A(
      yAxisX,
      xAxisY,
      oText,
      13.5,
      obstacles,
      undefined,
      undefined,
      [[-12, 14], [12, 14], [-12, -12], [12, -12], [-18, 16]]
    );
    const rendered = renderMathLabelK21A(pos.cx, pos.cy, oText, 13.5, false);
    labelSvg += rendered.svg;
    obstacles.boxes.push(rendered.box);
  }

  // 10. ticks
  if (input.ticks) {
    if (Array.isArray(input.ticks.x)) {
      for (const tk of input.ticks.x) {
        const val = typeof tk === "object" ? tk.val : tk;
        const lbl = typeof tk === "object" ? tk.label : String(tk);
        const px = toX(val);
        axisSvg += `<line x1="${fmtNumK21A(px)}" y1="${fmtNumK21A(xAxisY - 3)}" x2="${fmtNumK21A(px)}" y2="${fmtNumK21A(xAxisY + 3)}" stroke="#000" stroke-width="1.1"/>`;
        const pos = chooseBestLabelPosK21A(
          px,
          xAxisY,
          lbl,
          13,
          obstacles,
          undefined,
          undefined,
          [[0, 15], [0, -14], [-10, 15], [10, 15], [-14, 17], [14, 17]]
        );
        const rendered = renderMathLabelK21A(pos.cx, pos.cy, lbl, 13, false);
        labelSvg += rendered.svg;
        obstacles.boxes.push(rendered.box);
      }
    }
    if (Array.isArray(input.ticks.y)) {
      for (const tk of input.ticks.y) {
        const val = typeof tk === "object" ? tk.val : tk;
        const lbl = typeof tk === "object" ? tk.label : String(tk);
        const py = toY(val);
        axisSvg += `<line x1="${fmtNumK21A(yAxisX - 3)}" y1="${fmtNumK21A(py)}" x2="${fmtNumK21A(yAxisX + 3)}" y2="${fmtNumK21A(py)}" stroke="#000" stroke-width="1.1"/>`;
        const pos = chooseBestLabelPosK21A(
          yAxisX,
          py,
          lbl,
          13,
          obstacles,
          undefined,
          undefined,
          [[-14, 0], [14, 0], [-16, -9], [-16, 9], [16, -9], [16, 9]]
        );
        const rendered = renderMathLabelK21A(pos.cx, pos.cy, lbl, 13, false);
        labelSvg += rendered.svg;
        obstacles.boxes.push(rendered.box);
      }
    }
  }

  // 11. point labels
  if (Array.isArray(input.points)) {
    for (const pt of input.points) {
      if (!pt.label) continue;
      const px = toX(pt.x), py = toY(pt.y);
      const pos = chooseBestLabelPosK21A(
        px,
        py,
        pt.label,
        14,
        obstacles,
        pt.dx,
        pt.dy,
        [
          [12, -10], [-12, -10], [12, 12], [-12, 12],
          [0, -14], [0, 15], [15, 0], [-15, 0],
          [18, -12], [-18, -12], [18, 14], [-18, 14]
        ]
      );
      const rendered = renderMathLabelK21A(pos.cx, pos.cy, pt.label, 14, true);
      labelSvg += rendered.svg;
      obstacles.boxes.push(rendered.box);
    }
  }

  // 12. auto equation labels on lines/curves
  for (const al of autoLabels) {
    const info = measureMathLabelK21A(al.text, 13.5);
    const hw = info.w / 2 + 6, hh = info.h / 2 + 5;
    const dLen = Math.hypot(al.dirX, al.dirY) || 1;
    const ux = al.dirX / dLen, uy = al.dirY / dLen;
    const nx = -uy, ny = ux;
    const cands = [
      [ux * hw, uy * hh],
      [nx * hw, ny * hh],
      [-nx * hw, -ny * hh],
      [ux * hw + nx * 12, uy * hh + ny * 12],
      [ux * hw - nx * 12, uy * hh - ny * 12],
      [hw, -8],
      [hw, 8],
      [-hw, -8],
      [-hw, 8],
      [0, -hh - 4],
      [0, hh + 4]
    ];
    const pos = chooseBestLabelPosK21A(al.x, al.y, al.text, 13.5, obstacles, undefined, undefined, cands);
    const rendered = renderMathLabelK21A(pos.cx, pos.cy, al.text, 13.5, true);
    labelSvg += rendered.svg;
    obstacles.boxes.push(rendered.box);
  }

  // 13. custom labels
  if (Array.isArray(input.labels)) {
    for (const lb of input.labels) {
      const px = toX(lb.x), py = toY(lb.y);
      const pos = chooseBestLabelPosK21A(
        px,
        py,
        lb.text,
        13.5,
        obstacles,
        lb.dx,
        lb.dy,
        [[0, 0], [12, -10], [-12, -10], [12, 12], [-12, 12], [0, -14], [0, 14]]
      );
      const rendered = renderMathLabelK21A(pos.cx, pos.cy, lb.text, 13.5, lb.italic !== false);
      labelSvg += rendered.svg;
      obstacles.boxes.push(rendered.box);
    }
  }

  // Compute bounding box for viewBox
  let minX = padL - 14, minY = padT - 14, maxX = padL + plotW + 20, maxY = padT + plotH + 18;
  for (const s of obstacles.segs) {
    minX = Math.min(minX, s.x1, s.x2);
    maxX = Math.max(maxX, s.x1, s.x2);
    minY = Math.min(minY, s.y1, s.y2);
    maxY = Math.max(maxY, s.y1, s.y2);
  }
  for (const b of obstacles.boxes) {
    minX = Math.min(minX, b.x1);
    maxX = Math.max(maxX, b.x2);
    minY = Math.min(minY, b.y1);
    maxY = Math.max(maxY, b.y2);
  }

  const margin = 12;
  const vbX = Math.floor(minX - margin);
  const vbY = Math.floor(minY - margin);
  const vbW = Math.ceil(maxX - minX + margin * 2);
  const vbH = Math.ceil(maxY - minY + margin * 2);

  const maxSide = 380;
  const ratio = vbW / vbH;
  const outW = ratio >= 1 ? maxSide : Math.round(maxSide * ratio);
  const outH = ratio >= 1 ? Math.round(maxSide / ratio) : maxSide;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${outW}" height="${outH}" viewBox="${vbX} ${vbY} ${vbW} ${vbH}" style="background:#fff">${bgSvg}${gridAndAxesWrap(axisSvg, curveSvg, fgSvg, labelSvg)}</svg>`;
}

function gridAndAxesWrap(axisSvg, curveSvg, fgSvg, labelSvg) {
  return `${axisSvg}${curveSvg}${fgSvg}${labelSvg}`;
}

const NEW_TOOLS = {
  drawCoordPlaneK21A
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


// ===== NEW_TOOLS ===== a_h_num17.js
;(function(){const box={exports:{}};(function(module,exports){
/**
 * 중학교 수학 수와 식·도형 치수·초대장 격자 범용 흑백 SVG 생성기 (Q17A)
 *
 * [도구 1] drawAlgebraFigureQ17A(input)
 * - 대수·제곱근·도형 치수 문제의 평면도형(두 정사각형 쌍, 대각선에 정사각형이 붙은 직사각형,
 *   귀퉁이 직각삼각형을 잘라낸 직사각형, 가로·세로·경사 길이 난 직사각형 땅)을 FIGSTYLE.scene()으로 그린다.
 * - input JSON 형식:
 *   1) mode === "squarePair":
 *      {
 *        mode: "squarePair",
 *        leftSide: number,          // 왼쪽 정사각형 한 변 비율 (> 0)
 *        rightSide: number,         // 오른쪽 정사각형 한 변 비율 (> 0)
 *        leftLabel: string,         // 왼쪽 한 변 치수 문자열 (예: "x")
 *        rightLabel: string,        // 오른쪽 한 변 치수 문자열 (예: "y")
 *        shade?: boolean            // 옅은 회색 채움 여부 (기본 false)
 *      }
 *   2) mode === "diagSquareRect":
 *      {
 *        mode: "diagSquareRect",
 *        ab: number,                // 직사각형 세로 AB 길이 (> 0)
 *        ad: number,                // 직사각형 가로 AD 길이 (> 0)
 *        abLabel?: string,          // 세로 AB 치수 문자열 (예: "6 cm")
 *        adLabel?: string,          // 가로 AD 치수 문자열 (선택)
 *        labels?: [string, string, string, string, string, string], // [A, B, C, D, E, F]
 *        shadeSquare?: boolean      // 정사각형 BEFD 옅은 회색 채움 여부 (기본 false)
 *      }
 *   3) mode === "cutCornerRect":
 *      {
 *        mode: "cutCornerRect",
 *        w: number,                 // 직사각형 가로 길이 (> 0)
 *        h: number,                 // 직사각형 세로 길이 (> 0)
 *        cutH: number,              // 오른쪽 아래 잘라내는 높이 (0 < cutH < h)
 *        wLabel: string,            // 아랫변 가로 치수 문자열 (예: "12")
 *        hLabel: string,            // 왼쪽 변 세로 치수 문자열 (예: "24")
 *        cutLabel: string,          // 오른쪽 아래 세로 치수 문자열 (예: "x")
 *        shade?: boolean            // 남은 사다리꼴 영역 옅은 회색 채움 여부 (기본 true)
 *      }
 *   4) mode === "slantCrossRoad":
 *      {
 *        mode: "slantCrossRoad",
 *        w: number,                 // 땅 전체 가로 길이 (> 0)
 *        h: number,                 // 땅 전체 세로 길이 (> 0)
 *        roadW: number,             // 길의 가로 폭 (0 < roadW < w/2)
 *        roadH?: number,            // 길의 세로 폭 (생략 시 roadW, 0 < roadH < h/2)
 *        slant?: number,            // 세로 길의 기울어진 가로 이동량 (기본 w*0.2, >= 0)
 *        wLabel: string,            // 전체 가로 치수 문자열 (예: "15 m")
 *        hLabel: string,            // 전체 세로 치수 문자열 (예: "12 m")
 *        roadWLabel: string,        // 아래쪽 길 폭 치수 문자열 (예: "x m")
 *        roadHLabel: string,        // 오른쪽 길 폭 치수 문자열 (예: "x m")
 *        shade?: boolean            // 길을 제외한 땅 옅은 회색 채움 여부 (기본 true)
 *      }
 * - 입력 예시 (drawAlgebraFigureQ17A):
 *   { "mode": "diagSquareRect", "ab": 6, "ad": 8, "abLabel": "6 cm", "labels": ["A","B","C","D","E","F"] }
 *
 * [도구 2] drawCardGridQ17A(input)
 * - 초대장 카드(왼쪽 안내 문구 + 오른쪽 케이크 모양 숫자 격자판) 또는 테두리 상자 안의 규칙 수 배열을 흑백 SVG로 그린다.
 * - input JSON 형식:
 *   1) mode === "invitationCake":
 *      {
 *        mode: "invitationCake",
 *        title?: string,            // 상단 제목 (기본 "초 대 장")
 *        lines: string[],           // 왼쪽 초대장 본문 줄 배열 (1줄 이상)
 *        boldFrom?: number,         // 굵게 표시할 시작 줄 인덱스 (선택)
 *        grid: string[][],          // 케이크 위 숫자 격자 행×열 문자열 배열 (2행 이상)
 *        width?: number             // 목표 너비 (340~420, 기본 410)
 *      }
 *   2) mode === "numberBox":
 *      {
 *        mode: "numberBox",
 *        rows: string[][],          // 각 행의 수/기호 배열
 *        ellipsisCols?: boolean,    // 각 행 오른쪽에 '···' 열 추가 여부 (기본 true)
 *        width?: number             // 목표 너비 (340~420, 기본 360)
 *      }
 * - 입력 예시 (drawCardGridQ17A):
 *   {
 *     "mode": "invitationCake",
 *     "title": "초 대 장",
 *     "lines": ["민지의 생일에 초대합니다!", "내 생일의 날짜는 수가 적힌 판에서", "소수를 색칠하면 알 수 있어!"],
 *     "grid": [["1","2","3","5"],["9","14","15","17"],["21","27","29","31"],["33","35","39","41"],["49","53","61","67"]]
 *   }
 */

function escXmlQ17A(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const NEW_TOOLS = {
  drawAlgebraFigureQ17A: function (input) {
    if (!input || typeof input !== "object") {
      throw new Error("drawAlgebraFigureQ17A: input object is required.");
    }
    const mode = input.mode;
    const S = FIGSTYLE.scene();

    if (mode === "squarePair") {
      const s1 = Number(input.leftSide);
      const s2 = Number(input.rightSide);
      if (!(s1 > 0 && s2 > 0)) {
        throw new Error("drawAlgebraFigureQ17A(squarePair): leftSide and rightSide must be positive.");
      }
      const maxS = Math.max(s1, s2);
      const scale = 135 / maxS;
      const w1 = s1 * scale;
      const w2 = s2 * scale;
      const gap = 58;
      const baseY = 160;

      const A1 = { x: 40, y: baseY - w1 };
      const B1 = { x: 40, y: baseY };
      const C1 = { x: 40 + w1, y: baseY };
      const D1 = { x: 40 + w1, y: baseY - w1 };

      const x2 = 40 + w1 + gap;
      const A2 = { x: x2, y: baseY - w2 };
      const B2 = { x: x2, y: baseY };
      const C2 = { x: x2 + w2, y: baseY };
      const D2 = { x: x2 + w2, y: baseY - w2 };

      const shade = Boolean(input.shade);
      S.polygon([A1, B1, C1, D1], { shade: shade });
      S.polygon([A2, B2, C2, D2], { shade: shade });

      if (input.leftLabel) {
        S.sideLength(A1, B1, String(input.leftLabel), { points: [A1, B1, C1, D1], bulge: 20 });
      }
      if (input.rightLabel) {
        S.sideLength(A2, B2, String(input.rightLabel), { points: [A2, B2, C2, D2], bulge: 18 });
      }
      return S.svg();
    }

    if (mode === "diagSquareRect") {
      const ab = Number(input.ab);
      const ad = Number(input.ad);
      if (!(ab > 0 && ad > 0)) {
        throw new Error("drawAlgebraFigureQ17A(diagSquareRect): ab and ad must be positive.");
      }
      const diag = Math.hypot(ab, ad);
      const scale = 115 / diag;
      const h = ab * scale;
      const w = ad * scale;

      const A = { x: 70, y: 40 };
      const B = { x: 70, y: 40 + h };
      const C = { x: 70 + w, y: 40 + h };
      const D = { x: 70 + w, y: 40 };

      const vx = D.x - B.x;
      const vy = D.y - B.y;
      const nx = -vy;
      const ny = vx;
      const E = { x: B.x + nx, y: B.y + ny };
      const F = { x: D.x + nx, y: D.y + ny };

      if (input.shadeSquare) {
        S.polygon([B, E, F, D], { shade: true });
      }
      S.polygon([A, B, C, D]);
      S.polygon([B, E, F, D]);

      const allPts = [A, B, C, D, E, F];
      if (input.abLabel) {
        S.sideLength(A, B, String(input.abLabel), { points: allPts, bulge: 22 });
      }
      if (input.adLabel) {
        S.sideLength(D, A, String(input.adLabel), { points: allPts, bulge: 20 });
      }

      const names = Array.isArray(input.labels) && input.labels.length === 6
        ? input.labels
        : ["A", "B", "C", "D", "E", "F"];
      const ptMap = {};
      ptMap[names[0]] = A;
      ptMap[names[1]] = B;
      ptMap[names[2]] = C;
      ptMap[names[3]] = D;
      ptMap[names[4]] = E;
      ptMap[names[5]] = F;
      S.pointNames(ptMap);
      return S.svg();
    }

    if (mode === "cutCornerRect") {
      const wVal = Number(input.w);
      const hVal = Number(input.h);
      const cutVal = Number(input.cutH);
      if (!(wVal > 0 && hVal > 0 && cutVal > 0 && cutVal < hVal)) {
        throw new Error("drawAlgebraFigureQ17A(cutCornerRect): invalid dimensions.");
      }
      const scale = 190 / Math.max(wVal, hVal);
      const w = wVal * scale;
      const h = hVal * scale;
      const cut = cutVal * scale;

      const TL = { x: 70, y: 30 };
      const BL = { x: 70, y: 30 + h };
      const BR = { x: 70 + w, y: 30 + h };
      const TR = { x: 70 + w, y: 30 };
      const P = { x: 70 + w, y: 30 + h - cut };

      const shade = input.shade !== false;
      if (shade) {
        S.polygon([TL, BL, P, TR], { shade: true });
      }
      S.polygon([TL, BL, BR, TR]);
      S.line(BL, P);

      const rectPts = [TL, BL, BR, TR];
      if (input.hLabel) {
        S.sideLength(TL, BL, String(input.hLabel), { points: rectPts, bulge: 22 });
      }
      if (input.wLabel) {
        S.sideLength(BL, BR, String(input.wLabel), { points: rectPts, bulge: 20 });
      }
      if (input.cutLabel) {
        S.sideLength(BR, P, String(input.cutLabel), { points: rectPts, bulge: 16 });
      }
      return S.svg();
    }

    if (mode === "slantCrossRoad") {
      const wVal = Number(input.w);
      const hVal = Number(input.h);
      const rwVal = Number(input.roadW);
      const rhVal = input.roadH !== undefined ? Number(input.roadH) : rwVal;
      const slantVal = input.slant !== undefined ? Number(input.slant) : wVal * 0.18;
      if (!(wVal > 0 && hVal > 0 && rwVal > 0 && rhVal > 0 && rwVal * 2 < wVal && rhVal * 2 < hVal)) {
        throw new Error("drawAlgebraFigureQ17A(slantCrossRoad): invalid road dimensions.");
      }
      const scale = 210 / Math.max(wVal, hVal);
      const W = wVal * scale;
      const H = hVal * scale;
      const rw = rwVal * scale;
      const rh = rhVal * scale;
      const slant = slantVal * scale;

      const x0 = 70;
      const y0 = 50;
      const TL = { x: x0, y: y0 };
      const BL = { x: x0, y: y0 + H };
      const BR = { x: x0 + W, y: y0 + H };
      const TR = { x: x0 + W, y: y0 };

      const hy2 = y0 + H * 0.78;
      const hy1 = hy2 - rh;

      const vxBot1 = x0 + W * 0.25;
      const vxBot2 = vxBot1 + rw;
      const vxTop1 = vxBot1 + slant;
      const vxTop2 = vxTop1 + rw;

      const xAtY = function (xBot, xTop, y) {
        const t = (y0 + H - y) / H;
        return xBot + (xTop - xBot) * t;
      };

      const pTopL = { x: vxTop1, y: y0 };
      const pTopR = { x: vxTop2, y: y0 };
      const pMidTopL = { x: xAtY(vxBot1, vxTop1, hy1), y: hy1 };
      const pMidTopR = { x: xAtY(vxBot2, vxTop2, hy1), y: hy1 };
      const pMidBotL = { x: xAtY(vxBot1, vxTop1, hy2), y: hy2 };
      const pMidBotR = { x: xAtY(vxBot2, vxTop2, hy2), y: hy2 };
      const pBotL = { x: vxBot1, y: y0 + H };
      const pBotR = { x: vxBot2, y: y0 + H };

      const hLeftTop = { x: x0, y: hy1 };
      const hLeftBot = { x: x0, y: hy2 };
      const hRightTop = { x: x0 + W, y: hy1 };
      const hRightBot = { x: x0 + W, y: hy2 };

      const shade = input.shade !== false;
      if (shade) {
        S.polygon([TL, hLeftTop, pMidTopL, pTopL], { shade: true });
        S.polygon([pTopR, pMidTopR, hRightTop, TR], { shade: true });
        S.polygon([hLeftBot, BL, pBotL, pMidBotL], { shade: true });
        S.polygon([pMidBotR, pBotR, BR, hRightBot], { shade: true });
      }
      S.polygon([TL, BL, BR, TR]);
      S.line(hLeftTop, pMidTopL);
      S.line(pMidTopL, pTopL);
      S.line(pTopR, pMidTopR);
      S.line(pMidTopR, hRightTop);
      S.line(hLeftBot, pMidBotL);
      S.line(pMidBotL, pBotL);
      S.line(pMidBotR, pBotR);
      S.line(pMidBotR, hRightBot);

      const outerPts = [TL, BL, BR, TR];
      if (input.wLabel) {
        S.sideLength(TR, TL, String(input.wLabel), { points: outerPts, bulge: 24 });
      }
      if (input.hLabel) {
        S.sideLength(TL, BL, String(input.hLabel), { points: outerPts, bulge: 26 });
      }
      if (input.roadWLabel) {
        S.sideLength(pBotL, pBotR, String(input.roadWLabel), { points: outerPts, bulge: 15, dy: 4 });
      }
      if (input.roadHLabel) {
        S.sideLength(hRightBot, hRightTop, String(input.roadHLabel), { points: outerPts, bulge: 15, dx: 6 });
      }
      return S.svg();
    }

    throw new Error("drawAlgebraFigureQ17A: unknown mode '" + mode + "'.");
  },

  drawCardGridQ17A: function (input) {
    if (!input || typeof input !== "object") {
      throw new Error("drawCardGridQ17A: input object is required.");
    }
    const mode = input.mode;

    if (mode === "invitationCake") {
      const lines = Array.isArray(input.lines) ? input.lines : [];
      const grid = Array.isArray(input.grid) ? input.grid : [];
      if (lines.length === 0 || grid.length < 2 || !Array.isArray(grid[0]) || grid[0].length < 2) {
        throw new Error("drawCardGridQ17A(invitationCake): valid lines and grid are required.");
      }
      const rows = grid.length;
      const cols = grid[0].length;
      for (let r = 0; r < rows; r++) {
        if (!Array.isArray(grid[r]) || grid[r].length !== cols) {
          throw new Error("drawCardGridQ17A(invitationCake): all grid rows must have equal columns.");
        }
      }

      const W = 410;
      const cellW = 30;
      const cellH = 26;
      const gridW = cols * cellW;
      const gridH = rows * cellH;
      const H = Math.max(220, 74 + Math.max(lines.length * 24, gridH + 34));

      const out = [];
      out.push(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`
      );
      out.push(`<rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff"/>`);
      out.push(
        `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="none" stroke="#000000" stroke-width="1.5"/>`
      );

      const title = input.title !== undefined ? String(input.title) : "초 대 장";
      out.push(
        `<text x="115" y="42" font-family="${FIGSTYLE.FONT.sans}" font-size="18" font-weight="bold" text-anchor="middle" fill="#000000">${escXmlQ17A(title)}</text>`
      );

      const boldFrom = typeof input.boldFrom === "number" ? input.boldFrom : lines.length - 2;
      for (let i = 0; i < lines.length; i++) {
        const y = 76 + i * 23;
        const weight = i >= boldFrom ? "bold" : "normal";
        out.push(
          `<text x="24" y="${y}" font-family="${FIGSTYLE.FONT.sans}" font-size="13" font-weight="${weight}" text-anchor="start" fill="#000000">${escXmlQ17A(lines[i])}</text>`
        );
      }

      const gx = W - 26 - gridW;
      const gy = 66;
      const cx = gx + gridW / 2;

      out.push(
        `<ellipse cx="${cx}" cy="${gy + gridH + 6}" rx="${gridW / 2 + 16}" ry="9" fill="#ffffff" stroke="#000000" stroke-width="1.2"/>`
      );
      out.push(
        `<path d="M ${gx - 6} ${gy + 12} Q ${gx - 8} ${gy - 7} ${gx + 10} ${gy - 7} L ${gx + gridW - 10} ${gy - 7} Q ${gx + gridW + 8} ${gy - 7} ${gx + gridW + 6} ${gy + 12}" fill="#e6e6e6" stroke="#000000" stroke-width="1.2"/>`
      );
      out.push(
        `<rect x="${cx - 4}" y="${gy - 25}" width="8" height="18" fill="#d9d9d9" stroke="#000000" stroke-width="1.2"/>`
      );
      out.push(
        `<path d="M ${cx} ${gy - 35} Q ${cx + 5} ${gy - 29} ${cx} ${gy - 25} Q ${cx - 5} ${gy - 29} ${cx} ${gy - 35} Z" fill="#000000"/>`
      );

      out.push(
        `<rect x="${gx}" y="${gy}" width="${gridW}" height="${gridH}" fill="#ffffff" stroke="#000000" stroke-width="1.4"/>`
      );
      for (let r = 1; r < rows; r++) {
        const y = gy + r * cellH;
        out.push(
          `<line x1="${gx}" y1="${y}" x2="${gx + gridW}" y2="${y}" stroke="#000000" stroke-width="1"/>`
        );
      }
      for (let c = 1; c < cols; c++) {
        const x = gx + c * cellW;
        out.push(
          `<line x1="${x}" y1="${gy}" x2="${x}" y2="${gy + gridH}" stroke="#000000" stroke-width="1"/>`
        );
      }
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const tx = gx + c * cellW + cellW / 2;
          const ty = gy + r * cellH + cellH / 2;
          out.push(
            FIGSTYLE.text(String(grid[r][c]), tx, ty, { fontSize: 13, italic: false })
          );
        }
      }

      out.push(`</svg>`);
      return out.join("");
    }

    if (mode === "numberBox") {
      const rows = Array.isArray(input.rows) ? input.rows : [];
      if (rows.length < 2 || !Array.isArray(rows[0]) || rows[0].length < 2) {
        throw new Error("drawCardGridQ17A(numberBox): valid rows are required.");
      }
      const rCount = rows.length;
      const cCount = rows[0].length;
      const ellipsisCols = input.ellipsisCols !== false;
      const totalCols = ellipsisCols ? cCount + 1 : cCount;

      const colStep = 40;
      const rowStep = 30;
      const boxW = Math.max(240, totalCols * colStep + 64);
      const boxH = rCount * rowStep + 28;
      const W = Math.max(340, boxW + 40);
      const H = boxH + 24;
      const bx = (W - boxW) / 2;
      const by = 12;

      const out = [];
      out.push(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`
      );
      out.push(`<rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff"/>`);
      out.push(
        `<rect x="${bx}" y="${by}" width="${boxW}" height="${boxH}" fill="none" stroke="#000000" stroke-width="1.5"/>`
      );

      const startX = bx + (boxW - (totalCols - 1) * colStep) / 2;
      const startY = by + 26;

      for (let r = 0; r < rCount; r++) {
        const y = startY + r * rowStep;
        for (let c = 0; c < cCount; c++) {
          const x = startX + c * colStep;
          out.push(FIGSTYLE.text(String(rows[r][c]), x, y, { fontSize: 14, italic: false }));
        }
        if (ellipsisCols) {
          const x = startX + cCount * colStep;
          out.push(FIGSTYLE.text("···", x, y, { fontSize: 14, italic: false }));
        }
      }

      out.push(`</svg>`);
      return out.join("");
    }

    throw new Error("drawCardGridQ17A: unknown mode '" + mode + "'.");
  }
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


// ===== NEW_TOOLS ===== a_h_stat18.js
;(function(){const box={exports:{}};(function(module,exports){
/**
 * 중학교 통계·확률·경우의 수 범용 SVG 생성 도구 S18A (Node / Browser 겸용, 의존성 없음)
 *
 * 1. drawInfoCardsS18A(input)
 *   - 안내판 카드, 두 손 가위바위보 패 카드, 지도 영역(3개/4개 인접 영역)을 흑백 SVG로 그린다.
 *   - 입력 형식:
 *     - kind: 'columns' | 'rpsHands' | 'mapRegions'
 *     - (kind === 'columns')
 *       columns: Array<{ title: string, items: string[] }>, showPins?: boolean
 *     - (kind === 'rpsHands')
 *       players: Array<{ label: string, top: 'rock'|'paper'|'scissors', bottom: 'rock'|'paper'|'scissors' }>
 *     - (kind === 'mapRegions')
 *       layout?: '3way' | '4way', labels: string[]
 *   - 입력 예시:
 *     {
 *       "kind": "mapRegions",
 *       "layout": "3way",
 *       "labels": ["A", "B", "C"]
 *     }
 */

function escS18A(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isSingleLatinS18A(s) {
  return /^[A-Za-z]$/.test(String(s).trim());
}

function renderTextS18A(x, y, text, opts) {
  opts = opts || {};
  var str = String(text == null ? '' : text);
  var size = opts.size || 14;
  var anchor = opts.anchor || 'middle';
  var italic = opts.italic != null ? opts.italic : isSingleLatinS18A(str);
  var family = italic ? 'serif' : 'sans-serif';
  var style = italic ? ' font-style="italic"' : '';
  var weight = opts.bold ? ' font-weight="bold"' : '';
  return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="' + size +
    '" font-family="' + family + '"' + style + weight +
    ' text-anchor="' + anchor + '" dominant-baseline="middle" fill="#000">' +
    escS18A(str) + '</text>';
}

function drawHandSignS18A(cx, cy, sign, dir) {
  var flip = dir === 'left' ? -1 : 1;
  var g = '<g transform="translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') scale(' + flip + ',1)">';
  if (sign === 'paper') {
    g += '<path d="M -36,-10 L -14,-10 C -8,-18 -2,-24 4,-22 C 7,-21 6,-15 1,-10 L 22,-12 C 27,-12 29,-8 23,-6 L -2,-4 L 27,-3 C 32,-3 32,2 26,2 L -1,3 L 24,5 C 29,6 29,10 23,10 L -2,9 L 18,13 C 23,14 22,18 17,17 L -10,14 L -36,14 Z" fill="#f2f2f2" stroke="#000" stroke-width="1.5" stroke-linejoin="round"/>';
  } else if (sign === 'scissors') {
    g += '<path d="M -36,-6 L -14,-8 C -9,-18 -4,-26 1,-24 C 5,-22 3,-14 -2,-7 L 25,-12 C 30,-13 31,-8 25,-6 L 0,0 L 24,7 C 29,9 27,14 22,12 L -4,4 L -6,14 C -6,17 -12,17 -15,14 L -36,14 Z" fill="#f2f2f2" stroke="#000" stroke-width="1.5" stroke-linejoin="round"/>';
    g += '<path d="M -12,4 C -4,4 -2,13 -12,13" fill="none" stroke="#000" stroke-width="1.3"/>';
  } else if (sign === 'rock') {
    g += '<path d="M -36,-8 L -14,-10 C -4,-13 10,-12 14,-5 C 17,1 16,11 8,14 L -14,14 L -36,12 Z" fill="#f2f2f2" stroke="#000" stroke-width="1.5" stroke-linejoin="round"/>';
    g += '<path d="M -4,-9 C 4,-9 6,-2 -2,-2 M -2,-2 C 6,-2 7,5 -2,5 M -2,5 C 5,5 6,11 -2,11" fill="none" stroke="#000" stroke-width="1.3"/>';
  } else {
    throw new Error('Unknown hand sign: ' + sign);
  }
  g += '</g>';
  return g;
}

const NEW_TOOLS = {
  drawInfoCardsS18A: function(input) {
    if (!input || typeof input !== 'object') throw new Error('Invalid input');
    var kind = input.kind;
    if (kind === 'columns') {
      var cols = input.columns;
      if (!Array.isArray(cols) || cols.length < 1) throw new Error('columns required');
      var n = cols.length;
      var totalW = 400;
      var pad = 10;
      var gap = 6;
      var cardW = (totalW - pad * 2 - gap * (n - 1)) / n;
      var maxItems = 0;
      for (var i = 0; i < n; i++) {
        if (!cols[i] || !Array.isArray(cols[i].items)) throw new Error('items required');
        if (cols[i].items.length > maxItems) maxItems = cols[i].items.length;
      }
      var cardH = Math.max(150, 74 + maxItems * 24);
      var totalH = cardH + pad * 2;
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + totalW + '" height="' + totalH + '" viewBox="0 0 ' + totalW + ' ' + totalH + '">';
      svg += '<rect x="2" y="2" width="' + (totalW - 4) + '" height="' + (totalH - 4) + '" fill="#d9d9d9" stroke="#000" stroke-width="1.5"/>';
      for (var c = 0; c < n; c++) {
        var x = pad + c * (cardW + gap);
        var y = pad;
        svg += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + cardW.toFixed(1) + '" height="' + cardH.toFixed(1) + '" fill="#fff" stroke="#000" stroke-width="1.2"/>';
        if (input.showPins !== false) {
          var px = x + cardW / 2;
          var py = y + 16;
          svg += '<line x1="' + px.toFixed(1) + '" y1="' + (py + 4).toFixed(1) + '" x2="' + (px - 3).toFixed(1) + '" y2="' + (py + 12).toFixed(1) + '" stroke="#000" stroke-width="1.5"/>';
          svg += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="5.5" fill="#d9d9d9" stroke="#000" stroke-width="1.2"/>';
        }
        svg += renderTextS18A(x + cardW / 2, y + 42, cols[c].title, { size: 13.5, bold: true, italic: false });
        svg += '<line x1="' + (x + 6).toFixed(1) + '" y1="' + (y + 56).toFixed(1) + '" x2="' + (x + cardW - 6).toFixed(1) + '" y2="' + (y + 56).toFixed(1) + '" stroke="#000" stroke-width="0.8"/>';
        var items = cols[c].items;
        for (var r = 0; r < items.length; r++) {
          var iy = y + 74 + r * 23;
          svg += '<circle cx="' + (x + 11).toFixed(1) + '" cy="' + iy.toFixed(1) + '" r="1.8" fill="#000"/>';
          svg += renderTextS18A(x + 17, iy, items[r], { size: 13, anchor: 'start', italic: false });
        }
      }
      svg += '</svg>';
      return svg;
    }

    if (kind === 'rpsHands') {
      var players = input.players;
      if (!Array.isArray(players) || players.length !== 2) throw new Error('players length 2 required');
      var w = 340, h = 230;
      var cardW2 = 104, cardH2 = 164;
      var x1 = 52, x2 = 184, cyTop = 20;
      var svg2 = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">';
      svg2 += '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#fff"/>';
      var xs = [x1, x2];
      for (var p = 0; p < 2; p++) {
        var pl = players[p];
        if (!pl || !pl.top || !pl.bottom) throw new Error('player top/bottom required');
        var bx = xs[p];
        svg2 += '<rect x="' + bx + '" y="' + cyTop + '" width="' + cardW2 + '" height="' + cardH2 + '" rx="6" ry="6" fill="#fff" stroke="#000" stroke-width="1.6"/>';
        var dir = p === 0 ? 'right' : 'left';
        svg2 += drawHandSignS18A(bx + cardW2 / 2, cyTop + 46, pl.top, dir);
        svg2 += drawHandSignS18A(bx + cardW2 / 2, cyTop + 118, pl.bottom, dir);
        svg2 += renderTextS18A(bx + cardW2 / 2, cyTop + cardH2 + 24, pl.label || (p === 0 ? 'A' : 'B'), { size: 14, italic: true });
      }
      svg2 += '</svg>';
      return svg2;
    }

    if (kind === 'mapRegions') {
      var labels = input.labels;
      if (!Array.isArray(labels) || labels.length < 3) throw new Error('labels required');
      var layout = input.layout || (labels.length === 4 ? '4way' : '3way');
      var mw = 350, mh = 210;
      var rx = 25, ry = 18, rw = 300, rh = 174;
      var svg3 = '<svg xmlns="http://www.w3.org/2000/svg" width="' + mw + '" height="' + mh + '" viewBox="0 0 ' + mw + ' ' + mh + '">';
      svg3 += '<rect x="0" y="0" width="' + mw + '" height="' + mh + '" fill="#fff"/>';
      svg3 += '<rect x="' + rx + '" y="' + ry + '" width="' + rw + '" height="' + rh + '" fill="#fff" stroke="#000" stroke-width="1.5"/>';
      if (layout === '3way') {
        svg3 += '<path d="M 195,18 C 165,45 145,75 158,112 C 145,140 120,165 112,192" fill="none" stroke="#000" stroke-width="1.4"/>';
        svg3 += '<path d="M 158,112 C 195,98 240,115 275,112 C 295,110 308,96 325,94" fill="none" stroke="#000" stroke-width="1.4"/>';
        svg3 += renderTextS18A(88, 106, labels[0], { size: 14, italic: true });
        svg3 += renderTextS18A(232, 64, labels[1], { size: 14, italic: true });
        svg3 += renderTextS18A(228, 152, labels[2], { size: 14, italic: true });
      } else if (layout === '4way') {
        if (labels.length < 4) throw new Error('4way requires 4 labels');
        svg3 += '<path d="M 135,18 C 122,55 120,145 132,192" fill="none" stroke="#000" stroke-width="1.4"/>';
        svg3 += '<path d="M 125,105 C 180,95 265,112 325,102" fill="none" stroke="#000" stroke-width="1.4"/>';
        svg3 += '<path d="M 225,103 C 218,135 232,165 222,192" fill="none" stroke="#000" stroke-width="1.4"/>';
        svg3 += renderTextS18A(76, 105, labels[0], { size: 14, italic: true });
        svg3 += renderTextS18A(225, 58, labels[1], { size: 14, italic: true });
        svg3 += renderTextS18A(174, 150, labels[2], { size: 14, italic: true });
        svg3 += renderTextS18A(274, 150, labels[3], { size: 14, italic: true });
      } else {
        throw new Error('Unknown map layout: ' + layout);
      }
      svg3 += '</svg>';
      return svg3;
    }

    throw new Error('Unknown kind: ' + kind);
  }
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


// ===== NEW_TOOLS ===== h_coord4.js
;(function(){const box={exports:{}};(function(module,exports){
/**
 * NEW_TOOLS: 중학교 수학 문제용 흑백 SVG 생성기 모음 (K04 추가)
 *
 * 1. drawTableK04(input)
 *    - 2행 이상의 표(첫 열 음영 선택 가능)를 그린다.
 *    - input: {
 *        rows: string[][],        // 각 행의 셀 문자열 배열 (모든 행의 열 개수 동일)
 *        headerCol?: boolean,     // 첫 열 옅은 회색 음영 여부 (기본 true)
 *        width?: number           // SVG 너비 (기본 380)
 *      }
 *    - 예시: { "rows": [["x", "-3", "-2", "B", "8", "..."], ["y", "A", "12", "-6", "C", "..."]] }
 *
 * 2. drawNumberLineK04(input)
 *    - 양쪽 화살표가 있는 수직선과 눈금, 점, 점 이름을 그린다.
 *    - input: {
 *        range: [number, number], // [최솟값, 최댓값]
 *        step?: number,           // 눈금 간격 (기본 1)
 *        points?: [{ value: number, label?: string }],
 *        width?: number           // SVG 너비 (기본 380)
 *      }
 *    - 예시: { "range": [-3, 3], "step": 1, "points": [{"value": -2, "label": "A"}, {"value": 1, "label": "B"}] }
 *
 * 3. drawHoneycombK04(input)
 *    - 단계별 정육각형 벌집 모양 도형을 그린다.
 *    - input: {
 *        stages: number[],        // 그릴 단계 번호 배열 (예: [1, 2, 3])
 *        labels?: string[],       // 각 단계 아래 이름표
 *        ellipsis?: boolean,      // 오른쪽 말줄임표(...) 표시 여부 (기본 true)
 *        width?: number           // SVG 너비 (기본 380)
 *      }
 *    - 예시: { "stages": [1, 2, 3], "labels": ["[1단계]", "[2단계]", "[3단계]"], "ellipsis": true }
 */

function escXmlK04(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatMathTextK04(s) {
  const str = String(s).trim();
  if (str === "..." || str === "⋯") return "⋯";
  if (/^-[0-9]+(\.[0-9]+)?$/.test(str)) return "\u2212" + str.slice(1);
  return str;
}

const NEW_TOOLS = {
  drawTableK04: function (input) {
    if (!input || !Array.isArray(input.rows) || input.rows.length === 0) {
      throw new Error("drawTableK04: rows 배열이 필요합니다.");
    }
    const rowCount = input.rows.length;
    const colCount = input.rows[0].length;
    if (colCount < 2) {
      throw new Error("drawTableK04: 열은 2개 이상이어야 합니다.");
    }
    for (let r = 0; r < rowCount; r++) {
      if (!Array.isArray(input.rows[r]) || input.rows[r].length !== colCount) {
        throw new Error("drawTableK04: 모든 행의 열 개수가 같아야 합니다.");
      }
    }

    const headerCol = input.headerCol !== false;
    const padX = 12;
    const padY = 12;
    const targetW = Math.max(340, Math.min(420, Number(input.width) || 380));
    const tableW = targetW - padX * 2;
    const rowH = 38;
    const tableH = rowH * rowCount;
    const totalH = tableH + padY * 2;
    const colW = tableW / colCount;

    const parts = [];
    parts.push(`<rect x="0" y="0" width="${targetW}" height="${totalH}" fill="#ffffff"/>`);

    if (headerCol) {
      parts.push(`<rect x="${padX}" y="${padY}" width="${colW.toFixed(2)}" height="${tableH}" fill="#d9d9d9"/>`);
    }

    for (let r = 1; r < rowCount; r++) {
      const y = padY + r * rowH;
      parts.push(`<line x1="${padX}" y1="${y}" x2="${padX + tableW}" y2="${y}" stroke="#000000" stroke-width="1"/>`);
    }
    for (let c = 1; c < colCount; c++) {
      const x = padX + c * colW;
      parts.push(`<line x1="${x.toFixed(2)}" y1="${padY}" x2="${x.toFixed(2)}" y2="${padY + tableH}" stroke="#000000" stroke-width="1"/>`);
    }

    parts.push(`<line x1="${padX}" y1="${padY}" x2="${padX + tableW}" y2="${padY}" stroke="#000000" stroke-width="2"/>`);
    parts.push(`<line x1="${padX}" y1="${padY + tableH}" x2="${padX + tableW}" y2="${padY + tableH}" stroke="#000000" stroke-width="2"/>`);

    for (let r = 0; r < rowCount; r++) {
      for (let c = 0; c < colCount; c++) {
        const raw = String(input.rows[r][c]).trim();
        const txt = formatMathTextK04(raw);
        const cx = padX + (c + 0.5) * colW;
        const cy = padY + (r + 0.5) * rowH + 5;
        const isVar = /^[A-Za-z]$/.test(raw);
        const styleAttr = isVar ? ` font-style="italic"` : "";
        parts.push(
          `<text x="${cx.toFixed(2)}" y="${cy.toFixed(2)}" text-anchor="middle" font-family="serif" font-size="14"${styleAttr} fill="#000000">${escXmlK04(txt)}</text>`
        );
      }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${targetW}" height="${totalH}" viewBox="0 0 ${targetW} ${totalH}">${parts.join("")}</svg>`;
  },

  drawNumberLineK04: function (input) {
    if (!input || !Array.isArray(input.range) || input.range.length !== 2) {
      throw new Error("drawNumberLineK04: range [min, max]가 필요합니다.");
    }
    const minV = Number(input.range[0]);
    const maxV = Number(input.range[1]);
    const step = input.step === undefined ? 1 : Number(input.step);
    if (!Number.isFinite(minV) || !Number.isFinite(maxV) || minV >= maxV || !Number.isFinite(step) || step <= 0) {
      throw new Error("drawNumberLineK04: 올바른 range와 step이 필요합니다.");
    }

    const points = Array.isArray(input.points) ? input.points : [];
    for (const pt of points) {
      const v = Number(pt.value);
      if (!Number.isFinite(v) || v < minV || v > maxV) {
        throw new Error("drawNumberLineK04: 점의 값이 range 범위 밖입니다.");
      }
    }

    const targetW = Math.max(340, Math.min(420, Number(input.width) || 380));
    const totalH = 96;
    const axisY = 50;
    const leftArrowX = 16;
    const rightArrowX = targetW - 16;
    const spanLeft = 44;
    const spanRight = targetW - 44;
    const mapX = (v) => spanLeft + ((v - minV) / (maxV - minV)) * (spanRight - spanLeft);

    const parts = [];
    parts.push(`<rect x="0" y="0" width="${targetW}" height="${totalH}" fill="#ffffff"/>`);
    parts.push(`<line x1="${leftArrowX}" y1="${axisY}" x2="${rightArrowX}" y2="${axisY}" stroke="#000000" stroke-width="1.5"/>`);
    parts.push(`<polygon points="${leftArrowX},${axisY} ${leftArrowX + 8},${axisY - 4} ${leftArrowX + 8},${axisY + 4}" fill="#000000"/>`);
    parts.push(`<polygon points="${rightArrowX},${axisY} ${rightArrowX - 8},${axisY - 4} ${rightArrowX - 8},${axisY + 4}" fill="#000000"/>`);

    const count = Math.round((maxV - minV) / step);
    for (let i = 0; i <= count; i++) {
      const v = Math.round((minV + i * step) * 1e9) / 1e9;
      if (v > maxV + 1e-9) break;
      const x = mapX(v);
      parts.push(`<line x1="${x.toFixed(2)}" y1="${axisY - 5}" x2="${x.toFixed(2)}" y2="${axisY + 5}" stroke="#000000" stroke-width="1.2"/>`);
      const labelTxt = formatMathTextK04(v);
      parts.push(
        `<text x="${x.toFixed(2)}" y="${axisY + 23}" text-anchor="middle" font-family="serif" font-size="14" fill="#000000">${escXmlK04(labelTxt)}</text>`
      );
    }

    for (const pt of points) {
      const x = mapX(Number(pt.value));
      parts.push(`<circle cx="${x.toFixed(2)}" cy="${axisY}" r="4" fill="#000000"/>`);
      if (pt.label) {
        const isVar = /^[A-Za-z]$/.test(String(pt.label).trim());
        const styleAttr = isVar ? ` font-style="italic"` : "";
        parts.push(
          `<text x="${x.toFixed(2)}" y="${axisY - 14}" text-anchor="middle" font-family="serif" font-size="14"${styleAttr} fill="#000000">${escXmlK04(pt.label)}</text>`
        );
      }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${targetW}" height="${totalH}" viewBox="0 0 ${targetW} ${totalH}">${parts.join("")}</svg>`;
  },

  drawHoneycombK04: function (input) {
    if (!input || !Array.isArray(input.stages) || input.stages.length === 0) {
      throw new Error("drawHoneycombK04: stages 배열이 필요합니다.");
    }
    for (const s of input.stages) {
      if (!Number.isInteger(s) || s < 1 || s > 4) {
        throw new Error("drawHoneycombK04: 단계는 1~4 사이의 정수여야 합니다.");
      }
    }

    const stages = input.stages;
    const labels = Array.isArray(input.labels) ? input.labels : stages.map((s) => `[${s}단계]`);
    const ellipsis = input.ellipsis !== false;
    const targetW = Math.max(340, Math.min(420, Number(input.width) || 390));

    const maxStage = Math.max(...stages);
    const R = maxStage >= 3 ? 16 : 22;
    const innerR = R * 0.82;
    const sqrt3 = Math.sqrt(3);

    function hexPath(cx, cy, rad) {
      const pts = [];
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI / 180) * (60 * i - 30);
        pts.push(`${(cx + rad * Math.cos(ang)).toFixed(2)},${(cy + rad * Math.sin(ang)).toFixed(2)}`);
      }
      return `M ${pts.join(" L ")} Z`;
    }

    const stageData = [];
    for (let idx = 0; idx < stages.length; idx++) {
      const s = stages[idx];
      const cells = [];
      const limit = s - 1;
      for (let q = -limit; q <= limit; q++) {
        for (let r = -limit; r <= limit; r++) {
          if (Math.abs(q + r) <= limit) {
            const x = R * sqrt3 * (q + r / 2);
            const y = R * 1.5 * r;
            cells.push({ x, y });
          }
        }
      }
      const halfW = (2 * s - 1) * (R * sqrt3 * 0.5);
      const halfH = (3 * s - 1) * R * 0.5;
      stageData.push({ s, cells, halfW, halfH, label: labels[idx] || "" });
    }

    const gap = 26;
    const padX = 18;
    const padTop = 16;
    const maxHalfH = Math.max(...stageData.map((d) => d.halfH));
    const centerY = padTop + maxHalfH;
    const labelY = centerY + maxHalfH + 28;

    let curX = padX;
    for (const d of stageData) {
      d.cx = curX + d.halfW;
      curX += d.halfW * 2 + gap;
    }
    const rawEndX = curX - gap + (ellipsis ? 34 : 0) + padX;
    const scale = rawEndX > targetW ? (targetW - 10) / rawEndX : 1;

    const parts = [];
    const totalW = Math.max(targetW, Math.round(rawEndX * scale));
    const totalH = Math.round((labelY + 14) * scale);
    parts.push(`<rect x="0" y="0" width="${totalW}" height="${totalH}" fill="#ffffff"/>`);
    parts.push(`<g transform="scale(${scale.toFixed(4)})">`);

    for (const d of stageData) {
      for (const cell of d.cells) {
        const hx = d.cx + cell.x;
        const hy = centerY + cell.y;
        parts.push(`<path d="${hexPath(hx, hy, R)}" fill="#ffffff" stroke="#000000" stroke-width="1.3"/>`);
        parts.push(`<path d="${hexPath(hx, hy, innerR)}" fill="#e5e5e5" stroke="#000000" stroke-width="0.9"/>`);
      }
      if (d.label) {
        parts.push(
          `<text x="${d.cx.toFixed(2)}" y="${labelY.toFixed(2)}" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#000000">${escXmlK04(d.label)}</text>`
        );
      }
    }

    if (ellipsis) {
      const ex = curX - gap + 18;
      parts.push(`<text x="${ex.toFixed(2)}" y="${(centerY + 5).toFixed(2)}" text-anchor="middle" font-family="serif" font-size="16" fill="#000000">⋯</text>`);
    }

    parts.push(`</g>`);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="${totalH}" viewBox="0 0 ${totalW} ${totalH}">${parts.join("")}</svg>`;
  }
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


// ===== NEW_TOOLS ===== h_poly11fix.js
;(function(){const box={exports:{}};(function(module,exports){
/*
 * 중학교 평면도형(평행선·각도), 전개도(삼각기둥), 원의 성질 SVG 생성기 (P22)
 *
 * [도구 1] drawNetSceneP22(input)
 * - 다각형 전개도(삼각기둥, 정육면체 등)를 그린다.
 * - input 필드:
 *   - vertices: { [name: string]: [number, number] } (2D 수학 좌표, y 위쪽 양수)
 *   - faces?: [{ pts: string[], fill?: string }]
 *   - solidEdges: [string, string][]
 *   - dashedEdges?: [string, string][]
 *   - rightAngles?: [{ v: string, a: string, b: string, size?: number }]
 *   - hideLabels?: string[]
 *   - labelOffsets?: { [name: string]: { dx?: number, dy?: number } }
 *
 * 입력 예시 (drawNetSceneP22):
 * {
 *   "vertices": { "A":[0,5],"B":[0,0],"C":[3,0],"D":[8,0],"E":[4.8,-2.4],"F":[12,0],"G":[12,5],"H":[4.8,7.4],"I":[8,5],"J":[3,5] },
 *   "solidEdges": [["A","B"],["B","C"],["C","E"],["E","D"],["D","F"],["F","G"],["G","I"],["I","H"],["H","J"],["J","A"]],
 *   "dashedEdges": [["J","C"],["I","D"],["C","D"],["J","I"]],
 *   "rightAngles": [{ "v":"E","a":"C","b":"D" }, { "v":"H","a":"J","b":"I" }]
 * }
 *
 * [도구 2] drawParallelSceneP22(input)
 * - 평행선, 교차 직선, 반직선, 각 호 및 글자를 선·다른 글자 겹침 없이 그린다.
 * - input 필드:
 *   - points?: { [name]: [number, number] | { type: 'intersect', l1, l2 } | { type: 'polar', from, dist, angle } }
 *   - lines?: [{ id, p1: [number,number]|string, angle: number, extend: [back, fwd], label?: string, labelSide?: string }]
 *   - segments?: [{ from: [number,number]|string, to: [number,number]|string, dashed?: boolean }]
 *   - angles?: [{ vertex: [number,number]|string, ray1: number, ray2: number, label: string, radius?: number, dx?: number, dy?: number }]
 *   - pointLabels?: (string | { point: string, text?: string, dx?: number, dy?: number })[]
 *
 * 입력 예시 (drawParallelSceneP22):
 * {
 *   "lines": [
 *     { "id": "l", "p1": [0, 90], "angle": 0, "extend": [20, 160], "label": "l" },
 *     { "id": "m", "p1": [0, 0], "angle": 0, "extend": [20, 160], "label": "m" }
 *   ],
 *   "points": { "A": [20, 90], "B": [82.86, 47.6], "C": [40, 0] },
 *   "segments": [{ "from": "A", "to": "B" }, { "from": "B", "to": "C" }],
 *   "angles": [{ "vertex": "A", "ray1": -34, "ray2": 0, "label": "34°", "radius": 24 }]
 * }
 *
 * [도구 3] drawCircleSceneP22(input)
 * - 원, 중심(중복 없는 단일 라벨), 원 위/내부 점, 선분, 바깥쪽 점선 치수 호를 그린다.
 * - input 필드:
 *   - r: number (> 0)
 *   - centerLabel?: string (기본 "O")
 *   - points?: [{ name: string, x?: number, y?: number, deg?: number, dot?: boolean, hideLabel?: boolean }]
 *   - segments?: [[string, string], ...]
 *   - dims?: [{ p1: string, p2: string, label: string, side?: 1|-1, bulge?: number }]
 *
 * 입력 예시 (drawCircleSceneP22):
 * {
 *   "r": 10,
 *   "centerLabel": "O",
 *   "points": [
 *     { "name": "P", "x": -3.5, "y": 4, "dot": true },
 *     { "name": "Q", "deg": 215, "dot": false, "hideLabel": true }
 *   ],
 *   "segments": [["O", "P"], ["O", "Q"]],
 *   "dims": [{ "p1": "O", "p2": "Q", "label": "10", "side": 1 }]
 * }
 */

function escP22(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function ccwP22(ax, ay, bx, by, cx, cy) {
  return (cy - ay) * (bx - ax) - (by - ay) * (cx - ax);
}

function segIntersectP22(x1, y1, x2, y2, x3, y3, x4, y4) {
  const d1 = ccwP22(x3, y3, x4, y4, x1, y1);
  const d2 = ccwP22(x3, y3, x4, y4, x2, y2);
  const d3 = ccwP22(x1, y1, x2, y2, x3, y3);
  const d4 = ccwP22(x1, y1, x2, y2, x4, y4);
  if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) return true;
  const onSeg = (px, py, qx, qy, rx, ry) =>
    Math.min(px, rx) - 1e-6 <= qx && qx <= Math.max(px, rx) + 1e-6 &&
    Math.min(py, ry) - 1e-6 <= qy && qy <= Math.max(py, ry) + 1e-6;
  if (Math.abs(d1) < 1e-6 && onSeg(x3, y3, x1, y1, x4, y4)) return true;
  if (Math.abs(d2) < 1e-6 && onSeg(x3, y3, x2, y2, x4, y4)) return true;
  if (Math.abs(d3) < 1e-6 && onSeg(x1, y1, x3, y3, x2, y2)) return true;
  if (Math.abs(d4) < 1e-6 && onSeg(x1, y1, x4, y4, x2, y2)) return true;
  return false;
}

function boxHitsSegP22(box, s) {
  const [x1, y1, x2, y2] = s;
  if (x1 >= box.x1 && x1 <= box.x2 && y1 >= box.y1 && y1 <= box.y2) return true;
  if (x2 >= box.x1 && x2 <= box.x2 && y2 >= box.y1 && y2 <= box.y2) return true;
  if (segIntersectP22(x1, y1, x2, y2, box.x1, box.y1, box.x2, box.y1)) return true;
  if (segIntersectP22(x1, y1, x2, y2, box.x2, box.y1, box.x2, box.y2)) return true;
  if (segIntersectP22(x1, y1, x2, y2, box.x2, box.y2, box.x1, box.y2)) return true;
  if (segIntersectP22(x1, y1, x2, y2, box.x1, box.y2, box.x1, box.y1)) return true;
  return false;
}

function boxHitsAnySegP22(box, segs, pad) {
  const b = { x1: box.x1 - pad, y1: box.y1 - pad, x2: box.x2 + pad, y2: box.y2 + pad };
  for (let i = 0; i < segs.length; i++) {
    if (boxHitsSegP22(b, segs[i])) return true;
  }
  return false;
}

function boxOverlapsAnyP22(box, boxes) {
  for (let i = 0; i < boxes.length; i++) {
    const o = boxes[i];
    if (!(box.x2 <= o.x1 || o.x2 <= box.x1 || box.y2 <= o.y1 || o.y2 <= box.y1)) return true;
  }
  return false;
}

function estimateTextBoxP22(cx, cy, text) {
  const s = String(text);
  let w = 0;
  for (let i = 0; i < s.length; i++) {
    w += s.charCodeAt(i) > 127 ? 12 : 7.8;
  }
  w = Math.max(12, w + 4);
  const h = 14;
  return { x1: cx - w / 2, y1: cy - h / 2, x2: cx + w / 2, y2: cy + h / 2 };
}

function isItalicVarP22(text) {
  const s = String(text).trim();
  return /^[a-zA-Z]$/.test(s);
}

const NEW_TOOLS = {
  drawNetSceneP22: function (input) {
    if (!input || !input.vertices || !input.solidEdges) throw new Error('Invalid input for drawNetSceneP22');
    const verts = input.vertices;
    const names = Object.keys(verts);
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const k of names) {
      const [x, y] = verts[k];
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    }
    const span = Math.max(maxX - minX, maxY - minY, 1);
    const scale = 290 / span;
    const pad = 45;
    const toSvg = ([x, y]) => [pad + (x - minX) * scale, pad + (maxY - y) * scale];

    const pts = {};
    for (const k of names) pts[k] = toSvg(verts[k]);

    const segs = [];
    const parts = [];
    const faces = input.faces || [];
    for (const f of faces) {
      const poly = f.pts.map((p) => pts[p].map((v) => v.toFixed(2)).join(',')).join(' ');
      parts.push(`<polygon points="${poly}" fill="${escP22(f.fill || '#f2f2f2')}" stroke="none"/>`);
    }

    for (const [a, b] of input.solidEdges) {
      const p1 = pts[a], p2 = pts[b];
      if (!p1 || !p2) throw new Error('Missing vertex in solidEdges');
      parts.push(`<line x1="${p1[0].toFixed(2)}" y1="${p1[1].toFixed(2)}" x2="${p2[0].toFixed(2)}" y2="${p2[1].toFixed(2)}" stroke="#000000" stroke-width="1.6" stroke-linecap="round"/>`);
      segs.push([p1[0], p1[1], p2[0], p2[1]]);
    }
    for (const [a, b] of (input.dashedEdges || [])) {
      const p1 = pts[a], p2 = pts[b];
      if (!p1 || !p2) throw new Error('Missing vertex in dashedEdges');
      parts.push(`<line x1="${p1[0].toFixed(2)}" y1="${p1[1].toFixed(2)}" x2="${p2[0].toFixed(2)}" y2="${p2[1].toFixed(2)}" stroke="#000000" stroke-width="1.4" stroke-dasharray="5,4"/>`);
      segs.push([p1[0], p1[1], p2[0], p2[1]]);
    }

    for (const ra of (input.rightAngles || [])) {
      const v = pts[ra.v], a = pts[ra.a], b = pts[ra.b];
      if (!v || !a || !b) throw new Error('Missing vertex in rightAngles');
      const sz = ra.size || 10;
      const da = Math.hypot(a[0] - v[0], a[1] - v[1]);
      const db = Math.hypot(b[0] - v[0], b[1] - v[1]);
      const ua = [(a[0] - v[0]) / da, (a[1] - v[1]) / da];
      const ub = [(b[0] - v[0]) / db, (b[1] - v[1]) / db];
      const p1 = [v[0] + ua[0] * sz, v[1] + ua[1] * sz];
      const p2 = [v[0] + (ua[0] + ub[0]) * sz, v[1] + (ua[1] + ub[1]) * sz];
      const p3 = [v[0] + ub[0] * sz, v[1] + ub[1] * sz];
      parts.push(`<polyline points="${p1[0].toFixed(2)},${p1[1].toFixed(2)} ${p2[0].toFixed(2)},${p2[1].toFixed(2)} ${p3[0].toFixed(2)},${p3[1].toFixed(2)}" fill="none" stroke="#000000" stroke-width="1.2"/>`);
    }

    const hide = new Set(input.hideLabels || []);
    const placed = [];
    let bMinX = 0, bMinY = 0;
    let bMaxX = (maxX - minX) * scale + 2 * pad;
    let bMaxY = (maxY - minY) * scale + 2 * pad;

    for (const k of names) {
      if (hide.has(k)) continue;
      const p = pts[k];
      const off = (input.labelOffsets && input.labelOffsets[k]) || null;
      let cx = p[0], cy = p[1] - 14;
      let box = estimateTextBoxP22(cx, cy, k);
      if (off) {
        cx = p[0] + (off.dx || 0);
        cy = p[1] + (off.dy || 0);
        box = estimateTextBoxP22(cx, cy, k);
      } else {
        const dirs = [0, -90, 90, 180, -45, -135, 45, 135];
        const dists = [15, 20];
        let found = false;
        for (const d of dists) {
          for (const deg of dirs) {
            const rad = (deg * Math.PI) / 180;
            const tx = p[0] + Math.cos(rad) * d;
            const ty = p[1] + Math.sin(rad) * d;
            const tb = estimateTextBoxP22(tx, ty, k);
            if (!boxHitsAnySegP22(tb, segs, 2.5) && !boxOverlapsAnyP22(tb, placed)) {
              cx = tx; cy = ty; box = tb; found = true; break;
            }
          }
          if (found) break;
        }
      }
      placed.push(box);
      bMinX = Math.min(bMinX, box.x1 - 4); bMinY = Math.min(bMinY, box.y1 - 4);
      bMaxX = Math.max(bMaxX, box.x2 + 4); bMaxY = Math.max(bMaxY, box.y2 + 4);
      parts.push(`<text x="${cx.toFixed(2)}" y="${(cy + 5).toFixed(2)}" text-anchor="middle" font-family="serif" font-size="14" fill="#000000">${escP22(k)}</text>`);
    }

    const vw = Math.round(bMaxX - bMinX);
    const vh = Math.round(bMaxY - bMinY);
    const bg = `<rect x="${bMinX.toFixed(2)}" y="${bMinY.toFixed(2)}" width="${vw}" height="${vh}" fill="#ffffff"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${vw}" height="${vh}" viewBox="${bMinX.toFixed(2)} ${bMinY.toFixed(2)} ${vw} ${vh}">${bg}${parts.join('')}</svg>`;
  },

  drawParallelSceneP22: function (input) {
    if (!input) throw new Error('Invalid input for drawParallelSceneP22');
    const resolvedPts = {};
    const lineDefs = {};

    const resolvePt = (ref) => {
      if (Array.isArray(ref)) return ref;
      if (typeof ref === 'string' && resolvedPts[ref]) return resolvedPts[ref];
      throw new Error('Unknown point: ' + ref);
    };

    for (const ln of (input.lines || [])) {
      const p1 = resolvePt(ln.p1);
      const rad = (ln.angle * Math.PI) / 180;
      const dx = Math.cos(rad), dy = Math.sin(rad);
      const [back, fwd] = ln.extend || [60, 60];
      lineDefs[ln.id] = { p: p1, dx, dy, back, fwd, label: ln.label, labelSide: ln.labelSide };
    }

    const rawPts = input.points || {};
    for (let pass = 0; pass < 4; pass++) {
      for (const k of Object.keys(rawPts)) {
        if (resolvedPts[k]) continue;
        const spec = rawPts[k];
        if (Array.isArray(spec)) {
          resolvedPts[k] = spec;
        } else if (spec.type === 'intersect') {
          const L1 = lineDefs[spec.l1], L2 = lineDefs[spec.l2];
          if (!L1 || !L2) throw new Error('Invalid line in intersect');
          const det = L1.dx * (-L2.dy) - L1.dy * (-L2.dx);
          if (Math.abs(det) < 1e-8) throw new Error('Parallel lines in intersect');
          const rx = L2.p[0] - L1.p[0], ry = L2.p[1] - L1.p[1];
          const t = (rx * (-L2.dy) - ry * (-L2.dx)) / det;
          resolvedPts[k] = [L1.p[0] + t * L1.dx, L1.p[1] + t * L1.dy];
        } else if (spec.type === 'polar') {
          if (typeof spec.from === 'string' && !resolvedPts[spec.from]) continue;
          const f = resolvePt(spec.from);
          const rad = (spec.angle * Math.PI) / 180;
          resolvedPts[k] = [f[0] + spec.dist * Math.cos(rad), f[1] + spec.dist * Math.sin(rad)];
        }
      }
    }

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    const expandBox = (x, y) => {
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    };

    const mathLines = [];
    for (const id of Object.keys(lineDefs)) {
      const L = lineDefs[id];
      if (L.back === 0 && L.fwd === 0) continue;
      const p1 = [L.p[0] - L.back * L.dx, L.p[1] - L.back * L.dy];
      const p2 = [L.p[0] + L.fwd * L.dx, L.p[1] + L.fwd * L.dy];
      expandBox(p1[0], p1[1]); expandBox(p2[0], p2[1]);
      mathLines.push({ p1, p2, label: L.label, labelSide: L.labelSide, dx: L.dx, dy: L.dy, back: L.back, fwd: L.fwd });
    }
    const mathSegs = [];
    for (const sg of (input.segments || [])) {
      const p1 = resolvePt(sg.from), p2 = resolvePt(sg.to);
      expandBox(p1[0], p1[1]); expandBox(p2[0], p2[1]);
      mathSegs.push({ p1, p2, dashed: !!sg.dashed });
    }
    for (const pg of (input.polygons || [])) {
      for (const pt of pg.points) {
        const p = resolvePt(pt);
        expandBox(p[0], p[1]);
      }
    }
    for (const k of Object.keys(resolvedPts)) expandBox(resolvedPts[k][0], resolvedPts[k][1]);

    const span = Math.max(maxX - minX, maxY - minY, 1);
    const scale = 300 / span;
    const pad = 42;
    const toSvg = ([x, y]) => [pad + (x - minX) * scale, pad + (maxY - y) * scale];

    const parts = [];
    const svgSegs = [];

    for (const pg of (input.polygons || [])) {
      const ptsStr = pg.points.map((p) => toSvg(resolvePt(p)).map((v) => v.toFixed(2)).join(',')).join(' ');
      parts.push(`<polygon points="${ptsStr}" fill="${escP22(pg.fill || '#e6e6e6')}" stroke="none"/>`);
    }

    for (const ln of mathLines) {
      const s1 = toSvg(ln.p1), s2 = toSvg(ln.p2);
      parts.push(`<line x1="${s1[0].toFixed(2)}" y1="${s1[1].toFixed(2)}" x2="${s2[0].toFixed(2)}" y2="${s2[1].toFixed(2)}" stroke="#000000" stroke-width="1.7" stroke-linecap="round"/>`);
      svgSegs.push([s1[0], s1[1], s2[0], s2[1]]);
    }

    for (const sg of mathSegs) {
      const s1 = toSvg(sg.p1), s2 = toSvg(sg.p2);
      const dash = sg.dashed ? ' stroke-dasharray="5,4"' : '';
      parts.push(`<line x1="${s1[0].toFixed(2)}" y1="${s1[1].toFixed(2)}" x2="${s2[0].toFixed(2)}" y2="${s2[1].toFixed(2)}" stroke="#000000" stroke-width="1.7" stroke-linecap="round"${dash}/>`);
      svgSegs.push([s1[0], s1[1], s2[0], s2[1]]);
    }

    const placedBoxes = [];
    let bMinX = 0, bMinY = 0;
    let bMaxX = (maxX - minX) * scale + 2 * pad;
    let bMaxY = (maxY - minY) * scale + 2 * pad;
    const trackBox = (box) => {
      placedBoxes.push(box);
      bMinX = Math.min(bMinX, box.x1 - 4); bMinY = Math.min(bMinY, box.y1 - 4);
      bMaxX = Math.max(bMaxX, box.x2 + 4); bMaxY = Math.max(bMaxY, box.y2 + 4);
    };

    for (const ln of mathLines) {
      if (!ln.label) continue;
      const s1 = toSvg(ln.p1), s2 = toSvg(ln.p2);
      const ux = s2[0] - s1[0], uy = s2[1] - s1[1];
      const len = Math.hypot(ux, uy) || 1;
      const nx = ux / len, ny = uy / len;
      let anchorPt = s2, dirX = nx, dirY = ny;
      if (ln.labelSide === 'left' && ln.back > 0) {
        anchorPt = s1; dirX = -nx; dirY = -ny;
      }
      const lx = anchorPt[0] + dirX * 14;
      const ly = anchorPt[1] + dirY * 14;
      const box = estimateTextBoxP22(lx, ly, ln.label);
      trackBox(box);
      const it = isItalicVarP22(ln.label) ? ' font-style="italic"' : '';
      parts.push(`<text x="${lx.toFixed(2)}" y="${(ly + 5).toFixed(2)}" text-anchor="middle" font-family="serif"${it} font-size="14" fill="#000000">${escP22(ln.label)}</text>`);
    }

    for (const ang of (input.angles || [])) {
      const v = toSvg(resolvePt(ang.vertex));
      const r = ang.radius || 22;
      let a1 = ang.ray1, a2 = ang.ray2;
      let sweep = ((a2 - a1) % 360 + 360) % 360;
      if (sweep === 0) sweep = 360;
      const rad1 = (a1 * Math.PI) / 180;
      const rad2 = ((a1 + sweep) * Math.PI) / 180;
      const p1 = [v[0] + r * Math.cos(rad1), v[1] - r * Math.sin(rad1)];
      const p2 = [v[0] + r * Math.cos(rad2), v[1] - r * Math.sin(rad2)];
      const largeArc = sweep > 180 ? 1 : 0;
      parts.push(`<path d="M ${p1[0].toFixed(2)} ${p1[1].toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}" fill="none" stroke="#000000" stroke-width="1.2"/>`);

      if (ang.label) {
        const midDeg = a1 + sweep / 2;
        const midRad = (midDeg * Math.PI) / 180;
        let cx = v[0] + (r + 14) * Math.cos(midRad);
        let cy = v[1] - (r + 14) * Math.sin(midRad);
        let box = estimateTextBoxP22(cx, cy, ang.label);

        if (ang.dx !== undefined || ang.dy !== undefined) {
          cx += ang.dx || 0;
          cy += ang.dy || 0;
          box = estimateTextBoxP22(cx, cy, ang.label);
        } else {
          const distSteps = [r + 14, r + 20, r + 26, r + 32, r + 38, r + 46, r + 54];
          const angOffsets = [0, 6, -6, 12, -12, 18, -18];
          let found = false;
          for (const d of distSteps) {
            for (const ao of angOffsets) {
              const tr = ((midDeg + ao) * Math.PI) / 180;
              const tx = v[0] + d * Math.cos(tr);
              const ty = v[1] - d * Math.sin(tr);
              const tb = estimateTextBoxP22(tx, ty, ang.label);
              if (!boxHitsAnySegP22(tb, svgSegs, 3) && !boxOverlapsAnyP22(tb, placedBoxes)) {
                cx = tx; cy = ty; box = tb; found = true; break;
              }
            }
            if (found) break;
          }
        }
        trackBox(box);
        const it = isItalicVarP22(ang.label) ? ' font-style="italic"' : '';
        parts.push(`<text x="${cx.toFixed(2)}" y="${(cy + 5).toFixed(2)}" text-anchor="middle" font-family="serif"${it} font-size="14" fill="#000000">${escP22(ang.label)}</text>`);
      }
    }

    for (const pl of (input.pointLabels || [])) {
      const name = typeof pl === 'string' ? pl : pl.point;
      const text = typeof pl === 'string' ? pl : (pl.text || pl.point);
      const p = toSvg(resolvePt(name));
      const dx = typeof pl === 'object' && pl.dx ? pl.dx : 0;
      const dy = typeof pl === 'object' && pl.dy ? pl.dy : -12;
      let cx = p[0] + dx, cy = p[1] + dy;
      let box = estimateTextBoxP22(cx, cy, text);
      if (typeof pl === 'string' || (pl.dx === undefined && pl.dy === undefined)) {
        const dirs = [-90, 90, 180, 0, -135, -45, 135, 45];
        for (const deg of dirs) {
          const tr = (deg * Math.PI) / 180;
          const tx = p[0] + 15 * Math.cos(tr);
          const ty = p[1] + 15 * Math.sin(tr);
          const tb = estimateTextBoxP22(tx, ty, text);
          if (!boxHitsAnySegP22(tb, svgSegs, 2.5) && !boxOverlapsAnyP22(tb, placedBoxes)) {
            cx = tx; cy = ty; box = tb; break;
          }
        }
      }
      trackBox(box);
      const it = isItalicVarP22(text) ? ' font-style="italic"' : '';
      parts.push(`<text x="${cx.toFixed(2)}" y="${(cy + 5).toFixed(2)}" text-anchor="middle" font-family="serif"${it} font-size="14" fill="#000000">${escP22(text)}</text>`);
    }

    const vw = Math.round(bMaxX - bMinX);
    const vh = Math.round(bMaxY - bMinY);
    const bg = `<rect x="${bMinX.toFixed(2)}" y="${bMinY.toFixed(2)}" width="${vw}" height="${vh}" fill="#ffffff"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${vw}" height="${vh}" viewBox="${bMinX.toFixed(2)} ${bMinY.toFixed(2)} ${vw} ${vh}">${bg}${parts.join('')}</svg>`;
  },

  drawCircleSceneP22: function (input) {
    if (!input || !(input.r > 0)) throw new Error('Invalid input for drawCircleSceneP22');
    const r = input.r;
    const svgSize = 360;
    const cx = svgSize / 2, cy = svgSize / 2;
    const scale = 135 / r;
    const rSvg = r * scale;
    const toSvg = ([x, y]) => [cx + x * scale, cy - y * scale];

    const centerName = input.centerLabel || 'O';
    const pts = { [centerName]: [cx, cy] };
    const ptMeta = {};
    for (const p of (input.points || [])) {
      let xy;
      if (p.deg !== undefined) {
        const rad = (p.deg * Math.PI) / 180;
        xy = toSvg([r * Math.cos(rad), r * Math.sin(rad)]);
      } else if (p.x !== undefined && p.y !== undefined) {
        xy = toSvg([p.x, p.y]);
      } else {
        throw new Error('Point must have deg or x,y');
      }
      pts[p.name] = xy;
      ptMeta[p.name] = p;
    }

    const parts = [];
    const svgSegs = [];
    parts.push(`<rect x="0" y="0" width="${svgSize}" height="${svgSize}" fill="#ffffff"/>`);
    parts.push(`<circle cx="${cx}" cy="${cy}" r="${rSvg.toFixed(2)}" fill="none" stroke="#000000" stroke-width="1.8"/>`);

    for (const [a, b] of (input.segments || [])) {
      const p1 = pts[a], p2 = pts[b];
      if (!p1 || !p2) throw new Error('Unknown point in segments');
      parts.push(`<line x1="${p1[0].toFixed(2)}" y1="${p1[1].toFixed(2)}" x2="${p2[0].toFixed(2)}" y2="${p2[1].toFixed(2)}" stroke="#000000" stroke-width="1.5"/>`);
      svgSegs.push([p1[0], p1[1], p2[0], p2[1]]);
    }

    parts.push(`<circle cx="${cx}" cy="${cy}" r="3.2" fill="#000000"/>`);
    for (const p of (input.points || [])) {
      if (p.dot) {
        const [px, py] = pts[p.name];
        parts.push(`<circle cx="${px.toFixed(2)}" cy="${py.toFixed(2)}" r="3.2" fill="#000000"/>`);
      }
    }

    const placed = [];
    const placeLabel = (pt, text, italic) => {
      const dirs = [0, -45, 45, -90, 90, 180, -135, 135];
      let chosen = [pt[0] + 14, pt[1] - 6];
      let chosenBox = estimateTextBoxP22(chosen[0], chosen[1], text);
      for (const deg of dirs) {
        const rad = (deg * Math.PI) / 180;
        const tx = pt[0] + 15 * Math.cos(rad);
        const ty = pt[1] + 15 * Math.sin(rad);
        const tb = estimateTextBoxP22(tx, ty, text);
        if (!boxHitsAnySegP22(tb, svgSegs, 3) && !boxOverlapsAnyP22(tb, placed)) {
          chosen = [tx, ty]; chosenBox = tb; break;
        }
      }
      placed.push(chosenBox);
      const it = italic ? ' font-style="italic"' : '';
      parts.push(`<text x="${chosen[0].toFixed(2)}" y="${(chosen[1] + 5).toFixed(2)}" text-anchor="middle" font-family="serif"${it} font-size="14" fill="#000000">${escP22(text)}</text>`);
    };

    placeLabel([cx, cy], centerName, true);
    for (const p of (input.points || [])) {
      if (p.name === centerName || p.hideLabel) continue;
      placeLabel(pts[p.name], p.name, true);
    }

    for (const dm of (input.dims || [])) {
      const p1 = pts[dm.p1], p2 = pts[dm.p2];
      if (!p1 || !p2) throw new Error('Unknown point in dims');
      const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
      const dx = p2[0] - p1[0], dy = p2[1] - p1[1];
      const len = Math.hypot(dx, dy) || 1;
      const side = dm.side || 1;
      const bulge = dm.bulge || 24;
      const nx = (-dy / len) * side, ny = (dx / len) * side;
      const ctrl = [mx + nx * bulge, my + ny * bulge];
      parts.push(`<path d="M ${p1[0].toFixed(2)} ${p1[1].toFixed(2)} Q ${ctrl[0].toFixed(2)} ${ctrl[1].toFixed(2)} ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}" fill="none" stroke="#000000" stroke-width="1.1" stroke-dasharray="4,3"/>`);
      const lx = mx + nx * (bulge * 0.5 + 12);
      const ly = my + ny * (bulge * 0.5 + 12);
      parts.push(`<text x="${lx.toFixed(2)}" y="${(ly + 5).toFixed(2)}" text-anchor="middle" font-family="serif" font-size="14" fill="#000000">${escP22(dm.label)}</text>`);
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${svgSize}" height="${svgSize}" viewBox="0 0 ${svgSize} ${svgSize}">${parts.join('')}</svg>`;
  }
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


// ===== NEW_TOOLS ===== h_stat12.js
;(function(){const box={exports:{}};(function(module,exports){
/**
 * 중학교 통계·확률·경우의 수 범용 SVG 생성 도구 S12 (Node / Browser 겸용, 의존성 없음)
 *
 * 1. drawCalendarS12(input)
 *   - 월별 달력 표(제목, 요일 헤더, 날짜 칸)를 흑백 SVG로 그린다.
 *   - 입력 형식:
 *     {
 *       month: string,            // 달력 제목 (예: "11월")
 *       startDay: number,         // 1일의 요일 (0: 일, 1: 월, ..., 6: 토)
 *       days: number,             // 해당 월의 총 일수 (28 ~ 31)
 *       headers?: string[],       // 요일 머리글 7개 (기본 ["일","월","화","수","목","금","토"])
 *       shadedDays?: number[]     // 옅은 회색으로 칠할 날짜 배열 (선택)
 *     }
 *   - 입력 예시:
 *     { "month": "11월", "startDay": 3, "days": 30 }
 *
 * 2. drawFloorPlanS12(input)
 *   - 전시실-복도-휴게실 구조의 평면도와 방 사이의 문(통로)을 그린다.
 *   - 입력 형식:
 *     {
 *       leftLabel: string,        // 안쪽 방 이름 (예: "휴게실")
 *       midLabel: string,         // 가운데 공간 이름 (예: "복도")
 *       rightLabel: string,       // 오른쪽 방 이름 (예: "전시실")
 *       leftDoors: number,        // 안쪽 방과 가운데 공간 사이의 문 개수 (1 ~ 6)
 *       rightDoors: number        // 가운데 공간과 오른쪽 방 사이의 문 개수 (1 ~ 6)
 *     }
 *   - 입력 예시:
 *     { "leftLabel": "휴게실", "midLabel": "복도", "rightLabel": "전시실", "leftDoors": 3, "rightDoors": 4 }
 *
 * 3. drawBulbsS12(input)
 *   - 여러 개의 전구와 각 전구 아래의 이탤릭 문자 이름표를 나란히 그린다.
 *   - 입력 형식:
 *     {
 *       bulbs: Array<string | { label: string, on?: boolean }> // 1 ~ 8개
 *     }
 *   - 입력 예시:
 *     { "bulbs": ["A", "B", "C", "D", "E"] }
 */

function escXmlS12(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function makeSvgS12(minX, minY, width, height, body) {
  const vx = Math.round(minX * 10) / 10;
  const vy = Math.round(minY * 10) / 10;
  const vw = Math.round(width * 10) / 10;
  const vh = Math.round(height * 10) / 10;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx} ${vy} ${vw} ${vh}" width="${vw}" height="${vh}">` +
    `<rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="#ffffff"/>` +
    body +
    `</svg>`
  );
}

function drawCalendarS12(input) {
  if (!input || typeof input !== 'object') {
    throw new Error('drawCalendarS12: input 객체가 필요합니다.');
  }
  const month = input.month;
  const startDay = input.startDay;
  const days = input.days;
  if (typeof month !== 'string' || !month.trim()) {
    throw new Error('drawCalendarS12: month 문자열이 필요합니다.');
  }
  if (!Number.isInteger(startDay) || startDay < 0 || startDay > 6) {
    throw new Error('drawCalendarS12: startDay는 0~6 사이의 정수여야 합니다.');
  }
  if (!Number.isInteger(days) || days < 28 || days > 31) {
    throw new Error('drawCalendarS12: days는 28~31 사이의 정수여야 합니다.');
  }
  const headers = Array.isArray(input.headers) && input.headers.length === 7
    ? input.headers
    : ['일', '월', '화', '수', '목', '금', '토'];
  const shadedSet = new Set(Array.isArray(input.shadedDays) ? input.shadedDays : []);

  const totalCells = startDay + days;
  const numWeeks = Math.ceil(totalCells / 7);
  const cellW = 48;
  const headerH = 30;
  const cellH = 30;
  const tableW = cellW * 7;
  const tableH = headerH + numWeeks * cellH;

  const padX = 22;
  const topTitleH = 44;
  const padBottom = 18;
  const svgW = tableW + padX * 2;
  const svgH = topTitleH + tableH + padBottom;

  const ox = padX;
  const oy = topTitleH;

  let body = '';
  // 바깥 달력 테두리
  body += `<rect x="${ox - 8}" y="${oy - 32}" width="${tableW + 16}" height="${tableH + 40}" rx="4" fill="#ffffff" stroke="#000000" stroke-width="1.5"/>`;
  // 제목
  body += `<text x="${ox + tableW / 2}" y="${oy - 10}" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#000000">${escXmlS12(month)}</text>`;

  // 요일 헤더 음영 및 텍스트
  body += `<rect x="${ox}" y="${oy}" width="${tableW}" height="${headerH}" fill="#e6e6e6"/>`;
  for (let c = 0; c < 7; c++) {
    const cx = ox + c * cellW + cellW / 2;
    const cy = oy + headerH / 2 + 5;
    body += `<text x="${cx}" y="${cy}" text-anchor="middle" font-family="sans-serif" font-size="13.5" font-weight="bold" fill="#000000">${escXmlS12(headers[c])}</text>`;
  }

  // 날짜 칸 음영 및 숫자
  for (let d = 1; d <= days; d++) {
    const idx = startDay + d - 1;
    const r = Math.floor(idx / 7);
    const c = idx % 7;
    const x = ox + c * cellW;
    const y = oy + headerH + r * cellH;
    if (shadedSet.has(d)) {
      body += `<rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" fill="#e6e6e6"/>`;
    }
    body += `<text x="${x + cellW / 2}" y="${y + cellH / 2 + 5}" text-anchor="middle" font-family="serif" font-size="14" fill="#000000">${d}</text>`;
  }

  // 격자 선
  body += `<rect x="${ox}" y="${oy}" width="${tableW}" height="${tableH}" fill="none" stroke="#000000" stroke-width="1.4"/>`;
  body += `<line x1="${ox}" y1="${oy + headerH}" x2="${ox + tableW}" y2="${oy + headerH}" stroke="#000000" stroke-width="1.2"/>`;
  for (let r = 1; r < numWeeks; r++) {
    const ly = oy + headerH + r * cellH;
    body += `<line x1="${ox}" y1="${ly}" x2="${ox + tableW}" y2="${ly}" stroke="#000000" stroke-width="1"/>`;
  }
  for (let c = 1; c < 7; c++) {
    const lx = ox + c * cellW;
    body += `<line x1="${lx}" y1="${oy}" x2="${lx}" y2="${oy + tableH}" stroke="#000000" stroke-width="1"/>`;
  }

  return makeSvgS12(0, 0, svgW, svgH, body);
}

function drawWallWithDoorsS12(x1, y1, x2, y2, doorCount) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len <= 0) return '';
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const gap = Math.min(18, len / (doorCount * 2 + 1));
  const jamb = 6;

  let out = '';
  let prev = 0;
  for (let i = 1; i <= doorCount; i++) {
    const center = (len * i) / (doorCount + 1);
    const startGap = center - gap / 2;
    const endGap = center + gap / 2;
    out += `<line x1="${x1 + ux * prev}" y1="${y1 + uy * prev}" x2="${x1 + ux * startGap}" y2="${y1 + uy * startGap}" stroke="#000000" stroke-width="1.8"/>`;
    // 문틀 두 개
    const sx = x1 + ux * startGap;
    const sy = y1 + uy * startGap;
    const ex = x1 + ux * endGap;
    const ey = y1 + uy * endGap;
    out += `<line x1="${sx - nx * jamb}" y1="${sy - ny * jamb}" x2="${sx + nx * jamb}" y2="${sy + ny * jamb}" stroke="#000000" stroke-width="1.6"/>`;
    out += `<line x1="${ex - nx * jamb}" y1="${ey - ny * jamb}" x2="${ex + nx * jamb}" y2="${ey + ny * jamb}" stroke="#000000" stroke-width="1.6"/>`;
    prev = endGap;
  }
  out += `<line x1="${x1 + ux * prev}" y1="${y1 + uy * prev}" x2="${x2}" y2="${y2}" stroke="#000000" stroke-width="1.8"/>`;
  return out;
}

function drawFloorPlanS12(input) {
  if (!input || typeof input !== 'object') {
    throw new Error('drawFloorPlanS12: input 객체가 필요합니다.');
  }
  const leftLabel = input.leftLabel;
  const midLabel = input.midLabel;
  const rightLabel = input.rightLabel;
  const leftDoors = input.leftDoors;
  const rightDoors = input.rightDoors;

  if (typeof leftLabel !== 'string' || typeof midLabel !== 'string' || typeof rightLabel !== 'string') {
    throw new Error('drawFloorPlanS12: 방 이름(leftLabel, midLabel, rightLabel)은 문자열이어야 합니다.');
  }
  if (!Number.isInteger(leftDoors) || leftDoors < 1 || leftDoors > 6) {
    throw new Error('drawFloorPlanS12: leftDoors는 1~6 사이의 정수여야 합니다.');
  }
  if (!Number.isInteger(rightDoors) || rightDoors < 1 || rightDoors > 6) {
    throw new Error('drawFloorPlanS12: rightDoors는 1~6 사이의 정수여야 합니다.');
  }

  const svgW = 360;
  const svgH = 260;
  const ox = 40;
  const oy = 25;
  const totalW = 280;
  const totalH = 210;

  const splitX = ox + 155;
  const innerW = 78;
  const innerY1 = oy + 52;
  const innerY2 = oy + totalH - 52;

  let body = '';
  // 가운데 공간(복도) 옅은 회색 배경
  body += `<rect x="${ox}" y="${oy}" width="${splitX - ox}" height="${totalH}" fill="#efefef"/>`;
  // 오른쪽 방(전시실) 흰색 배경
  body += `<rect x="${splitX}" y="${oy}" width="${ox + totalW - splitX}" height="${totalH}" fill="#ffffff"/>`;
  // 안쪽 방(휴게실) 흰색 배경
  body += `<rect x="${ox}" y="${innerY1}" width="${innerW}" height="${innerY2 - innerY1}" fill="#ffffff"/>`;

  // 외곽 테두리
  body += `<rect x="${ox}" y="${oy}" width="${totalW}" height="${totalH}" fill="none" stroke="#000000" stroke-width="1.8"/>`;

  // 복도 - 전시실 사이 벽과 문
  body += drawWallWithDoorsS12(splitX, oy, splitX, oy + totalH, rightDoors);

  // 휴게실 - 복도 사이 문 분배 (위, 오른쪽, 아래)
  let topDoors = 0;
  let midSideDoors = 0;
  let botDoors = 0;
  if (leftDoors === 1) {
    midSideDoors = 1;
  } else if (leftDoors === 2) {
    topDoors = 1;
    botDoors = 1;
  } else if (leftDoors === 3) {
    topDoors = 1;
    midSideDoors = 1;
    botDoors = 1;
  } else if (leftDoors === 4) {
    topDoors = 1;
    midSideDoors = 2;
    botDoors = 1;
  } else if (leftDoors === 5) {
    topDoors = 2;
    midSideDoors = 1;
    botDoors = 2;
  } else {
    topDoors = 2;
    midSideDoors = 2;
    botDoors = 2;
  }

  body += drawWallWithDoorsS12(ox, innerY1, ox + innerW, innerY1, topDoors);
  body += drawWallWithDoorsS12(ox + innerW, innerY1, ox + innerW, innerY2, midSideDoors);
  body += drawWallWithDoorsS12(ox, innerY2, ox + innerW, innerY2, botDoors);

  // 방 이름 배치
  // 복도
  body += `<text x="${ox + (splitX - ox) * 0.56}" y="${oy + 31}" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#000000">${escXmlS12(midLabel)}</text>`;
  // 전시실
  body += `<text x="${splitX + (ox + totalW - splitX) / 2}" y="${oy + totalH / 2 + 5}" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#000000">${escXmlS12(rightLabel)}</text>`;
  // 휴게실 (3글자 이상이면 세로 배치해 문/벽과 안 겹치게)
  const leftChars = Array.from(leftLabel);
  if (leftChars.length >= 3) {
    const startY = (innerY1 + innerY2) / 2 - ((leftChars.length - 1) * 18) / 2 + 5;
    for (let i = 0; i < leftChars.length; i++) {
      body += `<text x="${ox + innerW / 2}" y="${startY + i * 18}" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#000000">${escXmlS12(leftChars[i])}</text>`;
    }
  } else {
    body += `<text x="${ox + innerW / 2}" y="${(innerY1 + innerY2) / 2 + 5}" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#000000">${escXmlS12(leftLabel)}</text>`;
  }

  return makeSvgS12(0, 0, svgW, svgH, body);
}

function drawBulbsS12(input) {
  if (!input || !Array.isArray(input.bulbs) || input.bulbs.length < 1 || input.bulbs.length > 8) {
    throw new Error('drawBulbsS12: bulbs는 1~8개 항목의 배열이어야 합니다.');
  }
  const items = input.bulbs.map((b) => {
    if (typeof b === 'string') return { label: b, on: false };
    if (b && typeof b.label === 'string') return { label: b.label, on: Boolean(b.on) };
    throw new Error('drawBulbsS12: 각 전구 항목은 문자열 또는 { label, on? }이어야 합니다.');
  });

  const count = items.length;
  const svgW = Math.max(340, Math.min(420, count * 76 + 20));
  const svgH = 148;
  const stepX = (svgW - 40) / count;
  const cy = 44;
  const r = 18;

  let body = '';
  for (let i = 0; i < count; i++) {
    const cx = 20 + stepX * (i + 0.5);
    const item = items[i];
    const fillGlass = item.on ? '#e6e6e6' : '#ffffff';

    // 켜진 경우 빛살
    if (item.on) {
      const rays = [-135, -90, -45, 0, 180];
      for (const deg of rays) {
        const rad = (deg * Math.PI) / 180;
        const rx1 = cx + Math.cos(rad) * (r + 4);
        const ry1 = cy + Math.sin(rad) * (r + 4);
        const rx2 = cx + Math.cos(rad) * (r + 10);
        const ry2 = cy + Math.sin(rad) * (r + 10);
        body += `<line x1="${rx1}" y1="${ry1}" x2="${rx2}" y2="${ry2}" stroke="#000000" stroke-width="1.2"/>`;
      }
    }

    // 유리구 외곽 (원 + 아래 목)
    const neckHalf = 9.5;
    const neckY = cy + 20;
    const angleOff = Math.acos(11 / r);
    const sx = cx - Math.sin(angleOff) * r;
    const sy = cy + Math.cos(angleOff) * r;
    const ex = cx + Math.sin(angleOff) * r;
    const ey = cy + Math.cos(angleOff) * r;
    const glassPath =
      `M ${sx} ${sy} ` +
      `A ${r} ${r} 0 1 1 ${ex} ${ey} ` +
      `L ${cx + neckHalf} ${neckY} L ${cx - neckHalf} ${neckY} Z`;
    body += `<path d="${glassPath}" fill="${fillGlass}" stroke="#000000" stroke-width="1.5"/>`;

    // 내부 필라멘트
    body += `<path d="M ${cx - 4} ${neckY} L ${cx - 5} ${cy + 2} L ${cx - 2} ${cy - 3} L ${cx} ${cy + 1} L ${cx + 2} ${cy - 3} L ${cx + 5} ${cy + 2} L ${cx + 4} ${neckY}" fill="none" stroke="#000000" stroke-width="1.1"/>`;

    // 소켓
    body += `<rect x="${cx - 10}" y="${neckY}" width="20" height="16" rx="2" fill="#e6e6e6" stroke="#000000" stroke-width="1.4"/>`;
    body += `<line x1="${cx - 10}" y1="${neckY + 5.5}" x2="${cx + 10}" y2="${neckY + 5.5}" stroke="#000000" stroke-width="1.1"/>`;
    body += `<line x1="${cx - 10}" y1="${neckY + 11}" x2="${cx + 10}" y2="${neckY + 11}" stroke="#000000" stroke-width="1.1"/>`;
    // 바닥 접점
    body += `<path d="M ${cx - 6} ${neckY + 16} L ${cx + 6} ${neckY + 16} L ${cx + 3} ${neckY + 20} L ${cx - 3} ${neckY + 20} Z" fill="#000000"/>`;

    // 라벨
    body += `<text x="${cx}" y="${neckY + 42}" text-anchor="middle" font-family="serif" font-style="italic" font-size="15" fill="#000000">${escXmlS12(item.label)}</text>`;
  }

  return makeSvgS12(0, 0, svgW, svgH, body);
}

const NEW_TOOLS = {
  drawCalendarS12,
  drawFloorPlanS12,
  drawBulbsS12
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


// ===== NEW_TOOLS ===== h_stat6.js
;(function(){const box={exports:{}};(function(module,exports){
/**
 * 중학교 통계 범용 SVG 생성 도구 S06 (Node / Browser 겸용, 의존성 없음)
 *
 * 1. drawBackStemLeafS06(input)
 *   - 양쪽 줄기와 잎 그림(두 집단 비교용)을 그린다.
 *   - 입력 형식:
 *     {
 *       title?: string,           // 그림 제목 (예: '과학 점수')
 *       legend?: string,          // 범례 (예: '(5|2는 52점)')
 *       leftHeader: string,       // 왼쪽 잎 열 제목 (예: '잎(여학생)')
 *       stemHeader: string,       // 줄기 열 제목 (예: '줄기')
 *       rightHeader: string,      // 오른쪽 잎 열 제목 (예: '잎(남학생)')
 *       rows: Array<{
 *         stem: string | number,
 *         leftLeaves: Array<string | number>,
 *         rightLeaves: Array<string | number>
 *       }>,
 *       headerShaded?: boolean    // 헤더 배경 옅은 회색 여부 (기본 true)
 *     }
 *   - 입력 예시:
 *     {
 *       title: '과학 점수',
 *       legend: '(5|2는 52점)',
 *       leftHeader: '잎(여학생)',
 *       stemHeader: '줄기',
 *       rightHeader: '잎(남학생)',
 *       rows: [
 *         { stem: 5, leftLeaves: [8, 3], rightLeaves: [2, 6, 9] },
 *         { stem: 6, leftLeaves: [9, 6, 4, 1], rightLeaves: [1, 4, 5, 8] }
 *       ]
 *     }
 *
 * 2. drawTornTableS06(input)
 *   - 아래쪽 일부가 찢어져 훼손된 도수분포표/상대도수표를 그린다.
 *   - 입력 형식:
 *     {
 *       headers: string[],        // 열 제목 배열 (길이 >= 2)
 *       rows: Array<Array<string | number | { from: number, to: number, showLabels?: boolean }>>,
 *       headerShaded?: boolean,   // 헤더 배경 옅은 회색 여부 (기본 true)
 *       tearBottom?: boolean,     // 하단 찢어진 경계선 표시 여부 (기본 true)
 *       tearHeights?: number[]    // 선택: 찢어진 선의 각 구간 상대 높이(0~1)
 *     }
 *   - 입력 예시:
 *     {
 *       headers: ['독서 시간(시간)', '도수(명)', '상대도수'],
 *       rows: [
 *         [{ from: 0, to: 1, showLabels: true }, 8, 0.2],
 *         [{ from: 1, to: 2 }, 10, '']
 *       ],
 *       tearBottom: true
 *     }
 */

function escapeXmlS06(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isItalicVarS06(text) {
  return /^[A-Za-z]$/.test(String(text).trim());
}

function formatSvgNumberS06(n) {
  return Number(n.toFixed(2));
}

function makeSvgEnvelopeS06(content, minX, minY, maxX, maxY) {
  const pad = 10;
  let vx = minX - pad;
  let vy = minY - pad;
  let vw = (maxX - minX) + pad * 2;
  let vh = (maxY - minY) + pad * 2;
  const longSide = Math.max(vw, vh);
  let width = vw;
  let height = vh;
  if (longSide < 340) {
    const extra = 340 - longSide;
    if (vw >= vh) {
      vx -= extra / 2;
      vw += extra;
    } else {
      vy -= extra / 2;
      vh += extra;
    }
    width = vw;
    height = vh;
  } else if (longSide > 420) {
    const scale = 420 / longSide;
    width = vw * scale;
    height = vh * scale;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${formatSvgNumberS06(vx)} ${formatSvgNumberS06(vy)} ${formatSvgNumberS06(vw)} ${formatSvgNumberS06(vh)}" width="${Math.round(width)}" height="${Math.round(height)}" style="background:#ffffff;font-family:'Malgun Gothic','Apple SD Gothic Neo',sans-serif;">${content}</svg>`;
}

const NEW_TOOLS = {
  drawBackStemLeafS06: function (input) {
    if (!input || typeof input !== 'object') {
      throw new Error('drawBackStemLeafS06: input must be an object');
    }
    if (!input.leftHeader || !input.stemHeader || !input.rightHeader) {
      throw new Error('drawBackStemLeafS06: leftHeader, stemHeader, rightHeader are required');
    }
    if (!Array.isArray(input.rows) || input.rows.length === 0) {
      throw new Error('drawBackStemLeafS06: rows must be a non-empty array');
    }

    let maxLeft = 0;
    let maxRight = 0;
    for (let i = 0; i < input.rows.length; i++) {
      const r = input.rows[i];
      if (!r || r.stem === undefined || r.stem === null || !Array.isArray(r.leftLeaves) || !Array.isArray(r.rightLeaves)) {
        throw new Error('drawBackStemLeafS06: invalid row at index ' + i);
      }
      if (r.leftLeaves.length > maxLeft) maxLeft = r.leftLeaves.length;
      if (r.rightLeaves.length > maxRight) maxRight = r.rightLeaves.length;
    }

    const leafGap = Math.max(15, Math.min(19, Math.floor(280 / Math.max(1, maxLeft + maxRight))));
    const leftW = Math.max(95, maxLeft * leafGap + 24);
    const stemW = 44;
    const rightW = Math.max(95, maxRight * leafGap + 24);
    const totalW = leftW + stemW + rightW;

    const hasTopText = Boolean(input.title || input.legend);
    const topOffset = hasTopText ? 30 : 0;
    const headerH = 34;
    const rowH = 28;
    const bodyH = input.rows.length * rowH;

    const x0 = 0;
    const xStemL = x0 + leftW;
    const xStemR = xStemL + stemW;
    const xEnd = xStemR + rightW;
    const yTableTop = topOffset;
    const yBodyTop = yTableTop + headerH;
    const yTableBottom = yBodyTop + bodyH;

    const parts = [];
    parts.push(`<rect x="${x0 - 8}" y="${hasTopText ? 0 : yTableTop - 8}" width="${totalW + 16}" height="${yTableBottom + 16}" fill="#ffffff"/>`);

    if (input.title) {
      parts.push(`<text x="${formatSvgNumberS06(totalW / 2)}" y="18" text-anchor="middle" font-size="14" font-weight="600" fill="#111111">${escapeXmlS06(input.title)}</text>`);
    }
    if (input.legend) {
      parts.push(`<text x="${formatSvgNumberS06(xEnd - 2)}" y="18" text-anchor="end" font-size="13" fill="#111111">${escapeXmlS06(input.legend)}</text>`);
    }

    if (input.headerShaded !== false) {
      parts.push(`<rect x="${x0}" y="${yTableTop}" width="${totalW}" height="${headerH}" fill="#e5e7eb"/>`);
    }

    parts.push(`<line x1="${x0}" y1="${yTableTop}" x2="${xEnd}" y2="${yTableTop}" stroke="#111111" stroke-width="1.8"/>`);
    parts.push(`<line x1="${x0}" y1="${yBodyTop}" x2="${xEnd}" y2="${yBodyTop}" stroke="#111111" stroke-width="1.2"/>`);
    parts.push(`<line x1="${x0}" y1="${yTableBottom}" x2="${xEnd}" y2="${yTableBottom}" stroke="#111111" stroke-width="1.8"/>`);
    parts.push(`<line x1="${xStemL}" y1="${yTableTop}" x2="${xStemL}" y2="${yTableBottom}" stroke="#111111" stroke-width="1.2"/>`);
    parts.push(`<line x1="${xStemR}" y1="${yTableTop}" x2="${xStemR}" y2="${yTableBottom}" stroke="#111111" stroke-width="1.2"/>`);

    const headerY = yTableTop + headerH / 2 + 5;
    parts.push(`<text x="${formatSvgNumberS06(x0 + leftW / 2)}" y="${formatSvgNumberS06(headerY)}" text-anchor="middle" font-size="13.5" fill="#111111">${escapeXmlS06(input.leftHeader)}</text>`);
    parts.push(`<text x="${formatSvgNumberS06(xStemL + stemW / 2)}" y="${formatSvgNumberS06(headerY)}" text-anchor="middle" font-size="13.5" fill="#111111">${escapeXmlS06(input.stemHeader)}</text>`);
    parts.push(`<text x="${formatSvgNumberS06(xStemR + rightW / 2)}" y="${formatSvgNumberS06(headerY)}" text-anchor="middle" font-size="13.5" fill="#111111">${escapeXmlS06(input.rightHeader)}</text>`);

    for (let i = 0; i < input.rows.length; i++) {
      const r = input.rows[i];
      const cy = yBodyTop + i * rowH + rowH / 2 + 5;
      const stemText = String(r.stem);
      const stemStyle = isItalicVarS06(stemText) ? `font-family:'Times New Roman',serif;font-style:italic;` : '';
      parts.push(`<text x="${formatSvgNumberS06(xStemL + stemW / 2)}" y="${formatSvgNumberS06(cy)}" text-anchor="middle" font-size="13.5" ${stemStyle} fill="#111111">${escapeXmlS06(stemText)}</text>`);

      for (let j = 0; j < r.leftLeaves.length; j++) {
        const val = String(r.leftLeaves[j]);
        const lx = xStemL - 14 - j * leafGap;
        const lStyle = isItalicVarS06(val) ? `font-family:'Times New Roman',serif;font-style:italic;` : '';
        parts.push(`<text x="${formatSvgNumberS06(lx)}" y="${formatSvgNumberS06(cy)}" text-anchor="middle" font-size="13.5" ${lStyle} fill="#111111">${escapeXmlS06(val)}</text>`);
      }

      for (let j = 0; j < r.rightLeaves.length; j++) {
        const val = String(r.rightLeaves[j]);
        const rx = xStemR + 14 + j * leafGap;
        const rStyle = isItalicVarS06(val) ? `font-family:'Times New Roman',serif;font-style:italic;` : '';
        parts.push(`<text x="${formatSvgNumberS06(rx)}" y="${formatSvgNumberS06(cy)}" text-anchor="middle" font-size="13.5" ${rStyle} fill="#111111">${escapeXmlS06(val)}</text>`);
      }
    }

    return makeSvgEnvelopeS06(parts.join(''), x0, 0, xEnd, yTableBottom);
  },

  drawTornTableS06: function (input) {
    if (!input || typeof input !== 'object') {
      throw new Error('drawTornTableS06: input must be an object');
    }
    if (!Array.isArray(input.headers) || input.headers.length < 2) {
      throw new Error('drawTornTableS06: headers must have at least 2 columns');
    }
    if (!Array.isArray(input.rows) || input.rows.length === 0) {
      throw new Error('drawTornTableS06: rows must be a non-empty array');
    }

    const colCount = input.headers.length;
    for (let i = 0; i < input.rows.length; i++) {
      if (!Array.isArray(input.rows[i]) || input.rows[i].length !== colCount) {
        throw new Error('drawTornTableS06: row ' + i + ' length mismatch');
      }
    }

    const colWidths = [165];
    const otherW = colCount === 2 ? 175 : Math.max(85, Math.floor(205 / (colCount - 1)));
    for (let c = 1; c < colCount; c++) {
      colWidths.push(otherW);
    }
    const totalW = colWidths.reduce((a, b) => a + b, 0);
    const colX = [0];
    for (let c = 0; c < colCount; c++) {
      colX.push(colX[c] + colWidths[c]);
    }

    const headerH = 36;
    const rowH = 34;
    const tearBottom = input.tearBottom !== false;
    const extraH = tearBottom ? 14 : 0;
    const tableH = headerH + input.rows.length * rowH + extraH;

    const tearPts = [];
    const baseTearY = headerH + input.rows.length * rowH;
    if (tearBottom) {
      const profile = Array.isArray(input.tearHeights) && input.tearHeights.length >= 4
        ? input.tearHeights
        : [0.55, 0.25, 0.65, 0.15, 0.45, 0.1, -0.55, -0.85];
      const segs = profile.length - 1;
      for (let i = 0; i <= segs; i++) {
        const px = (totalW * i) / segs;
        const py = baseTearY + profile[i] * 14;
        tearPts.push([px, py]);
      }
    }

    const clipId = 'tearClipS06_' + Math.abs(totalW * 13 + input.rows.length * 7);
    const parts = [];

    if (tearBottom) {
      const polyPts = [[0, 0], [totalW, 0]].concat(tearPts.slice().reverse()).map(p => `${formatSvgNumberS06(p[0])},${formatSvgNumberS06(p[1])}`).join(' ');
      parts.push(`<defs><clipPath id="${clipId}"><polygon points="${polyPts}"/></clipPath></defs>`);
    }

    parts.push(`<rect x="0" y="0" width="${totalW}" height="${tableH}" fill="#ffffff"/>`);
    const groupOpen = tearBottom ? `<g clip-path="url(#${clipId})">` : '<g>';
    parts.push(groupOpen);

    if (input.headerShaded !== false) {
      parts.push(`<rect x="0" y="0" width="${totalW}" height="${headerH}" fill="#e5e7eb"/>`);
    }

    parts.push(`<line x1="0" y1="0" x2="${totalW}" y2="0" stroke="#111111" stroke-width="1.8"/>`);
    parts.push(`<line x1="0" y1="${headerH}" x2="${totalW}" y2="${headerH}" stroke="#111111" stroke-width="1.2"/>`);

    for (let r = 0; r < input.rows.length; r++) {
      const yLine = headerH + (r + 1) * rowH;
      if (!tearBottom || r < input.rows.length - 1) {
        parts.push(`<line x1="0" y1="${yLine}" x2="${totalW}" y2="${yLine}" stroke="#111111" stroke-width="0.9"/>`);
      }
    }
    if (!tearBottom) {
      parts.push(`<line x1="0" y1="${baseTearY}" x2="${totalW}" y2="${baseTearY}" stroke="#111111" stroke-width="1.8"/>`);
    }

    for (let c = 1; c < colCount; c++) {
      parts.push(`<line x1="${colX[c]}" y1="0" x2="${colX[c]}" y2="${tableH}" stroke="#111111" stroke-width="1.0"/>`);
    }

    for (let c = 0; c < colCount; c++) {
      const cx = colX[c] + colWidths[c] / 2;
      parts.push(`<text x="${formatSvgNumberS06(cx)}" y="${formatSvgNumberS06(headerH / 2 + 5)}" text-anchor="middle" font-size="13.5" fill="#111111">${escapeXmlS06(input.headers[c])}</text>`);
    }

    for (let r = 0; r < input.rows.length; r++) {
      const cy = headerH + r * rowH + rowH / 2 + 5;
      for (let c = 0; c < colCount; c++) {
        const cell = input.rows[r][c];
        const cx = colX[c] + colWidths[c] / 2;
        if (cell && typeof cell === 'object' && cell.from !== undefined && cell.to !== undefined) {
          const tildeX = cx - 2;
          parts.push(`<text x="${formatSvgNumberS06(tildeX)}" y="${formatSvgNumberS06(cy)}" text-anchor="middle" font-size="13.5" fill="#111111">~</text>`);
          if (cell.showLabels) {
            parts.push(`<text x="${formatSvgNumberS06(tildeX - 30)}" y="${formatSvgNumberS06(cy)}" text-anchor="end" font-size="13.5" fill="#111111">${escapeXmlS06(cell.from)}</text>`);
            parts.push(`<text x="${formatSvgNumberS06(tildeX - 28)}" y="${formatSvgNumberS06(cy - 6)}" text-anchor="start" font-size="9.5" fill="#111111">이상</text>`);
            parts.push(`<text x="${formatSvgNumberS06(tildeX + 22)}" y="${formatSvgNumberS06(cy)}" text-anchor="end" font-size="13.5" fill="#111111">${escapeXmlS06(cell.to)}</text>`);
            parts.push(`<text x="${formatSvgNumberS06(tildeX + 24)}" y="${formatSvgNumberS06(cy - 6)}" text-anchor="start" font-size="9.5" fill="#111111">미만</text>`);
          } else {
            parts.push(`<text x="${formatSvgNumberS06(tildeX - 18)}" y="${formatSvgNumberS06(cy)}" text-anchor="end" font-size="13.5" fill="#111111">${escapeXmlS06(cell.from)}</text>`);
            parts.push(`<text x="${formatSvgNumberS06(tildeX + 18)}" y="${formatSvgNumberS06(cy)}" text-anchor="start" font-size="13.5" fill="#111111">${escapeXmlS06(cell.to)}</text>`);
          }
        } else {
          const text = cell === undefined || cell === null ? '' : String(cell);
          if (text !== '') {
            const style = isItalicVarS06(text) ? `font-family:'Times New Roman',serif;font-style:italic;` : '';
            parts.push(`<text x="${formatSvgNumberS06(cx)}" y="${formatSvgNumberS06(cy)}" text-anchor="middle" font-size="13.5" ${style} fill="#111111">${escapeXmlS06(text)}</text>`);
          }
        }
      }
    }

    parts.push('</g>');

    if (tearBottom) {
      const linePts = tearPts.map(p => `${formatSvgNumberS06(p[0])},${formatSvgNumberS06(p[1])}`).join(' ');
      parts.push(`<polyline points="${linePts}" fill="none" stroke="#111111" stroke-width="1.4" stroke-linejoin="round"/>`);
    }

    const maxY = tearBottom ? Math.max(...tearPts.map(p => p[1])) : baseTearY;
    return makeSvgEnvelopeS06(parts.join(''), 0, 0, totalW, maxY);
  }
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


// ===== NEW_TOOLS ===== n_h_num02.js
;(function(){const box={exports:{}};(function(module,exports){
/**
 * 중학교 수와 식·부등식 범용 흑백 SVG 생성기 모음 (Q02N)
 *
 * [도구 1] drawNumberLineQ02N(input)
 * - 단일 수직선(점 표시 또는 부등식 해의 범위) 또는 5지선다 부등식 수직선 격자(1열/3열)를 흑백 SVG로 그린다.
 * - input JSON 형식:
 *   단일 수직선:
 *   {
 *     range?: [number, number],          // 수직선 범위 [min, max] (기본 [-4, 4])
 *     axisLabel?: string,                // 오른쪽 끝 축 이름 (예: "x")
 *     ticks?: Array<number | { val: number, label: string }>,
 *     points?: Array<{ val: number, label: string, dx?: number, dy?: number }>,
 *     interval?: {
 *       val: number,                     // 경계값
 *       dir: "left" | "right",           // 해의 방향
 *       inclusive: boolean,              // 등호 포함 여부 (true: 검은 점, false: 흰 점)
 *       label?: string                   // 경계값 표시 문자열 (생략 시 String(val))
 *     },
 *     width?: number                     // SVG 너비 (기본 360, 긴 변 340~420)
 *   }
 *   다중 보기 (5지선다):
 *   {
 *     choices: Array<단일수직선객체 & { choiceLabel?: string }>,
 *     cols?: 1 | 3,                      // 열 개수 (기본 1, 3열일 때 전체 폭 420 고정)
 *     width?: number                     // 1열일 때 너비 (기본 380)
 *   }
 *
 * 입력 예시 (drawNumberLineQ02N):
 * {
 *   "range": [-3, 5],
 *   "interval": { "val": 2, "dir": "right", "inclusive": true, "label": "2" },
 *   "width": 360
 * }
 *
 * [도구 2] drawTableFlowQ02N(input)
 * - 마방진·일반 표(table), 가로/세로 연산 화살표 표(opTable), 둥근 사각형 자연수 배열(numberGrid),
 *   계산 과정 순서도(flowchart, 세로 분수 및 거듭제곱 지원)를 흑백 SVG로 그린다.
 * - input JSON 형식:
 *   {
 *     mode: "table" | "opTable" | "numberGrid" | "flowchart",
 *     // 1) mode === "table":
 *     rows?: string[][],                 // 행별 셀 문자열 배열
 *     colWidths?: number[],              // 열 너비 배열 (선택)
 *     rowHeight?: number,                // 행 높이 (기본 44)
 *     thickOuterH?: boolean,             // 위·아래 굵은 테두리 여부 (기본 true)
 *     shadedCells?: [number, number][],  // 옅은 회색 채울 [행, 열] 목록
 *     // 2) mode === "opTable":
 *     rows?: string[][],
 *     topOp?: string,                    // 가로 연산 기호 (기본 "+")
 *     leftOp?: string,                   // 세로 연산 기호 (기본 "-")
 *     shadedRows?: number[],             // 채울 행 인덱스 배열
 *     shadedCols?: number[],             // 채울 열 인덱스 배열
 *     // 3) mode === "numberGrid":
 *     rows?: string[][],                 // 나열할 자연수 행 배열
 *     ellipsisRow?: boolean,             // 하단 세로 말줄임표 행 표시 여부 (기본 true)
 *     roundedBox?: boolean,              // 둥근 테두리 표시 여부 (기본 true)
 *     // 4) mode === "flowchart":
 *     nodes?: string[],                  // 단계 이름 배열 (예: ["(가)", "(나)", "(다)"])
 *     ops?: string[],                    // 화살표 위 연산식 배열 (세로 분수 (분자)/(분모) 지원)
 *     frame?: boolean,                   // 바깥 테두리 상자 여부 (기본 true)
 *     width?: number                     // 목표 너비 (340~420)
 *   }
 *
 * 입력 예시 (drawTableFlowQ02N):
 * {
 *   "mode": "flowchart",
 *   "nodes": ["(가)", "(나)", "(다)"],
 *   "ops": ["÷ (-2x)²", "× (5x²)/(y²)"],
 *   "frame": true,
 *   "width": 390
 * }
 *
 * [도구 3] drawAlgFigureQ02N(input)
 * - 성냥개비 다각형 배열(matchsticks), 넓이 표시 직사각형(rectArea), 물이 담긴 직육면체 물통(waterTank),
 *   나란히 놓인 두 평면도형(pairFigures)을 흑백 SVG로 그린다.
 * - input JSON 형식:
 *   {
 *     mode: "matchsticks" | "rectArea" | "waterTank" | "pairFigures",
 *     // 1) mode === "matchsticks":
 *     sides?: 4 | 6,                     // 다각형 변의 수 (기본 6)
 *     count?: number,                    // 이어 붙일 다각형 개수 (기본 3)
 *     ellipsis?: boolean,                // 오른쪽 '...' 표시 여부 (기본 true)
 *     // 2) mode === "rectArea":
 *     w?: number, h?: number,            // 가로·세로 비율 (> 0)
 *     areaLabel?: string,                // 내부 넓이 식
 *     topDim?: string, bottomDim?: string, leftDim?: string, rightDim?: string,
 *     // 3) mode === "waterTank":
 *     w?: number, d?: number, h?: number,// 밑면 가로·세로·전체 높이 비율 (> 0)
 *     waterRatio?: number,               // 물 높이 비율 (0 < waterRatio < 1)
 *     wLabel?: string, dLabel?: string, hLabel?: string,
 *     // 4) mode === "pairFigures":
 *     left?: { kind: "triangle", base: number, height: number, apexRatio?: number, baseLabel?: string, heightLabel?: string, shade?: boolean },
 *     right?: { kind: "rect", w: number, h: number, wLabel?: string, hLabel?: string, shade?: boolean },
 *     width?: number                     // 목표 너비 (340~420)
 *   }
 *
 * 입력 예시 (drawAlgFigureQ02N):
 * {
 *   "mode": "waterTank",
 *   "w": 6, "d": 4, "h": 9, "waterRatio": 0.68,
 *   "wLabel": "3a²", "dLabel": "4b", "width": 350
 * }
 */

function escXmlQ02N(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isFiniteNumQ02N(v) {
  return typeof v === 'number' && Number.isFinite(v);
}

function estimateSpanWidthQ02N(str, fontSize) {
  let w = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    const code = ch.charCodeAt(0);
    if (ch === ' ') w += fontSize * 0.28;
    else if ('²³⁴¹⁰'.includes(ch)) w += fontSize * 0.42;
    else if (code >= 0xac00 && code <= 0xd7a3) w += fontSize * 0.96;
    else if ('①②③④⑤㉠㉡㉢㉣'.includes(ch)) w += fontSize * 1.0;
    else if ('+-−×÷=<>≤≥'.includes(ch)) w += fontSize * 0.65;
    else if ('()[]'.includes(ch)) w += fontSize * 0.36;
    else if (/[a-zA-Z]/.test(ch)) w += fontSize * 0.56;
    else if (/[0-9.]/.test(ch)) w += fontSize * 0.54;
    else w += fontSize * 0.6;
  }
  return w;
}

function renderInlineMathQ02N(str, fontSize) {
  const s = String(str).replace(/-/g, '\u2212');
  const supMap = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4' };
  let out = '';
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (supMap[ch]) {
      out += `<tspan font-family="Times New Roman, serif" font-size="${(fontSize * 0.72).toFixed(1)}" dy="${(-fontSize * 0.36).toFixed(1)}">${supMap[ch]}</tspan><tspan dy="${(fontSize * 0.36).toFixed(1)}" font-size="${fontSize}">\u200B</tspan>`;
      i++;
    } else if (/[A-Za-z]/.test(ch)) {
      let j = i;
      while (j < s.length && /[A-Za-z]/.test(s[j])) j++;
      const tok = s.slice(i, j);
      const isUnit = (tok === 'cm' || tok === 'm' || tok === 'mm' || tok === 'km' || tok === 'g' || tok === 'kg');
      if (isUnit) {
        out += `<tspan font-family="Times New Roman, serif" font-style="normal">${escXmlQ02N(tok)}</tspan>`;
      } else {
        out += `<tspan font-family="Times New Roman, serif" font-style="italic">${escXmlQ02N(tok)}</tspan>`;
      }
      i = j;
    } else {
      let j = i;
      while (j < s.length && !supMap[s[j]] && !/[A-Za-z]/.test(s[j])) j++;
      const tok = s.slice(i, j);
      out += `<tspan font-family="Times New Roman, 'Malgun Gothic', sans-serif" font-style="normal">${escXmlQ02N(tok)}</tspan>`;
      i = j;
    }
  }
  return out;
}

function renderMathTextQ02N(str, cx, cy, opts) {
  const fontSize = (opts && opts.fontSize) || 14;
  const s = String(str);
  const fracRe = /\(([^()]+)\)\/\(([^()]+)\)/;
  const m = fracRe.exec(s);
  if (!m) {
    const w = estimateSpanWidthQ02N(s, fontSize);
    const h = fontSize * 1.25;
    const svg = `<text x="${cx.toFixed(1)}" y="${(cy + fontSize * 0.36).toFixed(1)}" font-size="${fontSize}" text-anchor="middle" fill="#000">${renderInlineMathQ02N(s, fontSize)}</text>`;
    return { svg, w, h, x1: cx - w / 2, y1: cy - h / 2, x2: cx + w / 2, y2: cy + h / 2 };
  }
  const prefix = s.slice(0, m.index).trimEnd();
  const numStr = m[1];
  const denStr = m[2];
  const suffix = s.slice(m.index + m[0].length).trimStart();
  const subFs = Math.max(12, fontSize - 1);
  const pw = prefix ? estimateSpanWidthQ02N(prefix + ' ', fontSize) : 0;
  const sw = suffix ? estimateSpanWidthQ02N(' ' + suffix, fontSize) : 0;
  const nw = estimateSpanWidthQ02N(numStr, subFs);
  const dw = estimateSpanWidthQ02N(denStr, subFs);
  const fw = Math.max(nw, dw) + 10;
  const totalW = pw + fw + sw;
  const totalH = subFs * 2.5 + 6;
  const startX = cx - totalW / 2;
  let parts = [];
  if (prefix) {
    parts.push(`<text x="${(startX + pw / 2 - 2).toFixed(1)}" y="${(cy + fontSize * 0.36).toFixed(1)}" font-size="${fontSize}" text-anchor="middle" fill="#000">${renderInlineMathQ02N(prefix, fontSize)}</text>`);
  }
  const fcx = startX + pw + fw / 2;
  parts.push(`<line x1="${(startX + pw).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${(startX + pw + fw).toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#000" stroke-width="1.2"/>`);
  parts.push(`<text x="${fcx.toFixed(1)}" y="${(cy - 5).toFixed(1)}" font-size="${subFs}" text-anchor="middle" fill="#000">${renderInlineMathQ02N(numStr, subFs)}</text>`);
  parts.push(`<text x="${fcx.toFixed(1)}" y="${(cy + subFs + 2).toFixed(1)}" font-size="${subFs}" text-anchor="middle" fill="#000">${renderInlineMathQ02N(denStr, subFs)}</text>`);
  if (suffix) {
    parts.push(`<text x="${(startX + pw + fw + sw / 2 + 2).toFixed(1)}" y="${(cy + fontSize * 0.36).toFixed(1)}" font-size="${fontSize}" text-anchor="middle" fill="#000">${renderInlineMathQ02N(suffix, fontSize)}</text>`);
  }
  return {
    svg: parts.join(''),
    w: totalW,
    h: totalH,
    x1: cx - totalW / 2,
    y1: cy - totalH / 2,
    x2: cx + totalW / 2,
    y2: cy + totalH / 2
  };
}

function makeBBoxTrackerQ02N() {
  const b = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
  return {
    addPt(x, y) {
      if (x < b.minX) b.minX = x;
      if (y < b.minY) b.minY = y;
      if (x > b.maxX) b.maxX = x;
      if (y > b.maxY) b.maxY = y;
    },
    addRect(x1, y1, x2, y2) {
      this.addPt(x1, y1);
      this.addPt(x2, y2);
    },
    get() { return b; }
  };
}

function wrapSvgQ02N(body, bbox, pad, fixedW, fixedH) {
  const p = pad == null ? 14 : pad;
  const x = Math.floor(bbox.minX - p);
  const y = Math.floor(bbox.minY - p);
  const w = fixedW != null ? fixedW : Math.ceil(bbox.maxX - bbox.minX + 2 * p);
  const h = fixedH != null ? fixedH : Math.ceil(bbox.maxY - bbox.minY + 2 * p);
  const vx = fixedW != null ? 0 : x;
  const vy = fixedH != null ? 0 : y;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx} ${vy} ${w} ${h}" width="${w}" height="${h}"><rect x="${vx}" y="${vy}" width="${w}" height="${h}" fill="#ffffff"/>${body}</svg>`;
}

function arrowHeadQ02N(x, y, angRad, size) {
  const s = size || 7;
  const a1 = angRad + Math.PI * 0.82;
  const a2 = angRad - Math.PI * 0.82;
  const x1 = x + s * Math.cos(a1);
  const y1 = y + s * Math.sin(a1);
  const x2 = x + s * Math.cos(a2);
  const y2 = y + s * Math.sin(a2);
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}" fill="#000"/>`;
}

function drawDashedDimArcQ02N(x1, y1, x2, y2, bulge, label, fontSize, tracker) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) throw new Error('Zero-length dimension segment');
  const nx = -dy / len;
  const ny = dx / len;
  const cx = mx + nx * bulge;
  const cy = my + ny * bulge;
  // Midpoint of quadratic Bezier is at 0.25*P0 + 0.5*C + 0.25*P1 = M + 0.5*bulge*N
  const ax = mx + nx * (bulge * 0.5);
  const ay = my + ny * (bulge * 0.5);
  const fs = fontSize || 13;
  const txt = renderMathTextQ02N(label, 0, 0, { fontSize: fs });
  // Place label outside the arc along N so it never touches the dashed arc
  const sign = bulge >= 0 ? 1 : -1;
  const offset = sign * (Math.abs(nx) * (txt.w / 2 + 5) + Math.abs(ny) * (txt.h / 2 + 4));
  const lx = ax + nx * offset;
  const ly = ay + ny * offset;
  const placed = renderMathTextQ02N(label, lx, ly, { fontSize: fs });
  if (tracker) {
    tracker.addPt(x1, y1);
    tracker.addPt(x2, y2);
    tracker.addPt(ax, ay);
    tracker.addRect(placed.x1, placed.y1, placed.x2, placed.y2);
  }
  const path = `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="#000" stroke-width="1.1" stroke-dasharray="4,3"/>`;
  return path + placed.svg;
}

function renderSingleNumberLinePanelQ02N(spec, x0, yLine, lineW, fontSize, tracker) {
  const range = spec.range || [-4, 4];
  if (!Array.isArray(range) || range.length !== 2 || !isFiniteNumQ02N(range[0]) || !isFiniteNumQ02N(range[1]) || range[0] >= range[1]) {
    throw new Error('drawNumberLineQ02N: invalid range');
  }
  const [rMin, rMax] = range;
  const mapX = (v) => x0 + 16 + ((v - rMin) / (rMax - rMin)) * (lineW - 32);
  let out = [];

  if (spec.interval) {
    const iv = spec.interval;
    if (!isFiniteNumQ02N(iv.val) || (iv.dir !== 'left' && iv.dir !== 'right')) {
      throw new Error('drawNumberLineQ02N: invalid interval');
    }
    const bx = mapX(iv.val);
    const topH = 24;
    const endX = iv.dir === 'left' ? x0 + 4 : x0 + lineW - 4;
    const rx = Math.min(bx, endX);
    const rw = Math.abs(bx - endX);
    out.push(`<rect x="${rx.toFixed(1)}" y="${(yLine - topH).toFixed(1)}" width="${rw.toFixed(1)}" height="${topH}" fill="#d8d8d8"/>`);
    out.push(`<polyline points="${bx.toFixed(1)},${yLine.toFixed(1)} ${bx.toFixed(1)},${(yLine - topH).toFixed(1)} ${endX.toFixed(1)},${(yLine - topH).toFixed(1)}" fill="none" stroke="#000" stroke-width="1.8"/>`);
    out.push(arrowHeadQ02N(endX, yLine - topH, iv.dir === 'left' ? Math.PI : 0, 7));
    tracker.addPt(rx, yLine - topH - 4);
    tracker.addPt(rx + rw, yLine);
  }

  // Main number line with arrows
  out.push(`<line x1="${(x0 + 4).toFixed(1)}" y1="${yLine.toFixed(1)}" x2="${(x0 + lineW - 4).toFixed(1)}" y2="${yLine.toFixed(1)}" stroke="#000" stroke-width="1.5"/>`);
  out.push(arrowHeadQ02N(x0 + 2, yLine, Math.PI, 7));
  out.push(arrowHeadQ02N(x0 + lineW - 2, yLine, 0, 7));
  tracker.addPt(x0, yLine - 6);
  tracker.addPt(x0 + lineW, yLine + 6);

  if (spec.axisLabel) {
    const lbl = renderMathTextQ02N(spec.axisLabel, x0 + lineW - 2, yLine + 16, { fontSize });
    out.push(lbl.svg);
    tracker.addRect(lbl.x1, lbl.y1, lbl.x2, lbl.y2);
  }

  // Ticks
  const drawnTickVals = new Set();
  if (Array.isArray(spec.ticks)) {
    for (const t of spec.ticks) {
      const val = typeof t === 'number' ? t : t.val;
      const label = typeof t === 'number' ? String(t) : t.label;
      if (!isFiniteNumQ02N(val)) throw new Error('drawNumberLineQ02N: invalid tick val');
      const tx = mapX(val);
      out.push(`<line x1="${tx.toFixed(1)}" y1="${(yLine - 4).toFixed(1)}" x2="${tx.toFixed(1)}" y2="${(yLine + 4).toFixed(1)}" stroke="#000" stroke-width="1.3"/>`);
      const lbl = renderMathTextQ02N(label, tx, yLine + 17, { fontSize });
      out.push(lbl.svg);
      tracker.addRect(lbl.x1, lbl.y1, lbl.x2, lbl.y2);
      drawnTickVals.add(val);
    }
  }

  // Interval boundary circle & label
  if (spec.interval) {
    const iv = spec.interval;
    const bx = mapX(iv.val);
    out.push(`<circle cx="${bx.toFixed(1)}" cy="${yLine.toFixed(1)}" r="4" fill="${iv.inclusive ? '#000' : '#fff'}" stroke="#000" stroke-width="1.5"/>`);
    if (!drawnTickVals.has(iv.val)) {
      const bLabel = iv.label != null ? iv.label : String(iv.val);
      const lbl = renderMathTextQ02N(bLabel, bx, yLine + 17, { fontSize });
      out.push(lbl.svg);
      tracker.addRect(lbl.x1, lbl.y1, lbl.x2, lbl.y2);
    }
  }

  // Points
  if (Array.isArray(spec.points)) {
    for (const pt of spec.points) {
      if (!isFiniteNumQ02N(pt.val)) throw new Error('drawNumberLineQ02N: invalid point val');
      const px = mapX(pt.val);
      out.push(`<circle cx="${px.toFixed(1)}" cy="${yLine.toFixed(1)}" r="3.6" fill="#000"/>`);
      if (pt.label != null) {
        const lx = px + (pt.dx || 0);
        const ly = yLine + 18 + (pt.dy || 0);
        const lbl = renderMathTextQ02N(pt.label, lx, ly, { fontSize });
        out.push(lbl.svg);
        tracker.addRect(lbl.x1, lbl.y1, lbl.x2, lbl.y2);
      }
    }
  }

  return out.join('');
}

const NEW_TOOLS = {
  drawNumberLineQ02N: function (input) {
    if (!input || typeof input !== 'object') throw new Error('drawNumberLineQ02N: input required');
    const tracker = makeBBoxTrackerQ02N();
    const parts = [];

    if (Array.isArray(input.choices) && input.choices.length > 0) {
      const cols = input.cols === 3 ? 3 : 1;
      const defaultMarks = ['①', '②', '③', '④', '⑤'];
      if (cols === 3) {
        const totalW = 420;
        const padX = 6;
        const gapX = 6;
        const cellW = Math.floor((totalW - 2 * padX - 2 * gapX) / 3);
        const rowH = 74;
        const rows = Math.ceil(input.choices.length / 3);
        const totalH = rows * rowH + 14;
        for (let i = 0; i < input.choices.length; i++) {
          const ch = input.choices[i];
          const c = i % 3;
          const r = Math.floor(i / 3);
          const cx0 = padX + c * (cellW + gapX);
          const cy0 = 8 + r * rowH;
          const mark = ch.choiceLabel || defaultMarks[i] || `(${i + 1})`;
          parts.push(`<text x="${(cx0 + 4).toFixed(1)}" y="${(cy0 + 15).toFixed(1)}" font-size="14" font-family="'Malgun Gothic', sans-serif" fill="#000">${escXmlQ02N(mark)}</text>`);
          parts.push(renderSingleNumberLinePanelQ02N(ch, cx0 + 4, cy0 + 46, cellW - 8, 13, tracker));
        }
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}"><rect x="0" y="0" width="${totalW}" height="${totalH}" fill="#ffffff"/>${parts.join('')}</svg>`;
      } else {
        const w = input.width || 370;
        const rowH = 62;
        for (let i = 0; i < input.choices.length; i++) {
          const ch = input.choices[i];
          const yBase = 16 + i * rowH;
          const mark = ch.choiceLabel || defaultMarks[i] || `(${i + 1})`;
          parts.push(`<text x="14" y="${(yBase + 26).toFixed(1)}" font-size="14" font-family="'Malgun Gothic', sans-serif" fill="#000">${escXmlQ02N(mark)}</text>`);
          tracker.addRect(10, yBase + 10, 32, yBase + 30);
          parts.push(renderSingleNumberLinePanelQ02N(ch, 42, yBase + 28, w - 58, 14, tracker));
        }
        return wrapSvgQ02N(parts.join(''), tracker.get(), 12);
      }
    }

    const w = input.width || 360;
    const lineW = w - 28;
    parts.push(renderSingleNumberLinePanelQ02N(input, 14, 42, lineW, 14, tracker));
    return wrapSvgQ02N(parts.join(''), tracker.get(), 14);
  },

  drawTableFlowQ02N: function (input) {
    if (!input || typeof input !== 'object') throw new Error('drawTableFlowQ02N: input required');
    const mode = input.mode;
    const tracker = makeBBoxTrackerQ02N();
    const parts = [];

    if (mode === 'table' || mode === 'opTable') {
      const rows = input.rows;
      if (!Array.isArray(rows) || rows.length === 0 || !Array.isArray(rows[0])) {
        throw new Error('drawTableFlowQ02N: rows required');
      }
      const nR = rows.length;
      const nC = rows[0].length;
      for (const r of rows) {
        if (!Array.isArray(r) || r.length !== nC) throw new Error('drawTableFlowQ02N: ragged rows');
      }
      const isOp = mode === 'opTable';
      const targetW = input.width || (isOp ? 390 : 350);
      const offX = isOp ? 54 : 16;
      const offY = isOp ? 46 : 16;
      const tableW = targetW - offX - 16;
      const colWidths = Array.isArray(input.colWidths) && input.colWidths.length === nC
        ? input.colWidths
        : Array(nC).fill(tableW / nC);
      const rowH = input.rowHeight || 42;
      const totalTableW = colWidths.reduce((a, b) => a + b, 0);
      const totalTableH = nR * rowH;

      const shadedSet = new Set();
      if (Array.isArray(input.shadedCells)) {
        for (const [r, c] of input.shadedCells) shadedSet.add(`${r},${c}`);
      }
      if (isOp) {
        const sRows = input.shadedRows || [nR - 1];
        const sCols = input.shadedCols || [nC - 1];
        for (const r of sRows) for (let c = 0; c < nC; c++) shadedSet.add(`${r},${c}`);
        for (const c of sCols) for (let r = 0; r < nR; r++) shadedSet.add(`${r},${c}`);
      }

      // Draw cell fills
      let curY = offY;
      for (let r = 0; r < nR; r++) {
        let curX = offX;
        for (let c = 0; c < nC; c++) {
          if (shadedSet.has(`${r},${c}`)) {
            parts.push(`<rect x="${curX.toFixed(1)}" y="${curY.toFixed(1)}" width="${colWidths[c].toFixed(1)}" height="${rowH}" fill="#e6e6e6"/>`);
          }
          curX += colWidths[c];
        }
        curY += rowH;
      }

      // Grid lines
      const thickH = !isOp && input.thickOuterH !== false;
      for (let r = 0; r <= nR; r++) {
        const y = offY + r * rowH;
        const sw = (thickH && (r === 0 || r === nR)) ? 2.0 : 1.1;
        parts.push(`<line x1="${offX.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(offX + totalTableW).toFixed(1)}" y2="${y.toFixed(1)}" stroke="#000" stroke-width="${sw}"/>`);
      }
      let curX = offX;
      for (let c = 0; c <= nC; c++) {
        if (!(thickH && (c === 0 || c === nC))) {
          parts.push(`<line x1="${curX.toFixed(1)}" y1="${offY.toFixed(1)}" x2="${curX.toFixed(1)}" y2="${(offY + totalTableH).toFixed(1)}" stroke="#000" stroke-width="1.1"/>`);
        }
        if (c < nC) curX += colWidths[c];
      }
      tracker.addRect(offX, offY, offX + totalTableW, offY + totalTableH);

      // Cell text
      curY = offY;
      for (let r = 0; r < nR; r++) {
        curX = offX;
        for (let c = 0; c < nC; c++) {
          const val = rows[r][c];
          if (val !== '' && val != null) {
            const cell = renderMathTextQ02N(val, curX + colWidths[c] / 2, curY + rowH / 2, { fontSize: 14 });
            parts.push(cell.svg);
          }
          curX += colWidths[c];
        }
        curY += rowH;
      }

      // Op arrows for opTable
      if (isOp) {
        const topOp = input.topOp || '+';
        const leftOp = input.leftOp || '-';
        const ax1 = offX + 4;
        const ax2 = offX + totalTableW - colWidths[nC - 1] * 0.45;
        const ay = offY - 22;
        parts.push(`<line x1="${ax1.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${ax2.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="#000" stroke-width="1.6"/>`);
        parts.push(arrowHeadQ02N(ax2 + 2, ay, 0, 7));
        const amx = (ax1 + ax2) / 2;
        parts.push(`<circle cx="${amx.toFixed(1)}" cy="${ay.toFixed(1)}" r="12" fill="#fff" stroke="#000" stroke-width="1.3"/>`);
        parts.push(renderMathTextQ02N(topOp, amx, ay, { fontSize: 15 }).svg);
        tracker.addRect(ax1, ay - 14, ax2 + 6, ay + 14);

        const lx = offX - 24;
        const ly1 = offY + 4;
        const ly2 = offY + totalTableH - rowH * 0.45;
        parts.push(`<line x1="${lx.toFixed(1)}" y1="${ly1.toFixed(1)}" x2="${lx.toFixed(1)}" y2="${ly2.toFixed(1)}" stroke="#000" stroke-width="1.6"/>`);
        parts.push(arrowHeadQ02N(lx, ly2 + 2, Math.PI / 2, 7));
        const lmy = (ly1 + ly2) / 2;
        parts.push(`<circle cx="${lx.toFixed(1)}" cy="${lmy.toFixed(1)}" r="12" fill="#fff" stroke="#000" stroke-width="1.3"/>`);
        parts.push(renderMathTextQ02N(leftOp, lx, lmy, { fontSize: 15 }).svg);
        tracker.addRect(lx - 14, ly1, lx + 14, ly2 + 6);
      }

      return wrapSvgQ02N(parts.join(''), tracker.get(), 14);
    }

    if (mode === 'numberGrid') {
      const rows = input.rows;
      if (!Array.isArray(rows) || rows.length === 0) throw new Error('drawTableFlowQ02N: rows required');
      const nR = rows.length;
      const nC = rows[0].length;
      const showDots = input.ellipsisRow !== false;
      const colW = 46;
      const rowH = 34;
      const boxW = nC * colW + 36;
      const boxH = (nR + (showDots ? 1 : 0)) * rowH + 24;
      const svgW = Math.max(340, boxW + 40);
      const bx = (svgW - boxW) / 2;
      const by = 14;
      if (input.roundedBox !== false) {
        parts.push(`<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${boxW.toFixed(1)}" height="${boxH.toFixed(1)}" rx="14" ry="14" fill="none" stroke="#000" stroke-width="1.5"/>`);
      }
      for (let r = 0; r < nR; r++) {
        for (let c = 0; c < nC; c++) {
          const cx = bx + 18 + (c + 0.5) * colW;
          const cy = by + 12 + (r + 0.5) * rowH;
          parts.push(renderMathTextQ02N(rows[r][c], cx, cy, { fontSize: 15 }).svg);
        }
      }
      if (showDots) {
        for (let c = 0; c < nC; c++) {
          const cx = bx + 18 + (c + 0.5) * colW;
          const cy = by + 12 + (nR + 0.45) * rowH;
          for (const dy of [-7, 0, 7]) {
            parts.push(`<circle cx="${cx.toFixed(1)}" cy="${(cy + dy).toFixed(1)}" r="1.4" fill="#000"/>`);
          }
        }
      }
      const svgH = boxH + 28;
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${svgW} ${svgH}" width="${svgW}" height="${svgH}"><rect x="0" y="0" width="${svgW}" height="${svgH}" fill="#ffffff"/>${parts.join('')}</svg>`;
    }

    if (mode === 'flowchart') {
      const nodes = input.nodes;
      const ops = input.ops;
      if (!Array.isArray(nodes) || nodes.length < 2 || !Array.isArray(ops) || ops.length !== nodes.length - 1) {
        throw new Error('drawTableFlowQ02N: flowchart requires nodes (len>=2) and ops (len=nodes.length-1)');
      }
      const w = input.width || 390;
      const padX = 24;
      const nodeW = 48;
      const nodeH = 30;
      const arrowLen = (w - 2 * padX - nodes.length * nodeW) / ops.length;
      if (arrowLen < 56) throw new Error('drawTableFlowQ02N: flowchart too narrow for nodes');
      const cy = 64;
      const framePadY = 26;
      let maxTop = cy - nodeH / 2 - 12;

      for (let i = 0; i < nodes.length; i++) {
        const nx = padX + i * (nodeW + arrowLen);
        parts.push(`<rect x="${nx.toFixed(1)}" y="${(cy - nodeH / 2).toFixed(1)}" width="${nodeW}" height="${nodeH}" fill="#fff" stroke="#000" stroke-width="1.1"/>`);
        parts.push(renderMathTextQ02N(nodes[i], nx + nodeW / 2, cy, { fontSize: 13 }).svg);
        if (i < ops.length) {
          const ax1 = nx + nodeW + 5;
          const ax2 = nx + nodeW + arrowLen - 7;
          parts.push(`<line x1="${ax1.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${ax2.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#000" stroke-width="1.3"/>`);
          parts.push(arrowHeadQ02N(ax2 + 2, cy, 0, 6));
          const amx = (ax1 + ax2) / 2;
          const hasFrac = /\(([^()]+)\)\/\(([^()]+)\)/.test(ops[i]);
          const opCy = hasFrac ? cy - 28 : cy - 16;
          const opRes = renderMathTextQ02N(ops[i], amx, opCy, { fontSize: 13 });
          parts.push(opRes.svg);
          if (opRes.y1 < maxTop) maxTop = opRes.y1;
        }
      }

      const fy1 = Math.floor(maxTop - 14);
      const fy2 = Math.ceil(cy + nodeH / 2 + framePadY);
      if (input.frame !== false) {
        parts.unshift(`<rect x="10" y="${fy1}" width="${w - 20}" height="${fy2 - fy1}" fill="none" stroke="#000" stroke-width="1.3"/>`);
      }
      tracker.addRect(10, fy1, w - 10, fy2);
      return wrapSvgQ02N(parts.join(''), tracker.get(), 10);
    }

    throw new Error('drawTableFlowQ02N: unknown mode ' + mode);
  },

  drawAlgFigureQ02N: function (input) {
    if (!input || typeof input !== 'object') throw new Error('drawAlgFigureQ02N: input required');
    const mode = input.mode;
    const tracker = makeBBoxTrackerQ02N();
    const parts = [];

    if (mode === 'matchsticks') {
      const sides = input.sides || 6;
      const count = input.count || 3;
      if ((sides !== 4 && sides !== 6) || count < 1 || count > 8) {
        throw new Error('drawAlgFigureQ02N: matchsticks requires sides 4 or 6, count 1..8');
      }
      const targetW = input.width || 380;
      const showEllipsis = input.ellipsis !== false;
      const availW = targetW - (showEllipsis ? 60 : 30);
      const edges = new Map();
      const addEdge = (x1, y1, x2, y2) => {
        const k1 = `${Math.round(x1 * 10)},${Math.round(y1 * 10)}`;
        const k2 = `${Math.round(x2 * 10)},${Math.round(y2 * 10)}`;
        const key = k1 < k2 ? `${k1}|${k2}` : `${k2}|${k1}`;
        if (!edges.has(key)) edges.set(key, [x1, y1, x2, y2]);
      };

      if (sides === 6) {
        const R = Math.min(54, availW / (count * Math.sqrt(3)));
        const stepX = R * Math.sqrt(3);
        const cy = R + 24;
        for (let k = 0; k < count; k++) {
          const cx = 24 + R * Math.sqrt(3) / 2 + k * stepX;
          const pts = [];
          for (let i = 0; i < 6; i++) {
            const ang = ((-90 + i * 60) * Math.PI) / 180;
            pts.push([cx + R * Math.cos(ang), cy + R * Math.sin(ang)]);
          }
          for (let i = 0; i < 6; i++) {
            const a = pts[i], b = pts[(i + 1) % 6];
            addEdge(a[0], a[1], b[0], b[1]);
          }
        }
      } else {
        const s = Math.min(72, availW / count);
        const y0 = 24;
        for (let k = 0; k < count; k++) {
          const x0 = 24 + k * s;
          addEdge(x0, y0, x0 + s, y0);
          addEdge(x0 + s, y0, x0 + s, y0 + s);
          addEdge(x0 + s, y0 + s, x0, y0 + s);
          addEdge(x0, y0 + s, x0, y0);
        }
      }

      for (const [x1, y1, x2, y2] of edges.values()) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const len = Math.hypot(dx, dy);
        const ux = dx / len;
        const uy = dy / len;
        const nx = -uy;
        const ny = ux;
        const pad = 4;
        const sx1 = x1 + ux * pad;
        const sy1 = y1 + uy * pad;
        const sx2 = x2 - ux * (pad + 6);
        const sy2 = y2 - uy * (pad + 6);
        const hw = 2.0;
        const poly = [
          [sx1 + nx * hw, sy1 + ny * hw],
          [sx2 + nx * hw, sy2 + ny * hw],
          [sx2 - nx * hw, sy2 - ny * hw],
          [sx1 - nx * hw, sy1 - ny * hw]
        ].map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
        parts.push(`<polygon points="${poly}" fill="#ffffff" stroke="#000" stroke-width="1.1"/>`);
        const hx = x2 - ux * (pad + 3);
        const hy = y2 - uy * (pad + 3);
        const angDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
        parts.push(`<ellipse cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" rx="5.2" ry="3.4" transform="rotate(${angDeg.toFixed(1)} ${hx.toFixed(1)} ${hy.toFixed(1)})" fill="#b8b8b8" stroke="#000" stroke-width="1.1"/>`);
        tracker.addPt(x1, y1);
        tracker.addPt(x2, y2);
      }

      if (showEllipsis) {
        const b = tracker.get();
        const ex = b.maxX + 24;
        const ey = (b.minY + b.maxY) / 2;
        for (const dx of [-8, 0, 8]) {
          parts.push(`<circle cx="${(ex + dx).toFixed(1)}" cy="${ey.toFixed(1)}" r="1.8" fill="#000"/>`);
        }
        tracker.addPt(ex + 12, ey);
      }
      return wrapSvgQ02N(parts.join(''), tracker.get(), 16);
    }

    if (mode === 'rectArea') {
      const rw = input.w || 8;
      const rh = input.h || 5;
      if (rw <= 0 || rh <= 0) throw new Error('drawAlgFigureQ02N: invalid rect dimensions');
      const targetW = input.width || 350;
      const pxW = 210;
      const pxH = Math.max(95, Math.min(165, pxW * (rh / rw)));
      const x0 = (targetW - pxW) / 2;
      const y0 = 46;
      parts.push(`<rect x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${pxW.toFixed(1)}" height="${pxH.toFixed(1)}" fill="#dcdcdc" stroke="#000" stroke-width="1.7"/>`);
      tracker.addRect(x0, y0, x0 + pxW, y0 + pxH);
      if (input.areaLabel) {
        const lbl = renderMathTextQ02N(input.areaLabel, x0 + pxW / 2, y0 + pxH / 2, { fontSize: 16 });
        parts.push(lbl.svg);
      }
      if (input.topDim) parts.push(drawDashedDimArcQ02N(x0, y0, x0 + pxW, y0, -28, input.topDim, 14, tracker));
      if (input.bottomDim) parts.push(drawDashedDimArcQ02N(x0, y0 + pxH, x0 + pxW, y0 + pxH, 28, input.bottomDim, 14, tracker));
      if (input.leftDim) parts.push(drawDashedDimArcQ02N(x0, y0, x0, y0 + pxH, 28, input.leftDim, 14, tracker));
      if (input.rightDim) parts.push(drawDashedDimArcQ02N(x0 + pxW, y0, x0 + pxW, y0 + pxH, -28, input.rightDim, 14, tracker));
      return wrapSvgQ02N(parts.join(''), tracker.get(), 18);
    }

    if (mode === 'waterTank') {
      const w = input.w || 6;
      const d = input.d || 4;
      const h = input.h || 9;
      const wr = input.waterRatio == null ? 0.68 : input.waterRatio;
      if (w <= 0 || d <= 0 || h <= 0 || wr <= 0 || wr >= 1) {
        throw new Error('drawAlgFigureQ02N: invalid waterTank params');
      }
      const scale = 175 / Math.max(h, w + d * 0.55);
      const pw = w * scale;
      const ph = h * scale;
      const dx = d * scale * 0.56;
      const dy = d * scale * 0.38;
      const x0 = 90;
      const yBot = 240;
      const yTop = yBot - ph;
      const yW = yBot - ph * wr;

      // Water faces
      parts.push(`<polygon points="${x0},${yBot} ${x0 + pw},${yBot} ${x0 + pw},${yW} ${x0},${yW}" fill="#dcdcdc"/>`);
      parts.push(`<polygon points="${x0 + pw},${yBot} ${x0 + pw + dx},${yBot - dy} ${x0 + pw + dx},${yW - dy} ${x0 + pw},${yW}" fill="#cccccc"/>`);
      parts.push(`<polygon points="${x0},${yW} ${x0 + pw},${yW} ${x0 + pw + dx},${yW - dy} ${x0 + dx},${yW - dy}" fill="#ececec"/>`);

      // Water surface outline
      parts.push(`<polyline points="${x0},${yW} ${x0 + pw},${yW} ${x0 + pw + dx},${yW - dy}" fill="none" stroke="#000" stroke-width="1.2"/>`);
      parts.push(`<polyline points="${x0},${yW} ${x0 + dx},${yW - dy} ${x0 + pw + dx},${yW - dy}" fill="none" stroke="#000" stroke-width="1.0" stroke-dasharray="4,3"/>`);

      // Hidden tank edges
      parts.push(`<line x1="${x0 + dx}" y1="${yTop - dy}" x2="${x0 + dx}" y2="${yBot - dy}" stroke="#000" stroke-width="1.1" stroke-dasharray="4,3"/>`);
      parts.push(`<line x1="${x0}" y1="${yBot}" x2="${x0 + dx}" y2="${yBot - dy}" stroke="#000" stroke-width="1.1" stroke-dasharray="4,3"/>`);
      parts.push(`<line x1="${x0 + dx}" y1="${yBot - dy}" x2="${x0 + pw + dx}" y2="${yBot - dy}" stroke="#000" stroke-width="1.1" stroke-dasharray="4,3"/>`);

      // Visible tank edges
      parts.push(`<rect x="${x0}" y="${yTop}" width="${pw}" height="${ph}" fill="none" stroke="#000" stroke-width="1.6"/>`);
      parts.push(`<polyline points="${x0},${yTop} ${x0 + dx},${yTop - dy} ${x0 + pw + dx},${yTop - dy} ${x0 + pw + dx},${yBot - dy} ${x0 + pw},${yBot}" fill="none" stroke="#000" stroke-width="1.6"/>`);
      parts.push(`<line x1="${x0 + pw}" y1="${yTop}" x2="${x0 + pw + dx}" y2="${yTop - dy}" stroke="#000" stroke-width="1.6"/>`);

      tracker.addRect(x0, yTop - dy, x0 + pw + dx, yBot);
      if (input.wLabel) parts.push(drawDashedDimArcQ02N(x0, yBot, x0 + pw, yBot, 26, input.wLabel, 14, tracker));
      if (input.dLabel) parts.push(drawDashedDimArcQ02N(x0 + pw, yBot, x0 + pw + dx, yBot - dy, 22, input.dLabel, 14, tracker));
      if (input.hLabel) parts.push(drawDashedDimArcQ02N(x0 + pw + dx, yTop - dy, x0 + pw + dx, yBot - dy, -24, input.hLabel, 14, tracker));

      const b = tracker.get();
      const curW = Math.ceil(b.maxX - b.minX + 36);
      const curH = Math.ceil(b.maxY - b.minY + 36);
      const finalW = Math.max(340, curW);
      const padL = Math.floor((finalW - (b.maxX - b.minX)) / 2 - b.minX);
      const padT = Math.floor(18 - b.minY);
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${finalW} ${curH}" width="${finalW}" height="${curH}"><rect x="0" y="0" width="${finalW}" height="${curH}" fill="#ffffff"/><g transform="translate(${padL},${padT})">${parts.join('')}</g></svg>`;
    }

    if (mode === 'pairFigures') {
      const L = input.left;
      const R = input.right;
      if (!L || !R) throw new Error('drawAlgFigureQ02N: pairFigures requires left and right');
      const basePx = 166;
      const triH = 122;
      const apexRatio = L.apexRatio == null ? 0.42 : L.apexRatio;
      const xB = 20;
      const yBase = 152;
      const xC = xB + basePx;
      const xA = xB + basePx * apexRatio;
      const yA = yBase - triH;

      // Left triangle
      parts.push(`<polygon points="${xA.toFixed(1)},${yA.toFixed(1)} ${xB.toFixed(1)},${yBase.toFixed(1)} ${xC.toFixed(1)},${yBase.toFixed(1)}" fill="${L.shade === false ? '#fff' : '#e6e6e6'}" stroke="#000" stroke-width="1.7"/>`);
      parts.push(`<line x1="${xA.toFixed(1)}" y1="${yA.toFixed(1)}" x2="${xA.toFixed(1)}" y2="${yBase.toFixed(1)}" stroke="#000" stroke-width="1.2"/>`);
      parts.push(`<polyline points="${(xA - 9).toFixed(1)},${yBase.toFixed(1)} ${(xA - 9).toFixed(1)},${(yBase - 9).toFixed(1)} ${xA.toFixed(1)},${(yBase - 9).toFixed(1)}" fill="none" stroke="#000" stroke-width="1.1"/>`);
      tracker.addRect(xB, yA, xC, yBase);
      if (L.baseLabel) parts.push(drawDashedDimArcQ02N(xB, yBase, xC, yBase, 26, L.baseLabel, 14, tracker));
      if (L.heightLabel) {
        const cx = xA + 14;
        const cy = (yA + yBase) / 2;
        parts.push(`<path d="M ${xA.toFixed(1)} ${yA.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${xA.toFixed(1)} ${yBase.toFixed(1)}" fill="none" stroke="#000" stroke-width="1.1" stroke-dasharray="4,3"/>`);
        const lbl = renderMathTextQ02N(L.heightLabel, xA + 28, cy + 4, { fontSize: 13 });
        parts.push(lbl.svg);
      }

      // Right rectangle
      const rectW = 104;
      const rectH = 122;
      const rx0 = xC + 34;
      const ry0 = yBase - rectH;
      parts.push(`<rect x="${rx0.toFixed(1)}" y="${ry0.toFixed(1)}" width="${rectW}" height="${rectH}" fill="${R.shade === false ? '#fff' : '#e6e6e6'}" stroke="#000" stroke-width="1.7"/>`);
      tracker.addRect(rx0, ry0, rx0 + rectW, ry0 + rectH);
      if (R.wLabel) parts.push(drawDashedDimArcQ02N(rx0, ry0 + rectH, rx0 + rectW, ry0 + rectH, 26, R.wLabel, 14, tracker));
      if (R.hLabel) parts.push(drawDashedDimArcQ02N(rx0 + rectW, ry0, rx0 + rectW, ry0 + rectH, -26, R.hLabel, 14, tracker));

      return wrapSvgQ02N(parts.join(''), tracker.get(), 16);
    }

    throw new Error('drawAlgFigureQ02N: unknown mode ' + mode);
  }
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


// ===== NEW_TOOLS ===== n_h_num06.js
;(function(){const box={exports:{}};(function(module,exports){
/**
 * 중학교 수와 식·부등식·규칙성·등식의 성질 흑백 SVG 생성기 모음 (Q06N)
 *
 * [도구 1] drawInequalityChoicesQ06N(input)
 * - 5지선다(①~⑤) 부등식 풀이 식과 수직선 해의 범위를 하나의 흑백 SVG에 세로로 배열해 그린다.
 * - input JSON 형식:
 *   {
 *     choices: Array<{
 *       label?: string,                  // 보기 번호 (기본 "①"~"⑤")
 *       expr: string,                    // 수직선 위에 표시할 부등식 풀이 문자열 (예: "x - 3 > 1  →  x > 4")
 *       range: [number, number],         // 수직선 범위 [min, max] (min < max)
 *       ticks: number[],                 // 표시할 눈금 숫자 배열
 *       interval: {
 *         val: number,                   // 경계값
 *         dir: "left" | "right",         // 해의 방향
 *         inclusive: boolean             // 등호 포함 여부 (true: 검은 점, false: 흰 점)
 *       }
 *     }>,
 *     width?: number                     // SVG 너비 (기본 380, 범위 340~420)
 *   }
 * - 입력 예시 (drawInequalityChoicesQ06N):
 *   {
 *     "choices": [
 *       { "label": "①", "expr": "x - 3 > 1 → x > 4", "range": [2.2, 5.8], "ticks": [3, 4, 5], "interval": { "val": 4, "dir": "right", "inclusive": false } }
 *     ]
 *   }
 *
 * [도구 2] drawNumberArrayBoxQ06N(input)
 * - 규칙적으로 나열된 수 배열과 특정 직사각형 묶음(옅은 회색 상자), 말줄임표(···), 마지막 행을 흑백 SVG로 그린다.
 * - input JSON 형식:
 *   {
 *     rows: string[][],                  // 상단 수 배열 행 목록 (모든 행 열 개수 동일)
 *     box?: { r1: number, c1: number, r2: number, c2: number }, // 묶을 영역 (0-indexed 포함 범위)
 *     showEllipsis?: boolean,            // 하단 '···' 표시 여부 (기본 true)
 *     lastRow?: string[],                // 말줄임표 아래 마지막 행 (선택)
 *     width?: number                     // SVG 너비 (기본 380, 범위 340~420)
 *   }
 * - 입력 예시 (drawNumberArrayBoxQ06N):
 *   {
 *     "rows": [["1","3","5","7","9"],["11","13","15","17","19"],["21","23","25","27","29"],["31","33","35","37","39"]],
 *     "box": { "r1": 1, "c1": 1, "r2": 3, "c2": 3 },
 *     "showEllipsis": true,
 *     "lastRow": ["91","93","95","97","99"]
 *   }
 *
 * [도구 3] drawBalanceScaleQ06N(input)
 * - 흰 공과 검은 공이 올라가 평형을 이루고 있는 윗접시 저울과 하단 풀이 과정 상자(선택)를 흑백 SVG로 그린다.
 * - input JSON 형식:
 *   {
 *     left: { white: number, black: number },  // 왼쪽 접시의 흰 공, 검은 공 개수 (정수 >= 0)
 *     right: { white: number, black: number }, // 오른쪽 접시의 흰 공, 검은 공 개수 (정수 >= 0)
 *     steps?: string[],                        // 하단 상자에 넣을 과정 문장 배열 (선택)
 *     width?: number                           // SVG 너비 (기본 380, 범위 340~420)
 *   }
 * - 입력 예시 (drawBalanceScaleQ06N):
 *   {
 *     "left": { "white": 6, "black": 1 },
 *     "right": { "white": 3, "black": 5 },
 *     "steps": ["❶ 양쪽 접시에서 흰 공을 a개씩 덜어 낸다.", "❷ 양쪽 접시에서 검은 공을 b개씩 덜어 낸다.", "❸ 흰 공 3개의 무게가 c g이므로 흰 공 1개의 무게는 d g이다."]
 *   }
 */

function escQ06N(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmtQ06N(n) {
  return Number(n.toFixed(2));
}

function formatMathTextQ06N(str) {
  // Variables a, b, c, d, x, y rendered italic serif; numbers/symbols upright
  return escQ06N(str).replace(/\b([abcdxy])\b/g, '<tspan font-style="italic">$1</tspan>');
}

function buildBallRowsQ06N(whiteCount, blackCount) {
  const total = whiteCount + blackCount;
  if (total === 0) return [];
  // Build pyramid-like rows from bottom to top, placing white balls first (lower), black balls on top
  const pool = [];
  for (let i = 0; i < whiteCount; i++) pool.push("W");
  for (let i = 0; i < blackCount; i++) pool.push("B");

  const rowSizes = [];
  if (total <= 3) rowSizes.push(total);
  else if (total === 4) rowSizes.push(3, 1);
  else if (total === 5) rowSizes.push(3, 2);
  else if (total === 6) rowSizes.push(3, 2, 1);
  else if (total === 7) rowSizes.push(3, 3, 1);
  else if (total === 8) rowSizes.push(3, 3, 2);
  else if (total === 9) rowSizes.push(4, 3, 2);
  else {
    let rem = total;
    let base = 4;
    while (rem > 0) {
      const take = Math.min(rem, Math.max(1, base));
      rowSizes.push(take);
      rem -= take;
      if (base > 2) base--;
    }
  }

  const rows = [];
  let idx = 0;
  for (let r = 0; r < rowSizes.length; r++) {
    const sz = rowSizes[r];
    rows.push(pool.slice(idx, idx + sz));
    idx += sz;
  }
  return rows;
}

const NEW_TOOLS = {
  drawInequalityChoicesQ06N: function (input) {
    if (!input || !Array.isArray(input.choices) || input.choices.length === 0) {
      throw new Error("drawInequalityChoicesQ06N: choices must be a non-empty array");
    }
    const W = Math.max(340, Math.min(420, Number(input.width) || 380));
    const defaultLabels = ["①", "②", "③", "④", "⑤"];
    const rowH = 74;
    const padTop = 14;
    const padBottom = 10;
    const lineLeft = 58;
    const lineRight = W - 26;
    const lineW = lineRight - lineLeft;
    const parts = [];

    for (let i = 0; i < input.choices.length; i++) {
      const ch = input.choices[i];
      if (!ch || !Array.isArray(ch.range) || ch.range.length !== 2 || !(ch.range[0] < ch.range[1])) {
        throw new Error("drawInequalityChoicesQ06N: invalid range at choice " + i);
      }
      if (!ch.interval || typeof ch.interval.val !== "number" || (ch.interval.dir !== "left" && ch.interval.dir !== "right")) {
        throw new Error("drawInequalityChoicesQ06N: invalid interval at choice " + i);
      }
      const lbl = ch.label || defaultLabels[i] || String(i + 1);
      const yTop = padTop + i * rowH;
      const yExpr = yTop + 14;
      const yLine = yTop + 48;
      const bandH = 18;
      const [rMin, rMax] = ch.range;
      const mapX = (v) => lineLeft + ((v - rMin) / (rMax - rMin)) * lineW;

      parts.push(
        `<text x="18" y="${fmtQ06N(yExpr)}" font-family="'Malgun Gothic', sans-serif" font-size="14" fill="#111">${escQ06N(lbl)}</text>`
      );
      if (ch.expr) {
        parts.push(
          `<text x="48" y="${fmtQ06N(yExpr)}" font-family="'Times New Roman', serif" font-size="14" fill="#111">${formatMathTextQ06N(ch.expr)}</text>`
        );
      }

      const vx = mapX(ch.interval.val);
      const isRight = ch.interval.dir === "right";
      const rx = isRight ? vx : lineLeft + 4;
      const rw = isRight ? lineRight - 4 - vx : vx - (lineLeft + 4);
      if (rw > 0) {
        parts.push(
          `<rect x="${fmtQ06N(rx)}" y="${fmtQ06N(yLine - bandH)}" width="${fmtQ06N(rw)}" height="${bandH}" fill="#dcdcdc" stroke="none"/>`
        );
      }

      // Main number line with arrows
      parts.push(
        `<line x1="${lineLeft}" y1="${yLine}" x2="${lineRight}" y2="${yLine}" stroke="#111" stroke-width="1.4"/>`
      );
      parts.push(
        `<polygon points="${lineLeft - 2},${yLine} ${lineLeft + 6},${yLine - 3.5} ${lineLeft + 6},${yLine + 3.5}" fill="#111"/>`
      );
      parts.push(
        `<polygon points="${lineRight + 2},${yLine} ${lineRight - 6},${yLine - 3.5} ${lineRight - 6},${yLine + 3.5}" fill="#111"/>`
      );

      // Interval ray top line & arrow
      const rayEnd = isRight ? lineRight - 2 : lineLeft + 2;
      parts.push(
        `<polyline points="${fmtQ06N(vx)},${yLine} ${fmtQ06N(vx)},${yLine - bandH} ${fmtQ06N(rayEnd)},${yLine - bandH}" fill="none" stroke="#111" stroke-width="1.6"/>`
      );
      if (isRight) {
        parts.push(
          `<polygon points="${lineRight + 2},${yLine - bandH} ${lineRight - 6},${yLine - bandH - 3.5} ${lineRight - 6},${yLine - bandH + 3.5}" fill="#111"/>`
        );
      } else {
        parts.push(
          `<polygon points="${lineLeft - 2},${yLine - bandH} ${lineLeft + 6},${yLine - bandH - 3.5} ${lineLeft + 6},${yLine - bandH + 3.5}" fill="#111"/>`
        );
      }

      // Ticks
      const ticks = Array.isArray(ch.ticks) ? ch.ticks : [ch.interval.val];
      for (let t = 0; t < ticks.length; t++) {
        const tv = ticks[t];
        const tx = mapX(tv);
        parts.push(
          `<line x1="${fmtQ06N(tx)}" y1="${yLine - 3.5}" x2="${fmtQ06N(tx)}" y2="${yLine + 3.5}" stroke="#111" stroke-width="1.2"/>`
        );
        parts.push(
          `<text x="${fmtQ06N(tx)}" y="${yLine + 17}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="13" fill="#111">${escQ06N(tv)}</text>`
        );
      }

      // Endpoint dot
      parts.push(
        `<circle cx="${fmtQ06N(vx)}" cy="${yLine}" r="3.6" fill="${ch.interval.inclusive ? "#111" : "#fff"}" stroke="#111" stroke-width="1.4"/>`
      );
    }

    const totalH = padTop + input.choices.length * rowH + padBottom;
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${totalH}" viewBox="0 0 ${W} ${totalH}" style="background:#fff">` +
      parts.join("") +
      `</svg>`
    );
  },

  drawNumberArrayBoxQ06N: function (input) {
    if (!input || !Array.isArray(input.rows) || input.rows.length === 0) {
      throw new Error("drawNumberArrayBoxQ06N: rows must be a non-empty 2D array");
    }
    const rows = input.rows;
    const cols = rows[0].length;
    if (cols === 0) throw new Error("drawNumberArrayBoxQ06N: rows cannot be empty");
    for (let r = 0; r < rows.length; r++) {
      if (!Array.isArray(rows[r]) || rows[r].length !== cols) {
        throw new Error("drawNumberArrayBoxQ06N: all rows must have the same column count");
      }
    }

    const W = Math.max(340, Math.min(420, Number(input.width) || 380));
    const padX = 24;
    const padY = 20;
    const cellW = (W - padX * 2) / cols;
    const cellH = 34;
    const parts = [];

    if (input.box) {
      const { r1, c1, r2, c2 } = input.box;
      if (r1 < 0 || c1 < 0 || r2 >= rows.length || c2 >= cols || r1 > r2 || c1 > c2) {
        throw new Error("drawNumberArrayBoxQ06N: invalid box bounds");
      }
      const bx = padX + c1 * cellW;
      const by = padY + r1 * cellH;
      const bw = (c2 - c1 + 1) * cellW;
      const bh = (r2 - r1 + 1) * cellH;
      parts.push(
        `<rect x="${fmtQ06N(bx)}" y="${fmtQ06N(by)}" width="${fmtQ06N(bw)}" height="${fmtQ06N(bh)}" fill="#e2e2e2" stroke="#222" stroke-width="1.6"/>`
      );
    }

    for (let r = 0; r < rows.length; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = padX + (c + 0.5) * cellW;
        const cy = padY + (r + 0.5) * cellH + 5;
        parts.push(
          `<text x="${fmtQ06N(cx)}" y="${fmtQ06N(cy)}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="14" fill="#111">${escQ06N(rows[r][c])}</text>`
        );
      }
    }

    let curY = padY + rows.length * cellH;
    if (input.showEllipsis !== false) {
      parts.push(
        `<text x="${fmtQ06N(W / 2)}" y="${fmtQ06N(curY + 20)}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="16" letter-spacing="3" fill="#111">···</text>`
      );
      curY += 30;
    }

    if (Array.isArray(input.lastRow) && input.lastRow.length > 0) {
      for (let c = 0; c < Math.min(cols, input.lastRow.length); c++) {
        const cx = padX + (c + 0.5) * cellW;
        const cy = curY + 22;
        parts.push(
          `<text x="${fmtQ06N(cx)}" y="${fmtQ06N(cy)}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="14" fill="#111">${escQ06N(input.lastRow[c])}</text>`
        );
      }
      curY += 34;
    }

    const totalH = Math.round(curY + 14);
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${totalH}" viewBox="0 0 ${W} ${totalH}" style="background:#fff">` +
      parts.join("") +
      `</svg>`
    );
  },

  drawBalanceScaleQ06N: function (input) {
    if (!input || !input.left || !input.right) {
      throw new Error("drawBalanceScaleQ06N: left and right ball counts are required");
    }
    const lw = Number(input.left.white) || 0;
    const lb = Number(input.left.black) || 0;
    const rw = Number(input.right.white) || 0;
    const rb = Number(input.right.black) || 0;
    if (lw < 0 || lb < 0 || rw < 0 || rb < 0 || !Number.isInteger(lw) || !Number.isInteger(lb) || !Number.isInteger(rw) || !Number.isInteger(rb)) {
      throw new Error("drawBalanceScaleQ06N: ball counts must be non-negative integers");
    }

    const W = Math.max(340, Math.min(420, Number(input.width) || 380));
    const cx = W / 2;
    const leftPanX = cx - 96;
    const rightPanX = cx + 96;
    const panY = 112;
    const panRx = 54;
    const ballR = 13;
    const parts = [];

    // Draw balls on a pan
    const drawPanBalls = (centerX, whiteCnt, blackCnt) => {
      const rows = buildBallRowsQ06N(whiteCnt, blackCnt);
      for (let r = 0; r < rows.length; r++) {
        const row = rows[r];
        const y = panY - ballR - r * (ballR * 1.72);
        const startX = centerX - ((row.length - 1) * (ballR * 2.02)) / 2;
        for (let i = 0; i < row.length; i++) {
          const x = startX + i * (ballR * 2.02);
          const isBlack = row[i] === "B";
          parts.push(
            `<circle cx="${fmtQ06N(x)}" cy="${fmtQ06N(y)}" r="${ballR}" fill="${isBlack ? "#444" : "#f6f6f6"}" stroke="#111" stroke-width="1.4"/>`
          );
          if (isBlack) {
            parts.push(
              `<path d="M${fmtQ06N(x - 6)} ${fmtQ06N(y - 5)} A6 6 0 0 1 ${fmtQ06N(x + 2)} ${fmtQ06N(y - 8)}" fill="none" stroke="#ddd" stroke-width="1.4" stroke-linecap="round"/>`
            );
          } else {
            parts.push(
              `<path d="M${fmtQ06N(x - 7)} ${fmtQ06N(y + 4)} A8 8 0 0 0 ${fmtQ06N(x + 6)} ${fmtQ06N(y + 5)}" fill="none" stroke="#bbb" stroke-width="1.2" stroke-linecap="round"/>`
            );
          }
        }
      }
    };

    // Pans
    const drawPan = (px) => {
      parts.push(
        `<ellipse cx="${fmtQ06N(px)}" cy="${panY}" rx="${panRx}" ry="11" fill="#fff" stroke="#111" stroke-width="1.5"/>`
      );
      parts.push(
        `<path d="M${fmtQ06N(px - panRx)} ${panY} Q${fmtQ06N(px)} ${panY + 20} ${fmtQ06N(px + panRx)} ${panY}" fill="#e0e0e0" stroke="#111" stroke-width="1.5"/>`
      );
    };

    drawPan(leftPanX);
    drawPan(rightPanX);
    drawPanBalls(leftPanX, lw, lb);
    drawPanBalls(rightPanX, rw, rb);

    // Beam & fulcrum
    const beamY = panY + 28;
    parts.push(
      `<polyline points="${fmtQ06N(leftPanX)},${panY + 10} ${fmtQ06N(leftPanX)},${beamY} ${fmtQ06N(rightPanX)},${beamY} ${fmtQ06N(rightPanX)},${panY + 10}" fill="none" stroke="#222" stroke-width="2" stroke-linejoin="round"/>`
    );
    parts.push(
      `<polygon points="${fmtQ06N(cx)},${beamY - 12} ${fmtQ06N(cx - 24)},${beamY + 28} ${fmtQ06N(cx + 24)},${beamY + 28}" fill="#fff" stroke="#111" stroke-width="1.5"/>`
    );
    parts.push(
      `<polygon points="${fmtQ06N(cx - 24)},${beamY + 28} ${fmtQ06N(cx + 24)},${beamY + 28} ${fmtQ06N(cx + 30)},${beamY + 42} ${fmtQ06N(cx - 30)},${beamY + 42}" fill="#dcdcdc" stroke="#111" stroke-width="1.5"/>`
    );
    parts.push(
      `<circle cx="${fmtQ06N(cx)}" cy="${beamY}" r="3" fill="#111"/>`
    );

    let curY = beamY + 56;

    // Optional steps box
    if (Array.isArray(input.steps) && input.steps.length > 0) {
      const boxX = 16;
      const boxW = W - 32;
      const lineH = 24;
      const boxH = 18 + input.steps.length * lineH;
      parts.push(
        `<rect x="${boxX}" y="${curY}" width="${boxW}" height="${boxH}" fill="#fff" stroke="#222" stroke-width="1.2"/>`
      );
      for (let i = 0; i < input.steps.length; i++) {
        parts.push(
          `<text x="${boxX + 12}" y="${curY + 22 + i * lineH}" font-family="'Malgun Gothic', sans-serif" font-size="13" fill="#111">${formatMathTextQ06N(input.steps[i])}</text>`
        );
      }
      curY += boxH + 14;
    }

    const totalH = Math.round(curY);
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${totalH}" viewBox="0 0 ${W} ${totalH}" style="background:#fff">` +
      parts.join("") +
      `</svg>`
    );
  }
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


// ===== NEW_TOOLS ===== n_h_num12.js
;(function(){const box={exports:{}};(function(module,exports){
/**
 * 중학교 수학 수와 식 단원 범용 흑백 SVG 생성기 모음 (Q12N)
 *
 * [도구 1] drawNumberLineSceneQ12N(input)
 * - 모눈종이 위 선분·컴퍼스 원호(무리수 작도) 또는 수직선 위 정수 덧셈·뺄셈 이동 화살표를 흑백 SVG로 그린다.
 * - input JSON 형식:
 *   {
 *     range: [number, number],           // 수직선 범위 [min, max] (필수, min < max)
 *     step?: number,                     // 눈금 간격 (기본 1)
 *     ticks?: number[],                  // 표시할 눈금 값 배열 (생략 시 정수 눈금)
 *     showTickLabels?: boolean,          // 눈금 숫자 표시 여부 (기본 true)
 *     width?: number,                    // 목표 SVG 너비 (기본 390, 340~420)
 *     grid?: { xMin: number, xMax: number, yMin?: number, yMax: number },
 *     segments?: Array<{ from: [number, number], to: [number, number], dashed?: boolean }>,
 *     compassArcs?: Array<{
 *       center: [number, number],        // 원호 중심 [cx, cy]
 *       from: [number, number],          // 원호 시작점 [fx, fy] (반지름 자동 계산)
 *       dir: "left" | "right",           // 수직선 교점 방향
 *       dashed?: boolean,                // 점선 여부 (기본 true)
 *       targetLabel?: string,            // 교점 위 이름표 (예: "P")
 *       targetBelowLabel?: string        // 교점 아래 수식 (예: "3 + √13")
 *     }>,
 *     pointLabels?: Array<{ at: [number, number], text: string, dx?: number, dy?: number }>,
 *     moveArrows?: Array<{
 *       from: number,                    // 시작 수직선 값
 *       to: number,                      // 도착 수직선 값
 *       level: number                    // 화살표 높이 단계 (1, 2, ...)
 *     }>
 *   }
 * - 입력 예시 (drawNumberLineSceneQ12N):
 *   {
 *     "range": [-5, 6],
 *     "step": 1,
 *     "moveArrows": [
 *       { "from": 0, "to": -2, "level": 1 },
 *       { "from": -2, "to": 4, "level": 2 }
 *     ]
 *   }
 *
 * [도구 2] drawAlgebraFigureQ12N(input)
 * - 문자와 식·인수분해·최대공약수 단원의 4가지 평면도형(귀퉁이 잘린 정사각형과 직사각형 쌍,
 *   일정 간격 나무 심기 격자 공원, 십자/경사 길이 뚫린 직사각형 땅, 세 동심 정사각형)을 FIGSTYLE 장면 도구로 그린다.
 * - input JSON 형식:
 *   1) mode === "cutSquarePair":
 *      { mode: "cutSquarePair", side: number, cut: number, sideLabel: string, cutLabel: string,
 *        rectW: number, rectH: number, rectHLabel: string, nameA?: string, nameB?: string }
 *   2) mode === "treeGrid":
 *      { mode: "treeGrid", width: number, height: number, wLabel: string, hLabel: string }
 *   3) mode === "roadRect":
 *      { mode: "roadRect", w: number, h: number, roadH: number, roadW: number, slant?: number,
 *        wLabel: string, hLabel: string, roadHLabel: string, roadWLabel: string }
 *   4) mode === "concentricSquares":
 *      { mode: "concentricSquares", innerSide: number, gap: number, gapLabel: string }
 * - 입력 예시 (drawAlgebraFigureQ12N):
 *   {
 *     "mode": "roadRect",
 *     "w": 16, "h": 11, "roadH": 2.4, "roadW": 3.2, "slant": 2.5,
 *     "wLabel": "x", "hLabel": "y", "roadHLabel": "3", "roadWLabel": "4"
 *   }
 *
 * [도구 3] drawPouchBallsQ12N(input)
 * - 숫자가 적힌 공들이 들어 있는 주머니를 흑백 SVG로 그린다.
 * - input JSON 형식:
 *   {
 *     balls: Array<number | string>,     // 주머니 안 공에 적힐 숫자/문자 배열 (1~15개)
 *     width?: number                     // 목표 SVG 너비 (기본 340, 340~420)
 *   }
 * - 입력 예시 (drawPouchBallsQ12N):
 *   { "balls": [2, 2, 2, 3, 3, 5, 5, 5] }
 */

function _q12nNum(v, name) {
  if (typeof v !== 'number' || !isFinite(v)) {
    throw new Error('Invalid number: ' + name);
  }
  return v;
}

function _q12nArrowHead(x, y, angRad, size) {
  const s = size || 7;
  const a1 = angRad + Math.PI * 0.82;
  const a2 = angRad - Math.PI * 0.82;
  const x1 = x + s * Math.cos(a1);
  const y1 = y + s * Math.sin(a1);
  const x2 = x + s * Math.cos(a2);
  const y2 = y + s * Math.sin(a2);
  return '<polygon points="' + x.toFixed(1) + ',' + y.toFixed(1) + ' ' +
    x1.toFixed(1) + ',' + y1.toFixed(1) + ' ' +
    x2.toFixed(1) + ',' + y2.toFixed(1) + '" fill="#000000"/>';
}

function _q12nTreeIcon(cx, baseY) {
  return '<g>' +
    '<rect x="' + (cx - 1.8).toFixed(1) + '" y="' + (baseY - 7).toFixed(1) + '" width="3.6" height="7" fill="#ffffff" stroke="#000000" stroke-width="1"/>' +
    '<path d="M ' + (cx - 6.5).toFixed(1) + ' ' + (baseY - 7).toFixed(1) +
    ' C ' + (cx - 8).toFixed(1) + ' ' + (baseY - 12).toFixed(1) + ', ' + (cx - 4).toFixed(1) + ' ' + (baseY - 17).toFixed(1) + ', ' + cx.toFixed(1) + ' ' + (baseY - 17.5).toFixed(1) +
    ' C ' + (cx + 4).toFixed(1) + ' ' + (baseY - 17).toFixed(1) + ', ' + (cx + 8).toFixed(1) + ' ' + (baseY - 12).toFixed(1) + ', ' + (cx + 6.5).toFixed(1) + ' ' + (baseY - 7).toFixed(1) + ' Z"' +
    ' fill="#e5e5e5" stroke="#000000" stroke-width="1"/>' +
    '</g>';
}

const NEW_TOOLS = {
  drawNumberLineSceneQ12N: function (input) {
    if (!input || !Array.isArray(input.range) || input.range.length !== 2) {
      throw new Error('drawNumberLineSceneQ12N: range [min, max] is required');
    }
    const minV = _q12nNum(input.range[0], 'range[0]');
    const maxV = _q12nNum(input.range[1], 'range[1]');
    if (minV >= maxV) throw new Error('drawNumberLineSceneQ12N: range[0] must be < range[1]');

    const targetW = Math.max(340, Math.min(420, input.width || 390));
    const padL = 24, padR = 24;
    const u = (targetW - padL - padR) / (maxV - minV);
    const toX = function (vx) { return padL + (vx - minV) * u; };

    let topSpace = 34;
    if (input.grid) {
      const gyMin = input.grid.yMin || 0;
      const gyMax = _q12nNum(input.grid.yMax, 'grid.yMax');
      if (gyMax <= gyMin) throw new Error('drawNumberLineSceneQ12N: grid.yMax must be > yMin');
      topSpace = Math.max(topSpace, (gyMax - gyMin) * u + 28);
    }
    if (Array.isArray(input.moveArrows) && input.moveArrows.length > 0) {
      let maxL = 1;
      for (let i = 0; i < input.moveArrows.length; i++) {
        maxL = Math.max(maxL, input.moveArrows[i].level || 1);
      }
      topSpace = Math.max(topSpace, maxL * 26 + 24);
    }

    const baseY = topSpace;
    const toY = function (vy) { return baseY - vy * u; };
    const bottomSpace = 36;
    const totalH = Math.round(baseY + bottomSpace);

    const out = [];
    out.push('<rect x="0" y="0" width="' + targetW + '" height="' + totalH + '" fill="#ffffff"/>');

    if (input.grid) {
      const gxMin = _q12nNum(input.grid.xMin, 'grid.xMin');
      const gxMax = _q12nNum(input.grid.xMax, 'grid.xMax');
      const gyMin = input.grid.yMin || 0;
      const gyMax = _q12nNum(input.grid.yMax, 'grid.yMax');
      for (let gx = gxMin; gx <= gxMax; gx++) {
        const px = toX(gx);
        out.push('<line x1="' + px.toFixed(1) + '" y1="' + toY(gyMin).toFixed(1) +
          '" x2="' + px.toFixed(1) + '" y2="' + toY(gyMax).toFixed(1) +
          '" stroke="#999999" stroke-width="0.75"/>');
      }
      for (let gy = gyMin; gy <= gyMax; gy++) {
        const py = toY(gy);
        out.push('<line x1="' + toX(gxMin).toFixed(1) + '" y1="' + py.toFixed(1) +
          '" x2="' + toX(gxMax).toFixed(1) + '" y2="' + py.toFixed(1) +
          '" stroke="#999999" stroke-width="0.75"/>');
      }
    }

    const axL = padL - 12;
    const axR = targetW - padR + 12;
    out.push('<line x1="' + axL.toFixed(1) + '" y1="' + baseY.toFixed(1) +
      '" x2="' + axR.toFixed(1) + '" y2="' + baseY.toFixed(1) +
      '" stroke="#000000" stroke-width="1.6"/>');
    out.push(_q12nArrowHead(axL - 2, baseY, Math.PI, 8));
    out.push(_q12nArrowHead(axR + 2, baseY, 0, 8));

    const ticks = Array.isArray(input.ticks) ? input.ticks : (function () {
      const arr = [];
      const st = input.step || 1;
      for (let v = Math.ceil(minV / st) * st; v <= maxV + 1e-9; v += st) {
        arr.push(Math.round(v * 1e6) / 1e6);
      }
      return arr;
    })();

    const showTickLabels = input.showTickLabels !== false;
    for (let i = 0; i < ticks.length; i++) {
      const tv = ticks[i];
      const tx = toX(tv);
      out.push('<line x1="' + tx.toFixed(1) + '" y1="' + (baseY - 4.5).toFixed(1) +
        '" x2="' + tx.toFixed(1) + '" y2="' + (baseY + 4.5).toFixed(1) +
        '" stroke="#000000" stroke-width="1.2"/>');
      if (showTickLabels) {
        const lbl = tv < 0 ? '−' + Math.abs(tv) : String(tv);
        out.push(FIGSTYLE.text(lbl, tx, baseY + 20, { fontSize: 13 }));
      }
    }

    if (Array.isArray(input.segments)) {
      for (let i = 0; i < input.segments.length; i++) {
        const seg = input.segments[i];
        const dash = seg.dashed ? ' stroke-dasharray="' + FIGSTYLE.DASH.hidden + '"' : '';
        out.push('<line x1="' + toX(seg.from[0]).toFixed(1) + '" y1="' + toY(seg.from[1]).toFixed(1) +
          '" x2="' + toX(seg.to[0]).toFixed(1) + '" y2="' + toY(seg.to[1]).toFixed(1) +
          '" stroke="#000000" stroke-width="1.8"' + dash + '/>');
      }
    }

    if (Array.isArray(input.compassArcs)) {
      for (let i = 0; i < input.compassArcs.length; i++) {
        const arc = input.compassArcs[i];
        const cx = _q12nNum(arc.center[0], 'arc.center[0]');
        const cy = _q12nNum(arc.center[1], 'arc.center[1]');
        const fx = _q12nNum(arc.from[0], 'arc.from[0]');
        const fy = _q12nNum(arc.from[1], 'arc.from[1]');
        const r = Math.hypot(fx - cx, fy - cy);
        if (r <= 0) throw new Error('drawNumberLineSceneQ12N: compassArc radius must be > 0');
        const dir = arc.dir === 'right' ? 1 : -1;
        const tx = cx + dir * r;
        const R = r * u;
        const sweep = dir === 1 ? 1 : 0;
        const dash = arc.dashed === false ? '' : ' stroke-dasharray="' + FIGSTYLE.DASH.hidden + '"';
        out.push('<path d="M ' + toX(fx).toFixed(1) + ' ' + toY(fy).toFixed(1) +
          ' A ' + R.toFixed(1) + ' ' + R.toFixed(1) + ' 0 0 ' + sweep + ' ' +
          toX(tx).toFixed(1) + ' ' + baseY.toFixed(1) + '" fill="none" stroke="#000000" stroke-width="1.2"' + dash + '/>');
        out.push(_q12nArrowHead(toX(tx), baseY - 3, Math.PI / 2, 6.5));
        out.push('<circle cx="' + toX(tx).toFixed(1) + '" cy="' + baseY.toFixed(1) + '" r="3.2" fill="#000000"/>');
        if (arc.targetLabel) {
          const lx = toX(tx) + (dir === 1 ? 12 : -12);
          out.push(FIGSTYLE.text(arc.targetLabel, lx, baseY - 8, { fontSize: 14, italic: true }));
        }
        if (arc.targetBelowLabel) {
          out.push(FIGSTYLE.text(arc.targetBelowLabel, toX(tx), baseY + 22, { fontSize: 13 }));
        }
      }
    }

    if (Array.isArray(input.pointLabels)) {
      for (let i = 0; i < input.pointLabels.length; i++) {
        const pl = input.pointLabels[i];
        out.push(FIGSTYLE.text(pl.text, toX(pl.at[0]) + (pl.dx || 0), toY(pl.at[1]) + (pl.dy || 0), {
          fontSize: 14,
          italic: true
        }));
      }
    }

    if (Array.isArray(input.moveArrows) && input.moveArrows.length > 0) {
      const guideMax = {};
      for (let i = 0; i < input.moveArrows.length; i++) {
        const ma = input.moveArrows[i];
        const lv = ma.level || 1;
        const k1 = String(ma.from), k2 = String(ma.to);
        guideMax[k1] = Math.max(guideMax[k1] || 0, lv);
        guideMax[k2] = Math.max(guideMax[k2] || 0, lv);
      }
      const keys = Object.keys(guideMax);
      for (let i = 0; i < keys.length; i++) {
        const vx = parseFloat(keys[i]);
        const gx = toX(vx);
        const topY = baseY - guideMax[keys[i]] * 24 - 10;
        out.push('<line x1="' + gx.toFixed(1) + '" y1="' + (baseY - 4.5).toFixed(1) +
          '" x2="' + gx.toFixed(1) + '" y2="' + topY.toFixed(1) +
          '" stroke="#000000" stroke-width="1.1"/>');
      }
      for (let i = 0; i < input.moveArrows.length; i++) {
        const ma = input.moveArrows[i];
        const y = baseY - (ma.level || 1) * 24;
        const x1 = toX(ma.from);
        const x2 = toX(ma.to);
        const dir = x2 >= x1 ? 1 : -1;
        const tipX = x2 - dir * 1.5;
        out.push('<line x1="' + x1.toFixed(1) + '" y1="' + y.toFixed(1) +
          '" x2="' + (tipX - dir * 5).toFixed(1) + '" y2="' + y.toFixed(1) +
          '" stroke="#000000" stroke-width="1.6"/>');
        out.push(_q12nArrowHead(tipX, y, dir === 1 ? 0 : Math.PI, 8));
      }
    }

    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + targetW + '" height="' + totalH +
      '" viewBox="0 0 ' + targetW + ' ' + totalH + '">' + out.join('') + '</svg>';
  },

  drawAlgebraFigureQ12N: function (input) {
    if (!input || !input.mode) throw new Error('drawAlgebraFigureQ12N: mode is required');
    const S = FIGSTYLE.scene();

    if (input.mode === 'cutSquarePair') {
      const side = _q12nNum(input.side, 'side');
      const cut = _q12nNum(input.cut, 'cut');
      const rectW = _q12nNum(input.rectW, 'rectW');
      const rectH = _q12nNum(input.rectH, 'rectH');
      if (side <= 0 || cut <= 0 || cut >= side || rectW <= 0 || rectH <= 0) {
        throw new Error('drawAlgebraFigureQ12N(cutSquarePair): invalid dimensions');
      }
      const scale = 115 / Math.max(side, rectH);
      const s = side * scale;
      const c = Math.max(28, cut * scale);
      const rw = rectW * scale;
      const rh = rectH * scale;
      const gap = 58;

      const A0 = { x: 0, y: 0 };
      const A1 = { x: s - c, y: 0 };
      const A2 = { x: s - c, y: c };
      const A3 = { x: s, y: c };
      const A4 = { x: s, y: s };
      const A5 = { x: 0, y: s };
      const ptsA = [A0, A1, A2, A3, A4, A5];

      const B0 = { x: s + gap, y: s - rh };
      const B1 = { x: s + gap + rw, y: s - rh };
      const B2 = { x: s + gap + rw, y: s };
      const B3 = { x: s + gap, y: s };
      const ptsB = [B0, B1, B2, B3];

      S.polygon(ptsA, { shade: true });
      S.polygon(ptsB, { shade: true });

      S.rightAngle(A0, A1, A5, 8);
      S.rightAngle(A5, A0, A4, 8);
      S.rightAngle(A4, A5, A3, 8);
      S.rightAngle(A3, A4, A2, 8);
      S.rightAngle(A2, A1, A3, 8);

      S.rightAngle(B0, B1, B3, 8);
      S.rightAngle(B1, B2, B0, 8);
      S.rightAngle(B2, B3, B1, 8);
      S.rightAngle(B3, B0, B2, 8);

      S.sideLength(A0, A5, input.sideLabel || '', { points: ptsA, bulge: 18 });
      S.sideLength(A5, A4, input.sideLabel || '', { points: ptsA, bulge: 18 });
      S.sideLength(B0, B3, input.rectHLabel || '', { points: ptsB, bulge: 18 });

      S.text(input.cutLabel || '', A1.x + 11, A1.y + c * 0.36, { fontSize: 13 });
      S.text(input.cutLabel || '', A2.x + c * 0.72, A2.y - 10, { fontSize: 13 });

      S.text(input.nameA || 'A', (s - c) * 0.52 + 8, (s + c) * 0.52, { fontSize: 16 });
      S.text(input.nameB || 'B', B0.x + rw * 0.5, B0.y + rh * 0.5, { fontSize: 16 });
      return S.svg();
    }

    if (input.mode === 'treeGrid') {
      const w = _q12nNum(input.width, 'width');
      const h = _q12nNum(input.height, 'height');
      if (w <= 0 || h <= 0) throw new Error('drawAlgebraFigureQ12N(treeGrid): width and height must be > 0');
      const rw = 230;
      const rh = Math.max(88, Math.min(125, rw * (h / w)));
      const TL = { x: 0, y: 0 }, TR = { x: rw, y: 0 }, BR = { x: rw, y: rh }, BL = { x: 0, y: rh };
      const box = [TL, TR, BR, BL];
      const dx = 28, dy = 24;

      S.polygon(box, { shade: true });
      S.line({ x: 0, y: dy }, { x: rw, y: dy }, { dashed: true, width: 1.1 });
      S.line({ x: 0, y: dy * 2 }, { x: rw, y: dy * 2 }, { dashed: true, width: 1.1 });
      S.line({ x: dx, y: 0 }, { x: dx, y: rh }, { dashed: true, width: 1.1 });
      S.line({ x: dx * 2, y: 0 }, { x: dx * 2, y: rh }, { dashed: true, width: 1.1 });

      const treePts = [
        [0, 0], [dx, 0], [dx * 2, 0], [rw, 0],
        [0, dy], [dx, dy], [dx * 2, dy],
        [0, dy * 2], [dx, dy * 2], [dx * 2, dy * 2],
        [0, rh], [dx, rh], [dx * 2, rh], [rw, rh]
      ];
      let rawTrees = '';
      for (let i = 0; i < treePts.length; i++) {
        rawTrees += _q12nTreeIcon(treePts[i][0], treePts[i][1]);
      }
      // Small equal-interval arcs with double tick marks on top-left and left-top
      const arcTop = '<path d="M 0 0 Q ' + (dx * 0.5).toFixed(1) + ' -12 ' + dx.toFixed(1) + ' 0" fill="none" stroke="#000000" stroke-width="0.9"/>' +
        '<path d="M ' + dx.toFixed(1) + ' 0 Q ' + (dx * 1.5).toFixed(1) + ' -12 ' + (dx * 2).toFixed(1) + ' 0" fill="none" stroke="#000000" stroke-width="0.9"/>' +
        '<path d="M 0 0 Q -12 ' + (dy * 0.5).toFixed(1) + ' 0 ' + dy.toFixed(1) + '" fill="none" stroke="#000000" stroke-width="0.9"/>' +
        '<path d="M 0 ' + dy.toFixed(1) + ' Q -12 ' + (dy * 1.5).toFixed(1) + ' 0 ' + (dy * 2).toFixed(1) + '" fill="none" stroke="#000000" stroke-width="0.9"/>';
      S.raw(arcTop + rawTrees, { x: -14, y: -20 }, { x: rw + 10, y: rh + 10 });

      S.text('···', dx * 2 + 24, dy * 0.55, { fontSize: 14 });
      S.text('⋮', dx * 0.45, dy * 2 + (rh - dy * 2) * 0.55, { fontSize: 14 });

      S.sideLength(TL, TR, input.wLabel || '', { points: box, bulge: 32 });
      S.sideLength(TR, BR, input.hLabel || '', { points: box, bulge: 24 });
      return S.svg();
    }

    if (input.mode === 'roadRect') {
      const w = _q12nNum(input.w, 'w');
      const h = _q12nNum(input.h, 'h');
      const roadH = _q12nNum(input.roadH, 'roadH');
      const roadW = _q12nNum(input.roadW, 'roadW');
      if (w <= 0 || h <= 0 || roadH <= 0 || roadW <= 0 || roadH >= h || roadW >= w) {
        throw new Error('drawAlgebraFigureQ12N(roadRect): invalid dimensions');
      }
      const slant = typeof input.slant === 'number' ? input.slant : w * 0.16;
      const rw = 210;
      const rh = Math.max(120, Math.min(168, rw * (h / w)));
      const sx = rw / w;
      const sy = rh / h;
      const bandH = roadH * sy;
      const bandW = roadW * sx;
      const slPx = slant * sx;

      const y1 = (rh - bandH) / 2;
      const y2 = (rh + bandH) / 2;
      const xBot1 = rw * 0.44;
      const xBot2 = xBot1 + bandW;
      const xAtY = function (xB, y) { return xB + slPx * ((rh - y) / rh); };

      const TL = { x: 0, y: 0 }, TR = { x: rw, y: 0 }, BR = { x: rw, y: rh }, BL = { x: 0, y: rh };
      const box = [TL, TR, BR, BL];

      // 4 shaded land regions
      S.polygon([
        TL,
        { x: xAtY(xBot1, 0), y: 0 },
        { x: xAtY(xBot1, y1), y: y1 },
        { x: 0, y: y1 }
      ], { shade: true });
      S.polygon([
        { x: xAtY(xBot2, 0), y: 0 },
        TR,
        { x: rw, y: y1 },
        { x: xAtY(xBot2, y1), y: y1 }
      ], { shade: true });
      S.polygon([
        { x: 0, y: y2 },
        { x: xAtY(xBot1, y2), y: y2 },
        { x: xBot1, y: rh },
        BL
      ], { shade: true });
      S.polygon([
        { x: xAtY(xBot2, y2), y: y2 },
        { x: rw, y: y2 },
        BR,
        { x: xBot2, y: rh }
      ], { shade: true });

      S.polygon(box);

      S.sideLength(TL, TR, input.wLabel || '', { points: box, bulge: 22 });
      S.sideLength(TL, BL, input.hLabel || '', { points: box, bulge: 22 });
      S.sideLength({ x: rw, y: y1 }, { x: rw, y: y2 }, input.roadHLabel || '', { points: box, bulge: 15 });
      S.sideLength({ x: xBot1, y: rh }, { x: xBot2, y: rh }, input.roadWLabel || '', { points: box, bulge: 15 });
      return S.svg();
    }

    if (input.mode === 'concentricSquares') {
      const innerSide = _q12nNum(input.innerSide, 'innerSide');
      const gap = _q12nNum(input.gap, 'gap');
      if (innerSide <= 0 || gap <= 0) {
        throw new Error('drawAlgebraFigureQ12N(concentricSquares): innerSide and gap must be > 0');
      }
      const s1 = innerSide;
      const s2 = innerSide + 2 * gap;
      const s3 = innerSide + 4 * gap;
      const scale = 190 / s3;
      const h3 = (s3 * scale) / 2;
      const h2 = (s2 * scale) / 2;
      const h1 = (s1 * scale) / 2;

      const sq = function (h) {
        return [{ x: -h, y: -h }, { x: h, y: -h }, { x: h, y: h }, { x: -h, y: h }];
      };
      S.polygon(sq(h3));
      S.polygon(sq(h2), { shade: true });
      S.raw('<rect x="' + (-h1).toFixed(1) + '" y="' + (-h1).toFixed(1) +
        '" width="' + (h1 * 2).toFixed(1) + '" height="' + (h1 * 2).toFixed(1) +
        '" fill="#ffffff" stroke="#000000" stroke-width="1.8"/>', { x: -h1, y: -h1 }, { x: h1, y: h1 });

      // Gap guide segments + double tick marks on all 4 sides
      const pairs = [
        [{ x: 0, y: -h3 }, { x: 0, y: -h2 }],
        [{ x: 0, y: -h2 }, { x: 0, y: -h1 }],
        [{ x: 0, y: h1 }, { x: 0, y: h2 }],
        [{ x: 0, y: h2 }, { x: 0, y: h3 }],
        [{ x: -h3, y: 0 }, { x: -h2, y: 0 }],
        [{ x: -h2, y: 0 }, { x: -h1, y: 0 }],
        [{ x: h1, y: 0 }, { x: h2, y: 0 }],
        [{ x: h2, y: 0 }, { x: h3, y: 0 }]
      ];
      for (let i = 0; i < pairs.length; i++) {
        S.line(pairs[i][0], pairs[i][1], { width: 1.0 });
        S.ticks(pairs[i][0], pairs[i][1], 2);
      }

      // Dashed arc + short leader arrow for top outer gap
      const midY = -(h3 + h2) / 2;
      const arcR = (h3 - h2) / 2;
      const leaderSvg =
        '<path d="M 0 ' + (-h3).toFixed(1) + ' A ' + arcR.toFixed(1) + ' ' + arcR.toFixed(1) + ' 0 0 1 0 ' + (-h2).toFixed(1) +
        '" fill="none" stroke="#000000" stroke-width="0.9" stroke-dasharray="' + FIGSTYLE.DASH.hidden + '"/>' +
        '<path d="M 22 ' + (-h3 - 14).toFixed(1) + ' Q 18 ' + (midY - 2).toFixed(1) + ' ' + (arcR + 2).toFixed(1) + ' ' + midY.toFixed(1) +
        '" fill="none" stroke="#000000" stroke-width="1.0"/>' +
        _q12nArrowHead(arcR + 1, midY, Math.PI, 5.5);
      S.raw(leaderSvg, { x: 0, y: -h3 - 26 }, { x: 46, y: -h2 });
      S.text(input.gapLabel || '', 26, -h3 - 22, { fontSize: 14 });
      return S.svg();
    }

    throw new Error('drawAlgebraFigureQ12N: unsupported mode ' + input.mode);
  },

  drawPouchBallsQ12N: function (input) {
    if (!input || !Array.isArray(input.balls) || input.balls.length === 0 || input.balls.length > 15) {
      throw new Error('drawPouchBallsQ12N: balls array (1~15 items) is required');
    }
    const W = Math.max(340, Math.min(420, input.width || 340));
    const H = 250;
    const cx = W / 2;
    const out = [];
    out.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#ffffff"/>');

    // Pouch body (monochrome, light gray tint)
    const bodyPath =
      'M ' + (cx - 48).toFixed(1) + ' 42 ' +
      'C ' + (cx - 62).toFixed(1) + ' 24, ' + (cx - 32).toFixed(1) + ' 18, ' + (cx - 16).toFixed(1) + ' 26 ' +
      'C ' + (cx - 4).toFixed(1) + ' 16, ' + (cx + 12).toFixed(1) + ' 16, ' + (cx + 22).toFixed(1) + ' 26 ' +
      'C ' + (cx + 38).toFixed(1) + ' 18, ' + (cx + 62).toFixed(1) + ' 26, ' + (cx + 48).toFixed(1) + ' 42 ' +
      'L ' + (cx + 36).toFixed(1) + ' 60 ' +
      'C ' + (cx + 88).toFixed(1) + ' 82, ' + (cx + 102).toFixed(1) + ' 136, ' + (cx + 86).toFixed(1) + ' 184 ' +
      'C ' + (cx + 72).toFixed(1) + ' 224, ' + (cx + 34).toFixed(1) + ' 234, ' + cx.toFixed(1) + ' 234 ' +
      'C ' + (cx - 34).toFixed(1) + ' 234, ' + (cx - 72).toFixed(1) + ' 224, ' + (cx - 86).toFixed(1) + ' 184 ' +
      'C ' + (cx - 102).toFixed(1) + ' 136, ' + (cx - 88).toFixed(1) + ' 82, ' + (cx - 36).toFixed(1) + ' 60 Z';
    out.push('<path d="' + bodyPath + '" fill="#f2f2f2" stroke="#000000" stroke-width="1.8"/>');

    // Drawstring tie at neck
    out.push('<path d="M ' + (cx - 40).toFixed(1) + ' 58 Q ' + cx.toFixed(1) + ' 66 ' + (cx + 40).toFixed(1) + ' 58" fill="none" stroke="#000000" stroke-width="1.8"/>');
    out.push('<path d="M ' + (cx - 38).toFixed(1) + ' 63 Q ' + cx.toFixed(1) + ' 71 ' + (cx + 38).toFixed(1) + ' 63" fill="none" stroke="#000000" stroke-width="1.4"/>');
    out.push('<path d="M ' + (cx + 22).toFixed(1) + ' 64 C ' + (cx + 42).toFixed(1) + ' 72, ' + (cx + 56).toFixed(1) + ' 90, ' + (cx + 48).toFixed(1) + ' 104" fill="none" stroke="#000000" stroke-width="1.3"/>');
    out.push('<path d="M ' + (cx + 22).toFixed(1) + ' 64 C ' + (cx + 36).toFixed(1) + ' 78, ' + (cx + 38).toFixed(1) + ' 96, ' + (cx + 34).toFixed(1) + ' 110" fill="none" stroke="#000000" stroke-width="1.3"/>');

    // Arrange balls cleanly inside pouch belly
    const n = input.balls.length;
    const r = n <= 9 ? 17 : 14;
    const rows = [];
    if (n <= 4) {
      rows.push(n);
    } else if (n <= 7) {
      rows.push(Math.floor(n / 2), n - Math.floor(n / 2));
    } else if (n <= 10) {
      const top = Math.min(3, n - 5);
      const mid = Math.min(4, n - top - 2);
      const bot = n - top - mid;
      rows.push(top, mid, bot);
    } else {
      const top = 3, mid1 = 4, mid2 = 4, bot = n - 11;
      rows.push(top, mid1, mid2);
      if (bot > 0) rows.push(bot);
    }

    const stepX = r * 2.35;
    const stepY = r * 2.25;
    const totalGridH = (rows.length - 1) * stepY;
    const startY = 154 - totalGridH / 2;

    let idx = 0;
    for (let ri = 0; ri < rows.length; ri++) {
      const cnt = rows[ri];
      const y = startY + ri * stepY;
      const startX = cx - ((cnt - 1) * stepX) / 2;
      for (let ci = 0; ci < cnt; ci++) {
        const x = startX + ci * stepX;
        out.push('<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="#ffffff" stroke="#000000" stroke-width="1.5"/>');
        out.push(FIGSTYLE.text(String(input.balls[idx]), x, y + 4.5, { fontSize: 14 }));
        idx++;
      }
    }

    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H +
      '" viewBox="0 0 ' + W + ' ' + H + '">' + out.join('') + '</svg>';
  }
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();



})(__PT_MOD, __PT_MOD.exports);
const { drawGeometryScene, drawPolygon, drawTriangle, drawCircleFigure, drawSector, drawSolid3D, drawCoordPlaneK21A, drawTableK04, drawNumberLineK04, drawCalendarS12, drawTornTableS06, drawNumberLineQ02N, drawInequalityChoicesQ06N, drawBalanceScaleQ06N, drawPouchBallsQ12N, drawParallelSceneP22, drawInfoCardsS18A, drawCardGridQ17A } = __PT_MOD.exports;

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randNonZero(min, max) {
  let v = 0;
  while (v === 0) v = randInt(min, max);
  return v;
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
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a || 1;
}

function lcm(a, b) {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / gcd(a, b);
}

function fracTex(n, d) {
  if (d === 0) throw new Error("Division by zero in fracTex");
  if (n === 0) return "0";
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d);
  n /= g;
  d /= g;
  if (d === 1) return String(n);
  if (n < 0) return `-\\dfrac{${-n}}{${d}}`;
  return `\\dfrac{${n}}{${d}}`;
}

function fmtTerm(coef, varName, isFirst) {
  if (coef === 0) return "";
  const abs = Math.abs(coef);
  const cStr = abs === 1 ? "" : String(abs);
  if (isFirst) {
    return (coef < 0 ? "-" : "") + cStr + varName;
  }
  return (coef < 0 ? "-" : "+") + cStr + varName;
}

function fmtConst(c, isFirst) {
  if (c === 0) return isFirst ? "0" : "";
  if (isFirst) return String(c);
  return (c < 0 ? "-" : "+") + Math.abs(c);
}

function fmtLinear(terms) {
  // terms: array of [coef, varName] (varName = '' for constant)
  let out = "";
  for (const [c, v] of terms) {
    if (c === 0) continue;
    const isFirst = out === "";
    if (v === "") {
      out += fmtConst(c, isFirst);
    } else {
      out += fmtTerm(c, v, isFirst);
    }
  }
  return out === "" ? "0" : out;
}

function fmtLinEq(a, b, c, vx = "x", vy = "y") {
  return `${fmtLinear([[a, vx], [b, vy]])}=${c}`;
}

function mkMC(correct, distractors) {
  const CIRCLED = ["①", "②", "③", "④", "⑤"];
  const seen = new Set([correct]);
  const pool = [];
  for (const d of distractors) {
    if (d !== undefined && d !== null && !seen.has(d)) {
      seen.add(d);
      pool.push(d);
    }
  }
  if (pool.length < 4) {
    throw new Error(`Not enough unique distractors: got ${pool.length} for ${correct}`);
  }
  const chosen = pool.slice(0, 4);
  const all = shuffle([correct, ...chosen]);
  const idx = all.indexOf(correct);
  return {
    choices: all,
    answer: CIRCLED[idx]
  };
}

function mkNumericMC(correctVal, candidateOffsets, fmt = (v) => `$${v}$`) {
  const correct = fmt(correctVal);
  const dists = [];
  for (const off of candidateOffsets) {
    const val = correctVal + off;
    const s = fmt(val);
    if (s !== correct && !dists.includes(s)) dists.push(s);
  }
  let k = 1;
  while (dists.length < 4) {
    for (const sign of [1, -1]) {
      const s = fmt(correctVal + sign * k);
      if (s !== correct && !dists.includes(s)) dists.push(s);
    }
    k++;
  }
  return mkMC(correct, dists);
}

function mkSys2(x0, y0, minC = -4, maxC = 4) {
  let a1, b1, a2, b2;
  do {
    a1 = randNonZero(minC, maxC);
    b1 = randNonZero(minC, maxC);
    a2 = randNonZero(minC, maxC);
    b2 = randNonZero(minC, maxC);
  } while (a1 * b2 - a2 * b1 === 0);
  return {
    a1, b1, c1: a1 * x0 + b1 * y0,
    a2, b2, c2: a2 * x0 + b2 * y0
  };
}

function fmtDec1(n) {
  // n is integer representing tenths (e.g. 12 -> "1.2", -4 -> "-0.4")
  if (n % 10 === 0) return String(n / 10);
  const sign = n < 0 ? "-" : "";
  const abs = Math.abs(n);
  return `${sign}${Math.floor(abs / 10)}.${abs % 10}`;
}

function fmtDecEq(a, b, c) {
  // a, b, c are tenths
  const t1 = fmtDecTerm(a, "x", true);
  const t2 = fmtDecTerm(b, "y", false);
  return `${t1}${t2}=${fmtDec1(c)}`;
}

function fmtDecTerm(n, v, isFirst) {
  if (n === 0) return "";
  const sign = n < 0 ? "-" : (isFirst ? "" : "+");
  const abs = Math.abs(n);
  if (abs === 10) return `${sign}${v}`;
  return `${sign}${fmtDec1(abs)}${v}`;
}

// === _localizeProblem START ===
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
"f1_81_04_02_m2_f2a_u2_2_1_005":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = pick([2, 3, 4]), b = pick([2, 3]);
    const x0 = randInt(1, 4), y0 = randInt(1, 4);
    const c = a * x0 + b * y0;
    const ok = `$x=${x0}$, $y=${y0}$`;
    const wrongs = [];
    for (const dx of [-1, 1, 2]) {
      for (const dy of [-1, 1]) {
        const s = `$x=${Math.max(1, x0 + dx)}$, $y=${Math.max(1, y0 + dy)}$`;
        if (a * Math.max(1, x0 + dx) + b * Math.max(1, y0 + dy) !== c && !wrongs.includes(s)) wrongs.push(s);
      }
    }
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$${fmtLinEq(a, b, c)}$에 $x=${x0}$, $y=${y0}$을 대입하면 $${a}\\times${x0}+${b}\\times${y0}=${c}$으로 참이 된다.\n따라서 정답은 ${answer}이다.`;
    return { stem: `$x$, $y$가 자연수일 때, 다음 중 일차방정식 $${fmtLinEq(a, b, c)}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_1_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(4, 9), y0 = randInt(1, x0 - 1);
    const c1 = x0 + y0, c2 = x0 - y0;
    const ok = `$(${x0}, ${y0})$`;
    const wrongs = [`$(-${y0}, -${x0})$`, `$(-${y0}, ${x0})$`, `$(${y0}, -${x0})$`, `$(${y0}, ${x0})$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `두 식을 변끼리 더하면 $2x=${c1 + c2}$, $x=${x0}$이고 $y=${y0}$이다.\n따라서 해는 $(${x0}, ${y0})$이므로 정답은 ${answer}이다.`;
    return { stem: `$x$, $y$가 자연수일 때, 연립방정식 $\\begin{cases}x+y=${c1} \\\\ x-y=${c2}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_1_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = pick([2, 3, 4]), aVal = randNonZero(-3, 3);
    const c1 = (k - 1) * aVal;
    const bVal = randNonZero(-4, 4);
    const c2 = 2 * (k * aVal) + bVal * aVal;
    const ans = aVal + bVal;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `$x=${k}a$, $y=a$를 첫째 식에 대입하면 $${k - 1}a=${c1}$, $a=${aVal}$이다.\n따라서 해는 $(${k * aVal}, ${aVal})$이고 둘째 식에 대입하면 $b=${bVal}$이므로 $a+b=${ans}$이다.`;
    return { stem: `상수 $b$에 대하여 연립방정식 $\\begin{cases}x-y=${c1} \\\\ 2x+by=${c2}\\end{cases}$의 해가 $x=${k}a$, $y=a$일 때, $a+b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_1_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const p = randNonZero(-4, 5), q = randNonZero(-4, 5);
    const { a1, b1, c1, a2, b2, c2 } = mkSys2(p, q, -4, 4);
    const ans = p + q;
    const solution = `가감법으로 연립방정식을 풀면 $x=${p}$, $y=${q}$이다.\n따라서 $p+q=${p}+(${q})=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}${fmtLinEq(a1, b1, c1)} \\\\ ${fmtLinEq(a2, b2, c2)}\\end{cases}$을 가감법으로 풀었더니 해가 $x=p$, $y=q$이었다. 이때 $p+q$의 값을 구하시오.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_1_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const p = randNonZero(-4, 4), q = randNonZero(-4, 4);
    const c1 = p + q;
    const a2 = pick([2, 3]), b2 = pick([-5, -3, -2, 2, 3]);
    const c2 = a2 * p + b2 * q;
    const ans = p * q;
    const solution = `첫째 식에서 $x=${c1}-y$를 둘째 식에 대입하면 $p=${p}$, $q=${q}$이다.\n따라서 $pq=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x+y=${c1} \\\\ ${fmtLinEq(a2, b2, c2)}\\end{cases}$을 대입법으로 풀었더니 해가 $x=p$, $y=q$이었다. 이때 $pq$의 값을 구하시오.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_1_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(1, 5), y0 = randInt(1, 5);
    const c1 = 3 * (x0 - y0) + y0;
    const c2 = x0 - 2 * (x0 - 2 * y0);
    const ok = `$x=${x0}$, $y=${y0}$`;
    const wrongs = [`$x=${x0 + 1}$, $y=${y0}$`, `$x=${x0}$, $y=${y0 + 1}$`, `$x=${y0}$, $y=${x0}$`, `$x=${x0 + 1}$, $y=${y0 + 1}$`];
    if (x0 === y0) wrongs[2] = `$x=${x0 - 1}$, $y=${y0 + 1}$`;
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `괄호를 풀어 정리하면 $\\begin{cases}3x-2y=${c1} \\\\ -x+4y=${c2}\\end{cases}$이므로 해는 $x=${x0}$, $y=${y0}$이다.\n따라서 정답은 ${answer}이다.`;
    return { stem: `연립방정식 $\\begin{cases}3(x-y)+y=${c1} \\\\ x-2(x-2y)=${c2}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_1_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const p = pick([-5, -4, -3, -2, 2, 3, 4, 5]), q = pick([-4, -2, 2, 4]);
    // 0.2x + 0.3y = c1, 0.6x - 0.5y = c2
    const c1 = 2 * p + 3 * q; // tenths
    const c2 = 6 * p - 5 * q; // tenths
    const ans = p + q;
    const solution = `양변에 $10$을 곱하면 $\\begin{cases}2x+3y=${c1} \\\\ 6x-5y=${c2}\\end{cases}$이다.\n이를 풀면 $x=${p}$, $y=${q}$이므로 $p+q=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}\\dfrac{1}{5}x+0.3y=${fmtDec1(c1)} \\\\ 0.6x-\\dfrac{1}{2}y=${fmtDec1(c2)}\\end{cases}$의 해가 $x=p$, $y=q$일 때, $p+q$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_1_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(2, 6), bVal = randInt(2, 6);
    const x0 = randNonZero(-3, 3), y0 = randNonZero(-3, 3);
    const c1 = aVal * x0 + bVal * y0;
    const c2 = 2 * bVal * x0 - aVal * y0;
    const ans = aVal + bVal;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `$x=${x0}$, $y=${y0}$을 대입하면 $\\begin{cases}${fmtLinEq(x0, y0, c1, 'a', 'b')} \\\\ ${fmtLinEq(-y0, 2 * x0, c2, 'a', 'b')}\\end{cases}$이므로 $a=${aVal}$, $b=${bVal}$이다.\n따라서 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}ax+by=${c1} \\\\ 2bx-ay=${c2}\\end{cases}$의 해가 $(${x0}, ${y0})$일 때, $a+b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_1_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randNonZero(-3, 4), y0 = randNonZero(-3, 3);
    const c2 = x0 + 3 * y0;
    const c3 = 2 * x0 - 3 * y0;
    const aVal = randNonZero(-4, 4);
    const c1 = aVal * x0 - 4 * y0;
    const { choices, answer } = mkNumericMC(aVal, [-2, -1, 1, 2]);
    const solution = `$x+3y=${c2}$과 $2x-3y=${c3}$을 연립하여 풀면 $x=${x0}$, $y=${y0}$이다.\n이를 $ax-4y=${c1}$에 대입하면 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}ax-4y=${c1} \\\\ x+3y=${c2}\\end{cases}$의 해가 일차방정식 $2x-3y=${c3}$을 만족시킬 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_1_016":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const p = randNonZero(-3, 4), q = randNonZero(-3, 4);
    // x - 4y + c1 = -6x + c2 = -x + y + c3
    const V = randInt(4, 12);
    const c1 = V - (p - 4 * q);
    const c2 = V - (-6 * p);
    const c3 = V - (-p + q);
    const ans = p * q;
    const solution = `연립방정식을 $\\begin{cases}${fmtLinear([[1,'x'],[-4,'y'],[c1,'']])}=${fmtLinear([[-6,'x'],[c2,'']])} \\\\ ${fmtLinear([[-6,'x'],[c2,'']])}=${fmtLinear([[-1,'x'],[1,'y'],[c3,'']])}\\end{cases}$으로 세워 풀면 $x=${p}$, $y=${q}$이다.\n따라서 $pq=${ans}$이다.`;
    return { stem: `연립방정식 $${fmtLinear([[1,'x'],[-4,'y'],[c1,'']])}=${fmtLinear([[-6,'x'],[c2,'']])}=${fmtLinear([[-1,'x'],[1,'y'],[c3,'']])}$의 해가 $x=p$, $y=q$일 때, $pq$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_1_018":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(10, 22), b = randInt(12, 24);
    const sum1 = 4 * a + 3 * b;
    const diff = 2 * b - 3 * a; // 3A = 2B - diff
    const comp = diff >= 0 ? `${diff}만큼 작다` : `${-diff}만큼 크다`;
    const ans = a + b;
    const { choices, answer } = mkNumericMC(ans, [-4, -2, 2, 4]);
    const solution = `$4A+3B=${sum1}$, $3A=2B${fmtConst(-diff, false)}$을 연립하여 풀면 $A=${a}$, $B=${b}$이다.\n따라서 $A+B=${ans}$이다.`;
    return { stem: `$A$, $B$ 두 수가 있다. $A$의 $4$배와 $B$의 $3$배의 합은 $${sum1}$이고, $A$의 $3$배는 $B$의 $2$배보다 $${Math.abs(diff)}$만큼 ${diff >= 0 ? '작다' : '크다'}. 이때 두 수의 합은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_2_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randNonZero(-3, 3), y0 = randNonZero(-3, 3);
    const s1 = mkSys2(x0, y0, -2, 3);
    const ok = `$\\begin{cases}${fmtLinEq(s1.a1, s1.b1, s1.c1)} \\\\ ${fmtLinEq(s1.a2, s1.b2, s1.c2)}\\end{cases}$`;
    const wrongs = [];
    while (wrongs.length < 4) {
      const s = mkSys2(x0, y0, -2, 3);
      const eq = `$\\begin{cases}${fmtLinEq(s.a1, s.b1, s.c1)} \\\\ ${fmtLinEq(s.a2, s.b2, s.c2 + pick([-2, -1, 1, 2]))}\\end{cases}$`;
      if (eq !== ok && !wrongs.includes(eq)) wrongs.push(eq);
    }
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `각 연립방정식에 $x=${x0}$, $y=${y0}$을 대입하여 두 식이 모두 성립하는 것은 ${answer}이다.`;
    return { stem: `다음 연립방정식 중 $x=${x0}$, $y=${y0}$을 해로 갖는 것은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_2_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a1 = pick([2, 3, 4]), a2 = pick([5, 7]);
    const b1 = randNonZero(-4, 4), b2 = randNonZero(-4, 4);
    const c1 = randInt(-8, 8), c2 = randInt(-8, 8);
    const ok = `$a=${a2}$, $b=${a1}$`;
    const wrongs = [
      `$a=-${a2}$, $b=${a1}$`,
      `$a=-${a1}$, $b=${a2}$`,
      `$a=${a1}$, $b=${a2}$`,
      `$a=${a2}$, $b=-${a1}$`
    ];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$x$를 소거하려면 $x$의 계수의 최소공배수인 $${a1 * a2}$로 맞추어야 하므로 $㉠\\times ${a2}-㉡\\times ${a1}$을 계산한다.\n따라서 $a=${a2}$, $b=${a1}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}${fmtLinEq(a1, b1, c1)} \\cdots\\cdots ㉠ \\\\ ${fmtLinEq(a2, b2, c2)} \\cdots\\cdots ㉡\\end{cases}$에서 $x$를 없애기 위해 $㉠\\times a-㉡\\times b$와 같이 하였다. 다음 중 $a$와 $b$의 값으로 바른 설명은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_2_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const p = randInt(1, 6), q = randInt(1, 5);
    const a1 = randInt(2, 4), b2 = randInt(2, 4);
    const c1 = a1 * p - b2 * q;
    const c2 = p + b2 * q;
    const ans = p + q;
    const solution = `두 식을 변끼리 더하면 $${a1 + 1}x=${c1 + c2}$, $x=${p}$이고 $y=${q}$이다.\n따라서 $p+q=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}${fmtLinEq(a1, -b2, c1)} \\\\ ${fmtLinEq(1, b2, c2)}\\end{cases}$을 가감법으로 풀었더니 해가 $x=p$, $y=q$이었다. 이때 $p+q$의 값을 구하시오.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_2_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const p = randNonZero(-4, 4), q = randNonZero(-4, 4);
    const b1 = pick([2, 3]), a2 = pick([2, 3]), b2 = pick([-3, -2, 2]);
    const c1 = p + b1 * q, c2 = a2 * p + b2 * q;
    const ans = p * q;
    const solution = `첫째 식에서 $x=${c1}${fmtTerm(-b1, 'y', false)}$를 둘째 식에 대입하면 $x=${p}$, $y=${q}$이다.\n따라서 $pq=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}${fmtLinEq(1, b1, c1)} \\\\ ${fmtLinEq(a2, b2, c2)}\\end{cases}$을 대입법으로 풀었더니 해가 $x=p$, $y=q$이었다. 이때 $pq$의 값을 구하시오.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_2_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 6), b = 2 * (a - 4);
    // y = 2(x - 4), 3(5x - 3) + y - c = 3(x - y)
    const c = 3 * (5 * a - 3) + b - 3 * (a - b);
    const ans = a - b;
    const { choices, answer } = mkNumericMC(ans, [-4, -2, 2, 4]);
    const solution = `둘째 식을 정리하여 $y=2(x-4)$를 대입하면 $x=${a}$, $y=${b}$이다.\n따라서 $a-b=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}y=2(x-4) \\\\ 3(5x-3)+y${fmtConst(-c, false)}=3(x-y)\\end{cases}$의 해가 $(a, b)$일 때, $a-b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_2_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randNonZero(-3, 3), y0 = randNonZero(-4, 4);
    const c1 = 5 * x0 + 4 * y0, c2 = 3 * x0 - 5 * y0;
    const ok = `$x=${x0}$, $y=${y0}$`;
    const wrongs = [`$x=${-x0}$, $y=${y0}$`, `$x=${x0}$, $y=${-y0}$`, `$x=${x0 + 1}$, $y=${y0 - 1}$`, `$x=${x0 - 1}$, $y=${y0 + 1}$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `양변에 $10$을 곱하여 $\\begin{cases}5x+4y=${c1} \\\\ 3x-5y=${c2}\\end{cases}$을 풀면 $x=${x0}$, $y=${y0}$이다.\n따라서 정답은 ${answer}이다.`;
    return { stem: `연립방정식 $\\begin{cases}0.5x+0.4y=${fmtDec1(c1)} \\\\ 0.3x-0.5y=${fmtDec1(c2)}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_2_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = pick([-2, -1, 1, 2]), k = pick([-5, -3, 3, 5]);
    const b = a * k;
    const c1 = 2 * a + 3 * b; // tenths
    const c2Num = a - 2 * b;
    const { choices, answer } = mkNumericMC(k, [-2, -1, 1, 2]);
    const solution = `각 식에 $10$, $4$를 곱하여 풀면 $a=${a}$, $b=${b}$이다.\n따라서 $\\dfrac{b}{a}=${k}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}0.2x+0.3y=${fmtDec1(c1)} \\\\ \\dfrac{x}{4}-\\dfrac{y}{2}=${fracTex(c2Num, 4)}\\end{cases}$의 해가 $(a, b)$일 때, $\\dfrac{b}{a}$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_2_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randNonZero(-3, 3), y0 = randInt(2, 5);
    const c1 = x0 + y0, c2 = x0 + 2 * y0;
    const ans = x0 * x0 + x0 * y0 + y0 * y0;
    const { choices, answer } = mkNumericMC(ans, [-4, -2, 2, 4]);
    const solution = `두 식을 연립하여 풀면 $x=${x0}$, $y=${y0}$이다.\n따라서 $x^{2}+xy+y^{2}=${ans}$이다.`;
    return { stem: `$x+y=${c1}$, $x+2y=${c2}$일 때, $x^{2}+xy+y^{2}$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_2_015":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(2, 5), bVal = randInt(3, 7);
    const x0 = -1, y0 = 2;
    const c1 = -2 * aVal * x0 + bVal * y0;
    const c2 = aVal * x0 + bVal * y0;
    const ans = bVal - aVal;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `$x=${x0}$, $y=${y0}$을 대입하여 연립하면 $a=${aVal}$, $b=${bVal}$이다.\n따라서 $b-a=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}-2ax+by=${c1} \\\\ ax+by=${c2}\\end{cases}$의 해가 $x=${x0}$, $y=${y0}$일 때, $b-a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_2_016":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 5), y0 = randInt(1, 4);
    const V = 3 * x0 + 2 * y0;
    const c2 = V - (6 * x0 - 4 * y0);
    const c3 = V - (x0 + y0);
    const ok = `$x=${x0}$, $y=${y0}$`;
    const wrongs = [`$x=${-x0}$, $y=${-y0}$`, `$x=${x0 - 1}$, $y=${y0 + 1}$`, `$x=${x0 + 1}$, $y=${y0 - 1}$`, `$x=${y0}$, $y=${x0 + 1}$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$3x+2y=6x-4y${fmtConst(c2, false)}$, $3x+2y=x+y${fmtConst(c3, false)}$을 연립하여 풀면 $x=${x0}$, $y=${y0}$이다.`;
    return { stem: `연립방정식 $3x+2y=6x-4y${fmtConst(c2, false)}=x+y${fmtConst(c3, false)}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_3_005":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const p = pick([2, 3]), q = pick([-2, 2]);
    const x0 = randInt(2, 5), y0 = randInt(2, 5);
    const c = p * x0 + q * y0;
    const y1 = randInt(1, 4);
    const aVal = (c - q * y1) / p;
    const x2 = randInt(1, 4);
    const bVal = (c - p * x2) / q;
    // make sure integer: use p=3, q=-2 -> set y1 so c - q*y1 div by 3, x2 so c - p*x2 div by 2
    const p2 = 3, q2 = -2;
    const aV = randInt(2, 5), y1V = pick([1, 2, 3]);
    const cV = p2 * aV + q2 * y1V;
    const x2V = aV + 2;
    const bV = (cV - p2 * x2V) / q2;
    const ans = aV + bV;
    const solution = `$(a, ${y1V})$을 대입하면 $a=${aV}$, $(${x2V}, b)$를 대입하면 $b=${bV}$이다.\n따라서 $a+b=${ans}$이다.`;
    return { stem: `$(a, ${y1V})$, $(${x2V}, b)$가 모두 일차방정식 $3x-2y=${cV}$의 해일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_3_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const b = randInt(1, 3), k = pick([2, 3]);
    const a = b * k;
    const c1 = a + b, c2 = 2 * a - 3 * b;
    const { choices, answer } = mkMC(`$${k}$`, [`$-${k}$`, `$-1$`, `$\\dfrac{1}{${k}}$`, `$1$`]);
    const solution = `연립방정식을 풀면 $a=${a}$, $b=${b}$이므로 $\\dfrac{a}{b}=${k}$이다.`;
    return { stem: `$x$, $y$가 자연수인 경우에 연립방정식 $\\begin{cases}x+y=${c1} \\\\ 2x-3y=${c2}\\end{cases}$의 해가 $(a, b)$이다. 이때 $\\dfrac{a}{b}$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_3_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const a1 = pick([2, 3]), a2 = pick([5, 7]);
    const b1 = randInt(2, 4), b2 = randInt(1, 3);
    const c1 = randInt(5, 16), c2 = randInt(2, 9);
    const ok = `$㉠\\times ${a2}-㉡\\times ${a1}$`;
    const wrongs = [
      `$㉠\\times ${a1}-㉡\\times ${a2}$`,
      `$㉠\\times (-${a2})-㉡\\times ${a1}$`,
      `$㉠-㉡\\times ${b1}$`,
      `$㉠\\times ${a2}+㉡\\times ${a1}$`
    ];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$x$의 계수의 절댓값을 $${a1 * a2}$로 맞추어 빼야 하므로 $㉠\\times ${a2}-㉡\\times ${a1}$이 필요하다.`;
    return { stem: `연립방정식 $\\begin{cases}${fmtLinEq(a1, b1, c1)} \\cdots\\cdots ㉠ \\\\ ${fmtLinEq(a2, b2, c2)} \\cdots\\cdots ㉡\\end{cases}$에서 $x$를 없애려고 할 때 필요한 식은?`, choices, answer, solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_3_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(2, 5), bVal = randInt(1, 4);
    const x0 = randInt(4, 8), y0 = -randInt(1, 3);
    const c1 = aVal * x0 + bVal * y0;
    const c2 = bVal * x0 + aVal * y0;
    const ans = aVal + bVal;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `$(${x0}, ${y0})$을 대입한 두 식을 더하면 $(${x0 + y0})(a+b)=${c1 + c2}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}ax+by=${c1} \\\\ bx+ay=${c2}\\end{cases}$의 해가 $(${x0}, ${y0})$일 때, $a+b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_3_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(1, 4), b = randInt(-3, 3);
    const c2 = 4 * x0 + 2 * b;
    const aVal = x0 - 2 * b;
    const ans = aVal + b;
    const { choices, answer } = mkNumericMC(ans, [-4, -2, 2, 4]);
    const solution = `$4(${x0})+2b=${c2}$에서 $b=${b}$이고, $${x0}=2(${b})+a$에서 $a=${aVal}$이다.\n따라서 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x=2y+a \\\\ 4x+2y=${c2}\\end{cases}$의 해가 $(${x0}, b)$일 때, $a+b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_3_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const p = randInt(2, 6), q = randInt(1, 4);
    const c1 = 2 * p - q, c2 = 3 * p - 4 * q;
    const ans = p + q;
    const solution = `$y=2x${fmtConst(-c1, false)}$를 둘째 식에 대입하면 $x=${p}$, $y=${q}$이다.\n따라서 $p+q=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2x-y=${c1} \\\\ 3x-4y=${c2}\\end{cases}$를 대입법으로 풀었더니 해가 $x=p$, $y=q$이었다. 이때 $p+q$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_3_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const p = pick([4, 8, -4]), q = pick([-5, -3, 5]);
    // 0.1x + 0.2y = c1 (tenths), (1/4)x + (1/5)y = (5p+4q)/20
    const c1 = p + 2 * q;
    const c2Num = 5 * p + 4 * q;
    const ans = p * q;
    const solution = `첫째 식에 $10$, 둘째 식에 $20$을 곱하여 풀면 $x=${p}$, $y=${q}$이다.\n따라서 $pq=${ans}$이다.`;
    return { stem: `주어진 연립방정식 $\\begin{cases}0.1x+0.2y=${fmtDec1(c1)} \\\\ \\dfrac{1}{4}x+\\dfrac{1}{5}y=${fracTex(c2Num, 20)}\\end{cases}$의 해가 $x=p$, $y=q$일 때, $pq$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_3_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(3, 6), y0 = randInt(1, x0 - 1);
    const c1 = -2 * x0 + y0, c2 = -x0 + 4 * y0;
    const ans = x0 * x0 - y0 * y0;
    const { choices, answer } = mkNumericMC(ans, [-4, -2, 2, 4]);
    const solution = `두 식을 연립하여 풀면 $x=${x0}$, $y=${y0}$이다.\n따라서 $x^{2}-y^{2}=${ans}$이다.`;
    return { stem: `두 수 $x$, $y$에 관하여 $-2x+y=${c1}$, $-x+4y=${c2}$일 때, $x^{2}-y^{2}$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_3_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randNonZero(-3, 3), y0 = 2 * x0;
    // 2(-x+2y) - c = 2x - 3y => c = 2(-x0+2y0) - (2x0 - 3y0) = -4x0 + 7y0 = 10*x0
    const c = 10 * x0;
    const { choices, answer } = mkNumericMC(y0, [-4, -2, 2, 4]);
    const solution = `$y=2x$를 대입하면 $2(-x+4x)-(${c})=2x-6x$, $10x=${c}$이므로 $x=${x0}$, $y=${y0}$이다.`;
    return { stem: `주어진 조건에서 방정식 $2(-x+2y)${fmtConst(-c, false)}=2x-3y$를 참이 되게 하는 $y$의 값이 $x$의 값의 $2$배일 때, $y$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2a_u2_2_3_017":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const s = randInt(50, 90), k = pick([2, 3]), d = randInt(20, 50);
    const l = k * s + d, tot = s + l;
    const solution = `긴 끈의 길이를 $x\\mathrm{cm}$, 짧은 끈의 길이를 $y\\mathrm{cm}$라 하면 $x+y=${tot}$, $x=${k}y+${d}$이다.\n이를 풀면 $x=${l}$이다.`;
    return { stem: `길이가 $${tot}\\mathrm{cm}$인 끈을 두 조각으로 나누었더니 긴 끈의 길이가 짧은 끈의 길이의 $${k}$배보다 $${d}\\mathrm{cm}$가 길었다. 이때 긴 끈의 길이는 몇 $\\mathrm{cm}$인지 구하시오.`, choices: [], answer: String(l), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_1_004":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randNonZero(-5, 5), x0 = pick([1, 2, -1]), y0 = randNonZero(-3, 3), b = randNonZero(-4, 4);
    const c = aVal * x0 + b * y0;
    const { choices, answer } = mkNumericMC(aVal, [-2, -1, 1, 2]);
    const solution = `$x=${x0}$, $y=${y0}$을 대입하면 $${x0}a${fmtConst(b * y0, false)}=${c}$이므로 $a=${aVal}$이다.`;
    return { stem: `일차방정식 $ax${fmtTerm(b, 'y', false)}=${c}$의 한 해가 $(${x0}, ${y0})$일 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_1_005":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(1, 3), y0 = randInt(-3, -1);
    const mkS = (ok) => {
      const s = mkSys2(x0, y0, -2, 3);
      return `$\\begin{cases}${fmtLinEq(s.a1, s.b1, s.c1)} \\\\ ${fmtLinEq(s.a2, s.b2, s.c2 + (ok ? 0 : pick([-2, -1, 1, 2])))}\\end{cases}$`;
    };
    const labels = ["ㄱ", "ㄴ", "ㄷ", "ㄹ"];
    const pool = shuffle([
      { t: mkS(true), ok: true },
      { t: mkS(true), ok: true },
      { t: mkS(false), ok: false },
      { t: mkS(false), ok: false }
    ]);
    const okStr = pool.map((x, i) => x.ok ? labels[i] : null).filter(Boolean).join(", ");
    const cands = ["ㄱ, ㄴ", "ㄱ, ㄷ", "ㄱ, ㄹ", "ㄴ, ㄷ", "ㄴ, ㄹ", "ㄷ, ㄹ"];
    const { choices, answer } = mkMC(okStr, cands.filter(p => p !== okStr));
    const bogi = pool.map((x, i) => `${labels[i]}. ${x.t}`).join(" ");
    const solution = `$x=${x0}$, $y=${y0}$을 대입하여 두 식이 모두 성립하는 연립방정식은 ${okStr}이다.\n따라서 정답은 ${answer}이다.`;
    return { stem: `다음 <보기> 중 해가 $x=${x0}$, $y=${y0}$인 연립방정식을 모두 고른 것은?\n<보기> ${bogi}`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_1_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const b = randInt(1, 4), k = pick([2, 3]);
    const c1 = randNonZero(-5, 5);
    const a = k * b + c1;
    // x = ky + c1, 2x - (2k-1)y = 2a - (2k-1)b
    const q = 2 * k - 1;
    const c2 = 2 * a - q * b;
    const ans = b - a;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `$x=${k}y${fmtConst(c1, false)}$를 둘째 식에 대입하면 $a=${a}$, $b=${b}$이다.\n따라서 $b-a=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x=${k}y${fmtConst(c1, false)} \\\\ 2x-${q}y=${c2}\\end{cases}$의 해가 $(a, b)$일 때, $b-a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_1_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = randInt(1, 4);
    const c1 = 2 * (a + b) - b;
    const c2 = 3 * a - 5 * (a - b);
    const ans = a - b;
    const solution = `식을 정리하면 $\\begin{cases}2x+y=${c1} \\\\ -2x+5y=${c2}\\end{cases}$이므로 $x=${a}$, $y=${b}$이다.\n따라서 $a-b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2(x+y)-y=${c1} \\\\ 3x-5(x-y)=${c2}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a-b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_1_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const b = pick([2, 6, 10]), a = 4 * b - 1;
    // x - 4y = -1; (3-x)/2 - (2-y)/4 = (2*(3-a) - (2-b))/4
    const num = 2 * (3 - a) - (2 - b);
    const ans = a * b;
    const solution = `둘째 식에 $4$를 곱해 정리한 뒤 $x=4y-1$을 대입하면 $a=${a}$, $b=${b}$이다.\n따라서 $ab=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x-4y=-1 \\\\ \\dfrac{3-x}{2}-\\dfrac{2-y}{4}=${fracTex(num, 4)}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $ab$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_1_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const m = randInt(1, 4), n = randInt(-3, -1);
    const c1 = 12 * m + 4 * n, c2 = 3 * m - 5 * n;
    const ans = m - n;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `양변에 $10$을 곱하여 $\\begin{cases}12x+4y=${c1} \\\\ 3x-5y=${c2}\\end{cases}$을 풀면 $x=${m}$, $y=${n}$이다.\n따라서 $m-n=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}1.2x+0.4y=${fmtDec1(c1)} \\\\ 0.3x-0.5y=${fmtDec1(c2)}\\end{cases}$의 해가 $(m, n)$일 때, $m-n$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_1_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const p = pick([2, 4, 6]), q = pick([5, 10]); // wait: 0.2y -> pick q=5, p=2 => 10
    const pV = pick([2, 4]), qV = 5;
    const c1 = 15 * pV - 2 * qV;
    const c2Num = 5 * pV + 2 * qV;
    const ans = pV * qV;
    const { choices, answer } = mkNumericMC(ans, [-5, -2, 2, 5]);
    const solution = `각 식에 $10$을 곱하여 연립하면 $p=${pV}$, $q=${qV}$이다.\n따라서 $pq=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}1.5x-0.2y=${fmtDec1(c1)} \\\\ \\dfrac{1}{2}x+\\dfrac{1}{5}y=${fracTex(c2Num, 10)}\\end{cases}$의 해를 $(p, q)$라고 할 때, $pq$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_2_003":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randNonZero(-3, 4);
    const c = 2 * (2 * aVal) - 3 * (3 * aVal); // -5a
    const { choices, answer } = mkNumericMC(aVal, [-2, -1, 1, 2]);
    const solution = `$x=2a$, $y=3a$를 대입하면 $4a-9a=${c}$, $-5a=${c}$이므로 $a=${aVal}$이다.`;
    return { stem: `일차방정식 $2x-3y=${c}$의 한 해가 $(2a, 3a)$일 때, $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_2_004":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(2, 5), x1 = 3, y1 = 4, c = 3 * x1 + aVal * y1;
    const bVal = randInt(-3, 3);
    // make sure (c - 3*x2) divisible by aVal: set x2 = x1 + aVal
    const x2 = x1 + aVal, bV = y1 - 3;
    const ans = aVal + bV;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `$x=${x1}$, $y=${y1}$을 대입하면 $a=${aVal}$이고, $x=${x2}$, $y=b$를 대입하면 $b=${bV}$이다.\n따라서 $a+b=${ans}$이다.`;
    return { stem: `일차방정식 $3x+ay=${c}$가 $x=${x1}$, $y=${y1}$과 $x=${x2}$, $y=b$를 해로 가질 때, $a+b$의 값은? (단, $a$는 상수)`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_2_005":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const b1 = pick([2, 3, 5]), b2 = pick([2, 3, 4]);
    if (b1 === b2) { /* ensure coprime */ }
    const p1 = 3, p2 = 2;
    const a1 = randInt(2, 5), a2 = randInt(2, 5), c1 = randInt(1, 7), c2 = randInt(2, 9);
    const ok = `$㉠\\times ${p2}+㉡\\times ${p1}$`;
    const wrongs = [`$㉠\\times ${p1}-㉡\\times ${p2}$`, `$㉠\\times ${p1}+㉡\\times ${p2}$`, `$㉠\\times ${p2}-㉡\\times ${p1}$`, `$㉠-㉡\\times ${p1}$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$y$의 계수의 부호가 반대이므로 절댓값을 $6$으로 맞추어 더하면 $y$가 소거된다. 따라서 $㉠\\times 2+㉡\\times 3$이 필요하다.`;
    return { stem: `연립방정식 $\\begin{cases}${a1}x-3y=${c1} \\cdots\\cdots ㉠ \\\\ ${a2}x+2y=${c2} \\cdots\\cdots ㉡\\end{cases}$에서 가감법으로 미지수 $y$를 없애기 위해 필요한 식은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_2_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randInt(2, 4), c1 = randInt(2, 6);
    const p = randInt(5, 8), q = randInt(2, 4);
    const x0 = randInt(2, 4), y0 = k * x0 - c1;
    const c2 = p * x0 - q * y0;
    const aVal = p - q * k;
    const rhs = c2 - q * c1;
    const solution = `$${p}x-${q}(${k}x-${c1})=${c2}$를 정리하면 $${aVal}x=${rhs}$이므로 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}y=${k}x-${c1} \\cdots\\cdots ㉠ \\\\ ${p}x-${q}y=${c2} \\cdots\\cdots ㉡\\end{cases}$을 풀기 위하여 ㉡에 ㉠을 대입하여 $y$를 없앴더니 $ax=${rhs}$이 되었다. 이때 상수 $a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(aVal), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_2_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const y0 = -3, bVal = randInt(1, 4);
    const c1 = bVal - 2 * y0;
    const aVal = randNonZero(-5, 5);
    const c2 = 2 * bVal + aVal * y0;
    const ans = aVal + bVal;
    const solution = `$b-2(${y0})=${c1}$에서 $b=${bVal}$이고, $2(${bVal})+a(${y0})=${c2}$에서 $a=${aVal}$이다.\n따라서 $a+b=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}x-2y=${c1} \\\\ 2x+ay=${c2}\\end{cases}$의 해가 $(b, ${y0})$일 때, $a+b$의 값을 구하시오. (단, $a$는 상수)`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_2_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(3, 6), b = randInt(1, a - 1);
    const c1 = 4 * a - 2 * (a + b), c2 = 3 * a + 4 * (a - b);
    const ans = a - b;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `괄호를 풀어 정리한 뒤 연립방정식을 풀면 $a=${a}$, $b=${b}$이다.\n따라서 $a-b=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}4x-2(x+y)=${c1} \\\\ 3x+4(x-y)=${c2}\\end{cases}$의 해가 $(a, b)$일 때, $a-b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_2_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const x0 = pick([1, 2, 3]), yNum = pick([-1, 1]), yDen = 2;
    const c1 = 5 * x0 + 4 * (yNum / 2) * 1; // tenths: 0.5x - 0.4y => 5*x0 - 4*(yNum/2) = 5*x0 - 2*yNum
    const d1 = 5 * x0 - 2 * yNum;
    const d2 = 3 * x0 + yNum;
    const ok = `$(${x0}, ${fracTex(yNum, 2)})$`;
    const wrongs = [`$(${x0}, ${fracTex(-yNum, 2)})$`, `$(${-x0}, ${fracTex(-yNum, 2)})$`, `$(${x0 + 1}, ${fracTex(yNum, 2)})$`, `$(${fracTex(yNum, 2)}, ${x0})$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `양변에 $10$을 곱하여 $\\begin{cases}5x-4y=${d1} \\\\ 3x+2y=${d2}\\end{cases}$을 풀면 $x=${x0}$, $y=${fracTex(yNum, 2)}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}0.5x-0.4y=${fmtDec1(d1)} \\\\ 0.3x+0.2y=${fmtDec1(d2)}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_2_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 5), y0 = randInt(-3, -1);
    const c1 = 2 * x0 - y0; // tenths
    const c2Num = 3 * x0 + 4 * y0;
    const ok = `$(${x0}, ${y0})$`;
    const wrongs = [`$(${x0 - 1}, ${y0 - 2})$`, `$(${x0 + 1}, ${y0 - 1})$`, `$(${x0 + 2}, ${y0 - 3})$`, `$(${x0}, ${y0 - 2})$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `첫째 식에 $10$, 둘째 식에 $12$를 곱하여 연립방정식을 풀면 $(${x0}, ${y0})$이다.`;
    return { stem: `연립방정식 $\\begin{cases}0.2x-0.1y=${fmtDec1(c1)} \\\\ \\dfrac{x}{4}+\\dfrac{y}{3}=${fracTex(c2Num, 12)}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_2_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randInt(2, 5), bad = 2 * k;
    const { choices, answer } = mkMC(`$${bad}$`, [`$1$`, `$${bad - 2}$`, `$${bad + 2}$`, `$${bad + 4}$`]);
    const solution = `해가 없으려면 $\\dfrac{2}{1}=\\dfrac{-4}{-2}\\neq \\dfrac{a}{${k}}$이어야 하므로 $a\\neq ${bad}$이다.\n따라서 $a$의 값이 될 수 없는 것은 $${bad}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}2x-4y=a \\\\ x-2y=${k}\\end{cases}$의 해가 없을 때, 다음 중 상수 $a$의 값이 될 수 없는 것은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_2_019":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const h = randInt(9, 16), d = randInt(2, 6), w = h + d, perim = 2 * (w + h);
    const solution = `가로를 $x\\mathrm{cm}$, 세로를 $y\\mathrm{cm}$라 하면 $x=y+${d}$, $2(x+y)=${perim}$이다.\n이를 풀면 세로의 길이는 $${h}\\mathrm{cm}$이다.`;
    return { stem: `가로의 길이가 세로의 길이보다 $${d}\\mathrm{cm}$만큼 긴 직사각형의 둘레의 길이가 $${perim}\\mathrm{cm}$일 때, 이 직사각형의 세로의 길이는 몇 $\\mathrm{cm}$인지 구하시오.`, choices: [], answer: String(h), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_3_003":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 6), k = randInt(2, 4), b = a * k, c = b;
    const ans = a - b;
    const { choices, answer } = mkNumericMC(ans, [-4, -2, 2, 4]);
    const solution = `$(a, 0)$을 대입하면 $a=${a}$, $(0, b)$를 대입하면 $b=${b}$이다.\n따라서 $a-b=${ans}$이다.`;
    return { stem: `$(a, 0)$, $(0, b)$가 모두 $x$, $y$에 대한 일차방정식 $${k}x+y=${c}$의 해일 때, $a-b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_3_004":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 5), y0 = -randInt(1, 3);
    const s = mkSys2(x0, y0, -2, 3);
    const ok = `$\\begin{cases}${fmtLinEq(s.a1, s.b1, s.c1)} \\\\ ${fmtLinEq(s.a2, s.b2, s.c2)}\\end{cases}$`;
    const wrongs = [];
    while (wrongs.length < 4) {
      const w = mkSys2(x0, y0, -2, 3);
      const eq = `$\\begin{cases}${fmtLinEq(w.a1, w.b1, w.c1)} \\\\ ${fmtLinEq(w.a2, w.b2, w.c2 + pick([-2, -1, 1, 2]))}\\end{cases}$`;
      if (eq !== ok && !wrongs.includes(eq)) wrongs.push(eq);
    }
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `각 연립방정식에 $x=${x0}$, $y=${y0}$을 대입하여 두 식이 모두 성립하는 것은 ${answer}이다.`;
    return { stem: `다음 연립방정식 중 해가 $x=${x0}$, $y=${y0}$인 것은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_3_005":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a1 = randInt(2, 5), c1 = randInt(3, 9), c2 = randInt(2, 8);
    const ok = `$㉠\\times 2-㉡$`;
    const wrongs = [`$㉠\\times 2+㉡$`, `$㉠+㉡\\times 2$`, `$㉠-㉡\\times 2$`, `$㉠\\times 2+㉡\\times 2$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$y$의 계수의 부호가 같으므로 $㉠\\times 2-㉡$을 하면 $y$가 소거된다.`;
    return { stem: `연립방정식 $${a1}x+y=${c1}\\cdots\\cdots ㉠$, $x+2y=${c2}\\cdots\\cdots ㉡$에서 $y$를 없애기 위하여 필요한 식은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_3_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randInt(2, 4), b = randInt(2, 5), a = k * b;
    const p = randInt(2, 4), c2 = a + p * b;
    const ans = a + b;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `$x=${k}y$를 둘째 식에 대입하면 $y=${b}$, $x=${a}$이다.\n따라서 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x=${k}y \\\\ x+${p}y=${c2}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_3_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), y0 = a + 1;
    const c1 = 2 * a - 3 * y0;
    const bVal = randNonZero(-4, -1);
    const c2 = 5 * a + bVal * y0;
    const ans = a - bVal;
    const { choices, answer } = mkNumericMC(ans, [-4, -2, 2, 4]);
    const solution = `$(a, a+1)$을 첫째 식에 대입하면 $a=${a}$이고 해는 $(${a}, ${y0})$이다.\n둘째 식에 대입하면 $b=${bVal}$이므로 $a-b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2x-3y=${c1} \\\\ 5x+by=${c2}\\end{cases}$의 해가 $(a, a+1)$일 때, $a-b$의 값은? (단, $b$는 상수)`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_3_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 6), y0 = randInt(1, 5);
    const c1 = 2 * (x0 + y0) - 4 * x0;
    const c2 = 3 * x0 + 4 * (x0 - y0);
    const ok = `$x=${x0}$, $y=${y0}$`;
    const wrongs = [`$x=-${x0}$, $y=${y0}$`, `$x=-${x0}$, $y=${y0 + 2}$`, `$x=${y0}$, $y=${x0}$`, `$x=${x0}$, $y=${y0 + 2}$`];
    wrongs.push(`$x=${x0 + 1}$, $y=${y0 + 1}$`, `$x=${x0 + 2}$, $y=${y0 - 1}$`);
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `두 식을 정리하여 연립하면 $x=${x0}$, $y=${y0}$이다.\n따라서 정답은 ${answer}이다.`;
    return { stem: `연립방정식 $\\begin{cases}2(x+y)-4x=${c1} \\\\ 3x+4(x-y)=${c2}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_3_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = pick([2, 4, 6]), b = pick([-5, -2, -1, 1, 2]);
    // wait: (y-1)/3 integer -> pick b in [-5, -2, 1, 4]
    const bV = pick([-5, -2, 1, 4]), aV = pick([2, 6]);
    const c1 = aV - (bV - 1) / 3;
    const c2Num = aV - 2 * bV; // over 6
    const ans = aV * bV;
    const { choices, answer } = mkNumericMC(ans, [-4, -2, 2, 4]);
    const solution = `첫째 식에 $3$, 둘째 식에 $6$을 곱하여 풀면 $x=${aV}$, $y=${bV}$이다.\n따라서 $ab=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}x-\\dfrac{y-1}{3}=${c1} \\\\ \\dfrac{x}{6}-\\dfrac{y}{3}=${fracTex(c2Num, 6)}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $ab$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_3_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = pick([-6, -4, 4, 6]), b = pick([3, 5, 7]);
    // (3x+2y)/2 = (2x-2y)/3 => 9x+6y = 4x-4y => 5x = -10y => x = -2y!
    // So set a = -2*b!
    const bV = randInt(2, 5), aV = -2 * bV;
    const c2 = aV - 5 * bV; // tenths
    const ans = bV - aV;
    const solution = `첫째 식에서 $x=-2y$를 얻고 둘째 식에 $10$을 곱해 대입하면 $a=${aV}$, $b=${bV}$이다.\n따라서 $b-a=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}\\dfrac{3x+2y}{2}=\\dfrac{2x-2y}{3} \\\\ 0.1x-0.5y=${fmtDec1(c2)}\\end{cases}$의 해가 $(a, b)$일 때, $b-a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_3_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randInt(2, 4), c1 = randInt(2, 5), c2 = randInt(2, 5);
    const ok = `$\\begin{cases}x-y=${c1} \\\\ ${k}x-${k}y=${c1}\\end{cases}$`;
    const wrongs = [
      `$\\begin{cases}x+y=${c1} \\\\ 2x+y=${c2}\\end{cases}$`,
      `$\\begin{cases}x-y=${c1} \\\\ 2x-2y=${2 * c1}\\end{cases}$`,
      `$\\begin{cases}x+y=${c1 + 1} \\\\ x-y=${c2}\\end{cases}$`,
      `$\\begin{cases}x-y=${c1 + 1} \\\\ 2x+2y=${c2}\\end{cases}$`
    ];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `두 일차방정식에서 $x$, $y$의 계수의 비는 같고 상수항의 비는 다른 것은 ${answer}이므로 해가 없다.`;
    return { stem: "다음 중 해가 없는 연립방정식은?", choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_3_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(-3, 2), y0 = randInt(2, 5);
    const aVal = randInt(1, 4), bVal = randInt(2, 5);
    const c2 = x0 + 3 * y0, c3 = 2 * x0 - 3 * y0;
    const c4 = x0 + bVal * y0;
    const bFromEq = aVal * x0 + y0;
    // Wait: original has ax + y = b and x + by = 6 (same b!).
    // So pick bVal first, c4 = x0 + bVal*y0, then aVal = (bVal - y0)/x0!
    // Let x0 = -2, y0 = 4 => (bVal - 4) even -> bVal = 2 => aVal = 1.
    const bV = pick([2, 4, 6]), xV = -2, yV = 4;
    const aV = (bV - yV) / xV;
    const ans = aV + bV;
    const solution = `$\\begin{cases}x+3y=${xV + 3 * yV} \\\\ 2x-3y=${2 * xV - 3 * yV}\\end{cases}$을 풀면 $x=${xV}$, $y=${yV}$이다.\n나머지 두 식에 대입하면 $a=${aV}$, $b=${bV}$이므로 $a+b=${ans}$이다.`;
    return { stem: `두 연립방정식 $\\begin{cases}ax+y=b \\\\ x+3y=${xV + 3 * yV}\\end{cases}$, $\\begin{cases}2x-3y=${2 * xV - 3 * yV} \\\\ x+by=${xV + bV * yV}\\end{cases}$의 해가 서로 같을 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_3_015":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = pick([2, 3]);
    const t = randInt(1, 3), u = k * t;
    const diff = 9 * (u - t), orig = 10 * t + u;
    const solution = `십의 자리 숫자를 $x$, 일의 자리 숫자를 $y$라 하면 $y=${k}x$, $10y+x=10x+y+${diff}$이다.\n이를 풀면 $x=${t}$, $y=${u}$이므로 처음 수는 $${orig}$이다.`;
    return { stem: `두 자리의 자연수에서 일의 자리의 숫자는 십의 자리의 숫자의 $${k}$배이고, 일의 자리와 십의 자리의 숫자를 바꾼 수는 처음 수보다 $${diff}$만큼 크다. 이때 처음 수를 구하시오.`, choices: [], answer: String(orig), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_3_016":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const past = randInt(4, 7), yPast = randInt(3, 6), mult = pick([3, 4]);
    const xPast = mult * yPast, diff = xPast - yPast;
    const xNow = xPast + past, yNow = yPast + past, ans = xNow + yNow;
    const solution = `현재 삼촌과 조카의 나이를 각각 $x$세, $y$세라 하면 $x-y=${diff}$, $x-${past}=${mult}(y-${past})$이다.\n이를 풀면 $x=${xNow}$, $y=${yNow}$이므로 나이의 합은 $${ans}$세이다.`;
    return { stem: `현재 삼촌의 나이는 조카의 나이보다 $${diff}$세가 많고, $${past}$년 전에는 삼촌의 나이가 조카의 나이의 $${mult}$배였다고 한다. 현재 두 사람의 나이의 합을 구하시오.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2b_u2_2_3_018":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const top = randInt(6, 12), d = randInt(3, 6), bot = top + d, h = pick([6, 8, 10]);
    const area = ((top + bot) * h) / 2;
    const solution = `윗변을 $x\\mathrm{cm}$, 아랫변을 $y\\mathrm{cm}$라 하면 $y-x=${d}$, $\\dfrac{1}{2}(x+y)\\times ${h}=${area}$이다.\n이를 풀면 윗변의 길이는 $${top}\\mathrm{cm}$이다.`;
    return { stem: `윗변의 길이가 아랫변의 길이보다 $${d}\\mathrm{cm}$만큼 짧고 높이가 $${h}\\mathrm{cm}$인 사다리꼴의 넓이가 $${area}\\mathrm{cm}^{2}$일 때, 윗변의 길이는 몇 $\\mathrm{cm}$인지 구하시오.`, choices: [], answer: String(top), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_1_003":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = pick([2, 3, 4]);
    const y4 = randInt(1, 3), y3 = y4 + aVal, y2 = y3 + aVal, y1 = y2 + aVal;
    const cTotal = aVal * 1 + 3 * y1;
    const bVal = y2, cVal = 4;
    const ans = aVal + bVal + cVal;
    const figure = drawTableK04({
      rows: [
        ['x', '1', '2', '3', 'c'],
        ['y', String(y1), 'b', String(y3), String(y4)]
      ],
      width: 340
    });
    return {
      stem: `일차방정식 $ax+3y=${cTotal}$의 해 $(x, y)$를 나타낸 표가 다음과 같을 때, $a+b+c$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$(1, ${y1})$을 대입하면 $a=${aVal}$이다. $(2, b)$에서 $b=${bVal}$, $(c, ${y4})$에서 $c=${cVal}$이므로 $a+b+c=${ans}$이다.`,
      figure
    };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_1_005":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 5), y0 = randInt(1, 3);
    const aVal = randNonZero(-4, 4), bVal = randInt(2, 5);
    const c1 = x0 - aVal * y0, c2 = 2 * bVal * x0 + y0;
    const ans = aVal - bVal;
    const { choices, answer } = mkNumericMC(ans, [-4, -2, 2, 4]);
    const solution = `$(${x0}, ${y0})$을 대입하면 $a=${aVal}$, $b=${bVal}$이다.\n따라서 $a-b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x-ay=${c1} \\\\ 2bx+y=${c2}\\end{cases}$의 해가 $(${x0}, ${y0})$일 때, $a-b$의 값은? (단, $a, b$는 상수)`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_1_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randNonZero(-4, 4), y0 = randNonZero(-4, 4);
    const c1 = 2 * x0 + 5 * y0, c2 = x0 + 2 * y0;
    const ok = `$x=${x0}$, $y=${y0}$`;
    const wrongs = [`$x=${-x0}$, $y=${-y0}$`, `$x=${y0}$, $y=${x0}$`, `$x=${-y0}$, $y=${-x0}$`, `$x=${x0 + 1}$, $y=${y0 - 1}$`, `$x=${x0 - 1}$, $y=${y0 + 2}$`, `$x=${x0 + 2}$, $y=${y0 + 1}$`];
    if (x0 === y0) wrongs[1] = `$x=${x0 + 2}$, $y=${y0 - 2}$`;
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `둘째 식에 $2$를 곱해 첫째 식에서 빼면 $y=${y0}$, $x=${x0}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2x+5y=${c1} \\\\ x+2y=${c2}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_1_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(2, 5), bVal = randInt(2, 5);
    const x0 = 1, y0 = 2;
    const c1 = aVal * x0 + bVal * y0, c2 = bVal * x0 - aVal * y0;
    const ans = aVal * bVal;
    const { choices, answer } = mkNumericMC(ans, [-3, -1, 1, 2]);
    const solution = `$x=${x0}$, $y=${y0}$을 대입하여 연립하면 $a=${aVal}$, $b=${bVal}$이므로 $ab=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}ax+by=${c1} \\\\ bx-ay=${c2}\\end{cases}$의 해가 $x=${x0}$, $y=${y0}$일 때, $ab$의 값은? (단, $a, b$는 상수)`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_1_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randInt(2, 4), x0 = 3 * k, y0 = 4 * k;
    const c = 5 * x0 - 3 * y0, ans = x0 + y0;
    const solution = `$x:y=3:4$에서 $x=3k$, $y=4k$라 하고 $5x-3y=${c}$에 대입하면 $k=${k}$이다.\n따라서 $x=${x0}$, $y=${y0}$이므로 $x+y=${ans}$이다.`;
    return { stem: `일차방정식 $5x-3y=${c}$를 만족하는 $x$, $y$의 값 중에서 $x:y=3:4$인 $x$, $y$에 대하여 $x+y$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_1_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = randInt(-3, 2);
    const c1 = 3 * a + 2 * (b + 1), c2 = 2 * (a - 3 * b) + b;
    const ans = a + b;
    const solution = `식을 정리하여 풀면 $x=${a}$, $y=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}3x+2(y+1)=${c1} \\\\ 2(x-3y)+y=${c2}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_1_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const y0 = -4, x0 = pick([3, 6, 9]);
    const aVal = x0 / 3 - y0;
    const c2 = (2 * x0) / 3 + y0 / 4;
    const solution = `둘째 식에 $y=-4$를 대입하면 $x=${x0}$이다.\n이를 첫째 식에 대입하면 $a=${aVal}$이다.`;
    return { stem: `주어진 연립방정식 $\\begin{cases}\\dfrac{1}{3}x-y=a \\\\ \\dfrac{2}{3}x+\\dfrac{1}{4}y=${c2}\\end{cases}$을 만족시키는 $y$의 값이 $-4$일 때, 상수 $a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(aVal), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_1_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const x0 = randInt(1, 4), y0 = randNonZero(-3, 3);
    const c1 = 3 * x0 - y0, c2 = 2 * x0 + 5 * y0;
    const ok = `$x=${x0}$, $y=${y0}$`;
    const wrongs = [`$x=${-x0}$, $y=${-y0}$`, `$x=${-x0}$, $y=${y0}$`, `$x=${x0}$, $y=${-y0}$`, `$x=${y0}$, $y=${-x0}$`];
    if (x0 === y0 || x0 === -y0) wrongs[4] = `$x=${x0 + 1}$, $y=${y0 + 1}$`;
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `양변에 $10$을 곱하여 $\\begin{cases}3x-y=${c1} \\\\ 2x+5y=${c2}\\end{cases}$을 풀면 $x=${x0}$, $y=${y0}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}0.3x-0.1y=${fmtDec1(c1)} \\\\ 0.2x+0.5y=${fmtDec1(c2)}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_1_015":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = randInt(1, 4);
    const v = 5 * a - b, c2 = 3 * a + 2 * b;
    // make 5a - b == 3a + 2b => 2a = 3b => set b=2k, a=3k!
    const k = randInt(1, 3), aV = 3 * k, bV = 2 * k, rhs = 5 * aV - bV, ans = aV + bV;
    const solution = `$5x-y=${rhs}$, $3x+2y=${rhs}$을 연립하여 풀면 $x=${aV}$, $y=${bV}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $5x-y=3x+2y=${rhs}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_1_017":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const t = randInt(1, 4), d = randInt(3, 5), u = t + d;
    const sumD = t + u, diff = 9 * d, orig = 10 * t + u;
    const { choices, answer } = mkMC(`$${orig}$`, [`$${10 * u + t}$`, `$${10 * (t + 1) + u - 1}$`, `$${10 * (t + 2) + Math.max(0, u - 2)}$`, `$${10 * (u - 1) + t + 1}$`, `$${orig + 9}$`, `$${orig - 9}$`]);
    const solution = `십의 자리 숫자를 $x$, 일의 자리 숫자를 $y$라 하면 $x+y=${sumD}$, $10y+x=10x+y+${diff}$이다.\n이를 풀면 처음 수는 $${orig}$이다.`;
    return { stem: `두 자리 자연수가 있다. 각 자리의 숫자의 합은 $${sumD}$이고, 일의 자리와 십의 자리의 숫자를 바꾼 수는 처음 수보다 $${diff}$가 크다고 한다고 할 때, 처음 수는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_2_005":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(3, 6), y0 = randInt(-3, -1), c1 = x0 + y0;
    const aVal = randInt(2, 5), c2 = 3 * x0 - aVal * y0;
    const ans = aVal - y0;
    const { choices, answer } = mkNumericMC(ans, [-4, -2, 2, 4]);
    const solution = `$${x0}+b=${c1}$에서 $b=${y0}$이고, $3(${x0})-a(${y0})=${c2}$에서 $a=${aVal}$이다.\n따라서 $a-b=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}x+y=${c1} \\\\ 3x-ay=${c2}\\end{cases}$의 해가 $(${x0}, b)$일 때, $a-b$의 값은? (단, $a$는 상수)`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_2_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const c1 = randInt(6, 14), c2 = randInt(2, 8), aVal = c1 + c2;
    const solution = `㉡을 ㉠에 대입하면 $4x-(2x+${c2})=${c1}$, $2x=${aVal}$이므로 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}4x-3y=${c1} \\cdots\\cdots ㉠ \\\\ 3y=2x+${c2} \\cdots\\cdots ㉡\\end{cases}$을 풀기 위하여 ㉡을 ㉠에 대입하였더니 $2x=a$가 되었다. 이때 상수 $a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(aVal), solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_2_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = randInt(1, 3);
    const c1 = 2 * a - 3 * b, c2 = 4 * a - 9 * b, ans = 2 * a * b;
    const solution = `가감법으로 풀면 $x=${a}$, $y=${b}$이므로 $2ab=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2x-3y=${c1} \\\\ 4x-9y=${c2}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $2ab$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_2_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const x0 = randInt(2, 5), y0 = randInt(-3, -1);
    const c1 = 2 * x0 - 3 * y0, c2 = 5 * x0 + 2 * y0, aVal = x0 - 2 * y0;
    const { choices, answer } = mkNumericMC(aVal, [-4, -2, 2, 4]);
    const solution = `연립방정식을 풀면 $x=${x0}$, $y=${y0}$이므로 $a=${x0}-2(${y0})=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2x-3y=${c1} \\\\ 5x+2y=${c2}\\end{cases}$의 해가 일차방정식 $x-2y=a$의 해일 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_2_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const p = randInt(1, 4), q = randInt(-2, 3);
    const c1 = 3 * p + 5 * q, c2 = -9 * p - q, ans = p + q;
    const solution = `$(3, -1)$을 대입하여 연립하면 $p=${p}$, $q=${q}$이므로 $p+q=${ans}$이다.`;
    return { stem: `주어진 조건에서 주어진 연립방정식 $\\begin{cases}px-5qy=${c1} \\\\ -3px+qy=${c2}\\end{cases}$의 해가 $(3, -1)$일 때, $p+q$의 값을 구하시오. (단, $p, q$는 상수)`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_2_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const y0 = randInt(1, 4), x0 = 3 * y0;
    const c1 = 3 * x0 - y0, aVal = randInt(2, 6), c2 = -x0 + aVal * y0;
    const solution = `$x=3y$를 $3x-y=${c1}$에 대입하면 $y=${y0}$, $x=${x0}$이다.\n둘째 식에 대입하면 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}3x-y=${c1} \\\\ -x+ay=${c2}\\end{cases}$을 만족하는 $x$의 값이 $y$의 값의 $3$배일 때, 상수 $a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(aVal), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_2_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(1, 4), b = randInt(2, 5);
    const c1 = a - 2 * (b - 1), c2 = -5 * a + 9, rhsDiff = 2 * (b - a);
    // -5x + 9 = 2(y - x) => pick c2 = 2(b - a) + 5a = 3a + 2b!
    const cConst = 3 * a + 2 * b;
    const ans = b - a;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `두 식을 정리하여 연립하면 $x=${a}$, $y=${b}$이므로 $b-a=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}x-2(y-1)=${c1} \\\\ -5x+${cConst}=2(y-x)\\end{cases}$의 해가 $x=a$, $y=b$일 때, $b-a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_2_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 6), b = randInt(1, 5);
    const c1 = 2 * a + 4 * b, c2 = 5 * a - 3 * b, ans = a + b;
    const solution = `양변에 $10$을 곱하여 연립하면 $x=${a}$, $y=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}0.2x+0.4y=${fmtDec1(c1)} \\\\ 0.5x-0.3y=${fmtDec1(c2)}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_2_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(1, 4), b = -randInt(1, 4);
    const c1 = 5 * a - 3 * b, c2Num = 2 * a - 3 * b, ans = a + b;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `첫째 식에 $10$, 둘째 식에 $6$을 곱하여 풀면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}0.5x-0.3y=${fmtDec1(c1)} \\\\ \\dfrac{1}{3}x-\\dfrac{1}{2}y=${fracTex(c2Num, 6)}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_2_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randNonZero(-2, 2);
    const x0 = 3 * k - 5, y0 = 2 * k + 1;
    // 0.25x + 0.1y = c1 => 25x + 10y = 100*c1 -> use 0.2x + 0.1y or keep 0.25x + 0.1y with x0 even!
    const k2 = pick([-1, 1, 3]); // 3*k2 - 5 is even: -8, -2, 4
    const xv = 3 * k2 - 5, yv = 2 * k2 + 1;
    const c1 = (25 * xv + 10 * yv) / 100;
    const c1Str = Number.isInteger(c1 * 10) ? c1.toFixed(1) : c1.toFixed(2);
    const ok = `$x=${xv}$, $y=${yv}$`;
    const wrongs = [`$x=${xv - 3}$, $y=${yv}$`, `$x=${xv - 1}$, $y=${yv - 4}$`, `$x=${-xv}$, $y=${-yv}$`, `$x=${xv + 3}$, $y=${yv - 2}$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `첫째 식에 $20$, 둘째 식에 $6$을 곱하여 정리한 뒤 연립하면 $x=${xv}$, $y=${yv}$이다.`;
    return { stem: `주어진 연립방정식 $\\begin{cases}0.25x+0.1y=${c1Str} \\\\ \\dfrac{x+5}{3}=\\dfrac{y-1}{2}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_2_015":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const y0 = randInt(1, 4), aVal = randInt(1, 5);
    // a + 3*y0 = 2*a - y0 + c => c = 4*y0 - aVal
    const c = 4 * y0 - aVal;
    const k = aVal + 3 * y0, ans = aVal + k;
    const solution = `$y=${y0}$을 대입하면 $a+${3 * y0}=2a-${y0}${fmtConst(c, false)}$이므로 $a=${aVal}$이다.\n따라서 $k=${k}$이고 $a+k=${ans}$이다.`;
    return { stem: `주어진 조건에서 방정식 $x+3y=2x-y${fmtConst(c, false)}=k$의 해가 $x=a$, $y=${y0}$일 때, $a+k$의 값을 구하시오. (단, $k$는 상수)`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_2_017":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x2 = randInt(5, 11), x3 = randInt(3, 8), tot = x2 + x3, pts = 2 * x2 + 3 * x3;
    const { choices, answer } = mkNumericMC(x2, [-2, -1, 1, 2], v => `$${v}$골`);
    const solution = `$2$점 슛을 $x$골, $3$점 슛을 $y$골이라 하면 $x+y=${tot}$, $2x+3y=${pts}$이다.\n이를 풀면 $x=${x2}$골이다.`;
    return { stem: `민준이는 농구 경기에서 $2$점 슛과 $3$점 슛을 합하여 모두 $${tot}$골을 넣어 $${pts}$점을 얻었다. 민준이가 넣은 $2$점 슛은 몇 골인가?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_3_003":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(3, 6);
    const x4 = randInt(12, 18), x3 = x4 - aVal, x2 = x3 - aVal, x1 = x2 - aVal;
    const cTotal = x4 + aVal * 1;
    const bVal = 4, cVal = x3;
    const ans = aVal - bVal + cVal;
    const figure = drawTableK04({
      rows: [
        ['x', String(x1), String(x2), 'c', String(x4)],
        ['y', 'b', '3', '2', '1']
      ],
      width: 340
    });
    return {
      stem: `일차방정식 $x+ay=${cTotal}$의 해 $(x, y)$를 나타낸 표가 다음과 같을 때, $a-b+c$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$(${x4}, 1)$을 대입하면 $a=${aVal}$이다. $y=b$일 때 $b=4$, $y=2$일 때 $c=${cVal}$이므로 $a-b+c=${ans}$이다.`,
      figure
    };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_3_004":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const bVal = randInt(2, 5), y0 = randInt(1, 4);
    const c1 = 3 * bVal - 2 * y0, aVal = -bVal + 3 * y0;
    const ans = aVal - bVal;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `$3b-2(${y0})=${c1}$에서 $b=${bVal}$이고, $-${bVal}+3(${y0})=a$에서 $a=${aVal}$이다.\n따라서 $a-b=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}3x-2y=${c1} \\\\ -x+3y=a\\end{cases}$의 해가 $(b, ${y0})$일 때, $a-b$의 값은? (단, $a$는 상수)`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_3_005":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const y0 = randInt(2, 5), c1 = randInt(2, 5);
    // x + 4y = c1 => x = c1 - 4y; 2x + 3y = c2 => 2(c1 - 4y) + 3y = -5y + 2c1 = c2
    const x0 = c1 - 4 * y0, c2 = 2 * x0 + 3 * y0;
    const solution = `$-5y+${2 * c1}=${c2}$에서 $-5y=${c2 - 2 * c1}$이므로 (가)에 들어갈 수는 $${y0}$이다.`;
    return { stem: `아래는 연립방정식 $\\begin{cases}x+4y=${c1} \\cdots\\cdots ㉠ \\\\ 2x+3y=${c2} \\cdots\\cdots ㉡\\end{cases}$을 대입법으로 푸는 과정이다. ㉠에서 $x$를 $y$의 식으로 나타내면 $x=\\square \\cdots\\cdots ㉢$, ㉢을 ㉡에 대입하면 $-5y+${2 * c1}=${c2} \\therefore y=($가$)$, $y=($가$)$를 ㉢에 대입하면 $x=\\square$이다. (가)에 들어갈 수를 구하여라.`, choices: [], answer: String(y0), solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_3_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(1, 5), b = randNonZero(-4, 4);
    const c1 = 2 * a + 5 * b, c2 = 4 * a + b, ans = a + b;
    const solution = `가감법으로 풀면 $x=${a}$, $y=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2x+5y=${c1} \\\\ 4x+y=${c2}\\end{cases}$의 해가 $(a, b)$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_3_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(2, 5), bVal = randInt(1, 4);
    const x0 = -1, y0 = 2;
    const c1 = bVal * x0 + aVal * y0, c2 = aVal * x0 - 2 * bVal * y0;
    const ans = aVal - bVal;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `$x=${x0}$, $y=${y0}$을 대입하여 연립하면 $a=${aVal}$, $b=${bVal}$이므로 $a-b=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}bx+ay=${c1} \\\\ ax-2by=${c2}\\end{cases}$의 해가 $(${x0}, ${y0})$일 때, $a-b$의 값은? (단, $a, b$는 상수)`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_3_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(1, 4), y0 = -randInt(1, 4);
    const c1 = 3 * x0 - 4 * y0, c3 = 2 * x0 + 5 * y0, k = x0 + 3 * y0;
    const solution = `$3x-4y=${c1}$과 $2x+5y=${c3}$을 연립하면 $x=${x0}$, $y=${y0}$이므로 $k=${k}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}3x-4y=${c1} \\\\ x+3y=k\\end{cases}$의 해가 일차방정식 $2x+5y=${c3}$을 만족시킬 때, 상수 $k$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(k), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_3_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = 3, y0 = 2;
    const c2 = 2 * x0 - y0 - 4;
    const aNum = pick([1, 3, 5]);
    const rhs = x0 + (aNum * y0) / 2; // 3 + aNum
    const ok = `$${fracTex(aNum, 2)}$`;
    const x0m = pick([3, 6]), y0m = (2 * x0m) / 3;
    const c2m = 2 * x0m - y0m - 4;
    const rhsm = x0m + (aNum * y0m) / 2;
    const wrongs = [`$\\dfrac{1}{4}$`, `$\\dfrac{1}{2}$`, `$1$`, `$\\dfrac{5}{4}$`, `$\\dfrac{7}{4}$`, `$\\dfrac{9}{4}$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$x:y=3:2$에서 $2x=3y$이고 $2x-y-4=${c2}$와 연립하면 $x=3$, $y=2$이다.\n첫째 식에 대입하면 $a=${fracTex(aNum, 2)}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}x+ay=${rhs} \\\\ 2x-y-4=${c2}\\end{cases}$를 만족하는 $x$와 $y$의 값의 비가 $3:2$일 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_3_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(1, 4), b = randInt(1, 4);
    const c1 = 4 * (a - b) + 3 * b, c2 = 2 * (a + 2 * b) - a - b;
    const ans = a + b;
    const solution = `식을 정리하여 연립하면 $x=${a}$, $y=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}4(x-y)=${c1}-3y \\\\ 2(x+2y)=x+y+${c2}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_3_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randNonZero(-3, 3), y0 = randInt(1, 5);
    const c1 = 20 * x0 + 3 * y0, c2 = 5 * x0 - 1 + y0;
    const ok = `$x=${x0}$, $y=${y0}$`;
    const wrongs = [`$x=${x0 - 2}$, $y=${y0 + 5}$`, `$x=${x0 - 1}$, $y=${y0 + 3}$`, `$x=${-x0}$, $y=${-y0}$`, `$x=${x0 + 2}$, $y=${y0 - 4}$`, `$x=${x0 + 3}$, $y=${y0 + 1}$`, `$x=${x0 - 3}$, $y=${y0 - 1}$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `첫째 식에 $10$을 곱하고 둘째 식을 정리하여 풀면 $x=${x0}$, $y=${y0}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2x+0.3y=${fmtDec1(c1)} \\\\ 5x-(1-y)=${c2}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_3_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const x0 = randInt(2, 6), y0 = randNonZero(-3, 3);
    const c1Num = -2 * x0 + 3 * y0, c2 = 5 * x0 - 20 * y0;
    const ok = `$x=${x0}$, $y=${y0}$`;
    const wrongs = [`$x=${-x0 + 1}$, $y=${y0 + 4}$`, `$x=${-x0 + 2}$, $y=${y0 + 2}$`, `$x=${x0 - 1}$, $y=${y0}$`, `$x=${x0 + 1}$, $y=${y0 - 1}$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `첫째 식에 $2$, 둘째 식에 $10$을 곱하여 풀면 $x=${x0}$, $y=${y0}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}-x+\\dfrac{3}{2}y=${fracTex(c1Num, 2)} \\\\ 0.5x-2y=${fmtDec1(c2)}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_3_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const a = randInt(4, 8), b = randInt(1, 5);
    const c1 = 3 * a + 2 * b, c2Num = 3 * a - 2 * (a + b); // over 6
    const ans = a + b;
    const solution = `첫째 식에 $10$, 둘째 식에 $6$을 곱하여 풀면 $x=${a}$, $y=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}0.3x+0.2y=${fmtDec1(c1)} \\\\ \\dfrac{x}{2}-\\dfrac{x+y}{3}=${fracTex(c2Num, 6)}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_3_015":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 6), b = randInt(-4, -1);
    const v = -a + b;
    const c2 = v - (2 * a - b), c3 = v - (a - 5 * b);
    const ans = a - b;
    const solution = `$-x+y=2x-y${fmtConst(c2, false)}$와 $-x+y=x-5y${fmtConst(c3, false)}$을 연립하면 $x=${a}$, $y=${b}$이므로 $a-b=${ans}$이다.`;
    return { stem: `연립방정식 $-x+y=2x-y${fmtConst(c2, false)}=x-5y${fmtConst(c3, false)}$의 해가 $x=a$, $y=b$일 때, $a-b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_3_016":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const xBad = randInt(3, 5), yBad = (10 - 4 * xBad) / 3;
    // make (10 - 4*xBad) div by 3: xBad = 4 => yBad = -2! Or pick yBad = -2, c1 = 4*xBad + 3*yBad
    const xb = randInt(3, 6), yb = -2, c1 = 4 * xb + 3 * yb;
    const k = 2 * xb + yb;
    const { choices, answer } = mkNumericMC(k, [-8, -4, 4, 8]);
    const solution = `$x=${xb}$를 $4x+3y=${c1}$에 대입하면 $y=${yb}$이다.\n잘못 본 수를 $k$라 하면 $2(${xb})+(${yb})=k$이므로 $k=${k}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}4x+3y=${c1} \\\\ 2x+y=2\\end{cases}$를 푸는데 $2x+y=2$의 $2$를 잘못 보고 풀어서 $x=${xb}$를 얻었다. $2$를 얼마로 잘못 보고 풀었는지 고른 것은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2c_u4_1_3_017":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const t = randInt(5, 8), d = randInt(2, 4), u = t - d;
    const sumD = t + u, diff = 9 * d, orig = 10 * t + u;
    const { choices, answer } = mkMC(`$${orig}$`, [`$${10 * u + t}$`, `$${10 * (t - 1) + u + 1}$`, `$${10 * (t + 1) + u - 1}$`, `$${10 * (t - 2) + u + 2}$`, `$${orig + 9}$`, `$${orig - 9}$`, `$${orig + 18}$`, `$${orig - 18}$`]);
    const solution = `십의 자리 숫자를 $x$, 일의 자리 숫자를 $y$라 하면 $x+y=${sumD}$, $10y+x=10x+y-${diff}$이다.\n이를 풀면 처음 수는 $${orig}$이다.`;
    return { stem: `두 자리 자연수가 있다. 각 자리의 숫자의 합은 $${sumD}$이고, 일의 자리와 십의 자리의 숫자를 바꾼 수는 처음 수보다 $${diff}$이 작다고 한다고 할 때, 처음 수는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_1_005":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randNonZero(-4, 4), x0 = -4, y0 = -2, c = -3 * x0 + aVal * y0;
    const { choices, answer } = mkNumericMC(aVal, [-2, -1, 1, 2]);
    const solution = `$(-4, -2)$를 대입하면 $12-2a=${c}$이므로 $a=${aVal}$이다.`;
    return { stem: `일차방정식 $-3x+ay=${c}$의 한 해가 $(-4, -2)$일 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_1_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 5), y0 = -randInt(1, 3);
    const mkS = (ok) => {
      const s = mkSys2(x0, y0, -2, 3);
      return `$\\begin{cases}${fmtLinEq(s.a1, s.b1, s.c1)} \\\\ ${fmtLinEq(s.a2, s.b2, s.c2 + (ok ? 0 : pick([-2, -1, 1, 2])))}\\end{cases}$`;
    };
    const labels = ["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ"];
    const pool = shuffle([{ t: mkS(true), ok: true }, { t: mkS(true), ok: true }, { t: mkS(false), ok: false }, { t: mkS(false), ok: false }, { t: mkS(false), ok: false }]);
    const okStr = pool.map((x, i) => x.ok ? labels[i] : null).filter(Boolean).join(", ");
    const cands = ["ㄱ, ㄴ", "ㄱ, ㄹ", "ㄴ, ㄷ", "ㄷ, ㅁ", "ㄹ, ㅁ", "ㄱ, ㄷ"];
    const { choices, answer } = mkMC(okStr, cands.filter(p => p !== okStr));
    const listStr = pool.map((x, i) => `${labels[i]}. ${x.t}`).join(" ");
    const solution = `$x=${x0}$, $y=${y0}$을 대입하여 두 식이 모두 성립하는 것은 ${okStr}이다.`;
    return { stem: `다음 중 해가 $x=${x0}$, $y=${y0}$인 연립방정식을 모두 고른 것은?\n${listStr}`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_1_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 6), b = randInt(1, 4);
    const c1 = 3 * a - 4 * b, c2 = 2 * a - 3 * b, ans = a + b;
    const solution = `가감법으로 풀면 $x=${a}$, $y=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}3x-4y=${c1} \\\\ 2x-3y=${c2}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_1_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const p = pick([3, 6]), q = pick([4, 8]);
    const c1 = p / 3 + q / 4, c2 = 3 * p + 2 * (q - 4), ans = p + q;
    const solution = `첫째 식에 $12$를 곱하고 둘째 식을 정리하여 풀면 $p=${p}$, $q=${q}$이므로 $p+q=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}\\dfrac{x}{3}+\\dfrac{y}{4}=${c1} \\\\ 3x+2(y-4)=${c2}\\end{cases}$의 해를 $(p, q)$라고 할 때, $p+q$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_1_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(1, 4), b = -randInt(1, 3);
    const c1 = 2 * a + 3 * b, c2Num = 3 * a + 4 * b, ans = b - a;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `첫째 식에 $10$, 둘째 식에 $6$을 곱하여 풀면 $x=${a}$, $y=${b}$이므로 $b-a=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}0.2x+0.3y=${fmtDec1(c1)} \\\\ \\dfrac{1}{2}x+\\dfrac{2}{3}y=${fracTex(c2Num, 6)}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $b-a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_1_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const y0 = randInt(2, 5), x0 = randInt(2, 5), c1 = 2 * x0 + y0;
    const aVal = randInt(2, 7), c2 = aVal * x0 - 7 * y0;
    const solution = `$y=${y0}$을 첫째 식에 대입하면 $x=${x0}$이고, 둘째 식에 대입하면 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2x+y=${c1} \\\\ ax-7y=${c2}\\end{cases}$을 만족시키는 $y$의 값이 $${y0}$일 때, $a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(aVal), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_1_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = randInt(1, 4);
    const V = a + 4, c1 = V - (4 * a - 3 * b), c2 = V - (3 * a - b), ans = a + b;
    const solution = `$4x-3y${fmtConst(c1, false)}=x+4$, $3x-y${fmtConst(c2, false)}=x+4$를 연립하면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $4x-3y${fmtConst(c1, false)}=3x-y${fmtConst(c2, false)}=x+4$의 해를 $(a, b)$라 할 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_1_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const y0 = randInt(1, 4), x0 = 3 * y0;
    const c1 = x0 + y0, aVal = 2 * x0 - y0;
    const { choices, answer } = mkNumericMC(aVal, [-4, -2, 2, 4]);
    const solution = `$x=3y$를 $x+y=${c1}$에 대입하면 $y=${y0}$, $x=${x0}$이므로 $a=${aVal}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}x+y=${c1} \\\\ 2x-y=a\\end{cases}$를 만족시키는 $x$의 값이 $y$의 값의 $3$배일 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_2_003":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(1, 3), y0 = randInt(1, 3);
    const mkE = (ok) => {
      const a = randNonZero(-3, 3), b = randNonZero(-3, 3);
      return `$${fmtLinEq(a, b, a * x0 + b * y0 + (ok ? 0 : pick([-2, -1, 1, 2])))}$`;
    };
    const labels = ["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ"];
    const pool = shuffle([{ t: mkE(true), ok: true }, { t: mkE(true), ok: true }, { t: mkE(false), ok: false }, { t: mkE(false), ok: false }, { t: mkE(false), ok: false }]);
    const okStr = pool.map((x, i) => x.ok ? labels[i] : null).filter(Boolean).join(", ");
    const cands = ["ㄱ, ㄴ", "ㄱ, ㄹ", "ㄱ, ㅁ", "ㄴ, ㄹ", "ㄷ, ㅁ", "ㄴ, ㄷ"];
    const { choices, answer } = mkMC(okStr, cands.filter(p => p !== okStr));
    const bogi = pool.map((x, i) => `${labels[i]}. ${x.t}`).join(" ");
    const solution = `$x=${x0}$, $y=${y0}$을 대입하여 등식이 성립하는 것은 ${okStr}이다.`;
    return { stem: `다음 <보기> 중 $x=${x0}$, $y=${y0}$이 해인 일차방정식을 모두 고른 것은?\n<보기> ${bogi}`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_2_004":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(2, 5), c = 3 * (2 * aVal) + 2 * (3 * aVal); // 12*aVal
    const { choices, answer } = mkNumericMC(aVal, [-3, -1, 1, 2]);
    const solution = `$x=2a$, $y=3a$를 대입하면 $12a=${c}$이므로 $a=${aVal}$이다.`;
    return { stem: `일차방정식 $3x+2y=${c}$의 한 해가 $(2a, 3a)$일 때, $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_2_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const m = randInt(3, 6), n = randInt(1, m - 1);
    const c1 = 3 * m + 2 * n, c2 = m - 2 * n, ans = m * m - n * n;
    const { choices, answer } = mkNumericMC(ans, [-6, -2, 4, 8]);
    const solution = `두 식을 더하면 $4x=${c1 + c2}$, $x=${m}$, $y=${n}$이므로 $m^{2}-n^{2}=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}3x+2y=${c1} \\\\ x-2y=${c2}\\end{cases}$의 해를 $x=m$, $y=n$이라 할 때, $m^{2}-n^{2}$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_2_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randNonZero(-3, 3), c1Const = randInt(2, 6), b = -a + c1Const;
    const c1 = 3 * a + 2 * b, ans = a - b;
    const solution = `$y=-x+${c1Const}$를 첫째 식에 대입하면 $x=${a}$, $y=${b}$이므로 $a-b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}3x+2y=${c1} \\\\ y=-x+${c1Const}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a-b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_2_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = pick([3, 6]), b = pick([2, 4, 6]);
    const c1 = a / 3 + b / 2, c2Num = 3 * a - 2 * b, ans = a + b;
    const solution = `첫째 식에 $6$, 둘째 식에 $12$를 곱하여 풀면 $x=${a}$, $y=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `주어진 연립방정식 $\\begin{cases}\\dfrac{1}{3}x+\\dfrac{1}{2}y=${c1} \\\\ \\dfrac{1}{4}x-\\dfrac{1}{6}y=${fracTex(c2Num, 12)}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_2_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const m = randInt(1, 4), n = -randInt(1, 4);
    const c1 = 2 * m - n, c2 = m + 3 * n, ans = m + n;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `양변에 $10$을 곱하여 $\\begin{cases}2x-y=${c1} \\\\ x+3y=${c2}\\end{cases}$을 풀면 $m=${m}$, $n=${n}$이므로 $m+n=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}0.2x-0.1y=${fmtDec1(c1)} \\\\ 0.1x+0.3y=${fmtDec1(c2)}\\end{cases}$의 해를 $(m, n)$이라 할 때, $m+n$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_2_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const a = pick([4, 6, 8]), b = pick([3, 6]);
    const c1 = 4 * a - 3 * b, c2 = a / 2 - b / 3, ans = a + b;
    const solution = `첫째 식에 $10$, 둘째 식에 $6$을 곱하여 풀면 $x=${a}$, $y=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}0.4x-0.3y=${fmtDec1(c1)} \\\\ \\dfrac{1}{2}x-\\dfrac{1}{3}y=${c2}\\end{cases}$의 해를 $x=a$, $y=b$라 할 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_2_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = -randInt(2, 5), y0 = -2 * x0 - 5;
    const aVal = randInt(2, 5), c1 = 3 * x0 + aVal * y0;
    const { choices, answer } = mkNumericMC(aVal, [-4, -2, -1, 2]);
    const solution = `$x=${x0}$을 둘째 식에 대입하면 $y=${y0}$이다.\n이를 첫째 식에 대입하면 $a=${aVal}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}3x+ay=${c1} \\\\ -2x-y=5\\end{cases}$을 만족시키는 $x$의 값이 $${x0}$일 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_2_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(1, 3), y0 = -randInt(1, 3);
    const c1 = 3 * x0 + 2 * y0, c3 = 2 * x0 + 3 * y0;
    const aVal = randInt(1, 4), c2 = aVal * x0 - y0;
    const { choices, answer } = mkNumericMC(aVal, [1, 2, 3, 4]);
    const solution = `$3x+2y=${c1}$과 $2x+3y=${c3}$을 연립하면 $x=${x0}$, $y=${y0}$이다.\n이를 둘째 식에 대입하면 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}3x+2y=${c1} \\\\ ax-y=${c2}\\end{cases}$의 해가 일차방정식 $2x+3y=${c3}$을 만족시킬 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_2_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 6), b = -randInt(1, 4);
    // 3x - y = 5x + y => -2x = 2y => y = -x! So set b = -a!
    const aV = randInt(2, 6), bV = -aV;
    const V = 3 * aV - bV;
    const c = V - (aV + 2 * bV);
    const ans = aV - bV;
    const { choices, answer } = mkNumericMC(ans, [-4, -2, 2, 4]);
    const solution = `$3x-y=5x+y$에서 $y=-x$를 얻고, $3x-y=x+2y${fmtConst(c, false)}$에 대입하면 $a=${aV}$, $b=${bV}$이므로 $a-b=${ans}$이다.`;
    return { stem: `연립방정식 $3x-y=5x+y=x+2y${fmtConst(c, false)}$의 해가 $x=a$, $y=b$일 때, $a-b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_2_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const y0 = randInt(1, 4), x0 = 2 * y0;
    const c1 = x0 - 3 * y0, aVal = randNonZero(-8, -2), c2 = 3 * x0 - y0 + aVal;
    const solution = `$x=2y$를 첫째 식에 대입하면 $y=${y0}$, $x=${x0}$이다.\n둘째 식에 대입하면 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x-3y=${c1} \\\\ 3x-y=${c2}-a\\end{cases}$를 만족시키는 $x$의 값이 $y$의 값의 $2$배일 때, 상수 $a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(aVal), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_2_015":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 4), y0 = randInt(1, 3);
    const c1 = 3 * x0 - 2 * y0, c4 = 2 * x0 + y0;
    const aVal = randNonZero(-5, -1), bVal = randNonZero(-4, -1);
    const c2 = x0 + aVal * y0, c3 = bVal * x0 + 3 * y0;
    const ans = aVal + bVal;
    const solution = `$\\begin{cases}3x-2y=${c1} \\\\ 2x+y=${c4}\\end{cases}$을 풀면 $x=${x0}$, $y=${y0}$이다.\n나머지 식에 대입하면 $a=${aVal}$, $b=${bVal}$이므로 $a+b=${ans}$이다.`;
    return { stem: `두 연립방정식 $\\begin{cases}3x-2y=${c1} \\\\ x+ay=${c2}\\end{cases}$, $\\begin{cases}bx+3y=${c3} \\\\ 2x+y=${c4}\\end{cases}$의 해가 서로 같을 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_3_004":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(2, 5), x1 = 3, y1 = randInt(3, 6), c = 3 * aVal + 2 * y1;
    // ax + 2y = c, at x=-3 => 2y = c + 3a = 6a + 2y1 => y = 3a + y1? No, if a<0, y small!
    const aV = -randInt(1, 3), y1V = randInt(4, 7), cV = aV * 3 + 2 * y1V;
    const y2 = (cV + 3 * aV) / 2;
    const { choices, answer } = mkNumericMC(y2, [-4, -3, -2, -1]);
    const solution = `$x=3$, $y=${y1V}$을 대입하면 $a=${aV}$이다.\n$x=-3$을 대입하면 $y=${y2}$이다.`;
    return { stem: `일차방정식 $ax+2y=${cV}$에서 $x=3$일 때 $y=${y1V}$이다. $x=-3$일 때 $y$의 값은? (단, $a$는 상수)`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_3_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 6), b = randInt(1, 4);
    const c1 = -5 * a + 3 * b, c2 = 3 * a - 2 * b, ans = a + b;
    const solution = `가감법으로 풀면 $x=${a}$, $y=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}-5x+3y=${c1} \\\\ 3x-2y=${c2}\\end{cases}$의 해가 $(a, b)$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_3_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const b = -randInt(1, 4), c1 = randInt(3, 7), a = 3 * b + c1;
    const c2 = 2 * a - 3 * b, ans = a + b;
    const solution = `$x=3y+${c1}$을 둘째 식에 대입하면 $y=${b}$, $x=${a}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x=3y+${c1} \\\\ 2x-3y=${c2}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_3_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const m = pick([2, 4, 6]), n = pick([1, 2, 3]);
    const c1Num = 3 * m - 2 * n, c2Num = 3 * m - 4 * n, ans = m - n;
    const solution = `첫째 식에 $10$, 둘째 식에 $6$을 곱하여 풀면 $m=${m}$, $n=${n}$이므로 $m-n=${ans}$이다.`;
    return { stem: `주어진 연립방정식 $\\begin{cases}\\dfrac{3}{10}x-\\dfrac{1}{5}y=${fracTex(c1Num, 10)} \\\\ \\dfrac{1}{2}x-\\dfrac{2}{3}y=${fracTex(c2Num, 6)}\\end{cases}$의 해가 $(m, n)$일 때, $m-n$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_3_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = pick([2, 4, 6]), b = pick([2, 4]);
    const c1 = 3 * a + 5 * b, c2 = a / 2 - b / 4, ans = a + b;
    const solution = `첫째 식에 $10$, 둘째 식에 $4$를 곱하여 풀면 $x=${a}$, $y=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}0.3x+0.5y=${fmtDec1(c1)} \\\\ \\dfrac{x}{2}-\\dfrac{y}{4}=${c2}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_3_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(2, 5), bVal = randInt(4, 8);
    const c1 = aVal + 2 * bVal, c2 = 2 + 2 * aVal, ans = bVal - aVal;
    const solution = `$(1, 2)$를 대입하면 $a+2b=${c1}$, $2+2a=${c2}$이므로 $a=${aVal}$, $b=${bVal}$이다.\n따라서 $b-a=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}ax+by=${c1} \\\\ 2x+ay=${c2}\\end{cases}$의 해가 $(1, 2)$일 때, 상수 $a$, $b$에 대하여 $b-a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_3_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 5), y0 = (3 * x0 - 1) / 2;
    const xv = pick([1, 3, 5]), yv = (3 * xv - 1) / 2;
    const c2 = 2 * xv + yv - 6; // 2x + y - 6 = c2 -> (x/2 + (y-6)/4 = (2x+y-6)/4)
    const aVal = pick([-2, -1, 1, 2, 3]);
    const c1 = 2 * xv + yv; // wait: 0.2x + 0.1y = a => a = (2*xv + yv)/10
    const xk = 3, yk = 4; // 3*3 - 2*4 = 1, (2*3+4)/10 = 1!
    const k = randInt(1, 3);
    const xV = 2 * k + 1, yV = 3 * k + 1; // 3(2k+1) - 2(3k+1) = 1
    // (2xV + yV) = 7k + 3 -> not always div by 10 unless k=1 (10 -> a=1), k=11..
    // Just use 3x - 2y = c3 where 2x + y = 10*aVal!
    const aV = pick([1, 2, 3]), xv2 = 2 * aV + 1, yv2 = 8 * aV - 2; // 2*xv2 + yv2 = 12*aV -> no, 2x+y = 10*aV => y = 10a - 2x
    const x2 = randInt(1, 3), y2 = 10 * aV - 2 * x2;
    const c3 = 3 * x2 - 2 * y2, rhs2Num = 2 * x2 + y2 - 6;
    const { choices, answer } = mkNumericMC(aV, [-2, -1, 1, 2]);
    const solution = `$\\dfrac{x}{2}+\\dfrac{y-6}{4}=${fracTex(rhs2Num, 4)}$과 $3x-2y=${c3}$을 연립하면 $x=${x2}$, $y=${y2}$이다.\n이를 첫째 식에 대입하면 $a=${aV}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}0.2x+0.1y=a \\\\ \\dfrac{x}{2}+\\dfrac{y-6}{4}=${fracTex(rhs2Num, 4)}\\end{cases}$의 해가 일차방정식 $3x-2y=${c3}$을 만족시킬 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_3_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const tuples = [[3, -2], [11, 2], [-5, -6], [7, 0]];
    const [a, b] = pick(tuples);
    const v1 = 2 * a + b, v2 = 5 * a + 3 * b, v3 = a - b;
    // (2x+y)/4 = (5x+3y+c2)/2 = (x-y+c3)/6
    // v1/4 == (v2+c2)/2 => c2 = v1/2 - v2; v1/4 == (v3+c3)/6 => c3 = 3*v1/2 - v3
    const c2 = v1 / 2 - v2, c3 = (3 * v1) / 2 - v3, ans = a - b;
    const solution = `$\\dfrac{2x+y}{4}=\\dfrac{5x+3y${fmtConst(c2, false)}}{2}$, $\\dfrac{2x+y}{4}=\\dfrac{x-y${fmtConst(c3, false)}}{6}$을 연립하면 $x=${a}$, $y=${b}$이므로 $a-b=${ans}$이다.`;
    return { stem: `연립방정식 $\\dfrac{2x+y}{4}=\\dfrac{5x+3y${fmtConst(c2, false)}}{2}=\\dfrac{x-y${fmtConst(c3, false)}}{6}$의 해가 $x=a$, $y=b$일 때, $a-b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2d_u2_2_3_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 5), y0 = 4 * x0 - 7;
    const c1 = 2 * x0 - y0, aVal = 3 * x0 + 2 * y0;
    const bVal = randNonZero(-4, 4), c4 = bVal * x0 + 2 * y0;
    const ans = bVal - aVal;
    const { choices, answer } = mkNumericMC(ans, [-4, -2, 2, 4]);
    const solution = `$\\begin{cases}2x-y=${c1} \\\\ y=4x-7\\end{cases}$을 풀면 $x=${x0}$, $y=${y0}$이다.\n나머지 식에 대입하면 $a=${aVal}$, $b=${bVal}$이므로 $b-a=${ans}$이다.`;
    return { stem: `아래 두 연립방정식의 해가 서로 같을 때, 상수 $a$, $b$에 관하여 $b-a$의 값은?\n$\\begin{cases}2x-y=${c1} \\\\ 3x+2y=a\\end{cases}$, $\\begin{cases}y=4x-7 \\\\ bx+2y=${c4}\\end{cases}$`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_1_004":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 4), y0 = -randInt(1, 3);
    const s = mkSys2(x0, y0, -3, 3);
    const ok = `$\\begin{cases}${fmtLinEq(s.a1, s.b1, s.c1)} \\\\ ${fmtLinEq(s.a2, s.b2, s.c2)}\\end{cases}$`;
    const wrongs = [];
    while (wrongs.length < 4) {
      const w = mkSys2(x0, y0, -3, 3);
      const eq = `$\\begin{cases}${fmtLinEq(w.a1, w.b1, w.c1)} \\\\ ${fmtLinEq(w.a2, w.b2, w.c2 + pick([-2, -1, 1, 2]))}\\end{cases}$`;
      if (eq !== ok && !wrongs.includes(eq)) wrongs.push(eq);
    }
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `각 연립방정식에 $x=${x0}$, $y=${y0}$을 대입하여 두 식이 모두 성립하는 것은 ${answer}이다.`;
    return { stem: `다음 연립방정식 중에서 해가 $x=${x0}$, $y=${y0}$인 것은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_1_005":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = -randInt(1, 4), y0 = randInt(2, 5);
    const aVal = 2 * x0 + y0, bVal = randInt(2, 5), c2 = bVal * x0 - 3 * y0;
    const ans = aVal + bVal;
    const solution = `$x=${x0}$, $y=${y0}$을 대입하면 $a=${aVal}$, $b=${bVal}$이므로 $a+b=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}2x+y=a \\\\ bx-3y=${c2}\\end{cases}$의 해가 $x=${x0}$, $y=${y0}$일 때, $a+b$의 값을 구하시오. (단, $a, b$는 상수)`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_1_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const y0 = randInt(1, 3), k = -randInt(2, 3), c1 = randInt(1, 4);
    const x0 = k * y0 + c1;
    const a2 = randInt(2, 4), b2 = randInt(5, 8);
    const c2 = a2 * x0 + b2 * y0;
    let wrongAns = -x0 + pick([-1, 1, 2]);
    while (wrongAns === y0 || wrongAns === x0) wrongAns++;
    const okList = [`$㉠$`, `$${k}y+${c1}$`, `$${a2 * k}y+${a2 * c1}$`, `$${y0}$`];
    const wrong = `$${wrongAns}$`;
    const { choices, answer } = mkMC(wrong, okList);
    const figure = drawTableK04({
      rows: [
        ['과정', '내용'],
        ['㉠', `x = ${k}y + ${c1}`],
        ['㉡', `${a2}x + ${b2}y = ${c2}`],
        ['대입', `( (가) )을(를) ㉡에 대입하면`],
        ['정리', `${a2}( (나) ) + ${b2}y = ${c2}`],
        ['전개', `(다) + ${b2}y = ${c2}`],
        ['해', `y = (라),  x = (마)`]
      ],
      width: 340
    });
    return {
      stem: `다음은 연립방정식을 대입법으로 푸는 과정이다. (가)~(마)에 알맞은 것으로 옳지 않은 것은?`,
      choices,
      answer,
      solution: `㉠을 ㉡에 대입하면 ${a2}(${k}y+${c1})+${b2}y=${c2}에서 $y=${y0}$, $x=${x0}$이므로 (마)는 $${x0}$이다.`,
      figure
    };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_1_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(1, 4), b = -randInt(1, 3);
    const c1 = 2 * a - b, c2 = a + 3 * b, ans = a * a + b * b;
    const solution = `대입법으로 풀면 $x=${a}$, $y=${b}$이므로 $a^{2}+b^{2}=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2x-y=${c1} \\\\ x+3y=${c2}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a^{2}+b^{2}$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_1_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(1, 4), bVal = randInt(1, 4);
    const x0 = 3, y0 = 2;
    const c1 = aVal * x0 - bVal * y0, c2 = bVal * x0 + aVal * y0, ans = aVal + bVal;
    const solution = `$x=3$, $y=2$를 대입하여 연립하면 $a=${aVal}$, $b=${bVal}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}ax-by=${c1} \\\\ bx+ay=${c2}\\end{cases}$의 해가 $x=3$, $y=2$일 때, 두 수 $a$, $b$에 대하여 $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_1_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(-3, 2), b = randInt(2, 5);
    const c1 = 2 * a + 3 * b, c2 = a - 3 * (b - 1), ans = a + b;
    const solution = `둘째 식을 정리하여 연립하면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2x+3y=${c1} \\\\ x-3(y-1)=${c2}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_1_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const b = pick([-3, -1, 1, 3]), a = pick([1, 2, 3]);
    const c1Num = 2 * a + b, c2Num = 2 * a - (b + 1), ans = a + b;
    const solution = `첫째 식에 $2$, 둘째 식에 $6$을 곱하여 풀면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x+\\dfrac{1}{2}y=${fracTex(c1Num, 2)} \\\\ \\dfrac{x}{3}-\\dfrac{y+1}{6}=${fracTex(c2Num, 6)}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_1_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = pick([2, 4, 6]), y0 = pick([3, 6]);
    const c1 = x0 / 2 + y0 / 3, c2 = 5 * x0 - 2 * y0;
    const ok = `$x=${x0}$, $y=${y0}$`;
    const wrongs = [`$x=${y0}$, $y=${x0}$`, `$x=${x0}$, $y=${-y0}$`, `$x=${-x0}$, $y=${y0}$`, `$x=${-x0}$, $y=${-y0}$`];
    if (x0 === y0) wrongs[0] = `$x=${x0 + 2}$, $y=${y0 - 2}$`;
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `첫째 식에 $6$, 둘째 식에 $10$을 곱하여 풀면 $x=${x0}$, $y=${y0}$이다.`;
    return { stem: `주어진 연립방정식 $\\begin{cases}\\dfrac{x}{2}+\\dfrac{y}{3}=${c1} \\\\ 0.5x-0.2y=${fmtDec1(c2)}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_1_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const y0 = randInt(2, 5), x0 = 3 * y0;
    const c2 = 3 * x0 + y0, aVal = randNonZero(-4, -1), c1 = 2 * x0 + aVal * y0;
    const { choices, answer } = mkNumericMC(aVal, [1, 2, 3, 4]);
    const solution = `$x=3y$를 $3x+y=${c2}$에 대입하면 $y=${y0}$, $x=${x0}$이고, 첫째 식에 대입하면 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2x+ay=${c1} \\\\ 3x+y=${c2}\\end{cases}$을 만족시키는 $x$의 값이 $y$의 값의 $3$배일 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_1_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const c1 = randInt(2, 5), bad = 2 * c1;
    const { choices, answer } = mkMC(`$${bad}$`, [`$-${bad}$`, `$-${c1}$`, `$0$`, `$${c1}$`]);
    const solution = `해가 없으려면 $\\dfrac{3}{6}=\\dfrac{-1}{-2}\\neq \\dfrac{${c1}}{a}$이어야 하므로 $a=${bad}$은 될 수 없다.`;
    return { stem: `연립방정식 $\\begin{cases}3x-y=${c1} \\\\ 6x-2y=a\\end{cases}$의 해가 없을 때, 다음 중 상수 $a$의 값으로 바르지 않은 것은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_1_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randInt(2, 4), c2 = randInt(1, 3), aVal = 5 * k;
    const solution = `해가 무수히 많으려면 $\\dfrac{a}{5}=\\dfrac{${3 * k}}{3}=\\dfrac{${k * c2}}{${c2}}$이어야 하므로 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}ax+${3 * k}y=${k * c2} \\\\ 5x+3y=${c2}\\end{cases}$의 해가 무수히 많을 때, 상수 $a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(aVal), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_1_018":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const f = randInt(12, 18), s = randInt(10, 16); // future years, current son age
    // father + f = 2*(son + f) => father = 2*son + f, sum = 3*son + f
    const fath = 2 * s + f, sum = fath + s;
    const { choices, answer } = mkNumericMC(s, [-3, -2, -1, 1], v => `$${v}$세`);
    const solution = `현재 아버지와 아들의 나이를 각각 $x$세, $y$세라 하면 $x+y=${sum}$, $x+${f}=2(y+${f})$이다.\n이를 풀면 현재 아들의 나이는 $${s}$세이다.`;
    return { stem: `현재 아버지와 아들의 나이의 합은 $${sum}$세이다. $${f}$년 후에는 아버지의 나이가 아들의 나이의 $2$배가 된다고 할 때, 현재 아들의 나이는?`, choices, answer, solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_2_003":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(2, 6), c = 4 * (2 * aVal) + 3 * aVal; // 11*aVal
    const { choices, answer } = mkNumericMC(aVal, [-2, -1, 1, 2]);
    const solution = `$x=2a$, $y=3a$를 대입하면 $11a=${c}$이므로 $a=${aVal}$이다.`;
    return { stem: `일차방정식 $4x+y=${c}$의 해가 $(2a, 3a)$일 때, $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_2_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const y0 = randInt(1, 4), x0 = randInt(2, 6), c2 = -x0 + 5 * y0;
    const aVal = randInt(2, 6), c1 = aVal * x0 - 3 * y0;
    const solution = `둘째 식에 $y=${y0}$을 대입하면 $x=${x0}$이고, 첫째 식에 대입하면 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}ax-3y=${c1} \\\\ -x+5y=${c2}\\end{cases}$을 만족시키는 $y$의 값이 $${y0}$일 때, 상수 $a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(aVal), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_2_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 4), y0 = -randInt(1, 3);
    const c1 = 4 * x0 + 3 * y0, aVal = randInt(2, 6), c2 = 2 * x0 - aVal * y0;
    const ans = aVal + y0;
    const { choices, answer } = mkNumericMC(ans, [1, 2, 3, 4]);
    const solution = `첫째 식에 $x=${x0}$을 대입하면 $b=${y0}$이고, 둘째 식에 대입하면 $a=${aVal}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}4x+3y=${c1} \\\\ 2x-ay=${c2}\\end{cases}$의 해가 $x=${x0}$, $y=b$일 때, $a+b$의 값은? (단, $a$는 상수)`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_2_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randNonZero(-3, 3), y0 = randInt(2, 6);
    const c1 = x0 + y0 + 2, c2 = 3 * x0 + y0;
    const ok = `$x=${x0}$, $y=${y0}$`;
    const wrongs = [`$x=${x0 - 1}$, $y=${y0 + 1}$`, `$x=${x0 + 1}$, $y=${y0 - 1}$`, `$x=${x0 + 2}$, $y=${y0 - 2}$`, `$x=${x0 + 3}$, $y=${y0 - 3}$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `첫째 식을 정리한 $x+y=${c1 - 2}$와 둘째 식을 연립하면 $x=${x0}$, $y=${y0}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2(x+1)=${c1}-(y-x) \\\\ 3x+y=${c2}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_2_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = pick([3, 6]), b = pick([-4, 4]);
    const c1 = 2 * a - b, c2Num = 4 * a + 3 * b, ans = a + b;
    const solution = `둘째 식에 $12$를 곱하여 $2x-y=${c1}$과 연립하면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2x-y=${c1} \\\\ \\dfrac{1}{3}x+\\dfrac{1}{4}y=${fracTex(c2Num, 12)}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_2_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = -randInt(2, 5), y0 = -randInt(1, 4);
    const c1 = 3 * x0 + 2 * y0, c2Num = 2 * x0 - 3 * y0;
    const ok = `$x=${x0}$, $y=${y0}$`;
    const wrongs = [`$x=${-x0}$, $y=${y0}$`, `$x=${x0}$, $y=${-y0}$`, `$x=${x0 + 2}$, $y=${y0 + 1}$`, `$x=${x0 + 1}$, $y=${y0 - 1}$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `첫째 식에 $10$, 둘째 식에 $6$을 곱하여 풀면 $x=${x0}$, $y=${y0}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}0.3x+0.2y=${fmtDec1(c1)} \\\\ \\dfrac{1}{3}x-\\dfrac{1}{2}y=${fracTex(c2Num, 6)}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_2_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randInt(2, 4), c1 = randInt(3, 6), c2 = randInt(3, 7);
    const ok = `$\\begin{cases}${2 * k}x-${k}y=${2 * c1} \\\\ -2x+y=${c2}\\end{cases}$`;
    const wrongs = [
      `$\\begin{cases}x-y=${c1} \\\\ x+y=${c2}\\end{cases}$`,
      `$\\begin{cases}3x+y=${c1 + 1} \\\\ x=2y-1\\end{cases}$`,
      `$\\begin{cases}2x-3y=1 \\\\ 4x=6y+2\\end{cases}$`,
      `$\\begin{cases}x+3y=-2 \\\\ 2x-y=3\\end{cases}$`
    ];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `미지수 $x$, $y$의 계수의 비는 같고 상수항의 비가 다른 연립방정식은 ${answer}이므로 해가 없다.`;
    return { stem: "다음 연립방정식 중에서 해가 없는 것은?", choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_2_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = -pick([2, 3, 4]), c2 = randInt(3, 6);
    const solution = `해가 무수히 많으려면 $\\dfrac{1}{1/2}=\\dfrac{-a}{1}=\\dfrac{${2 * c2}}{${c2}}$이어야 하므로 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x-ay=${2 * c2} \\\\ \\dfrac{1}{2}x+y=${c2}\\end{cases}$의 해가 무수히 많을 때, 상수 $a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(aVal), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_2_015":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const x0 = randInt(1, 3), y0 = randInt(2, 4);
    const c2 = x0 - y0, c3 = 2 * x0 + 5 * y0;
    const aVal = 4 * x0 + 3 * y0, bVal = 3 * x0 - 2 * y0, ans = aVal + bVal;
    const solution = `$\\begin{cases}x-y=${c2} \\\\ 2x+5y=${c3}\\end{cases}$을 풀면 $x=${x0}$, $y=${y0}$이다.\n나머지 식에 대입하면 $a=${aVal}$, $b=${bVal}$이므로 $a+b=${ans}$이다.`;
    return { stem: `주어진 조건에서 두 연립방정식 $\\begin{cases}4x+3y=a \\\\ x-y=${c2}\\end{cases}$, $\\begin{cases}2x+5y=${c3} \\\\ 3x-2y=b\\end{cases}$의 해가 서로 같을 때, $a+b$의 값을 구하시오. (단, $a, b$는 상수)`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = '다음 문제의 조건을 읽고 물음에 답하여라.\n' + __r.stem;
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_3_004":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(2, 4), x0 = 4, y0 = 6, c = 3 * x0 + aVal * y0;
    // 3x + aVal*y = c -> find two other natural solutions, 3 non-solutions
    const solPairs = [];
    for (let x = 1; x <= 10; x++) {
      if ((c - 3 * x) > 0 && (c - 3 * x) % aVal === 0 && x !== x0) {
        solPairs.push(`(${x}, ${(c - 3 * x) / aVal})`);
      }
    }
    const ok1 = solPairs[0] || "(2, 7)", ok2 = solPairs[1] || "(8, 3)";
    const nonSols = ["(1, 5)", "(5, 4)", "(7, 2)", "(9, 1)"].filter(p => !solPairs.includes(p)).slice(0, 3);
    const labels = ["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ"];
    const pool = shuffle([{ t: `$${ok1}$`, ok: true }, { t: `$${ok2}$`, ok: true }, ...nonSols.map(p => ({ t: `$${p}$`, ok: false }))]);
    const okStr = pool.map((x, i) => x.ok ? labels[i] : null).filter(Boolean).join(", ");
    const cands = ["ㄱ, ㄴ", "ㄴ, ㄷ", "ㄴ, ㅁ", "ㄷ, ㄹ", "ㄹ, ㅁ", "ㄱ, ㄷ"];
    const { choices, answer } = mkMC(okStr, cands.filter(p => p !== okStr));
    const listStr = pool.map((x, i) => `${labels[i]}. ${x.t}`).join(" ");
    const solution = `$(4, 6)$을 대입하면 $a=${aVal}$이므로 $3x+${aVal}y=${c}$의 해는 ${okStr}이다.`;
    return { stem: `$x$와 $y$가 자연수일 때, 일차방정식 $3x+ay=${c}$의 한 해는 $(4, 6)$이다. 다음 중 이 일차방정식의 다른 해를 모두 고른 것은? (단, $a$는 상수)\n${listStr}`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_3_005":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(1, 3), y0 = -randInt(1, 3);
    const mkS = (ok) => {
      const s = mkSys2(x0, y0, -2, 3);
      return [fmtLinEq(s.a1, s.b1, s.c1), fmtLinEq(s.a2, s.b2, s.c2 + (ok ? 0 : pick([-2, -1, 1, 2])))];
    };
    const labels = ["ㄱ", "ㄴ", "ㄷ", "ㄹ"];
    const pool = shuffle([{ eqs: mkS(true), ok: true }, { eqs: mkS(true), ok: true }, { eqs: mkS(false), ok: false }, { eqs: mkS(false), ok: false }]);
    const okStr = pool.map((x, i) => x.ok ? labels[i] : null).filter(Boolean).join(", ");
    const cands = ["ㄱ, ㄴ", "ㄱ, ㄷ", "ㄴ, ㄷ", "ㄴ, ㄹ", "ㄷ, ㄹ", "ㄱ, ㄹ"];
    const { choices, answer } = mkMC(okStr, cands.filter(p => p !== okStr));
    const figure = drawTableK04({
      rows: [
        ['기호', '연립방정식'],
        ...pool.map((p, i) => [labels[i], `${p.eqs[0]},  ${p.eqs[1]}`])
      ],
      width: 340
    });
    return {
      stem: `다음 보기 중 해가 $(${x0}, ${y0})$인 연립방정식을 모두 고른 것은?`,
      choices,
      answer,
      solution: `각 연립방정식에 $x=${x0}$, $y=${y0}$을 대입하여 두 식이 모두 성립하는 것은 ${okStr}이다.`,
      figure
    };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_3_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a1 = randInt(2, 4), c1 = randInt(3, 9), c2 = randInt(2, 8);
    const ok = `$㉠\\times 4-㉡\\times 3$`;
    const wrongs = [`$㉠\\times 3+㉡\\times 2$`, `$㉠\\times 3-㉡\\times 4$`, `$㉠\\times 4+㉡\\times 3$`, `$㉠\\times 4-㉡\\times 2$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$y$의 계수의 부호가 같고 절댓값을 $12$로 맞추어야 하므로 $㉠\\times 4-㉡\\times 3$이 필요하다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}${a1}x+3y=${c1} \\cdots\\cdots ㉠ \\\\ -3x+4y=${c2} \\cdots\\cdots ㉡\\end{cases}$에서 $y$를 소거하기 위해 필요한 식은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_3_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const bVal = randInt(2, 5), y0 = -3, c1 = 2 * bVal - y0;
    const aVal = randInt(2, 5), c2 = aVal * bVal + 4 * y0, ans = bVal - aVal;
    const solution = `$2b-(${y0})=${c1}$에서 $b=${bVal}$이고, $a(${bVal})+4(${y0})=${c2}$에서 $a=${aVal}$이다.\n따라서 $b-a=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}2x-y=${c1} \\\\ ax+4y=${c2}\\end{cases}$의 해가 $x=b$, $y=${y0}$일 때, $b-a$의 값을 구하시오. (단, $a$는 상수)`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_3_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(1, 4), b = -randInt(1, 3);
    const c1 = 2 * a + 5 * b, c2 = 4 * a - 3 * (a - b), ans = a + b;
    const solution = `둘째 식을 정리하여 연립하면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2x+5y=${c1} \\\\ 4x-3(x-y)=${c2}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_3_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const x0 = -pick([2, 4]), y0 = pick([2, 4]);
    const c1 = 3 * x0 + 5 * y0, c2 = x0 / 2 - y0 / 4;
    const ok = `$x=${x0}$, $y=${y0}$`;
    const wrongs = [`$x=${x0}$, $y=${-y0}$`, `$x=${-y0}$, $y=${x0}$`, `$x=${-y0}$, $y=${-x0}$`, `$x=${x0 - 1}$, $y=${y0}$`, `$x=${x0 + 1}$, $y=${y0 + 2}$`, `$x=${x0 - 2}$, $y=${y0 - 2}$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `둘째 식에 $4$를 곱하여 연립하면 $x=${x0}$, $y=${y0}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}3x+5y=${c1} \\\\ \\dfrac{1}{2}x-\\dfrac{1}{4}y=${c2}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_3_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 6), b = randInt(1, 4);
    const c1 = 4 * a - 5 * b;
    // (x-y)/4 + 1 = (1/2)y => x - y + 4 = 2y => x - 3y = -4 -> so make a - 3b = -4 => a = 3b - 4!
    const bV = randInt(2, 4), aV = 3 * bV - 4;
    const c1V = 4 * aV - 5 * bV, ans = aV - 2 * bV;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `첫째 식에 $10$, 둘째 식에 $4$를 곱하여 풀면 $a=${aV}$, $b=${bV}$이므로 $a-2b=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}0.4x-0.5y=${fmtDec1(c1V)} \\\\ \\dfrac{x-y}{4}+1=\\dfrac{1}{2}y\\end{cases}$를 풀면 $x=a$, $y=b$일 때, $a-2b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_3_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(1, 4), y0 = 2 * x0;
    const c2 = 4 * x0 - 3 * y0, aVal = x0 + 2 * y0;
    const solution = `$y=2x$를 $4x-3y=${c2}$에 대입하면 $x=${x0}$, $y=${y0}$이므로 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x=a-2y \\\\ 4x-3y=${c2}\\end{cases}$을 만족시키는 $y$의 값이 $x$의 값의 $2$배일 때, 상수 $a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(aVal), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_3_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 5), y0 = -2 * x0 + 1;
    const c1 = 4 * x0 + y0, aVal = pick([-2, -1, 2, 3, 4]);
    const rhs = (aVal * x0) / 4 + y0;
    // ensure integer rhs: x0 = 4!
    const xv = 4, yv = -2 * xv + 1, c1v = 4 * xv + yv, rhsv = aVal + yv;
    const { choices, answer } = mkNumericMC(aVal, [-3, -2, 1, 2]);
    const solution = `연립방정식을 풀면 $x=${xv}$, $y=${yv}$이고, $\\dfrac{1}{4}ax+y=${rhsv}$에 대입하면 $a=${aVal}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}4x+y=${c1v} \\\\ y=-2x+1\\end{cases}$의 해가 일차방정식 $\\dfrac{1}{4}ax+y=${rhsv}$의 해와 같을 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_3_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = -randInt(1, 4), c1 = randInt(5, 9);
    // 2x + y = c1, 6x + 3(y-1) = -9a => 6x + 3y = 3 - 9a = 3*c1 => 1 - 3a = c1 => c1 = 1 - 3*aVal!
    const c1V = 1 - 3 * aVal;
    const solution = `둘째 식은 $6x+3y=3-9a$이므로 해가 무수히 많으려면 $3-9a=${3 * c1V}$, 즉 $a=${aVal}$이어야 한다.`;
    return { stem: `연립방정식 $\\begin{cases}2x+y=${c1V} \\\\ 6x+3(y-1)=-9a\\end{cases}$의 해가 무수히 많을 때, 상수 $a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(aVal), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_3_015":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(1, 4), bVal = randInt(1, 4);
    const x0 = 4, y0 = -1;
    const c1 = aVal * x0 + bVal * y0, c2 = bVal * x0 - aVal * y0, ans = aVal + bVal;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `$x=4$, $y=-1$을 대입하여 연립하면 $a=${aVal}$, $b=${bVal}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}ax+by=${c1} \\\\ bx-ay=${c2}\\end{cases}$의 해가 $x=4$, $y=-1$일 때, $a+b$의 값은? (단, $a, b$는 상수)`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2e_u2_2_3_017":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const h = randInt(10, 16), d = randInt(2, 6), w = h - d, perim = 2 * (w + h);
    const solution = `가로를 $x\\mathrm{cm}$, 세로를 $y\\mathrm{cm}$라 하면 $x=y-${d}$, $2(x+y)=${perim}$이므로 $y=${h}\\mathrm{cm}$이다.`;
    return { stem: `아래 문제에서 가로의 길이가 세로의 길이보다 $${d}\\mathrm{cm}$ 더 짧은 직사각형이 있다. 직사각형의 둘레의 길이가 $${perim}\\mathrm{cm}$일 때, 세로의 길이는 몇 $\\mathrm{cm}$인지 계산하여 구해 보시오.`, choices: [], answer: String(h), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_1_005":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randInt(2, 6), x0 = randInt(2, 4), c = 4 * x0 + 3 * k;
    const { choices, answer } = mkNumericMC(k, [-3, -2, 2, 4]);
    const solution = `$(${x0}, k)$를 대입하면 $${4 * x0}+3k=${c}$이므로 $k=${k}$이다.`;
    return { stem: `일차방정식 $4x+3y=${c}$의 한 해가 $(${x0}, k)$일 때, $k$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_1_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = randInt(2, 5);
    const c1 = a + b, c2 = 3 * a + 2 * b, ans = a * b;
    const solution = `연립방정식을 풀면 $a=${a}$, $b=${b}$이므로 $ab=${ans}$이다.`;
    return { stem: `$x$, $y$의 값이 자연수인 경우에 연립방정식 $\\begin{cases}x+y=${c1} \\\\ 3x+2y=${c2}\\end{cases}$의 해를 $x=a$, $y=b$라 하자. 이때 $ab$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_1_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(2, 6), bVal = -randInt(2, 5);
    const c1 = -aVal + 6, c2 = -3 - 2 * bVal, ans = aVal * bVal;
    const solution = `$x=-1$, $y=2$를 대입하면 $a=${aVal}$, $b=${bVal}$이므로 $ab=${ans}$이다.`;
    return { stem: `주어진 조건에서 주어진 연립방정식 $\\begin{cases}ax+3y=${c1} \\\\ 3x-by=${c2}\\end{cases}$의 해가 $x=-1$, $y=2$일 때, $ab$의 값을 구하시오. (단, $a, b$는 상수)`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_1_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const c1 = randInt(2, 7), c2 = randInt(2, 7);
    const ok = `$㉠\\times 3-㉡\\times 4$`;
    const wrongs = [`$㉠\\times 3+㉡\\times 3$`, `$㉠\\times 4-㉡\\times 3$`, `$㉠\\times 4-㉡$`, `$㉠\\times 4+㉡\\times 3$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$x$의 계수의 절댓값을 $12$로 맞추어 빼야 하므로 $㉠\\times 3-㉡\\times 4$가 알맞다.`;
    return { stem: `연립방정식 $\\begin{cases}4x+3y=${c1} \\cdots ㉠ \\\\ 3x+5y=${c2} \\cdots ㉡\\end{cases}$의 해를 구하기 위해 $x$를 소거하려고 할 때, 알맞은 식은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_1_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const y0 = randInt(2, 5), c2 = randInt(3, 8), x0 = 5 * y0 - c2, c1 = 2 * x0 - 3 * y0;
    const ok = `$(${x0}, ${y0})$`;
    const wrongs = [`$(${y0}, ${x0})$`, `$(${x0 - 3}, ${y0 - 2})$`, `$(${x0 - 2}, ${y0 - 1})$`, `$(-2, 1)$`, `$(${x0 + 1}, ${y0})$`, `$(${x0}, ${y0 + 1})$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$x=5y-${c2}$를 첫째 식에 대입하여 풀면 $(${x0}, ${y0})$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2x-3y=${c1} \\\\ x=5y-${c2}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_1_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = -randInt(1, 3);
    const c1 = a - 2 * b, c2 = 3 * a + 4 * b, ans = a * a + b * b;
    const solution = `가감법으로 풀면 $a=${a}$, $b=${b}$이므로 $a^{2}+b^{2}=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x-2y=${c1} \\\\ 3x+4y=${c2}\\end{cases}$의 해를 $x=a$, $y=b$라고 할 때, $a^{2}+b^{2}$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_1_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = pick([1, 5]), y0 = pick([2, 4, 6]);
    const c1 = 2 * (x0 + y0) + (x0 - 3 * y0);
    const c2Num = 4 * (2 * x0 + y0) - 3 * (x0 + 3);
    const ok = `$x=${x0}$, $y=${y0}$`;
    const wrongs = [`$x=${-x0}$, $y=${y0}$`, `$x=${x0}$, $y=${-y0}$`, `$x=${y0}$, $y=${x0}$`, `$x=${y0}$, $y=${-x0}$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `첫째 식을 정리하고 둘째 식에 $12$를 곱하여 연립하면 $x=${x0}$, $y=${y0}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}2(x+y)+(x-3y)=${c1} \\\\ \\dfrac{2x+y}{3}-\\dfrac{x+3}{4}=${fracTex(c2Num, 12)}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_1_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const x0 = -randInt(1, 3), y0 = randInt(1, 4);
    const c1 = 3 * x0 - y0, c2 = x0 + 3 * y0;
    const aVal = randInt(2, 6), c3 = 5 * x0 - aVal * y0;
    const { choices, answer } = mkNumericMC(aVal, [-1, 1, 2, 3]);
    const solution = `연립방정식을 풀면 $x=${x0}$, $y=${y0}$이고, $5x-ay=${c3}$에 대입하면 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}3x-y=${c1} \\\\ x+3y=${c2}\\end{cases}$의 해가 일차방정식 $5x-ay=${c3}$을 만족할 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_1_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(1, 4), y0 = -2 * x0 + 1;
    const c4 = 5 * x0 + y0, aVal = x0 + y0;
    const bVal = randNonZero(-5, -1), c3 = 3 * x0 + bVal * y0;
    const ans = aVal + bVal;
    const solution = `$\\begin{cases}y=-2x+1 \\\\ 5x+y=${c4}\\end{cases}$을 풀면 $x=${x0}$, $y=${y0}$이다.\n나머지 식에 대입하면 $a=${aVal}$, $b=${bVal}$이므로 $a+b=${ans}$이다.`;
    return { stem: `아래 두 연립방정식 $\\begin{cases}y=-2x+1 \\\\ x+y=a\\end{cases}$, $\\begin{cases}3x+by=${c3} \\\\ 5x+y=${c4}\\end{cases}$의 해가 같을 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_1_016":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    // x + y = sumD, 10y + x = 2(10x + y) - k => 8y - 19x = -k
    const t = randInt(2, 4), u = randInt(5, 8);
    const sumD = t + u, orig = 10 * t + u, rev = 10 * u + t;
    const diff = 2 * orig - rev;
    const comp = diff >= 0 ? `${diff}만큼 작다고` : `${-diff}만큼 크다고`;
    const solution = `십의 자리 숫자를 $x$, 일의 자리 숫자를 $y$라 하면 $x+y=${sumD}$, $10y+x=2(10x+y)${fmtConst(-diff, false)}$이다.\n이를 풀면 $x=${t}$, $y=${u}$이므로 처음 수는 $${orig}$이다.`;
    return { stem: `두 자리 자연수가 있다. 각 자리의 숫자의 합은 $${sumD}$이고, 이 수의 십의 자리의 숫자와 일의 자리의 숫자를 바꾼 수는 처음 수의 $2$배보다 $${Math.abs(diff)}$만큼 ${diff >= 0 ? '작다' : '크다'}. 처음 수를 구하여라.`, choices: [], answer: String(orig), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_1_017":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const h = randInt(5, 9), d = randInt(3, 6), w = h + d, perim = 2 * (w + h), area = w * h;
    const solution = `가로를 $x\\mathrm{cm}$, 세로를 $y\\mathrm{cm}$라 하면 $x=y+${d}$, $2(x+y)=${perim}$이므로 $x=${w}$, $y=${h}$이다.\n따라서 넓이는 $${area}\\mathrm{cm}^{2}$이다.`;
    return { stem: `가로의 길이가 세로의 길이보다 $${d}\\mathrm{cm}$ 더 긴 직사각형의 둘레의 길이가 $${perim}\\mathrm{cm}$일 때, 이 직사각형의 넓이는 몇 $\\mathrm{cm}^{2}$인지 구하시오.`, choices: [], answer: String(area), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_2_003":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 5), y0 = randInt(1, 3);
    const a0 = randNonZero(-3, 3), b0 = randNonZero(-3, 3);
    const ok = `$${fmtLinEq(a0, b0, a0 * x0 + b0 * y0)}$`;
    const wrongs = [];
    while (wrongs.length < 4) {
      const a = randNonZero(-3, 4), b = randNonZero(-3, 4);
      const eq = `$${fmtLinEq(a, b, a * x0 + b * y0 + pick([-2, -1, 1, 2]))}$`;
      if (eq !== ok && !wrongs.includes(eq)) wrongs.push(eq);
    }
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `각 방정식에 $x=${x0}$, $y=${y0}$을 대입하여 성립하는 것은 ${answer}이다.`;
    return { stem: `다음 일차방정식 중 $(${x0}, ${y0})$을 해로 갖는 것은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_2_004":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(2, 6), x0 = randInt(2, 4), y0 = randInt(2, 4), c = 3 * x0 + aVal * y0;
    const { choices, answer } = mkNumericMC(aVal, [-2, -1, 1, 2]);
    const solution = `$x=${x0}$, $y=${y0}$을 대입하면 $${3 * x0}+${y0}a=${c}$이므로 $a=${aVal}$이다.`;
    return { stem: `$x=${x0}$, $y=${y0}$이 일차방정식 $3x+ay=${c}$의 한 해일 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_2_005":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = randInt(2, 5);
    const c1 = 3 * a + b, c2 = a + 2 * b, ans = a * b;
    const solution = `연립방정식을 풀면 $a=${a}$, $b=${b}$이므로 $ab=${ans}$이다.`;
    return { stem: `$x$, $y$의 값이 자연수인 경우에 연립방정식 $\\begin{cases}3x+y=${c1} \\\\ x+2y=${c2}\\end{cases}$의 해를 $x=a$, $y=b$라 하자. 이때 $ab$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_2_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = -randInt(2, 5), aVal = randInt(-4, 2);
    const c1 = 4 * x0 - aVal, bVal = 3 * x0 + aVal, ans = aVal + bVal;
    const { choices, answer } = mkNumericMC(ans, [-4, 4, 6, 8]);
    const solution = `$(${x0}, a)$를 대입하면 $a=${aVal}$, $b=${bVal}$이므로 $a+b=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}4x-y=${c1} \\\\ 3x+y=b\\end{cases}$의 해가 $(${x0}, a)$일 때, $a+b$의 값은? (단, $b$는 상수)`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_2_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randInt(2, 4), p = randInt(3, 6), q = randInt(2, 4);
    const box = p + q * k, rhs = box * randInt(1, 3);
    const solution = `$y=-${k}x$를 대입하면 $${p}x-${q}(-${k}x)=${rhs}$, 즉 $${box}x=${rhs}$이므로 $\\square$ 안에 알맞은 수는 $${box}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}${p}x-${q}y=${rhs} \\cdots ㉠ \\\\ y=-${k}x \\cdots ㉡\\end{cases}$에서 ㉡의 $-${k}x$를 ㉠의 $y$에 대입하여 $x$의 식으로 나타내었더니 $\\square x=${rhs}$이 되었다. $\\square$ 안에 알맞은 수를 구하시오.`, choices: [], answer: String(box), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_2_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = randInt(1, 4);
    const c1 = 3 * a - 4 * b, c2 = a + 2 * b, ans = a * a + a * b + b * b;
    const solution = `연립방정식을 풀면 $a=${a}$, $b=${b}$이므로 $a^{2}+ab+b^{2}=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}3x-4y=${c1} \\\\ x+2y=${c2}\\end{cases}$의 해를 $x=a$, $y=b$라고 할 때, $a^{2}+ab+b^{2}$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_2_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = pick([2, 4]), y0 = -randInt(2, 5);
    const c1 = x0 / 4 - y0 / 2, c2 = -3 * x0 + 4 * y0;
    const ok = `$(${x0}, ${y0})$`;
    const wrongs = [`$(${x0 - 1}, ${y0 - 2})$`, `$(${x0 + 2}, ${y0 + 1})$`, `$(${x0 + 4}, ${y0 + 2})$`, `$(${x0 + 4}, ${y0 + 4})$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `첫째 식에 $4$, 둘째 식에 $10$을 곱하여 풀면 $(${x0}, ${y0})$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}\\dfrac{1}{4}x-\\dfrac{1}{2}y=${fracTex(x0 - 2 * y0, 4)} \\\\ -0.3x+0.4y=${fmtDec1(c2)}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_2_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const y0 = randInt(2, 4), x0 = 3 * y0;
    const c1 = 3 * x0 + y0, aVal = randInt(2, 5), c2 = 2 * x0 - aVal * y0;
    const { choices, answer } = mkNumericMC(aVal, [-1, 1, 2, 3]);
    const solution = `$x:y=3:1$에서 $x=3y$를 첫째 식에 대입하면 $y=${y0}$, $x=${x0}$이고, 둘째 식에 대입하면 $a=${aVal}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}3x+y=${c1} \\\\ 2x-ay=${c2}\\end{cases}$을 만족시키는 $x$와 $y$의 값의 비가 $3:1$일 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_2_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 5), y0 = -randInt(1, 3);
    const c1 = 3 * x0 - y0, c2 = 5 * x0 - 3 * (x0 + y0), k = 4 * x0 + y0;
    const solution = `연립방정식을 풀면 $x=${x0}$, $y=${y0}$이므로 $k=4(${x0})+(${y0})=${k}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}3x-y=${c1} \\\\ 5x-3(x+y)=${c2}\\end{cases}$의 해가 일차방정식 $4x+y=k$를 만족할 때, 상수 $k$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(k), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_2_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const x0 = randInt(2, 4), y0 = -randInt(1, 3);
    const c2 = 3 * x0 + 2 * y0, c3 = x0 - 2 * y0;
    const aVal = randInt(1, 4), bVal = randInt(2, 6);
    const c1 = aVal * x0 + 3 * y0, c4 = 5 * x0 + bVal * y0, ans = aVal - bVal;
    const { choices, answer } = mkNumericMC(ans, [-4, -2, 2, 4]);
    const solution = `$\\begin{cases}3x+2y=${c2} \\\\ x-2y=${c3}\\end{cases}$을 풀면 $x=${x0}$, $y=${y0}$이다.\n나머지 식에 대입하면 $a=${aVal}$, $b=${bVal}$이므로 $a-b=${ans}$이다.`;
    return { stem: `아래 두 연립방정식 $\\begin{cases}ax+3y=${c1} \\\\ 3x+2y=${c2}\\end{cases}$, $\\begin{cases}x-2y=${c3} \\\\ 5x+by=${c4}\\end{cases}$의 해가 서로 같을 때, $a-b$의 값은? (단, $a, b$는 상수)`, choices, answer, solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_2_015":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const s = randInt(10, 15), m = 3 * s + 10 - 6 - 5; // m+5 = 3(s+5)-k
    const k = randInt(4, 8), mAge = 3 * (s + 5) - k - 5, sum = mAge + s;
    const solution = `현재 어머니와 아들의 나이를 각각 $x$세, $y$세라 하면 $x+y=${sum}$, $x+5=3(y+5)-${k}$이다.\n이를 풀면 현재 어머니의 나이는 $${mAge}$세이다.`;
    return { stem: `지금 어머니와 아들의 나이의 합은 $${sum}$세이고, $5$년 후 어머니의 나이는 아들의 나이의 $3$배보다 $${k}$세가 더 적다고 한다. 지금 어머니의 나이를 구하여라.`, choices: [], answer: String(mAge), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_2_016":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const t = randInt(2, 5), u = t + 1, k = 2 * t - u, orig = 10 * t + u;
    const solution = `십의 자리 숫자를 $x$, 일의 자리 숫자를 $y$라 하면 $2x=y+${k}$, $10y+x=10x+y+9$이다.\n이를 풀면 $x=${t}$, $y=${u}$이므로 처음 수는 $${orig}$이다.`;
    return { stem: `아래 문제에서 두 자리 양의 정수가 있다. 십의 자리 숫자의 $2$배는 일의 자리 숫자보다 $${k}$만큼 크고, 십의 자리의 숫자와 일의 자리의 숫자를 바꾼 자연수는 처음 수보다 $9$만큼 크다. 처음 수를 계산하여 구해 보시오.`, choices: [], answer: String(orig), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_2_020":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const top = randInt(3, 7), d = randInt(4, 8), bot = top + d, h = pick([6, 8, 10]);
    const area = ((top + bot) * h) / 2;
    const ok = `$${top}\\mathrm{cm}$, $${bot}\\mathrm{cm}$`;
    const wrongs = [-2, -1, 1, 2].map(k => `$${top + k}\\mathrm{cm}$, $${bot + k}\\mathrm{cm}$`);
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `윗변을 $x\\mathrm{cm}$, 아랫변을 $y\\mathrm{cm}$라 하면 $y=x+${d}$, $\\dfrac{1}{2}(x+y)\\times ${h}=${area}$이다.\n이를 풀면 윗변은 $${top}\\mathrm{cm}$, 아랫변은 $${bot}\\mathrm{cm}$이다.`;
    return { stem: `아랫변의 길이가 윗변의 길이보다 $${d}\\mathrm{cm}$ 더 긴 사다리꼴이 있다. 높이가 $${h}\\mathrm{cm}$이고 넓이가 $${area}\\mathrm{cm}^{2}$일 때, 윗변의 길이와 아랫변의 길이를 차례로 적은 것은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_3_005":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(1, 3), y0 = randInt(1, 3);
    const s = mkSys2(x0, y0, 1, 5);
    const ok = `$\\begin{cases}${fmtLinEq(s.a1, s.b1, s.c1)} \\\\ ${fmtLinEq(s.a2, s.b2, s.c2)}\\end{cases}$`;
    const wrongs = [];
    while (wrongs.length < 4) {
      const w = mkSys2(x0, y0, 1, 5);
      const eq = `$\\begin{cases}${fmtLinEq(w.a1, w.b1, w.c1)} \\\\ ${fmtLinEq(w.a2, w.b2, w.c2 + pick([1, 2, 3]))}\\end{cases}$`;
      if (eq !== ok && !wrongs.includes(eq)) wrongs.push(eq);
    }
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$(${x0}, ${y0})$을 대입하여 두 식이 모두 성립하는 것은 ${answer}이다.`;
    return { stem: `$x$, $y$가 자연수일 때, 다음 중 $(${x0}, ${y0})$을 해로 갖는 연립방정식은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_3_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    // 0.2x - 1.3y = a, 1.2x + 3.2y = c2 with (b, 5)
    const y0 = 5, bVal = -randInt(5, 15);
    // 1.2*b + 3.2*5 = 1.2*b + 16 -> make b multiple of 5 so 1.2*b is integer!
    const bV = pick([-15, -10, -5, 5]);
    const c2 = (12 * bV + 32 * y0) / 10;
    const aVal = (2 * bV - 13 * y0) / 10; // if bV = -10, aVal = (-20 - 65)/10 = -8.5 -> multiply first by 2? No, make bV = -10 and 1.3 -> 1.4!
    // Let's use 0.2x - 1.2y = a so aVal is ALWAYS integer when bV is mult of 5!
    const b2 = pick([-15, -10, -5]), a2 = (2 * b2 - 12 * y0) / 10, c2v = (12 * b2 + 32 * y0) / 10;
    const ans = a2 * b2;
    const solution = `둘째 식에 $y=5$를 대입하면 $b=${b2}$이고, 첫째 식에 대입하면 $a=${a2}$이다.\n따라서 $ab=${ans}$이다.`;
    return { stem: `주어진 조건에서 주어진 연립방정식 $\\begin{cases}0.2x-1.2y=a \\\\ 1.2x+3.2y=${c2v}\\end{cases}$의 해가 $(b, 5)$일 때, $ab$의 값을 구하시오. (단, $a$는 상수)`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_3_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = pick([-4, -1, 2, 5]), b = pick([-2, 2, 6]);
    const c1 = 2 * a + 5 * b;
    const c2Num = 4 * (a - 2) - 3 * (b - 2);
    const ans = a - b;
    const solution = `첫째 식에 $10$, 둘째 식에 $12$를 곱하여 풀면 $a=${a}$, $b=${b}$이므로 $a-b=${ans}$이다.`;
    return { stem: `아래 연립방정식의 해를 $x=a$, $y=b$라 한다고 할 때, $a-b$의 값을 계산하면 얼마인지 구하여라.\n$\\begin{cases}0.2x+0.5y=${fmtDec1(c1)} \\\\ \\dfrac{x-2}{3}-\\dfrac{y-2}{4}=${fracTex(c2Num, 12)}\\end{cases}$`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_3_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = 5, cVal = -randInt(1, 3);
    const c2 = x0 - 2 * cVal, aVal = randInt(2, 4), c1 = aVal * x0 - cVal;
    const bVal = 3 * x0 - aVal * cVal, ans = aVal + bVal + cVal;
    const { choices, answer } = mkNumericMC(ans, [-4, -2, 2, 6]);
    const solution = `$x-2y=${c2}$에 $(5, c)$를 대입하면 $c=${cVal}$이고, 나머지 식에 대입하면 $a=${aVal}$, $b=${bVal}$이다.\n따라서 $a+b+c=${ans}$이다.`;
    return { stem: `$(5, c)$가 다음 세 일차방정식의 해일 때, $a+b+c$의 값은? (단, $a, b$는 상수)\n$ax-y=${c1}$, $x-2y=${c2}$, $3x-ay=b$`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_3_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randInt(1, 3), x0 = 2 * k, y0 = 5 * k;
    const c1 = x0 - y0 / 5, mVal = x0 / 2 - y0;
    const solution = `$x:y=2:5$에서 $x=2k$, $y=5k$를 첫째 식에 대입하면 $k=${k}$이므로 $x=${x0}$, $y=${y0}$이다.\n둘째 식에 대입하면 $m=${mVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x-\\dfrac{y}{5}=${c1} \\\\ \\dfrac{x}{2}-y=m\\end{cases}$에서 $x:y=2:5$일 때, 상수 $m$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(mVal), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_3_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = 4, y0 = -1; // (3/8)*4 + (1/2)*(-1) = 1.5 - 0.5 = 1!
    // 2(0.1x + y) = y - c => 0.2x + y = -c -> with (4, -1): 0.8 - 1 = -0.2!
    const aVal = randInt(2, 5), rhs = 2 * aVal * x0 + 3 * y0;
    const { choices, answer } = mkNumericMC(aVal, [-1, 1, 2, 3]);
    const solution = `연립방정식을 풀면 $x=4$, $y=-1$이고, $2ax+3y=${rhs}$에 대입하면 $a=${aVal}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}2(0.1x+y)=y-0.2 \\\\ \\dfrac{3}{8}x+\\dfrac{1}{2}y=1\\end{cases}$의 해가 일차방정식 $2ax+3y=${rhs}$을 만족할 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_3_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const x0 = 3, y0 = 3; // (3,3) -> 0.5*3+0.6*3=3.3, 3+3=6
    const aVal = randInt(2, 4), c1 = x0 + y0, c2 = aVal * x0 + y0;
    const bNum = randInt(1, 4), rhs2 = (bNum * x0) / 3 + y0 / 3;
    // b*3 + (1/3)*3 = rhs => b*3 + 1 = rhs -> pick rhs = 2 or 3 or 4 => b = (rhs-1)/3!
    const bNum2 = pick([1, 2, 4]), rhs2V = bNum2 + 1;
    const ans = `$${fracTex(aVal * bNum2, 3)}$`;
    const wrongs = [`$${fracTex(aVal * bNum2 - 1, 3)}$`, `$${fracTex(aVal * bNum2 + 1, 3)}$`, `$${fracTex(aVal * bNum2 + 2, 3)}$`, `$${fracTex(aVal * bNum2 + 3, 3)}$`];
    const { choices, answer } = mkMC(ans, wrongs);
    const solution = `$x+y=${c1}$과 $0.5x+0.6y=3.3$을 연립하면 $x=3$, $y=3$이다.\n나머지 식에 대입하면 $a=${aVal}$, $b=${fracTex(bNum2, 3)}$이므로 $ab=${fracTex(aVal * bNum2, 3)}$이다.`;
    return { stem: `주어진 조건에서 두 연립방정식 $\\begin{cases}x+y=${c1} \\\\ ax+y=${c2}\\end{cases}$과 $\\begin{cases}0.5x+0.6y=3.3 \\\\ bx+\\dfrac{1}{3}y=${rhs2V}\\end{cases}$의 해가 서로 같을 때, $ab$의 값은? (단, $a, b$는 상수)`, choices, answer, solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_3_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const y3 = randInt(4, 8), d = randInt(3, 7), x2 = y3 + d, tot = x2 + y3, pts = 2 * x2 + 3 * y3;
    const { choices, answer } = mkNumericMC(tot, [-4, -3, -2, -1], v => `$${v}$골`);
    const solution = `$2$점 슛을 $x$골, $3$점 슛을 $y$골이라 하면 $2x+3y=${pts}$, $x=y+${d}$이다.\n이를 풀면 $x=${x2}$, $y=${y3}$이므로 모두 $${tot}$골이다.`;
    return { stem: `주어진 조건에서 도윤이는 농구 시합에서 $2$점 슛과 $3$점 슛을 합하여 $${pts}$점을 얻었다. $2$점 슛을 $3$점 슛보다 $${d}$골 더 넣었다고 할 때, $2$점 슛과 $3$점 슛을 합하여 모두 몇 골 넣었는가?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_3_016":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const h = randInt(6, 10), d = randInt(2, 5), w = 2 * h - d, perim = 2 * (w + h);
    const solution = `가로를 $x\\mathrm{cm}$, 세로를 $y\\mathrm{cm}$라 하면 $x=2y-${d}$, $2(x+y)=${perim}$이므로 가로의 길이는 $${w}\\mathrm{cm}$이다.`;
    return { stem: `가로의 길이가 세로의 길이의 $2$배보다 $${d}\\mathrm{cm}$ 짧은 직사각형이 있다. 이 직사각형의 둘레의 길이가 $${perim}\\mathrm{cm}$일 때, 가로의 길이는 몇 $\\mathrm{cm}$인지 구하시오.`, choices: [], answer: String(w), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_3_017":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const n = 20, right = randInt(13, 18), wrong = n - right, score = 5 * right - 2 * wrong;
    const { choices, answer } = mkNumericMC(right, [-2, -1, 1, 2], v => `$${v}$문제`);
    const solution = `맞힌 문제 수를 $x$, 틀린 문제 수를 $y$라 하면 $x+y=${n}$, $5x-2y=${score}$이다.\n이를 풀면 $x=${right}$문제이다.`;
    return { stem: `$${n}$문제가 출제된 영어 시험에서 한 문제를 맞히면 $5$점을 얻고, 틀리면 $2$점이 감점된다. 현수는 $${n}$문제를 모두 풀어서 $${score}$점을 얻었을 때, 현수가 맞힌 문제 수는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2f_u2_2_3_019":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const h = randInt(2, 4), u = 2 * h, sumD = h + u;
    // 100u + h = 2(100h + u) - k => k = 199h - 98u = 3h
    const k = 3 * h, orig = 100 * h + u;
    const solution = `백의 자리 숫자를 $x$, 일의 자리 숫자를 $y$라 하면 $x+y=${sumD}$, $100y+x=2(100x+y)-${k}$이다.\n이를 풀면 $x=${h}$, $y=${u}$이므로 비밀번호는 $${orig}$이다.`;
    return { stem: `어느 학교 사물함 비밀번호는 세 자리 양의 정수이다. 십의 자리 숫자는 $0$이고, 백의 자리의 숫자와 일의 자리 숫자의 합은 $${sumD}$이다. 백의 자리와 일의 자리의 숫자를 바꾼 수는 처음 수의 $2$배보다 $${k}$가 작다고 한다고 한다고 할 때, 비밀번호를 구하여라.`, choices: [], answer: String(orig), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_1_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const p = randInt(2, 5), q = randInt(2, 5), c1 = p + q, c2 = 2 * p + 3 * q, ans = p * q;
    const solution = `연립방정식을 풀면 $p=${p}$, $q=${q}$이므로 $pq=${ans}$이다.`;
    return { stem: `$x$, $y$가 자연수인 경우에 연립방정식 $\\begin{cases}x+y=${c1} \\\\ 2x+3y=${c2}\\end{cases}$의 해를 $x=p$, $y=q$라 하자. 이때 $pq$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_1_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 4), y0 = randInt(3, 6);
    const aVal = randInt(2, 5), bVal = randInt(1, 4);
    const c1 = aVal * x0 - y0, c2 = -2 * x0 + bVal * y0, ans = aVal + bVal;
    const solution = `$x=${x0}$, $y=${y0}$을 대입하면 $a=${aVal}$, $b=${bVal}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}ax-y=${c1} \\\\ -2x+by=${c2}\\end{cases}$의 해가 $x=${x0}$, $y=${y0}$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_1_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 5), y0 = randInt(3, 7);
    const c1 = x0 + y0, c2 = -x0 + y0;
    const ok = `$x=${x0}$, $y=${y0}$`;
    const wrongs = [`$x=${y0}$, $y=${x0}$`, `$x=${x0 - 1}$, $y=${y0}$`, `$x=${x0}$, $y=${y0 - 1}$`, `$x=${x0 + 1}$, $y=${y0 + 1}$`];
    if (x0 === y0) wrongs[0] = `$x=${x0 + 2}$, $y=${y0 - 1}$`;
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `두 식을 더하면 $2y=${c1 + c2}$, $y=${y0}$이고 $x=${x0}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x+y=${c1} \\\\ -x+y=${c2}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_1_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const y0 = randInt(2, 5), k = randInt(2, 4), x0 = -randInt(2, 5);
    const c1 = x0 + k * y0, c2 = 2 * x0 + 5 * y0;
    const figure = drawTableK04({
      rows: [
        ['연립방정식', `x + ${k}y = ${c1} (㉠),   2x + 5y = ${c2} (㉡)`],
        ['소거 과정', `㉠에서 x = (가)를 ㉡에 대입한다.`],
        ['계산', `2( (가) ) + 5y = ${c2}  ⇒  y = ${y0}`]
      ],
      width: 360
    });
    const mc = mkMC(`$-${k}y+${c1}$`, [`$${k}y+${c1}$`, `$-${k}y-${c1}$`, `$${k}y-${c1}$`, `$-${k}y+${c2}$`, `$-${k}y+${c1+1}$`, `$-${k}y+${c1-1}$`]);
    return {
      stem: `다음은 연립방정식을 푸는 과정이다. (가)에 알맞은 식을 고르시오.`,
      choices: mc.choices,
      answer: mc.answer,
      solution: `㉠ $x+${k}y=${c1}$을 $x$에 대하여 풀면 $x=-${k}y+${c1}$이다.`,
      figure
    };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_1_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const a = randInt(2, 5), b = randInt(1, 4);
    const c1Num = 2 * a + 3 * b, c2 = 3 * a - b, ans = a - b;
    const solution = `첫째 식에 $6$, 둘째 식에 $10$을 곱하여 풀면 $a=${a}$, $b=${b}$이므로 $a-b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}\\dfrac{x}{3}+\\dfrac{y}{2}=${fracTex(c1Num, 6)} \\\\ 0.3x-0.1y=${fmtDec1(c2)}\\end{cases}$의 해를 $x=a$, $y=b$라고 할 때, $a-b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_1_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const y0 = randInt(1, 4), x0 = 2 * y0;
    const c1 = x0 - 4 * y0, aVal = -randInt(2, 6), c2 = 2 * x0 - 3 * y0 - aVal;
    const { choices, answer } = mkNumericMC(aVal, [-2, 2, 4, 6]);
    const solution = `$x=2y$를 첫째 식에 대입하면 $y=${y0}$, $x=${x0}$이고, 둘째 식에 대입하면 $a=${aVal}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}x-4y=${c1} \\\\ 2x-3y=${c2}+a\\end{cases}$를 만족시키는 $x$의 값이 $y$의 값의 $2$배일 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_1_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(3, 6), y0 = (2 * x0) / 5;
    const yV = pick([2, 4]), xV = (5 * yV) / 2;
    const c2 = xV + 2 * yV, aVal = randInt(2, 6), rhs = aVal * xV - 6 * yV;
    const { choices, answer } = mkNumericMC(aVal, [-2, -1, 1, 2]);
    const solution = `연립방정식을 풀면 $x=${xV}$, $y=${yV}$이고, $ax-6y=${rhs}$에 대입하면 $a=${aVal}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}-2x+5y=0 \\\\ -x+2(x+y)=${c2}\\end{cases}$의 해가 일차방정식 $ax-6y=${rhs}$을 만족시킬 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_1_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 4), b = randInt(3, 6), c = randInt(2, 5);
    const ok = "해가 무수히 많다.";
    const wrongs = [`$x=1$, $y=1$`, `$x=2$, $y=-1$`, `$x=0$, $y=1$`, "해가 없다."];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `첫째 식의 양변에 $2$를 곱하면 둘째 식과 완전히 같아지므로 해가 무수히 많다.`;
    return { stem: `연립방정식 $\\begin{cases}${a}x-${b}y=${c} \\\\ ${2 * a}x-${2 * b}y=${2 * c}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_2_003":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(2, 5), c = 4 * aVal + 2 * aVal;
    const solution = `$(a, 2a)$를 대입하면 $4a+2a=${c}$, $6a=${c}$이므로 $a=${aVal}$이다.`;
    return { stem: `일차방정식 $4x+y=${c}$의 한 해가 $(a, 2a)$일 때, $a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(aVal), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_2_005":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 4), y0 = randInt(2, 5);
    const s = mkSys2(x0, y0, -2, 3);
    const okSys = `$\\begin{cases}${fmtLinEq(s.a1, s.b1, s.c1)} \\\\ ${fmtLinEq(s.a2, s.b2, s.c2)}\\end{cases}$`;
    const mkBad = () => {
      const w = mkSys2(x0, y0, -2, 3);
      return `$\\begin{cases}${fmtLinEq(w.a1, w.b1, w.c1)} \\\\ ${fmtLinEq(w.a2, w.b2, w.c2 + pick([-2, -1, 1, 2]))}\\end{cases}$`;
    };
    const labels = ["㉠", "㉡", "㉢", "㉣"];
    const pool = shuffle([{ t: okSys, ok: true }, { t: mkBad(), ok: false }, { t: mkBad(), ok: false }, { t: mkBad(), ok: false }]);
    const okLabel = labels[pool.findIndex(x => x.ok)];
    const { choices, answer } = mkMC(okLabel, [...labels.filter(l => l !== okLabel), `${okLabel}, ${labels.find(l => l !== okLabel)}`]);
    const bogi = pool.map((x, i) => `${labels[i]} ${x.t}`).join(" ");
    const solution = `$x=${x0}$, $y=${y0}$을 대입하여 두 식이 모두 성립하는 것은 ${okLabel}이다.`;
    return { stem: `다음 <보기>의 연립방정식 중에서 해가 $x=${x0}$, $y=${y0}$인 것은?\n<보기> ${bogi}`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_2_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const p = randInt(4, 7), q = randInt(2, 3), c2 = randInt(1, 4), aVal = p - q;
    const x0 = randInt(2, 4), y0 = x0 - c2, c1 = p * x0 - q * y0, rhs = c1 - q * c2;
    const { choices, answer } = mkNumericMC(aVal, [-4, -3, -1, 2]);
    const solution = `$${p}x-${q}(x-${c2})=${c1}$을 정리하면 $${aVal}x=${rhs}$이므로 $a=${aVal}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}${p}x-${q}y=${c1} \\cdots\\cdots ㉠ \\\\ y=x-${c2} \\cdots\\cdots ㉡\\end{cases}$을 대입법으로 풀기 위해 ㉡을 ㉠에 대입하여 $y$를 소거하였더니 $ax=${rhs}$가 되었다. 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_2_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = -randInt(1, 3), y0 = -2 * x0 + 1;
    const c2 = 3 * x0 - y0, ans = x0 * x0 - x0 * y0 + y0 * y0;
    const { choices, answer } = mkNumericMC(ans, [-4, -2, 2, 4]);
    const solution = `두 식을 연립하여 풀면 $x=${x0}$, $y=${y0}$이므로 $x^{2}-xy+y^{2}=${ans}$이다.`;
    return { stem: `주어진 조건에서 $y=-2x+1$, $3x-y=${c2}$을 만족시키는 $x$, $y$에 대하여 $x^{2}-xy+y^{2}$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_2_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const p = randInt(2, 5), q = -randInt(1, 4);
    const c1 = 2 * p - 3 * (p + q), c2 = 3 * (p - q) + 4 * q, ans = p - q;
    const solution = `두 식을 정리하여 연립하면 $p=${p}$, $q=${q}$이므로 $p-q=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2x-3(x+y)=${c1} \\\\ 3(x-y)=${c2}-4y\\end{cases}$의 해를 $x=p$, $y=q$라 할 때, $p-q$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_2_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randInt(2, 4), c1 = randInt(1, 4), c2 = randInt(2, 5);
    const ok = `$\\begin{cases}-x+2y=${c1} \\\\ ${k}x-${2 * k}y=${c2}\\end{cases}$`;
    const wrongs = [
      `$\\begin{cases}x+y=2 \\\\ x-y=4\\end{cases}$`,
      `$\\begin{cases}2x+y=3 \\\\ x-2y=4\\end{cases}$`,
      `$\\begin{cases}2x+y=4 \\\\ -2x-y=-4\\end{cases}$`,
      `$\\begin{cases}3x-y=2 \\\\ 3x+y=2\\end{cases}$`
    ];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$x$, $y$의 계수의 비는 같고 상수항의 비가 다른 연립방정식은 ${answer}이므로 해가 없다.`;
    return { stem: "다음 연립방정식 중 해가 없는 것은?", choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_2_018":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const n = 20, right = randInt(12, 18), wrong = n - right, score = 40 * right - 10 * wrong;
    const { choices, answer } = mkNumericMC(right, [-2, -1, 1, 2], v => `$${v}$문제`);
    const solution = `맞힌 문제 수를 $x$, 틀린 문제 수를 $y$라 하면 $x+y=${n}$, $40x-10y=${score}$이다.\n이를 풀면 $x=${right}$문제이다.`;
    return { stem: `어느 퀴즈 프로그램에서는 한 문제를 맞히면 $40$점을 얻고, 틀리면 $10$점이 감점된다. 지민이가 $${n}$문제를 풀어 $${score}$점을 얻었을 때, 맞힌 문제 수는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_3_003":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = -randInt(2, 4), bVal = -randInt(3, 6);
    // (a+1, a) and (b, b+1) on x - 3y = c => a+1 - 3a = 1 - 2a = c, b - 3(b+1) = -2b - 3 = c
    // So 1 - 2a = -2b - 3 => b = a - 2!
    const bV = aVal - 2, c = 1 - 2 * aVal;
    const ok = `$a=${aVal}$, $b=${bV}$`;
    const wrongs = [`$a=${aVal}$, $b=${-bV}$`, `$a=${-aVal}$, $b=${bV}$`, `$a=${-aVal}$, $b=${-bV}$`, `$a=${bV}$, $b=${aVal}$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$(a+1, a)$을 대입하면 $a=${aVal}$이고, $(b, b+1)$을 대입하면 $b=${bV}$이다.`;
    return { stem: `$(a+1, a)$, $(b, b+1)$이 일차방정식 $x-3y=${c}$의 해일 때, $a$, $b$의 값으로 바른 설명은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_3_004":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 4), y0 = randInt(2, 5);
    const s = mkSys2(x0, y0, 1, 4);
    const ok = `$\\begin{cases}${fmtLinEq(s.a1, s.b1, s.c1)} \\\\ ${fmtLinEq(s.a2, s.b2, s.c2)}\\end{cases}$`;
    const wrongs = [];
    while (wrongs.length < 4) {
      const w = mkSys2(x0, y0, 1, 4);
      const eq = `$\\begin{cases}${fmtLinEq(w.a1, w.b1, w.c1)} \\\\ ${fmtLinEq(w.a2, w.b2, w.c2 + pick([-2, -1, 1, 2]))}\\end{cases}$`;
      if (eq !== ok && !wrongs.includes(eq)) wrongs.push(eq);
    }
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$x=${x0}$, $y=${y0}$을 대입하여 두 식이 모두 성립하는 것은 ${answer}이다.`;
    return { stem: `다음 중 $x=${x0}$, $y=${y0}$를 해로 갖는 연립방정식은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_3_005":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = -randInt(2, 4), y0 = randInt(2, 5);
    const aVal = randInt(2, 5), bVal = randInt(2, 5);
    const c1 = aVal * x0 + 2 * y0, c2 = 4 * x0 + bVal * y0, ans = aVal * bVal;
    const solution = `$x=${x0}$, $y=${y0}$을 대입하면 $a=${aVal}$, $b=${bVal}$이므로 $ab=${ans}$이다.`;
    return { stem: `상수 $a$, $b$에 관하여 연립방정식 $\\begin{cases}ax+2y=${c1} \\\\ 4x+by=${c2}\\end{cases}$의 해가 $x=${x0}$, $y=${y0}$일 때, $ab$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_3_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const aVal = randInt(3, 6), bVal = randInt(1, 4);
    const c1 = aVal + bVal, c2 = 2 * aVal - bVal, ans = aVal - bVal;
    const { choices, answer } = mkNumericMC(ans, [-4, -2, 2, 4]);
    const solution = `$(1, -1)$을 대입하여 연립하면 $a=${aVal}$, $b=${bVal}$이므로 $a-b=${ans}$이다.`;
    return { stem: `상수 $a$, $b$에 대하여 연립방정식 $\\begin{cases}ax-by=${c1} \\\\ 2ax+by=${c2}\\end{cases}$의 해가 $(1, -1)$일 때, $a-b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_3_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const p = randInt(2, 5), q = -randInt(1, 3);
    const c1Num = (2 * p - q) + p; // over 5
    const c2 = 5 * (p - 3 * q) + 8 * q; // tenths! (5(x-3y) + 8y)/10 = c2/10
    const ans = p + q;
    const solution = `양변에 $10$을 곱하여 정리한 뒤 연립방정식을 풀면 $p=${p}$, $q=${q}$이므로 $p+q=${ans}$이다.`;
    return { stem: `아래에 제시된 조건과 식을 바탕으로 물음에 답하여라.\n연립방정식 $\\begin{cases}\\dfrac{2x-y}{5}+0.2x=${fracTex(c1Num, 5)} \\\\ \\dfrac{x-3y}{2}+\\dfrac{4}{5}y=${fmtDec1(c2)}\\end{cases}$의 해를 $x=p$, $y=q$라 할 때, $p+q$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_3_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = -randInt(1, 3);
    const c1 = 2 * a + 5 * b, c2Num = 2 * a + b, ans = a + b;
    const solution = `첫째 식에 $10$, 둘째 식에 $6$을 곱하여 풀면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}0.2x+0.5y=${fmtDec1(c1)} \\\\ \\dfrac{1}{3}x+\\dfrac{1}{6}y=${fracTex(c2Num, 6)}\\end{cases}$의 해를 $(a, b)$라고 할 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_3_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(4, 7), y0 = x0 - 3;
    const c1 = 3 * x0 + 2 * y0, k = (3 * x0) / 5 + y0 / 2;
    // make x0 = 5, y0 = 2 => k = 3 + 1 = 4! Or pick x0 mult of 5, y0 even -> x0 = 5, y0 = 2 => d = 3; or x0 = 10, y0 = 4 => d = 6
    const xV = 5, yV = 2, d = 3, c1V = 3 * xV + 2 * yV, kV = 3 + 1;
    const { choices, answer } = mkNumericMC(kV, [-2, 2, 4, 6]);
    const solution = `$y=x-${d}$를 첫째 식에 대입하면 $x=${xV}$, $y=${yV}$이고, 둘째 식에 대입하면 $k=${kV}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}0.3x+0.2y=${fmtDec1(c1V)} \\\\ \\dfrac{3}{5}x+\\dfrac{1}{2}y=k\\end{cases}$를 만족시키는 $y$의 값이 $x$의 값보다 $${d}$만큼 작을 때, 상수 $k$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_3_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const p = randInt(1, 3), q = randInt(1, 3);
    const sum = p + q, c1 = p + 3 * q, aVal = randInt(3, 7), c2 = aVal * p - q;
    const { choices, answer } = mkNumericMC(aVal, [-2, -1, 1, 2]);
    const solution = `$\\begin{cases}x+3y=${c1} \\\\ x+y=${sum}\\end{cases}$을 풀면 $p=${p}$, $q=${q}$이고, $ax-y=${c2}$에 대입하면 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x+3y=${c1} \\\\ ax-y=${c2}\\end{cases}$의 해가 $x=p$, $y=q$일 때, $p+q=${sum}$이 성립한다. 이때 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2g_u3_2_3_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randInt(2, 4), a1 = randInt(2, 4), b1 = randInt(2, 4), aVal = k * a1;
    const solution = `해가 없으려면 $\\dfrac{${a1}}{a}=\\dfrac{${b1}}{${k * b1}}\\neq \\dfrac{5}{6}$이어야 하므로 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}${a1}x+${b1}y=5 \\\\ ax+${k * b1}y=6\\end{cases}$의 해가 없을 때, 상수 $a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(aVal), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_1_004":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = -randInt(2, 5), x0 = 2, y0 = randInt(8, 14), c = -(aVal * x0 + y0);
    const { choices, answer } = mkNumericMC(aVal, [-2, 2, 4, 6]);
    const solution = `$(${x0}, ${y0})$을 대입하면 $2a+${y0}${fmtConst(c, false)}=0$이므로 $a=${aVal}$이다.`;
    return { stem: `일차방정식 $ax+y${fmtConst(c, false)}=0$이 $(${x0}, ${y0})$을 해로 가질 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_1_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 4), y0 = -randInt(1, 3);
    const s = mkSys2(x0, y0, -2, 3);
    const ok = `$${fmtLinEq(s.a1, s.b1, s.c1)}$, $${fmtLinEq(s.a2, s.b2, s.c2)}$`;
    const wrongs = [];
    while (wrongs.length < 4) {
      const w = mkSys2(x0, y0, -2, 3);
      const eq = `$${fmtLinEq(w.a1, w.b1, w.c1)}$, $${fmtLinEq(w.a2, w.b2, w.c2 + pick([-2, -1, 1, 2]))}$`;
      if (eq !== ok && !wrongs.includes(eq)) wrongs.push(eq);
    }
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$x=${x0}$, $y=${y0}$을 대입하여 두 식이 모두 성립하는 것은 ${answer}이다.`;
    return { stem: `다음 연립방정식 중 $x=${x0}$, $y=${y0}$을 해로 갖는 것은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_1_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = 1, y0 = randInt(2, 4);
    const aVal = randInt(2, 5), bVal = -randInt(2, 5);
    const c1 = aVal * x0 + y0, c2 = x0 + bVal * y0, ans = aVal + bVal;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `$(1, ${y0})$을 대입하면 $a=${aVal}$, $b=${bVal}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $ax+y=${c1}$, $x+by=${c2}$의 해가 $(1, ${y0})$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_1_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const B = randInt(2, 5), k = randInt(2, 4), c1 = randInt(2, 5), C = k * B - c1;
    // y = kx - c1, x = y - d => d = C - B
    const d = C - B;
    // x = kx - c1 - d => (1-k)x = -(c1+d)
    const A = 1 - k, rhs = -(c1 + d), ans = A + B + C;
    const solution = `㉡에 ㉠을 대입하면 $x=(${k}x-${c1})-${d}$, 즉 $${A}x=${rhs}$이므로 $A=${A}$, $B=${B}$, $C=${C}$이다.\n따라서 $A+B+C=${ans}$이다.`;
    return { stem: `다음은 연립방정식 $y=${k}x-${c1} \\cdots\\cdots ㉠$, $x=y-${d} \\cdots\\cdots ㉡$을 푸는 과정이다. 상수 $A$, $B$, $C$에 대하여 $A+B+C$의 값을 구하시오.\n㉡에 ㉠을 대입하여 풀면 $Ax=${rhs} \\therefore x=B$, ㉠에 $x=B$를 대입하면 $y=C$`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_1_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const c1 = randInt(3, 8), c2 = randInt(3, 9);
    const ok = `$㉠\\times 3+㉡\\times 4$`;
    const wrongs = [`$㉠\\times 2+㉡\\times 4$`, `$㉠\\times 3-㉡\\times 4$`, `$㉠\\times 4+㉡\\times 3$`, `$㉠\\times 4-㉡\\times 3$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$y$의 계수의 절댓값을 $12$로 맞추어 더해야 하므로 $㉠\\times 3+㉡\\times 4$가 필요하다.`;
    return { stem: `연립방정식 $3x-4y=${c1} \\cdots\\cdots ㉠$, $4x+3y=${c2} \\cdots\\cdots ㉡$에서 $y$를 소거하여 풀려고 할 때 필요한 식은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_1_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 6), b = -randInt(1, 4);
    const c1 = 3 * a - 2 * b, c2 = 2 * a + 3 * b, ans = a - b;
    const solution = `가감법으로 풀면 $x=${a}$, $y=${b}$이므로 $a-b=${ans}$이다.`;
    return { stem: `연립방정식 $3x-2y=${c1}$, $2x+3y=${c2}$의 해가 $x=a$, $y=b$일 때, $a-b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_1_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = pick([2, 4, 6]), b = pick([3, 6]);
    const c1 = a / 2 + b / 3, c2Num = 4 * a + 3 * b, ans = a + b;
    const solution = `첫째 식에 $6$, 둘째 식에 $12$를 곱하여 풀면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\dfrac{x}{2}+\\dfrac{y}{3}=${c1}$, $\\dfrac{x}{3}+\\dfrac{y}{4}=${fracTex(c2Num, 12)}$의 해를 $(a, b)$라 할 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_1_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = pick([2, 4]), b = pick([3, 6]);
    const c1 = 2 * a + 3 * b, c2 = a / 2 + b / 3, ans = a - b;
    const { choices, answer } = mkNumericMC(ans, [1, 2, 3, 5]);
    const solution = `첫째 식에 $10$, 둘째 식에 $6$을 곱하여 풀면 $a=${a}$, $b=${b}$이므로 $a-b=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $0.2x+0.3y=${fmtDec1(c1)}$, $\\dfrac{x}{2}+\\dfrac{y}{3}=${c2}$의 해가 $x=a$, $y=b$일 때, $a-b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_1_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(2, 5), bVal = randInt(2, 5);
    const c1 = -aVal + 2 * bVal, c2 = -bVal - 2 * aVal, ans = aVal + bVal;
    const solution = `$(-1, 2)$를 대입하여 연립하면 $a=${aVal}$, $b=${bVal}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $ax+by=${c1}$, $bx-ay=${c2}$의 해가 $(-1, 2)$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_1_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(1, 3), y0 = -randInt(2, 4);
    const c1 = 2 * x0 + 3 * y0, c2 = 5 * x0 - y0;
    const aVal = randInt(2, 5), rhs = 4 * x0 + aVal * y0;
    const { choices, answer } = mkNumericMC(aVal, [-2, -1, 1, 2]);
    const solution = `연립방정식을 풀면 $x=${x0}$, $y=${y0}$이고, $4x+ay=${rhs}$에 대입하면 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $2x+3y=${c1}$, $5x-y=${c2}$의 해가 일차방정식 $4x+ay=${rhs}$을 만족시킬 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_2_001":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randInt(2, 4), c = randInt(2, 6);
    const ok = `$${k}(3x-2y)-3(${k}x-y)+${c}=0$`;
    const wrongs = [`$x-${c}=3y$`, `$y=${c}x-2$`, `$3x-(2x-${c}y)=0$`, `$x-3y=${c}x+2y$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `${ok}을 정리하면 $x$항이 소거되어 $y$에 대한 일차방정식이므로 두 미지수 $x$, $y$에 관한 일차방정식이 아니다.`;
    return { stem: "다음 중에서 두 미지수 $x$, $y$에 관한 일차방정식이 아닌 것은?", choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_2_004":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(2, 6), x0 = randInt(2, 4), y0 = randInt(2, 4), c = 3 * x0 + aVal * y0;
    const { choices, answer } = mkNumericMC(aVal, [-2, -1, 1, 2]);
    const solution = `$(${x0}, ${y0})$을 대입하면 $${3 * x0}+${y0}a-${c}=0$이므로 $a=${aVal}$이다.`;
    return { stem: `일차방정식 $3x+ay-${c}=0$이 $(${x0}, ${y0})$을 해로 가질 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_2_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 4), y0 = randInt(1, 3);
    const s = mkSys2(x0, y0, 1, 4);
    const ok = `$${fmtLinEq(s.a1, s.b1, s.c1)}$, $${fmtLinEq(s.a2, s.b2, s.c2)}$`;
    const wrongs = [];
    while (wrongs.length < 4) {
      const w = mkSys2(x0, y0, 1, 4);
      const eq = `$${fmtLinEq(w.a1, w.b1, w.c1)}$, $${fmtLinEq(w.a2, w.b2, w.c2 + pick([-2, -1, 1, 2]))}$`;
      if (eq !== ok && !wrongs.includes(eq)) wrongs.push(eq);
    }
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$x=${x0}$, $y=${y0}$을 대입하여 두 식이 모두 성립하는 것은 ${answer}이다.`;
    return { stem: `다음 연립방정식 중 $x=${x0}$, $y=${y0}$을 해로 갖는 것은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_2_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 4), y0 = randInt(2, 4);
    const aVal = randInt(3, 6), bVal = -randInt(1, 3);
    const c1 = aVal * x0 + y0, c2 = bVal * x0 + 2 * y0, ans = aVal - bVal;
    const { choices, answer } = mkNumericMC(ans, [-4, -2, 2, 4]);
    const solution = `$(${x0}, ${y0})$을 대입하면 $a=${aVal}$, $b=${bVal}$이므로 $a-b=${ans}$이다.`;
    return { stem: `연립방정식 $ax+y=${c1}$, $bx+2y=${c2}$의 해가 $(${x0}, ${y0})$일 때, 상수 $a$, $b$에 대하여 $a-b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_2_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randInt(2, 4), c1 = randInt(3, 6), x0 = randInt(2, 5), y0 = -k * x0 + c1;
    const c2 = 5 * x0 + 3 * y0, aVal = 5 - 3 * k, rhs = c2 - 3 * c1;
    const { choices, answer } = mkNumericMC(aVal, [-1, 1, 2, 3]);
    const solution = `㉠을 ㉡에 대입하면 $5x+3(-${k}x+${c1})=${c2}$, 즉 $${aVal}x=${rhs}$이므로 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $y=-${k}x+${c1} \\cdots\\cdots ㉠$, $5x+3y=${c2} \\cdots\\cdots ㉡$을 풀기 위해 ㉠을 ㉡에 대입하여 $y$를 소거하였더니 $ax=${rhs}$가 되었다. 이때 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_2_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const c1 = randInt(2, 6), c2 = -randInt(2, 6);
    const ok = `$㉠\\times 3-㉡$`;
    const wrongs = [`$㉠\\times 3-㉡\\times 2$`, `$㉠\\times 2+㉡$`, `$㉠\\times 2-㉡$`, `$㉠\\times 3+㉡$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$x$의 계수를 $3$으로 맞추어 빼야 하므로 $㉠\\times 3-㉡$이 필요하다.`;
    return { stem: `연립방정식 $x-y=${c1} \\cdots\\cdots ㉠$, $3x+2y=${c2} \\cdots\\cdots ㉡$을 가감법으로 풀 때, $x$를 소거하기 위해 필요한 식은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_2_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = randInt(1, 4);
    const c1 = a + b, c2 = 3 * a - b, ans = a + b;
    const solution = `두 식을 더하면 $4x=${c1 + c2}$, $x=${a}$, $y=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $x+y=${c1}$, $3x-y=${c2}$의 해가 $(a, b)$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_2_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = pick([3, 6]), b = pick([-4, 4]);
    const c1Num = 2 * a + b, c2Num = 4 * a - 3 * b, ans = a - b;
    const solution = `첫째 식에 $2$, 둘째 식에 $12$를 곱하여 풀면 $a=${a}$, $b=${b}$이므로 $a-b=${ans}$이다.`;
    return { stem: `연립방정식 $x+\\dfrac{1}{2}y=${fracTex(c1Num, 2)} \\cdots\\cdots ㉠$, $\\dfrac{1}{3}x-\\dfrac{1}{4}y=${fracTex(c2Num, 12)} \\cdots\\cdots ㉡$의 해를 $(a, b)$라 할 때, $a-b$의 값을 구하시오.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_2_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = randInt(1, 4);
    const c1 = 3 * a + 2 * b, c2 = 5 * a - 4 * b, ans = a + b;
    const { choices, answer } = mkNumericMC(ans, [-2, 2, 4, 6]);
    const solution = `양변에 $10$을 곱하여 풀면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $0.3x+0.2y=${fmtDec1(c1)}$, $0.5x-0.4y=${fmtDec1(c2)}$의 해가 $(a, b)$일 때, $a+b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_2_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = pick([2, 5]);
    const c1 = 4 * a + 2 * b, c2Num = 3 * a + b - 2, ans = a + b;
    const solution = `첫째 식에 $10$, 둘째 식에 $3$을 곱하여 풀면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $0.4x+0.2y=${fmtDec1(c1)}$, $x+\\dfrac{y-2}{3}=${fracTex(c2Num, 3)}$의 해를 $x=a$, $y=b$라 할 때, $a+b$의 값은?`, ...mkNumericMC(ans, [-4, -2, 2, 4]), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_2_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(2, 4), bVal = randInt(3, 6);
    const c1 = -aVal - 2 * bVal, c2 = -bVal - 2 * aVal, ans = bVal - aVal;
    const solution = `$x=-1$, $y=-2$를 대입하여 연립하면 $a=${aVal}$, $b=${bVal}$이므로 $b-a=${ans}$이다.`;
    return { stem: `연립방정식 $ax+by=${c1}$, $bx+ay=${c2}$의 해가 $x=-1$, $y=-2$일 때, 상수 $a$, $b$에 대하여 $b-a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_2_015":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(1, 3), y0 = randInt(2, 5);
    const c1 = 2 * x0 + y0, c2 = -3 * x0 + 2 * y0;
    const aVal = randInt(3, 8), rhs = -aVal * x0 + 4 * y0;
    const { choices, answer } = mkNumericMC(aVal, [-2, -1, 1, 2]);
    const solution = `연립방정식을 풀면 $x=${x0}$, $y=${y0}$이고, $-ax+4y=${rhs}$에 대입하면 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $2x+y=${c1}$, $-3x+2y=${c2}$의 해가 일차방정식 $-ax+4y=${rhs}$을 만족시킬 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_3_002":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = -1, y0 = 3;
    const a0 = randInt(2, 5), b0 = randNonZero(-3, 3);
    const wrong = `$${fmtLinEq(a0, b0, a0 * x0 + b0 * y0 + pick([2, 4, 6]))}$`;
    const oks = [];
    while (oks.length < 4) {
      const a = randNonZero(-3, 4), b = randNonZero(-4, 4);
      const eq = `$${fmtLinEq(a, b, a * x0 + b * y0)}$`;
      if (eq !== wrong && !oks.includes(eq)) oks.push(eq);
    }
    const { choices, answer } = mkMC(wrong, oks);
    const solution = `$x=-1$, $y=3$을 대입하였을 때 등식이 성립하지 않는 것은 ${answer}이다.`;
    return { stem: "다음 일차방정식 중 $x=-1$, $y=3$을 해로 갖지 않는 것은?", choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_3_004":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(2, 5), x0 = 4, y0 = -3, c = 2 * x0 + aVal * y0;
    const { choices, answer } = mkNumericMC(aVal, [-3, -2, -1, 1]);
    const solution = `$x=4$, $y=-3$을 대입하면 $8-3a=${c}$이므로 $a=${aVal}$이다.`;
    return { stem: `$x=4$, $y=-3$이 일차방정식 $2x+ay=${c}$의 해일 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_3_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = 2, y0 = -1;
    const s = mkSys2(x0, y0, -2, 3);
    const ok = `$${fmtLinEq(s.a1, s.b1, s.c1)}$, $${fmtLinEq(s.a2, s.b2, s.c2)}$`;
    const wrongs = [];
    while (wrongs.length < 4) {
      const w = mkSys2(x0, y0, -2, 3);
      const eq = `$${fmtLinEq(w.a1, w.b1, w.c1)}$, $${fmtLinEq(w.a2, w.b2, w.c2 + pick([-2, -1, 1, 2]))}$`;
      if (eq !== ok && !wrongs.includes(eq)) wrongs.push(eq);
    }
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$(2, -1)$을 대입하여 두 식이 모두 성립하는 것은 ${answer}이다.`;
    return { stem: "다음 중 해가 $(2, -1)$인 연립방정식은?", choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_3_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = 4, bVal = randInt(1, 3), c2 = 2 * x0 - 3 * bVal;
    const aVal = randInt(2, 5), c1 = aVal * x0 + 2 * bVal, ans = aVal * bVal;
    const solution = `$2(4)-3b=${c2}$에서 $b=${bVal}$이고, $4a+2(${bVal})=${c1}$에서 $a=${aVal}$이므로 $ab=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $ax+2y=${c1}$, $2x-3y=${c2}$의 해가 $(4, b)$일 때, $ab$의 값을 구하시오. (단, $a$는 상수)`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_3_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(1, 3), y0 = randInt(1, 3);
    const c1 = x0 + 2 * y0, c2 = 3 * x0 + 2 * y0;
    const aVal = -4, rhs = c2 - 3 * c1;
    const { choices, answer } = mkNumericMC(aVal, [2, 3, 6, 8]);
    const solution = `$3(${c1}-2y)+2y=${c2}$를 정리하면 $ay=${rhs}$이므로 $a=-4$이다.`;
    return { stem: `연립방정식 $x+2y=${c1} \\cdots\\cdots ㉠$, $3x+2y=${c2} \\cdots\\cdots ㉡$을 대입법으로 풀기 위해 ㉠을 $x=${c1}-2y$로 바꾸어 ㉡에 대입하여 $x$를 소거하였더니 $ay=${rhs}$가 되었다. 이때 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_3_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = pick([2, 4, 6]), b = pick([5, 10]);
    const c1 = a + (b + 1) / 2; // wait b+1 must be even -> pick b = 5 -> (b+1)/2=3!
    const aV = pick([2, 4, 6]), bV = 5, c1V = aV + 3, c2V = aV / 2 - bV / 5, ans = aV + bV;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `첫째 식에 $2$, 둘째 식에 $10$을 곱하여 풀면 $a=${aV}$, $b=${bV}$이므로 $a+b=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $x+\\dfrac{y+1}{2}=${c1V}$, $\\dfrac{x}{2}-\\dfrac{y}{5}=${c2V}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_3_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(-3, -1), b = randInt(2, 5);
    const c1 = 3 * (a - 2 * b) + 7 * b, c2 = 3 * a - 2 * (a - b), ans = a * b;
    const solution = `두 식을 정리하여 연립하면 $a=${a}$, $b=${b}$이므로 $ab=${ans}$이다.`;
    return { stem: `연립방정식 $3(x-2y)+7y=${c1}$, $3x-2(x-y)=${c2}$의 해가 $(a, b)$일 때, $ab$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_3_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = -randInt(1, 3);
    const c1Num = a + b + 3, c2 = 3 * a + 4 * b, ans = b - a;
    const { choices, answer } = mkNumericMC(ans, [4, 6, 8, 10]);
    const solution = `첫째 식에 $3$, 둘째 식에 $10$을 곱하여 풀면 $a=${a}$, $b=${b}$이므로 $b-a=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\dfrac{x+y}{3}+1=${fracTex(c1Num, 3)}$, $0.3x+0.4y=${fmtDec1(c2)}$의 해가 $x=a$, $y=b$일 때, $b-a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2h_u2_2_3_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(1, 3), y0 = x0 + 2;
    const c1 = 2 * x0 - y0, aVal = randInt(2, 5), c2 = aVal * x0 - 2 * y0;
    const { choices, answer } = mkNumericMC(aVal, [-2, -1, 1, 2]);
    const solution = `$2x-y=${c1}$과 $x-y=-2$를 연립하면 $x=${x0}$, $y=${y0}$이고, $ax-2y=${c2}$에 대입하면 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $2x-y=${c1}$, $ax-2y=${c2}$의 해가 일차방정식 $x-y=-2$를 만족시킬 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_1_002":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const mVal = randNonZero(-3, 3), x0 = -3, y0 = 2, c = -2 * x0 + mVal * y0;
    const { choices, answer } = mkNumericMC(mVal, [-2, -1, 1, 2]);
    const solution = `$(-3, 2)$를 대입하면 $6+2m=${c}$이므로 $m=${mVal}$이다.`;
    return { stem: `일차방정식 $-2x+my=${c}$의 해가 $(-3, 2)$일 때, 상수 $m$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_1_004":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = 2, bVal = randInt(2, 4), c2 = 4 * x0 - 3 * bVal;
    const aVal = -randInt(2, 5), c1 = aVal * x0 + bVal, ans = aVal - bVal;
    const { choices, answer } = mkNumericMC(ans, [2, 4, 6, 8]);
    const solution = `$4(2)-3b=${c2}$에서 $b=${bVal}$이고, $2a+${bVal}=${c1}$에서 $a=${aVal}$이므로 $a-b=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}ax+y=${c1} \\\\ 4x-3y=${c2}\\end{cases}$의 해가 $(2, b)$일 때, $a-b$의 값은? (단, $a$는 상수)`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_1_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randInt(2, 4), c1 = randInt(2, 5), x0 = randInt(1, 3), y0 = -k * x0 + c1;
    const c2 = 4 * x0 - 3 * y0, aVal = 4 + 3 * k, rhs = c2 + 3 * c1;
    const solution = `㉠을 ㉡에 대입하면 $4x-3(-${k}x+${c1})=${c2}$, 즉 $${aVal}x=${rhs}$이므로 $a=${aVal}$이다.`;
    return { stem: `주어진 연립방정식 $\\begin{cases}y=-${k}x+${c1} \\cdots\\cdots ㉠ \\\\ 4x-3y=${c2} \\cdots\\cdots ㉡\\end{cases}$을 풀기 위해 ㉠을 ㉡에 대입하여 $y$를 소거하면 $ax=${rhs}$이다. 이때 상수 $a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(aVal), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_1_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = randInt(2, 5);
    const c1 = 4 * a - b, c2 = 3 * a - 2 * b, ans = a - b;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `가감법으로 풀면 $a=${a}$, $b=${b}$이므로 $a-b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}4x-y=${c1} \\\\ 3x-2y=${c2}\\end{cases}$의 해가 $(a, b)$일 때, $a-b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_1_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(1, 4), bVal = randInt(2, 6);
    const c1 = 2 * aVal + bVal, c2 = 4 * aVal - bVal, ans = aVal + bVal;
    const solution = `$x=2$, $y=-1$을 대입하여 연립하면 $a=${aVal}$, $b=${bVal}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}ax-by=${c1} \\\\ 2ax+by=${c2}\\end{cases}$의 해가 $x=2$, $y=-1$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_1_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(1, 4), y0 = -randInt(1, 3);
    const c1 = 2 * x0 + 3 * y0, c2 = x0 - 3 * y0;
    const ok = `$x=${x0}$, $y=${y0}$`;
    const wrongs = [`$x=${-x0}$, $y=${-y0}$`, `$x=${y0}$, $y=${x0}$`, `$x=${-y0}$, $y=${-x0}$`, `$x=${x0 + 1}$, $y=${y0 + 1}$`, `$x=${x0 - 1}$, $y=${y0 + 2}$`, `$x=${x0 + 2}$, $y=${y0 + 1}$`, `$x=${x0 - 2}$, $y=${y0 - 1}$`];
    if (x0 === -y0) wrongs[2] = `$x=${x0 - 1}$, $y=${y0 + 2}$`;
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `두 식을 변끼리 더하면 $3x=${c1 + c2}$, $x=${x0}$, $y=${y0}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2x+3y=${c1} \\\\ x-3y=${c2}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_1_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = -randInt(1, 3);
    const c1 = 4 * a - 3 * (a - b), c2 = 2 * (a + b) + 3 * b, ans = a - b;
    const solution = `두 식을 정리하여 연립하면 $a=${a}$, $b=${b}$이므로 $a-b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}4x-3(x-y)=${c1} \\\\ 2(x+y)=${c2}-3y\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a-b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_1_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const m = -randInt(1, 3), n = pick([3, 5]);
    const c1 = 2 * m + n, c2Num = 2 * m - 3 * (n - 1), ans = m + n;
    const { choices, answer } = mkNumericMC(ans, [-4, -2, -1, 1]);
    const solution = `둘째 식에 $6$을 곱하여 정리한 뒤 연립하면 $m=${m}$, $n=${n}$이므로 $m+n=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}2x+y=${c1} \\\\ \\dfrac{x}{3}-\\dfrac{y-1}{2}=${fracTex(c2Num, 6)}\\end{cases}$의 해가 $(m, n)$일 때, $m+n$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_1_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const a = pick([1, 4, 7]), b = pick([3, 5]);
    const c1 = 4 * a + 2 * (b - 1), c2Num = 2 * (a - 1) - 3 * (b - 3), ans = a - b;
    const solution = `첫째 식에 $10$, 둘째 식에 $6$을 곱하여 풀면 $a=${a}$, $b=${b}$이므로 $a-b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}0.4x+0.2(y-1)=${fmtDec1(c1)} \\\\ \\dfrac{x-1}{3}-\\dfrac{y-3}{2}=${fracTex(c2Num, 6)}\\end{cases}$의 해를 $(a, b)$라고 할 때, $a-b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_1_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(3, 6), b = randInt(1, 3);
    const c1 = 3 * a - 4 * b, c2Num = 3 * a - 2 * b, ans = a - b;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `첫째 식에 $10$, 둘째 식에 $6$을 곱하여 풀면 $a=${a}$, $b=${b}$이므로 $a-b=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}0.3x-0.4y=${fmtDec1(c1)} \\\\ \\dfrac{x}{2}-\\dfrac{y}{3}=${fracTex(c2Num, 6)}\\end{cases}$의 해가 $(a, b)$일 때, $a-b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_1_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 4), b = randInt(1, 3);
    const c1 = 2 * a + b, c3 = 3 * a - 2 * b, m = 4 * a - b, ans = a + b + m;
    const { choices, answer } = mkNumericMC(ans, [-4, -2, 2, 4]);
    const solution = `$\\begin{cases}2x+y=${c1} \\\\ 3x-2y=${c3}\\end{cases}$을 풀면 $a=${a}$, $b=${b}$이고, $m=4a-b=${m}$이므로 $a+b+m=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}2x+y=${c1} \\\\ 4x-y=m\\end{cases}$의 해 $x=a$, $y=b$가 일차방정식 $3x-2y=${c3}$을 만족시킨다. 이때 $a+b+m$의 값은? (단, $m$은 상수)`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_2_002":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 6), y0 = 1, c = 3 * a - 2 * y0;
    const { choices, answer } = mkNumericMC(a, [-2, 2, 4, 6]);
    const solution = `$(a, 1)$을 대입하면 $3a-2=${c}$이므로 $a=${a}$이다.`;
    return { stem: `일차방정식 $3x-2y=${c}$의 해가 $(a, 1)$일 때, $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_2_003":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = 2, y0 = -1;
    const k1 = y0 - x0, k2 = y0 + x0;
    const ok = `$\\begin{cases}y=x${fmtConst(k1, false)} \\\\ y=-x${fmtConst(k2, false)}\\end{cases}$`;
    const wrongs = [
      `$\\begin{cases}x=y+2 \\\\ x=2y\\end{cases}$`,
      `$\\begin{cases}2x+y=0 \\\\ x+2y=0\\end{cases}$`,
      `$\\begin{cases}x+y=-1 \\\\ x-y=3\\end{cases}$`,
      `$\\begin{cases}2x+3y=-4 \\\\ x-y=3\\end{cases}$`
    ];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$x=2$, $y=-1$을 대입하여 두 식이 모두 성립하는 것은 ${answer}이다.`;
    return { stem: "다음 연립방정식 중 $x=2$, $y=-1$을 해로 갖는 것은?", choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_2_004":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = -randInt(1, 3), bVal = -randInt(1, 3);
    const x0 = 2, y0 = 4, c1 = 2 * x0 + aVal * y0, c2 = bVal * x0 + y0, ans = aVal * bVal;
    const { choices, answer } = mkNumericMC(ans, [-1, 1, 2, 3]);
    const solution = `$(2, 4)$를 대입하면 $a=${aVal}$, $b=${bVal}$이므로 $ab=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}2x+ay=${c1} \\\\ bx+y=${c2}\\end{cases}$의 해가 $(2, 4)$일 때, $ab$의 값은? (단, $a, b$는 상수)`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_2_005":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randInt(2, 4), c2 = randInt(1, 4), y0 = randInt(1, 3), x0 = k * y0 + c2;
    const c1 = 3 * x0 - 2 * y0, aVal = 3 * k - 2, rhs = c1 - 3 * c2;
    const solution = `㉡을 ㉠에 대입하면 $3(${k}y+${c2})-2y=${c1}$, 즉 $${aVal}y=${rhs}$이므로 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}3x-2y=${c1} \\cdots\\cdots ㉠ \\\\ x=${k}y+${c2} \\cdots\\cdots ㉡\\end{cases}$을 풀기 위해 ㉡을 ㉠에 대입하여 $x$를 소거하면 $ay=${rhs}$이다. 이때 상수 $a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(aVal), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_2_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const n = -randInt(1, 3), m = -3 * n, c1 = m - 4 * n, ans = m + n;
    const solution = `둘째 식에서 $x=-3y$를 첫째 식에 대입하면 $n=${n}$, $m=${m}$이므로 $m+n=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x-4y=${c1} \\\\ \\dfrac{x}{3}+y=0\\end{cases}$의 해가 $x=m$, $y=n$일 때, $m+n$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_2_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(3, 6), bVal = randInt(2, 6);
    const c1 = -aVal + 2 * bVal, c2 = -bVal + 2 * aVal, ans = aVal + bVal;
    const solution = `$x=-1$, $y=2$를 대입한 두 식을 더하면 $a+b=${c1 + c2}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}ax+by=${c1} \\\\ bx+ay=${c2}\\end{cases}$의 해가 $x=-1$, $y=2$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_2_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 4), y0 = randInt(1, 3);
    const c1 = 2 * x0 + 3 * y0, c2 = 3 * x0 - 2 * y0;
    const ok = `(라) $${2 * x0}$`;
    const wrongs = [`(가) $2$`, `(나) $3$`, `(다) $${y0 + 1}$`, `(마) $${x0 - 1}$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$x$를 소거하려면 $㉠\\times 3-㉡\\times 2$를 계산하여 $y=${y0}$을 구하고, ㉠에 대입하면 $2x+${3 * y0}=${c1}$이므로 $x=${x0}$이다.\n따라서 옳은 것은 ${answer}이다.`;
    return { stem: `다음은 가감법으로 연립방정식 $\\begin{cases}2x+3y=${c1} \\cdots\\cdots ㉠ \\\\ 3x-2y=${c2} \\cdots\\cdots ㉡\\end{cases}$을 푸는 과정이다. (가)~(마)에 들어갈 수로 옳은 것은?\n$x$를 없애기 위하여 $㉠\\times($가$)-㉡\\times($나$)$를 하면 $y=($다$)$, $y=($다$)$를 ㉠에 대입하면 $2x+($라$)=${c1} \\therefore x=($마$)$`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_2_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const c1 = randInt(1, 5), c2 = -randInt(1, 5);
    const ok = `$㉠\\times 4-㉡\\times 3$`;
    const wrongs = [`$㉠\\times 4-㉡$`, `$㉠\\times 4+㉡$`, `$㉠\\times 4+㉡\\times 3$`, `$㉠-㉡\\times 3$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$x$의 계수를 $12$로 맞추어 빼야 하므로 $㉠\\times 4-㉡\\times 3$이 필요하다.`;
    return { stem: `연립방정식 $\\begin{cases}3x+2y=${c1} \\cdots\\cdots ㉠ \\\\ 4x-5y=${c2} \\cdots\\cdots ㉡\\end{cases}$에서 $x$를 소거하기 위해 필요한 식은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_2_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = randInt(1, 4);
    const c1 = (3 * a + 2 * b) - (4 * b - 1), c2 = (2 * a - b) + 3 * (a + 1), ans = a + b;
    const solution = `식을 정리하여 연립하면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}(3x+2y)-(4y-1)=${c1} \\\\ (2x-y)+3(x+1)=${c2}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_2_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const p = pick([5, 10]), q = pick([-6, -3, 3]);
    const c1 = p / 2 + q / 3, c2 = p / 5 - q / 3, ans = p + q;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `첫째 식에 $6$, 둘째 식에 $15$를 곱하여 풀면 $p=${p}$, $q=${q}$이므로 $p+q=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}\\dfrac{x}{2}+\\dfrac{y}{3}=${c1} \\\\ \\dfrac{x}{5}-\\dfrac{y}{3}=${c2}\\end{cases}$의 해가 $x=p$, $y=q$일 때, $p+q$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_2_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const m = randInt(1, 3), n = 3;
    const c1Num = 3 * m + 2 * n, c2 = 2 * m - 3 * n, ans = m - n;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 3]);
    const solution = `첫째 식에 $6$, 둘째 식에 $10$을 곱하여 풀면 $m=${m}$, $n=${n}$이므로 $m-n=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}\\dfrac{x}{2}+\\dfrac{y}{3}=${fracTex(c1Num, 6)} \\\\ 0.2x-0.3y=${fmtDec1(c2)}\\end{cases}$의 해가 $x=m$, $y=n$일 때, $m-n$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_2_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(1, 3), y0 = -randInt(2, 4);
    const c1 = 2 * x0 + 3 * y0, c3 = 5 * x0 - y0;
    const aVal = -randInt(2, 5), c2 = aVal * x0 - 4 * y0;
    const solution = `$2x+3y=${c1}$과 $5x-y=${c3}$을 연립하면 $x=${x0}$, $y=${y0}$이고, $ax-4y=${c2}$에 대입하면 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2x+3y=${c1} \\\\ ax-4y=${c2}\\end{cases}$의 해가 일차방정식 $5x-y=${c3}$을 만족시킬 때, 상수 $a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(aVal), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_2_015":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const xBad = randInt(2, 4), yBad = -4 - 3 * xBad;
    const k = xBad - yBad;
    const { choices, answer } = mkNumericMC(k, [-8, -4, -2, 2]);
    const solution = `$x=${xBad}$를 $3x+y=-4$에 대입하면 $y=${yBad}$이다.\n잘못 본 수를 $k$라 하면 $k=${xBad}-(${yBad})=${k}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}3x+y=-4 \\\\ x-y=6\\end{cases}$을 푸는데 $x-y=6$의 $6$을 다른 수로 잘못 보고 풀었더니 $x=${xBad}$가 되었다. $6$을 어떤 수로 잘못 보고 풀었는가?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_2_016":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const u = randInt(1, 3), d = randInt(4, 6), t = u + d;
    const orig = 10 * t + u, rev = 10 * u + t;
    const diff = 3 * rev - orig;
    const { choices, answer } = mkMC(`$${orig}$`, [`$${orig - 11}$`, `$${orig + 11}$`, `$${orig + 22}$`, `$${rev}$`]);
    const solution = `십의 자리 숫자를 $x$, 일의 자리 숫자를 $y$라 하면 $x=y+${d}$, $3(10y+x)=10x+y+${diff}$이다.\n이를 풀면 처음 수는 $${orig}$이다.`;
    return { stem: `두 자리 양의 정수가 있다. 십의 자리 숫자는 일의 자리 숫자보다 $${d}$만큼 크고, 십의 자리와 일의 자리를 바꾼 수의 $3$배는 처음 수보다 $${diff}$만큼 크다. 처음 두 자리 양의 정수는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_2_018":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const n = 25, right = randInt(16, 22), wrong = n - right, score = 4 * right - 2 * wrong;
    const solution = `맞힌 문제 수를 $x$, 틀린 문제 수를 $y$라 하면 $x+y=${n}$, $4x-2y=${score}$이다.\n이를 풀면 $x=${right}$문제이다.`;
    return { stem: `$${n}$문제가 출제된 수학 시험에서 한 문제를 맞히면 $4$점을 얻고, 틀리면 $2$점이 감점된다. 지우가 $${n}$문제를 모두 풀어 $${score}$점을 얻었을 때, 지우가 맞힌 문제 수를 구하시오.`, choices: [], answer: String(right), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_3_002":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const aVal = randInt(2, 5), c = 3 * 2 - aVal; // (2, -1)
    // 3x + aVal*y = c, at y = -4 => 3x = c + 4*aVal = 6 + 3*aVal => x = 2 + aVal!
    const xAns = 2 + aVal;
    const solution = `$(2, -1)$을 대입하면 $a=${aVal}$이다.\n$y=-4$를 $3x+${aVal}y=${c}$에 대입하면 $x=${xAns}$이다.`;
    return { stem: `주어진 조건에서 일차방정식 $3x+ay=${c}$의 해가 $(2, -1)$이라고 한다. $y=-4$일 때, $x$의 값을 구하시오. (단, $a$는 상수)`, choices: [], answer: String(xAns), solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_3_004":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = 1, y0 = 3;
    const aVal = randInt(2, 5), bVal = -randInt(1, 3);
    const c1 = aVal * x0 + 3 * y0, c2 = 6 * x0 + bVal * y0, ans = aVal + bVal;
    const { choices, answer } = mkNumericMC(ans, [-1, 1, 2, 3]);
    const solution = `$x=1$, $y=3$을 대입하면 $a=${aVal}$, $b=${bVal}$이므로 $a+b=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}ax+3y=${c1} \\\\ 6x+by=${c2}\\end{cases}$의 해가 $x=1$, $y=3$일 때, $a+b$의 값은? (단, $a, b$는 상수)`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_3_005":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randInt(2, 4), c1 = randInt(3, 8), x0 = randInt(3, 6), y0 = k * x0 - c1;
    const c2 = 3 * x0 + 4 * y0, aVal = 3 + 4 * k, rhs = c2 + 4 * c1;
    const { choices, answer } = mkNumericMC(aVal, [-2, -1, 1, 2]);
    const solution = `㉠을 ㉡에 대입하면 $3x+4(${k}x-${c1})=${c2}$, 즉 $${aVal}x=${rhs}$이므로 $a=${aVal}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}y=${k}x-${c1} \\cdots\\cdots ㉠ \\\\ 3x+4y=${c2} \\cdots\\cdots ㉡\\end{cases}$을 풀기 위해 ㉠을 ㉡에 대입하여 $y$를 소거하면 $ax=${rhs}$이다. 이때 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_3_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 4), y0 = randInt(1, 3);
    const c1 = 4 * x0 - 3 * y0, c2 = 2 * x0 + y0;
    const wrong = `(마) $${y0 + 2}$`;
    const ok = [`(가) $y=-2x+${c2}$`, `(나) $10$`, `(다) $${c1 + 3 * c2}$`, `(라) $${x0}$`];
    const { choices, answer } = mkMC(wrong, ok);
    const solution = `$x=${x0}$을 ㉢에 대입하면 $y=${y0}$이므로 (마)에 알맞은 수는 $${y0}$이다.\n따라서 옳지 않은 것은 ${answer}이다.`;
    return { stem: `다음은 연립방정식 $\\begin{cases}4x-3y=${c1} \\cdots\\cdots ㉠ \\\\ 2x+y=${c2} \\cdots\\cdots ㉡\\end{cases}$을 푸는 과정이다. ㉡을 $y$에 대하여 풀면 (가)$\\cdots\\cdots$ ㉢, ㉢을 ㉠에 대입하여 정리하면 (나)$x=($다$) \\therefore x=($라$)$, $x=($라$)$를 ㉢에 대입하면 $y=($마$)$이다. (가)~(마)에 들어갈 것으로 옳지 않은 것은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_3_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(2, 5), bVal = randInt(2, 5);
    const c1 = 2 * aVal + bVal, c2 = 2 * bVal + aVal, ans = aVal + bVal;
    const solution = `$(2, 1)$을 대입한 두 식을 더하면 $3(a+b)=${c1 + c2}$이므로 $a+b=${ans}$이다.`;
    return { stem: `아래에 제시된 조건과 식을 바탕으로 물음에 답하여라.\n$x$, $y$에 대한 연립방정식 $\\begin{cases}ax+by=${c1} \\\\ bx+ay=${c2}\\end{cases}$의 해가 $(2, 1)$일 때, $a+b$의 값을 구하시오. (단, $a, b$는 상수)`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_3_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const c1 = randInt(3, 10), c2 = -randInt(1, 5);
    const ok = `$㉠\\times 2+㉡\\times 3$`;
    const wrongs = [`$㉠\\times 2-㉡\\times 3$`, `$㉠\\times 3+㉡\\times 2$`, `$㉠\\times 3-㉡\\times 2$`, `$㉠\\times 5+㉡\\times 4$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$y$의 계수의 부호가 반대이고 절댓값을 $6$으로 맞추어야 하므로 $㉠\\times 2+㉡\\times 3$이 필요하다.`;
    return { stem: `다음 중 가감법으로 연립방정식 $\\begin{cases}4x-3y=${c1} \\cdots\\cdots ㉠ \\\\ 5x+2y=${c2} \\cdots\\cdots ㉡\\end{cases}$에서 $y$를 소거하기 위해 필요한 식은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_3_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = -randInt(1, 3);
    const c1 = 2 * a - b, c2 = 3 * a + 2 * b, ans = a + b;
    const solution = `가감법으로 풀면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2x-y=${c1} \\\\ 3x+2y=${c2}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_3_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const bVal = randInt(2, 4), y0 = 2;
    const c1 = 5 * bVal - 3 * (bVal - y0);
    const aVal = randInt(2, 5), c2 = 3 * (bVal + y0) - 4 * y0 - 1;
    // 3(x+y) - 4y = a + 1 => a = c2!
    const ans = c2 + bVal;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `첫째 식에 $y=2$를 대입하면 $b=${bVal}$이고, 둘째 식에 대입하면 $a=${c2}$이므로 $a+b=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}5x-3(x-y)=${c1} \\\\ 3(x+y)-4y=a+1\\end{cases}$의 해가 $x=b$, $y=2$일 때, $a+b$의 값은? (단, $a$는 상수)`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_3_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const p = pick([2, 4]), q = pick([1, 2]);
    const c1Num = 3 * p - 5 * q, c2Num = 3 * p + 2 * q, ans = p + q;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `첫째 식에 $3$, 둘째 식에 $4$를 곱하여 풀면 $p=${p}$, $q=${q}$이므로 $p+q=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}x-\\dfrac{5}{3}y=${fracTex(c1Num, 3)} \\\\ \\dfrac{3}{4}x+\\dfrac{1}{2}y=${fracTex(c2Num, 4)}\\end{cases}$의 해가 $(p, q)$일 때, $p+q$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_3_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = pick([3, 5]), b = pick([2, 4, 6]);
    const c1 = 3 * a - 2 * (b + 1), c2Num = -2 * a + 5 * b / 2; // 5b must be div by 2 -> b even!
    const ans = a + b;
    const { choices, answer } = mkNumericMC(ans, [-2, -1, 1, 2]);
    const solution = `첫째 식에 $10$, 둘째 식에 $10$을 곱하여 풀면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}0.3x-0.2(y+1)=${fmtDec1(c1)} \\\\ -\\dfrac{2}{5}x+\\dfrac{1}{2}y=${fracTex(-4 * a + 5 * b, 10)}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_3_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const m = randInt(2, 5), n = randInt(1, 4);
    const c1Num = 2 * m + 3 * n, c2 = 4 * m - 3 * n, ans = m * n;
    const solution = `첫째 식에 $4$, 둘째 식에 $10$을 곱하여 풀면 $m=${m}$, $n=${n}$이므로 $mn=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}\\dfrac{1}{2}x+\\dfrac{3}{4}y=${fracTex(c1Num, 4)} \\\\ 0.4x-0.3y=${fmtDec1(c2)}\\end{cases}$의 해가 $(m, n)$일 때, $mn$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_3_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 5), y0 = randInt(1, 3);
    const c1 = 3 * x0 + 2 * y0, c3 = 3 * x0 - 2 * y0;
    const mVal = randInt(2, 5), c2 = x0 + mVal * y0;
    const solution = `$3x+2y=${c1}$과 $3x-2y=${c3}$을 연립하면 $x=${x0}$, $y=${y0}$이고, $x+my=${c2}$에 대입하면 $m=${mVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}3x+2y=${c1} \\\\ x+my=${c2}\\end{cases}$의 해가 일차방정식 $3x-2y=${c3}$을 만족시킬 때, 상수 $m$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(mVal), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2i_u3_2_3_016":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const xBad = -randInt(1, 3), yBad = (4 - 3 * xBad) / 2;
    const xb = pick([-4, -2, 2, 4]), yb = pick([3, 5, 7]), c1 = 3 * xb + 2 * yb, k = xb + 3 * yb;
    const solution = `$x=${xb}$를 $3x+2y=${c1}$에 대입하면 $y=${yb}$이고, 잘못 본 상수항은 $${xb}+3(${yb})=${k}$이다.`;
    return { stem: `아래 문제에서 연립방정식 $\\begin{cases}3x+2y=${c1} \\cdots\\cdots ㉠ \\\\ x+3y=9 \\cdots\\cdots ㉡\\end{cases}$을 푸는데 ㉡에서 상수항 $9$를 잘못 보고 풀어서 $x=${xb}$가 되었다. 이때 $9$를 무엇으로 잘못 보고 풀었는지 계산하여 구해 보시오.`, choices: [], answer: String(k), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_1_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = randInt(2, 5);
    const c1 = 2 * a - b, c2 = a + 2 * b, ans = a + b;
    const solution = `연립방정식을 풀면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `$x$, $y$가 자연수인 경우에 연립방정식 $\\begin{cases}2x-y=${c1} \\\\ x+2y=${c2}\\end{cases}$의 해가 $x=a$, $y=b$이다. $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_1_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 4), y0 = 3 * x0 - 5;
    const c1 = 5, c2 = 4 * x0 - 3 * y0;
    const wrong = `(마) $${-y0}$`;
    const ok = [`(가) $3x$`, `(나) $3x$`, `(다) $${x0}$`, `(라) $${x0}$`];
    const { choices, answer } = mkMC(wrong, ok);
    const solution = `$x=${x0}$을 ㉢에 대입하면 $y=${y0}$이므로 (마)에 알맞은 수는 $${y0}$이다.\n따라서 옳지 않은 것은 ${answer}이다.`;
    return { stem: `다음은 연립방정식 $\\begin{cases}3x-y=${c1} \\cdots\\cdots ㉠ \\\\ 4x-3y=${c2} \\cdots\\cdots ㉡\\end{cases}$을 대입법으로 푸는 과정이다. ㉠에서 $y$와 $${c1}$를 이항하면 $y=($가$)-${c1} \\cdots\\cdots$ ㉢, ㉢을 ㉡에 대입하면 $4x-3(($나$)-${c1})=${c2}$, 이를 정리하면 $x=($다$)$, $x=($라$)$를 ㉢에 대입하면 $y=($마$)$이다. (가)~(마)에 알맞은 것으로 옳지 않은 것은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_1_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 5), y0 = randInt(1, 4);
    const c1 = 3 * x0 + 2 * y0, c2 = x0 - 3 * y0;
    const ok = `$x=${x0}$, $y=${y0}$`;
    const wrongs = [`$x=${x0 - 2}$, $y=${-y0}$`, `$x=${-x0 + 1}$, $y=${y0 + 1}$`, `$x=${x0}$, $y=${-y0 - 2}$`, `$x=${-x0 + 2}$, $y=${-y0}$`, `$x=${x0 + 2}$, $y=${y0 + 1}$`, `$x=${x0 - 1}$, $y=${y0 - 1}$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$x=${c2}+3y$를 첫째 식에 대입하여 풀면 $x=${x0}$, $y=${y0}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}3x+2y=${c1} \\\\ x-3y=${c2}\\end{cases}$을 대입법으로 풀 때, 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_1_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(1, 4), y0 = -randInt(1, 3);
    const c1 = 2 * x0 - 6 * y0, c2 = 3 * x0 - 2 * y0;
    const ok = `$x=${x0}$, $y=${y0}$`;
    const wrongs = [`$x=${x0 + 2}$, $y=-\\dfrac{1}{2}$`, `$x=${-x0}$, $y=-\\dfrac{5}{3}$`, `$x=-\\dfrac{3}{2}$, $y=${-y0}$`, `$x=${-x0}$, $y=${-y0}$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `둘째 식에 $3$을 곱해 첫째 식에서 빼면 $x=${x0}$, $y=${y0}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}2x-6y=${c1} \\\\ 3x-2y=${c2}\\end{cases}$을 가감법으로 풀 때, 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_1_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = -randInt(1, 3), bVal = randInt(2, 5);
    const c1 = -aVal + 3 * bVal, c2 = -bVal + 3 * aVal, ans = bVal - aVal;
    const solution = `$x=-1$, $y=3$을 대입하여 연립하면 $a=${aVal}$, $b=${bVal}$이므로 $b-a=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}ax+by=${c1} \\\\ bx+ay=${c2}\\end{cases}$의 해가 $x=-1$, $y=3$일 때, $b-a$의 값을 구하시오. (단, $a, b$는 상수)`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_1_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(1, 4), y0 = -randInt(2, 6);
    const c1 = x0 - 2 * (y0 + 1) - 3 * x0, c2 = 2 * x0 - y0;
    const ok = `$x=${x0}$, $y=${y0}$`;
    const wrongs = [`$x=${x0}$, $y=-1$`, `$x=1$, $y=1$`, `$x=${x0 + 1}$, $y=1$`, `$x=-1$, $y=${y0 - 1}$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `두 식을 정리하여 연립하면 $x=${x0}$, $y=${y0}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x-2(y+1)=3x${fmtConst(c1, false)} \\\\ 2x-5=y${fmtConst(c2 - 5, false)}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_1_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = -randInt(1, 4), b = randInt(1, 4);
    const c1 = 3 * (a - 2 * b) + 7 * b, c2 = 6 * b - 4 * (a + b), ans = a + b;
    const solution = `두 식을 정리하여 연립하면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}3(x-2y)+7y=${c1} \\\\ 6y-4(x+y)=${c2}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_1_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {
return (() => {
    const bVal = randInt(1, 4), y0 = -2, c1 = y0 - 1 + 4;
    const aVal = randInt(2, 5), c2 = 3 * bVal - (2 * bVal - aVal * y0), ans = aVal - bVal;
    const solution = `첫째 식에 $y=-2$를 대입하면 $b=${bVal}$이고, 둘째 식에 대입하면 $a=${aVal}$이므로 $a-b=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}x-4=y-1 \\\\ 3x-(2x-ay)=${c2}\\end{cases}$의 해가 $(b, -2)$일 때, $a-b$의 값을 구하시오. (단, $a$는 상수)`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_1_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = pick([4, 8]), b = pick([-3, 3]);
    const c1 = (9 * a + 20 * b) / 30;
    // Use clean 0.3x + (2/3)y = (9a+20b)/30 -> pick a=4, b=-3 => (36-60)/30 = -0.8!
    const aV = pick([4, -4]), bV = pick([-3, 3]);
    const c1V = (9 * aV + 20 * bV) / 30;
    const c2V = aV / 4 - 1.2 * bV;
    const ans = aV + bV;
    const solution = `첫째 식에 $30$, 둘째 식에 $20$을 곱하여 풀면 $a=${aV}$, $b=${bV}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}0.3x+\\dfrac{2}{3}y=${c1V.toFixed(1)} \\\\ \\dfrac{1}{4}x-1.2y=${c2V.toFixed(1)}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_1_016":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 4), y0 = randInt(1, 3);
    const c2 = 3 * x0 - 2 * y0, c3 = 2 * x0 - y0;
    const aVal = randInt(2, 6), c1 = x0 + aVal * y0;
    const { choices, answer } = mkNumericMC(aVal, [-3, -2, -1, 1]);
    const solution = `$3x-2y=${c2}$과 $2x-y=${c3}$을 연립하면 $x=${x0}$, $y=${y0}$이고, $x+ay=${c1}$에 대입하면 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x+ay=${c1} \\\\ 3x-2y=${c2}\\end{cases}$의 해가 일차방정식 $2x-y=${c3}$을 만족시킬 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_1_017":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 4), y0 = -randInt(1, 3);
    const c1 = 3 * x0 + 5 * y0, c2 = 5 * x0 - 2 * y0;
    const ok = `(나), $x=${x0}$, $y=${y0}$`;
    const wrongs = [`(가), $x=${x0}$, $y=${y0}$`, `(나), $x=${y0}$, $y=${x0}$`, `(다), $x=${x0}$, $y=${y0}$`, `(라), $x=1$, $y=-2$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$㉡\\times 6$을 하면 $5x-2y=${c2}$이므로 (나)가 처음으로 잘못되었고, 옳은 해는 $x=${x0}$, $y=${y0}$이다.`;
    return { stem: `다음은 연립방정식 $\\begin{cases}0.3x+0.5y=${fmtDec1(c1)} \\cdots\\cdots ㉠ \\\\ \\dfrac{5}{6}x-\\dfrac{1}{3}y=${fracTex(c2, 6)} \\cdots\\cdots ㉡\\end{cases}$의 해를 구한 것이다.\n$㉠\\times 10$을 하면 $3x+5y=${c1} \\cdots\\cdots$(가), $㉡\\times 6$을 하면 $5x-2y=2 \\cdots\\cdots$(나), (가)$\\times 2+$(나)$\\times 5$를 하면 $31x=${2 * c1 + 10} \\cdots\\cdots$(다), $x=\\dfrac{${2 * c1 + 10}}{31} \\cdots\\cdots$(라)이다. 처음으로 잘못된 부분과 옳은 해를 바르게 짝 지은 것은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_1_020":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const f = randInt(3, 6), j = randInt(12, 18), u = 2 * (j + f) - f, sum = u + j;
    const solution = `현재 삼촌과 조카의 나이를 각각 $x$세, $y$세라 하면 $x+y=${sum}$, $x+${f}=2(y+${f})$이다.\n이를 풀면 현재 삼촌의 나이는 $${u}$세이다.`;
    return { stem: `지금 삼촌의 나이와 조카의 나이의 합은 $${sum}$세이고, $${f}$년 후에는 삼촌의 나이가 조카의 나이의 $2$배가 된다고 한다. 지금 삼촌의 나이는 몇 세인지 구하여라.`, choices: [], answer: String(u), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_2_004":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = randInt(2, 5), c = -(4 * 2 - aVal);
    const { choices, answer } = mkNumericMC(aVal, [-2, -1, 1, 2]);
    const solution = `$(2, -1)$을 대입하면 $8-a${fmtConst(c, false)}=0$이므로 $a=${aVal}$이다.`;
    return { stem: `일차방정식 $4x+ay${fmtConst(c, false)}=0$의 한 해가 $(2, -1)$일 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_2_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = 2, y0 = -3;
    const s = mkSys2(x0, y0, -2, 3);
    const ok = `$\\begin{cases}${fmtLinEq(s.a1, s.b1, s.c1)} \\\\ ${fmtLinEq(s.a2, s.b2, s.c2)}\\end{cases}$`;
    const wrongs = [];
    while (wrongs.length < 4) {
      const w = mkSys2(x0, y0, -2, 3);
      const eq = `$\\begin{cases}${fmtLinEq(w.a1, w.b1, w.c1)} \\\\ ${fmtLinEq(w.a2, w.b2, w.c2 + pick([-2, -1, 1, 2]))}\\end{cases}$`;
      if (eq !== ok && !wrongs.includes(eq)) wrongs.push(eq);
    }
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$(2, -3)$을 대입하여 두 식이 모두 성립하는 것은 ${answer}이다.`;
    return { stem: "다음 중 해가 $(2, -3)$인 연립방정식은?", choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_2_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = randInt(2, 5);
    const c1 = 3 * a - b, c2 = 2 * a + b, ans = a + b;
    const solution = `두 식을 더하면 $5x=${c1 + c2}$, $x=${a}$, $y=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `$x$, $y$가 자연수인 경우에 연립방정식 $\\begin{cases}3x-y=${c1} \\\\ 2x+y=${c2}\\end{cases}$의 해가 $x=a$, $y=b$이다. $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_2_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randInt(2, 4), c1 = randInt(2, 5), y0 = randInt(2, 4), x0 = k * y0 - c1;
    const c2 = 3 * x0 + 2 * y0, aVal = 3 * k + 2, rhs = c2 + 3 * c1;
    const { choices, answer } = mkNumericMC(aVal, [-12, -8, -4, -2]);
    const solution = `$3(${k}y-${c1})+2y=${c2}$를 정리하면 $${aVal}y=${rhs}$이므로 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x=${k}y-${c1} \\\\ 3x+2y=${c2}\\end{cases}$을 풀기 위해 위의 식을 아래의 식에 대입하였더니 $ay=${rhs}$이 되었다. 이때 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_2_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(1, 4), b = randInt(2, 5);
    const c1 = 3 * a + 2 * b, c2 = -a + 3 * b, ans = a + b;
    const solution = `$x=3y${fmtConst(-c2, false)}$를 첫째 식에 대입하면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `주어진 연립방정식 $\\begin{cases}3x+2y=${c1} \\\\ -x+3y=${c2}\\end{cases}$을 대입법으로 풀었더니 해가 $x=a$, $y=b$이었다. $a+b$의 값은 얼마인지 구해 보시오.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_2_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 4), y0 = randInt(2, 5);
    const c1 = 5 * x0 - 3 * y0, c2 = -2 * x0 - y0;
    const wrong = `(마) $${x0 + 1}$`;
    const ok = [`(가) $3$`, `(나) $-6$`, `(다) $${3 * c2}$`, `(라) $${c1 - 3 * c2}$`];
    const { choices, answer } = mkMC(wrong, ok);
    const solution = `$11x=${c1 - 3 * c2}$에서 $x=${x0}$이므로 (마)에 알맞은 수는 $${x0}$이다.\n따라서 옳지 않은 것은 ${answer}이다.`;
    return { stem: `다음은 연립방정식 $\\begin{cases}5x-3y=${c1} \\cdots\\cdots ㉠ \\\\ -2x-y=${c2} \\cdots\\cdots ㉡\\end{cases}$을 가감법으로 푸는 과정이다. ㉡의 양변에 (가)을 곱하면 (나)$x-3y=($다$) \\cdots\\cdots$ ㉢, ㉠에서 ㉢을 변끼리 빼면 $11x=($라$)$, $x=($마$)$이다. (가)~(마)에 알맞은 수로 옳지 않은 것은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_2_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 5), b = -randInt(1, 3);
    const c1 = 3 * a + 2 * b, c2 = 5 * a + 3 * b, ans = a - b;
    const solution = `가감법으로 풀면 $a=${a}$, $b=${b}$이므로 $a-b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}3x+2y=${c1} \\\\ 5x+3y=${c2}\\end{cases}$을 가감법으로 풀었더니 해가 $x=a$, $y=b$이었다. $a-b$의 값을 구하시오.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_2_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = -randInt(2, 4), b = -randInt(1, 3);
    const c1 = a - (3 * a - b), c2 = 3 * (a - b) - b + 1, ans = a * b;
    // 3(x-y) = y - k => k = b - 3(a-b) = 4b - 3a
    const k = 4 * b - 3 * a;
    const solution = `두 식을 정리하여 연립하면 $a=${a}$, $b=${b}$이므로 $ab=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x-(3x-y)=${c1} \\\\ 3(x-y)=y${fmtConst(-k, false)}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $ab$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_2_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 4), y0 = 5 - x0;
    const aVal = 5 * x0 - 4 * (y0 - 1);
    const rhs2 = -2 * x0 + 3 * y0; // a + k => k = rhs2 - aVal
    const k = rhs2 - aVal;
    const { choices, answer } = mkNumericMC(aVal, [-1, 1, 2, 3]);
    const solution = `$x+y=5$를 두 식에 연립하면 $x=${x0}$, $y=${y0}$이므로 $a=${aVal}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}5x-4(y-1)=a \\\\ -2x+3y=a${fmtConst(k, false)}\\end{cases}$을 만족하는 $x$, $y$의 값의 합이 $5$일 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_2_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = -randInt(1, 2) * 3, b = randInt(1, 2) * 4;
    const c1 = a / 3 - b / 4, c2 = 2 * a + 5 * b, ans = a + b;
    const solution = `첫째 식에 $12$, 둘째 식에 $10$을 곱하여 풀면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}\\dfrac{x}{3}-\\dfrac{y}{4}=${c1} \\\\ 0.2x+0.5y=${fmtDec1(c2)}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $a+b$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(ans), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_2_015":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randInt(2, 4), x0 = 4 * k, y0 = 3 * k, c2 = 2 * x0 - 3 * y0;
    const ok = `$x=${x0}$, $y=${y0}$`;
    const wrongs = [`$x=${-x0}$, $y=${-y0}$`, `$x=-4$, $y=-3$`, `$x=4$, $y=3$`, `$x=${x0 + 4}$, $y=${y0 + 3}$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$x:y=4:3$에서 $3x=4y$를 $2x-3y=${c2}$에 대입하면 $x=${x0}$, $y=${y0}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x:y=4:3 \\\\ 2x-3y=${c2}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_2_016":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(1, 3), y0 = 2 * x0 - 3;
    const c1 = x0 + 3 * y0, aVal = randNonZero(-3, 3), c2 = 4 * x0 + aVal * y0;
    const bVal = 3 * x0 + 2 * y0;
    const ok = `$a=${aVal}$, $b=${bVal}$`;
    const wrongs = [`$a=${-aVal}$, $b=${-bVal}$`, `$a=${-aVal}$, $b=${bVal}$`, `$a=${aVal}$, $b=${-bVal}$`, `$a=${aVal * 2}$, $b=${bVal - 2}$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$\\begin{cases}x+3y=${c1} \\\\ 2x-y=3\\end{cases}$을 풀면 $x=${x0}$, $y=${y0}$이다.\n나머지 식에 대입하면 $a=${aVal}$, $b=${bVal}$이다.`;
    return { stem: `주어진 조건에서 두 연립방정식 $\\begin{cases}x+3y=${c1} \\\\ 4x+ay=${c2}\\end{cases}$, $\\begin{cases}2x-y=3 \\\\ 3x+2y=b\\end{cases}$의 해가 서로 같을 때, 상수 $a$, $b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_2_018":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const f = randInt(4, 8), d = randInt(12, 18), m = 2 * (d + f) - f, sum = m + d;
    const solution = `현재 어머니와 딸의 나이를 각각 $x$세, $y$세라 하면 $x+y=${sum}$, $x+${f}=2(y+${f})$이다.\n이를 풀면 현재 어머니의 나이는 $${m}$세이다.`;
    return { stem: `지금 어머니의 나이와 딸의 나이의 합은 $${sum}$세이고, $${f}$년 후에는 어머니의 나이가 딸의 나이의 $2$배가 된다고 한다. 지금 어머니의 나이는 몇 세인지 구하여라.`, choices: [], answer: String(m), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_3_004":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = -randInt(1, 4), x0 = -2, y0 = 1, c = 3 * x0 - aVal * y0;
    const { choices, answer } = mkNumericMC(aVal, [1, 3, 5, 7]);
    const solution = `$(-2, 1)$을 대입하면 $-6-a=${c}$이므로 $a=${aVal}$이다.`;
    return { stem: `일차방정식 $3x-ay=${c}$의 한 해가 $(-2, 1)$일 때, 상수 $a$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_3_006":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = -randInt(3, 6), y0 = randInt(1, 3);
    const c1 = x0 + 3 * y0, c2 = 2 * x0 - 3 * y0;
    const ok = `$(${x0}, ${y0})$`;
    const wrongs = [`$(1, -${y0})$`, `$(-1, -${y0})$`, `$(${-x0 - 1}, ${y0 + 1})$`, `$(${-x0}, -${y0})$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `두 식을 변끼리 더하면 $3x=${c1 + c2}$, $x=${x0}$, $y=${y0}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x+3y=${c1} \\\\ 2x-3y=${c2}\\end{cases}$의 해는?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_3_007":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const bVal = randInt(3, 6), y0 = 2, c1 = bVal + y0;
    const aVal = -randInt(2, 5), c2 = bVal + aVal * y0, ans = aVal + bVal;
    const { choices, answer } = mkNumericMC(ans, [-4, -3, -2, -1]);
    const solution = `$b+2=${c1}$에서 $b=${bVal}$이고, $${bVal}+2a=${c2}$에서 $a=${aVal}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}x+y=${c1} \\\\ x+ay=${c2}\\end{cases}$의 해가 $(b, 2)$일 때, $a+b$의 값은? (단, $a$는 상수)`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_3_008":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(1, 4), y0 = 2 * x0 - 3, c2 = 3 * x0 - 4 * y0;
    const wrong = `(마) $${-y0}$`;
    const ok = [`(가) $2x-3$`, `(나) $${-5 * x0}$`, `(다) $${x0}$`, `(라) $${x0}$`];
    const { choices, answer } = mkMC(wrong, ok);
    const solution = `$x=${x0}$을 ㉠에 대입하면 $y=${y0}$이므로 (마)에 알맞은 수는 $${y0}$이다.\n따라서 옳지 않은 것은 ${answer}이다.`;
    return { stem: `다음은 연립방정식 $\\begin{cases}y=2x-3 \\cdots\\cdots ㉠ \\\\ 3x-4y=${c2} \\cdots\\cdots ㉡\\end{cases}$을 대입법으로 푸는 과정이다. ㉠을 ㉡에 대입하면 $3x-4(($가$))=${c2}$, $-5x=($나$)$, $x=($다$)$, $x=($라$)$를 ㉠에 대입하면 $y=($마$)$이다. (가)~(마)에 알맞은 것으로 옳지 않은 것은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_3_009":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const k = randInt(2, 4), c1 = randInt(2, 5), x0 = randInt(2, 5), y0 = k * x0 - c1;
    const c2 = 5 * x0 - 2 * y0, aVal = 5 - 2 * k, rhs = c2 - 2 * c1;
    const solution = `$5x-2(${k}x-${c1})=${c2}$를 정리하면 $${aVal}x=${rhs}$이므로 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}y=${k}x-${c1} \\\\ 5x-2y=${c2}\\end{cases}$을 풀기 위해 위의 식을 아래의 식에 대입하였더니 $ax=${rhs}$가 되었다. 이때 상수 $a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(aVal), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_3_010":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const c1 = randInt(3, 9), c2 = randInt(2, 8);
    const ok = `$㉠\\times 5+㉡\\times 2$`;
    const wrongs = [`$㉠\\times 5-㉡\\times 2$`, `$㉠\\times 2-㉡\\times 5$`, `$㉠\\times 4+㉡\\times 3$`, `$㉠\\times 4-㉡\\times 3$`];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `$y$의 계수의 부호가 반대이고 절댓값을 $10$으로 맞추어야 하므로 $㉠\\times 5+㉡\\times 2$가 필요하다.`;
    return { stem: `연립방정식 $\\begin{cases}3x+2y=${c1} \\cdots\\cdots ㉠ \\\\ 4x-5y=${c2} \\cdots\\cdots ㉡\\end{cases}$에서 가감법으로 $y$를 없애려고 할 때 필요한 식은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_3_011":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = randInt(2, 4), c = randInt(2, 5);
    const ok = `$\\begin{cases}${2 * a}x+y=-${2 * c} \\\\ ${a}x+\\dfrac{1}{2}y=-${c}\\end{cases}$`;
    const wrongs = [
      `$\\begin{cases}2x+y=3 \\\\ x-y=2\\end{cases}$`,
      `$\\begin{cases}3x=7-2y \\\\ x+y=2\\end{cases}$`,
      `$\\begin{cases}3x+2y=4 \\\\ -2x+y=5\\end{cases}$`,
      `$\\begin{cases}2x-3y=3 \\\\ 2x-3y=5\\end{cases}$`
    ];
    const { choices, answer } = mkMC(ok, wrongs);
    const solution = `아래 식의 양변에 $2$를 곱하면 위의 식과 일치하므로 해가 무수히 많은 것은 ${answer}이다.`;
    return { stem: "다음 연립방정식 중 해가 무수히 많은 것은?", choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_3_012":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const aVal = -randInt(2, 5), bVal = randInt(1, 4);
    const c1 = aVal + 2 * bVal, c2 = bVal + 2 * aVal, ans = aVal + bVal;
    const { choices, answer } = mkNumericMC(ans, [1, 2, 3, 4]);
    const solution = `$x=1$, $y=2$를 대입한 두 식을 더하면 $3(a+b)=${c1 + c2}$이므로 $a+b=${ans}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}ax+by=${c1} \\\\ bx+ay=${c2}\\end{cases}$의 해가 $x=1$, $y=2$일 때, $a+b$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_3_013":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const a = pick([2, 4]), b = pick([3, 6]);
    const c1 = -5 * a + 4 * b, c2Num = 9 * a - 8 * b, ans = a * b;
    const { choices, answer } = mkMC(`$${ans}$`, [`$-${ans}$`, `$-\\dfrac{1}{${ans}}$`, `$1$`, `$\\dfrac{1}{${ans}}$`]);
    const solution = `첫째 식에 $10$, 둘째 식에 $12$를 곱하여 풀면 $a=${a}$, $b=${b}$이므로 $ab=${ans}$이다.`;
    return { stem: `주어진 조건에서 연립방정식 $\\begin{cases}-0.5x+0.4y=${fmtDec1(c1)} \\\\ \\dfrac{3}{4}x-\\dfrac{2}{3}y=${fracTex(c2Num, 12)}\\end{cases}$의 해가 $x=a$, $y=b$일 때, $ab$의 값은?`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_3_014":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = -randInt(1, 3), y0 = 2 * x0 + 4;
    const c3 = -3 * x0 + 2 * y0, aVal = randInt(2, 6), c2 = aVal * x0 - 2 * y0;
    const solution = `$-2x+y=4$와 $-3x+2y=${c3}$을 연립하면 $x=${x0}$, $y=${y0}$이고, $ax-2y=${c2}$에 대입하면 $a=${aVal}$이다.`;
    return { stem: `연립방정식 $\\begin{cases}-2x+y=4 \\\\ ax-2y=${c2}\\end{cases}$의 해가 일차방정식 $-3x+2y=${c3}$을 만족시킬 때, 상수 $a$의 값을 계산하면 얼마인지 구하여라.`, choices: [], answer: String(aVal), solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_81_04_02_m2_f2j_u2_3_3_016":function() {
/* _localize_wrapped */
const _l_res = (function() {
return (() => {
    const x0 = randInt(2, 4), y0 = 7 - 2 * x0;
    const bVal = x0 + y0, c3 = 2 * x0 + 3 * y0;
    const aVal = randInt(2, 5), c2 = aVal * x0 - 2 * y0, ans = aVal + bVal;
    const { choices, answer } = mkNumericMC(ans, [1, 2, 3, 4]);
    const solution = `$\\begin{cases}y=7-2x \\\\ 2x+3y=${c3}\\end{cases}$을 풀면 $x=${x0}$, $y=${y0}$이다.\n나머지 식에 대입하면 $a=${aVal}$, $b=${bVal}$이므로 $a+b=${ans}$이다.`;
    return { stem: `다음 두 연립방정식의 해가 같을 때, $a+b$의 값은? (단, $a, b$는 상수)\n$\\begin{cases}y=7-2x \\\\ ax-2y=${c2}\\end{cases}$, $\\begin{cases}x+y=b \\\\ 2x+3y=${c3}\\end{cases}$`, choices, answer, solution, figure: "" };
  })();
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_81_04_02_m2_f2a_u2_2_1_005": 3, "f1_81_04_02_m2_f2a_u2_2_1_006": 2, "f1_81_04_02_m2_f2a_u2_2_1_007": 4, "f1_81_04_02_m2_f2a_u2_2_1_009": 3, "f1_81_04_02_m2_f2a_u2_2_1_010": 3, "f1_81_04_02_m2_f2a_u2_2_1_011": 3, "f1_81_04_02_m2_f2a_u2_2_1_012": 4, "f1_81_04_02_m2_f2a_u2_2_1_013": 4, "f1_81_04_02_m2_f2a_u2_2_1_014": 4, "f1_81_04_02_m2_f2a_u2_2_1_016": 4, "f1_81_04_02_m2_f2a_u2_2_1_018": 4, "f1_81_04_02_m2_f2a_u2_2_2_006": 2, "f1_81_04_02_m2_f2a_u2_2_2_007": 3, "f1_81_04_02_m2_f2a_u2_2_2_008": 3, "f1_81_04_02_m2_f2a_u2_2_2_010": 3, "f1_81_04_02_m2_f2a_u2_2_2_011": 4, "f1_81_04_02_m2_f2a_u2_2_2_012": 3, "f1_81_04_02_m2_f2a_u2_2_2_013": 4, "f1_81_04_02_m2_f2a_u2_2_2_014": 4, "f1_81_04_02_m2_f2a_u2_2_2_015": 4, "f1_81_04_02_m2_f2a_u2_2_2_016": 4, "f1_81_04_02_m2_f2a_u2_2_3_005": 3, "f1_81_04_02_m2_f2a_u2_2_3_006": 3, "f1_81_04_02_m2_f2a_u2_2_3_007": 3, "f1_81_04_02_m2_f2a_u2_2_3_008": 4, "f1_81_04_02_m2_f2a_u2_2_3_009": 4, "f1_81_04_02_m2_f2a_u2_2_3_010": 3, "f1_81_04_02_m2_f2a_u2_2_3_011": 4, "f1_81_04_02_m2_f2a_u2_2_3_012": 4, "f1_81_04_02_m2_f2a_u2_2_3_013": 4, "f1_81_04_02_m2_f2a_u2_2_3_017": 4, "f1_81_04_02_m2_f2b_u2_2_1_004": 2, "f1_81_04_02_m2_f2b_u2_2_1_005": 3, "f1_81_04_02_m2_f2b_u2_2_1_006": 3, "f1_81_04_02_m2_f2b_u2_2_1_007": 3, "f1_81_04_02_m2_f2b_u2_2_1_008": 4, "f1_81_04_02_m2_f2b_u2_2_1_009": 4, "f1_81_04_02_m2_f2b_u2_2_1_010": 4, "f1_81_04_02_m2_f2b_u2_2_2_003": 3, "f1_81_04_02_m2_f2b_u2_2_2_004": 4, "f1_81_04_02_m2_f2b_u2_2_2_005": 3, "f1_81_04_02_m2_f2b_u2_2_2_006": 3, "f1_81_04_02_m2_f2b_u2_2_2_007": 4, "f1_81_04_02_m2_f2b_u2_2_2_008": 3, "f1_81_04_02_m2_f2b_u2_2_2_009": 4, "f1_81_04_02_m2_f2b_u2_2_2_010": 4, "f1_81_04_02_m2_f2b_u2_2_2_011": 4, "f1_81_04_02_m2_f2b_u2_2_2_019": 4, "f1_81_04_02_m2_f2b_u2_2_3_003": 2, "f1_81_04_02_m2_f2b_u2_2_3_004": 2, "f1_81_04_02_m2_f2b_u2_2_3_005": 2, "f1_81_04_02_m2_f2b_u2_2_3_006": 2, "f1_81_04_02_m2_f2b_u2_2_3_007": 3, "f1_81_04_02_m2_f2b_u2_2_3_008": 3, "f1_81_04_02_m2_f2b_u2_2_3_009": 4, "f1_81_04_02_m2_f2b_u2_2_3_010": 4, "f1_81_04_02_m2_f2b_u2_2_3_011": 3, "f1_81_04_02_m2_f2b_u2_2_3_012": 4, "f1_81_04_02_m2_f2b_u2_2_3_015": 4, "f1_81_04_02_m2_f2b_u2_2_3_016": 4, "f1_81_04_02_m2_f2b_u2_2_3_018": 4, "f1_81_04_02_m2_f2c_u4_1_1_003": 4, "f1_81_04_02_m2_f2c_u4_1_1_005": 3, "f1_81_04_02_m2_f2c_u4_1_1_006": 3, "f1_81_04_02_m2_f2c_u4_1_1_007": 4, "f1_81_04_02_m2_f2c_u4_1_1_008": 4, "f1_81_04_02_m2_f2c_u4_1_1_011": 3, "f1_81_04_02_m2_f2c_u4_1_1_012": 4, "f1_81_04_02_m2_f2c_u4_1_1_013": 3, "f1_81_04_02_m2_f2c_u4_1_1_015": 3, "f1_81_04_02_m2_f2c_u4_1_1_017": 4, "f1_81_04_02_m2_f2c_u4_1_2_005": 3, "f1_81_04_02_m2_f2c_u4_1_2_006": 3, "f1_81_04_02_m2_f2c_u4_1_2_007": 3, "f1_81_04_02_m2_f2c_u4_1_2_008": 4, "f1_81_04_02_m2_f2c_u4_1_2_009": 4, "f1_81_04_02_m2_f2c_u4_1_2_010": 4, "f1_81_04_02_m2_f2c_u4_1_2_011": 3, "f1_81_04_02_m2_f2c_u4_1_2_012": 3, "f1_81_04_02_m2_f2c_u4_1_2_013": 4, "f1_81_04_02_m2_f2c_u4_1_2_014": 4, "f1_81_04_02_m2_f2c_u4_1_2_015": 4, "f1_81_04_02_m2_f2c_u4_1_2_017": 3, "f1_81_04_02_m2_f2c_u4_1_3_003": 3, "f1_81_04_02_m2_f2c_u4_1_3_004": 3, "f1_81_04_02_m2_f2c_u4_1_3_005": 3, "f1_81_04_02_m2_f2c_u4_1_3_006": 3, "f1_81_04_02_m2_f2c_u4_1_3_007": 4, "f1_81_04_02_m2_f2c_u4_1_3_008": 4, "f1_81_04_02_m2_f2c_u4_1_3_009": 4, "f1_81_04_02_m2_f2c_u4_1_3_011": 3, "f1_81_04_02_m2_f2c_u4_1_3_012": 3, "f1_81_04_02_m2_f2c_u4_1_3_013": 4, "f1_81_04_02_m2_f2c_u4_1_3_014": 4, "f1_81_04_02_m2_f2c_u4_1_3_015": 4, "f1_81_04_02_m2_f2c_u4_1_3_016": 4, "f1_81_04_02_m2_f2c_u4_1_3_017": 3, "f1_81_04_02_m2_f2d_u2_2_1_005": 2, "f1_81_04_02_m2_f2d_u2_2_1_007": 3, "f1_81_04_02_m2_f2d_u2_2_1_008": 3, "f1_81_04_02_m2_f2d_u2_2_1_009": 4, "f1_81_04_02_m2_f2d_u2_2_1_010": 4, "f1_81_04_02_m2_f2d_u2_2_1_011": 3, "f1_81_04_02_m2_f2d_u2_2_1_013": 4, "f1_81_04_02_m2_f2d_u2_2_1_014": 4, "f1_81_04_02_m2_f2d_u2_2_2_003": 2, "f1_81_04_02_m2_f2d_u2_2_2_004": 3, "f1_81_04_02_m2_f2d_u2_2_2_006": 3, "f1_81_04_02_m2_f2d_u2_2_2_007": 2, "f1_81_04_02_m2_f2d_u2_2_2_008": 3, "f1_81_04_02_m2_f2d_u2_2_2_009": 3, "f1_81_04_02_m2_f2d_u2_2_2_010": 3, "f1_81_04_02_m2_f2d_u2_2_2_011": 3, "f1_81_04_02_m2_f2d_u2_2_2_012": 4, "f1_81_04_02_m2_f2d_u2_2_2_013": 4, "f1_81_04_02_m2_f2d_u2_2_2_014": 4, "f1_81_04_02_m2_f2d_u2_2_2_015": 4, "f1_81_04_02_m2_f2d_u2_2_3_004": 3, "f1_81_04_02_m2_f2d_u2_2_3_006": 2, "f1_81_04_02_m2_f2d_u2_2_3_007": 2, "f1_81_04_02_m2_f2d_u2_2_3_008": 3, "f1_81_04_02_m2_f2d_u2_2_3_009": 3, "f1_81_04_02_m2_f2d_u2_2_3_010": 3, "f1_81_04_02_m2_f2d_u2_2_3_011": 4, "f1_81_04_02_m2_f2d_u2_2_3_012": 4, "f1_81_04_02_m2_f2d_u2_2_3_014": 4, "f1_81_04_02_m2_f2e_u2_2_1_004": 2, "f1_81_04_02_m2_f2e_u2_2_1_005": 3, "f1_81_04_02_m2_f2e_u2_2_1_006": 3, "f1_81_04_02_m2_f2e_u2_2_1_007": 3, "f1_81_04_02_m2_f2e_u2_2_1_008": 4, "f1_81_04_02_m2_f2e_u2_2_1_009": 3, "f1_81_04_02_m2_f2e_u2_2_1_010": 4, "f1_81_04_02_m2_f2e_u2_2_1_011": 4, "f1_81_04_02_m2_f2e_u2_2_1_012": 4, "f1_81_04_02_m2_f2e_u2_2_1_013": 4, "f1_81_04_02_m2_f2e_u2_2_1_014": 4, "f1_81_04_02_m2_f2e_u2_2_1_018": 4, "f1_81_04_02_m2_f2e_u2_2_2_003": 3, "f1_81_04_02_m2_f2e_u2_2_2_006": 3, "f1_81_04_02_m2_f2e_u2_2_2_007": 3, "f1_81_04_02_m2_f2e_u2_2_2_009": 3, "f1_81_04_02_m2_f2e_u2_2_2_010": 4, "f1_81_04_02_m2_f2e_u2_2_2_011": 4, "f1_81_04_02_m2_f2e_u2_2_2_013": 3, "f1_81_04_02_m2_f2e_u2_2_2_014": 4, "f1_81_04_02_m2_f2e_u2_2_2_015": 4, "f1_81_04_02_m2_f2e_u2_2_3_004": 3, "f1_81_04_02_m2_f2e_u2_2_3_005": 3, "f1_81_04_02_m2_f2e_u2_2_3_006": 2, "f1_81_04_02_m2_f2e_u2_2_3_007": 3, "f1_81_04_02_m2_f2e_u2_2_3_008": 3, "f1_81_04_02_m2_f2e_u2_2_3_009": 3, "f1_81_04_02_m2_f2e_u2_2_3_010": 4, "f1_81_04_02_m2_f2e_u2_2_3_012": 4, "f1_81_04_02_m2_f2e_u2_2_3_013": 4, "f1_81_04_02_m2_f2e_u2_2_3_014": 4, "f1_81_04_02_m2_f2e_u2_2_3_015": 4, "f1_81_04_02_m2_f2e_u2_2_3_017": 3, "f1_81_04_02_m2_f2f_u2_2_1_005": 2, "f1_81_04_02_m2_f2f_u2_2_1_006": 3, "f1_81_04_02_m2_f2f_u2_2_1_007": 4, "f1_81_04_02_m2_f2f_u2_2_1_008": 3, "f1_81_04_02_m2_f2f_u2_2_1_009": 3, "f1_81_04_02_m2_f2f_u2_2_1_011": 3, "f1_81_04_02_m2_f2f_u2_2_1_012": 4, "f1_81_04_02_m2_f2f_u2_2_1_013": 4, "f1_81_04_02_m2_f2f_u2_2_1_014": 4, "f1_81_04_02_m2_f2f_u2_2_1_016": 4, "f1_81_04_02_m2_f2f_u2_2_1_017": 4, "f1_81_04_02_m2_f2f_u2_2_2_003": 2, "f1_81_04_02_m2_f2f_u2_2_2_004": 2, "f1_81_04_02_m2_f2f_u2_2_2_005": 3, "f1_81_04_02_m2_f2f_u2_2_2_006": 3, "f1_81_04_02_m2_f2f_u2_2_2_007": 2, "f1_81_04_02_m2_f2f_u2_2_2_008": 3, "f1_81_04_02_m2_f2f_u2_2_2_010": 4, "f1_81_04_02_m2_f2f_u2_2_2_011": 4, "f1_81_04_02_m2_f2f_u2_2_2_012": 4, "f1_81_04_02_m2_f2f_u2_2_2_013": 4, "f1_81_04_02_m2_f2f_u2_2_2_015": 4, "f1_81_04_02_m2_f2f_u2_2_2_016": 4, "f1_81_04_02_m2_f2f_u2_2_2_020": 4, "f1_81_04_02_m2_f2f_u2_2_3_005": 2, "f1_81_04_02_m2_f2f_u2_2_3_006": 3, "f1_81_04_02_m2_f2f_u2_2_3_008": 3, "f1_81_04_02_m2_f2f_u2_2_3_009": 3, "f1_81_04_02_m2_f2f_u2_2_3_010": 4, "f1_81_04_02_m2_f2f_u2_2_3_011": 4, "f1_81_04_02_m2_f2f_u2_2_3_013": 4, "f1_81_04_02_m2_f2f_u2_2_3_014": 3, "f1_81_04_02_m2_f2f_u2_2_3_016": 3, "f1_81_04_02_m2_f2f_u2_2_3_017": 3, "f1_81_04_02_m2_f2f_u2_2_3_019": 4, "f1_81_04_02_m2_f2g_u3_2_1_006": 3, "f1_81_04_02_m2_f2g_u3_2_1_007": 3, "f1_81_04_02_m2_f2g_u3_2_1_008": 2, "f1_81_04_02_m2_f2g_u3_2_1_009": 3, "f1_81_04_02_m2_f2g_u3_2_1_010": 4, "f1_81_04_02_m2_f2g_u3_2_1_011": 4, "f1_81_04_02_m2_f2g_u3_2_1_012": 4, "f1_81_04_02_m2_f2g_u3_2_1_014": 3, "f1_81_04_02_m2_f2g_u3_2_2_003": 2, "f1_81_04_02_m2_f2g_u3_2_2_005": 3, "f1_81_04_02_m2_f2g_u3_2_2_007": 3, "f1_81_04_02_m2_f2g_u3_2_2_008": 4, "f1_81_04_02_m2_f2g_u3_2_2_009": 4, "f1_81_04_02_m2_f2g_u3_2_2_013": 4, "f1_81_04_02_m2_f2g_u3_2_2_018": 4, "f1_81_04_02_m2_f2g_u3_2_3_003": 3, "f1_81_04_02_m2_f2g_u3_2_3_004": 2, "f1_81_04_02_m2_f2g_u3_2_3_005": 3, "f1_81_04_02_m2_f2g_u3_2_3_006": 3, "f1_81_04_02_m2_f2g_u3_2_3_007": 4, "f1_81_04_02_m2_f2g_u3_2_3_008": 4, "f1_81_04_02_m2_f2g_u3_2_3_009": 4, "f1_81_04_02_m2_f2g_u3_2_3_010": 4, "f1_81_04_02_m2_f2g_u3_2_3_013": 4, "f1_81_04_02_m2_f2h_u2_2_1_004": 2, "f1_81_04_02_m2_f2h_u2_2_1_006": 2, "f1_81_04_02_m2_f2h_u2_2_1_007": 3, "f1_81_04_02_m2_f2h_u2_2_1_008": 3, "f1_81_04_02_m2_f2h_u2_2_1_009": 2, "f1_81_04_02_m2_f2h_u2_2_1_010": 3, "f1_81_04_02_m2_f2h_u2_2_1_011": 4, "f1_81_04_02_m2_f2h_u2_2_1_012": 4, "f1_81_04_02_m2_f2h_u2_2_1_013": 4, "f1_81_04_02_m2_f2h_u2_2_1_014": 4, "f1_81_04_02_m2_f2h_u2_2_2_001": 2, "f1_81_04_02_m2_f2h_u2_2_2_004": 2, "f1_81_04_02_m2_f2h_u2_2_2_006": 2, "f1_81_04_02_m2_f2h_u2_2_2_007": 3, "f1_81_04_02_m2_f2h_u2_2_2_008": 3, "f1_81_04_02_m2_f2h_u2_2_2_009": 2, "f1_81_04_02_m2_f2h_u2_2_2_010": 2, "f1_81_04_02_m2_f2h_u2_2_2_011": 4, "f1_81_04_02_m2_f2h_u2_2_2_012": 4, "f1_81_04_02_m2_f2h_u2_2_2_013": 4, "f1_81_04_02_m2_f2h_u2_2_2_014": 4, "f1_81_04_02_m2_f2h_u2_2_2_015": 4, "f1_81_04_02_m2_f2h_u2_2_3_002": 2, "f1_81_04_02_m2_f2h_u2_2_3_004": 2, "f1_81_04_02_m2_f2h_u2_2_3_006": 2, "f1_81_04_02_m2_f2h_u2_2_3_007": 3, "f1_81_04_02_m2_f2h_u2_2_3_008": 3, "f1_81_04_02_m2_f2h_u2_2_3_010": 4, "f1_81_04_02_m2_f2h_u2_2_3_011": 4, "f1_81_04_02_m2_f2h_u2_2_3_012": 4, "f1_81_04_02_m2_f2h_u2_2_3_014": 4, "f1_81_04_02_m2_f2i_u3_2_1_002": 2, "f1_81_04_02_m2_f2i_u3_2_1_004": 3, "f1_81_04_02_m2_f2i_u3_2_1_006": 3, "f1_81_04_02_m2_f2i_u3_2_1_007": 3, "f1_81_04_02_m2_f2i_u3_2_1_008": 4, "f1_81_04_02_m2_f2i_u3_2_1_009": 3, "f1_81_04_02_m2_f2i_u3_2_1_010": 4, "f1_81_04_02_m2_f2i_u3_2_1_011": 4, "f1_81_04_02_m2_f2i_u3_2_1_012": 4, "f1_81_04_02_m2_f2i_u3_2_1_013": 4, "f1_81_04_02_m2_f2i_u3_2_1_014": 4, "f1_81_04_02_m2_f2i_u3_2_2_002": 2, "f1_81_04_02_m2_f2i_u3_2_2_003": 2, "f1_81_04_02_m2_f2i_u3_2_2_004": 3, "f1_81_04_02_m2_f2i_u3_2_2_005": 3, "f1_81_04_02_m2_f2i_u3_2_2_006": 3, "f1_81_04_02_m2_f2i_u3_2_2_007": 4, "f1_81_04_02_m2_f2i_u3_2_2_008": 3, "f1_81_04_02_m2_f2i_u3_2_2_009": 3, "f1_81_04_02_m2_f2i_u3_2_2_010": 4, "f1_81_04_02_m2_f2i_u3_2_2_011": 4, "f1_81_04_02_m2_f2i_u3_2_2_012": 4, "f1_81_04_02_m2_f2i_u3_2_2_013": 4, "f1_81_04_02_m2_f2i_u3_2_2_015": 4, "f1_81_04_02_m2_f2i_u3_2_2_016": 4, "f1_81_04_02_m2_f2i_u3_2_2_018": 4, "f1_81_04_02_m2_f2i_u3_2_3_002": 3, "f1_81_04_02_m2_f2i_u3_2_3_004": 3, "f1_81_04_02_m2_f2i_u3_2_3_005": 3, "f1_81_04_02_m2_f2i_u3_2_3_006": 3, "f1_81_04_02_m2_f2i_u3_2_3_007": 4, "f1_81_04_02_m2_f2i_u3_2_3_008": 2, "f1_81_04_02_m2_f2i_u3_2_3_009": 2, "f1_81_04_02_m2_f2i_u3_2_3_010": 4, "f1_81_04_02_m2_f2i_u3_2_3_011": 3, "f1_81_04_02_m2_f2i_u3_2_3_012": 4, "f1_81_04_02_m2_f2i_u3_2_3_013": 3, "f1_81_04_02_m2_f2i_u3_2_3_014": 4, "f1_81_04_02_m2_f2i_u3_2_3_016": 4, "f1_81_04_02_m2_f2j_u2_3_1_006": 3, "f1_81_04_02_m2_f2j_u2_3_1_007": 2, "f1_81_04_02_m2_f2j_u2_3_1_008": 3, "f1_81_04_02_m2_f2j_u2_3_1_009": 3, "f1_81_04_02_m2_f2j_u2_3_1_010": 4, "f1_81_04_02_m2_f2j_u2_3_1_011": 3, "f1_81_04_02_m2_f2j_u2_3_1_012": 4, "f1_81_04_02_m2_f2j_u2_3_1_013": 4, "f1_81_04_02_m2_f2j_u2_3_1_014": 4, "f1_81_04_02_m2_f2j_u2_3_1_016": 4, "f1_81_04_02_m2_f2j_u2_3_1_017": 4, "f1_81_04_02_m2_f2j_u2_3_1_020": 4, "f1_81_04_02_m2_f2j_u2_3_2_004": 2, "f1_81_04_02_m2_f2j_u2_3_2_006": 2, "f1_81_04_02_m2_f2j_u2_3_2_007": 3, "f1_81_04_02_m2_f2j_u2_3_2_008": 3, "f1_81_04_02_m2_f2j_u2_3_2_009": 3, "f1_81_04_02_m2_f2j_u2_3_2_010": 3, "f1_81_04_02_m2_f2j_u2_3_2_011": 3, "f1_81_04_02_m2_f2j_u2_3_2_012": 4, "f1_81_04_02_m2_f2j_u2_3_2_013": 4, "f1_81_04_02_m2_f2j_u2_3_2_014": 4, "f1_81_04_02_m2_f2j_u2_3_2_015": 4, "f1_81_04_02_m2_f2j_u2_3_2_016": 4, "f1_81_04_02_m2_f2j_u2_3_2_018": 4, "f1_81_04_02_m2_f2j_u2_3_3_004": 2, "f1_81_04_02_m2_f2j_u2_3_3_006": 3, "f1_81_04_02_m2_f2j_u2_3_3_007": 3, "f1_81_04_02_m2_f2j_u2_3_3_008": 2, "f1_81_04_02_m2_f2j_u2_3_3_009": 3, "f1_81_04_02_m2_f2j_u2_3_3_010": 3, "f1_81_04_02_m2_f2j_u2_3_3_011": 3, "f1_81_04_02_m2_f2j_u2_3_3_012": 4, "f1_81_04_02_m2_f2j_u2_3_3_013": 4, "f1_81_04_02_m2_f2j_u2_3_3_014": 4, "f1_81_04_02_m2_f2j_u2_3_3_016": 4};
const __F1_NAMES={"f1_81_04_02_m2_f2a_u2_2_1_005": "추가 변형 f1_81_04_02_m2_f2a_u2_2_1_005", "f1_81_04_02_m2_f2a_u2_2_1_006": "추가 변형 f1_81_04_02_m2_f2a_u2_2_1_006", "f1_81_04_02_m2_f2a_u2_2_1_007": "추가 변형 f1_81_04_02_m2_f2a_u2_2_1_007", "f1_81_04_02_m2_f2a_u2_2_1_009": "추가 변형 f1_81_04_02_m2_f2a_u2_2_1_009", "f1_81_04_02_m2_f2a_u2_2_1_010": "추가 변형 f1_81_04_02_m2_f2a_u2_2_1_010", "f1_81_04_02_m2_f2a_u2_2_1_011": "추가 변형 f1_81_04_02_m2_f2a_u2_2_1_011", "f1_81_04_02_m2_f2a_u2_2_1_012": "추가 변형 f1_81_04_02_m2_f2a_u2_2_1_012", "f1_81_04_02_m2_f2a_u2_2_1_013": "추가 변형 f1_81_04_02_m2_f2a_u2_2_1_013", "f1_81_04_02_m2_f2a_u2_2_1_014": "추가 변형 f1_81_04_02_m2_f2a_u2_2_1_014", "f1_81_04_02_m2_f2a_u2_2_1_016": "추가 변형 f1_81_04_02_m2_f2a_u2_2_1_016", "f1_81_04_02_m2_f2a_u2_2_1_018": "추가 변형 f1_81_04_02_m2_f2a_u2_2_1_018", "f1_81_04_02_m2_f2a_u2_2_2_006": "추가 변형 f1_81_04_02_m2_f2a_u2_2_2_006", "f1_81_04_02_m2_f2a_u2_2_2_007": "추가 변형 f1_81_04_02_m2_f2a_u2_2_2_007", "f1_81_04_02_m2_f2a_u2_2_2_008": "추가 변형 f1_81_04_02_m2_f2a_u2_2_2_008", "f1_81_04_02_m2_f2a_u2_2_2_010": "추가 변형 f1_81_04_02_m2_f2a_u2_2_2_010", "f1_81_04_02_m2_f2a_u2_2_2_011": "추가 변형 f1_81_04_02_m2_f2a_u2_2_2_011", "f1_81_04_02_m2_f2a_u2_2_2_012": "추가 변형 f1_81_04_02_m2_f2a_u2_2_2_012", "f1_81_04_02_m2_f2a_u2_2_2_013": "추가 변형 f1_81_04_02_m2_f2a_u2_2_2_013", "f1_81_04_02_m2_f2a_u2_2_2_014": "추가 변형 f1_81_04_02_m2_f2a_u2_2_2_014", "f1_81_04_02_m2_f2a_u2_2_2_015": "추가 변형 f1_81_04_02_m2_f2a_u2_2_2_015", "f1_81_04_02_m2_f2a_u2_2_2_016": "추가 변형 f1_81_04_02_m2_f2a_u2_2_2_016", "f1_81_04_02_m2_f2a_u2_2_3_005": "추가 변형 f1_81_04_02_m2_f2a_u2_2_3_005", "f1_81_04_02_m2_f2a_u2_2_3_006": "추가 변형 f1_81_04_02_m2_f2a_u2_2_3_006", "f1_81_04_02_m2_f2a_u2_2_3_007": "추가 변형 f1_81_04_02_m2_f2a_u2_2_3_007", "f1_81_04_02_m2_f2a_u2_2_3_008": "추가 변형 f1_81_04_02_m2_f2a_u2_2_3_008", "f1_81_04_02_m2_f2a_u2_2_3_009": "추가 변형 f1_81_04_02_m2_f2a_u2_2_3_009", "f1_81_04_02_m2_f2a_u2_2_3_010": "추가 변형 f1_81_04_02_m2_f2a_u2_2_3_010", "f1_81_04_02_m2_f2a_u2_2_3_011": "추가 변형 f1_81_04_02_m2_f2a_u2_2_3_011", "f1_81_04_02_m2_f2a_u2_2_3_012": "추가 변형 f1_81_04_02_m2_f2a_u2_2_3_012", "f1_81_04_02_m2_f2a_u2_2_3_013": "추가 변형 f1_81_04_02_m2_f2a_u2_2_3_013", "f1_81_04_02_m2_f2a_u2_2_3_017": "추가 변형 f1_81_04_02_m2_f2a_u2_2_3_017", "f1_81_04_02_m2_f2b_u2_2_1_004": "추가 변형 f1_81_04_02_m2_f2b_u2_2_1_004", "f1_81_04_02_m2_f2b_u2_2_1_005": "추가 변형 f1_81_04_02_m2_f2b_u2_2_1_005", "f1_81_04_02_m2_f2b_u2_2_1_006": "추가 변형 f1_81_04_02_m2_f2b_u2_2_1_006", "f1_81_04_02_m2_f2b_u2_2_1_007": "추가 변형 f1_81_04_02_m2_f2b_u2_2_1_007", "f1_81_04_02_m2_f2b_u2_2_1_008": "추가 변형 f1_81_04_02_m2_f2b_u2_2_1_008", "f1_81_04_02_m2_f2b_u2_2_1_009": "추가 변형 f1_81_04_02_m2_f2b_u2_2_1_009", "f1_81_04_02_m2_f2b_u2_2_1_010": "추가 변형 f1_81_04_02_m2_f2b_u2_2_1_010", "f1_81_04_02_m2_f2b_u2_2_2_003": "추가 변형 f1_81_04_02_m2_f2b_u2_2_2_003", "f1_81_04_02_m2_f2b_u2_2_2_004": "추가 변형 f1_81_04_02_m2_f2b_u2_2_2_004", "f1_81_04_02_m2_f2b_u2_2_2_005": "추가 변형 f1_81_04_02_m2_f2b_u2_2_2_005", "f1_81_04_02_m2_f2b_u2_2_2_006": "추가 변형 f1_81_04_02_m2_f2b_u2_2_2_006", "f1_81_04_02_m2_f2b_u2_2_2_007": "추가 변형 f1_81_04_02_m2_f2b_u2_2_2_007", "f1_81_04_02_m2_f2b_u2_2_2_008": "추가 변형 f1_81_04_02_m2_f2b_u2_2_2_008", "f1_81_04_02_m2_f2b_u2_2_2_009": "추가 변형 f1_81_04_02_m2_f2b_u2_2_2_009", "f1_81_04_02_m2_f2b_u2_2_2_010": "추가 변형 f1_81_04_02_m2_f2b_u2_2_2_010", "f1_81_04_02_m2_f2b_u2_2_2_011": "추가 변형 f1_81_04_02_m2_f2b_u2_2_2_011", "f1_81_04_02_m2_f2b_u2_2_2_019": "추가 변형 f1_81_04_02_m2_f2b_u2_2_2_019", "f1_81_04_02_m2_f2b_u2_2_3_003": "추가 변형 f1_81_04_02_m2_f2b_u2_2_3_003", "f1_81_04_02_m2_f2b_u2_2_3_004": "추가 변형 f1_81_04_02_m2_f2b_u2_2_3_004", "f1_81_04_02_m2_f2b_u2_2_3_005": "추가 변형 f1_81_04_02_m2_f2b_u2_2_3_005", "f1_81_04_02_m2_f2b_u2_2_3_006": "추가 변형 f1_81_04_02_m2_f2b_u2_2_3_006", "f1_81_04_02_m2_f2b_u2_2_3_007": "추가 변형 f1_81_04_02_m2_f2b_u2_2_3_007", "f1_81_04_02_m2_f2b_u2_2_3_008": "추가 변형 f1_81_04_02_m2_f2b_u2_2_3_008", "f1_81_04_02_m2_f2b_u2_2_3_009": "추가 변형 f1_81_04_02_m2_f2b_u2_2_3_009", "f1_81_04_02_m2_f2b_u2_2_3_010": "추가 변형 f1_81_04_02_m2_f2b_u2_2_3_010", "f1_81_04_02_m2_f2b_u2_2_3_011": "추가 변형 f1_81_04_02_m2_f2b_u2_2_3_011", "f1_81_04_02_m2_f2b_u2_2_3_012": "추가 변형 f1_81_04_02_m2_f2b_u2_2_3_012", "f1_81_04_02_m2_f2b_u2_2_3_015": "추가 변형 f1_81_04_02_m2_f2b_u2_2_3_015", "f1_81_04_02_m2_f2b_u2_2_3_016": "추가 변형 f1_81_04_02_m2_f2b_u2_2_3_016", "f1_81_04_02_m2_f2b_u2_2_3_018": "추가 변형 f1_81_04_02_m2_f2b_u2_2_3_018", "f1_81_04_02_m2_f2c_u4_1_1_003": "추가 변형 f1_81_04_02_m2_f2c_u4_1_1_003", "f1_81_04_02_m2_f2c_u4_1_1_005": "추가 변형 f1_81_04_02_m2_f2c_u4_1_1_005", "f1_81_04_02_m2_f2c_u4_1_1_006": "추가 변형 f1_81_04_02_m2_f2c_u4_1_1_006", "f1_81_04_02_m2_f2c_u4_1_1_007": "추가 변형 f1_81_04_02_m2_f2c_u4_1_1_007", "f1_81_04_02_m2_f2c_u4_1_1_008": "추가 변형 f1_81_04_02_m2_f2c_u4_1_1_008", "f1_81_04_02_m2_f2c_u4_1_1_011": "추가 변형 f1_81_04_02_m2_f2c_u4_1_1_011", "f1_81_04_02_m2_f2c_u4_1_1_012": "추가 변형 f1_81_04_02_m2_f2c_u4_1_1_012", "f1_81_04_02_m2_f2c_u4_1_1_013": "추가 변형 f1_81_04_02_m2_f2c_u4_1_1_013", "f1_81_04_02_m2_f2c_u4_1_1_015": "추가 변형 f1_81_04_02_m2_f2c_u4_1_1_015", "f1_81_04_02_m2_f2c_u4_1_1_017": "추가 변형 f1_81_04_02_m2_f2c_u4_1_1_017", "f1_81_04_02_m2_f2c_u4_1_2_005": "추가 변형 f1_81_04_02_m2_f2c_u4_1_2_005", "f1_81_04_02_m2_f2c_u4_1_2_006": "추가 변형 f1_81_04_02_m2_f2c_u4_1_2_006", "f1_81_04_02_m2_f2c_u4_1_2_007": "추가 변형 f1_81_04_02_m2_f2c_u4_1_2_007", "f1_81_04_02_m2_f2c_u4_1_2_008": "추가 변형 f1_81_04_02_m2_f2c_u4_1_2_008", "f1_81_04_02_m2_f2c_u4_1_2_009": "추가 변형 f1_81_04_02_m2_f2c_u4_1_2_009", "f1_81_04_02_m2_f2c_u4_1_2_010": "추가 변형 f1_81_04_02_m2_f2c_u4_1_2_010", "f1_81_04_02_m2_f2c_u4_1_2_011": "추가 변형 f1_81_04_02_m2_f2c_u4_1_2_011", "f1_81_04_02_m2_f2c_u4_1_2_012": "추가 변형 f1_81_04_02_m2_f2c_u4_1_2_012", "f1_81_04_02_m2_f2c_u4_1_2_013": "추가 변형 f1_81_04_02_m2_f2c_u4_1_2_013", "f1_81_04_02_m2_f2c_u4_1_2_014": "추가 변형 f1_81_04_02_m2_f2c_u4_1_2_014", "f1_81_04_02_m2_f2c_u4_1_2_015": "추가 변형 f1_81_04_02_m2_f2c_u4_1_2_015", "f1_81_04_02_m2_f2c_u4_1_2_017": "추가 변형 f1_81_04_02_m2_f2c_u4_1_2_017", "f1_81_04_02_m2_f2c_u4_1_3_003": "추가 변형 f1_81_04_02_m2_f2c_u4_1_3_003", "f1_81_04_02_m2_f2c_u4_1_3_004": "추가 변형 f1_81_04_02_m2_f2c_u4_1_3_004", "f1_81_04_02_m2_f2c_u4_1_3_005": "추가 변형 f1_81_04_02_m2_f2c_u4_1_3_005", "f1_81_04_02_m2_f2c_u4_1_3_006": "추가 변형 f1_81_04_02_m2_f2c_u4_1_3_006", "f1_81_04_02_m2_f2c_u4_1_3_007": "추가 변형 f1_81_04_02_m2_f2c_u4_1_3_007", "f1_81_04_02_m2_f2c_u4_1_3_008": "추가 변형 f1_81_04_02_m2_f2c_u4_1_3_008", "f1_81_04_02_m2_f2c_u4_1_3_009": "추가 변형 f1_81_04_02_m2_f2c_u4_1_3_009", "f1_81_04_02_m2_f2c_u4_1_3_011": "추가 변형 f1_81_04_02_m2_f2c_u4_1_3_011", "f1_81_04_02_m2_f2c_u4_1_3_012": "추가 변형 f1_81_04_02_m2_f2c_u4_1_3_012", "f1_81_04_02_m2_f2c_u4_1_3_013": "추가 변형 f1_81_04_02_m2_f2c_u4_1_3_013", "f1_81_04_02_m2_f2c_u4_1_3_014": "추가 변형 f1_81_04_02_m2_f2c_u4_1_3_014", "f1_81_04_02_m2_f2c_u4_1_3_015": "추가 변형 f1_81_04_02_m2_f2c_u4_1_3_015", "f1_81_04_02_m2_f2c_u4_1_3_016": "추가 변형 f1_81_04_02_m2_f2c_u4_1_3_016", "f1_81_04_02_m2_f2c_u4_1_3_017": "추가 변형 f1_81_04_02_m2_f2c_u4_1_3_017", "f1_81_04_02_m2_f2d_u2_2_1_005": "추가 변형 f1_81_04_02_m2_f2d_u2_2_1_005", "f1_81_04_02_m2_f2d_u2_2_1_007": "추가 변형 f1_81_04_02_m2_f2d_u2_2_1_007", "f1_81_04_02_m2_f2d_u2_2_1_008": "추가 변형 f1_81_04_02_m2_f2d_u2_2_1_008", "f1_81_04_02_m2_f2d_u2_2_1_009": "추가 변형 f1_81_04_02_m2_f2d_u2_2_1_009", "f1_81_04_02_m2_f2d_u2_2_1_010": "추가 변형 f1_81_04_02_m2_f2d_u2_2_1_010", "f1_81_04_02_m2_f2d_u2_2_1_011": "추가 변형 f1_81_04_02_m2_f2d_u2_2_1_011", "f1_81_04_02_m2_f2d_u2_2_1_013": "추가 변형 f1_81_04_02_m2_f2d_u2_2_1_013", "f1_81_04_02_m2_f2d_u2_2_1_014": "추가 변형 f1_81_04_02_m2_f2d_u2_2_1_014", "f1_81_04_02_m2_f2d_u2_2_2_003": "추가 변형 f1_81_04_02_m2_f2d_u2_2_2_003", "f1_81_04_02_m2_f2d_u2_2_2_004": "추가 변형 f1_81_04_02_m2_f2d_u2_2_2_004", "f1_81_04_02_m2_f2d_u2_2_2_006": "추가 변형 f1_81_04_02_m2_f2d_u2_2_2_006", "f1_81_04_02_m2_f2d_u2_2_2_007": "추가 변형 f1_81_04_02_m2_f2d_u2_2_2_007", "f1_81_04_02_m2_f2d_u2_2_2_008": "추가 변형 f1_81_04_02_m2_f2d_u2_2_2_008", "f1_81_04_02_m2_f2d_u2_2_2_009": "추가 변형 f1_81_04_02_m2_f2d_u2_2_2_009", "f1_81_04_02_m2_f2d_u2_2_2_010": "추가 변형 f1_81_04_02_m2_f2d_u2_2_2_010", "f1_81_04_02_m2_f2d_u2_2_2_011": "추가 변형 f1_81_04_02_m2_f2d_u2_2_2_011", "f1_81_04_02_m2_f2d_u2_2_2_012": "추가 변형 f1_81_04_02_m2_f2d_u2_2_2_012", "f1_81_04_02_m2_f2d_u2_2_2_013": "추가 변형 f1_81_04_02_m2_f2d_u2_2_2_013", "f1_81_04_02_m2_f2d_u2_2_2_014": "추가 변형 f1_81_04_02_m2_f2d_u2_2_2_014", "f1_81_04_02_m2_f2d_u2_2_2_015": "추가 변형 f1_81_04_02_m2_f2d_u2_2_2_015", "f1_81_04_02_m2_f2d_u2_2_3_004": "추가 변형 f1_81_04_02_m2_f2d_u2_2_3_004", "f1_81_04_02_m2_f2d_u2_2_3_006": "추가 변형 f1_81_04_02_m2_f2d_u2_2_3_006", "f1_81_04_02_m2_f2d_u2_2_3_007": "추가 변형 f1_81_04_02_m2_f2d_u2_2_3_007", "f1_81_04_02_m2_f2d_u2_2_3_008": "추가 변형 f1_81_04_02_m2_f2d_u2_2_3_008", "f1_81_04_02_m2_f2d_u2_2_3_009": "추가 변형 f1_81_04_02_m2_f2d_u2_2_3_009", "f1_81_04_02_m2_f2d_u2_2_3_010": "추가 변형 f1_81_04_02_m2_f2d_u2_2_3_010", "f1_81_04_02_m2_f2d_u2_2_3_011": "추가 변형 f1_81_04_02_m2_f2d_u2_2_3_011", "f1_81_04_02_m2_f2d_u2_2_3_012": "추가 변형 f1_81_04_02_m2_f2d_u2_2_3_012", "f1_81_04_02_m2_f2d_u2_2_3_014": "추가 변형 f1_81_04_02_m2_f2d_u2_2_3_014", "f1_81_04_02_m2_f2e_u2_2_1_004": "추가 변형 f1_81_04_02_m2_f2e_u2_2_1_004", "f1_81_04_02_m2_f2e_u2_2_1_005": "추가 변형 f1_81_04_02_m2_f2e_u2_2_1_005", "f1_81_04_02_m2_f2e_u2_2_1_006": "추가 변형 f1_81_04_02_m2_f2e_u2_2_1_006", "f1_81_04_02_m2_f2e_u2_2_1_007": "추가 변형 f1_81_04_02_m2_f2e_u2_2_1_007", "f1_81_04_02_m2_f2e_u2_2_1_008": "추가 변형 f1_81_04_02_m2_f2e_u2_2_1_008", "f1_81_04_02_m2_f2e_u2_2_1_009": "추가 변형 f1_81_04_02_m2_f2e_u2_2_1_009", "f1_81_04_02_m2_f2e_u2_2_1_010": "추가 변형 f1_81_04_02_m2_f2e_u2_2_1_010", "f1_81_04_02_m2_f2e_u2_2_1_011": "추가 변형 f1_81_04_02_m2_f2e_u2_2_1_011", "f1_81_04_02_m2_f2e_u2_2_1_012": "추가 변형 f1_81_04_02_m2_f2e_u2_2_1_012", "f1_81_04_02_m2_f2e_u2_2_1_013": "추가 변형 f1_81_04_02_m2_f2e_u2_2_1_013", "f1_81_04_02_m2_f2e_u2_2_1_014": "추가 변형 f1_81_04_02_m2_f2e_u2_2_1_014", "f1_81_04_02_m2_f2e_u2_2_1_018": "추가 변형 f1_81_04_02_m2_f2e_u2_2_1_018", "f1_81_04_02_m2_f2e_u2_2_2_003": "추가 변형 f1_81_04_02_m2_f2e_u2_2_2_003", "f1_81_04_02_m2_f2e_u2_2_2_006": "추가 변형 f1_81_04_02_m2_f2e_u2_2_2_006", "f1_81_04_02_m2_f2e_u2_2_2_007": "추가 변형 f1_81_04_02_m2_f2e_u2_2_2_007", "f1_81_04_02_m2_f2e_u2_2_2_009": "추가 변형 f1_81_04_02_m2_f2e_u2_2_2_009", "f1_81_04_02_m2_f2e_u2_2_2_010": "추가 변형 f1_81_04_02_m2_f2e_u2_2_2_010", "f1_81_04_02_m2_f2e_u2_2_2_011": "추가 변형 f1_81_04_02_m2_f2e_u2_2_2_011", "f1_81_04_02_m2_f2e_u2_2_2_013": "추가 변형 f1_81_04_02_m2_f2e_u2_2_2_013", "f1_81_04_02_m2_f2e_u2_2_2_014": "추가 변형 f1_81_04_02_m2_f2e_u2_2_2_014", "f1_81_04_02_m2_f2e_u2_2_2_015": "추가 변형 f1_81_04_02_m2_f2e_u2_2_2_015", "f1_81_04_02_m2_f2e_u2_2_3_004": "추가 변형 f1_81_04_02_m2_f2e_u2_2_3_004", "f1_81_04_02_m2_f2e_u2_2_3_005": "추가 변형 f1_81_04_02_m2_f2e_u2_2_3_005", "f1_81_04_02_m2_f2e_u2_2_3_006": "추가 변형 f1_81_04_02_m2_f2e_u2_2_3_006", "f1_81_04_02_m2_f2e_u2_2_3_007": "추가 변형 f1_81_04_02_m2_f2e_u2_2_3_007", "f1_81_04_02_m2_f2e_u2_2_3_008": "추가 변형 f1_81_04_02_m2_f2e_u2_2_3_008", "f1_81_04_02_m2_f2e_u2_2_3_009": "추가 변형 f1_81_04_02_m2_f2e_u2_2_3_009", "f1_81_04_02_m2_f2e_u2_2_3_010": "추가 변형 f1_81_04_02_m2_f2e_u2_2_3_010", "f1_81_04_02_m2_f2e_u2_2_3_012": "추가 변형 f1_81_04_02_m2_f2e_u2_2_3_012", "f1_81_04_02_m2_f2e_u2_2_3_013": "추가 변형 f1_81_04_02_m2_f2e_u2_2_3_013", "f1_81_04_02_m2_f2e_u2_2_3_014": "추가 변형 f1_81_04_02_m2_f2e_u2_2_3_014", "f1_81_04_02_m2_f2e_u2_2_3_015": "추가 변형 f1_81_04_02_m2_f2e_u2_2_3_015", "f1_81_04_02_m2_f2e_u2_2_3_017": "추가 변형 f1_81_04_02_m2_f2e_u2_2_3_017", "f1_81_04_02_m2_f2f_u2_2_1_005": "추가 변형 f1_81_04_02_m2_f2f_u2_2_1_005", "f1_81_04_02_m2_f2f_u2_2_1_006": "추가 변형 f1_81_04_02_m2_f2f_u2_2_1_006", "f1_81_04_02_m2_f2f_u2_2_1_007": "추가 변형 f1_81_04_02_m2_f2f_u2_2_1_007", "f1_81_04_02_m2_f2f_u2_2_1_008": "추가 변형 f1_81_04_02_m2_f2f_u2_2_1_008", "f1_81_04_02_m2_f2f_u2_2_1_009": "추가 변형 f1_81_04_02_m2_f2f_u2_2_1_009", "f1_81_04_02_m2_f2f_u2_2_1_011": "추가 변형 f1_81_04_02_m2_f2f_u2_2_1_011", "f1_81_04_02_m2_f2f_u2_2_1_012": "추가 변형 f1_81_04_02_m2_f2f_u2_2_1_012", "f1_81_04_02_m2_f2f_u2_2_1_013": "추가 변형 f1_81_04_02_m2_f2f_u2_2_1_013", "f1_81_04_02_m2_f2f_u2_2_1_014": "추가 변형 f1_81_04_02_m2_f2f_u2_2_1_014", "f1_81_04_02_m2_f2f_u2_2_1_016": "추가 변형 f1_81_04_02_m2_f2f_u2_2_1_016", "f1_81_04_02_m2_f2f_u2_2_1_017": "추가 변형 f1_81_04_02_m2_f2f_u2_2_1_017", "f1_81_04_02_m2_f2f_u2_2_2_003": "추가 변형 f1_81_04_02_m2_f2f_u2_2_2_003", "f1_81_04_02_m2_f2f_u2_2_2_004": "추가 변형 f1_81_04_02_m2_f2f_u2_2_2_004", "f1_81_04_02_m2_f2f_u2_2_2_005": "추가 변형 f1_81_04_02_m2_f2f_u2_2_2_005", "f1_81_04_02_m2_f2f_u2_2_2_006": "추가 변형 f1_81_04_02_m2_f2f_u2_2_2_006", "f1_81_04_02_m2_f2f_u2_2_2_007": "추가 변형 f1_81_04_02_m2_f2f_u2_2_2_007", "f1_81_04_02_m2_f2f_u2_2_2_008": "추가 변형 f1_81_04_02_m2_f2f_u2_2_2_008", "f1_81_04_02_m2_f2f_u2_2_2_010": "추가 변형 f1_81_04_02_m2_f2f_u2_2_2_010", "f1_81_04_02_m2_f2f_u2_2_2_011": "추가 변형 f1_81_04_02_m2_f2f_u2_2_2_011", "f1_81_04_02_m2_f2f_u2_2_2_012": "추가 변형 f1_81_04_02_m2_f2f_u2_2_2_012", "f1_81_04_02_m2_f2f_u2_2_2_013": "추가 변형 f1_81_04_02_m2_f2f_u2_2_2_013", "f1_81_04_02_m2_f2f_u2_2_2_015": "추가 변형 f1_81_04_02_m2_f2f_u2_2_2_015", "f1_81_04_02_m2_f2f_u2_2_2_016": "추가 변형 f1_81_04_02_m2_f2f_u2_2_2_016", "f1_81_04_02_m2_f2f_u2_2_2_020": "추가 변형 f1_81_04_02_m2_f2f_u2_2_2_020", "f1_81_04_02_m2_f2f_u2_2_3_005": "추가 변형 f1_81_04_02_m2_f2f_u2_2_3_005", "f1_81_04_02_m2_f2f_u2_2_3_006": "추가 변형 f1_81_04_02_m2_f2f_u2_2_3_006", "f1_81_04_02_m2_f2f_u2_2_3_008": "추가 변형 f1_81_04_02_m2_f2f_u2_2_3_008", "f1_81_04_02_m2_f2f_u2_2_3_009": "추가 변형 f1_81_04_02_m2_f2f_u2_2_3_009", "f1_81_04_02_m2_f2f_u2_2_3_010": "추가 변형 f1_81_04_02_m2_f2f_u2_2_3_010", "f1_81_04_02_m2_f2f_u2_2_3_011": "추가 변형 f1_81_04_02_m2_f2f_u2_2_3_011", "f1_81_04_02_m2_f2f_u2_2_3_013": "추가 변형 f1_81_04_02_m2_f2f_u2_2_3_013", "f1_81_04_02_m2_f2f_u2_2_3_014": "추가 변형 f1_81_04_02_m2_f2f_u2_2_3_014", "f1_81_04_02_m2_f2f_u2_2_3_016": "추가 변형 f1_81_04_02_m2_f2f_u2_2_3_016", "f1_81_04_02_m2_f2f_u2_2_3_017": "추가 변형 f1_81_04_02_m2_f2f_u2_2_3_017", "f1_81_04_02_m2_f2f_u2_2_3_019": "추가 변형 f1_81_04_02_m2_f2f_u2_2_3_019", "f1_81_04_02_m2_f2g_u3_2_1_006": "추가 변형 f1_81_04_02_m2_f2g_u3_2_1_006", "f1_81_04_02_m2_f2g_u3_2_1_007": "추가 변형 f1_81_04_02_m2_f2g_u3_2_1_007", "f1_81_04_02_m2_f2g_u3_2_1_008": "추가 변형 f1_81_04_02_m2_f2g_u3_2_1_008", "f1_81_04_02_m2_f2g_u3_2_1_009": "추가 변형 f1_81_04_02_m2_f2g_u3_2_1_009", "f1_81_04_02_m2_f2g_u3_2_1_010": "추가 변형 f1_81_04_02_m2_f2g_u3_2_1_010", "f1_81_04_02_m2_f2g_u3_2_1_011": "추가 변형 f1_81_04_02_m2_f2g_u3_2_1_011", "f1_81_04_02_m2_f2g_u3_2_1_012": "추가 변형 f1_81_04_02_m2_f2g_u3_2_1_012", "f1_81_04_02_m2_f2g_u3_2_1_014": "추가 변형 f1_81_04_02_m2_f2g_u3_2_1_014", "f1_81_04_02_m2_f2g_u3_2_2_003": "추가 변형 f1_81_04_02_m2_f2g_u3_2_2_003", "f1_81_04_02_m2_f2g_u3_2_2_005": "추가 변형 f1_81_04_02_m2_f2g_u3_2_2_005", "f1_81_04_02_m2_f2g_u3_2_2_007": "추가 변형 f1_81_04_02_m2_f2g_u3_2_2_007", "f1_81_04_02_m2_f2g_u3_2_2_008": "추가 변형 f1_81_04_02_m2_f2g_u3_2_2_008", "f1_81_04_02_m2_f2g_u3_2_2_009": "추가 변형 f1_81_04_02_m2_f2g_u3_2_2_009", "f1_81_04_02_m2_f2g_u3_2_2_013": "추가 변형 f1_81_04_02_m2_f2g_u3_2_2_013", "f1_81_04_02_m2_f2g_u3_2_2_018": "추가 변형 f1_81_04_02_m2_f2g_u3_2_2_018", "f1_81_04_02_m2_f2g_u3_2_3_003": "추가 변형 f1_81_04_02_m2_f2g_u3_2_3_003", "f1_81_04_02_m2_f2g_u3_2_3_004": "추가 변형 f1_81_04_02_m2_f2g_u3_2_3_004", "f1_81_04_02_m2_f2g_u3_2_3_005": "추가 변형 f1_81_04_02_m2_f2g_u3_2_3_005", "f1_81_04_02_m2_f2g_u3_2_3_006": "추가 변형 f1_81_04_02_m2_f2g_u3_2_3_006", "f1_81_04_02_m2_f2g_u3_2_3_007": "추가 변형 f1_81_04_02_m2_f2g_u3_2_3_007", "f1_81_04_02_m2_f2g_u3_2_3_008": "추가 변형 f1_81_04_02_m2_f2g_u3_2_3_008", "f1_81_04_02_m2_f2g_u3_2_3_009": "추가 변형 f1_81_04_02_m2_f2g_u3_2_3_009", "f1_81_04_02_m2_f2g_u3_2_3_010": "추가 변형 f1_81_04_02_m2_f2g_u3_2_3_010", "f1_81_04_02_m2_f2g_u3_2_3_013": "추가 변형 f1_81_04_02_m2_f2g_u3_2_3_013", "f1_81_04_02_m2_f2h_u2_2_1_004": "추가 변형 f1_81_04_02_m2_f2h_u2_2_1_004", "f1_81_04_02_m2_f2h_u2_2_1_006": "추가 변형 f1_81_04_02_m2_f2h_u2_2_1_006", "f1_81_04_02_m2_f2h_u2_2_1_007": "추가 변형 f1_81_04_02_m2_f2h_u2_2_1_007", "f1_81_04_02_m2_f2h_u2_2_1_008": "추가 변형 f1_81_04_02_m2_f2h_u2_2_1_008", "f1_81_04_02_m2_f2h_u2_2_1_009": "추가 변형 f1_81_04_02_m2_f2h_u2_2_1_009", "f1_81_04_02_m2_f2h_u2_2_1_010": "추가 변형 f1_81_04_02_m2_f2h_u2_2_1_010", "f1_81_04_02_m2_f2h_u2_2_1_011": "추가 변형 f1_81_04_02_m2_f2h_u2_2_1_011", "f1_81_04_02_m2_f2h_u2_2_1_012": "추가 변형 f1_81_04_02_m2_f2h_u2_2_1_012", "f1_81_04_02_m2_f2h_u2_2_1_013": "추가 변형 f1_81_04_02_m2_f2h_u2_2_1_013", "f1_81_04_02_m2_f2h_u2_2_1_014": "추가 변형 f1_81_04_02_m2_f2h_u2_2_1_014", "f1_81_04_02_m2_f2h_u2_2_2_001": "추가 변형 f1_81_04_02_m2_f2h_u2_2_2_001", "f1_81_04_02_m2_f2h_u2_2_2_004": "추가 변형 f1_81_04_02_m2_f2h_u2_2_2_004", "f1_81_04_02_m2_f2h_u2_2_2_006": "추가 변형 f1_81_04_02_m2_f2h_u2_2_2_006", "f1_81_04_02_m2_f2h_u2_2_2_007": "추가 변형 f1_81_04_02_m2_f2h_u2_2_2_007", "f1_81_04_02_m2_f2h_u2_2_2_008": "추가 변형 f1_81_04_02_m2_f2h_u2_2_2_008", "f1_81_04_02_m2_f2h_u2_2_2_009": "추가 변형 f1_81_04_02_m2_f2h_u2_2_2_009", "f1_81_04_02_m2_f2h_u2_2_2_010": "추가 변형 f1_81_04_02_m2_f2h_u2_2_2_010", "f1_81_04_02_m2_f2h_u2_2_2_011": "추가 변형 f1_81_04_02_m2_f2h_u2_2_2_011", "f1_81_04_02_m2_f2h_u2_2_2_012": "추가 변형 f1_81_04_02_m2_f2h_u2_2_2_012", "f1_81_04_02_m2_f2h_u2_2_2_013": "추가 변형 f1_81_04_02_m2_f2h_u2_2_2_013", "f1_81_04_02_m2_f2h_u2_2_2_014": "추가 변형 f1_81_04_02_m2_f2h_u2_2_2_014", "f1_81_04_02_m2_f2h_u2_2_2_015": "추가 변형 f1_81_04_02_m2_f2h_u2_2_2_015", "f1_81_04_02_m2_f2h_u2_2_3_002": "추가 변형 f1_81_04_02_m2_f2h_u2_2_3_002", "f1_81_04_02_m2_f2h_u2_2_3_004": "추가 변형 f1_81_04_02_m2_f2h_u2_2_3_004", "f1_81_04_02_m2_f2h_u2_2_3_006": "추가 변형 f1_81_04_02_m2_f2h_u2_2_3_006", "f1_81_04_02_m2_f2h_u2_2_3_007": "추가 변형 f1_81_04_02_m2_f2h_u2_2_3_007", "f1_81_04_02_m2_f2h_u2_2_3_008": "추가 변형 f1_81_04_02_m2_f2h_u2_2_3_008", "f1_81_04_02_m2_f2h_u2_2_3_010": "추가 변형 f1_81_04_02_m2_f2h_u2_2_3_010", "f1_81_04_02_m2_f2h_u2_2_3_011": "추가 변형 f1_81_04_02_m2_f2h_u2_2_3_011", "f1_81_04_02_m2_f2h_u2_2_3_012": "추가 변형 f1_81_04_02_m2_f2h_u2_2_3_012", "f1_81_04_02_m2_f2h_u2_2_3_014": "추가 변형 f1_81_04_02_m2_f2h_u2_2_3_014", "f1_81_04_02_m2_f2i_u3_2_1_002": "추가 변형 f1_81_04_02_m2_f2i_u3_2_1_002", "f1_81_04_02_m2_f2i_u3_2_1_004": "추가 변형 f1_81_04_02_m2_f2i_u3_2_1_004", "f1_81_04_02_m2_f2i_u3_2_1_006": "추가 변형 f1_81_04_02_m2_f2i_u3_2_1_006", "f1_81_04_02_m2_f2i_u3_2_1_007": "추가 변형 f1_81_04_02_m2_f2i_u3_2_1_007", "f1_81_04_02_m2_f2i_u3_2_1_008": "추가 변형 f1_81_04_02_m2_f2i_u3_2_1_008", "f1_81_04_02_m2_f2i_u3_2_1_009": "추가 변형 f1_81_04_02_m2_f2i_u3_2_1_009", "f1_81_04_02_m2_f2i_u3_2_1_010": "추가 변형 f1_81_04_02_m2_f2i_u3_2_1_010", "f1_81_04_02_m2_f2i_u3_2_1_011": "추가 변형 f1_81_04_02_m2_f2i_u3_2_1_011", "f1_81_04_02_m2_f2i_u3_2_1_012": "추가 변형 f1_81_04_02_m2_f2i_u3_2_1_012", "f1_81_04_02_m2_f2i_u3_2_1_013": "추가 변형 f1_81_04_02_m2_f2i_u3_2_1_013", "f1_81_04_02_m2_f2i_u3_2_1_014": "추가 변형 f1_81_04_02_m2_f2i_u3_2_1_014", "f1_81_04_02_m2_f2i_u3_2_2_002": "추가 변형 f1_81_04_02_m2_f2i_u3_2_2_002", "f1_81_04_02_m2_f2i_u3_2_2_003": "추가 변형 f1_81_04_02_m2_f2i_u3_2_2_003", "f1_81_04_02_m2_f2i_u3_2_2_004": "추가 변형 f1_81_04_02_m2_f2i_u3_2_2_004", "f1_81_04_02_m2_f2i_u3_2_2_005": "추가 변형 f1_81_04_02_m2_f2i_u3_2_2_005", "f1_81_04_02_m2_f2i_u3_2_2_006": "추가 변형 f1_81_04_02_m2_f2i_u3_2_2_006", "f1_81_04_02_m2_f2i_u3_2_2_007": "추가 변형 f1_81_04_02_m2_f2i_u3_2_2_007", "f1_81_04_02_m2_f2i_u3_2_2_008": "추가 변형 f1_81_04_02_m2_f2i_u3_2_2_008", "f1_81_04_02_m2_f2i_u3_2_2_009": "추가 변형 f1_81_04_02_m2_f2i_u3_2_2_009", "f1_81_04_02_m2_f2i_u3_2_2_010": "추가 변형 f1_81_04_02_m2_f2i_u3_2_2_010", "f1_81_04_02_m2_f2i_u3_2_2_011": "추가 변형 f1_81_04_02_m2_f2i_u3_2_2_011", "f1_81_04_02_m2_f2i_u3_2_2_012": "추가 변형 f1_81_04_02_m2_f2i_u3_2_2_012", "f1_81_04_02_m2_f2i_u3_2_2_013": "추가 변형 f1_81_04_02_m2_f2i_u3_2_2_013", "f1_81_04_02_m2_f2i_u3_2_2_015": "추가 변형 f1_81_04_02_m2_f2i_u3_2_2_015", "f1_81_04_02_m2_f2i_u3_2_2_016": "추가 변형 f1_81_04_02_m2_f2i_u3_2_2_016", "f1_81_04_02_m2_f2i_u3_2_2_018": "추가 변형 f1_81_04_02_m2_f2i_u3_2_2_018", "f1_81_04_02_m2_f2i_u3_2_3_002": "추가 변형 f1_81_04_02_m2_f2i_u3_2_3_002", "f1_81_04_02_m2_f2i_u3_2_3_004": "추가 변형 f1_81_04_02_m2_f2i_u3_2_3_004", "f1_81_04_02_m2_f2i_u3_2_3_005": "추가 변형 f1_81_04_02_m2_f2i_u3_2_3_005", "f1_81_04_02_m2_f2i_u3_2_3_006": "추가 변형 f1_81_04_02_m2_f2i_u3_2_3_006", "f1_81_04_02_m2_f2i_u3_2_3_007": "추가 변형 f1_81_04_02_m2_f2i_u3_2_3_007", "f1_81_04_02_m2_f2i_u3_2_3_008": "추가 변형 f1_81_04_02_m2_f2i_u3_2_3_008", "f1_81_04_02_m2_f2i_u3_2_3_009": "추가 변형 f1_81_04_02_m2_f2i_u3_2_3_009", "f1_81_04_02_m2_f2i_u3_2_3_010": "추가 변형 f1_81_04_02_m2_f2i_u3_2_3_010", "f1_81_04_02_m2_f2i_u3_2_3_011": "추가 변형 f1_81_04_02_m2_f2i_u3_2_3_011", "f1_81_04_02_m2_f2i_u3_2_3_012": "추가 변형 f1_81_04_02_m2_f2i_u3_2_3_012", "f1_81_04_02_m2_f2i_u3_2_3_013": "추가 변형 f1_81_04_02_m2_f2i_u3_2_3_013", "f1_81_04_02_m2_f2i_u3_2_3_014": "추가 변형 f1_81_04_02_m2_f2i_u3_2_3_014", "f1_81_04_02_m2_f2i_u3_2_3_016": "추가 변형 f1_81_04_02_m2_f2i_u3_2_3_016", "f1_81_04_02_m2_f2j_u2_3_1_006": "추가 변형 f1_81_04_02_m2_f2j_u2_3_1_006", "f1_81_04_02_m2_f2j_u2_3_1_007": "추가 변형 f1_81_04_02_m2_f2j_u2_3_1_007", "f1_81_04_02_m2_f2j_u2_3_1_008": "추가 변형 f1_81_04_02_m2_f2j_u2_3_1_008", "f1_81_04_02_m2_f2j_u2_3_1_009": "추가 변형 f1_81_04_02_m2_f2j_u2_3_1_009", "f1_81_04_02_m2_f2j_u2_3_1_010": "추가 변형 f1_81_04_02_m2_f2j_u2_3_1_010", "f1_81_04_02_m2_f2j_u2_3_1_011": "추가 변형 f1_81_04_02_m2_f2j_u2_3_1_011", "f1_81_04_02_m2_f2j_u2_3_1_012": "추가 변형 f1_81_04_02_m2_f2j_u2_3_1_012", "f1_81_04_02_m2_f2j_u2_3_1_013": "추가 변형 f1_81_04_02_m2_f2j_u2_3_1_013", "f1_81_04_02_m2_f2j_u2_3_1_014": "추가 변형 f1_81_04_02_m2_f2j_u2_3_1_014", "f1_81_04_02_m2_f2j_u2_3_1_016": "추가 변형 f1_81_04_02_m2_f2j_u2_3_1_016", "f1_81_04_02_m2_f2j_u2_3_1_017": "추가 변형 f1_81_04_02_m2_f2j_u2_3_1_017", "f1_81_04_02_m2_f2j_u2_3_1_020": "추가 변형 f1_81_04_02_m2_f2j_u2_3_1_020", "f1_81_04_02_m2_f2j_u2_3_2_004": "추가 변형 f1_81_04_02_m2_f2j_u2_3_2_004", "f1_81_04_02_m2_f2j_u2_3_2_006": "추가 변형 f1_81_04_02_m2_f2j_u2_3_2_006", "f1_81_04_02_m2_f2j_u2_3_2_007": "추가 변형 f1_81_04_02_m2_f2j_u2_3_2_007", "f1_81_04_02_m2_f2j_u2_3_2_008": "추가 변형 f1_81_04_02_m2_f2j_u2_3_2_008", "f1_81_04_02_m2_f2j_u2_3_2_009": "추가 변형 f1_81_04_02_m2_f2j_u2_3_2_009", "f1_81_04_02_m2_f2j_u2_3_2_010": "추가 변형 f1_81_04_02_m2_f2j_u2_3_2_010", "f1_81_04_02_m2_f2j_u2_3_2_011": "추가 변형 f1_81_04_02_m2_f2j_u2_3_2_011", "f1_81_04_02_m2_f2j_u2_3_2_012": "추가 변형 f1_81_04_02_m2_f2j_u2_3_2_012", "f1_81_04_02_m2_f2j_u2_3_2_013": "추가 변형 f1_81_04_02_m2_f2j_u2_3_2_013", "f1_81_04_02_m2_f2j_u2_3_2_014": "추가 변형 f1_81_04_02_m2_f2j_u2_3_2_014", "f1_81_04_02_m2_f2j_u2_3_2_015": "추가 변형 f1_81_04_02_m2_f2j_u2_3_2_015", "f1_81_04_02_m2_f2j_u2_3_2_016": "추가 변형 f1_81_04_02_m2_f2j_u2_3_2_016", "f1_81_04_02_m2_f2j_u2_3_2_018": "추가 변형 f1_81_04_02_m2_f2j_u2_3_2_018", "f1_81_04_02_m2_f2j_u2_3_3_004": "추가 변형 f1_81_04_02_m2_f2j_u2_3_3_004", "f1_81_04_02_m2_f2j_u2_3_3_006": "추가 변형 f1_81_04_02_m2_f2j_u2_3_3_006", "f1_81_04_02_m2_f2j_u2_3_3_007": "추가 변형 f1_81_04_02_m2_f2j_u2_3_3_007", "f1_81_04_02_m2_f2j_u2_3_3_008": "추가 변형 f1_81_04_02_m2_f2j_u2_3_3_008", "f1_81_04_02_m2_f2j_u2_3_3_009": "추가 변형 f1_81_04_02_m2_f2j_u2_3_3_009", "f1_81_04_02_m2_f2j_u2_3_3_010": "추가 변형 f1_81_04_02_m2_f2j_u2_3_3_010", "f1_81_04_02_m2_f2j_u2_3_3_011": "추가 변형 f1_81_04_02_m2_f2j_u2_3_3_011", "f1_81_04_02_m2_f2j_u2_3_3_012": "추가 변형 f1_81_04_02_m2_f2j_u2_3_3_012", "f1_81_04_02_m2_f2j_u2_3_3_013": "추가 변형 f1_81_04_02_m2_f2j_u2_3_3_013", "f1_81_04_02_m2_f2j_u2_3_3_014": "추가 변형 f1_81_04_02_m2_f2j_u2_3_3_014", "f1_81_04_02_m2_f2j_u2_3_3_016": "추가 변형 f1_81_04_02_m2_f2j_u2_3_3_016"};
const __F1_IDS=["f1_81_04_02_m2_f2a_u2_2_1_005", "f1_81_04_02_m2_f2a_u2_2_1_006", "f1_81_04_02_m2_f2a_u2_2_1_007", "f1_81_04_02_m2_f2a_u2_2_1_009", "f1_81_04_02_m2_f2a_u2_2_1_010", "f1_81_04_02_m2_f2a_u2_2_1_011", "f1_81_04_02_m2_f2a_u2_2_1_012", "f1_81_04_02_m2_f2a_u2_2_1_013", "f1_81_04_02_m2_f2a_u2_2_1_014", "f1_81_04_02_m2_f2a_u2_2_1_016", "f1_81_04_02_m2_f2a_u2_2_1_018", "f1_81_04_02_m2_f2a_u2_2_2_006", "f1_81_04_02_m2_f2a_u2_2_2_007", "f1_81_04_02_m2_f2a_u2_2_2_008", "f1_81_04_02_m2_f2a_u2_2_2_010", "f1_81_04_02_m2_f2a_u2_2_2_011", "f1_81_04_02_m2_f2a_u2_2_2_012", "f1_81_04_02_m2_f2a_u2_2_2_013", "f1_81_04_02_m2_f2a_u2_2_2_014", "f1_81_04_02_m2_f2a_u2_2_2_015", "f1_81_04_02_m2_f2a_u2_2_2_016", "f1_81_04_02_m2_f2a_u2_2_3_005", "f1_81_04_02_m2_f2a_u2_2_3_006", "f1_81_04_02_m2_f2a_u2_2_3_007", "f1_81_04_02_m2_f2a_u2_2_3_008", "f1_81_04_02_m2_f2a_u2_2_3_009", "f1_81_04_02_m2_f2a_u2_2_3_010", "f1_81_04_02_m2_f2a_u2_2_3_011", "f1_81_04_02_m2_f2a_u2_2_3_012", "f1_81_04_02_m2_f2a_u2_2_3_013", "f1_81_04_02_m2_f2a_u2_2_3_017", "f1_81_04_02_m2_f2b_u2_2_1_004", "f1_81_04_02_m2_f2b_u2_2_1_005", "f1_81_04_02_m2_f2b_u2_2_1_006", "f1_81_04_02_m2_f2b_u2_2_1_007", "f1_81_04_02_m2_f2b_u2_2_1_008", "f1_81_04_02_m2_f2b_u2_2_1_009", "f1_81_04_02_m2_f2b_u2_2_1_010", "f1_81_04_02_m2_f2b_u2_2_2_003", "f1_81_04_02_m2_f2b_u2_2_2_004", "f1_81_04_02_m2_f2b_u2_2_2_005", "f1_81_04_02_m2_f2b_u2_2_2_006", "f1_81_04_02_m2_f2b_u2_2_2_007", "f1_81_04_02_m2_f2b_u2_2_2_008", "f1_81_04_02_m2_f2b_u2_2_2_009", "f1_81_04_02_m2_f2b_u2_2_2_010", "f1_81_04_02_m2_f2b_u2_2_2_011", "f1_81_04_02_m2_f2b_u2_2_2_019", "f1_81_04_02_m2_f2b_u2_2_3_003", "f1_81_04_02_m2_f2b_u2_2_3_004", "f1_81_04_02_m2_f2b_u2_2_3_005", "f1_81_04_02_m2_f2b_u2_2_3_006", "f1_81_04_02_m2_f2b_u2_2_3_007", "f1_81_04_02_m2_f2b_u2_2_3_008", "f1_81_04_02_m2_f2b_u2_2_3_009", "f1_81_04_02_m2_f2b_u2_2_3_010", "f1_81_04_02_m2_f2b_u2_2_3_011", "f1_81_04_02_m2_f2b_u2_2_3_012", "f1_81_04_02_m2_f2b_u2_2_3_015", "f1_81_04_02_m2_f2b_u2_2_3_016", "f1_81_04_02_m2_f2b_u2_2_3_018", "f1_81_04_02_m2_f2c_u4_1_1_003", "f1_81_04_02_m2_f2c_u4_1_1_005", "f1_81_04_02_m2_f2c_u4_1_1_006", "f1_81_04_02_m2_f2c_u4_1_1_007", "f1_81_04_02_m2_f2c_u4_1_1_008", "f1_81_04_02_m2_f2c_u4_1_1_011", "f1_81_04_02_m2_f2c_u4_1_1_012", "f1_81_04_02_m2_f2c_u4_1_1_013", "f1_81_04_02_m2_f2c_u4_1_1_015", "f1_81_04_02_m2_f2c_u4_1_1_017", "f1_81_04_02_m2_f2c_u4_1_2_005", "f1_81_04_02_m2_f2c_u4_1_2_006", "f1_81_04_02_m2_f2c_u4_1_2_007", "f1_81_04_02_m2_f2c_u4_1_2_008", "f1_81_04_02_m2_f2c_u4_1_2_009", "f1_81_04_02_m2_f2c_u4_1_2_010", "f1_81_04_02_m2_f2c_u4_1_2_011", "f1_81_04_02_m2_f2c_u4_1_2_012", "f1_81_04_02_m2_f2c_u4_1_2_013", "f1_81_04_02_m2_f2c_u4_1_2_014", "f1_81_04_02_m2_f2c_u4_1_2_015", "f1_81_04_02_m2_f2c_u4_1_2_017", "f1_81_04_02_m2_f2c_u4_1_3_003", "f1_81_04_02_m2_f2c_u4_1_3_004", "f1_81_04_02_m2_f2c_u4_1_3_005", "f1_81_04_02_m2_f2c_u4_1_3_006", "f1_81_04_02_m2_f2c_u4_1_3_007", "f1_81_04_02_m2_f2c_u4_1_3_008", "f1_81_04_02_m2_f2c_u4_1_3_009", "f1_81_04_02_m2_f2c_u4_1_3_011", "f1_81_04_02_m2_f2c_u4_1_3_012", "f1_81_04_02_m2_f2c_u4_1_3_013", "f1_81_04_02_m2_f2c_u4_1_3_014", "f1_81_04_02_m2_f2c_u4_1_3_015", "f1_81_04_02_m2_f2c_u4_1_3_016", "f1_81_04_02_m2_f2c_u4_1_3_017", "f1_81_04_02_m2_f2d_u2_2_1_005", "f1_81_04_02_m2_f2d_u2_2_1_007", "f1_81_04_02_m2_f2d_u2_2_1_008", "f1_81_04_02_m2_f2d_u2_2_1_009", "f1_81_04_02_m2_f2d_u2_2_1_010", "f1_81_04_02_m2_f2d_u2_2_1_011", "f1_81_04_02_m2_f2d_u2_2_1_013", "f1_81_04_02_m2_f2d_u2_2_1_014", "f1_81_04_02_m2_f2d_u2_2_2_003", "f1_81_04_02_m2_f2d_u2_2_2_004", "f1_81_04_02_m2_f2d_u2_2_2_006", "f1_81_04_02_m2_f2d_u2_2_2_007", "f1_81_04_02_m2_f2d_u2_2_2_008", "f1_81_04_02_m2_f2d_u2_2_2_009", "f1_81_04_02_m2_f2d_u2_2_2_010", "f1_81_04_02_m2_f2d_u2_2_2_011", "f1_81_04_02_m2_f2d_u2_2_2_012", "f1_81_04_02_m2_f2d_u2_2_2_013", "f1_81_04_02_m2_f2d_u2_2_2_014", "f1_81_04_02_m2_f2d_u2_2_2_015", "f1_81_04_02_m2_f2d_u2_2_3_004", "f1_81_04_02_m2_f2d_u2_2_3_006", "f1_81_04_02_m2_f2d_u2_2_3_007", "f1_81_04_02_m2_f2d_u2_2_3_008", "f1_81_04_02_m2_f2d_u2_2_3_009", "f1_81_04_02_m2_f2d_u2_2_3_010", "f1_81_04_02_m2_f2d_u2_2_3_011", "f1_81_04_02_m2_f2d_u2_2_3_012", "f1_81_04_02_m2_f2d_u2_2_3_014", "f1_81_04_02_m2_f2e_u2_2_1_004", "f1_81_04_02_m2_f2e_u2_2_1_005", "f1_81_04_02_m2_f2e_u2_2_1_006", "f1_81_04_02_m2_f2e_u2_2_1_007", "f1_81_04_02_m2_f2e_u2_2_1_008", "f1_81_04_02_m2_f2e_u2_2_1_009", "f1_81_04_02_m2_f2e_u2_2_1_010", "f1_81_04_02_m2_f2e_u2_2_1_011", "f1_81_04_02_m2_f2e_u2_2_1_012", "f1_81_04_02_m2_f2e_u2_2_1_013", "f1_81_04_02_m2_f2e_u2_2_1_014", "f1_81_04_02_m2_f2e_u2_2_1_018", "f1_81_04_02_m2_f2e_u2_2_2_003", "f1_81_04_02_m2_f2e_u2_2_2_006", "f1_81_04_02_m2_f2e_u2_2_2_007", "f1_81_04_02_m2_f2e_u2_2_2_009", "f1_81_04_02_m2_f2e_u2_2_2_010", "f1_81_04_02_m2_f2e_u2_2_2_011", "f1_81_04_02_m2_f2e_u2_2_2_013", "f1_81_04_02_m2_f2e_u2_2_2_014", "f1_81_04_02_m2_f2e_u2_2_2_015", "f1_81_04_02_m2_f2e_u2_2_3_004", "f1_81_04_02_m2_f2e_u2_2_3_005", "f1_81_04_02_m2_f2e_u2_2_3_006", "f1_81_04_02_m2_f2e_u2_2_3_007", "f1_81_04_02_m2_f2e_u2_2_3_008", "f1_81_04_02_m2_f2e_u2_2_3_009", "f1_81_04_02_m2_f2e_u2_2_3_010", "f1_81_04_02_m2_f2e_u2_2_3_012", "f1_81_04_02_m2_f2e_u2_2_3_013", "f1_81_04_02_m2_f2e_u2_2_3_014", "f1_81_04_02_m2_f2e_u2_2_3_015", "f1_81_04_02_m2_f2e_u2_2_3_017", "f1_81_04_02_m2_f2f_u2_2_1_005", "f1_81_04_02_m2_f2f_u2_2_1_006", "f1_81_04_02_m2_f2f_u2_2_1_007", "f1_81_04_02_m2_f2f_u2_2_1_008", "f1_81_04_02_m2_f2f_u2_2_1_009", "f1_81_04_02_m2_f2f_u2_2_1_011", "f1_81_04_02_m2_f2f_u2_2_1_012", "f1_81_04_02_m2_f2f_u2_2_1_013", "f1_81_04_02_m2_f2f_u2_2_1_014", "f1_81_04_02_m2_f2f_u2_2_1_016", "f1_81_04_02_m2_f2f_u2_2_1_017", "f1_81_04_02_m2_f2f_u2_2_2_003", "f1_81_04_02_m2_f2f_u2_2_2_004", "f1_81_04_02_m2_f2f_u2_2_2_005", "f1_81_04_02_m2_f2f_u2_2_2_006", "f1_81_04_02_m2_f2f_u2_2_2_007", "f1_81_04_02_m2_f2f_u2_2_2_008", "f1_81_04_02_m2_f2f_u2_2_2_010", "f1_81_04_02_m2_f2f_u2_2_2_011", "f1_81_04_02_m2_f2f_u2_2_2_012", "f1_81_04_02_m2_f2f_u2_2_2_013", "f1_81_04_02_m2_f2f_u2_2_2_015", "f1_81_04_02_m2_f2f_u2_2_2_016", "f1_81_04_02_m2_f2f_u2_2_2_020", "f1_81_04_02_m2_f2f_u2_2_3_005", "f1_81_04_02_m2_f2f_u2_2_3_006", "f1_81_04_02_m2_f2f_u2_2_3_008", "f1_81_04_02_m2_f2f_u2_2_3_009", "f1_81_04_02_m2_f2f_u2_2_3_010", "f1_81_04_02_m2_f2f_u2_2_3_011", "f1_81_04_02_m2_f2f_u2_2_3_013", "f1_81_04_02_m2_f2f_u2_2_3_014", "f1_81_04_02_m2_f2f_u2_2_3_016", "f1_81_04_02_m2_f2f_u2_2_3_017", "f1_81_04_02_m2_f2f_u2_2_3_019", "f1_81_04_02_m2_f2g_u3_2_1_006", "f1_81_04_02_m2_f2g_u3_2_1_007", "f1_81_04_02_m2_f2g_u3_2_1_008", "f1_81_04_02_m2_f2g_u3_2_1_009", "f1_81_04_02_m2_f2g_u3_2_1_010", "f1_81_04_02_m2_f2g_u3_2_1_011", "f1_81_04_02_m2_f2g_u3_2_1_012", "f1_81_04_02_m2_f2g_u3_2_1_014", "f1_81_04_02_m2_f2g_u3_2_2_003", "f1_81_04_02_m2_f2g_u3_2_2_005", "f1_81_04_02_m2_f2g_u3_2_2_007", "f1_81_04_02_m2_f2g_u3_2_2_008", "f1_81_04_02_m2_f2g_u3_2_2_009", "f1_81_04_02_m2_f2g_u3_2_2_013", "f1_81_04_02_m2_f2g_u3_2_2_018", "f1_81_04_02_m2_f2g_u3_2_3_003", "f1_81_04_02_m2_f2g_u3_2_3_004", "f1_81_04_02_m2_f2g_u3_2_3_005", "f1_81_04_02_m2_f2g_u3_2_3_006", "f1_81_04_02_m2_f2g_u3_2_3_007", "f1_81_04_02_m2_f2g_u3_2_3_008", "f1_81_04_02_m2_f2g_u3_2_3_009", "f1_81_04_02_m2_f2g_u3_2_3_010", "f1_81_04_02_m2_f2g_u3_2_3_013", "f1_81_04_02_m2_f2h_u2_2_1_004", "f1_81_04_02_m2_f2h_u2_2_1_006", "f1_81_04_02_m2_f2h_u2_2_1_007", "f1_81_04_02_m2_f2h_u2_2_1_008", "f1_81_04_02_m2_f2h_u2_2_1_009", "f1_81_04_02_m2_f2h_u2_2_1_010", "f1_81_04_02_m2_f2h_u2_2_1_011", "f1_81_04_02_m2_f2h_u2_2_1_012", "f1_81_04_02_m2_f2h_u2_2_1_013", "f1_81_04_02_m2_f2h_u2_2_1_014", "f1_81_04_02_m2_f2h_u2_2_2_001", "f1_81_04_02_m2_f2h_u2_2_2_004", "f1_81_04_02_m2_f2h_u2_2_2_006", "f1_81_04_02_m2_f2h_u2_2_2_007", "f1_81_04_02_m2_f2h_u2_2_2_008", "f1_81_04_02_m2_f2h_u2_2_2_009", "f1_81_04_02_m2_f2h_u2_2_2_010", "f1_81_04_02_m2_f2h_u2_2_2_011", "f1_81_04_02_m2_f2h_u2_2_2_012", "f1_81_04_02_m2_f2h_u2_2_2_013", "f1_81_04_02_m2_f2h_u2_2_2_014", "f1_81_04_02_m2_f2h_u2_2_2_015", "f1_81_04_02_m2_f2h_u2_2_3_002", "f1_81_04_02_m2_f2h_u2_2_3_004", "f1_81_04_02_m2_f2h_u2_2_3_006", "f1_81_04_02_m2_f2h_u2_2_3_007", "f1_81_04_02_m2_f2h_u2_2_3_008", "f1_81_04_02_m2_f2h_u2_2_3_010", "f1_81_04_02_m2_f2h_u2_2_3_011", "f1_81_04_02_m2_f2h_u2_2_3_012", "f1_81_04_02_m2_f2h_u2_2_3_014", "f1_81_04_02_m2_f2i_u3_2_1_002", "f1_81_04_02_m2_f2i_u3_2_1_004", "f1_81_04_02_m2_f2i_u3_2_1_006", "f1_81_04_02_m2_f2i_u3_2_1_007", "f1_81_04_02_m2_f2i_u3_2_1_008", "f1_81_04_02_m2_f2i_u3_2_1_009", "f1_81_04_02_m2_f2i_u3_2_1_010", "f1_81_04_02_m2_f2i_u3_2_1_011", "f1_81_04_02_m2_f2i_u3_2_1_012", "f1_81_04_02_m2_f2i_u3_2_1_013", "f1_81_04_02_m2_f2i_u3_2_1_014", "f1_81_04_02_m2_f2i_u3_2_2_002", "f1_81_04_02_m2_f2i_u3_2_2_003", "f1_81_04_02_m2_f2i_u3_2_2_004", "f1_81_04_02_m2_f2i_u3_2_2_005", "f1_81_04_02_m2_f2i_u3_2_2_006", "f1_81_04_02_m2_f2i_u3_2_2_007", "f1_81_04_02_m2_f2i_u3_2_2_008", "f1_81_04_02_m2_f2i_u3_2_2_009", "f1_81_04_02_m2_f2i_u3_2_2_010", "f1_81_04_02_m2_f2i_u3_2_2_011", "f1_81_04_02_m2_f2i_u3_2_2_012", "f1_81_04_02_m2_f2i_u3_2_2_013", "f1_81_04_02_m2_f2i_u3_2_2_015", "f1_81_04_02_m2_f2i_u3_2_2_016", "f1_81_04_02_m2_f2i_u3_2_2_018", "f1_81_04_02_m2_f2i_u3_2_3_002", "f1_81_04_02_m2_f2i_u3_2_3_004", "f1_81_04_02_m2_f2i_u3_2_3_005", "f1_81_04_02_m2_f2i_u3_2_3_006", "f1_81_04_02_m2_f2i_u3_2_3_007", "f1_81_04_02_m2_f2i_u3_2_3_008", "f1_81_04_02_m2_f2i_u3_2_3_009", "f1_81_04_02_m2_f2i_u3_2_3_010", "f1_81_04_02_m2_f2i_u3_2_3_011", "f1_81_04_02_m2_f2i_u3_2_3_012", "f1_81_04_02_m2_f2i_u3_2_3_013", "f1_81_04_02_m2_f2i_u3_2_3_014", "f1_81_04_02_m2_f2i_u3_2_3_016", "f1_81_04_02_m2_f2j_u2_3_1_006", "f1_81_04_02_m2_f2j_u2_3_1_007", "f1_81_04_02_m2_f2j_u2_3_1_008", "f1_81_04_02_m2_f2j_u2_3_1_009", "f1_81_04_02_m2_f2j_u2_3_1_010", "f1_81_04_02_m2_f2j_u2_3_1_011", "f1_81_04_02_m2_f2j_u2_3_1_012", "f1_81_04_02_m2_f2j_u2_3_1_013", "f1_81_04_02_m2_f2j_u2_3_1_014", "f1_81_04_02_m2_f2j_u2_3_1_016", "f1_81_04_02_m2_f2j_u2_3_1_017", "f1_81_04_02_m2_f2j_u2_3_1_020", "f1_81_04_02_m2_f2j_u2_3_2_004", "f1_81_04_02_m2_f2j_u2_3_2_006", "f1_81_04_02_m2_f2j_u2_3_2_007", "f1_81_04_02_m2_f2j_u2_3_2_008", "f1_81_04_02_m2_f2j_u2_3_2_009", "f1_81_04_02_m2_f2j_u2_3_2_010", "f1_81_04_02_m2_f2j_u2_3_2_011", "f1_81_04_02_m2_f2j_u2_3_2_012", "f1_81_04_02_m2_f2j_u2_3_2_013", "f1_81_04_02_m2_f2j_u2_3_2_014", "f1_81_04_02_m2_f2j_u2_3_2_015", "f1_81_04_02_m2_f2j_u2_3_2_016", "f1_81_04_02_m2_f2j_u2_3_2_018", "f1_81_04_02_m2_f2j_u2_3_3_004", "f1_81_04_02_m2_f2j_u2_3_3_006", "f1_81_04_02_m2_f2j_u2_3_3_007", "f1_81_04_02_m2_f2j_u2_3_3_008", "f1_81_04_02_m2_f2j_u2_3_3_009", "f1_81_04_02_m2_f2j_u2_3_3_010", "f1_81_04_02_m2_f2j_u2_3_3_011", "f1_81_04_02_m2_f2j_u2_3_3_012", "f1_81_04_02_m2_f2j_u2_3_3_013", "f1_81_04_02_m2_f2j_u2_3_3_014", "f1_81_04_02_m2_f2j_u2_3_3_016"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m2_syseq",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();

})(R,H);
})(REGISTER,H);

/* TASK_F9_ATTACH_BEGIN */
(()=>{const P="middle_code_9b19758b981ab43361b2",A=window.TASK_CODE_PARTS&&window.TASK_CODE_PARTS[P];if(!A)throw Error('middle shared code not loaded: '+P);try{new Function('REGISTER',A.join(''))(REGISTER);}finally{delete window.TASK_CODE_PARTS[P];}})();
/* TASK_F9_ATTACH_END */
