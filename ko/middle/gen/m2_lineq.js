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
    id: 'm2lineqa01',
    gen(R) {
      const mode = R.int(0, 2);
      let eqTex, mNum, mDen, bNum, bDen, solBy;
      if (mode === 0) {

        const A = R.nz(-6, 6);
        const B = R.nz(-7, 7);
        const C = R.nz(-15, 15);
        const rhsForm = R.int(0, 1) === 1;
        if (rhsForm) {
          eqTex = `${H.poly([[A, 'x'], [B, 'y']])}=${C}`;
          mNum = -A; mDen = B; bNum = C; bDen = B;
          solBy = `${H.poly([[B, 'y']])}=${H.poly([[-A, 'x'], [C, '']])}`;
        } else {
          eqTex = `${H.poly([[A, 'x'], [B, 'y'], [C, '']])}=0`;
          mNum = -A; mDen = B; bNum = -C; bDen = B;
          solBy = `${H.poly([[B, 'y']])}=${H.poly([[-A, 'x'], [-C, '']])}`;
        }
      } else if (mode === 1) {

        const a = R.pick([-3, -2, -1, 1, 2, 3]);
        const k = R.pick([2, 3, 4, 5, 6, 7, 8, 9, 11]);
        const s = R.pick([-1, 1]);
        const c = R.nz(-6, 6);
        eqTex = `${H.poly([[a, 'x'], [[s, k], 'y']])}=${c}`;
        mNum = -a * k * s; mDen = 1; bNum = c * k * s; bDen = 1;
        solBy = `${H.poly([[[s, k], 'y']])}=${H.poly([[-a, 'x'], [c, '']])}`;
      } else {

        const p = R.pick([2, 3, 4, 5, 6]);
        let q = R.pick([2, 3, 4, 5, 6, 7]);
        if (p === q) q = (q % 6) + 2;
        const s = R.pick([-1, 1]);
        const c = R.pick([-2, -1, 1, 2]);
        const zeroRhs = R.int(0, 1) === 1;
        const xPart = `\\frac{x}{${p}}`;
        const yPart = `${s > 0 ? '+' : '-'}\\frac{y}{${q}}`;
        if (zeroRhs) {
          eqTex = `${xPart}${yPart}${H.sign(-c)}=0`;
        } else {
          eqTex = `${xPart}${yPart}=${c}`;
        }
        mNum = -s * q; mDen = p; bNum = s * c * q; bDen = 1;
        solBy = `${s < 0 ? '-' : ''}\\frac{y}{${q}}=${H.poly([[[-1, p], 'x'], [c, '']])}`;
      }

      const fn = (mn, md, bn, bd) => `y=${H.poly([[[mn, md], 'x'], [[bn, bd], '']])}`;
      const correct = `$${fn(mNum, mDen, bNum, bDen)}$`;
      const wrongs = [
        `$${fn(-mNum, mDen, bNum, bDen)}$`,
        `$${fn(mNum, mDen, -bNum, bDen)}$`,
        `$${fn(-mNum, mDen, -bNum, bDen)}$`,
        `$${fn(mNum, mDen, bNum * (mDen > 1 ? mDen : 2), 1)}$`,
        `$${fn(bNum, bDen, mNum, mDen)}$`,
        `$${fn(-bNum, bDen, -mNum, mDen)}$`,
        `$${fn(mNum + mDen, mDen, bNum, bDen)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      const question = `일차방정식 ${H.m(eqTex, '을를')} $y=ax+b$의 꼴로 바르게 나타낸 것을 고르세요. (단, $a$, $b$는 상수)`;
      const solution = `$${eqTex}$에서 $${solBy}$이므로 양변을 정리하면 ${correct}이다.`;
      return { question, choices: ch.choices, answer: ch.answer, solution };
    }
  });


  T.push({
    id: 'm2lineqa02',
    gen(R) {
      const A = R.pick([2, 3, 4, 5]);
      const B = R.pick([-3, -2, -1, 1, 2, 3]);
      const C = R.nz(-6, 6) * Math.abs(B);
      const eq = `${H.poly([[A, 'x'], [B, 'y'], [C, '']])}=0`;
      const xs = [-2, -1, 0, 1, 2];
      const idxA = R.int(0, 1);
      const idxB = R.int(3, 4);
      const yVal = (x) => (-A * x - C) / B;
      const yCells = xs.map((x, i) => {
        if (i === idxA) return 'a';
        if (i === idxB) return 'b';
        return String(yVal(x));
      });
      const aVal = yVal(xs[idxA]);
      const bVal = yVal(xs[idxB]);
      const askSum = R.int(0, 1) === 1;
      const ans = askSum ? aVal + bVal : bVal - aVal;
      const expr = askSum ? 'a+b' : 'b-a';
      const figure = {
        tool: 'drawTableH1',
        input: {
          headers: ['x', ...xs.map(String)],
          rows: [['y', ...yCells]]
        }
      };
      const question = `일차방정식 ${H.m(eq, '을를')} 만족시키는 $x$, $y$의 값을 나타낸 다음 표에서 ${H.m(expr, '의')} 값을 구하세요.`;
      const solution = `$${eq}$을 $y$에 대하여 풀면 $y=${H.poly([[[-A, B], 'x'], [[-C, B], '']])}$이다. $x=${xs[idxA]}$일 때 $a=${aVal}$, $x=${xs[idxB]}$일 때 $b=${bVal}$이므로 $${expr}=${ans}$이다.`;
      return { question, figure, answer: ans, solution };
    }
  });


  ;


  T.push({
    id: 'm2lineqa04',
    gen(R) {
      const isFracForm = R.int(0, 3) === 0;
      let eqTex, mN, mD, xN, xD, yN, yD, funcTex;
      if (!isFracForm) {
        const A = R.nz(-6, 6);
        const B = R.nz(-7, 7);
        const C = R.nz(-16, 16);
        eqTex = `${H.poly([[A, 'x'], [B, 'y'], [C, '']])}=0`;
        mN = -A; mD = B;
        xN = -C; xD = A;
        yN = -C; yD = B;
        funcTex = `y=${H.poly([[[mN, mD], 'x'], [[yN, yD], '']])}`;
      } else {
        const p = R.pick([2, 3, 4, 5, 6]);
        let q = R.pick([2, 3, 4, 5, 6]);
        if (p === q) q = (q % 5) + 2;
        const s = R.pick([-1, 1]);
        eqTex = `\\frac{x}{${p}}${s > 0 ? '+' : '-'}\\frac{y}{${q}}=1`;
        mN = -s * q; mD = p;
        xN = p; xD = 1;
        yN = s * q; yD = 1;
        funcTex = `y=${H.poly([[[mN, mD], 'x'], [[yN, yD], '']])}`;
      }
      const fmt = (mn, md, xn, xd, yn, yd) => `기울기: $${H.frac(mn, md)}$, $x$절편: $${H.frac(xn, xd)}$, $y$절편: $${H.frac(yn, yd)}$`;
      const correct = fmt(mN, mD, xN, xD, yN, yD);
      const wrongs = [
        fmt(-mN, mD, xN, xD, yN, yD),
        fmt(mN, mD, -xN, xD, -yN, yD),
        fmt(-mN, mD, -xN, xD, -yN, yD),
        fmt(mN, mD, yN, yD, xN, xD),
        fmt(-mN, mD, yN, yD, xN, xD),
        fmt(mN, mD, -xN, xD, yN, yD)
      ];
      const ch = H.choices(R, correct, wrongs);
      const question = `일차방정식 ${H.m(eqTex, '의')} 그래프의 기울기, $x$절편, $y$절편을 차례대로 바르게 구한 것을 고르세요.`;
      const solution = `$${eqTex}$을 변형하면 $${funcTex}$이므로 기울기는 $${H.frac(mN, mD)}$, $x$절편은 $${H.frac(xN, xD)}$, $y$절편은 $${H.frac(yN, yD)}$이다.`;
      return { question, choices: ch.choices, answer: ch.answer, solution };
    }
  });


  T.push({
    id: 'm2lineqa05',
    gen(R) {
      const A = R.nz(-5, 5);
      const B = R.nz(-5, 5);
      const x0 = R.int(-4, 4);
      const y0 = R.int(-4, 4);
      const K = A * x0 + B * y0;
      const zeroForm = R.int(0, 1) === 1;
      const eqTex = zeroForm
        ? `${H.poly([[A, 'x'], [B, 'y'], [-K, '']])}=0`
        : `${H.poly([[A, 'x'], [B, 'y']])}=${K}`;

      const askNotOn = R.int(0, 1) === 1;
      const ptTex = (x, y) => `$\\left(${x}, ${y}\\right)$`;

      if (!askNotOn) {
        const correct = ptTex(x0, y0);
        const cand = [
          [x0 + 1, y0],
          [x0, y0 - 1],
          [-x0, -y0],
          [x0 - 1, y0 + 1],
          [y0, x0],
          [x0 + 2, y0 - 1],
          [x0 - 2, y0]
        ];
        const wrongs = [];
        for (const [px, py] of cand) {
          if (A * px + B * py !== K) wrongs.push(ptTex(px, py));
        }
        const ch = H.choices(R, correct, wrongs);
        const question = `다음 중 일차방정식 ${H.m(eqTex, '의')} 그래프 위의 점인 것을 고르세요.`;
        const lhsVal = `${A}\\times${H.par(x0)}${B > 0 ? '+' : '-'}${Math.abs(B)}\\times${H.par(y0)}=${K}`;
        const solution = `점 ${correct}을 $${eqTex}$에 대입하면 $${lhsVal}$이므로 등식이 성립한다. 따라서 그래프 위의 점은 ${correct}이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution };
      } else {

        const g = H.gcd(A, B);
        const dx = B / g;
        const dy = -A / g;
        const onPts = [
          [x0, y0],
          [x0 + dx, y0 + dy],
          [x0 - dx, y0 - dy],
          [x0 + 2 * dx, y0 + 2 * dy],
          [x0 - 2 * dx, y0 - 2 * dy]
        ];
        const offPt = [x0 + 1, y0 + (B === -A ? 2 : 1)];
        const correct = ptTex(offPt[0], offPt[1]);
        const wrongs = onPts.map(([px, py]) => ptTex(px, py));
        const ch = H.choices(R, correct, wrongs);
        const question = `다음 중 일차방정식 ${H.m(eqTex, '의')} 그래프 위의 점이 아닌 것을 고르세요.`;
        const offVal = A * offPt[0] + B * offPt[1];
        const solution = `점 ${correct}을 대입하면 $${A}\\times${H.par(offPt[0])}${B > 0 ? '+' : '-'}${Math.abs(B)}\\times${H.par(offPt[1])}=${offVal}\\ne${K}$이므로 그래프 위의 점이 아니다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution };
      }
    }
  });


  T.push({
    id: 'm2lineqa06',
    gen(R) {
      const A = R.nz(-5, 5);
      const B = R.nz(-6, 6);
      const x0 = R.int(-6, 8);
      const y0 = R.int(-6, 8);
      const K = A * x0 + B * y0;
      const zeroForm = R.int(0, 1) === 1;
      const eqTex = zeroForm
        ? `${H.poly([[A, 'x'], [B, 'y'], [-K, '']])}=0`
        : `${H.poly([[A, 'x'], [B, 'y']])}=${K}`;
      const style = R.int(0, 2);
      const findY = R.int(0, 1) === 1;
      const ans = findY ? y0 : x0;

      let question, solution;
      if (style === 0) {
        const pt = findY ? `\\left(${x0}, a\\right)` : `\\left(a, ${y0}\\right)`;
        question = `점 ${H.m(pt, '이가')} 일차방정식 ${H.m(eqTex, '의')} 그래프 위의 점일 때, 상수 $a$의 값을 구하세요.`;
        solution = `$${eqTex}$에 $x=${findY ? x0 : 'a'}$, $y=${findY ? 'a' : y0}$을 대입하여 풀면 $a=${ans}$이다.`;
      } else if (style === 1) {
        const pt = findY ? `\\mathrm{A}\\left(${x0}, a\\right)` : `\\mathrm{A}\\left(a, ${y0}\\right)`;
        question = `점 ${H.m(pt, '이가')} 일차방정식 ${H.m(eqTex, '의')} 그래프 위에 있을 때, $a$의 값을 구하세요.`;
        solution = `점 $${pt}$의 좌표를 $${eqTex}$에 대입하면 $a=${ans}$이다.`;
      } else {
        if (findY) {
          question = `$x$, $y$에 대한 일차방정식 ${H.m(eqTex, '의')} 그래프 위의 한 점의 $x$좌표가 ${H.m(x0, '일')} 때, 이 점의 $y$좌표를 구하세요.`;
          solution = `$${eqTex}$에 $x=${x0}$을 대입하면 $${A * x0}${H.sign(B)}y${zeroForm ? H.sign(-K) + '=0' : '=' + K}$이므로 $y=${y0}$이다.`;
        } else {
          question = `$x$, $y$에 대한 일차방정식 ${H.m(eqTex, '의')} 그래프 위의 한 점의 $y$좌표가 ${H.m(y0, '일')} 때, 이 점의 $x$좌표를 구하세요.`;
          solution = `$${eqTex}$에 $y=${y0}$을 대입하면 $${H.poly([[A, 'x']])}${H.sign(B * y0)}${zeroForm ? H.sign(-K) + '=0' : '=' + K}$이므로 $x=${x0}$이다.`;
        }
      }
      return { question, answer: ans, solution };
    }
  });


  T.push({
    id: 'm2lineqa07',
    gen(R) {
      const role = R.int(0, 2);
      const aVal = R.nz(-6, 6);
      let x0 = R.nz(-5, 6);
      let y0 = R.nz(-6, 6);
      let eqTex, subTex;

      if (role === 0) {
        const B = R.nz(-6, 6);
        const K = aVal * x0 + B * y0;
        const zeroForm = R.int(0, 1) === 1 && K !== 0;
        if (zeroForm) {
          eqTex = `ax${H.poly([[B, 'y'], [-K, '']]) && (B > 0 ? '+' : '') + H.poly([[B, 'y'], [-K, '']])}=0`;
          subTex = `${x0}a${H.sign(B * y0 - K)}=0`;
        } else {
          eqTex = `ax${B > 0 ? '+' : ''}${H.poly([[B, 'y']])}=${K}`;
          subTex = `${x0}a${H.sign(B * y0)}=${K}`;
        }
      } else if (role === 1) {
        const A = R.nz(-6, 6);
        const s = R.pick([-1, 1]);
        const K = A * x0 + s * aVal * y0;
        const zeroForm = R.int(0, 1) === 1 && K !== 0;
        const ayStr = s > 0 ? '+ay' : '-ay';
        if (zeroForm) {
          eqTex = `${H.poly([[A, 'x']])}${ayStr}${H.sign(-K)}=0`;
          subTex = `${A * x0}${H.sign(s * y0)}a${H.sign(-K)}=0`;
        } else {
          eqTex = `${H.poly([[A, 'x']])}${ayStr}=${K}`;
          subTex = `${A * x0}${H.sign(s * y0)}a=${K}`;
        }
      } else {
        const A = R.nz(-8, 8);
        const B = R.nz(-8, 8);
        const ans = A * x0 + B * y0;
        eqTex = `${H.poly([[A, 'x'], [B, 'y']])}=a`;
        const pt = `\\left(${x0}, ${y0}\\right)`;
        const question = `점 ${H.m(pt, '이가')} 일차방정식 ${H.m(eqTex, '의')} 그래프 위의 점일 때, 상수 $a$의 값을 구하세요.`;
        const solution = `$${eqTex}$에 $x=${x0}$, $y=${y0}$을 대입하면 $a=${A}\\times${H.par(x0)}${B > 0 ? '+' : '-'}${Math.abs(B)}\\times${H.par(y0)}=${ans}$이다.`;
        return { question, answer: ans, solution };
      }

      const pt = `\\left(${x0}, ${y0}\\right)`;
      const wording = R.int(0, 1);
      const question = wording === 0
        ? `점 ${H.m(pt, '이가')} 일차방정식 ${H.m(eqTex, '의')} 그래프 위의 점일 때, 상수 $a$의 값을 구하세요.`
        : `일차방정식 ${H.m(eqTex, '의')} 그래프가 점 ${H.m(pt, '을를')} 지날 때, 상수 $a$의 값을 구하세요.`;
      const solution = `$${eqTex}$에 $x=${x0}$, $y=${y0}$을 대입하면 $${subTex}$이므로 $a=${aVal}$이다.`;
      return { question, answer: aVal, solution };
    }
  });


  T.push({
    id: 'm2lineqa08',
    gen(R) {
      const mode = R.int(0, 2);
      let isVert, pN, pD, qVal, question, solution;

      if (mode === 0) {
        isVert = R.int(0, 1) === 1;
        pN = R.nz(-8, 8); pD = 1;
        qVal = R.nz(-8, 8);
        if (qVal === pN) qVal = -pN;
        if (isVert) {
          const y1 = R.int(-7, 2), y2 = R.int(3, 8);
          const pt1 = `\\left(${pN}, ${y1}\\right)`, pt2 = `\\left(${pN}, ${y2}\\right)`;
          question = `두 점 $${pt1}$, ${H.m(pt2, '을를')} 지나는 직선의 방정식을 고르세요.`;
          solution = `두 점의 $x$좌표가 모두 $${pN}$으로 같으므로 구하는 직선의 방정식은 $x=${pN}$이다.`;
        } else {
          const x1 = R.int(-7, 1), x2 = R.int(2, 9);
          const pt1 = `\\left(${x1}, ${pN}\\right)`, pt2 = `\\left(${x2}, ${pN}\\right)`;
          question = `두 점 $${pt1}$, ${H.m(pt2, '을를')} 지나는 직선의 방정식을 고르세요.`;
          solution = `두 점의 $y$좌표가 모두 $${pN}$으로 같으므로 구하는 직선의 방정식은 $y=${pN}$이다.`;
        }
      } else if (mode === 1) {
        isVert = R.int(0, 1) === 1;
        pD = R.pick([2, 3, 4, 5]);
        pN = R.pick([-7, -5, -3, -1, 1, 3, 5, 7]);
        if (H.gcd(pN, pD) !== 1) pN = 1;
        const c = R.int(2, 7);
        qVal = c;
        const fTex = H.frac(pN, pD);
        if (isVert) {
          const pt1 = `\\left(${fTex}, -${c}\\right)`, pt2 = `\\left(${fTex}, ${c}\\right)`;
          question = `두 점 $${pt1}$, ${H.m(pt2, '을를')} 지나는 직선의 방정식을 고르세요.`;
          solution = `두 점의 $x$좌표가 모두 $${fTex}$로 같으므로 구하는 직선의 방정식은 $x=${fTex}$이다.`;
        } else {
          const pt1 = `\\left(-${c}, ${fTex}\\right)`, pt2 = `\\left(${c}, ${fTex}\\right)`;
          question = `두 점 $${pt1}$, ${H.m(pt2, '을를')} 지나는 직선의 방정식을 고르세요.`;
          solution = `두 점의 $y$좌표가 모두 $${fTex}$로 같으므로 구하는 직선의 방정식은 $y=${fTex}$이다.`;
        }
      } else {
        const x0 = R.nz(-8, 8);
        let y0 = R.nz(-8, 8);
        if (x0 === y0) y0 = -x0;
        const condType = R.int(0, 3);

        isVert = condType >= 2;
        pN = isVert ? x0 : y0; pD = 1;
        qVal = isVert ? y0 : x0;
        const condStr = ['y축에 수직인', 'x축에 평행한', 'x축에 수직인', 'y축에 평행한'][condType];
        const pt = `\\left(${x0}, ${y0}\\right)`;
        question = `점 ${H.m(pt, '을를')} 지나고 $${condStr.slice(0, 1)}$${condStr.slice(1)} 직선의 방정식을 고르세요.`;
        solution = `$${condStr.slice(0, 1)}$${condStr.slice(1)} 직선은 ${isVert ? `$x=p$` : `$y=q$`}의 꼴이고 점 $${pt}$을 지나므로 직선의 방정식은 $${isVert ? 'x' : 'y'}=${pN}$이다.`;
      }

      const vTex = H.frac(pN, pD);
      const negTex = H.frac(-pN, pD);
      const correct = `$${isVert ? 'x' : 'y'}=${vTex}$`;
      const wrongs = [
        `$${isVert ? 'y' : 'x'}=${vTex}$`,
        `$${isVert ? 'x' : 'y'}=${negTex}$`,
        `$${isVert ? 'y' : 'x'}=${negTex}$`,
        `$x=${qVal}$`,
        `$y=${qVal}$`,
        `$x=${-qVal}$`,
        `$y=${-qVal}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return { question, choices: ch.choices, answer: ch.answer, solution };
    }
  });


  ;


  T.push({
    id: 'm2lineqa10',
    gen(R) {
      const targetAxis = R.pick(['x', 'y']);
      const isVert = targetAxis === 'y';

      const makeXEq = (idx) => {
        const a = R.pick([1, 2, 3, 4, 5, 7, 9]);
        const c = R.nz(-15, 15);
        return idx === 0 && a === 1 ? `x=${-c}` : `${H.poly([[a, 'x'], [c, '']])}=0`;
      };
      const makeYEq = (idx) => {
        const b = R.pick([1, 2, 3, 5, 6, 8]);
        const c = R.nz(-15, 15);
        return idx === 0 && b === 1 ? `y=\\frac{1}{2}` : `${H.poly([[b, 'y'], [c, '']])}=0`;
      };


      const patterns = [
        [true, true, false, false],
        [true, false, true, false],
        [true, false, false, true],
        [false, true, true, false],
        [false, true, false, true],
        [false, false, true, true]
      ];
      const pat = R.pick(patterns);
      const kor = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
      const seen = new Set();
      const items = pat.map((isTarget, i) => {
        const useX = isVert ? isTarget : !isTarget;
        let eq;
        do eq = useX ? makeXEq(i) : makeYEq(i); while (seen.has(eq));
        seen.add(eq);
        return `${kor[i]}. $${eq}$`;
      });

      const correctLabels = kor.filter((_, i) => pat[i]).join(', ');
      const allCombos = ['ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄱ, ㄹ', 'ㄴ, ㄷ', 'ㄴ, ㄹ', 'ㄷ, ㄹ', 'ㄱ, ㄴ, ㄷ'];
      const wrongs = allCombos.filter((c) => c !== correctLabels);
      const ch = H.choices(R, correctLabels, wrongs);

      const question = `다음 보기 중 $${targetAxis}$축에 평행한 직선의 방정식을 모두 고른 것을 고르세요.\n${items.join('\n')}`;
      const formDesc = isVert ? '$x=p$ ($p$는 상수)' : '$y=q$ ($q$는 상수)';
      const solution = `$${targetAxis}$축에 평행한 직선의 방정식은 ${formDesc}의 꼴이므로 해당되는 것은 ${correctLabels}이다.`;
      return { question, choices: ch.choices, answer: ch.answer, solution };
    }
  });


  ;

  return {
    unit: 'm2_lineq',
    types: T,
    make(typeId, seed) {
      const t = T.find((x) => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2lineqa01","m2lineqa04","m2lineqa05","m2lineqa06","m2lineqa07","m2lineqa08","m2lineqa10"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  function figPlain(c, v) {
    if (c === 0) return '';
    if (!v) return String(c);
    if (c === 1) return v;
    if (c === -1) return '-' + v;
    return c + v;
  }
  function figPoly(terms) {
    let out = '';
    for (const [c, v] of terms) {
      if (c === 0) continue;
      const s = figPlain(c, v);
      out += out && !s.startsWith('-') ? '+' + s : s;
    }
    return out || '0';
  }
  function texEq(a, b, c, rhs = false) {
    if (rhs) return H.poly([[a, 'x'], [b, 'y']]) + '=' + (-c);
    return H.poly([[a, 'x'], [b, 'y'], [c, '']]) + '=0';
  }
  function figEq(a, b, c, rhs = false) {
    if (rhs) return figPoly([[a, 'x'], [b, 'y']]) + '=' + (-c);
    return figPoly([[a, 'x'], [b, 'y'], [c, '']]) + '=0';
  }


  ;


  ;


  T.push({
    id: 'm2lineqb03',
    gen(R) {
      const x0 = R.nz(-4, 4);
      const y0 = R.nz(-4, 4);
      const slopes = [-3, -2, -1, 1, 2, 3];
      const m1 = R.pick(slopes);
      let m2 = R.pick(slopes);
      while (m2 === m1) m2 = R.pick(slopes);
      const b1 = y0 - m1 * x0;
      const b2 = y0 - m2 * x0;


      const form = R.int(0, 2);
      let eq1Tex, eq2Tex, lbl1, lbl2;
      if (form === 0) {
        eq1Tex = H.poly([[-m1, 'x'], [1, 'y']]) + '=' + b1;
        eq2Tex = H.poly([[1, 'x'], [m2 > 0 ? -1 : 1, 'y']]) + '=' + (x0 + (m2 > 0 ? -1 : 1) * y0);

      }
      const a1 = m1 > 0 ? m1 : -m1;
      const b1c = m1 > 0 ? -1 : 1;
      const c1 = -(a1 * x0 + b1c * y0);
      const a2 = m2 > 0 ? m2 : -m2;
      const b2c = m2 > 0 ? -1 : 1;
      const c2 = -(a2 * x0 + b2c * y0);

      const useRhs = R.int(0, 1) === 0;
      eq1Tex = texEq(a1, b1c, c1, useRhs);
      eq2Tex = texEq(a2, b2c, c2, useRhs);
      lbl1 = figEq(a1, b1c, c1, useRhs);
      lbl2 = figEq(a2, b2c, c2, useRhs);

      const xMin = Math.min(-5, x0 - 3), xMax = Math.max(5, x0 + 3);
      const yMin = Math.min(-5, y0 - 3), yMax = Math.max(5, y0 + 3);
      const figInput = {
        xRange: [xMin, xMax],
        yRange: [yMin, yMax],
        grid: { xStep: 1, yStep: 1 },
        axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
        ticks: { x: [x0], y: [y0] },
        dropLines: [{ x: x0, y: y0, toX: true, toY: true }],
        lines: [
          { m: m1, b: b1, label: lbl1, strokeWidth: 1.8 },
          { m: m2, b: b2, label: lbl2, strokeWidth: 1.8 }
        ],
        points: [{ x: x0, y: y0, r: 2.5 }]
      };

      const askType = R.int(0, 2);
      if (askType === 0) {
        const correct = '$x=' + x0 + '$, $y=' + y0 + '$';
        const wrongs = [
          '$x=' + y0 + '$, $y=' + x0 + '$',
          '$x=' + (-x0) + '$, $y=' + y0 + '$',
          '$x=' + x0 + '$, $y=' + (-y0) + '$',
          '$x=' + (-x0) + '$, $y=' + (-y0) + '$',
          '$x=' + (x0 + 1) + '$, $y=' + (y0 - 1) + '$',
          '$x=' + (x0 - 1) + '$, $y=' + (y0 + 1) + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '다음 그래프를 이용하여 연립방정식의 해를 고르세요.\n$' + eq1Tex + '$\n$' + eq2Tex + '$',
          figure: { tool: 'drawCoordPlaneK20A', input: figInput },
          choices: ch.choices,
          answer: ch.answer,
          solution: '두 일차방정식의 그래프의 교점의 좌표가 $(' + x0 + ', ' + y0 + ')$이므로 주어진 연립방정식의 해는 $x=' + x0 + '$, $y=' + y0 + '$이다.'
        };
      } else if (askType === 1) {
        const k1 = R.pick([1, 2]);
        const k2 = R.pick([-2, -1, 1, 2]);
        const expTex = H.poly([[k1, 'a'], [k2, 'b']]);
        const ans = k1 * x0 + k2 * y0;
        return {
          question: '다음은 연립방정식의 해를 구하기 위하여 두 일차방정식의 그래프를 그린 것입니다. 연립방정식의 해가 $x=a$, $y=b$일 때, $' + expTex + '$의 값을 구하세요.\n$' + eq1Tex + '$\n$' + eq2Tex + '$',
          figure: { tool: 'drawCoordPlaneK20A', input: figInput },
          answer: ans,
          solution: '두 그래프의 교점의 좌표가 $(' + x0 + ', ' + y0 + ')$이므로 $a=' + x0 + '$, $b=' + y0 + '$이다. 따라서 $' + expTex + '=' + ans + '$이다.'
        };
      } else {
        const ans = x0 + y0;
        return {
          question: '다음 그래프를 보고 연립방정식의 해 $x=p$, $y=q$에 대하여 $p+q$의 값을 구하세요.\n$' + eq1Tex + '$\n$' + eq2Tex + '$',
          figure: { tool: 'drawCoordPlaneK20A', input: figInput },
          answer: ans,
          solution: '두 직선의 교점의 좌표가 $(' + x0 + ', ' + y0 + ')$이므로 연립방정식의 해는 $x=' + x0 + '$, $y=' + y0 + '$이다. 따라서 $p+q=' + H.par(x0) + '+' + H.par(y0) + '=' + ans + '$이다.'
        };
      }
    }
  });


  T.push({
    id: 'm2lineqb04',
    gen(R) {
      const x0 = R.int(-6, 6);
      const y0 = R.int(-6, 6);
      let a1 = R.nz(-5, 5), b1 = R.nz(-5, 5);
      let a2 = R.nz(-5, 5), b2 = R.nz(-5, 5);
      while (a1 * b2 === a2 * b1) {
        a2 = R.nz(-5, 5);
        b2 = R.nz(-5, 5);
      }
      const c1 = -(a1 * x0 + b1 * y0);
      const c2 = -(a2 * x0 + b2 * y0);
      const useRhs = R.int(0, 1) === 0;
      const eq1 = texEq(a1, b1, c1, useRhs);
      const eq2 = texEq(a2, b2, c2, useRhs);

      const mode = R.int(0, 2);
      if (mode === 0) {
        const correct = '$(' + x0 + ', ' + y0 + ')$';
        const wrongs = [
          '$(' + y0 + ', ' + x0 + ')$',
          '$(' + (-x0) + ', ' + y0 + ')$',
          '$(' + x0 + ', ' + (-y0) + ')$',
          '$(' + (-x0) + ', ' + (-y0) + ')$',
          '$(' + (x0 + 1) + ', ' + (y0 - 1) + ')$',
          '$(' + (x0 - 2) + ', ' + (y0 + 1) + ')$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '두 일차방정식 $' + eq1 + '$, $' + eq2 + '$의 그래프의 교점의 좌표를 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '두 그래프의 교점의 좌표는 연립방정식의 해와 같다. 두 식을 연립하여 풀면 $x=' + x0 + '$, $y=' + y0 + '$이므로 교점의 좌표는 $(' + x0 + ', ' + y0 + ')$이다.'
        };
      } else if (mode === 1) {
        const p = R.pick([1, 2, 3]);
        const q = R.pick([-3, -2, -1, 1, 2, 3]);
        const expTex = H.poly([[p, 'a'], [q, 'b']]);
        const ans = p * x0 + q * y0;
        return {
          question: '두 일차방정식 $' + eq1 + '$, $' + eq2 + '$의 그래프의 교점의 좌표가 $(a, b)$일 때, $' + expTex + '$의 값을 구하세요.',
          answer: ans,
          solution: '두 일차방정식을 연립하여 풀면 $x=' + x0 + '$, $y=' + y0 + '$이므로 교점의 좌표는 $(' + x0 + ', ' + y0 + ')$이다. 따라서 $a=' + x0 + '$, $b=' + y0 + '$이므로 $' + expTex + '=' + ans + '$이다.'
        };
      } else {
        let a3 = R.nz(-4, 4), b3 = R.nz(-4, 4);
        const k = a3 * x0 + b3 * y0;
        const eq3 = H.poly([[a3, 'x'], [b3, 'y']]) + '=k';
        return {
          question: '두 일차방정식 $' + eq1 + '$, $' + eq2 + '$의 그래프의 교점을 직선 $' + eq3 + '$이 지날 때, 상수 $k$의 값을 구하세요.',
          answer: k,
          solution: '두 일차방정식을 연립하여 풀면 교점의 좌표는 $(' + x0 + ', ' + y0 + ')$이다. 이 점을 $' + eq3 + '$에 대입하면 $k=' + k + '$이다.'
        };
      }
    }
  });


  T.push({
    id: 'm2lineqb05',
    gen(R) {
      const x0 = R.nz(-4, 4);
      const y0 = R.nz(-4, 4);
      const a = R.nz(-4, 4);
      const b = R.nz(-4, 4);

      const style = R.int(0, 2);
      let eq1Tex, eq2Tex, m1, b1Int, m2, b2Int, solBody;

      if (style === 0) {

        const p1 = R.nz(-3, 3);
        const p2 = R.nz(-4, 4);
        while (a * b === p1 * p2) {
          return this.gen(R);
        }
        const c1 = a * x0 + p1 * y0;
        const c2 = p2 * x0 + b * y0;
        eq1Tex = H.poly([[1, 'ax'], [p1, 'y']]) + '=' + c1;
        eq2Tex = H.poly([[p2, 'x'], [1, 'by']]) + '=' + c2;
        m1 = -a / p1;
        b1Int = c1 / p1;
        m2 = -p2 / b;
        b2Int = c2 / b;
        solBody = '두 직선의 교점의 좌표가 $(' + x0 + ', ' + y0 + ')$이므로 두 일차방정식에 $x=' + x0 + '$, $y=' + y0 + '$' + H.josa(y0, '을를') + ' 각각 대입하면 $' + H.poly([[x0, 'a'], [p1 * y0, '']]) + '=' + c1 + '$에서 $a=' + a + '$이고, $' + H.poly([[p2 * x0, ''], [y0, 'b']]) + '=' + c2 + '$에서 $b=' + b + '$이다.';
      } else if (style === 1) {

        const p1 = R.nz(-3, 3), q1 = R.nz(-3, 3);
        let p2 = R.nz(-3, 3), q2 = R.nz(-3, 3);
        while (p1 * q2 === p2 * q1) {
          p2 = R.nz(-3, 3);
          q2 = R.nz(-3, 3);
        }
        const valA = p1 * x0 + q1 * y0;
        const valB = p2 * x0 + q2 * y0;
        eq1Tex = H.poly([[p1, 'x'], [q1, 'y']]) + '=a';
        eq2Tex = H.poly([[p2, 'x'], [q2, 'y']]) + '=b';
        m1 = -p1 / q1;
        b1Int = valA / q1;
        m2 = -p2 / q2;
        b2Int = valB / q2;
        const xMin = Math.min(-4, x0 - 2), xMax = Math.max(4, x0 + 2);
        const yMin = Math.min(-4, y0 - 2), yMax = Math.max(4, y0 + 2);
        const figInput = {
          xRange: [xMin, xMax],
          yRange: [yMin, yMax],
          axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
          ticks: { x: [x0], y: [y0] },
          dropLines: [{ x: x0, y: y0, toX: true, toY: true }],
          lines: [
            { m: m1, b: b1Int, strokeWidth: 1.8 },
            { m: m2, b: b2Int, strokeWidth: 1.8 }
          ],
          points: [{ x: x0, y: y0, r: 2.5 }]
        };
        const isAdd = R.int(0, 1) === 0;
        const ans = isAdd ? valA + valB : valA - valB;
        const askStr = isAdd ? 'a+b' : 'a-b';
        return {
          question: '다음 그림은 연립방정식의 해를 구하기 위하여 두 일차방정식의 그래프를 그린 것입니다. 상수 $a$, $b$에 대하여 $' + askStr + '$의 값을 구하세요.\n$' + eq1Tex + '$\n$' + eq2Tex + '$',
          figure: { tool: 'drawCoordPlaneK20A', input: figInput },
          answer: ans,
          solution: '두 그래프의 교점의 좌표가 $(' + x0 + ', ' + y0 + ')$이므로 $x=' + x0 + '$, $y=' + y0 + '$' + H.josa(y0, '을를') + ' 대입하면 $a=' + valA + '$, $b=' + valB + '$이다. 따라서 $' + askStr + '=' + ans + '$이다.'
        };
      } else {

        const p1 = R.nz(-3, 3), q2 = R.nz(-3, 3);
        while (p1 * q2 === a * b) {
          return this.gen(R);
        }
        const c1 = p1 * x0 + a * y0;
        const c2 = b * x0 + q2 * y0;
        eq1Tex = H.poly([[p1, 'x'], [1, 'ay']]) + '=' + c1;
        eq2Tex = H.poly([[1, 'bx'], [q2, 'y']]) + '=' + c2;
        m1 = -p1 / a;
        b1Int = c1 / a;
        m2 = -b / q2;
        b2Int = c2 / q2;
        solBody = '교점의 좌표 $(' + x0 + ', ' + y0 + ')$' + H.josa('(' + x0 + ', ' + y0 + ')', '을를') + ' 두 방정식에 각각 대입하면 $' + H.poly([[p1 * x0, ''], [y0, 'a']]) + '=' + c1 + '$에서 $a=' + a + '$이고, $' + H.poly([[x0, 'b'], [q2 * y0, '']]) + '=' + c2 + '$에서 $b=' + b + '$이다.';
      }

      const xMin = Math.min(-4, x0 - 2), xMax = Math.max(4, x0 + 2);
      const yMin = Math.min(-4, y0 - 2), yMax = Math.max(4, y0 + 2);
      const figInput = {
        xRange: [xMin, xMax],
        yRange: [yMin, yMax],
        axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
        ticks: { x: [x0], y: [y0] },
        dropLines: [{ x: x0, y: y0, toX: true, toY: true }],
        lines: [
          { m: m1, b: b1Int, strokeWidth: 1.8 },
          { m: m2, b: b2Int, strokeWidth: 1.8 }
        ],
        points: [{ x: x0, y: y0, r: 2.5 }]
      };

      const op = R.pick(['a+b', 'a-b', 'ab']);
      const ans = op === 'a+b' ? a + b : op === 'a-b' ? a - b : a * b;
      return {
        question: '연립방정식의 그래프가 다음 그림과 같을 때, 상수 $a$, $b$에 대하여 $' + op + '$의 값을 구하세요.\n$' + eq1Tex + '$\n$' + eq2Tex + '$',
        figure: { tool: 'drawCoordPlaneK20A', input: figInput },
        answer: ans,
        solution: solBody + ' 따라서 $' + op + '=' + ans + '$이다.'
      };
    }
  });


  ;


  ;


  ;


  T.push({
    id: 'm2lineqb09',
    gen(R) {
      const axis = R.pick(['x', 'y']);
      let eq1Tex, eq2Tex, lbl1, lbl2, m1, b1, m2, b2, polyPts, area, solText, xMin, xMax, yMin, yMax;

      if (axis === 'y') {


        const x0 = R.pick([2, 3, 4, 5, 6]);
        const y0 = R.int(-2, 4);
        const base = R.pick([4, 6, 8, 10]);
        const y1 = y0 + R.pick([2, 3, 4]);
        const y2 = y1 - base;


        const g1 = H.gcd(y1 - y0, x0);
        const a1 = (y1 - y0) / g1, b1c = x0 / g1, c1 = -(a1 * x0 + b1c * y0);
        const g2 = H.gcd(y2 - y0, x0);
        const a2 = (y2 - y0) / g2, b2c = x0 / g2, c2 = -(a2 * x0 + b2c * y0);

        const useRhs = R.int(0, 1) === 0;
        eq1Tex = texEq(a1, b1c, c1, useRhs);
        eq2Tex = texEq(a2, b2c, c2, useRhs);
        lbl1 = figEq(a1, b1c, c1, useRhs);
        lbl2 = figEq(a2, b2c, c2, useRhs);
        m1 = (y0 - y1) / x0;
        b1 = y1;
        m2 = (y0 - y2) / x0;
        b2 = y2;
        polyPts = [[0, y1], [0, y2], [x0, y0]];
        area = (base * x0) / 2;
        xMin = -3;
        xMax = Math.max(7, x0 + 3);
        yMin = Math.min(-4, y2 - 2);
        yMax = Math.max(7, y1 + 2);
        solText = '두 직선의 $y$절편은 각각 $' + y1 + '$, $' + y2 + '$이고, 두 직선의 교점의 좌표는 $(' + x0 + ', ' + y0 + ')$이다. 따라서 구하는 삼각형의 밑변의 길이는 $' + base + '$, 높이는 $' + x0 + '$이므로 넓이는 $\\frac{1}{2}\\times ' + base + '\\times ' + x0 + '=' + area + '$이다.';
      } else {

        const y0 = R.pick([2, 3, 4, 5, 6]);
        const x0 = R.int(-2, 3);
        const base = R.pick([4, 6, 8, 10]);
        const x2 = x0 + R.pick([2, 3, 4]);
        const x1 = x2 - base;

        const g1 = H.gcd(y0, x0 - x1);
        const a1 = y0 / g1, b1c = -(x0 - x1) / g1, c1 = -a1 * x1;

        const g2 = H.gcd(y0, x2 - x0);
        const a2 = y0 / g2, b2c = (x2 - x0) / g2, c2 = -a2 * x2;

        const useRhs = R.int(0, 1) === 0;
        eq1Tex = texEq(a1, b1c, c1, useRhs);
        eq2Tex = texEq(a2, b2c, c2, useRhs);
        lbl1 = figEq(a1, b1c, c1, useRhs);
        lbl2 = figEq(a2, b2c, c2, useRhs);
        m1 = y0 / (x0 - x1);
        b1 = -m1 * x1;
        m2 = y0 / (x0 - x2);
        b2 = -m2 * x2;
        polyPts = [[x1, 0], [x2, 0], [x0, y0]];
        area = (base * y0) / 2;
        xMin = Math.min(-5, x1 - 2);
        xMax = Math.max(6, x2 + 2);
        yMin = -3;
        yMax = Math.max(7, y0 + 3);
        solText = '두 직선의 $x$절편은 각각 $' + x1 + '$, $' + x2 + '$이고, 두 직선의 교점의 좌표는 $(' + x0 + ', ' + y0 + ')$이다. 따라서 구하는 삼각형의 밑변의 길이는 $' + base + '$, 높이는 $' + y0 + '$이므로 넓이는 $\\frac{1}{2}\\times ' + base + '\\times ' + y0 + '=' + area + '$이다.';
      }

      const figInput = {
        xRange: [xMin, xMax],
        yRange: [yMin, yMax],
        axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
        polygons: [{ points: polyPts, fill: '#e5e5e5', stroke: false }],
        lines: [
          { m: m1, b: b1, label: lbl1, strokeWidth: 1.8 },
          { m: m2, b: b2, label: lbl2, strokeWidth: 1.8 }
        ]
      };

      return {
        question: '다음 그림과 같이 두 직선 $' + eq1Tex + '$, ' + H.m(eq2Tex, '과와') + ' $' + axis + '$축으로 둘러싸인 도형의 넓이를 구하세요.',
        figure: { tool: 'drawCoordPlaneK20A', input: figInput },
        answer: area,
        solution: solText
      };
    }
  });


  ;

  return {
    unit: 'm2_lineq',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2lineqb03","m2lineqb04","m2lineqb05"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'h35m2lineq01',
    gen(R) {
      const formType = R.int(0, 1);
      if (formType === 0) {
        const B = R.pick([2, 3, 4, 5, -2, -3, -4, -5]);
        const A = R.nz(-8, 8);
        const C = R.nz(-12, 12);
        const lhs = H.poly([[A, 'x'], [B, 'y'], [C, '']]) + '=0';
        const k = Math.abs(B);
        const c1 = R.pick([1, 2, -1, -2]);
        const c2 = R.pick([1, -1, 2, -2]);
        const sgnB = B < 0 ? -1 : 1;
        const ans = c1 * (-A) * sgnB + c2 * (-C) * sgnB;
        const askExpr = H.poly([[c1 * k, 'a'], [c2 * k, 'b']]);
        return {
          question: `일차방정식 ${H.m(lhs, '을를')} $y=ax+b$의 꼴로 나타낼 때, 상수 $a$, $b$에 대하여 ${H.m(askExpr, '의')} 값을 구하세요.`,
          answer: ans,
          solution: `${H.m(lhs, '에서')} $${H.poly([[B, 'y']])}=${H.poly([[-A, 'x'], [-C, '']])}$이므로 양변을 ${H.m(B, '으로')} 나누면 $a=${H.frac(-A, B)}$, $b=${H.frac(-C, B)}$이다. 따라서 $${askExpr}=${ans}$이다.`
        };
      }
      const p = R.pick([2, 3, 4, 5, 6]);
      const q = R.pick([2, 3, 4, 5, 6]);
      const sgn = R.pick([1, -1]);
      const rhs = R.nz(-6, 6);
      const eq = `\\frac{x}{${p}}${sgn > 0 ? '+' : '-'}\\frac{y}{${q}}=${rhs}`;
      const aNum = -sgn * q, aDen = p;
      const bVal = sgn * q * rhs;
      const c2 = R.pick([1, -1, 2]);
      const ans = aNum + c2 * p * bVal;
      const askExpr = H.poly([[p, 'a'], [c2 * p, 'b']]);
      return {
        question: `일차방정식 ${H.m(eq, '을를')} $y=ax+b$의 꼴로 나타낼 때, 상수 $a$, $b$에 대하여 ${H.m(askExpr, '의')} 값을 구하세요.`,
        answer: ans,
        solution: `${H.m(eq, '을를')} $y$에 대하여 정리하면 $y=${H.poly([[[aNum, aDen], 'x'], [bVal, '']])}$이므로 $a=${H.frac(aNum, aDen)}$, $b=${bVal}$이다. 따라서 $${askExpr}=${aNum}${H.sign(c2 * p * bVal)}=${ans}$이다.`
      };
    }
  });

  return {
    unit: 'm2_lineq',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h35m2lineq01"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

