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

  const eqTex = (a, b) => 'y=' + H.poly([[a, 'x'], [b, '']]);
  ;
  ;
  const fTex = (c) => Array.isArray(c) ? H.frac(c[0], c[1]) : String(c);
  ;


  ;


  T.push({
    id: 'm2linfunc2a02',
    gen(R) {
      const sA = R.pick([1, -1]);
      const sB = R.pick([1, -1]);
      const form = R.int(0, 2);
      const effSlope = form === 1 ? -sA : sA;
      const effYint = form === 2 ? -sB : sB;

      const eqStr = form === 0 ? 'y=ax+b' : form === 1 ? 'y=-ax+b' : 'y=ax-b';
      const condStr = '$a' + (sA > 0 ? '>0' : '<0') + '$, $b' + (sB > 0 ? '>0' : '<0') + '$';

      const mMag = R.pick([0.7, 0.85, 1, 1.15]);
      const bMag = R.pick([1.6, 1.8, 2.0]);
      const combos = [
        { ms: 1, bs: 1 },
        { ms: -1, bs: 1 },
        { ms: -1, bs: -1 },
        { ms: 1, bs: -1 }
      ];
      const order = R.shuffle([0, 1, 2, 3]);
      const kor = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
      let corrKor = 'ㄱ';
      const panels = order.map((idx, i) => {
        const c = combos[idx];
        if (c.ms === effSlope && c.bs === effYint) corrKor = kor[i];
        return {
          title: kor[i] + '.',
          xRange: [-4, 4],
          yRange: [-4, 4],
          axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
          lines: [{ m: c.ms * mMag, b: c.bs * bMag }]
        };
      });

      const figure = {
        tool: 'drawCoordPlaneK20A',
        input: { panels }
      };

      const ch = H.choices(R, corrKor, [...kor.filter(x => x !== corrKor), 'ㄱ, ㄴ']);
      const slopeDesc = effSlope > 0 ? '양수이므로 오른쪽 위로 향하고' : '음수이므로 오른쪽 아래로 향하고';
      const yintDesc = effYint > 0 ? '양수이므로 $y$축과 양의 부분에서 만난다.' : '음수이므로 $y$축과 음의 부분에서 만난다.';

      return {
        question: condStr + '일 때, 일차함수 $' + eqStr + '$의 그래프로 알맞은 것을 다음 보기에서 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: condStr + '이므로 일차함수 $' + eqStr + '$의 그래프의 기울기는 ' + slopeDesc + ', $y$절편은 ' + yintDesc + ' 따라서 알맞은 그래프는 ' + corrKor + '이다.'
      };
    }
  });


  ;


  T.push({
    id: 'm2linfunc2a04',
    gen(R) {
      const mSign = R.pick([1, -1]);
      const bSign = R.pick([1, -1]);
      const num = R.int(1, 5);
      const den = R.int(1, 5);
      const a = [mSign * num, den];
      const b = bSign * R.int(1, 8);





      const notQuad = mSign > 0 ? (bSign > 0 ? 4 : 2) : (bSign > 0 ? 3 : 1);
      const passQuads = [1, 2, 3, 4].filter(q => q !== notQuad);

      const askType = R.int(0, 1);
      const eq = eqTex(a, b);
      const slopeDesc = mSign > 0 ? '양수이므로 오른쪽 위로 향하고' : '음수이므로 오른쪽 아래로 향하고';
      const yintDesc = bSign > 0 ? '양수이므로 $y$축과 양의 부분에서 만난다.' : '음수이므로 $y$축과 음의 부분에서 만난다.';
      const passStr = passQuads.map(q => '제$' + q + '$사분면').join(', ');

      if (askType === 0) {
        const corr = '제$' + notQuad + '$사분면';
        const wrongs = [
          ...[1, 2, 3, 4].filter(q => q !== notQuad).map(q => '제$' + q + '$사분면'),
          '제$' + passQuads[0] + '$사분면, 제$' + passQuads[1] + '$사분면'
        ];
        const ch = H.choices(R, corr, wrongs);
        return {
          question: '일차함수 $' + eq + '$의 그래프가 지나지 않는 사분면을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '일차함수 $' + eq + '$의 그래프는 기울기가 ' + slopeDesc + ', $y$절편이 ' + yintDesc + ' 따라서 그래프는 ' + passStr + '을 지나고, ' + corr + '은 지나지 않는다.'
        };
      } else {
        return {
          question: '일차함수 $' + eq + '$의 그래프가 제$k$사분면을 지나지 않을 때, $k$의 값을 구하세요.',
          answer: notQuad,
          solution: '일차함수 $' + eq + '$의 그래프는 기울기가 ' + slopeDesc + ', $y$절편이 ' + yintDesc + ' 따라서 제$' + notQuad + '$사분면을 지나지 않으므로 $k=' + notQuad + '$이다.'
        };
      }
    }
  });


  T.push({
    id: 'm2linfunc2a05',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {

        const mPool = R.sample([[-3, 1], [-2, 1], [-1, 1], [1, 2], [2, 3], [2, 1], [3, 1], [4, 1]], 5);
        const targetM = mPool[0];
        const b1 = R.nz(-6, 6);
        let b2 = R.nz(-6, 6);
        if (b2 === b1) b2 = b1 > 0 ? b1 - 3 : b1 + 3;


        const items = [];
        items.push({ eq: eqTex(targetM, b1), match: true });
        if (targetM[1] === 1 && R.int(0, 1) === 0 && b2 % targetM[0] === 0) {
          const k = b2 / targetM[0];
          items.push({ eq: 'y=' + (targetM[0] === 1 ? '' : targetM[0] === -1 ? '-' : targetM[0]) + '(x' + H.sign(k) + ')', match: true });
        } else {
          items.push({ eq: 'y=' + H.poly([[b2, ''], [targetM, 'x']]), match: true });
        }
        for (let i = 1; i < 5; i++) {
          items.push({ eq: eqTex(mPool[i], R.nz(-6, 6)), match: false });
        }
        const sh = R.shuffle(items);
        const kor = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'];
        const matchKor = [];
        const boxLines = sh.map((it, i) => {
          if (it.match) matchKor.push(kor[i]);
          return kor[i] + '. $' + it.eq + '$';
        }).join('\n');

        const corr = matchKor[0] + '과 ' + matchKor[1];
        const otherPairs = [];
        for (let i = 0; i < 6; i++) {
          for (let j = i + 1; j < 6; j++) {
            const p = kor[i] + '과 ' + kor[j];
            if (p !== corr) otherPairs.push(p);
          }
        }
        const ch = H.choices(R, corr, R.sample(otherPairs, 4));
        return {
          question: '다음 보기의 일차함수 중 그 그래프가 서로 평행한 것끼리 바르게 짝지은 것을 고르세요.\n' + boxLines,
          choices: ch.choices,
          answer: ch.answer,
          solution: '두 일차함수의 그래프가 서로 평행하려면 기울기가 같고 $y$절편이 달라야 한다. 기울기가 $' + fTex(targetM) + '$' + H.josa(fTex(targetM), '으로') + ' 같고 $y$절편이 다른 것은 ' + corr + '이다.'
        };
      } else if (mode === 1) {

        const aAns = R.nz(-6, 6);
        const k = R.pick([1, 2, 3, -1, -2, -3, 5]);
        const m = aAns * k;
        const b1 = R.nz(-8, 8);
        let b2 = R.nz(-8, 8);
        if (b2 === b1) b2 = b1 + 2;
        const eq1 = eqTex(m, b1);
        const coefStr = k === 1 ? 'a' : k === -1 ? '-a' : k + 'a';
        const eq2 = 'y=' + coefStr + 'x' + H.sign(b2);
        return {
          question: '두 일차함수 $' + eq1 + '$, $' + eq2 + '$의 그래프가 서로 평행할 때, 상수 $a$의 값을 구하세요.',
          answer: aAns,
          solution: '두 일차함수의 그래프가 서로 평행하려면 기울기가 같아야 하므로 $' + m + '=' + coefStr + '$에서 $a=' + aAns + '$이다.'
        };
      } else {

        const den = R.pick([2, 3, 4, 5]);
        const num = R.pick([-7, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 7].filter(n => H.gcd(n, den) === 1));
        const k = R.pick([1, -1, 2, -2, 3, -3, -5]);
        const m1 = [num, den];
        const aNum = num;
        const aDen = den * k;
        const b1 = R.nz(-5, 5);
        const b2 = [R.pick([-3, -1, 1, 3]), den];
        const eq1 = eqTex(m1, b1);
        const coefStr = k === 1 ? 'a' : k === -1 ? '-a' : k + 'a';
        const eq2 = 'y=' + coefStr + 'x' + (b2[0] > 0 ? '+' : '') + H.frac(b2[0], b2[1]);

        const corr = '$' + H.frac(aNum, aDen) + '$';
        const wrongs = [
          '$' + H.frac(-aNum, aDen) + '$',
          '$' + H.frac(aDen, aNum) + '$',
          '$' + H.frac(-aDen, aNum) + '$',
          '$' + H.frac(aNum * k, den) + '$',
          '$' + H.frac(aNum + 1, aDen) + '$'
        ];
        const ch = H.choices(R, corr, wrongs);
        return {
          question: '두 일차함수 $' + eq1 + '$, $' + eq2 + '$의 그래프가 서로 평행할 때, 상수 $a$의 값을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '두 일차함수의 그래프가 서로 평행하려면 기울기가 같아야 하므로 $' + H.frac(num, den) + '=' + coefStr + '$에서 $a=' + H.frac(aNum, aDen) + '$이다.'
        };
      }
    }
  });


  ;


  ;


  T.push({
    id: 'm2linfunc2a08',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const sub = R.int(0, 1);
        if (sub === 0) {

          const kA = R.pick([-8, -6, -4, 2, 4, 6]);
          const mDen = R.pick([2, 3, 4]);
          const mNum = R.pick([-3, -1, 1, 3].filter(n => H.gcd(n, mDen) === 1));

          const aNum = mNum;
          const aDen = mDen * kA;
          const bAns = R.nz(-5, 5);
          const kB = R.pick([2, 3, 4, 5]);
          const cVal = kB * bAns;

          const eq1 = 'y=' + kA + 'ax' + H.sign(cVal);
          const eq2 = 'y=' + H.frac(mNum, mDen) + 'x+' + kB + 'b';
          const corr = '$a=' + H.frac(aNum, aDen) + '$, $b=' + bAns + '$';
          const wrongs = [
            '$a=' + H.frac(-aNum, aDen) + '$, $b=' + bAns + '$',
            '$a=' + H.frac(aNum, aDen) + '$, $b=' + (-bAns) + '$',
            '$a=' + H.frac(-aNum, aDen) + '$, $b=' + (-bAns) + '$',
            '$a=' + H.frac(aDen, aNum) + '$, $b=' + bAns + '$'
          ];
          const ch = H.choices(R, corr, wrongs);
          return {
            question: '두 일차함수 $' + eq1 + '$, $' + eq2 + '$의 그래프가 일치할 때, 상수 $a$, $b$의 값을 바르게 짝지은 것을 고르세요.',
            choices: ch.choices,
            answer: ch.answer,
            solution: '두 일차함수의 그래프가 일치하려면 기울기와 $y$절편이 각각 같아야 한다. $' + kA + 'a=' + H.frac(mNum, mDen) + '$에서 $a=' + H.frac(aNum, aDen) + '$이고, $' + cVal + '=' + kB + 'b$에서 $b=' + bAns + '$이다.'
          };
        } else {

          const k = R.pick([2, 3, 4, 5]);
          const c = R.pick([1, 2, 3, 4, -1, -2, -3, -4]) * k;

          const sgn = R.pick([1, -1]);
          const aValNum = -sgn;
          const bVal = c;
          const ans = (aValNum * bVal) / k;
          const eq1 = 'y=' + (sgn > 0 ? '-a' : 'a') + 'x' + H.sign(c);
          const eq2 = 'y=\\frac{1}{' + k + '}x+b';
          return {
            question: '두 일차함수 $' + eq1 + '$' + H.josa(eq1, '과와') + ' $' + eq2 + '$의 그래프가 일치할 때, 상수 $a$, $b$의 곱 $ab$의 값을 구하세요.',
            answer: ans,
            solution: '두 그래프가 일치하므로 기울기와 $y$절편이 각각 같다. $' + (sgn > 0 ? '-a' : 'a') + '=\\frac{1}{' + k + '}$에서 $a=' + H.frac(aValNum, k) + '$이고 $b=' + bVal + '$이므로 $ab=' + ans + '$이다.'
          };
        }
      } else if (mode === 1) {

        const variant = R.int(0, 1);
        if (variant === 0) {

          const d = R.pick([2, 3, 4]);
          const mul = R.pick([2, 3]);
          const k = d * mul;
          const m = R.pick([-7, -5, -1, 1, 5, 7].filter(n => H.gcd(n, d) === 1));
          const aAns = -m * mul;
          const k2 = R.pick([2, 3, 4]);
          const bAns = R.nz(-5, 5);
          const c1 = -k2 * bAns;
          const eq1 = 'y=-\\frac{a}{' + k + '}x' + H.sign(c1);
          const eq2 = 'y=' + H.frac(m, d) + 'x-' + k2 + 'b';
          const ans = aAns + bAns;
          return {
            question: '두 일차함수 $' + eq1 + '$, $' + eq2 + '$의 그래프가 일치할 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하세요.',
            answer: ans,
            solution: '두 그래프가 일치하므로 $-\\frac{a}{' + k + '}=' + H.frac(m, d) + '$에서 $a=' + aAns + '$이고, $' + c1 + '=-' + k2 + 'b$에서 $b=' + bAns + '$이다. 따라서 $a+b=' + ans + '$이다.'
          };
        } else {

          const k1 = R.pick([2, 3, 4, 5]);
          const aAns = R.nz(-6, 6);
          const m = k1 * aAns;
          const k2 = R.pick([2, 3, 4, 5]);
          const c = R.nz(-5, 5);
          const bAns = -c * k2;
          const eq1 = 'y=' + k1 + 'ax' + H.sign(c);
          const eq2 = 'y=' + m + 'x-\\frac{b}{' + k2 + '}';
          const ans = aAns + bAns;
          return {
            question: '두 일차함수 $' + eq1 + '$, $' + eq2 + '$의 그래프가 일치할 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하세요.',
            answer: ans,
            solution: '두 그래프가 일치하므로 $' + k1 + 'a=' + m + '$에서 $a=' + aAns + '$이고, $' + c + '=-\\frac{b}{' + k2 + '}$에서 $b=' + bAns + '$이다. 따라서 $a+b=' + ans + '$이다.'
          };
        }
      } else {

        const formType = R.int(0, 2);
        let eqA, eqB, mDesc, bDesc;
        if (formType === 0) {

          const k = R.pick([-3, -2, 2, 3]);
          const p = R.pick([1, 2]);
          const q = R.nz(-4, 4);
          const m = k * p;
          const b = k * q;
          eqA = eqTex(m, b);
          eqB = 'y=' + k + '(' + H.poly([[p, 'x'], [q, '']]) + ')';
          mDesc = String(m);
          bDesc = String(b);
        } else if (formType === 1) {

          const d = R.pick([2, 3, 4]);
          const q = R.nz(-3, 3);
          const c = -d * q;
          eqA = eqTex([-1, d], q);
          eqB = 'y=-\\frac{1}{' + d + '}(x' + H.sign(c) + ')';
          mDesc = H.frac(-1, d);
          bDesc = String(q);
        } else {

          const m = [R.pick([2, 3, -2, -3]), R.pick([1, 5])];
          const b = R.nz(-5, 5);
          eqA = eqTex(m, b);
          eqB = 'y=' + H.poly([[b, ''], [m, 'x']]);
          mDesc = fTex(m);
          bDesc = String(b);
        }

        const distractors = [
          eqTex(R.nz(-4, 4), R.nz(-5, 5)),
          eqTex([1, R.pick([2, 3])], R.nz(-5, 5)),
          eqTex(R.nz(-5, 5), 0),
          eqTex([-1, R.pick([2, 4])], R.nz(-4, 4)),
          eqTex(R.nz(2, 5), R.nz(-4, 4))
        ].filter(e => e !== eqA && e !== eqB);

        const items = [
          { eq: eqA, match: true },
          { eq: eqB, match: true },
          ...distractors.slice(0, 4).map(e => ({ eq: e, match: false }))
        ];
        const sh = R.shuffle(items);
        const kor = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'];
        const matchKor = [];
        const lines = sh.map((it, i) => {
          if (it.match) matchKor.push(kor[i]);
          return kor[i] + '. $' + it.eq + '$';
        }).join('\n');

        const corr = matchKor[0] + '과 ' + matchKor[1];
        const otherPairs = [];
        for (let i = 0; i < 6; i++) {
          for (let j = i + 1; j < 6; j++) {
            const p = kor[i] + '과 ' + kor[j];
            if (p !== corr) otherPairs.push(p);
          }
        }
        const ch = H.choices(R, corr, R.sample(otherPairs, 4));
        return {
          question: '다음 보기의 일차함수 중 그 그래프가 일치하는 것끼리 바르게 짝지은 것을 고르세요.\n' + lines,
          choices: ch.choices,
          answer: ch.answer,
          solution: '식을 정리했을 때 기울기가 $' + mDesc + '$이고 $y$절편이 $' + bDesc + '$' + H.josa(bDesc, '으로') + ' 서로 같은 일차함수는 ' + corr + '이다.'
        };
      }
    }
  });


  T.push({
    id: 'm2linfunc2a09',
    gen(R) {
      const axis = R.pick(['y', 'x']);
      const signTarget = R.pick([1, -1]);
      const signWord = signTarget > 0 ? '양의 부분' : '음의 부분';


      const kor = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
      const matchCount = R.pick([2, 3]);
      const matchFlags = R.shuffle([true, true, matchCount === 3, false]);

      const seen = new Set();
      const items = matchFlags.map(function one(isMatch) {
        const wantSign = isMatch ? signTarget : -signTarget;
        let a, b;
        if (axis === 'y') {

          const aSign = R.pick([1, -1]);
          a = R.int(0, 1) === 0 ? [aSign * R.int(1, 7), R.pick([1, 2, 3, 4, 6])] : aSign * R.int(1, 6);
          const bMag = R.int(1, 9);
          b = wantSign * bMag;
        } else {

          const aSign = R.pick([1, -1]);
          const bSign = wantSign > 0 ? -aSign : aSign;
          a = R.int(0, 1) === 0 ? [aSign * R.int(1, 9), R.pick([1, 3, 4, 8])] : aSign * R.int(1, 6);
          b = bSign * R.int(1, 9);
        }
        const eq = eqTex(a, b);
        if (seen.has(eq)) return one(isMatch);
        seen.add(eq);
        return { eq, isMatch };
      });

      const matchKor = [];
      const lines = items.map((it, i) => {
        if (it.isMatch) matchKor.push(kor[i]);
        return kor[i] + '. $' + it.eq + '$';
      }).join('\n');

      const corr = matchKor.join(', ');
      const allCombos = [
        'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄱ, ㄹ', 'ㄴ, ㄷ', 'ㄴ, ㄹ', 'ㄷ, ㄹ',
        'ㄱ, ㄴ, ㄷ', 'ㄱ, ㄴ, ㄹ', 'ㄱ, ㄷ, ㄹ', 'ㄴ, ㄷ, ㄹ'
      ].filter(c => c !== corr);
      const ch = H.choices(R, corr, R.sample(allCombos, 4));

      const condDesc = axis === 'y'
        ? '그래프가 $y$축과 ' + signWord + '에서 만나려면 $y$절편이 ' + (signTarget > 0 ? '양수' : '음수') + '이어야 한다.'
        : '그래프가 $x$축과 ' + signWord + '에서 만나려면 $x$절편이 ' + (signTarget > 0 ? '양수' : '음수') + '이어야 한다.';

      return {
        question: '다음 보기 중 그래프가 $' + axis + '$축과 ' + signWord + '에서 만나는 일차함수를 있는 대로 고른 것을 고르세요.\n' + lines,
        choices: ch.choices,
        answer: ch.answer,
        solution: condDesc + ' 따라서 조건을 만족하는 일차함수는 ' + corr + '이다.'
      };
    }
  });


  ;


  ;


  ;


  ;

  return {
    unit: 'm2_linfunc2',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2linfunc2a02","m2linfunc2a04","m2linfunc2a05","m2linfunc2a08","m2linfunc2a09"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  const eqStr = (mN, mD, bN, bD) => '$y=' + H.poly([[[mN, mD], 'x'], [[bN, bD], '']]) + '$';

  function makeEqChoices(R, mN, mD, bN, bD) {
    const gM = H.gcd(mN, mD) || 1; mN /= gM; mD /= gM; if (mD < 0) { mN = -mN; mD = -mD; }
    const gB = H.gcd(bN, bD) || 1; bN /= gB; bD /= gB; if (bD < 0) { bN = -bN; bD = -bD; }
    const ans = eqStr(mN, mD, bN, bD);
    const cands = [
      [-mN, mD, bN, bD],
      [mN, mD, -bN, bD],
      [-mN, mD, -bN, bD],
      [mD * (mN < 0 ? -1 : 1), Math.abs(mN), bN, bD],
      [-mD * (mN < 0 ? -1 : 1), Math.abs(mN), bN, bD],
      [mN, mD, bN + bD, bD],
      [mN, mD, bN - bD, bD],
      [-mN, mD, bN + bD, bD],
      [mN + mD, mD, bN, bD],
      [mN - mD, mD, bN, bD],
      [bN, bD, mN, mD],
      [-bN, bD, mN, mD]
    ];
    const w = [];
    for (const [a, b, c, d] of cands) {
      if (a === 0 || b === 0 || c === 0 || d === 0) continue;
      w.push(eqStr(a, b, c, d));
    }
    return H.choices(R, ans, w);
  }

  ;


  const SC_TEMP = [
    ['지구 대기권', '지면', '높이', 'm', '기온', '내려간다고', -1, [50, 100, 200, 250, 500], [10, 15, 20, 24, 25, 30]],
    ['어떤 행성', '지면', '높이', 'm', '기온', '내려간다고', -1, [100, 200, 300, 400], [15, 20, 24, 28, 32]],
    ['높은 산', '산기슭', '해발 고도', 'm', '기온', '낮아진다고', -1, [100, 200, 250, 500], [16, 20, 22, 25, 28]],
    ['열기구 비행', '지면', '높이', 'm', '온도', '내려간다고', -1, [50, 100, 150, 200], [18, 20, 22, 25, 30]],
    ['기상 관측소', '지면', '높이', 'm', '기온', '낮아진다고', -1, [10, 20, 50, 100], [15, 18, 20, 24, 25]],
    ['대류권 상공', '지면', '높이', 'km', '기온', '내려간다고', -1, [1, 2], [15, 18, 20, 24, 26]],
    ['성층권 하부', '기준면', '높이', 'km', '기온', '낮아진다고', -1, [1, 2], [10, 14, 18, 20, 22]],
    ['깊은 바다', '수면', '수심', 'm', '수온', '내려간다고', -1, [20, 50, 100, 200], [18, 20, 22, 24, 26]],
    ['태평양 해구', '해수면', '깊이', 'm', '수온', '낮아진다고', -1, [50, 100, 200, 250], [20, 22, 25, 28]],
    ['동해 바다', '바다 표면', '깊이', 'm', '물의 온도', '내려간다고', -1, [10, 25, 50, 100], [16, 18, 20, 24]],
    ['호수 탐사', '수면', '깊이', 'm', '수온', '낮아진다고', -1, [5, 10, 20, 25], [15, 18, 20, 22]],
    ['지하 광산', '지표면', '깊이', 'm', '온도', '올라간다고', 1, [50, 100, 200], [12, 14, 15, 18, 20]],
    ['지열 시추공', '지면', '깊이', 'm', '지하 온도', '높아진다고', 1, [25, 50, 100], [10, 12, 15, 16, 20]],
    ['지하 동굴', '입구', '깊이', 'm', '내부 온도', '올라간다고', 1, [20, 40, 50, 100], [11, 13, 15, 17]],
    ['해저 온천층', '해저면', '시추 깊이', 'm', '온도', '높아진다고', 1, [10, 20, 50], [14, 16, 18, 20]],
    ['화성 탐사지', '표면', '높이', 'm', '기온', '낮아진다고', -1, [100, 200, 300], [10, 12, 16, 20]],
    ['금성 상층부', '기준 고도', '높이', 'km', '기온', '내려간다고', -1, [1, 2, 5], [30, 35, 40, 45]],
    ['타이탄 대기', '표면', '높이', 'm', '온도', '낮아진다고', -1, [100, 200, 500], [15, 20, 25, 30]],
    ['고산 지대', '평지', '높이', 'm', '기온', '내려간다고', -1, [50, 100, 150, 300], [18, 21, 24, 27]],
    ['한라산 등반로', '해안가', '높이', 'm', '기온', '낮아진다고', -1, [100, 200, 250], [16, 20, 22, 26]],
    ['설악산 케이블카', '출발점', '고도', 'm', '기온', '내려간다고', -1, [50, 100, 200], [15, 19, 23, 25]],
    ['백두산 천지길', '산 아래', '높이', 'm', '기온', '낮아진다고', -1, [100, 150, 300], [14, 18, 22, 24]],
    ['알프스 산맥', '계곡 바닥', '높이', 'm', '기온', '내려간다고', -1, [100, 200, 400], [16, 20, 24, 28]],
    ['안데스 고원', '지면', '높이', 'm', '기온', '낮아진다고', -1, [100, 250, 500], [18, 22, 25, 30]],
    ['히말라야 베이스', '기준점', '고도', 'm', '기온', '내려간다고', -1, [100, 200, 300], [12, 15, 18, 21]],
    ['드론 관측', '지면', '비행 높이', 'm', '기온', '낮아진다고', -1, [20, 50, 100], [17, 20, 23, 26]],
    ['라디오존데', '지상', '고도', 'm', '기온', '내려간다고', -1, [100, 200, 500], [15, 20, 25, 28]],
    ['기상청 관측탑', '지면', '높이', 'm', '기온', '낮아진다고', -1, [10, 20, 50], [16, 18, 22, 24]],
    ['잠수함 탐사', '해수면', '잠수 깊이', 'm', '수온', '내려간다고', -1, [25, 50, 100], [18, 20, 24, 26]],
    ['심해 잠수정', '수면', '수심', 'm', '바닷물 온도', '낮아진다고', -1, [50, 100, 200], [19, 21, 24, 27]],
    ['빙하 시추공', '얼음 표면', '깊이', 'm', '얼음 온도', '높아진다고', 1, [20, 50, 100], [5, 8, 10, 12]],
    ['암염 광산', '지면', '갱도 깊이', 'm', '온도', '올라간다고', 1, [50, 100, 150], [13, 15, 17, 19]]
  ];

  const SC_LEN = [
    ['양초', '불을 붙인', '짧아진다고', -1, 'cm', '분', [20, 24, 30, 36, 40, 50, 60, 80, 90]],
    ['향초', '불을 붙인', '줄어든다고', -1, 'cm', '분', [18, 20, 24, 30, 36, 45, 60]],
    ['막대 향', '불을 붙인', '타서 짧아진다고', -1, 'cm', '분', [20, 25, 30, 40, 50]],
    ['모기향', '불을 붙인', '줄어든다고', -1, 'cm', '분', [30, 40, 48, 60, 72]],
    ['생일 초', '불을 붙인', '짧아진다고', -1, 'cm', '분', [12, 15, 18, 20, 24]],
    ['캠핑용 초', '불을 붙인', '줄어든다고', -1, 'cm', '분', [24, 30, 36, 48, 60]],
    ['밀랍 초', '불을 붙인', '짧아진다고', -1, 'cm', '분', [20, 30, 40, 50, 60]],
    ['소이 캔들', '불을 붙인', '높이가 낮아진다고', -1, 'cm', '분', [16, 20, 24, 30, 32]],
    ['고드름', '햇빛이 비친', '녹아서 짧아진다고', -1, 'cm', '분', [30, 36, 40, 45, 60]],
    ['얼음 막대', '상온에 둔', '녹아 줄어든다고', -1, 'cm', '분', [20, 24, 30, 36, 48]],
    ['드라이아이스 막대', '공기 중에 둔', '승화되어 짧아진다고', -1, 'cm', '분', [24, 30, 36, 40, 50]],
    ['설탕 기둥', '물에 담근', '녹아서 낮아진다고', -1, 'cm', '분', [20, 25, 30, 40, 45]],
    ['소금 기둥', '물이 흐른', '녹아 줄어든다고', -1, 'cm', '분', [24, 30, 36, 48, 60]],
    ['나무 묘목', '심은', '자란다고', 1, 'cm', '년', [100, 120, 150, 160, 180]],
    ['대나무 순', '관찰을 시작한', '자란다고', 1, 'cm', '시간', [40, 50, 60, 80, 100]],
    ['해바라기 줄기', '심은', '길어진다고', 1, 'cm', '주', [20, 30, 40, 50, 60]],
    ['강낭콩 줄기', '싹이 튼', '자란다고', 1, 'cm', '일', [10, 12, 15, 20, 25]],
    ['옥수수 줄기', '심은', '키가 큰다고', 1, 'cm', '주', [30, 40, 50, 60, 80]],
    ['소나무 묘목', '심은', '자란다고', 1, 'cm', '년', [80, 100, 120, 140, 150]],
    ['느티나무', '심은', '높아진다고', 1, 'cm', '년', [120, 150, 180, 200]],
    ['포플러 나무', '심은', '자란다고', 1, 'cm', '년', [140, 150, 160, 180, 200]],
    ['수초', '어항에 심은', '길어진다고', 1, 'cm', '일', [12, 15, 18, 20, 24]],
    ['완두콩 덩굴', '지지대를 세운', '자란다고', 1, 'cm', '일', [15, 20, 24, 30, 35]],
    ['종유석', '생성되기 시작한', '길어진다고', 1, 'mm', '년', [50, 60, 80, 100, 120]],
    ['석순', '자라기 시작한', '높아진다고', 1, 'mm', '년', [40, 60, 80, 90, 100]],
    ['산호초 기둥', '관측을 시작한', '자란다고', 1, 'mm', '개월', [80, 100, 120, 150, 180]],
    ['3D 프린터 조형물', '출력을 시작한', '높아진다고', 1, 'mm', '분', [10, 15, 20, 25, 30]],
    ['벽돌 담장', '쌓기 시작한', '높아진다고', 1, 'cm', '시간', [40, 50, 60, 80, 100]],
    ['모래시계 위쪽 모래기둥', '뒤집은', '낮아진다고', -1, 'mm', '분', [60, 80, 90, 100, 120]],
    ['석고 막대', '조각하기 시작한', '깎여서 짧아진다고', -1, 'cm', '분', [24, 30, 36, 40, 48]],
    ['목재 봉', '선반으로 깎기 시작한', '짧아진다고', -1, 'cm', '분', [30, 40, 45, 50, 60]],
    ['분필', '계속 사용한', '닳아서 짧아진다고', -1, 'mm', '시간', [60, 72, 80, 90, 100]]
  ];

  ;

  ;

  const SC_SPEED = [
    ['현수', '집', '할머니 집', '자동차를 타고', '시속', 'km', '시간', [160, 200, 240, 280, 300, 320, 360, 400], [60, 70, 80, 90, 100]],
    ['지민', '서울', '강릉', '고속버스를 타고', '시속', 'km', '시간', [180, 210, 240, 270, 300], [60, 75, 80, 90]],
    ['민재', '출발지', '목적지', '기차를 타고', '시속', 'km', '시간', [300, 360, 400, 440, 480, 500, 600, 700], [100, 110, 120, 150]],
    ['수빈', '집', '도서관', '자전거를 타고', '분속', 'm', '분', [1200, 1500, 1800, 2000, 2400, 3000], [150, 200, 240, 250, 300]],
    ['소현', '출발선', '결승점', '단축 마라톤 대회에서', '분속', 'm', '분', [3000, 4000, 5000, 6000, 8000, 10000], [160, 200, 250]],
    ['태풍', 'A 지점', 'B 지점', '북상하며', '시속', 'km', '시간', [400, 480, 512, 600, 640, 720, 800], [16, 20, 25, 30, 32, 36, 40]],
    ['여객선', '육지 항구', '섬 선착장', '바다 위를', '시속', 'km', '시간', [120, 150, 180, 200, 240], [30, 40, 45, 50, 60]],
    ['화물열차', 'A 역', 'B 역', '철로를 따라', '시속', 'km', '시간', [360, 400, 450, 540, 600, 700], [80, 90, 100, 110, 120]],
    ['드론', '기지', '관측 지점', '일정한 속력으로', '분속', 'm', '분', [2400, 3000, 3600, 4500, 6000], [300, 400, 450, 500, 600]],
    ['보행자', 'A 지점', 'B 지점', '걸어서', '분속', 'm', '분', [400, 500, 600, 720, 800, 900, 1000], [40, 50, 60, 80]],
    ['엘리베이터', '상층', '지면', '멈추지 않고 내려오며', '초속', 'm', '초', [45, 60, 72, 80, 90, 100, 120], [2, 3, 4, 5]],
    ['케이블카', '정상 역', '하부 역', '줄을 따라 내려오며', '초속', 'm', '초', [300, 400, 450, 600, 750, 900], [3, 4, 5, 6]],
    ['유람선', '상류 나루터', '하류 나루터', '강을 따라', '시속', 'km', '시간', [60, 80, 90, 100, 120], [15, 20, 25, 30]],
    ['전동 킥보드', '공원 입구', '전망대', '자전거 도로를 따라', '분속', 'm', '분', [1500, 2000, 2500, 3000, 3600], [200, 250, 300]],
    ['배달 로봇', '매장', '배달지', '보도를 따라', '분속', 'm', '분', [600, 750, 900, 1000, 1200], [50, 60, 75, 80, 100]],
    ['무인 탐사차', '착륙지', '분화구', '평원을 따라', '분속', 'm', '분', [300, 400, 480, 600, 720], [20, 24, 30, 40]],
    ['열기구', '이륙장', '착륙장', '바람을 타고', '시속', 'km', '시간', [48, 60, 72, 80, 96, 120], [12, 15, 16, 20, 24]],
    ['고속열차', '출발역', '종착역', '선로를 따라', '시속', 'km', '시간', [400, 450, 500, 600], [200, 225, 250, 300]],
    ['순찰차', '본부', '현장', '도로를 따라', '시속', 'km', '시간', [120, 150, 180, 210, 240], [60, 75, 90]],
    ['스쿠터', '마을 회관', '읍내', '국도를 따라', '시속', 'km', '시간', [60, 80, 90, 100, 120], [30, 40, 45, 50]],
    ['수영 선수', '출발대', '반환점', '수영장 레인을 따라', '초속', 'm', '초', [50, 60, 80, 100], [1, 2]],
    ['인라인 스케이터', '출발점', '도착점', '트랙을 따라', '분속', 'm', '분', [1800, 2400, 3000, 3600], [200, 240, 300]],
    ['산악 열차', '산기슭 역', '중턱 역', '궤도를 따라', '시속', 'km', '시간', [36, 45, 54, 60, 72], [12, 15, 18, 20]],
    ['모노레일', '제1역', '제2역', '레일을 따라', '분속', 'm', '분', [1200, 1600, 2000, 2400], [160, 200, 240, 300]],
    ['곤돌라', '출발 승강장', '도착 승강장', '와이어를 따라', '분속', 'm', '분', [1500, 1800, 2100, 2400], [150, 180, 200, 240]],
    ['자율주행 셔틀', '정류장 A', '정류장 B', '전용 차로를 따라', '시속', 'km', '시간', [80, 100, 120, 140, 160], [40, 50, 60, 70]],
    ['화물선', 'A 항구', 'B 항구', '항로를 따라', '시속', 'km', '시간', [240, 300, 360, 400, 480], [24, 30, 36, 40]],
    ['경비행기', 'A 비행장', 'B 비행장', '항로를 따라', '시속', 'km', '시간', [360, 450, 540, 600, 720], [150, 180, 200, 240]],
    ['장거리 주자', '출발 지점', '골인 지점', '코스를 따라', '분속', 'm', '분', [4000, 5000, 6000, 7500], [200, 250, 300]],
    ['트랙터', '농장', '창고', '농로를 따라', '시속', 'km', '시간', [30, 36, 40, 45, 60], [10, 12, 15, 20]],
    ['자전거 여행자', '숙소', '해변', '해안 도로를 따라', '시속', 'km', '시간', [45, 60, 75, 80, 90], [15, 20, 25, 30]],
    ['도보 여행자', '쉼터', '정상 대피소', '탐방로를 따라', '분속', 'm', '분', [900, 1000, 1200, 1500, 1800], [45, 50, 60, 75]]
  ];

  ;


  ;


  ;


  ;


  ;


  ;


  T.push({
    id: 'm2linfunc2b06',
    gen(R) {
      const sc = R.pick(SC_LEN);
      const mode = R.int(0, 2);
      const L0 = R.pick(sc[6]);
      const sign = sc[3];
      const lUnit = sc[4], tUnit = sc[5];

      if (mode === 0 && sign === -1) {

        const mD = R.pick([2, 3, 4, 5, 6]);
        const T = L0 * mD;
        const ch = makeEqChoices(R, -1, mD, L0, 1);
        const ansEq = eqStr(-1, mD, L0, 1);
        return {
          scene: sc[0],
          question: '길이가 $' + L0 + '$' + lUnit + '인 ' + sc[0] + '에 ' + sc[1] + ' 지 $' + T + '$' + tUnit + ' 후에 모두 닳아 없어진다고 합니다. ' + sc[1] + ' 지 $x$' + tUnit + ' 후의 남은 길이를 $y$' + lUnit + '라 할 때, $x$와 $y$ 사이의 관계식을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '$1$' + tUnit + '마다 $\\frac{' + L0 + '}{' + T + '}=' + H.frac(1, mD) + '$' + lUnit + '씩 줄어들므로 $x$와 $y$ 사이의 관계식은 ' + ansEq + '이다.'
        };
      }


      const dt = tUnit === '분' ? R.pick([10, 15, 20, 30, 40]) : 1;
      const ratePerUnit = tUnit === '분' ? R.pick([0.2, 0.25, 0.4, 0.5]) : R.pick([5, 10, 12, 15, 20]);
      const dl = Number((dt * ratePerUnit).toFixed(2));
      const steps = R.int(2, 6);
      const tVal = dt * steps;
      if (sign < 0 && dl * steps >= L0) {

      }
      const safeL0 = sign < 0 ? Math.max(L0, dl * steps + R.pick([4, 6, 8, 10, 12])) : L0;
      const finalL = Number((safeL0 + sign * dl * steps).toFixed(2));
      const sgn = sign < 0 ? '-' : '';
      const dtText = dt === 1 ? '$1$' + tUnit + '마다' : '$' + dt + '$' + tUnit + '마다';

      if (mode === 1) {
        return {
          scene: sc[0],
          question: '처음 길이가 $' + safeL0 + '$' + lUnit + '인 ' + sc[0] + H.josa(sc[0], '은는') + ' ' + sc[1] + ' 뒤 ' + dtText + ' $' + dl + '$' + lUnit + '씩 ' + sc[2] + ' 합니다. 이 ' + sc[0] + '의 길이가 $' + finalL + '$' + lUnit + '가 되는 것은 ' + sc[1] + ' 지 몇 ' + tUnit + ' 후인지 구하세요.',
          answer: tVal,
          solution: '$x$' + tUnit + ' 후의 길이를 $y$' + lUnit + '라 하면 $1$' + tUnit + '마다 $' + ratePerUnit + '$' + lUnit + '씩 변하므로 $y=' + sgn + ratePerUnit + 'x+' + safeL0 + '$이다. $y=' + finalL + '$' + H.josa(String(finalL), '을를') + ' 대입하면 $' + finalL + '=' + sgn + ratePerUnit + 'x+' + safeL0 + '$에서 $x=' + tVal + '$이다.'
        };
      } else {

        const useHour = (tUnit === '분' && tVal % 60 === 0 && R.int(0, 1) === 0);
        const askTimeText = useHour ? '$' + (tVal / 60) + '$시간' : '$' + tVal + '$' + tUnit;
        const convNote = useHour ? '$' + (tVal / 60) + '$시간은 $' + tVal + '$분이므로 ' : '';
        return {
          scene: sc[0],
          question: '처음 길이가 $' + safeL0 + '$' + lUnit + '인 ' + sc[0] + H.josa(sc[0], '은는') + ' ' + sc[1] + ' 뒤 ' + dtText + ' $' + dl + '$' + lUnit + '씩 ' + sc[2] + ' 합니다. ' + sc[1] + ' 지 ' + askTimeText + ' 후의 ' + sc[0] + '의 길이는 몇 ' + lUnit + '인지 구하세요.',
          answer: finalL,
          solution: '$x$' + tUnit + ' 후의 길이를 $y$' + lUnit + '라 하면 $y=' + sgn + ratePerUnit + 'x+' + safeL0 + '$이다. ' + convNote + '$x=' + tVal + '$' + H.josa(String(tVal), '을를') + ' 대입하면 $y=' + finalL + '$이다.'
        };
      }
    }
  });


  ;


  ;


  ;


  ;


  T.push({
    id: 'm2linfunc2b11',
    gen(R) {
      const sc = R.pick(SC_SPEED);
      const mode = R.int(0, 2);
      const v = R.pick(sc[8]);
      const dUnit = sc[5], tUnit = sc[6];

      if (mode === 0) {
        const tTotal = R.int(8, 32);
        const D = v * tTotal;
        return {
          scene: sc[0],
          question: sc[1] + '에서 $' + D + '$' + dUnit + ' 떨어진 ' + sc[2] + H.josa(sc[2], '을를') + ' 향해 ' + sc[0] + H.josa(sc[0], '이가') + ' ' + sc[4] + ' $' + v + '$' + dUnit + '의 속력으로 이동하고 있습니다. 출발한 지 $x$' + tUnit + ' 후에 ' + sc[2] + '까지 남은 거리를 $y$' + dUnit + '라 할 때, ' + sc[2] + '에 도착하는 데 걸리는 시간은 몇 ' + tUnit + '인지 구하세요.',
          answer: tTotal,
          solution: '남은 거리는 $y=-' + v + 'x+' + D + '$이다. 도착할 때에는 $y=0$이므로 $0=-' + v + 'x+' + D + '$에서 $x=' + tTotal + '$이다.'
        };
      }
      if (mode === 1) {
        const tMove = R.int(5, 25);
        const tRem = R.int(2, 12);
        const D = v * (tMove + tRem);
        const remD = v * tRem;

        const useKm = (dUnit === 'm' && D % 1000 === 0 && remD % 100 === 0 && R.int(0, 1) === 0);
        const dText = useKm ? '$' + (D / 1000) + '$km' : '$' + D + '$' + dUnit;
        const remText = useKm ? '$' + (remD / 1000) + '$km' : '$' + remD + '$' + dUnit;
        const convText = useKm ? (D / 1000) + 'km는 $' + D + '$m이고, ' + (remD / 1000) + 'km는 $' + remD + '$m이므로 ' : '';
        return {
          scene: sc[0],
          question: sc[0] + H.josa(sc[0], '은는') + ' 전체 거리가 ' + dText + '인 구간을 ' + sc[4] + ' $' + v + '$' + dUnit + '의 속력으로 이동하고 있습니다. ' + sc[2] + '까지 남은 거리가 ' + remText + '가 되는 것은 출발한 지 몇 ' + tUnit + ' 후인지 구하세요.',
          answer: tMove,
          solution: convText + '$x$' + tUnit + ' 후의 남은 거리를 $y$' + dUnit + '라 하면 $y=-' + v + 'x+' + D + '$이다. $y=' + remD + '$' + H.josa(String(remD), '을를') + ' 대입하면 $' + remD + '=-' + v + 'x+' + D + '$에서 $x=' + tMove + '$이다.'
        };
      }
      const tMove = R.int(3, 12);
      const remD = R.int(2, 10) * (v >= 50 ? 20 : 5);
      const D = v * tMove + remD;
      return {
        scene: sc[0],
        question: sc[0] + H.josa(sc[0], '은는') + ' ' + sc[4] + ' $' + v + '$' + dUnit + '의 속력으로 $' + D + '$' + dUnit + ' 떨어진 ' + sc[2] + '까지 가려고 합니다. 출발한 지 $' + tMove + '$' + tUnit + ' 후에 ' + sc[2] + '까지 남은 거리는 몇 ' + dUnit + '인지 구하세요.',
        answer: remD,
        solution: '$x$' + tUnit + ' 후의 남은 거리를 $y$' + dUnit + '라 하면 $y=-' + v + 'x+' + D + '$이다. $x=' + tMove + '$' + H.josa(String(tMove), '을를') + ' 대입하면 $y=' + remD + '$이다.'
      };
    }
  });


  ;


  ;


  ;

  return {
    unit: 'm2_linfunc2',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2linfunc2b06","m2linfunc2b11"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

