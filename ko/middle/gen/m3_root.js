(()=>{})();

(function (REGISTER, H) {

(function (REGISTER0, H0) {
const J = (x, p) => { try { return H0.josa(x, p); } catch (e) { return p; } };
const H = Object.assign({}, H0, { josa: J, m: (x, p) => '$' + x + '$' + (p ? J(x, p) : '') });
const TX_RAW = (s) => typeof s !== 'string' ? s : s.replace(/\$\$/g, '$').replace(/\\[;,]/g, ' ').replace(/(건우|윤서|진수|병호|민호|시우|지수|연우|서아|윤아|수아|지호|준우|은서|예서|태호|민서|현우|재호|승우|지우|서우|민지)이(?=가|네|는|의)/g, '$1').replace(/ \/\/ /g, ' \\parallel ').replace(/\\therefore\s*/g, '').replace(/\\(max|min)/g, '\\mathrm{$1}');
const fixReportedKoreanText = (s) => typeof s !== 'string' ? s : s.replace(/(?<![0-9])1([a-z])(?=[^a-zA-Z0-9]|$)/g, '$1');
const TX = (s) => fixReportedKoreanText(TX_RAW(s));
const SP = (q) => typeof q !== 'string' ? q : q.split(String.fromCharCode(92,32)).join(' ').replace(new RegExp(String.fromCharCode(92,92)+'(times|div|le|ge|pm|angle|triangle)(?=[a-su-zA-Z0-9]{1}(?![a-z]))','g'), String.fromCharCode(92)+'$1 ');
const END = (q) => typeof q !== 'string' ? q : q.replace(/(나타내|써넣으|고치)세요/g, (m, v) => v === '써넣으' ? m : v === '고치' ? '고쳐 보세요' : '나타내어 보세요').replace(/푸세요/g, '풀어 보세요');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = SP(END(TX(r.question))); r.solution = SP(r.solution); if (r.choices) r.choices = r.choices.map(SP); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(c => TX(typeof c === 'string' && !c.includes('$') && new RegExp(String.fromCharCode(92,92)+'(frac|sqrt|times|overline|angle|pi)').test(c) && !/[가-힣]/.test(c) ? '$' + c + '$' : c)); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); const I = r.figure && r.figure.input; if (I) { const same = (x, y) => x !== undefined && x === y; if ([...[].concat(I.dims || []), ...[].concat(I.ticks || []), ...[].concat(I.segments || [])].some(d => same(d.from, d.to) || same(d[0], d[1])) || [].concat(I.angles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2)) || [].concat(I.rightAngles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2))) throw new Error('점 이름 겹침'); const L = (I.pointLabels || []).map(x => typeof x === 'string' ? x : x.point); if (I.points && new Set(L).size !== L.length) throw new Error('점 이름 겹침'); } if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];

  ;

  T.push({
    id: 'x17m3root02',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const a = R.int(2, 13);
        const b = R.int(2, 9);
        const b2 = b * b, b4 = b2 * b2;
        const formA = R.int(0, 1) === 0 ? `${a}^{2}` : `(-${a})^{2}`;
        const askSum = R.int(0, 1) === 0;
        const ans = askSum ? a + b : a - b;
        return {
          question: `$${formA}$의 양의 제곱근을 $A$, $\\sqrt{${b4}}$의 음의 제곱근을 $B$라 할 때, $A${askSum ? '-B' : '+B'}$의 값을 구하세요.`,
          answer: ans,
          solution: `$${formA}=${a * a}$의 양의 제곱근은 $A=${a}$이고, $\\sqrt{${b4}}=${b2}$의 음의 제곱근은 $B=-${b}$이다. 따라서 $A${askSum ? '-B' : '+B'}=${a}${askSum ? `-(-${b})` : `+(-${b})`}=${ans}$이다.`
        };
      } else if (mode === 1) {
        const sub = R.int(0, 2);
        let expr, val, ans, wList, desc;
        if (sub === 0) {
          const k = R.int(2, 9);
          const k2 = k * k, k4 = k2 * k2;
          const sign = R.pick(['양의 ', '음의 ', '']);
          expr = `\\sqrt{${k4}}`;
          val = k2;
          ans = sign === '양의 ' ? `$${k}$` : sign === '음의 ' ? `$-${k}$` : `$\\pm ${k}$`;
          wList = [`$${k}$`, `$-${k}$`, `$\\pm ${k}$`, `$${k2}$`, `$-${k2}$`, `$\\pm ${k2}$`, `$\\sqrt{${k}}$`, `$\\pm \\sqrt{${k}}$`];
          desc = `$\\sqrt{${k4}}=${k2}$이므로 ${k2}의 ${sign}제곱근은 ${ans}이다.`;
        } else if (sub === 1) {
          const k = R.int(2, 15);
          const isNeg = R.int(0, 1) === 0;
          const sign = R.pick(['양의 ', '음의 ', '']);
          expr = isNeg ? `(-${k})^{2}` : `${k}^{2}`;
          val = k * k;
          ans = sign === '양의 ' ? `$${k}$` : sign === '음의 ' ? `$-${k}$` : `$\\pm ${k}$`;
          wList = [`$${k}$`, `$-${k}$`, `$\\pm ${k}$`, `$${val}$`, `$-${val}$`, `$\\pm ${val}$`, `$\\sqrt{${k}}$`];
          desc = `$${expr}=${val}$이므로 ${val}의 ${sign}제곱근은 ${ans}이다.`;
        } else {
          const k = R.pick([1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13]);
          const d = (k / 10).toFixed(1);
          const d2 = (k * k / 100).toFixed(2);
          const sign = R.pick(['양의 ', '음의 ', '']);
          expr = `(-${d})^{2}`;
          ans = sign === '양의 ' ? `$${d}$` : sign === '음의 ' ? `$-${d}$` : `$\\pm ${d}$`;
          wList = [`$${d}$`, `$-${d}$`, `$\\pm ${d}$`, `$${d2}$`, `$-${d2}$`, `$\\pm ${d2}$`, `$\\pm ${(k / 100).toFixed(2)}$`];
          const signWord = sign === '양의 ' ? '양의 제곱근' : sign === '음의 ' ? '음의 제곱근' : '제곱근';
          const ch = H.choices(R, ans, wList);
          return {
            question: `$${expr}$의 ${H.m(signWord, '을를')} 구하세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `$${expr}=${d2}$이므로 $${d2}$의 ${signWord}은 ${ans}이다.`
          };
        }
        const signWord = expr.includes('\\sqrt') || expr.includes('^') ? (ans.startsWith('$\\pm') ? '제곱근' : ans.startsWith('$-') ? '음의 제곱근' : '양의 제곱근') : '제곱근';
        const ch = H.choices(R, ans, wList);
        return {
          question: `$${expr}$의 ${signWord}을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: desc
        };
      } else {
        const a = R.int(2, 9);
        const b = R.int(2, 9);
        const a4 = a * a * a * a;
        const b2 = b * b;
        const k = R.int(2, 5);
        const ans = k * a + b;
        return {
          question: `$\\sqrt{${a4}}$의 양의 제곱근을 $x$, $(-\\sqrt{${b2}})^{2}$의 음의 제곱근을 $y$라 할 때, $${k}x-y$의 값을 구하세요.`,
          answer: ans,
          solution: `$\\sqrt{${a4}}=${a * a}$의 양의 제곱근은 $x=${a}$이고, $(-\\sqrt{${b2}})^{2}=${b2}$의 음의 제곱근은 $y=-${b}$이다. 따라서 $${k}x-y=${k}\\times ${a}-(-${b})=${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'x17m3root03',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const nsq = [2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 19, 21, 23, 26, 29, 31, 35, 37, 42];
        const a = R.pick(nsq);
        const sub = R.int(0, 3);
        let qText, ans, sol;
        if (sub === 0) {
          const v = R.pick(['x', 'a']);
          qText = `$${v}^{2}=${a}$${H.josa(String(a), '을를')} 만족시키는 $${v}$의 값을 고르세요.`;
          ans = `$\\pm \\sqrt{${a}}$`;
          sol = `제곱하여 $${a}$${H.josa(String(a), '이가')} 되는 수는 $${a}$의 제곱근이므로 $${v}=\\pm \\sqrt{${a}}$이다.`;
        } else if (sub === 1) {
          qText = `제곱하여 $${a}$${H.josa(String(a), '이가')} 되는 수를 고르세요.`;
          ans = `$\\pm \\sqrt{${a}}$`;
          sol = `제곱하여 $${a}$${H.josa(String(a), '이가')} 되는 수는 $${a}$의 제곱근이므로 $\\pm \\sqrt{${a}}$이다.`;
        } else if (sub === 2) {
          qText = `$${a}$의 양의 제곱근을 고르세요.`;
          ans = `$\\sqrt{${a}}$`;
          sol = `$${a}$의 양의 제곱근은 $\\sqrt{${a}}$이다.`;
        } else {
          qText = `$${a}$의 음의 제곱근을 고르세요.`;
          ans = `$-\\sqrt{${a}}$`;
          sol = `$${a}$의 음의 제곱근은 $-\\sqrt{${a}}$이다.`;
        }
        const wList = [`$\\sqrt{${a}}$`, `$-\\sqrt{${a}}$`, `$\\pm \\sqrt{${a}}$`, `$${a}$`, `$-${a}$`, `$\\pm ${a}$`, `$${a * a}$`];
        const ch = H.choices(R, ans, wList);
        return { question: qText, choices: ch.choices, answer: ch.answer, solution: sol };
      } else if (mode === 1) {
        const isDec = R.int(0, 1) === 0;
        if (isDec) {
          const k = R.pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15]);
          const d = k / 10;
          const d2 = Number((k * k / 100).toFixed(2));
          const isPos = R.int(0, 1) === 0;
          if (isPos) {
            return {
              question: `$${d2}$의 양의 제곱근을 구하세요.`,
              answer: d,
              solution: `$${d}^{2}=${d2}$이므로 $${d2}$의 양의 제곱근은 $${d}$이다.`
            };
          } else {
            return {
              question: `$${d2}$의 음의 제곱근을 구하세요.`,
              answer: -d,
              solution: `$(-${d})^{2}=${d2}$이므로 $${d2}$의 음의 제곱근은 $-${d}$이다.`
            };
          }
        } else {
          const k = R.int(2, 16);
          const k2 = k * k;
          const c = R.int(2, 12);
          return {
            question: `제곱하여 $${k2}$${H.josa(String(k2), '이가')} 되는 양수를 $a$, $${c * c}$의 음의 제곱근을 $b$라 할 때, $a-b$의 값을 구하세요.`,
            answer: k + c,
            solution: `제곱하여 $${k2}$${H.josa(String(k2), '이가')} 되는 양수는 $a=${k}$이고, $${c * c}$의 음의 제곱근은 $b=-${c}$이다. 따라서 $a-b=${k}-(-${c})=${k + c}$이다.`
          };
        }
      } else {
        const dList = [3, 5, 6, 7, 8, 11, 12, 13, 14, 15, 17, 19, 21];
        const k = R.pick(dList);
        const dec = (k / 10).toFixed(1);
        const sub = R.int(0, 2);
        const ans = sub === 0 ? `$\\pm \\sqrt{${dec}}$` : sub === 1 ? `$\\sqrt{${dec}}$` : `$-\\sqrt{${dec}}$`;
        const word = sub === 0 ? '제곱근' : sub === 1 ? '양의 제곱근' : '음의 제곱근';
        const wList = [`$\\sqrt{${dec}}$`, `$-\\sqrt{${dec}}$`, `$\\pm \\sqrt{${dec}}$`, `$${dec}$`, `$-${dec}$`, `$\\pm ${dec}$`, `$\\sqrt{${(k * k / 100).toFixed(2)}}$`];
        const ch = H.choices(R, ans, wList);
        return {
          question: `$${dec}$의 ${word}을 근호를 사용하여 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${dec}$의 ${word}은 ${ans}이다.`
        };
      }
    }
  });

  T.push({
    id: 'x17m3root04',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const p = R.int(2, 13), q = R.int(2, 13);
        if (H.gcd(p, q) !== 1) return this.gen(R);
        const p2 = p * p, q2 = q * q;
        const sType = R.int(0, 2);
        const prefix = sType === 0 ? '' : sType === 1 ? '-' : '\\pm ';
        const expr = `${prefix}\\sqrt{\\frac{${p2}}{${q2}}}`;
        const ans = `$${prefix}\\frac{${p}}{${q}}$`;
        const wrongs = [
          `$\\frac{${p}}{${q}}$`, `$-\\frac{${p}}{${q}}$`, `$\\pm \\frac{${p}}{${q}}$`,
          `$\\frac{${p2}}{${q2}}$`, `$-\\frac{${p2}}{${q2}}$`, `$\\pm \\frac{${p2}}{${q2}}$`,
          `$${prefix}\\frac{${q}}{${p}}$`
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `${H.m(expr, '을를')} 근호를 사용하지 않고 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\frac{${p2}}{${q2}}=\\left(\\frac{${p}}{${q}}\\right)^{2}$이므로 $${expr}=${prefix}\\frac{${p}}{${q}}$이다.`
        };
      } else if (mode === 1) {
        const k = R.pick([2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16]);
        const d = Number((k / 10).toFixed(1));
        const d2 = (k * k / 100).toFixed(2);
        const isNeg = R.int(0, 1) === 0;
        const expr = isNeg ? `-\\sqrt{${d2}}` : `\\sqrt{${d2}}`;
        const ans = isNeg ? -d : d;
        return {
          question: `${H.m(expr, '을를')} 근호를 사용하지 않고 나타낸 값을 구하세요.`,
          answer: ans,
          solution: `$${d2}=${d}^{2}$이므로 $${expr}=${ans}$이다.`
        };
      } else {
        const p = R.int(2, 11), q = R.int(2, 11);
        if (H.gcd(p, q) !== 1) return this.gen(R);
        const p2 = p * p, q2 = q * q;
        const isAdd = R.int(0, 1) === 0;
        const ans = isAdd ? p + q : q - p;
        const ask = isAdd ? 'b+a' : 'a-b';
        return {
          question: `$-\\sqrt{\\frac{${p2}}{${q2}}}$${H.josa(String(q2), '을를')} 근호를 사용하지 않고 나타내면 $-\\frac{b}{a}$일 때, 서로소인 두 자연수 $a$, $b$에 대하여 $${ask}$의 값을 구하세요.`,
          answer: ans,
          solution: `$-\\sqrt{\\frac{${p2}}{${q2}}}=-\\frac{${p}}{${q}}$이므로 $a=${q}$, $b=${p}$이다. 따라서 $${ask}=${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'x17m3root05',
    gen(R) {
      const nsq = [2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 19, 21, 23];
      ;
      const makeRat = () => {
        const t = R.int(0, 4);
        if (t === 0) {
          const k = R.int(2, 10), c = R.int(1, 9);
          return { tex: `\\sqrt{${k * k}}-${c}`, val: `$\\sqrt{${k * k}}-${c}=${k - c}$` };
        } else if (t === 1) {
          const p = R.int(1, 9), q = R.int(2, 10);
          return { tex: `-\\sqrt{\\frac{${p * p}}{${q * q}}}`, val: `$-\\sqrt{\\frac{${p * p}}{${q * q}}}=-\\frac{${p}}{${q}}$` };
        } else if (t === 2) {
          const k = R.int(1, 9);
          const d2 = (k * k / 100).toFixed(2);
          return { tex: `\\sqrt{${d2}}`, val: `$\\sqrt{${d2}}=${(k / 10).toFixed(1)}$` };
        } else if (t === 3) {
          const a = R.int(1, 9), b = R.int(2, 9);
          return { tex: `-\\frac{${a}}{${b}}`, val: `$-\\frac{${a}}{${b}}$` };
        } else {
          const k = R.int(2, 10), c = R.int(1, 9);
          return { tex: `${c}+\\sqrt{${k * k}}`, val: `$${c}+\\sqrt{${k * k}}=${c + k}$` };
        }
      };
      const makeIrr = () => {
        const t = R.int(0, 3);
        if (t === 0) {
          const m = R.pick(nsq);
          return { tex: `\\sqrt{${m}}`, val: `$\\sqrt{${m}}$` };
        } else if (t === 1) {
          const k = R.pick([1, 2, 3, 4, 5, 6, 7, 8, 9]);
          return { tex: `\\sqrt{0.${k}}`, val: `$\\sqrt{0.${k}}=\\sqrt{\\frac{${k}}{10}}$` };
        } else if (t === 2) {
          const m = R.pick(nsq);
          const q = R.int(2, 7);
          return { tex: `-\\sqrt{\\frac{${m}}{${q * q}}}`, val: `$-\\sqrt{\\frac{${m}}{${q * q}}}=-\\frac{\\sqrt{${m}}}{${q}}$` };
        } else {
          const m = R.pick(nsq), c = R.int(1, 5);
          return { tex: `\\sqrt{${m}}-${c}`, val: `$\\sqrt{${m}}-${c}$` };
        }
      };

      const mode = R.int(0, 1);
      if (mode === 0) {
        const wantRight = R.int(0, 1) === 0;
        const stmts = [];
        const usedTex = new Set();
        const addStmt = (isTrue) => {
          for (let loop = 0; loop < 20; loop++) {
            const isRatObj = R.int(0, 1) === 0;
            const obj = isRatObj ? makeRat() : makeIrr();
            if (usedTex.has(obj.tex)) continue;
            usedTex.add(obj.tex);
            const claimRat = isTrue ? isRatObj : !isRatObj;
            const claimWord = claimRat ? '유리수' : '무리수';
            const realWord = isRatObj ? '유리수' : '무리수';
            stmts.push({
              text: `${H.m(obj.tex, '은는')} ${claimWord}이다.`,
              explain: `${obj.val}이므로 ${realWord}이다.`,
              isTrue
            });
            break;
          }
        };
        addStmt(wantRight);
        for (let i = 0; i < 4; i++) addStmt(!wantRight);
        const correct = stmts[0];
        const wrongs = stmts.slice(1);
        const ch = H.choices(R, correct.text, wrongs.map(w => w.text));
        return {
          question: `다음 설명 중 ${wantRight ? '옳은' : '옳지 않은'} 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${correct.explain} 따라서 「${correct.text}」라는 설명은 ${wantRight ? '옳다' : '옳지 않다'}.`
        };
      } else {
        const nR = R.int(1, 4);
        const nI = 6 - nR;
        const listR = [], listI = [];
        const used = new Set();
        while (listR.length < nR) {
          const o = makeRat();
          if (!used.has(o.tex)) { used.add(o.tex); listR.push(o); }
        }
        while (listI.length < nI) {
          const o = makeIrr();
          if (!used.has(o.tex)) { used.add(o.tex); listI.push(o); }
        }
        const all = R.shuffle([...listR, ...listI]);
        const askRat = R.int(0, 1) === 0;
        const target = askRat ? listR : listI;
        const tWord = askRat ? '유리수' : '무리수';
        return {
          question: `다음 수 중에서 ${tWord}의 개수를 구하세요.\n${all.map(x => `$${x.tex}$`).join(', ')}`,
          answer: target.length,
          solution: `${tWord}는 ${target.map(x => x.val).join(', ')}의 $${target.length}$개이다.`
        };
      }
    }
  });

  ;

  T.push({
    id: 'x17m3root07',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const p = R.int(2, 13), q = R.int(3, 15);
        if (H.gcd(p, q) !== 1) return this.gen(R);
        const f = `\\frac{${p}}{${q}}`;
        const sub = R.int(0, 3);
        let expr, isNeg;
        if (sub === 0) { expr = `\\left(\\sqrt{${f}}\\right)^{2}`; isNeg = false; }
        else if (sub === 1) { expr = `-\\left(\\sqrt{${f}}\\right)^{2}`; isNeg = true; }
        else if (sub === 2) { expr = `-\\left(-\\sqrt{${f}}\\right)^{2}`; isNeg = true; }
        else { expr = `\\sqrt{\\left(-${f}\\right)^{2}}`; isNeg = false; }
        const ans = isNeg ? `$-${f}$` : `$${f}$`;
        const wrongs = [
          `$${f}$`, `$-${f}$`, `$\\pm ${f}$`,
          `$\\frac{${p * p}}{${q * q}}$`, `$-\\frac{${p * p}}{${q * q}}$`,
          `$\\frac{${q}}{${p}}$`, `$-\\frac{${q}}{${p}}$`
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `${H.m(expr, '을를')} 근호를 사용하지 않고 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `제곱근의 성질에 의하여 $${expr}=${isNeg ? '-' : ''}${f}$이다.`
        };
      } else if (mode === 1) {
        const isDec = R.int(0, 1) === 0;
        if (isDec) {
          const k = R.pick([2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 25, 35]);
          const d = Number((k / 10).toFixed(1));
          const sub = R.int(0, 3);
          let expr, ans;
          if (sub === 0) { expr = `\\sqrt{${d}^{2}}`; ans = d; }
          else if (sub === 1) { expr = `-\\sqrt{(-${d})^{2}}`; ans = -d; }
          else if (sub === 2) { expr = `\\sqrt{(-${d})^{2}}`; ans = d; }
          else { expr = `-(-\\sqrt{${d}})^{2}`; ans = -d; }
          return {
            question: `${H.m(expr, '을를')} 근호를 사용하지 않고 나타낸 값을 구하세요.`,
            answer: ans,
            solution: `제곱근의 성질에 의하여 $${expr}=${ans}$이다.`
          };
        } else {
          const n = R.int(5, 35);
          const sub = R.int(0, 3);
          let expr, ans;
          if (sub === 0) { expr = `-(-\\sqrt{${n}})^{2}`; ans = -n; }
          else if (sub === 1) { expr = `\\sqrt{${n}^{2}}`; ans = n; }
          else if (sub === 2) { expr = `-\\sqrt{(-${n})^{2}}`; ans = -n; }
          else { expr = `(-\\sqrt{${n}})^{2}`; ans = n; }
          return {
            question: `${H.m(expr, '을를')} 근호를 사용하지 않고 나타낸 값을 구하세요.`,
            answer: ans,
            solution: `제곱근의 성질에 의하여 $${expr}=${ans}$이다.`
          };
        }
      } else {
        const vals = R.sample([2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], 5);
        const items = vals.map((v, idx) => {
          const isWrong = idx === 0;
          const t = R.int(0, 3);
          let lhs, rhsRight, rhsWrong;
          if (t === 0) { lhs = `-(-\\sqrt{${v}})^{2}`; rhsRight = `-${v}`; rhsWrong = `${v}`; }
          else if (t === 1) { lhs = `\\sqrt{(-${v})^{2}}`; rhsRight = `${v}`; rhsWrong = `-${v}`; }
          else if (t === 2) { lhs = `-\\sqrt{(-${v})^{2}}`; rhsRight = `-${v}`; rhsWrong = `${v}`; }
          else { lhs = `(-\\sqrt{${v}})^{2}`; rhsRight = `${v}`; rhsWrong = `-${v}`; }
          return {
            tex: `$${lhs}=${isWrong ? rhsWrong : rhsRight}$`,
            sol: `$${lhs}=${rhsRight}$`
          };
        });
        const ch = H.choices(R, items[0].tex, items.slice(1).map(x => x.tex));
        return {
          question: `다음 중 옳지 않은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${items[0].sol}이므로 ${items[0].tex}은 옳지 않다.`
        };
      }
    }
  });

  ;

  return {
    unit: 'm3_root',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["x17m3root02","x17m3root03","x17m3root04","x17m3root05","x17m3root07"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  ;

  T.push({
    id: 'x24m3root05',
    gen(R) {
      const pairs = [[1, 1], [1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [1, 4], [2, 2]];
      const [w, h] = R.pick(pairs);
      const d2 = w * w + h * h;
      const a = R.int(-4, 5);
      const mode = R.int(1, 3);
      if (mode === 1) {
        const dir = R.pick(['오른쪽', '왼쪽']);
        const sign = dir === '오른쪽' ? '+' : '-';
        const opp = dir === '오른쪽' ? '-' : '+';
        const corr = a === 0 ? `$${sign === '+' ? '' : '-'}\\sqrt{${d2}}$` : `$${a}${sign}\\sqrt{${d2}}$`;
        const wrongs = [
          a === 0 ? `$${opp === '+' ? '' : '-'}\\sqrt{${d2}}$` : `$${a}${opp}\\sqrt{${d2}}$`,
          `$${a + 1}${sign}\\sqrt{${d2}}$`,
          `$${a - 1}${sign}\\sqrt{${d2}}$`,
          `$${a}${sign}\\sqrt{${d2 + 1}}$`,
          `$${a}${opp}\\sqrt{${d2 + 1}}$`,
          `$${a + 2}${sign}\\sqrt{${d2}}$`
        ];
        const ch = H.choices(R, corr, wrongs);
        return {
          question: `수직선 위의 점 $A(${a})$를 한 꼭짓점으로 하고 밑변의 길이가 $${w}$, 높이가 $${h}$인 직각삼각형 $ABC$에서 빗변 $AC$의 길이와 선분 $AP$의 길이가 같도록 점 $A$의 ${dir}에 수직선 위의 점 $P$를 잡을 때, 점 $P$에 대응하는 수를 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `직각삼각형 $ABC$의 빗변 $AC$의 길이는 $\\sqrt{${w}^{2}+${h}^{2}}=\\sqrt{${d2}}$이다. 점 $P$는 점 $A(${a})$에서 ${dir}으로 $\\sqrt{${d2}}$만큼 떨어진 점이므로 대응하는 수는 ${corr}$이다.`
        };
      } else if (mode === 2) {
        const ask = R.pick(['합', '곱', '중점']);
        if (ask === '합') {
          const ans = 2 * a;
          return {
            question: `밑변의 길이가 $${w}$, 높이가 $${h}$인 직각삼각형의 빗변의 길이를 반지름으로 하고 수직선 위의 점 $A(${a})$를 중심으로 하는 원이 수직선과 만나는 두 점을 $P$, $Q$라 할 때, 두 점 $P$, $Q$에 대응하는 두 수의 합을 구하세요.`,
            answer: ans,
            solution: `직각삼각형의 빗변의 길이는 $\\sqrt{${w}^{2}+${h}^{2}}=\\sqrt{${d2}}$이므로 두 점 $P$, $Q$에 대응하는 수는 각각 $${a}-\\sqrt{${d2}}$, $${a}+\\sqrt{${d2}}$이다. 따라서 두 수의 합은 $(${a}-\\sqrt{${d2}})+(${a}+\\sqrt{${d2}})=${ans}$이다.`
          };
        } else if (ask === '곱') {
          const ans = a * a - d2;
          return {
            question: `밑변의 길이가 $${w}$, 높이가 $${h}$인 직각삼각형의 빗변의 길이를 반지름으로 하고 수직선 위의 점 $A(${a})$를 중심으로 하는 원이 수직선과 만나는 두 점에 대응하는 수를 각각 $p$, $q$ ($p < q$)라 할 때, $p+q+d^{2}$의 값을 구하세요. (단, $d=\\overline{AP}$이다.)`,
            answer: 2 * a + d2,
            solution: `반지름의 길이 $d=\\sqrt{${w}^{2}+${h}^{2}}=\\sqrt{${d2}}$이므로 $d^{2}=${d2}$이고, $p=${a}-\\sqrt{${d2}}$, $q=${a}+\\sqrt{${d2}}$에서 $p+q=${2 * a}$이다. 따라서 $p+q+d^{2}=${2 * a}+${d2}=${2 * a + d2}$이다.`
          };
        } else {
          return {
            question: `수직선 위의 점 $A(${a})$를 중심으로 하고 밑변의 길이가 $${w}$, 높이가 $${h}$인 직각삼각형의 빗변의 길이를 반지름으로 하는 원이 수직선과 만나는 두 점을 각각 $P(${a}-\\sqrt{k})$, $Q(${a}+\\sqrt{k})$라 할 때, 자연수 $k$의 값을 구하세요.`,
            answer: d2,
            solution: `원의 반지름의 길이는 직각삼각형의 빗변의 길이인 $\\sqrt{${w}^{2}+${h}^{2}}=\\sqrt{${d2}}$와 같으므로 $k=${d2}$이다.`
          };
        }
      } else {
        const b = a + R.int(1, 3);
        const ans = a + b;
        return {
          question: `밑변과 높이의 길이가 각각 $${w}$, $${h}$인 합동인 두 직각삼각형을 이용하여 수직선 위의 점 $A(${a})$에서 왼쪽으로 빗변의 길이만큼 떨어진 점을 $P$, 점 $B(${b})$에서 오른쪽으로 빗변의 길이만큼 떨어진 점을 $Q$라 할 때, 두 점 $P$, $Q$에 대응하는 두 수의 합을 구하세요.`,
          answer: ans,
          solution: `직각삼각형의 빗변의 길이는 $\\sqrt{${w}^{2}+${h}^{2}}=\\sqrt{${d2}}$이므로 점 $P$에 대응하는 수는 $${a}-\\sqrt{${d2}}$, 점 $Q$에 대응하는 수는 $${b}+\\sqrt{${d2}}$이다. 따라서 두 수의 합은 $(${a}-\\sqrt{${d2}})+(${b}+\\sqrt{${d2}})=${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'x24m3root06',
    gen(R) {
      const mode = R.int(1, 4);
      if (mode === 1) {
        const a = R.int(2, 10);
        const b = R.int(2, 10);
        const c2 = a * a + b * b;
        return {
          question: `직각을 낀 두 변의 길이가 각각 $${a}$cm, $${b}$cm인 직각삼각형의 빗변의 길이를 $\\sqrt{k}$cm라 할 때, 자연수 $k$의 값을 구하세요.`,
          answer: c2,
          solution: `피타고라스 정리에 의해 (빗변의 길이)$^{2}=${a}^{2}+${b}^{2}=${c2}$이므로 빗변의 길이는 $\\sqrt{${c2}}$cm이다. 따라서 $k=${c2}$이다.`
        };
      } else if (mode === 2) {
        const a = R.int(2, 9);
        const c = R.int(a + 1, 14);
        const b2 = c * c - a * a;
        return {
          question: `빗변의 길이가 $${c}$cm이고 다른 한 변의 길이가 $${a}$cm인 직각삼각형에서 나머지 한 변의 길이를 $x$cm라 할 때, $x^{2}$의 값을 구하세요.`,
          answer: b2,
          solution: `피타고라스 정리에 의해 $${a}^{2}+x^{2}=${c}^{2}$이므로 $x^{2}=${c * c}-${a * a}=${b2}$이다.`
        };
      } else if (mode === 3) {
        let a = R.int(2, 9), b = R.int(2, 9);
        while (H. factor(a * a + b * b).every(([, e]) => e % 2 === 0)) { b = R.int(2, 9); }
        const c2 = a * a + b * b;
        const corr = `$\\sqrt{${c2}}$`;
        const diff = Math.abs(c - a) || 1;
        const d2 = Math.abs(b * b - a * a) || 3;
        const wrongs = [
          `$\\sqrt{${d2}}$`,
          `$\\sqrt{${a + b}}$`,
          `$\\sqrt{${c2 + 2}}$`,
          `$\\sqrt{${c2 - 1}}$`,
          `$${a + b}$`,
          `$\\sqrt{${c2 + 4}}$`
        ];
        const ch = H.choices(R, corr, wrongs);
        return {
          question: `직각을 낀 두 변의 길이가 각각 $${a}$cm, $${b}$cm인 직각삼각형에서 빗변의 길이가 $x$cm일 때, $x$의 값을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `피타고라스 정리에 의해 $x^{2}=${a}^{2}+${b}^{2}=${c2}$이고 $x>0$이므로 $x=\\sqrt{${c2}}$이다.`
        };
      } else {
        let a = R.int(2, 8), c = R.int(a + 2, 13);
        while (H.factor(c * c - a * a).every(([, e]) => e % 2 === 0)) { c = R.int(a + 1, 14); }
        const b2 = c * c - a * a;
        const corr = `$\\sqrt{${b2}}$`;
        const s2 = c * c + a * a;
        const wrongs = [
          `$\\sqrt{${s2}}$`,
          `$\\sqrt{${c - a}}$`,
          `$\\sqrt{${b2 + 2}}$`,
          `$\\sqrt{${b2 - 1}}$`,
          `$${c - a}$`,
          `$\\sqrt{${b2 + 5}}$`
        ];
        const ch = H.choices(R, corr, wrongs);
        return {
          question: `빗변의 길이가 $${c}$cm이고 한 변의 길이가 $${a}$cm인 직각삼각형에서 나머지 한 변의 길이가 $x$cm일 때, $x$의 값을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `피타고라스 정리에 의해 $${a}^{2}+x^{2}=${c}^{2}$에서 $x^{2}=${c * c}-${a * a}=${b2}$이고 $x>0$이므로 $x=\\sqrt{${b2}}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'x24m3root07',
    gen(R) {
      const mode = R.int(1, 4);
      if (mode === 1) {
        const a = R.int(1, 7);
        const b = a + R.int(1, 3);
        const c = R.int(-3, 5);
        const op1 = R.pick(['<', '\\le']);
        const op2 = R.pick(['<', '\\le']);
        const low = (op1 === '<' ? a * a + 1 : a * a) - c;
        const high = (op2 === '<' ? b * b - 1 : b * b) - c;
        const start = Math.max(1, low);
        const cnt = Math.max(0, high - start + 1);
        const inside = c === 0 ? 'x' : `x${H.sign(c)}`;
        const ask = R.pick(['cnt', 'maxmin']);
        if (ask === 'cnt' || cnt < 2) {
          return {
            question: `부등식 $${a} ${op1} \\sqrt{${inside}} ${op2} ${b}$를 만족시키는 자연수 $x$의 개수를 구하세요.`,
            answer: cnt,
            solution: `각 변이 양수이므로 제곱하면 $${a * a} ${op1} ${inside} ${op2} ${b * b}$에서 $${a * a - c} ${op1} x ${op2} ${b * b - c}$이다. 이를 만족시키는 자연수 $x$는 $${start}$부터 $${high}$까지이므로 모두 $${cnt}$개이다.`
          };
        } else {
          const ans = start + high;
          return {
            question: `부등식 $${a} ${op1} \\sqrt{${inside}} ${op2} ${b}$를 만족시키는 자연수 $x$의 최댓값과 최솟값의 합을 구하세요.`,
            answer: ans,
            solution: `각 변을 제곱하면 $${a * a} ${op1} ${inside} ${op2} ${b * b}$에서 $${a * a - c} ${op1} x ${op2} ${b * b - c}$이다. 따라서 자연수 $x$의 최솟값은 $${start}$, 최댓값은 $${high}$이므로 그 합은 $${ans}$이다.`
          };
        }
      } else if (mode === 2) {
        const a = R.int(1, 5);
        const b = a + R.int(2, 5);
        const k = R.pick([2, 3, 4, 5]);
        const op1 = R.pick(['<', '\\le']);
        const op2 = R.pick(['<', '\\le']);
        const minKx = op1 === '<' ? a * a + 1 : a * a;
        const maxKx = op2 === '<' ? b * b - 1 : b * b;
        const list = [];
        for (let x = 1; x <= maxKx; x++) {
          if (k * x >= minKx && k * x <= maxKx) list.push(x);
        }
        const cnt = list.length;
        return {
          question: `부등식 $-${b} ${op2} -\\sqrt{${k}x} ${op1} -${a}$를 만족시키는 자연수 $x$의 개수를 구하세요.`,
          answer: cnt,
          solution: `각 변에 $-1$을 곱하면 $${a} ${op1} \\sqrt{${k}x} ${op2} ${b}$이고 각 변을 제곱하면 $${a * a} ${op1} ${k}x ${op2} ${b * b}$이다. 이를 만족시키는 자연수 $x$는 ${list.map(v => `$${v}$`).join(', ')}이므로 모두 $${cnt}$개이다.`
        };
      } else if (mode === 3) {
        const k = R.int(3, 12);
        const op = R.pick(['<', '\\le']);
        const ans = op === '<' ? k * k - 1 : k * k;
        return {
          question: `부등식 $\\sqrt{x} ${op} ${k}$를 만족시키는 자연수 $x$의 개수를 구하세요.`,
          answer: ans,
          solution: `$x>0$이므로 양변을 제곱하면 $x ${op} ${k * k}$이다. 따라서 자연수 $x$는 $1$부터 $${ans}$까지 모두 $${ans}$개이다.`
        };
      } else {
        const a = R.int(1, 6);
        const b = a + R.int(1, 3);
        const cnt = (b * b - 1) - (a * a + 1) + 1;
        return {
          question: `자연수 $n$의 양의 제곱근이 $${a}$보다 크고 $${b}$보다 작을 때, 자연수 $n$의 개수를 구하세요.`,
          answer: cnt,
          solution: `조건에 의해 $${a} < \\sqrt{n} < ${b}$이므로 각 변을 제곱하면 $${a * a} < n < ${b * b}$이다. 따라서 자연수 $n$은 $${a * a + 1}$부터 $${b * b - 1}$까지 모두 $${cnt}$개이다.`
        };
      }
    }
  });

  T.push({
    id: 'x24m3root08',
    gen(R) {
      const mode = R.int(1, 4);
      if (mode === 1) {
        const k1 = R.int(2, 13);
        const k2 = R.int(2, 15);
        const e1 = R.pick([`${k1}^{2}`, `(-${k1})^{2}`]);
        const e2 = `\\sqrt{${k2 * k2 * k2 * k2}}`;
        const op = R.pick(['+', '-']);
        const ans = op === '+' ? k1 - k2 : k1 + k2;
        return {
          question: `$${e1}$의 양의 제곱근을 $a$, $${e2}$의 음의 제곱근을 $b$라 할 때, $a${op}b$의 값을 구하세요.`,
          answer: ans,
          solution: `$${e1}=${k1 * k1}$의 양의 제곱근은 $a=${k1}$이고, $${e2}=${k2 * k2}$의 음의 제곱근은 $b=-${k2}$이다. 따라서 $a${op}b=${k1}${op}(-${k2})=${ans}$이다.`
        };
      } else if (mode === 2) {
        const n = R.pick([1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14]);
        const d = n / 10;
        const d2 = (n * n) / 100;
        const sign = R.pick(['양', '음']);
        const expr = R.pick([`(-${d})^{2}`, `${d}^{2}`, `\\sqrt{${((n * n * n * n) / 10000).toFixed(4).replace(/0+$/, '')}}`]);
        const ans = sign === '양' ? d : -d;
        return {
          question: `$${expr}$의 ${sign}의 제곱근을 소수로 구하세요.`,
          answer: ans,
          solution: `$${expr}=${d2}$이므로 $${d2}$의 ${sign}의 제곱근은 $${ans}$이다.`
        };
      } else if (mode === 3) {
        const k = R.int(2, 16);
        const k2 = k * k;
        const which = R.pick(['양의 제곱근', '음의 제곱근', '제곱근']);
        const corr = which === '양의 제곱근' ? `$\\sqrt{${k}}$` : which === '음의 제곱근' ? `$-\\sqrt{${k}}$` : `$\\pm\\sqrt{${k}}$`;
        const wrongs = [
          `$${k}$`,
          `$-${k}$`,
          `$\\pm ${k}$`,
          `$\\sqrt{${k}}$`,
          `$-\\sqrt{${k}}$`,
          `$\\pm\\sqrt{${k}}$`,
          `$\\pm ${k2}$`
        ].filter(x => x !== corr);
        const ch = H.choices(R, corr, wrongs);
        return {
          question: `$\\sqrt{${k2}}$의 ${H.m(which, '을를')} 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\sqrt{${k2}}=${k}$이므로 $\\sqrt{${k2}}$의 ${which}${H.josa(which, '은는')} $${k}$의 ${which}인 ${corr}이다.`
        };
      } else {
        const p = R.int(2, 9);
        const q = R.int(p + 1, 12);
        if (H.gcd(p, q) !== 1) return this.gen(R);
        const expr = R.pick([`\\left(-\\frac{${p}}{${q}}\\right)^{2}`, `\\left(\\frac{${p}}{${q}}\\right)^{2}`]);
        const which = R.pick(['양의 제곱근', '음의 제곱근', '제곱근']);
        const corr = which === '양의 제곱근' ? `$\\frac{${p}}{${q}}$` : which === '음의 제곱근' ? `$-\\frac{${p}}{${q}}$` : `$\\pm\\frac{${p}}{${q}}$`;
        const wrongs = [
          `$\\frac{${p}}{${q}}$`,
          `$-\\frac{${p}}{${q}}$`,
          `$\\pm\\frac{${p}}{${q}}$`,
          `$\\frac{${p * p}}{${q * q}}$`,
          `$-\\frac{${p * p}}{${q * q}}$`,
          `$\\pm\\frac{${p * p}}{${q * q}}$`
        ].filter(x => x !== corr);
        const ch = H.choices(R, corr, wrongs);
        return {
          question: `$${expr}$의 ${H.m(which, '을를')} 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${expr}=\\frac{${p * p}}{${q * q}}$이므로 이 수의 ${which}${H.josa(which, '은는')} ${corr}이다.`
        };
      }
    }
  });

  return {
    unit: 'm3_root',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["x24m3root05","x24m3root06","x24m3root07","x24m3root08"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const NON_SQ = [2,3,5,6,7,8,10,11,12,13,14,15,17,18,19,20,21,22,23,24,26,27,28,29,30,31,32,33,34,35,37,38,39,40,41,42,43,44,45,46,47,48,50];


  T.push({
    id: 'm3root01',
    gen(R) {
      const mode = R.int(1, 4);
      if (mode === 1) {
        const v = R.pick(['x', 'a']);
        const useDec = R.int(0, 1);
        const k = useDec ? R.pick([2,3,5,6,7,8,11,12,13,14,15,17,19]) : R.pick(NON_SQ);
        const nStr = useDec ? (k / 10).toFixed(1) : String(k);
        const askEq = R.int(0, 1);
        const question = askEq
          ? `${H.m(v + '^2=' + nStr, '을를')} 만족시키는 $${v}$의 값을 고르세요.`
          : `${H.m(nStr, '의')} 제곱근을 근호를 사용하여 나타내세요.`;
        const cor = `$\\pm\\sqrt{${nStr}}$`;
        const wrongs = [`$\\sqrt{${nStr}}$`, `$-\\sqrt{${nStr}}$`, `$\\pm ${nStr}$`, `$${nStr}$`, `$-${nStr}$`];
        const ch = H.choices(R, cor, wrongs);
        return { question, choices: ch.choices, answer: ch.answer, solution: `제곱하여 ${H.m(nStr, '이가')} 되는 수는 $\\pm\\sqrt{${nStr}}$이다.` };
      }
      if (mode === 2) {
        const isDec = R.int(0, 1);
        const k = R.int(2, 19);
        if (isDec) {
          const r = k / 10;
          const nStr = ((k * k) / 100).toFixed(2);
          const askPos = R.int(0, 1);
          const question = askPos ? `${H.m(nStr, '의')} 양의 제곱근을 구하세요.` : `${H.m(nStr, '의')} 음의 제곱근을 구하세요.`;
          const answer = askPos ? r : -r;
          return { question, answer, solution: `$(\\pm ${r})^2=${nStr}$이므로 ${H.m(nStr, '의')} ${askPos ? '양' : '음'}의 제곱근은 $${answer}$이다.` };
        } else {
          const sq = k * k;
          const sub = R.int(0, 2);
          if (sub === 0) {
            const ch = H.choices(R, `$\\pm ${k}$`, [`$${k}$`, `$-${k}$`, `$\\pm ${sq}$`, `$${sq}$`, `$\\pm\\sqrt{${k}}$`]);
            return { question: `제곱하여 ${H.m(sq, '이가')} 되는 수를 모두 고르세요.`, choices: ch.choices, answer: ch.answer, solution: `$(\\pm ${k})^2=${sq}$이므로 제곱하여 ${H.m(sq, '이가')} 되는 수는 $\\pm ${k}$이다.` };
          }
          const askPos = sub === 1;
          const answer = askPos ? k : -k;
          return {
            question: `${H.m(sq, '의')} ${askPos ? '양' : '음'}의 제곱근을 구하세요.`,
            answer,
            solution: `$(\\pm ${k})^2=${sq}$이므로 ${H.m(sq, '의')} ${askPos ? '양' : '음'}의 제곱근은 $${answer}$이다.`
          };
        }
      }
      if (mode === 3) {
        const isDec = R.int(0, 1);
        const k = R.int(2, 16);
        const neg = R.int(0, 1);
        const val = isDec ? (k / 10).toFixed(1) : String(k);
        const base = neg ? `(-${val})^2` : `${val}^2`;
        const sqVal = isDec ? ((k * k) / 100).toFixed(2) : String(k * k);
        const cor = `$\\pm ${val}$`;
        const wrongs = [`$${val}$`, `$-${val}$`, `$\\pm ${sqVal}$`, `$${sqVal}$`, `$-${sqVal}$`];
        const ch = H.choices(R, cor, wrongs);
        return {
          question: `${H.m(base, '의')} 제곱근을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${base}=${sqVal}$이므로 ${H.m(sqVal, '의')} 제곱근은 $\\pm ${val}$이다.`
        };
      }
      const k = R.pick([4, 9, 16, 25]);
      const sq = k * k;
      const rootK = Math.sqrt(k);
      const askPos = R.int(0, 1);
      const answer = askPos ? rootK : -rootK;
      return {
        question: `$\\sqrt{${sq}}$의 ${askPos ? '양' : '음'}의 제곱근을 구하세요.`,
        answer,
        solution: `$\\sqrt{${sq}}=${k}$이므로 ${H.m(k, '의')} ${askPos ? '양' : '음'}의 제곱근은 $${answer}$이다.`
      };
    }
  });


  ;


  T.push({
    id: 'm3root03',
    gen(R) {
      const mode = R.int(1, 4);
      if (mode === 1) {
        let p = R.int(2, 13), q = R.int(2, 13);
        while (H.gcd(p, q) !== 1 || p === q) q = R.int(2, 15);
        const sgn = R.pick(['', '-', '\\pm ']);
        const expr = `${sgn}\\sqrt{\\frac{${p * p}}{${q * q}}}`;
        const cor = `$${sgn}\\frac{${p}}{${q}}$`;
        const wrongs = [
          `$\\frac{${p}}{${q}}$`,
          `$-\\frac{${p}}{${q}}$`,
          `$\\pm\\frac{${p}}{${q}}$`,
          `$${sgn}\\frac{${p * p}}{${q * q}}$`,
          `$\\frac{${q}}{${p}}$`,
          `$-\\frac{${q}}{${p}}$`
        ];
        const ch = H.choices(R, cor, wrongs);
        return {
          question: `${H.m(expr, '을를')} 근호를 사용하지 않고 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\sqrt{\\frac{${p * p}}{${q * q}}}=\\sqrt{\\left(\\frac{${p}}{${q}}\\right)^2}=\\frac{${p}}{${q}}$이므로 $${expr}=${sgn}\\frac{${p}}{${q}}$이다.`
        };
      }
      if (mode === 2) {
        const k = R.int(2, 19);
        const sqStr = ((k * k) / 100).toFixed(2);
        const r = k / 10;
        const usePm = R.int(0, 1);
        if (usePm) {
          const expr = `\\pm\\sqrt{${sqStr}}`;
          const cor = `$\\pm ${r}$`;
          const wrongs = [`$${r}$`, `$-${r}$`, `$\\pm ${sqStr}$`, `$${sqStr}$`, `$-${sqStr}$`];
          const ch = H.choices(R, cor, wrongs);
          return {
            question: `${H.m(expr, '을를')} 근호를 사용하지 않고 나타낸 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `$\\sqrt{${sqStr}}=\\sqrt{${r}^2}=${r}$이므로 $${expr}=\\pm ${r}$이다.`
          };
        } else {
          const neg = R.int(0, 1);
          const expr = `${neg ? '-' : ''}\\sqrt{${sqStr}}`;
          const answer = neg ? -r : r;
          return {
            question: `${H.m(expr, '을를')} 근호를 사용하지 않고 나타내세요.`,
            answer,
            solution: `$\\sqrt{${sqStr}}=${r}$이므로 $${expr}=${answer}$이다.`
          };
        }
      }
      if (mode === 3) {
        let p = R.int(2, 13), q = R.int(3, 15);
        while (H.gcd(p, q) !== 1 || p === q) q = R.int(3, 17);
        const outNeg = R.int(0, 1);
        const inNeg = R.int(0, 1);
        const expr = `${outNeg ? '-' : ''}\\left(${inNeg ? '-' : ''}\\sqrt{\\frac{${p}}{${q}}}\\right)^2`;
        const cor = `$${outNeg ? '-' : ''}\\frac{${p}}{${q}}$`;
        const wrongs = [
          `$\\frac{${p}}{${q}}$`,
          `$-\\frac{${p}}{${q}}$`,
          `$\\frac{${p * p}}{${q * q}}$`,
          `$-\\frac{${p * p}}{${q * q}}$`,
          `$\\frac{${q}}{${p}}$`,
          `$-\\frac{${q}}{${p}}$`
        ];
        const ch = H.choices(R, cor, wrongs);
        return {
          question: `${H.m(expr, '을를')} 근호를 사용하지 않고 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\left(${inNeg ? '-' : ''}\\sqrt{\\frac{${p}}{${q}}}\\right)^2=\\frac{${p}}{${q}}$이므로 $${expr}=${outNeg ? '-' : ''}\\frac{${p}}{${q}}$이다.`
        };
      }
      const isDec = R.int(0, 1);
      const k = isDec ? R.int(2, 35) / 10 : R.int(3, 35);
      const outNeg = R.int(0, 1);
      const inNeg = R.int(0, 1);
      const formSqOut = R.int(0, 1);
      const expr = formSqOut
        ? `${outNeg ? '-' : ''}\\left(${inNeg ? '-' : ''}\\sqrt{${k}}\\right)^2`
        : `${outNeg ? '-' : ''}\\sqrt{(${inNeg ? '-' : ''}${k})^2}`;
      const answer = outNeg ? -k : k;
      return {
        question: `${H.m(expr, '을를')} 근호를 사용하지 않고 나타내세요.`,
        answer,
        solution: `근호와 제곱의 성질에 의하여 $${expr}=${answer}$이다.`
      };
    }
  });


  T.push({
    id: 'm3root04',
    gen(R) {
      const findHyp = R.int(0, 1);
      if (findHyp) {
        let a = R.int(2, 11), b = R.int(2, 11);
        let s = a * a + b * b;
        while (Number.isInteger(Math.sqrt(s))) { b = R.int(2, 12); s = a * a + b * b; }
        const cor = `$\\sqrt{${s}}$`;
        const diff = Math.abs(a * a - b * b) || (s + 2);
        const wrongs = [
          `$\\sqrt{${diff}}$`,
          `$\\sqrt{${a + b}}$`,
          `$${s}$`,
          `$${a + b}$`,
          `$\\sqrt{${s + a}}$`,
          `$\\sqrt{${s - 1}}$`
        ];
        const ch = H.choices(R, cor, wrongs);
        return {
          question: `빗변이 아닌 두 변의 길이가 각각 $${a}$cm, $${b}$cm인 직각삼각형에서 빗변의 길이를 근호를 사용하여 나타낸 것(단위: cm)을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `빗변의 길이를 $x$cm($x>0$)라 하면 피타고라스 정리에 의하여 $x^2=${a}^2+${b}^2=${s}$이므로 $x=\\sqrt{${s}}$이다.`
        };
      } else {
        let a = R.int(2, 9), c = R.int(a + 2, 14);
        let s = c * c - a * a;
        while (Number.isInteger(Math.sqrt(s))) { c++; s = c * c - a * a; }
        const cor = `$\\sqrt{${s}}$`;
        const sumSq = c * c + a * a;
        const wrongs = [
          `$\\sqrt{${sumSq}}$`,
          `$\\sqrt{${c - a}}$`,
          `$${s}$`,
          `$${c - a}$`,
          `$\\sqrt{${s + 2}}$`,
          `$\\sqrt{${sumSq + 1}}$`
        ];
        const ch = H.choices(R, cor, wrongs);
        return {
          question: `빗변의 길이가 $${c}$cm이고 다른 한 변의 길이가 $${a}$cm인 직각삼각형에서 나머지 한 변의 길이 $x$cm에 대하여 $x$의 값을 근호를 사용하여 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `피타고라스 정리에 의하여 $x^2+${a}^2=${c}^2$에서 $x^2=${c * c}-${a * a}=${s}$이고 $x>0$이므로 $x=\\sqrt{${s}}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'm3root05',
    gen(R) {
      const mode = R.int(1, 4);
      const wrapTerm = (n) => {
        const f = R.int(0, 3);
        if (f === 0) return `(\\sqrt{${n}})^2`;
        if (f === 1) return `(-\\sqrt{${n}})^2`;
        if (f === 2) return `\\sqrt{(-${n})^2}`;
        return `\\sqrt{${n * n}}`;
      };
      if (mode === 1) {
        const a = R.int(2, 25), b = R.int(2, 25);
        const op = R.pick(['+', '-']);
        const t1 = wrapTerm(a), t2 = wrapTerm(b);
        const expr = `${t1}${op}${t2}`;
        const answer = op === '+' ? a + b : a - b;
        return {
          question: `다음 식을 계산하세요.\n$${expr}$`,
          answer,
          solution: `$${t1}=${a}$, $${t2}=${b}$이므로 $${expr}=${a}${op}${b}=${answer}$이다.`
        };
      }
      if (mode === 2) {
        const a = R.int(2, 15), b = R.int(2, 15), c = R.int(2, 15);
        const op1 = R.pick(['+', '-']), op2 = R.pick(['+', '-']);
        const t1 = wrapTerm(a), t2 = wrapTerm(b), t3 = wrapTerm(c);
        const expr = `${t1}${op1}${t2}${op2}${t3}`;
        const v1 = op1 === '+' ? a + b : a - b;
        const answer = op2 === '+' ? v1 + c : v1 - c;
        return {
          question: `${H.m(expr, '의')} 값을 계산하세요.`,
          answer,
          solution: `$${t1}=${a}$, $${t2}=${b}$, $${t3}=${c}$이므로 주어진 식은 $${a}${op1}${b}${op2}${c}=${answer}$이다.`
        };
      }
      if (mode === 3) {
        const b = R.pick([2, 3, 4, 5, 6, 7]);
        const q = R.int(2, 8);
        const a = b * q;
        const t1 = `\\sqrt{${a * a}}`;
        const t2 = `(-\\sqrt{${b}})^2`;
        const expr = `${t1} \\div ${t2}`;
        return {
          question: `${H.m(expr, '을를')} 계산하세요.`,
          answer: q,
          solution: `$${t1}=${a}$, $${t2}=${b}$이므로 $${expr}=${a} \\div ${b}=${q}$이다.`
        };
      }
      const a = R.int(3, 15), b = R.int(2, 12), c = R.int(2, 9);
      const op = R.pick(['+', '-']);
      const expr = `(-\\sqrt{${a}})^2${op}\\lbrace -\\sqrt{(-${b})^2}\\rbrace \\times \\lbrace -\\sqrt{(-${c})^2}\\rbrace`;
      const prod = (-b) * (-c);
      const answer = op === '+' ? a + prod : a - prod;
      return {
        question: `${H.m(expr, '을를')} 계산하세요.`,
        answer,
        solution: `$(-\\sqrt{${a}})^2=${a}$, $-\\sqrt{(-${b})^2}=-${b}$, $-\\sqrt{(-${c})^2}=-${c}$이므로 주어진 식은 $${a}${op}(- ${b}) \\times (- ${c})=${a}${op}${prod}=${answer}$이다.`
      };
    }
  });


  ;


  ;


  T.push({
    id: 'm3root08',
    gen(R) {
      const mode = R.int(1, 3);
      const v = R.pick(['x', 'a']);
      const sfList = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 21, 22, 30];
      if (mode === 1) {
        const sf = R.pick(sfList);
        const m = R.int(2, 6);
        const A = sf * m * m;
        const fTex = H.factorTex(H.factor(A));
        return {
          question: `$\\sqrt{${A}${v}}$가 자연수가 되도록 하는 가장 작은 자연수 $${v}$의 값을 구하세요.`,
          answer: sf,
          solution: `$${A}=${fTex}$이므로 $\\sqrt{${A}${v}}$가 자연수가 되려면 지수가 홀수인 소인수를 곱해야 한다. 따라서 가장 작은 자연수 $${v}=${sf}$이다.`
        };
      }
      if (mode === 2) {
        const sub = R.int(0, 1);
        if (sub === 0) {
          const p = R.pick([2, 3, 5]);
          const q = R.pick([2, 3, 5, 7, 11].filter(x => x !== p));
          const expr = `\\sqrt{${p}^2 \\times ${q} \\times ${v}}`;
          return {
            question: `${H.m(expr, '이가')} 자연수가 되도록 하는 가장 작은 자연수 $${v}$의 값을 구하세요.`,
            answer: q,
            solution: `근호 안의 수의 소인수의 지수가 모두 짝수가 되어야 하므로 가장 작은 자연수 $${v}=${q}$이다.`
          };
        } else {
          const primes = R.sample([2, 3, 5, 7], 3).sort((a, b) => a - b);
          const ans = primes[0] * primes[1] * primes[2];
          const expr = `\\sqrt{${primes[0]} \\times ${primes[1]} \\times ${primes[2]} \\times ${v}}`;
          return {
            question: `${H.m(expr, '이가')} 자연수가 되도록 하는 가장 작은 자연수 $${v}$의 값을 구하세요.`,
            answer: ans,
            solution: `근호 안의 모든 소인수의 지수가 짝수가 되어야 하므로 가장 작은 자연수 $${v}=${primes[0]} \\times ${primes[1]} \\times ${primes[2]}=${ans}$이다.`
          };
        }
      }
      const sf = R.pick(sfList);
      const m = R.int(3, 8);
      const A = sf * m * m;
      const fTex = H.factorTex(H.factor(A));
      const expr = `\\sqrt{\\frac{${A}}{${v}}}`;
      return {
        question: `${H.m(expr, '이가')} 자연수가 되도록 하는 가장 작은 자연수 $${v}$의 값을 구하세요.`,
        answer: sf,
        solution: `$${A}=${fTex}$이므로 ${H.m(expr, '이가')} 자연수가 되게 하는 가장 작은 자연수 $${v}=${sf}$이다.`
      };
    }
  });


  T.push({
    id: 'm3root09',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const k = R.int(4, 14);
        const sq = k * k;
        const prevSq = (k - 1) * (k - 1);
        const A = R.int(prevSq + 1, sq - 1);
        const ans = sq - A;
        const word = R.pick(['자연수', '양의 정수']);
        return {
          question: `$\\sqrt{${A}+x}$가 ${word}가 되도록 하는 가장 작은 자연수 $x$의 값을 구하세요.`,
          answer: ans,
          solution: `$${A}$보다 큰 제곱수 중 가장 작은 수는 $${sq}$이므로 $${A}+x=${sq}$에서 가장 작은 자연수 $x=${ans}$이다.`
        };
      }
      if (mode === 2) {
        const k = R.int(3, 10);
        const sq = k * k;
        const nextSq = (k + 1) * (k + 1);
        const A = R.int(sq + 1, nextSq - 1);
        const sub = R.int(0, 2);
        if (sub === 0) {
          const ans = A - sq;
          return {
            question: `$\\sqrt{${A}-x}$가 자연수가 되도록 하는 가장 작은 자연수 $x$의 값을 구하세요.`,
            answer: ans,
            solution: `$${A}$보다 작은 가장 큰 제곱수는 $${sq}$이므로 $${A}-x=${sq}$에서 가장 작은 자연수 $x=${ans}$이다.`
          };
        }
        if (sub === 1) {
          const ans = A - 1;
          return {
            question: `$\\sqrt{${A}-x}$가 자연수가 되게 하는 가장 큰 자연수 $x$의 값을 구하세요.`,
            answer: ans,
            solution: `$x$가 가장 큰 자연수일 때 $\\sqrt{${A}-x}$는 가장 작은 자연수인 $1$이 되어야 하므로 $${A}-x=1$에서 $x=${ans}$이다.`
          };
        }
        const ans = A - sq;
        return {
          question: `$\\sqrt{${A}-x}$가 가장 큰 자연수가 되도록 하는 자연수 $x$의 값을 구하세요.`,
          answer: ans,
          solution: `$\\sqrt{${A}-x}$가 가장 큰 자연수가 되려면 $${A}-x$가 $${A}$보다 작은 가장 큰 제곱수인 $${sq}$이 되어야 하므로 $x=${ans}$이다.`
        };
      }
      const k = R.int(3, 9);
      const sq = k * k;
      const nextSq = (k + 1) * (k + 1);
      const A = R.int(sq + 1, nextSq - 1);
      const isInt = R.int(0, 1);
      if (isInt) {
        const ans = k + 1;
        return {
          question: `$\\sqrt{${A}-n}$이 정수가 되도록 하는 자연수 $n$의 개수를 구하세요.`,
          answer: ans,
          solution: `$${A}-n$이 될 수 있는 수는 $0, 1^2, 2^2, \\cdots, ${k}^2$으로 모두 $${ans}$개이므로 자연수 $n$의 개수는 $${ans}$이다.`
        };
      } else {
        const ans = k;
        return {
          question: `$\\sqrt{${A}-n}$이 자연수가 되도록 하는 자연수 $n$의 개수를 구하세요.`,
          answer: ans,
          solution: `$${A}-n$이 될 수 있는 제곱수는 $1^2, 2^2, \\cdots, ${k}^2$으로 모두 $${ans}$개이므로 자연수 $n$의 개수는 $${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'm3root10',
    gen(R) {
      const mode = R.int(1, 5);
      if (mode === 1) {
        const a = R.int(2, 9);
        const sq1 = a * a, sq2 = (a + 1) * (a + 1);
        const inside = [];
        for (let i = sq1 + 1; i < sq2; i++) inside.push(i);
        const outside = [];
        for (let i = Math.max(2, sq1 - 8); i <= sq1; i++) outside.push(i);
        for (let i = sq2; i <= sq2 + 10; i++) outside.push(i);
        const k = R.int(1, Math.min(4, inside.length));
        const pickedIn = R.sample(inside, k);
        const pickedOut = R.sample(outside, 6 - k);
        const list = R.shuffle([...pickedIn, ...pickedOut]).sort((x, y) => x - y);
        const boxStr = list.map(n => `\\sqrt{${n}}`).join(', ');
        return {
          question: `다음 수 중에서 ${H.m(a, '과와')} $${a + 1}$ 사이의 수는 모두 몇 개인지 구하세요.\n$${boxStr}$`,
          answer: k,
          solution: `$${a}=\\sqrt{${sq1}}$, $${a + 1}=\\sqrt{${sq2}}$이므로 두 수 사이의 수는 ${pickedIn.map(n => `$\\sqrt{${n}}$`).join(', ')}로 모두 $${k}$개이다.`
        };
      }
      if (mode === 2) {
        const a = R.int(1, 7);
        const b = a + R.int(1, 3);
        const ans = b * b - a * a - 1;
        const wordForm = R.int(0, 1);
        const question = wordForm
          ? `자연수 $n$의 양의 제곱근은 $${a}$보다 크고 $${b}$보다 작다고 할 때, $n$이 될 수 있는 자연수의 개수를 구하세요.`
          : `부등식 $${a}<\\sqrt{n}<${b}$를 만족시키는 자연수 $n$의 개수를 구하세요.`;
        return {
          question,
          answer: ans,
          solution: `$${a}<\\sqrt{n}<${b}$의 각 변을 제곱하면 $${a * a}<n<${b * b}$이므로 자연수 $n$의 개수는 $${b * b}-${a * a}-1=${ans}$이다.`
        };
      }
      if (mode === 3) {
        const k = R.int(3, 12);
        const strict = R.int(0, 1);
        const op = strict ? '<' : '\\le';
        const ans = strict ? k * k - 1 : k * k;
        return {
          question: `부등식 $\\sqrt{x} ${op} ${k}$을 만족시키는 자연수 $x$의 개수를 구하세요.`,
          answer: ans,
          solution: `$x$는 자연수이고 양변을 제곱하면 $1 \\le x ${op} ${k * k}$이므로 자연수 $x$의 개수는 $${ans}$이다.`
        };
      }
      if (mode === 4) {
        const a = R.int(2, 7);
        const b = a + 1;
        const c = R.int(1, 5);
        const sign = R.pick(['+', '-']);
        const expr = sign === '+' ? `x+${c}` : `x-${c}`;
        const ans = b * b - a * a - 1;
        return {
          question: `부등식 $${a}<\\sqrt{${expr}}<${b}$을 만족시키는 자연수 $x$의 개수를 구하세요.`,
          answer: ans,
          solution: `각 변을 제곱하면 $${a * a}<${expr}<${b * b}$이므로 이를 만족시키는 자연수 $x$의 개수는 $${ans}$이다.`
        };
      }
      const a = R.int(1, 3);
      const b = a + R.int(2, 4);
      const m = R.pick([2, 3, 4]);
      const low = Math.floor((a * a) / m) + 1;
      const high = Math.ceil((b * b) / m) - 1;
      const ans = high - low + 1;
      return {
        question: `부등식 $-${b}<-\\sqrt{${m}x}<-${a}$을 만족시키는 자연수 $x$의 개수를 구하세요.`,
        answer: ans,
        solution: `각 변에 $-1$을 곱하고 제곱하면 $${a * a}<${m}x<${b * b}$이므로 자연수 $x$는 $${low}$부터 $${high}$까지 모두 $${ans}$개이다.`
      };
    }
  });


  T.push({
    id: 'm3root11',
    gen(R) {
      const mode = R.int(1, 3);
      const irrPool = [
        '\\sqrt{7}', '\\sqrt{13}', '\\sqrt{19}', '-\\sqrt{15}', '3\\pi', '\\frac{\\pi}{3}', '\\frac{\\pi}{4}',
        '\\sqrt{0.7}', '\\sqrt{0.9}', '\\sqrt{5}-1', '\\sqrt{10}-\\sqrt{2}', '-\\sqrt{\\frac{15}{16}}',
        '\\sqrt{12}', '6.2345235\\cdots', '\\sqrt{7}-\\sqrt{6}'
      ];
      const ratNonIntPool = [
        '\\frac{1}{2}', '\\frac{8}{9}', '\\frac{1}{11}', '-0.25', '0.13', '0.23', '0.73',
        '-\\sqrt{\\frac{9}{16}}', '\\sqrt{0.36}', '\\sqrt{\\frac{4}{25}}'
      ];
      const intPool = [
        '-3', '4', '\\sqrt{4}', '\\sqrt{9}-1', '\\sqrt{4}+3', '\\sqrt{36}', '\\sqrt{49}', '-\\sqrt{49}', '\\sqrt{81}', '\\sqrt{16}'
      ];
      if (mode === 1) {
        const askIrr = R.int(0, 1);
        const cor = `$${R.pick(askIrr ? irrPool : [...ratNonIntPool, ...intPool])}$`;
        const wrongs = R.sample(askIrr ? [...ratNonIntPool, ...intPool] : irrPool, 5).map(s => `$${s}$`);
        const ch = H.choices(R, cor, wrongs);
        return {
          question: `다음 수 중에서 ${askIrr ? '무리수' : '유리수'}인 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `근호를 없앨 수 없는 제곱근이나 $\\pi$를 포함한 수, 순환소수가 아닌 무한소수는 무리수이고, 분수 꼴로 나타낼 수 있는 수는 유리수이므로 ${askIrr ? '무리수' : '유리수'}인 것은 ${ch.answer}번이다.`
        };
      }
      if (mode === 2) {
        const askIrr = R.int(0, 1);
        const nIrr = R.int(2, 4);
        const nRat = 6 - nIrr;
        const irrs = R.sample(irrPool, nIrr);
        const rats = R.sample([...ratNonIntPool, ...intPool], nRat);
        const all = R.shuffle([...irrs, ...rats]);
        const ans = askIrr ? nIrr : nRat;
        return {
          question: `다음 수 중에서 ${askIrr ? '무리수' : '유리수'}의 개수를 구하세요.\n$${all.join(', ')}$`,
          answer: ans,
          solution: `주어진 수 중 무리수는 ${irrs.map(s => `$${s}$`).join(', ')}로 $${nIrr}$개이고, 유리수는 ${rats.map(s => `$${s}$`).join(', ')}로 $${nRat}$개이다. 따라서 구하는 개수는 $${ans}$이다.`
        };
      }
      const nInt = R.int(1, 3);
      const nOther = 5 - nInt;
      const ints = R.sample(intPool, nInt);
      const others = R.sample([...irrPool, ...ratNonIntPool], nOther);
      const all = R.shuffle([...ints, ...others]);
      return {
        question: `다음 수 중에서 정수의 개수를 구하세요.\n$${all.join(', ')}$`,
        answer: nInt,
        solution: `주어진 수 중 정수는 ${ints.map(s => `$${s}$`).join(', ')}로 모두 $${nInt}$개이다.`
      };
    }
  });


  T.push({
    id: 'm3root12',
    gen(R) {
      const mode = R.int(1, 2);
      if (mode === 1) {
        const baseInt = R.int(20, 89);
        const cols = [0, 1, 2, 3, 4, 5];
        const rows = [0, 1, 2, 3].map(d => baseInt + d);
        const rIdx = R.int(0, 3), cIdx = R.int(0, 5);
        const targetVal = ((rows[rIdx] * 10 + cols[cIdx]) / 100);
        const targetStr = cIdx === 0 ? (rows[rIdx] / 10).toFixed(1) : targetVal.toFixed(2);
        const neg = R.int(0, 1);
        let tbl = `수 | ${cols.join(' | ')}`;
        for (const r of rows) {
          const rLabel = (r / 10).toFixed(1);
          const vals = cols.map(c => Math.sqrt((r * 10 + c) / 100).toFixed(3));
          tbl += `\n${rLabel} | ${vals.join(' | ')}`;
        }
        const rawAns = Number(Math.sqrt(targetVal).toFixed(3));
        const answer = neg ? -rawAns : rawAns;
        const expr = `${neg ? '-' : ''}\\sqrt{${targetStr}}`;
        return {
          question: `다음 제곱근표를 이용하여 ${H.m(expr, '의')} 값을 구하세요.\n${tbl}`,
          answer,
          solution: `제곱근표에서 $${(rows[rIdx] / 10).toFixed(1)}$의 가로줄과 $${cols[cIdx]}$의 세로줄이 만나는 곳의 수는 $${rawAns.toFixed(3)}$이므로 $${expr}=${answer}$이다.`
        };
      } else {
        const baseInt = R.int(10, 45);
        const startCol = R.int(0, 4);
        const cols = [0, 1, 2, 3, 4, 5].map(d => startCol + d);
        const rows = [0, 1, 2, 3].map(d => baseInt + d);
        const rIdx = R.int(0, 3), cIdx = R.int(0, 5);
        const targetVal = rows[rIdx] + cols[cIdx] / 10;
        const targetStr = cols[cIdx] === 0 ? String(rows[rIdx]) : targetVal.toFixed(1);
        const neg = R.int(0, 1);
        let tbl = `수 | ${cols.join(' | ')}`;
        for (const r of rows) {
          const vals = cols.map(c => Math.sqrt(r + c / 10).toFixed(3));
          tbl += `\n${r} | ${vals.join(' | ')}`;
        }
        const rawAns = Number(Math.sqrt(targetVal).toFixed(3));
        const answer = neg ? -rawAns : rawAns;
        const expr = `${neg ? '-' : ''}\\sqrt{${targetStr}}`;
        return {
          question: `다음 제곱근표를 이용하여 ${H.m(expr, '의')} 값을 구하세요.\n${tbl}`,
          answer,
          solution: `제곱근표에서 $${rows[rIdx]}$의 가로줄과 $${cols[cIdx]}$의 세로줄이 만나는 곳의 수는 $${rawAns.toFixed(3)}$이므로 $${expr}=${answer}$이다.`
        };
      }
    }
  });


  ;


  T.push({
    id: 'm3root14',
    gen(R) {
      const pairPool = [];
      for (let i = 0; i < 12; i++) {
        const a = R.int(2, 6), b = R.int(1, a - 1);
        const d = a - b;
        const n = R.pick(NON_SQ.filter(x => x !== d * d && x < 45));
        const isGreater = d * d > n;
        pairPool.push({
          left: `${a}-\\sqrt{${n}}`,
          right: `${b}`,
          gt: isGreater
        });
      }
      for (let i = 0; i < 12; i++) {
        const n = R.pick(NON_SQ.slice(0, 20));
        const a = R.int(2, 9), b = R.int(2, 9);
        if (a === b) continue;
        const sub = R.int(0, 1);
        pairPool.push({
          left: sub ? `\\sqrt{${n}}-${a}` : `\\sqrt{${n}}+${a}`,
          right: sub ? `\\sqrt{${n}}-${b}` : `\\sqrt{${n}}+${b}`,
          gt: sub ? a < b : a > b
        });
      }
      for (let i = 0; i < 12; i++) {
        const n1 = R.pick(NON_SQ.slice(0, 15));
        const n2 = R.pick(NON_SQ.slice(0, 15).filter(x => x !== n1));
        const c = R.int(2, 8);
        const negRoot = R.int(0, 1);
        pairPool.push({
          left: negRoot ? `-${c}-\\sqrt{${n1}}` : `\\sqrt{${n1}}-${c}`,
          right: negRoot ? `-${c}-\\sqrt{${n2}}` : `\\sqrt{${n2}}-${c}`,
          gt: negRoot ? n1 < n2 : n1 > n2
        });
      }
      for (let i = 0; i < 12; i++) {
        const n1 = R.pick(NON_SQ.slice(0, 15));
        const n2 = R.pick(NON_SQ.slice(0, 15).filter(x => x !== n1));
        const m = R.pick(NON_SQ.slice(15, 25));
        pairPool.push({
          left: `-\\sqrt{${n1}}+\\sqrt{${m}}`,
          right: `-\\sqrt{${n2}}+\\sqrt{${m}}`,
          gt: n1 < n2
        });
      }
      const askTrue = R.int(0, 1);
      const trues = [], falses = [];
      for (const p of pairPool) {
        const opTrue = p.gt ? '>' : '<';
        const opFalse = p.gt ? '<' : '>';
        trues.push(`$${p.left} ${opTrue} ${p.right}$`);
        falses.push(`$${p.left} ${opFalse} ${p.right}$`);
      }
      if (askTrue) {
        const cor = R.pick(trues);
        const wrongs = R.sample(falses, 6);
        const ch = H.choices(R, cor, wrongs);
        return {
          question: `다음 실수의 대소 관계 중 옳은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `두 실수의 차의 부호를 비교하거나 양변에서 같은 수를 빼어 제곱근의 대소를 비교하면 옳은 것은 ${ch.answer}번이다.`
        };
      } else {
        const cor = R.pick(falses);
        const wrongs = R.sample(trues, 6);
        const ch = H.choices(R, cor, wrongs);
        return {
          question: `다음 실수의 대소 관계 중 옳지 않은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `두 실수의 차의 부호를 비교하거나 양변에서 같은 수를 빼어 제곱근의 대소를 비교하면 옳지 않은 것은 ${ch.answer}번이다.`
        };
      }
    }
  });

  return {
    unit: 'm3_root',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m3root04","m3root05","m3root08","m3root09","m3root10","m3root12","m3root14"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);


/*F1_LINKED*/;(function(R0,H){const keep=new Set(["f1_91_01_01_m3_f3a_u1_1_2_003", "f1_91_01_01_m3_f3a_u1_1_2_014", "f1_91_01_01_m3_f3b_u1_1_2_004", "f1_91_01_01_m3_f3b_u1_1_2_011", "f1_91_01_01_m3_f3b_u1_1_3_012", "f1_91_01_01_m3_f3c_u1_1_2_007", "f1_91_01_01_m3_f3d_u1_1_3_004", "f1_91_01_01_m3_f3f_u1_1_3_018", "f1_91_01_01_m3_f3h_u1_1_2_001", "f1_91_01_01_m3_f3i_u1_1_2_001", "f1_91_01_01_m3_f3i_u1_1_2_003", "f1_91_01_01_m3_f3j_u1_1_2_003", "f1_91_01_01_m3_f3j_u1_1_2_004", "f1_91_01_01_m3_f3j_u1_1_3_020", "f1_91_01_02_m3_f3a_u1_1_2_007", "f1_91_01_02_m3_f3c_u1_1_2_009", "f1_91_01_02_m3_f3d_u1_1_2_011", "f1_91_01_02_m3_f3d_u1_1_3_008", "f1_91_01_02_m3_f3e_u1_1_3_010", "f1_91_01_02_m3_f3g_u1_1_2_010", "f1_91_01_02_m3_f3g_u1_1_3_009", "f1_91_01_02_m3_f3i_u1_1_2_013", "f1_91_01_02_m3_f3j_u1_1_2_012", "f1_91_01_03_m3_f3a_u1_1_2_004", "f1_91_01_03_m3_f3a_u1_1_3_004", "f1_91_01_03_m3_f3b_u1_1_2_007", "f1_91_01_03_m3_f3e_u1_1_3_007", "f1_91_01_03_m3_f3f_u1_1_2_006", "f1_91_01_03_m3_f3i_u1_1_2_004"]);const R=g=>{g.types=g.types.filter(t=>keep.has(t.id));if(g.types.length)R0(g)};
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
"f1_91_01_01_m3_f3a_u1_1_2_001":function() {
  const _l_res = (function() {
  const k = randInt(3, 7);
  const a = k * k;
  const b = -k;
  const ans = a + b;
  const ds = [ans - 4, ans - 2, ans + 2, ans + 4].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `다음 조건을 모두 만족하는 두 수 $a$, $b$에 대하여 $a>0$, $b<0$일 때, $a+b$의 값을 고르시오. • $\\sqrt{a^{2}}=${a}$ • $b$는 $a$의 제곱근이다.`;
  const solution = `$a>0$이므로 $\\sqrt{a^{2}}=a=${a}$이고, $b<0$은 $${a}$의 음의 제곱근이므로 $b=-${k}$이다.\n따라서 $a+b=${a}+(-${k})=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3a_u1_1_2_003":function() {
  const _l_res = (function() {
  const cnt = pick([2, 3, 4]);
  const sqs = [`$4$`, `$25$`, `$\\dfrac{16}{81}$`, `$0.36$`];
  const nonsqs = [`$12$`, `$0.9$`, `$18$`, `$0.4$`];
  const chosen = shuffle(sqs).slice(0, cnt).concat(shuffle(nonsqs).slice(0, 5 - cnt));
  const stem = `다음 수 중에서 그 수의 제곱근을 근호를 사용하지 않고 나타낼 수 있는 것의 개수를 구하시오. ${shuffle(chosen).join(', ')}`;
  const solution = `제곱수인 수의 제곱근만 근호 없이 나타낼 수 있으므로 모두 $${cnt}$개이다.`;
  return { stem, choices: [], answer: String(cnt), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3a_u1_1_2_006":function() {
  const _l_res = (function() {
  const lo = randInt(2, 4);
  const hi = lo + randInt(2, 3);
  const lo2 = lo * lo, hi2 = hi * hi;
  const minX = Math.floor(lo2 / 2) + 1;
  const maxX = hi2 % 2 === 0 ? (hi2 / 2) - 1 : Math.floor(hi2 / 2);
  const ans = maxX - minX + 1;
  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `자연수 $2x$의 양의 제곱근이 $${lo}$보다 크고 $${hi}$보다 작다고 할 때, $x$가 될 수 있는 자연수의 개수를 고르시오.`;
  const solution = `$${lo}<\\sqrt{2x}<${hi}$에서 $${lo2}<2x<${hi2}$이므로 자연수 $x$는 $${minX}$부터 $${maxX}$까지 모두 $${ans}$개이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3a_u1_1_2_013":function() {
  const _l_res = (function() {
  const a = randInt(2, 5);
  const p = pick([2, 3, 5]);
  const wrong = `$-\\dfrac{\\sqrt{${p}}}{${a}}=\\sqrt{-\\dfrac{${p}}{${a * a}}}$`;
  const ok1 = `$3\\sqrt{2}=\\sqrt{18}$`;
  const ok2 = `$-2\\sqrt{5}=-\\sqrt{20}$`;
  const ok3 = `$\\dfrac{\\sqrt{5}}{4}=\\sqrt{\\dfrac{5}{16}}$`;
  const ok4 = `$\\dfrac{3\\sqrt{3}}{2}=\\sqrt{\\dfrac{27}{4}}$`;
  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);
  const stem = `다음 중 옳지 않은 것을 고르시오.`;
  const solution = `음의 부호는 근호 밖으로 나와야 하므로 $-\\dfrac{\\sqrt{${p}}}{${a}}=-\\sqrt{\\dfrac{${p}}{${a * a}}}$이다.\n따라서 옳지 않은 것은 ${answer}이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3a_u1_1_2_014":function() {
  const _l_res = (function() {
  const r1 = pick([45, 46, 47]);
  const c1 = pick([5, 6, 7]);
  const r2 = pick([48, 49]);
  const c2 = pick([6, 7, 8]);
  const x1 = r1 + c1 / 10;
  const x2 = r2 + c2 / 10;
  const v1 = Number(Math.sqrt(x1).toFixed(3));
  const v2 = Number(Math.sqrt(x2).toFixed(3));
  const ans = (v1 + v2).toFixed(3);
  const stem = `다음 제곱근표를 이용하여 구한 수의 값이 $\\sqrt{${x1.toFixed(1)}}=a$, $\\sqrt{${x2.toFixed(1)}}=b$일 때, $a+b$의 값을 구하시오.`;
  const solution = `제곱근표에서 $a=${v1}$, $b=${v2}$이므로 $a+b=${ans}$이다.`;
  let body = `<rect x="10" y="10" width="260" height="105" fill="#fff" stroke="#111" stroke-width="1.2"/>`;
  body += PT.line(10, 35, 270, 35, { sw: 1 });
  body += PT.line(55, 10, 55, 115, { sw: 1 });
  body += PT.text(32, 22, '수', { fs: 11 });
  const cols = [c1, c2];
  body += PT.text(110, 22, String(c1), { fs: 11 }) + PT.text(210, 22, String(c2), { fs: 11 });
  body += PT.text(32, 55, String(r1), { fs: 11 }) + PT.text(110, 55, v1.toFixed(3), { fs: 11 }) + PT.text(210, 55, Math.sqrt(r1 + c2 / 10).toFixed(3), { fs: 11 });
  body += PT.text(32, 90, String(r2), { fs: 11 }) + PT.text(110, 90, Math.sqrt(r2 + c1 / 10).toFixed(3), { fs: 11 }) + PT.text(210, 90, v2.toFixed(3), { fs: 11 });
  const figure = PT.svg(280, 125, body);
  return { stem, choices: [], answer: ans, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3a_u1_1_2_015":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const ok = `$${k}\\sqrt{15}=${k}ab$`;
  const w1 = `$\\sqrt{75}=15b$`;
  const w2 = `$\\sqrt{135}=3\\sqrt{ab}$`;
  const w3 = `$\\sqrt{\\dfrac{5}{3}}=\\dfrac{b}{a^{2}}$`;
  const w4 = `$\\sqrt{300}=20a$`;
  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);
  const stem = `$a=\\sqrt{3}$, $b=\\sqrt{5}$라고 할 때, 다음 중 옳은 것을 고르시오.`;
  const solution = `$ab=\\sqrt{15}$이므로 $${k}\\sqrt{15}=${k}ab$가 옳다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3a_u1_1_3_001":function() {
  const _l_res = (function() {
  const ans = 2;
  const stem = `다음 중 옳은 것의 개수를 구하시오. ① $9$의 제곱근 $\\to \\pm 3$ ② $8$의 제곱근 $\\to \\pm 4$ ③ 제곱근 $25 \\to 5$ ④ $\\sqrt{81}$의 제곱근 $\\to \\pm 9$ ⑤ $\\sqrt{64}$의 제곱근 $\\to \\sqrt{8}$`;
  const solution = `①과 ③만 옳고 나머지 ②($\\pm 2\\sqrt{2}$), ④($\\pm 3$), ⑤($\\pm 2\\sqrt{2}$)는 옳지 않으므로 $2$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3a_u1_1_3_003":function() {
  const _l_res = (function() {
  const p = pick([11, 13, 14, 15]);
  const corr = `$\\sqrt{${p * p}}$`;
  const ds = [`$0.16$`, `$(-5)^{2}$`, `$\\sqrt{16}$`, `$\\dfrac{49}{64}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 수의 제곱근 중 근호를 사용하지 않고 나타낼 수 없는 것을 고르시오.`;
  const solution = `$\\sqrt{${p * p}}=${p}$이고 $${p}$의 제곱근은 $\\pm\\sqrt{${p}}$이므로 근호를 사용하지 않고 나타낼 수 없다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3a_u1_1_3_006":function() {
  const _l_res = (function() {
  const lo = randInt(3, 6);
  const hi = lo + 1;
  const ans = hi * hi - lo * lo - 1;
  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$${lo}<\\sqrt{x-1}<${hi}$를 만족하는 자연수 $x$의 개수를 고르시오.`;
  const solution = `$${lo * lo}<x-1<${hi * hi}$이므로 $${lo * lo + 1}<x<${hi * hi + 1}$인 자연수 $x$는 $${ans}$개이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3a_u1_1_3_007":function() {
  const _l_res = (function() {
  const k = pick([2, 4, 6, 8]);
  // A4 height = k*x -> width = (k/sqrt(2))*x = (k/2)*sqrt(2)*x
  const half = k / 2;
  const corr = half === 1 ? `$\\sqrt{2}x$` : `$${half}\\sqrt{2}x$`;
  const ds = [`$${half}x$`, `$${k}x$`, `$${k}\\sqrt{2}x$`, `$${half + 1}x$`].filter(v => v !== corr).slice(0, 4);
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$A5$ 용지는 $A4$ 용지를 반으로 자른 것으로 $A4$ 용지와 $A5$ 용지는 서로 닮은 직사각형이다. 다음 그림과 같이 $A4$ 용지의 세로의 길이를 $${k}x$라고 할 때, $A4$ 용지의 가로의 길이를 고르시오.`;
  const solution = `$A4$의 가로를 $a$라 하면 $${k}x : a = a : ${half}x$이므로 $a^{2}=${k * half}x^{2}$, $a=${corr.slice(1, -1)}$이다.`;
  let body = `<rect x="20" y="20" width="90" height="125" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>`;
  body += PT.line(20, 82, 110, 82, { sw: 1.2, dash: '4,3' });
  body += PT.text(65, 50, 'A5', { fs: 13 }) + PT.text(65, 112, 'A5', { fs: 13 });
  body += PT.text(128, 82, `${k}x`, { fs: 12, italic: true });
  const figure = PT.svg(160, 160, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3a_u1_1_3_008":function() {
  const _l_res = (function() {
  const ans = 2;
  const stem = `다음 중 소수로 나타내었을 때, 순환소수가 아닌 무한소수인 것의 개수를 구하시오. ① $\\sqrt{0.3}$ ② $\\sqrt{121}$ ③ $2.\\dot{3}$ ④ $\\dfrac{\\sqrt{3}}{4}$ ⑤ $\\sqrt{\\dfrac{8}{18}}$`;
  const solution = `순환소수가 아닌 무한소수는 무리수이므로 ① $\\sqrt{0.3}$과 ④ $\\dfrac{\\sqrt{3}}{4}$의 $2$개이다. (⑤는 $\\dfrac{2}{3}$)`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3a_u1_1_3_009":function() {
  const _l_res = (function() {
  const p0 = randInt(-5, -3);
  const q0 = randInt(2, 4);
  const corr = `$P: ${p0}+\\sqrt{10}$, $Q: ${q0}-\\sqrt{2}$`;
  const ds = [
    `$P: ${p0}+\\sqrt{10}$, $Q: ${q0}+\\sqrt{2}$`,
    `$P: ${p0}-\\sqrt{10}$, $Q: ${q0}-\\sqrt{2}$`,
    `$P: ${p0 + 2}+\\sqrt{10}$, $Q: ${q0}-\\sqrt{2}$`,
    `$P: ${-p0}-\\sqrt{10}$, $Q: ${q0 - 1}-\\sqrt{2}$`
  ];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 그림에서 모눈 한 칸은 한 변의 길이가 $1$인 정사각형이다. 두 점 $P(${p0}+\\sqrt{10})$, $Q(${q0}-\\sqrt{2})$에 대응하는 수를 바르게 짝 지은 것을 고르시오.`;
  const solution = `$P$는 $${p0}$에서 오른쪽으로 $\\sqrt{10}$만큼, $Q$는 $${q0}$에서 왼쪽으로 $\\sqrt{2}$만큼 이동한 점이다.`;
  const figure = PT.drawNumberLine({ min: p0 - 1, max: q0 + 1, points: [{ x: p0 + Math.sqrt(10), label: 'P' }, { x: q0 - Math.sqrt(2), label: 'Q' }] });
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3a_u1_1_3_013":function() {
  const _l_res = (function() {
  const a = pick([2, 3, 4]);
  const b = pick([3, 4, 5]);
  // sqrt(4*a*b) = 2*sqrt(a*b)
  const val = 4 * a * b;
  const corr = `$${fmtSqrtN(val)}$`;
  const ds = [`$2\\sqrt{3}$`, `$4\\sqrt{6}$`, `$12\\sqrt{3}$`, `$6\\sqrt{2}$`, `$2\\sqrt{5}$`].filter(x => x !== corr).slice(0, 4);
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$\\sqrt{${3 * a * a}}=a\\sqrt{3}$, $\\sqrt{${2 * b * b}}=b\\sqrt{2}$일 때, $\\sqrt{4ab}$의 값을 고르시오.`;
  const solution = `$a=${a}$, $b=${b}$이므로 $\\sqrt{4ab}=\\sqrt{${val}}=${fmtSqrtN(val)}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3a_u1_1_3_014":function() {
  const _l_res = (function() {
  const corr = `$\\sqrt{a^{2}+b^{2}}$`;
  const ds = [`$ab$`, `$a+b$`, `$\\dfrac{b^{2}}{a}$`, `$a^{2}b$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$a=\\sqrt{2}$, $b=\\sqrt{6}$이라고 할 때, $2\\sqrt{2}$를 $a$와 $b$로 나타낸 것을 고르시오.`;
  const solution = `$a^{2}+b^{2}=2+6=8$이므로 $\\sqrt{a^{2}+b^{2}}=\\sqrt{8}=2\\sqrt{2}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3a_u1_1_3_019":function() {
  const _l_res = (function() {
  const k = randInt(2, 4);
  const p = pick([2, 3, 5]);
  const ab = k * k * p;
  // a*sqrt(8b/a) + b*sqrt(2a/b) = 2*sqrt(2ab) + sqrt(2ab) = 3*sqrt(2ab)
  // Let's use ab = 2 * k^2 -> 3*sqrt(4*k^2) = 6*k
  const m = randInt(2, 5);
  const abVal = 2 * m * m;
  const ans = 6 * m;
  const stem = `$a>0$, $b>0$이고 $ab=${abVal}$일 때, $a\\sqrt{\\dfrac{8b}{a}}+b\\sqrt{\\dfrac{2a}{b}}$의 값을 구하시오.`;
  const solution = `$a\\sqrt{\\dfrac{8b}{a}}+b\\sqrt{\\dfrac{2a}{b}}=\\sqrt{8ab}+\\sqrt{2ab}=3\\sqrt{2ab}=3\\times ${2 * m}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3b_u1_1_2_003":function() {
  const _l_res = (function() {
  const corr = 'ㄱ, ㄴ';
  const ds = ['ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄴ, ㄹ', 'ㄷ, ㄹ'];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$a<0$일 때, 다음 $<$보기$>$ 중 옳은 것만을 있는 대로 고르시오. $<$보기$>$ ㄱ. $\\sqrt{a^{2}}=-a$ ㄴ. $-\\sqrt{(4a)^{2}}=4a$ ㄷ. $-\\sqrt{(-3a)^{2}}=-3a$ ㄹ. $-\\sqrt{25a^{2}}=-5a$`;
  const solution = `$a<0$이므로 ㄱ. $\\sqrt{a^{2}}=-a$ (참), ㄴ. $-\\sqrt{(4a)^{2}}=-(-4a)=4a$ (참).\nㄷ은 $3a$, ㄹ은 $5a$이므로 옳은 것은 ㄱ, ㄴ이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3b_u1_1_2_004":function() {
  const _l_res = (function() {
  const a = randInt(1, 4);
  const b = randInt(3, 7);
  // -a < x < b => x+a > 0, x-b < 0 => (x+a) - (b-x) = 2x + a - b
  const d = a - b;
  const corr = d === 0 ? `$2x$` : (d > 0 ? `$2x+${d}$` : `$2x${d}$`);
  const ds = [`$${a - b}$`, `$2x+${a + b}$`, `$-2x+${b - a}$`, `$${a + b}$`].filter(v => v !== corr).slice(0, 4);
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$-${a}<x<${b}$일 때, $\\sqrt{(x+${a})^{2}}-\\sqrt{(x-${b})^{2}}$을 간단히 한 것을 고르시오.`;
  const solution = `$x+${a}>0$, $x-${b}<0$이므로 $(x+${a})-(${b}-x)=${corr.slice(1, -1)}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3b_u1_1_2_008":function() {
  const _l_res = (function() {
  const lo = pick([12, 18, 24]);
  const hi = randInt(7, 10);
  const minN = Math.floor(lo / 3) + 1;
  const maxN = Math.floor((hi * hi) / 3);
  const ans = maxN - minN + 1;
  const stem = `$\\sqrt{${lo}}<\\sqrt{3n}\\le ${hi}$를 만족하는 자연수 $n$의 개수를 구하시오.`;
  const solution = `$${lo}<3n\\le ${hi * hi}$이므로 $${minN}\\le n\\le ${maxN}$인 자연수 $n$은 $${ans}$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3b_u1_1_2_010":function() {
  const _l_res = (function() {
  const a = randInt(2, 4);
  // a - sqrt(10) (~ a - 3.16), b + sqrt(6) (~ b + 2.44)
  const b = randInt(1, 3);
  const lo = Math.ceil(a - Math.sqrt(10));
  const hi = Math.floor(b + Math.sqrt(6));
  let sum = 0;
  for (let x = lo; x <= hi; x++) sum += x;
  const stem = `두 수 $${a}-\\sqrt{10}$과 $${b}+\\sqrt{6}$ 사이에 있는 모든 정수의 합을 구하시오.`;
  const solution = `$3<\\sqrt{10}<4$, $2<\\sqrt{6}<3$이므로 $${a}-\\sqrt{10}$과 $${b}+\\sqrt{6}$ 사이의 정수는 $${lo}$부터 $${hi}$까지이고 합은 $${sum}$이다.`;
  return { stem, choices: [], answer: String(sum), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3b_u1_1_2_011":function() {
  const _l_res = (function() {
  const k = randInt(4, 9);
  const p = pick([2, 3, 5, 7]);
  const innerArea = k * k * p;
  const outerArea = innerArea * 2;
  const corr = `$${k}\\sqrt{${p}}$`;
  const ds = [`$${k}\\sqrt{3}$`, `$${k / 2}\\sqrt{10}$`, `$${k}\\sqrt{10}$`, `$${2 * k}\\sqrt{${p}}$`].filter(x => x !== corr).slice(0, 4);
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 그림에서 색칠한 도형은 큰 정사각형의 각 변의 중점을 꼭짓점으로 하는 정사각형이다. 큰 정사각형의 넓이가 $${outerArea}$일 때, 색칠한 정사각형의 한 변의 길이를 고르시오.`;
  const solution = `색칠한 정사각형의 넓이는 큰 정사각형의 넓이의 절반인 $${innerArea}$이므로 한 변의 길이는 $\\sqrt{${innerArea}}=${k}\\sqrt{${p}}$이다.`;
  let body = `<rect x="25" y="25" width="100" height="100" fill="none" stroke="#111" stroke-width="1.5"/>`;
  body += `<polygon points="75,25 125,75 75,125 25,75" fill="rgba(37,99,235,0.18)" stroke="#111" stroke-width="1.4"/>`;
  const figure = PT.svg(150, 150, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3b_u1_1_2_014":function() {
  const _l_res = (function() {
  const p = pick([2, 3, 5]);
  const k = randInt(2, 4);
  // k*sqrt(2*p) : sqrt(2*p*k^2*5) = x : 1 -> x = 1/sqrt(5) = sqrt(5)/5
  const n1 = 2 * p;
  const n2 = 2 * p * k * k * 5;
  const corr = `$\\dfrac{\\sqrt{5}}{5}$`;
  const ds = [`$\\dfrac{\\sqrt{5}}{3}$`, `$\\dfrac{\\sqrt{3}}{5}$`, `$\\dfrac{2\\sqrt{5}}{5}$`, `$\\sqrt{5}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$${k}\\sqrt{${n1}}:\\sqrt{${n2}}=x:1$일 때, $x$의 값을 고르시오.`;
  const solution = `$x=\\dfrac{${k}\\sqrt{${n1}}}{\\sqrt{${n2}}}=\\dfrac{1}{\\sqrt{5}}=\\dfrac{\\sqrt{5}}{5}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3b_u1_1_2_015":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  // tri: base=sqrt(24), height=x -> (1/2)*sqrt(24)*x = sqrt(6)*x; rect: sqrt(30)*sqrt(20) = 10*sqrt(6) -> x=10
  const x = 10 * k;
  const stem = `다음 그림의 삼각형과 직사각형의 넓이가 서로 같을 때, 삼각형의 높이 $x$의 값을 구하시오.`;
  const solution = `$\\dfrac{1}{2}\\times\\sqrt{24}\\times x=${k}\\sqrt{30}\\times\\sqrt{20}$이므로 $\\sqrt{6}x=${10 * k}\\sqrt{6}$, 즉 $x=${x}$이다.`;
  let body = `<polygon points="20,100 100,100 60,25" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>`;
  body += PT.line(60, 25, 60, 100, { sw: 1, dash: '3,3' });
  body += `<rect x="130" y="45" width="90" height="55" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>`;
  body += PT.text(60, 114, `√24 cm`, { fs: 11 }) + PT.text(75, 65, `x cm`, { fs: 11 });
  body += PT.text(175, 114, `${k === 1 ? '' : k}√30 cm`, { fs: 11 }) + PT.text(242, 72, `√20 cm`, { fs: 11 });
  const figure = PT.svg(275, 130, body);
  return { stem, choices: [], answer: String(x), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3b_u1_1_2_020":function() {
  const _l_res = (function() {
  const x = pick([2.45, 3.82, 5.14, 6.73]);
  const v = Math.sqrt(x).toFixed(3);
  const v10 = (Number(v) * 10).toFixed(2);
  const ans = x * 100;
  const ds = [x * 10, x * 1000, x * 10000, x * 100000].map(u => `$${u}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `제곱근표에서 $\\sqrt{${x}}=${v}$일 때, $\\sqrt{a}=${v10}$을 만족시키는 $a$의 값을 고르시오.`;
  const solution = `$${v10}=10\\times ${v}=\\sqrt{100\\times ${x}}=\\sqrt{${ans}}$이므로 $a=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3b_u1_1_3_001":function() {
  const _l_res = (function() {
  const ans = 2;
  const stem = `다음 중 옳지 않은 것의 개수를 구하시오. ① $(-8)^{2}$의 양의 제곱근은 $8$이다. ② $\\dfrac{9}{4}$의 음의 제곱근은 $-\\dfrac{3}{2}$이다. ③ $\\sqrt{49}$의 제곱근은 $\\sqrt{7}$이다. ④ 제곱하여 $0.3$이 되는 수는 없다. ⑤ 제곱근 $0.64$는 $0.8$이다.`;
  const solution = `③ $\\sqrt{49}=7$의 제곱근은 $\\pm\\sqrt{7}$이고, ④ 제곱하여 $0.3$이 되는 수는 $\\pm\\sqrt{0.3}$으로 존재하므로 옳지 않은 것은 $2$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3b_u1_1_3_002":function() {
  const _l_res = (function() {
  const p = pick([3, 5, 7]);
  const s0 = 64 * p; // sqrt(64*p) = 8*sqrt(p) -> step 4 (div by 4) = 2*sqrt(p), step 5 (div by 4*sqrt(2)) = sqrt(2p)
  const corr = `$\\sqrt{${2 * p}}\\,\\mathrm{cm}$`;
  const ds = [`$\\sqrt{${p}}\\,\\mathrm{cm}$`, `$2\\sqrt{${p}}\\,\\mathrm{cm}$`, `$2\\sqrt{${2 * p}}\\,\\mathrm{cm}$`, `$3\\sqrt{${p}}\\,\\mathrm{cm}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 그림과 같이 한 변의 길이가 $\\sqrt{${s0}}\\,\\mathrm{cm}$인 정사각형 모양의 종이를 각 변의 중점을 꼭짓점으로 하는 정사각형 모양으로 접어 나갈 때, $[5\\text{단계}]$에서 만들어지는 정사각형의 한 변의 길이를 고르시오.`;
  const solution = `매 단계 넓이가 $\\dfrac{1}{2}$배가 되므로 $[5\\text{단계}]$ 정사각형의 넓이는 $\\dfrac{${s0}}{2^{5}}=${2 * p}$이고 한 변의 길이는 $\\sqrt{${2 * p}}\\,\\mathrm{cm}$이다.`;
  let body = `<rect x="20" y="20" width="70" height="70" fill="none" stroke="#111" stroke-width="1.4"/>`;
  body += `<rect x="115" y="20" width="70" height="70" fill="none" stroke="#111" stroke-width="1.2"/>`;
  body += `<polygon points="150,20 185,55 150,90 115,55" fill="#e2e8f0" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(55, 104, `√${s0} cm`, { fs: 11 }) + PT.text(150, 104, '[1단계]', { fs: 11 }) + PT.text(215, 55, '···', { fs: 14 });
  const figure = PT.svg(240, 120, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3b_u1_1_3_007":function() {
  const _l_res = (function() {
  const lo = randInt(2, 3);
  const hi = lo + 2;
  // lo^2 <= 2(n-1) <= hi^2 => lo^2/2 + 1 <= n <= hi^2/2 + 1
  const minN = Math.ceil(lo * lo / 2) + 1;
  const maxN = Math.floor(hi * hi / 2) + 1;
  let sum = 0;
  for (let n = minN; n <= maxN; n++) sum += n;
  const ds = [sum - 6, sum - 3, sum + 3, sum + 6].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${sum}$`, ds);
  const stem = `부등식 $${lo}\\le\\sqrt{2(n-1)}\\le ${hi}$를 만족시키는 자연수 $n$의 값의 합을 고르시오.`;
  const solution = `$${lo * lo}\\le 2(n-1)\\le ${hi * hi}$에서 $${minN}\\le n\\le ${maxN}$이므로 합은 $${sum}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3b_u1_1_3_012":function() {
  const _l_res = (function() {
  const c = randInt(2, 4);
  const p = pick([2, 3, 5]);
  const x2 = c * c * p;
  const k = randInt(2, 4);
  const ans = k * x2;
  const stem = `$x=${c}\\sqrt{${p}}$일 때, $x$는 $\\dfrac{1}{${k}x}$의 몇 배인지 구하시오.`;
  const solution = `$x\\div\\dfrac{1}{${k}x}=${k}x^{2}=${k}\\times ${x2}=${ans}$배이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3b_u1_1_3_013":function() {
  const _l_res = (function() {
  const p = pick([2, 3, 5]);
  const corr = `$\\dfrac{a}{10}$`;
  const ds = [`$\\dfrac{a}{2}$`, `$\\dfrac{a}{4}$`, `$\\dfrac{a}{5}$`, `$\\dfrac{a}{20}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$a=\\sqrt{${p}}$라고 할 때, $\\sqrt{0.0${p}}$를 $a$를 사용하여 나타낸 것을 고르시오.`;
  const solution = `$\\sqrt{0.0${p}}=\\dfrac{\\sqrt{${p}}}{10}=\\dfrac{a}{10}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3b_u1_1_3_014":function() {
  const _l_res = (function() {
  const p = pick([2, 3, 5]);
  const areaA = 8 * p;
  const areaD = p;
  const corr = `$\\sqrt{${p}}\\,\\mathrm{cm}$`;
  const ds = [`$\\dfrac{\\sqrt{${p}}}{3}\\,\\mathrm{cm}$`, `$\\dfrac{\\sqrt{${2 * p}}}{3}\\,\\mathrm{cm}$`, `$\\sqrt{${2 * p}}\\,\\mathrm{cm}$`, `$2\\sqrt{${p}}\\,\\mathrm{cm}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 그림에서 사각형 $A$, $B$, $C$, $D$는 모두 정사각형이고, $A$의 넓이는 $B$의 넓이의 $2$배, $B$의 넓이는 $C$의 넓이의 $2$배, $C$의 넓이는 $D$의 넓이의 $2$배라 한다. $A$의 넓이가 $${areaA}\\,\\mathrm{cm}^{2}$일 때, $D$의 한 변의 길이를 고르시오.`;
  const solution = `$D$의 넓이는 $${areaA}\\div 8=${areaD}\\,\\mathrm{cm}^{2}$이므로 한 변의 길이는 $\\sqrt{${areaD}}\\,\\mathrm{cm}$이다.`;
  let body = `<rect x="15" y="15" width="75" height="75" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="90" y="37" width="53" height="53" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="143" y="53" width="37" height="37" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="180" y="64" width="26" height="26" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>`;
  body += PT.text(52, 52, 'A', { fs: 13 }) + PT.text(116, 64, 'B', { fs: 12 }) + PT.text(161, 72, 'C', { fs: 11 }) + PT.text(193, 77, 'D', { fs: 10 });
  const figure = PT.svg(225, 105, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3c_u1_1_2_001":function() {
  const _l_res = (function() {
  const d = pick([2, 3, 4, 5]);
  const corr = `$\\sqrt{0.${d}}$`;
  const ds = [`$\\sqrt{0.25}$`, `$\\sqrt{64}$`, `$\\sqrt{4}$`, `$\\sqrt{\\dfrac{16}{49}}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 중 근호를 사용하지 않고 나타낼 수 없는 것을 고르시오.`;
  const solution = `$0.${d}=\\dfrac{${d}}{10}$은 유리수의 제곱이 아니므로 $\\sqrt{0.${d}}$은 근호를 사용하지 않고 나타낼 수 없다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3c_u1_1_2_002":function() {
  const _l_res = (function() {
  const b = pick([10, 12, 14, 16]);
  const h = pick([7, 9, 11]);
  const area = (b * h) / 2;
  const corr = `$\\sqrt{${area}}\\,\\mathrm{m}$`;
  const ds = [`$\\sqrt{${area + 10}}\\,\\mathrm{m}$`, `$\\sqrt{${area + 5}}\\,\\mathrm{m}$`, `$\\sqrt{${area - 5}}\\,\\mathrm{m}$`, `$\\sqrt{${area - 10}}\\,\\mathrm{m}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 그림과 같이 밑변의 길이가 $${b}\\,\\mathrm{m}$, 높이가 $${h}\\,\\mathrm{m}$인 삼각형 모양의 꽃밭이 있다. 이 꽃밭과 넓이가 같은 정사각형 모양의 꽃밭을 만들려고 할 때, 정사각형 모양의 꽃밭의 한 변의 길이를 고르시오.`;
  const solution = `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${b}\\times ${h}=${area}\\,\\mathrm{m}^{2}$이므로 정사각형의 한 변의 길이는 $\\sqrt{${area}}\\,\\mathrm{m}$이다.`;
  let body = `<polygon points="30,105 150,105 90,25" fill="#dcfce7" stroke="#111" stroke-width="1.4"/>`;
  body += PT.line(90, 25, 90, 105, { sw: 1, dash: '3,3' });
  body += PT.text(90, 120, `${b} m`, { fs: 12 }) + PT.text(112, 65, `${h} m`, { fs: 12 });
  const figure = PT.svg(180, 135, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3c_u1_1_2_003":function() {
  const _l_res = (function() {
  const a0 = randInt(2, 4);
  const b = randInt(5, 9);
  const a = -a0;
  const ans = a + b;
  const stem = `$\\sqrt{${a0 * a0 * a0 * a0}}$의 음의 제곱근을 $a$, $(-${b})^{2}$의 양의 제곱근을 $b$라고 할 때, $a+b$의 값을 구하시오.`;
  const solution = `$\\sqrt{${a0 * a0 * a0 * a0}}=${a0 * a0}$의 음의 제곱근은 $a=-${a0}$, $(-${b})^{2}=${b * b}$의 양의 제곱근은 $b=${b}$이므로 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3c_u1_1_2_006":function() {
  const _l_res = (function() {
  const lo = randInt(2, 4);
  const hi = lo + 2;
  const minX = Math.floor((lo * lo - 1) / 2) + 1;
  const maxX = Math.floor((hi * hi - 2) / 2);
  const ans = maxX - minX + 1;
  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$${lo}<\\sqrt{2x+1}<${hi}$를 만족시키는 자연수 $x$의 개수를 고르시오.`;
  const solution = `$${lo * lo}<2x+1<${hi * hi}$에서 $${minX}\\le x\\le ${maxX}$이므로 자연수 $x$는 $${ans}$개이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3c_u1_1_2_007":function() {
  const _l_res = (function() {
  const c1 = randInt(2, 4);
  const c2 = randInt(1, 3);
  const c3 = randInt(2, 4);
  // a>0, b<0 => c1*a + c2*a - (-c3*b) = (c1+c2)a + c3*b
  const sa = c1 + c2;
  const corr = `$${sa}a+${c3}b$`;
  const ds = [`$${c1 - c2}a+${c3}b$`, `$${sa}a-${c3}b$`, `$${c1 - c2}a-${c3}b$`, `$-${sa}a+${c3}b$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$a>0$, $b<0$일 때, 제곱근의 성질을 이용하여 $\\sqrt{(${c1}a)^{2}}+\\sqrt{(-${c2 === 1 ? '' : c2}a)^{2}}-\\sqrt{(${c3}b)^{2}}$을 간단히 한 것을 고르시오.`;
  const solution = `$${c1}a+${c2}a-(-${c3}b)=${sa}a+${c3}b$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3c_u1_1_2_014":function() {
  const _l_res = (function() {
  const cfg = pick([
    { n: 3, v1: '1.732', v2: '5.477', q: '0.03', ans: '0.1732' },
    { n: 2, v1: '1.414', v2: '4.472', q: '0.02', ans: '0.1414' },
    { n: 5, v1: '2.236', v2: '7.071', q: '0.05', ans: '0.2236' }
  ]);
  const stem = `제곱근표에서 $\\sqrt{${cfg.n}}$의 값이 $${cfg.v1}$, $\\sqrt{${cfg.n * 10}}$의 값이 $${cfg.v2}$일 때, $\\sqrt{${cfg.q}}$의 값을 구하시오.`;
  const solution = `$\\sqrt{${cfg.q}}=\\dfrac{\\sqrt{${cfg.n}}}{10}=${cfg.ans}$이다.`;
  return { stem, choices: [], answer: cfg.ans, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3c_u1_1_2_018":function() {
  const _l_res = (function() {
  const k = randInt(2, 4);
  // x = k*sqrt(2), y = 1/(k*sqrt(2)) = sqrt(2)/(2k) -> x+y = (2k^2 + 1)/(2k) * sqrt(2)
  const num = 2 * k * k + 1;
  const den = 2 * k;
  const corr = `$\\dfrac{${num}\\sqrt{2}}{${den}}$`;
  const ds = [
    `$\\dfrac{${num - 2}\\sqrt{2}}{${den}}$`,
    `$\\dfrac{${num + 2}\\sqrt{2}}{${den}}$`,
    `$\\dfrac{${num}\\sqrt{2}}{${k}}$`,
    `$\\dfrac{${num + 1}\\sqrt{2}}{${den * 2}}$`
  ];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$x=${k}\\sqrt{2}$이고 $x$의 역수를 $y$라고 할 때, $x+y$의 값을 고르시오.`;
  const solution = `$y=\\dfrac{1}{${k}\\sqrt{2}}=\\dfrac{\\sqrt{2}}{${den}}$이므로 $x+y=\\dfrac{${num}\\sqrt{2}}{${den}}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3c_u1_1_3_001":function() {
  const _l_res = (function() {
  const k = randInt(4, 9);
  const corr = 'ㄱ';
  const ds = ['ㄴ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄷ, ㄹ'];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 $<$보기$>$ 중 옳은 것을 모두 고르시오. $<$보기$>$ ㄱ. 제곱근 $${k * k}$는 $${k}$이다. ㄴ. $-36$의 음의 제곱근은 $-6$이다. ㄷ. $0$의 제곱근은 없다. ㄹ. $0$을 제외한 모든 수의 제곱근은 항상 $2$개이다.`;
  const solution = `ㄴ, ㄷ, ㄹ은 모두 음수의 제곱근이나 $0$의 제곱근에 대한 설명이 틀렸으므로 옳은 것은 ㄱ뿐이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3c_u1_1_3_002":function() {
  const _l_res = (function() {
  const s = pick([4, 6, 8]);
  const h = pick([4, 6]);
  // square s*s + triangle (1/2)*s*h
  const area = s * s + (s * h) / 2;
  const corr = `$\\sqrt{${area}}\\,\\mathrm{m}$`;
  const ds = [`$\\sqrt{${area - 6}}\\,\\mathrm{m}$`, `$\\sqrt{${area - 3}}\\,\\mathrm{m}$`, `$\\sqrt{${area + 1}}\\,\\mathrm{m}$`, `$\\sqrt{${area + 4}}\\,\\mathrm{m}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 그림과 같이 삼각형과 정사각형을 붙여 놓은 모양의 우리가 있다. 이 우리와 넓이가 같은 정사각형 모양의 우리를 만들 때, 새로 만들어지는 우리의 한 변의 길이를 고르시오.`;
  const solution = `전체의 넓이는 $${s}^{2}+\\dfrac{1}{2}\\times ${s}\\times ${h}=${area}\\,\\mathrm{m}^{2}$이므로 한 변의 길이는 $\\sqrt{${area}}\\,\\mathrm{m}$이다.`;
  let body = `<rect x="40" y="60" width="70" height="70" fill="#fef9c3" stroke="#111" stroke-width="1.4"/>`;
  body += `<polygon points="40,60 110,60 75,20" fill="#fef9c3" stroke="#111" stroke-width="1.4"/>`;
  body += PT.line(75, 20, 75, 60, { sw: 1, dash: '3,3' });
  body += PT.text(75, 144, `${s} m`, { fs: 11 }) + PT.text(124, 95, `${s} m`, { fs: 11 }) + PT.text(92, 42, `${h} m`, { fs: 11 });
  const figure = PT.svg(160, 155, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3c_u1_1_3_003":function() {
  const _l_res = (function() {
  const a0 = randInt(3, 5);
  const b0 = randInt(2, 4);
  const a = -a0;
  const b = b0;
  const ans = a - b;
  const ds = [ans + 2, ans + 4, -ans, a0 + b0 - 2].filter(v => v !== ans).slice(0, 4).map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$\\sqrt{${a0 * a0 * a0 * a0}}$의 음의 제곱근을 $a$, $\\sqrt{(-${b0 * b0})^{2}}$의 양의 제곱근을 $b$라 할 때, $a-b$의 값을 고르시오.`;
  const solution = `$a=-${a0}$, $b=${b0}$이므로 $a-b=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3c_u1_1_3_006":function() {
  const _l_res = (function() {
  const lo = randInt(4, 6);
  const hi = lo + 1;
  const minX = Math.floor((lo * lo) / 2) + 1;
  const maxX = (hi * hi) % 2 === 0 ? (hi * hi) / 2 - 1 : Math.floor((hi * hi) / 2);
  let sum = 0;
  for (let x = minX; x <= maxX; x++) sum += x;
  const ds = [sum - 10, sum - 5, sum + 5, sum + 10].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${sum}$`, ds);
  const stem = `$${lo}<\\sqrt{2x}<${hi}$을 만족시키는 자연수 $x$의 값의 합을 고르시오.`;
  const solution = `$${lo * lo}<2x<${hi * hi}$이므로 자연수 $x$는 $${minX}$부터 $${maxX}$까지이고 합은 $${sum}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3c_u1_1_3_014":function() {
  const _l_res = (function() {
  const cfg = pick([
    { x: 5.37, v1: '2.317', v2: '7.328', q: 53700, ans: '231.7' },
    { x: 2.35, v1: '1.533', v2: '4.848', q: 23500, ans: '153.3' },
    { x: 6.42, v1: '2.534', v2: '8.012', q: 64200, ans: '253.4' }
  ]);
  const stem = `제곱근표에서 $\\sqrt{${cfg.x}}$의 값이 $${cfg.v1}$, $\\sqrt{${cfg.x * 10}}$의 값이 $${cfg.v2}$일 때, $\\sqrt{${cfg.q}}$의 값을 구하시오.`;
  const solution = `$\\sqrt{${cfg.q}}=100\\sqrt{${cfg.x}}=${cfg.ans}$이다.`;
  return { stem, choices: [], answer: cfg.ans, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3d_u1_1_2_001":function() {
  const _l_res = (function() {
  const wrong = `모든 수의 제곱근은 항상 $2$개가 있다.`;
  const ok1 = `$\\sqrt{(-3)^{2}}=3$이다.`;
  const ok2 = `$25$의 제곱근은 $\\pm 5$이다.`;
  const ok3 = `제곱근 $7$은 $\\sqrt{7}$이다.`;
  const ok4 = `$-6$은 $36$의 음의 제곱근이다.`;
  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);
  const stem = `다음 중 옳지 않은 것을 고르시오.`;
  const solution = `$0$의 제곱근은 $1$개이고 음수의 제곱근은 실수 범위에서 없으므로 ${answer}이 옳지 않다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3d_u1_1_2_002":function() {
  const _l_res = (function() {
  const k = randInt(3, 8);
  const ok = `$\\sqrt{(-${k})^{2}}=${k}$`;
  const w1 = `$-\\sqrt{\\left(\\dfrac{1}{3}\\right)^{2}}=\\dfrac{1}{3}$`;
  const w2 = `$\\left(-\\sqrt{\\dfrac{1}{2}}\\right)^{2}=-\\dfrac{1}{2}$`;
  const w3 = `$\\sqrt{3^{2}}=9$`;
  const w4 = `$-\\sqrt{(-6)^{2}}=6$`;
  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);
  const stem = `다음 중 옳은 것을 고르시오.`;
  const solution = `$-${k}<0$이므로 $\\sqrt{(-${k})^{2}}=${k}$가 옳다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3d_u1_1_2_004":function() {
  const _l_res = (function() {
  const c1 = randInt(2, 4);
  const c2 = randInt(3, 6);
  const sum = 1 + c1 + c2;
  const corr = `$-${sum}a$`;
  const ds = [`$-${sum - 2}a$`, `$-${c2 - c1}a$`, `$${sum - 2}a$`, `$${sum}a$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$a<0$일 때, $\\sqrt{a^{2}}+\\sqrt{(-${c1}a)^{2}}+\\sqrt{(${c2}a)^{2}}$을 간단히 한 것을 고르시오.`;
  const solution = `$a<0$이므로 $-a-${c1}a-${c2}a=-${sum}a$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3d_u1_1_2_005":function() {
  const _l_res = (function() {
  const x = randInt(3, 6);
  const y0 = pick([2, 4, 6, 8]);
  const ans = (x + y0 / 10).toFixed(1);
  const stem = `$(-${x})^{2}$의 양의 제곱근을 $x$, $0.${y0 * y0 < 10 ? '0' + y0 * y0 : y0 * y0}$의 음의 제곱근을 $y$라고 할 때, $x-y$의 값을 구하시오.`;
  const solution = `$x=${x}$, $y=-0.${y0}$이므로 $x-y=${x}-(-0.${y0})=${ans}$이다.`;
  return { stem, choices: [], answer: ans, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3d_u1_1_2_006":function() {
  const _l_res = (function() {
  const a = randInt(3, 6);
  const corr = `$${a} \\square \\sqrt{${a * a + 1}}$`;
  const ds = [
    `$-5 \\square -\\sqrt{26}$`,
    `$-\\dfrac{1}{5} \\square -\\sqrt{\\dfrac{1}{5}}$`,
    `$\\sqrt{17} \\square \\sqrt{15}$`,
    `$-\\sqrt{2.5} \\square -\\sqrt{2.8}$`
  ];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 중 $\\square$ 안에 들어갈 부등호의 방향이 나머지 넷과 다른 하나를 고르시오.`;
  const solution = `$${a}<\\sqrt{${a * a + 1}}$이고 나머지 넷은 모두 $>$가 들어간다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3d_u1_1_2_015":function() {
  const _l_res = (function() {
  const cfg = pick([
    { n: 3, v1: '1.732', v2: '5.477', q: '0.3', ans: '0.5477' },
    { n: 2, v1: '1.414', v2: '4.472', q: '0.2', ans: '0.4472' },
    { n: 5, v1: '2.236', v2: '7.071', q: '0.5', ans: '0.7071' }
  ]);
  const ds = ['0.00' + cfg.v2.replace('.', ''), '0.0' + cfg.v2.replace('.', ''), '0.0' + cfg.v1.replace('.', ''), '0.' + cfg.v1.replace('.', '')];
  const { choices, answer } = makeChoices(`$${cfg.ans}$`, ds.map(v => `$${v}$`));
  const stem = `$\\sqrt{${cfg.n}}=${cfg.v1}$, $\\sqrt{${cfg.n * 10}}=${cfg.v2}$이라 할 때, $\\sqrt{${cfg.q}}$의 값을 고르시오.`;
  const solution = `$\\sqrt{${cfg.q}}=\\dfrac{\\sqrt{${cfg.n * 10}}}{10}=${cfg.ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3d_u1_1_3_001":function() {
  const _l_res = (function() {
  const ans = 2;
  const stem = `다음 보기 중 옳은 것의 개수를 구하시오. ㄱ. $-7$의 제곱근과 $7$의 제곱근은 같다. ㄴ. $(-3)^{2}$의 제곱근은 없다. ㄷ. $169$의 제곱근인 두 수의 합은 $0$이다. ㄹ. 양수의 제곱근은 절댓값이 같은 양수와 음수의 $2$개이다.`;
  const solution = `ㄷ과 ㄹ만 옳으므로 $2$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3d_u1_1_3_002":function() {
  const _l_res = (function() {
  const k = randInt(3, 6);
  const wrong = `$-\\sqrt{${k * k}a^{2}}=${k}a$`;
  const ok1 = `$\\sqrt{4a^{2}}=2a$`;
  const ok2 = `$\\sqrt{(-5a)^{2}}=5a$`;
  const ok3 = `$(-\\sqrt{2a})^{2}=2a$`;
  const ok4 = `$(\\sqrt{3a})^{2}=3a$`;
  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);
  const stem = `$a>0$일 때, 다음 중 옳지 않은 것을 고르시오.`;
  const solution = `$a>0$이므로 $-\\sqrt{${k * k}a^{2}}=-${k}a$이다. 따라서 ${answer}이 옳지 않다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3d_u1_1_3_004":function() {
  const _l_res = (function() {
  const c1 = randInt(3, 6);
  const c2 = randInt(4, 8);
  const c3 = randInt(2, 5);
  // a>0, b<0 => c1*a + c2*a - (-c3*b) = (c1+c2)a + c3*b => p+q = c1+c2+c3
  const ans = c1 + c2 + c3;
  const stem = `$a>0$, $b<0$일 때, $\\sqrt{(-${c1}a)^{2}}+\\sqrt{(${c2}a)^{2}}-\\sqrt{(${c3}b)^{2}}$을 계산한 결과가 $pa+qb$이다. 이때 상수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`;
  const solution = `$${c1}a+${c2}a+${c3}b=${c1 + c2}a+${c3}b$이므로 $p+q=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3d_u1_1_3_005":function() {
  const _l_res = (function() {
  const a = randInt(3, 6);
  const b = randInt(2, 5);
  const ans = a + b;
  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$\\sqrt{${a * a * a * a}}$의 양의 제곱근이 $a$, $3b$의 음의 제곱근이 $-${b}$일 때, $a+b$의 값을 고르시오.`;
  const solution = `$a=${a}$이고 $3b=${b * b}$? 잠깐: $3b$가 정수가 되도록 설정한다.`;
  // Fix: use b divisible by 3 -> k*b = 3^2 => b = 3
  const aVal = randInt(3, 6);
  const k = randInt(2, 4);
  const bVal = 3 * k * k / 3; // use coef 3, rhs -3k => 3b = 9k^2 => b = 3k^2
  const bAns = 3 * k * k;
  const tot = aVal + bAns;
  const ds2 = [tot - 2, tot - 1, tot + 1, tot + 2].map(v => `$${v}$`);
  const res2 = makeChoices(`$${tot}$`, ds2);
  const stem2 = `$\\sqrt{${aVal * aVal * aVal * aVal}}$의 양의 제곱근이 $a$, $3b$의 음의 제곱근이 $-${3 * k}$일 때, $a+b$의 값을 고르시오.`;
  const sol2 = `$a=${aVal}$, $3b=${9 * k * k}$에서 $b=${bAns}$이므로 $a+b=${tot}$이다.`;
  return { stem: stem2, choices: res2.choices, answer: res2.answer, solution: sol2, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3d_u1_1_3_007":function() {
  const _l_res = (function() {
  const p = pick([2, 3, 5]);
  const wrong = `$${p * 10}$`;
  const ds = [1, 4, 9, 16].map(k => `$${p * k}$`);
  const { choices, answer } = makeChoices(wrong, ds);
  const stem = `다음 중 $\\sqrt{${4 * p}n}$이 자연수가 되도록 하는 자연수 $n$의 값으로 옳지 않은 것을 고르시오.`;
  const solution = `$n=${p}k^{2}$ 꼴이어야 하므로 $${p * 10}$은 조건을 만족하지 않는다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3d_u1_1_3_016":function() {
  const _l_res = (function() {
  const wrong = `$\\sqrt{0.2}=0.04472$`;
  const ok1 = `$\\sqrt{0.02}=0.1414$`;
  const ok2 = `$\\sqrt{200}=14.14$`;
  const ok3 = `$\\sqrt{2000}=44.72$`;
  const ok4 = `$\\sqrt{20000}=141.4$`;
  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);
  const stem = `$\\sqrt{2}=1.414$, $\\sqrt{20}=4.472$일 때, 다음 중 옳지 않은 것을 고르시오.`;
  const solution = `$\\sqrt{0.2}=\\dfrac{\\sqrt{20}}{10}=0.4472$이므로 ${answer}이 옳지 않다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3e_u1_1_2_001":function() {
  const _l_res = (function() {
  const k = randInt(11, 15);
  const ok = `$${k}$은 $${k * k}$의 양의 제곱근이다.`;
  const w1 = `$-4$는 $-16$의 음의 제곱근이다.`;
  const w2 = `$\\sqrt{36}=\\pm 6$이다.`;
  const w3 = `양수 $a$의 제곱근은 $\\sqrt{a}$이다.`;
  const w4 = `$\\sqrt{(-16)^{2}}$의 양의 제곱근은 $16$이다.`;
  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);
  const stem = `다음 중에서 옳은 것을 고르시오.`;
  const solution = `$${k}^{2}=${k * k}$이므로 $${k}$은 $${k * k}$의 양의 제곱근이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3e_u1_1_2_003":function() {
  const _l_res = (function() {
  const a = randInt(2, 5);
  const b = randInt(3, 6);
  // -a < x < b => (-a-x) < 0 => x+a; (b-x) > 0 => b-x => (x+a)-(b-x) = 2x + a - b
  const d = a - b;
  const corr = d === 0 ? `$2x$` : (d > 0 ? `$2x+${d}$` : `$2x${d}$`);
  const ds = [`$-${a + b}$`, `$${a + b}$`, `$-2x${d >= 0 ? '+' + d : d}$`, `$2x+${a + b}$`].filter(v => v !== corr).slice(0, 4);
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$-${a}<x<${b}$일 때, $\\sqrt{(-${a}-x)^{2}}-\\sqrt{(${b}-x)^{2}}$을 간단히 한 것을 고르시오.`;
  const solution = `$-${a}-x<0$, $${b}-x>0$이므로 $(x+${a})-(${b}-x)=${corr.slice(1, -1)}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3e_u1_1_2_006":function() {
  const _l_res = (function() {
  const d = pick([2, 3, 5, 7]);
  const ok = `$0.${d}<\\sqrt{0.${d}}$`;
  const w1 = `$\\sqrt{50}>8$`;
  const w2 = `$\\sqrt{7}<2$`;
  const w3 = `$-\\sqrt{26}<-6$`;
  const w4 = `$\\sqrt{\\dfrac{1}{2}}<\\dfrac{1}{2}$`;
  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);
  const stem = `다음 중에서 옳은 것을 고르시오.`;
  const solution = `$0.${d}=\\sqrt{0.0${d * d}}<\\sqrt{0.${d}}$이므로 ${answer}이 옳다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3e_u1_1_2_009":function() {
  const _l_res = (function() {
  const a = randInt(1, 3);
  const b = randInt(1, 3);
  const lo = Math.ceil(a - Math.sqrt(10));
  const hi = Math.floor(b + Math.sqrt(8));
  let sum = 0;
  for (let x = lo; x <= hi; x++) sum += x;
  const stem = `두 수 $${a}-\\sqrt{10}$과 $${b}+\\sqrt{8}$ 사이에 있는 모든 정수의 합을 구하시오.`;
  const solution = `두 수 사이의 정수는 $${lo}$부터 $${hi}$까지이므로 합은 $${sum}$이다.`;
  return { stem, choices: [], answer: String(sum), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3e_u1_1_2_011":function() {
  const _l_res = (function() {
  const wrong = `$\\sqrt{6120}=247.4$`;
  const ok1 = `$\\sqrt{612}=24.74$`;
  const ok2 = `$\\sqrt{0.612}=0.7823$`;
  const ok3 = `$\\sqrt{0.0612}=0.2474$`;
  const ok4 = `$\\sqrt{0.00612}=0.07823$`;
  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);
  const stem = `$\\sqrt{6.12}=2.474$, $\\sqrt{61.2}=7.823$일 때, 다음 중 옳지 않은 것을 고르시오.`;
  const solution = `$\\sqrt{6120}=10\\sqrt{61.2}=78.23$이므로 ${answer}이 옳지 않다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3e_u1_1_2_012":function() {
  const _l_res = (function() {
  const corr = `$a^{3}b$`;
  const ds = [`$ab$`, `$a^{2}b$`, `$ab^{3}$`, `$3ab$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$a=\\sqrt{3}$, $b=\\sqrt{5}$일 때, $\\sqrt{135}$를 $a$와 $b$를 이용하여 나타낸 것을 고르시오.`;
  const solution = `$\\sqrt{135}=\\sqrt{3^{3}\\times 5}=a^{3}b$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3e_u1_1_2_014":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  const x = 6 * k;
  // tri: base=sqrt(48)=4sqrt(3), height=sqrt(54)=3sqrt(6) -> area = 6*sqrt(18) = 18*sqrt(2)
  // rect: height=sqrt(18)=3sqrt(2) -> width x = 6
  const stem = `다음 그림에서 삼각형과 직사각형의 넓이가 서로 같을 때, $x$의 값을 구하시오.`;
  const solution = `삼각형의 넓이는 $\\dfrac{1}{2}\\times\\sqrt{48}\\times\\sqrt{54}=${18}\\sqrt{2}$이고 직사각형의 넓이는 $x\\sqrt{18}=3\\sqrt{2}x$이므로 $x=6$이다.`;
  // Keep k=1 or scale height:
  const triH = 54 * k * k;
  const sol = `삼각형의 넓이는 $\\dfrac{1}{2}\\times\\sqrt{48}\\times\\sqrt{${triH}}=${18 * k}\\sqrt{2}$이고 직사각형의 세로가 $\\sqrt{18}=3\\sqrt{2}$이므로 $x=${x}$이다.`;
  let body = `<polygon points="20,100 100,100 60,25" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>`;
  body += PT.line(60, 25, 60, 100, { sw: 1, dash: '3,3' });
  body += `<rect x="130" y="45" width="90" height="55" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>`;
  body += PT.text(60, 114, `√48 cm`, { fs: 11 }) + PT.text(78, 65, `√${triH} cm`, { fs: 10 });
  body += PT.text(175, 114, `x cm`, { fs: 11 }) + PT.text(240, 72, `√18 cm`, { fs: 11 });
  const figure = PT.svg(275, 130, body);
  return { stem, choices: [], answer: String(x), solution: sol, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3e_u1_1_2_017":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  const A1 = 12 * k * k; // side = 2k*sqrt(3)
  const A2 = 27 * k * k; // side = 3k*sqrt(3)
  // Rect ABCD: width = (2k+3k)sqrt(3) = 5k*sqrt(3)? Wait: in raw AEFB=12, ADGH=27 => AD=3sqrt(3), AB=2sqrt(3) -> perimeter = 10*sqrt(3)
  const p = 10 * k;
  const corr = `$${p}\\sqrt{3}$`;
  const ds = [`$${p - 2}\\sqrt{2}$`, `$${p - 2}\\sqrt{3}$`, `$${p}\\sqrt{2}$`, `$${p + 2}\\sqrt{3}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 그림에서 $\\square AEFB$는 넓이가 $${A1}$인 정사각형이고, $\\square ADGH$는 넓이가 $${A2}$인 정사각형이다. 직사각형 $ABCD$의 둘레의 길이를 고르시오.`;
  const solution = `$\\overline{AB}=${2 * k}\\sqrt{3}$, $\\overline{AD}=${3 * k}\\sqrt{3}$이므로 직사각형 $ABCD$의 둘레의 길이는 $2(${2 * k}\\sqrt{3}+${3 * k}\\sqrt{3})=${p}\\sqrt{3}$이다.`;
  let body = `<rect x="20" y="30" width="50" height="50" fill="#fef9c3" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="70" y="30" width="75" height="50" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="70" y="80" width="75" height="75" fill="#dcfce7" stroke="#111" stroke-width="1.3"/>`;
  body += PT.text(70, 20, 'A', { fs: 11 }) + PT.text(70, 90, 'B', { fs: 11 }) + PT.text(145, 90, 'C', { fs: 11 }) + PT.text(145, 20, 'D', { fs: 11 });
  const figure = PT.svg(180, 170, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3e_u1_1_3_001":function() {
  const _l_res = (function() {
  const k = randInt(4, 7);
  const a = k * k;
  const ans = a - k;
  const ds = [a + k, a, ans - 5, ans - 10].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `다음 조건을 모두 만족시키는 $a$, $b$에 대하여 $a+b$의 값을 고르시오. (단, $a>0$, $b<0$) (가) $\\sqrt{a^{2}}=${a}$ (나) $b$는 $a$의 제곱근이다.`;
  const solution = `$a=${a}$, $b=-${k}$이므로 $a+b=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3e_u1_1_3_002":function() {
  const _l_res = (function() {
  const s0 = pick([12, 16, 20, 24]);
  const area0 = s0 * s0;
  // 4 steps => area / 16 => side = s0 / 4
  const ans = s0 / 4;
  const stem = `다음 그림과 같이 넓이가 $${area0}\\,\\mathrm{cm}^{2}$인 정사각형 모양의 색종이를 각 변의 중점을 꼭짓점으로 하는 정사각형 모양으로 접어 나갈 때, $4$단계에서 생기는 정사각형의 한 변의 길이는 몇 $\\mathrm{cm}$인지 구하시오.`;
  const solution = `$4$단계의 넓이는 $\\dfrac{${area0}}{2^{4}}=${ans * ans}\\,\\mathrm{cm}^{2}$이므로 한 변의 길이는 $${ans}\\,\\mathrm{cm}$이다.`;
  let body = `<rect x="20" y="20" width="60" height="60" fill="none" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="100" y="20" width="60" height="60" fill="none" stroke="#111" stroke-width="1.2"/>`;
  body += `<polygon points="130,20 160,50 130,80 100,50" fill="#e2e8f0" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(130, 95, '[1단계]', { fs: 11 }) + PT.text(185, 50, '···', { fs: 14 });
  const figure = PT.svg(210, 110, body);
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3e_u1_1_3_012":function() {
  const _l_res = (function() {
  const p = pick([7, 11, 13]);
  const c = randInt(3, 7);
  const ans = c * p;
  const stem = `$x=\\sqrt{${p}}$일 때, $${c}x$는 $\\dfrac{1}{x}$의 몇 배인지 구하시오.`;
  const solution = `$${c}x\\div\\dfrac{1}{x}=${c}x^{2}=${c}\\times ${p}=${ans}$배이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3e_u1_1_3_013":function() {
  const _l_res = (function() {
  const p = pick([2, 3, 5]);
  // sqrt(p*1000) is A*sqrt(p*10) => A=10; sqrt(0.p)/sqrt(p*10) = B = 1/10 => AB = 1
  const corr = `$1$`;
  const ds = [`$0.01$`, `$0.1$`, `$10$`, `$100$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$\\sqrt{${p * 1000}}$은 $\\sqrt{${p * 10}}$의 $A$배이고 $\\dfrac{\\sqrt{0.${p}}}{\\sqrt{${p * 10}}}=B$일 때, $AB$의 값을 고르시오.`;
  const solution = `$A=10$, $B=\\dfrac{1}{10}$이므로 $AB=1$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3f_u1_1_2_001":function() {
  const _l_res = (function() {
  const a = randInt(2, 4);
  const b = randInt(2, 5);
  const ok = `$\\sqrt{\\dfrac{${a * a * a * a}}{${b * b * b * b}}}$의 제곱근은 $\\pm\\dfrac{${a}}{${b}}$이다.`;
  const w1 = `$25$는 $5$의 양의 제곱근이다.`;
  const w2 = `$-4$는 $-16$의 음의 제곱근이다.`;
  const w3 = `$17$의 양의 제곱근은 $\\pm\\sqrt{17}$이다.`;
  const w4 = `$\\sqrt{(-5)^{2}}$의 제곱근은 $\\pm 5$이다.`;
  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);
  const stem = `다음 중에서 옳은 것을 고르시오.`;
  const solution = `$\\sqrt{\\dfrac{${a * a * a * a}}{${b * b * b * b}}}=\\dfrac{${a * a}}{${b * b}}$의 제곱근은 $\\pm\\dfrac{${a}}{${b}}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3f_u1_1_2_002":function() {
  const _l_res = (function() {
  const a = randInt(2, 4);
  const b0 = randInt(3, 7);
  const ans = a - (-b0);
  const stem = `$\\sqrt{${a * a * a * a}}$의 양의 제곱근을 $a$, $\\sqrt{(-${b0 * b0})^{2}}$의 음의 제곱근을 $b$라 할 때, $a-b$의 값을 구하시오.`;
  const solution = `$a=${a}$, $b=-${b0}$이므로 $a-b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3f_u1_1_2_010":function() {
  const _l_res = (function() {
  const a = randInt(1, 3);
  const b = randInt(5, 7);
  const lo = Math.ceil(a - Math.sqrt(11));
  const hi = Math.floor(b - Math.sqrt(5));
  const cnt = hi - lo + 1;
  const stem = `두 수 $${a}-\\sqrt{11}$과 $${b}-\\sqrt{5}$ 사이에 있는 정수의 개수를 구하시오.`;
  const solution = `$${lo}$부터 $${hi}$까지 모두 $${cnt}$개이다.`;
  return { stem, choices: [], answer: String(cnt), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3f_u1_1_2_012":function() {
  const _l_res = (function() {
  const corr = `$\\dfrac{a}{10}-100b$`;
  const ds = [`$\\dfrac{a}{10}-10b$`, `$\\dfrac{a}{100}-10b$`, `$\\dfrac{a}{100}-100b$`, `$\\dfrac{a}{1000}-10b$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$\\sqrt{2.7}=a$, $\\sqrt{31}=b$일 때, $\\sqrt{0.027}-\\sqrt{310000}$을 $a$, $b$를 사용하여 나타낸 것을 고르시오.`;
  const solution = `$\\sqrt{0.027}=\\dfrac{a}{10}$, $\\sqrt{310000}=100b$이므로 $\\dfrac{a}{10}-100b$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3f_u1_1_3_002":function() {
  const _l_res = (function() {
  const a = pick([4, 5, 7, 8]);
  const b = pick([9, 11, 13]);
  const ok = `$\\dfrac{${a * a}}{${b * b}}$`;
  const ds = [`$0.009$`, `$0.\\dot{3}$`, `$72$`, `$\\sqrt{196}$`];
  const { choices, answer } = makeChoices(ok, ds);
  const stem = `다음 수의 제곱근 중에서 근호를 사용하지 않고 나타낼 수 있는 것을 고르시오.`;
  const solution = `$\\dfrac{${a * a}}{${b * b}}=\\left(\\dfrac{${a}}{${b}}\\right)^{2}$이므로 제곱근은 $\\pm\\dfrac{${a}}{${b}}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3f_u1_1_3_009":function() {
  const _l_res = (function() {
  const a = randInt(3, 4);
  const b = a + 1;
  // -b < -sqrt(x) < -a => a^2 < x < b^2; and sqrt(120) <= x < sqrt(170) => 11 <= x <= 13
  const minX = Math.max(a * a + 1, 11);
  const maxX = Math.min(b * b - 1, 13);
  let sum = 0;
  for (let x = minX; x <= maxX; x++) sum += x;
  const stem = `두 부등식 $-${b}<-\\sqrt{x}<-${a}$, $\\sqrt{120}\\le x<\\sqrt{170}$을 동시에 만족시키는 자연수 $x$의 값의 합을 구하시오.`;
  const solution = `$${a * a}<x<${b * b}$과 $11\\le x\\le 13$을 동시에 만족하는 자연수 $x$의 합은 $${sum}$이다.`;
  return { stem, choices: [], answer: String(sum), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3f_u1_1_3_013":function() {
  const _l_res = (function() {
  const p = pick([5, 6, 7, 10]);
  const c = randInt(2, 5);
  const ans = c * p;
  const stem = `$x=\\sqrt{${p}}$일 때, $${c}x$는 $\\dfrac{1}{x}$의 몇 배인지 구하시오.`;
  const solution = `$${c}x\\div\\dfrac{1}{x}=${c}x^{2}=${c}\\times ${p}=${ans}$배이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3f_u1_1_3_017":function() {
  const _l_res = (function() {
  const k = randInt(6, 10);
  const ans = 2 * k + 1;
  const ds = [ans - 3, ans - 2, ans - 1, ans + 1].map(v => `$${v}$개`);
  const { choices, answer } = makeChoices(`$${ans}$개`, ds);
  const stem = `자연수 $x$에 대하여 $\\sqrt{x}$의 정수 부분을 $f(x)$라 할 때, $f(x)=${k}$을 만족시키는 자연수 $x$의 개수를 고르시오.`;
  const solution = `$${k * k}\\le x<${(k + 1) * (k + 1)}$이므로 자연수 $x$는 $${ans}$개이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3f_u1_1_3_018":function() {
  const _l_res = (function() {
  const k = randInt(3, 6);
  const ab = k * k;
  const c1 = randInt(5, 8);
  const c2 = randInt(2, 4);
  const ans = (c1 - c2) * k;
  const ds = [ans - 4, ans - 2, ans + 2, ans + 4].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$a>0$, $b>0$이고 $ab=${ab}$일 때, $\\dfrac{${c1}a\\sqrt{b}}{\\sqrt{a}}-\\dfrac{${c2}b\\sqrt{a}}{\\sqrt{b}}$의 값을 고르시오.`;
  const solution = `$${c1}\\sqrt{ab}-${c2}\\sqrt{ab}=${c1 - c2}\\times ${k}=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3g_u1_1_2_001":function() {
  const _l_res = (function() {
  const k = randInt(2, 4);
  const n = k * k * k * k;
  const ok = `$\\sqrt{${n}}$의 제곱근은 $\\pm ${k}$이다.`;
  const w1 = `$\\sqrt{6}$은 $36$의 제곱근이다.`;
  const w2 = `$\\sqrt{(-5)^{2}}$의 음의 제곱근은 $-5$이다.`;
  const w3 = `$(-6)^{2}$의 제곱근은 없다.`;
  const w4 = `음이 아닌 모든 정수의 제곱근은 $2$개이다.`;
  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);
  const stem = `다음 중 옳은 것을 고르시오.`;
  const solution = `$\\sqrt{${n}}=${k * k}$의 제곱근은 $\\pm ${k}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3g_u1_1_2_002":function() {
  const _l_res = (function() {
  const d = pick([4, 6, 7, 9]);
  const ok = `$0.${d * d}$`;
  const ds = [`$12$`, `$40$`, `$0.4$`, `$1000$`];
  const { choices, answer } = makeChoices(ok, ds);
  const stem = `다음 수의 제곱근 중에서 근호를 사용하지 않고 나타낼 수 있는 것을 고르시오.`;
  const solution = `$0.${d * d}=(0.${d})^{2}$이므로 제곱근은 $\\pm 0.${d}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3g_u1_1_2_004":function() {
  const _l_res = (function() {
  const corr = `$2a-2b$`;
  const ds = [`$-2a+2b$`, `$2c$`, `$2a-2c$`, `$0$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$b<a<0<c$일 때, $\\sqrt{(a-b)^{2}}+\\sqrt{(b-c)^{2}}-\\sqrt{(c-a)^{2}}$을 간단히 한 것을 고르시오.`;
  const solution = `$a-b>0$, $b-c<0$, $c-a>0$이므로 $(a-b)+(c-b)-(c-a)=2a-2b$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3g_u1_1_2_007":function() {
  const _l_res = (function() {
  const k = randInt(5, 8);
  const hi = k * k;
  const ans = hi % 2 === 0 ? (hi / 2) - 1 : Math.floor(hi / 2);
  const stem = `$\\sqrt{2n}<${k}$을 만족시키는 자연수 $n$의 개수를 구하시오.`;
  const solution = `$2n<${hi}$이므로 자연수 $n$은 $1$부터 $${ans}$까지 $${ans}$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3g_u1_1_2_012":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  // -k - sqrt(10) to -k + sqrt(10) -> integers from -(k+3) to -(k-3) => 7 integers, sum = -7*k
  const ans = -7 * k;
  const stem = `두 수 $-${k}-\\sqrt{10}$과 $-${k}+\\sqrt{10}$ 사이에 있는 모든 정수의 합을 구하시오.`;
  const solution = `$3<\\sqrt{10}<4$이므로 두 수 사이의 정수는 $-${k + 3}$부터 $${3 - k}$까지이고 합은 $${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3g_u1_1_2_014":function() {
  const _l_res = (function() {
  const k = pick([10, 20, 30, 40]);
  const area = 2 * k * k;
  const ds = [`$10\\sqrt{2}$`, `$10\\sqrt{5}$`, `$20\\sqrt{2}$`, `$40$`, `$30$`].filter(x => x !== `$${k}$`).slice(0, 4);
  const { choices, answer } = makeChoices(`$${k}$`, ds);
  const stem = `다음 그림에서 색칠한 정사각형은 큰 정사각형의 각 변의 중점을 연결하여 만든 것이다. 큰 정사각형의 넓이가 $${area}$일 때, 색칠한 정사각형의 한 변의 길이를 고르시오.`;
  const solution = `색칠한 정사각형의 넓이는 $\\dfrac{${area}}{2}=${k * k}$이므로 한 변의 길이는 $${k}$이다.`;
  let body = `<rect x="25" y="25" width="100" height="100" fill="none" stroke="#111" stroke-width="1.5"/>`;
  body += `<polygon points="75,25 125,75 75,125 25,75" fill="rgba(37,99,235,0.18)" stroke="#111" stroke-width="1.4"/>`;
  const figure = PT.svg(150, 150, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3g_u1_1_2_017":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  const x = 10 * k;
  const stem = `다음 그림의 삼각형(밑변 $\\sqrt{24}\\,\\mathrm{cm}$, 높이 $x\\,\\mathrm{cm}$)과 직사각형(가로 $${k}\\sqrt{50}\\,\\mathrm{cm}$, 세로 $\\sqrt{3}\\,\\mathrm{cm}$)의 넓이가 서로 같을 때, $x$의 값을 구하시오.`;
  const solution = `$\\dfrac{1}{2}\\times\\sqrt{24}\\times x=${k}\\sqrt{50}\\times\\sqrt{3}$에서 $\\sqrt{6}x=${10 * k}\\sqrt{6}$이므로 $x=${x}$이다.`;
  let body = `<polygon points="20,100 100,100 60,25" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>`;
  body += PT.line(60, 25, 60, 100, { sw: 1, dash: '3,3' });
  body += `<rect x="130" y="45" width="90" height="55" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>`;
  body += PT.text(60, 114, `√24 cm`, { fs: 11 }) + PT.text(75, 65, `x cm`, { fs: 11 });
  body += PT.text(175, 114, `${k === 1 ? '' : k}√50 cm`, { fs: 11 }) + PT.text(240, 72, `√3 cm`, { fs: 11 });
  const figure = PT.svg(275, 130, body);
  return { stem, choices: [], answer: String(x), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3g_u1_1_3_001":function() {
  const _l_res = (function() {
  const p = pick([2, 3, 5]);
  const sum = 25 * p;
  const s1 = 9 * p;
  const corr = `$\\sqrt{${s1}}\\,\\mathrm{cm}$`;
  const ds = [`$\\sqrt{${s1 - 9}}\\,\\mathrm{cm}$`, `$\\sqrt{${s1 - 3}}\\,\\mathrm{cm}$`, `$\\sqrt{${s1 + 3}}\\,\\mathrm{cm}$`, `$\\sqrt{${s1 + 6}}\\,\\mathrm{cm}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `닮음비가 $3:4$인 두 정사각형의 넓이의 합이 $${sum}\\,\\mathrm{cm}^{2}$일 때, 작은 정사각형의 한 변의 길이를 고르시오.`;
  const solution = `넓이의 비가 $9:16$이므로 작은 정사각형의 넓이는 $${s1}\\,\\mathrm{cm}^{2}$이고 한 변의 길이는 $\\sqrt{${s1}}\\,\\mathrm{cm}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3g_u1_1_3_002":function() {
  const _l_res = (function() {
  const p = pick([5, 7, 10]);
  const s0 = 64 * p; // step 4 -> area = 64*p / 16 = 4*p -> side = sqrt(4*p)
  const corr = `$\\sqrt{${4 * p}}\\,\\mathrm{cm}$`;
  const ds = [`$\\sqrt{${2 * p}}\\,\\mathrm{cm}$`, `$\\sqrt{${3 * p}}\\,\\mathrm{cm}$`, `$\\sqrt{${8 * p}}\\,\\mathrm{cm}$`, `$\\sqrt{${16 * p}}\\,\\mathrm{cm}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 그림과 같이 한 변의 길이가 $\\sqrt{${s0}}\\,\\mathrm{cm}$인 정사각형 모양의 종이를 각 변의 중점을 꼭짓점으로 하는 정사각형 모양으로 접어 나갈 때, $[4\\text{단계}]$에서 생기는 정사각형의 한 변의 길이를 고르시오.`;
  const solution = `$4$단계의 넓이는 $\\dfrac{${s0}}{2^{4}}=${4 * p}$이므로 한 변의 길이는 $\\sqrt{${4 * p}}\\,\\mathrm{cm}$이다.`;
  let body = `<rect x="20" y="20" width="60" height="60" fill="none" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="100" y="20" width="60" height="60" fill="none" stroke="#111" stroke-width="1.2"/>`;
  body += `<polygon points="130,20 160,50 130,80 100,50" fill="#e2e8f0" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(50, 95, `√${s0} cm`, { fs: 11 }) + PT.text(130, 95, '[1단계]', { fs: 11 }) + PT.text(185, 50, '···', { fs: 14 });
  const figure = PT.svg(210, 110, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3g_u1_1_3_007":function() {
  const _l_res = (function() {
  // (40+x) and (34-x) both squares -> sum = 74 = 49 + 25 => x = 9!
  // Also: 74 = 49+25; 65 = 49+16; 50 = 25+25; 85 = 49+36
  const cfg = pick([
    { a: 40, b: 34, x: 9 },
    { a: 10, b: 15, x: 6 }, // 49 + 16
    { a: 50, b: 15, x: 14 }, // 49 + 16
    { a: 15, b: 35, x: 10 }  // 25 + 25
  ]);
  const stem = `다음 그림과 같은 정사각형 모양의 색종이 $A$, $B$가 있다. 두 색종이의 넓이가 $${cfg.a}+x$, $${cfg.b}-x$이고, $x$는 자연수이다. 각 변의 길이가 모두 자연수일 때, $x$의 값을 구하시오.`;
  const solution = `두 넓이의 합이 $${cfg.a + cfg.b}$인 두 제곱수를 찾으면 $x=${cfg.x}$이다.`;
  let body = `<rect x="20" y="25" width="70" height="70" fill="#fef9c3" stroke="#111" stroke-width="1.4"/>`;
  body += `<rect x="110" y="35" width="60" height="60" fill="#dcfce7" stroke="#111" stroke-width="1.4"/>`;
  body += PT.text(55, 60, `A (${cfg.a}+x)`, { fs: 11 }) + PT.text(140, 65, `B (${cfg.b}-x)`, { fs: 11 });
  const figure = PT.svg(190, 115, body);
  return { stem, choices: [], answer: String(cfg.x), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3g_u1_1_3_011":function() {
  const _l_res = (function() {
  const k = randInt(4, 8);
  const ab = k * k;
  const ans = 4 * k;
  const stem = `$a>0$, $b>0$이고 $ab=${ab}$일 때, $\\dfrac{a\\sqrt{9b}}{\\sqrt{a}}+\\dfrac{b\\sqrt{a}}{\\sqrt{b}}$의 값을 구하시오.`;
  const solution = `$3\\sqrt{ab}+\\sqrt{ab}=4\\sqrt{ab}=4\\times ${k}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3g_u1_1_3_012":function() {
  const _l_res = (function() {
  const corr = `$20a+\\dfrac{3}{100}b$`;
  const ds = [`$20a+\\dfrac{3}{10}b$`, `$20a+\\dfrac{1}{100}b$`, `$10a+\\dfrac{3}{100}b$`, `$25a+\\dfrac{3}{100}b$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$\\sqrt{5}=a$, $\\sqrt{10}=b$일 때, $\\sqrt{0.009}+\\sqrt{2000}$을 $a$, $b$를 이용하여 나타낸 것을 고르시오.`;
  const solution = `$\\sqrt{0.009}=\\dfrac{3}{100}\\sqrt{10}=\\dfrac{3}{100}b$, $\\sqrt{2000}=20\\sqrt{5}=20a$이므로 $20a+\\dfrac{3}{100}b$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3g_u1_1_3_013":function() {
  const _l_res = (function() {
  const h = randInt(3, 6);
  // 3*sqrt(2) * sqrt(6) * h*sqrt(3) = 18*h
  const vol = 18 * h;
  const corr = `$${h}\\sqrt{3}\\,\\mathrm{cm}$`;
  const ds = [`$2\\sqrt{3}\\,\\mathrm{cm}$`, `$3\\sqrt{3}\\,\\mathrm{cm}$`, `$${h}\\sqrt{2}\\,\\mathrm{cm}$`, `$6\\sqrt{2}\\,\\mathrm{cm}$`].filter(x => x !== corr).slice(0, 4);
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `가로의 길이가 $3\\sqrt{2}\\,\\mathrm{cm}$, 세로의 길이가 $\\sqrt{6}\\,\\mathrm{cm}$인 직육면체의 부피가 $${vol}\\,\\mathrm{cm}^{3}$일 때, 이 직육면체의 높이를 고르시오.`;
  const solution = `높이는 $\\dfrac{${vol}}{3\\sqrt{2}\\times\\sqrt{6}}=\\dfrac{${vol}}{6\\sqrt{3}}=${h}\\sqrt{3}\\,\\mathrm{cm}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3g_u1_1_3_014":function() {
  const _l_res = (function() {
  // 3x3 magic square with row1: -1-sqrt(5), 4+3sqrt(5), -3+sqrt(80) => sum = 6*sqrt(5)
  // row2 col1: 2*sqrt(5) -> row3 col1 = 3*sqrt(5) -> wait: row3 col3 = x = 1+5*sqrt(5)?
  const k = randInt(0, 2);
  const corr = `$${1 + k}+5\\sqrt{5}$`;
  const ds = [`$-1-5\\sqrt{5}$`, `$-1-\\sqrt{5}$`, `$${1 + k}+3\\sqrt{5}$`, `$${2 + k}+5\\sqrt{5}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 표에서 가로, 세로, 대각선 위에 있는 세 수의 합이 모두 같을 때, $x$의 값을 고르시오.`;
  const solution = `첫째 줄의 합이 $6\\sqrt{5}$이므로 각 줄의 합을 $6\\sqrt{5}$로 맞추어 계산하면 $x=${1 + k}+5\\sqrt{5}$이다.`;
  let body = `<rect x="10" y="10" width="240" height="105" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
  body += PT.line(10, 45, 250, 45) + PT.line(10, 80, 250, 80) + PT.line(90, 10, 90, 115) + PT.line(170, 10, 170, 115);
  body += PT.text(50, 28, `-${1 + k}-√5`, { fs: 11 }) + PT.text(130, 28, `${4 + 2 * k}+3√5`, { fs: 11 }) + PT.text(210, 28, `-${3 + k}+√80`, { fs: 11 });
  body += PT.text(50, 62, '2√5', { fs: 11 }) + PT.text(210, 98, 'x', { fs: 12, italic: true });
  const figure = PT.svg(260, 125, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3g_u1_1_3_015":function() {
  const _l_res = (function() {
  const s = pick([1, 2, 3]);
  // 4 horizontal/vertical + 3 diagonals = 4*s + 3*s*sqrt(2)
  const a = 4 * s, b = 3 * s;
  const corr = `$${a}+${b}\\sqrt{2}$`;
  const ds = [`$${2 * a}+${s}\\sqrt{2}$`, `$${a + 4}+${2 * s}\\sqrt{2}$`, `$${a}+${2 * s}\\sqrt{2}$`, `$${2 * s}+${4 * s}\\sqrt{2}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 그림과 같이 한 변의 길이가 $${s}$인 정사각형과 그 대각선으로 이루어진 도로망이 있다. $P$ 지점에서 $Q$ 지점까지 가는 길의 최단 거리를 고르시오.`;
  const solution = `대각선 $3$개와 직선 변 $4$개를 지나는 경로가 최단 거리이므로 $${a}+${b}\\sqrt{2}$이다.`;
  let body = '';
  for (let i = 0; i <= 4; i++) body += PT.line(20 + i * 35, 20, 20 + i * 35, 125, { sw: 1.1 });
  for (let j = 0; j <= 3; j++) body += PT.line(20, 20 + j * 35, 160, 20 + j * 35, { sw: 1.1 });
  body += PT.line(20, 20, 125, 125, { sw: 1.1, col: '#2563eb' });
  body += PT.dot(20, 20, 3.5, '#dc2626') + PT.text(12, 14, 'P', { fs: 12 }) + PT.dot(160, 125, 3.5, '#dc2626') + PT.text(168, 132, 'Q', { fs: 12 });
  const figure = PT.svg(185, 145, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3h_u1_1_2_001":function() {
  const _l_res = (function() {
  const a = randInt(3, 7);
  const b0 = randInt(5, 9);
  const ans = a + b0;
  const stem = `$${a * a}$의 양의 제곱근을 $a$, $${b0 * b0}$의 음의 제곱근을 $b$라고 할 때, $a-b$의 값을 구하시오.`;
  const solution = `$a=${a}$, $b=-${b0}$이므로 $a-b=${a}-(-${b0})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3h_u1_1_2_002":function() {
  const _l_res = (function() {
  const a = randInt(4, 9);
  const ok = `$${a * a}$의 제곱근은 $2$개이다.`;
  const w1 = `$\\sqrt{16}$의 제곱근은 $4$이다.`;
  const w2 = `$-36$의 제곱근은 $\\pm 6$이다.`;
  const w3 = `$(-11)^{2}$의 제곱근은 $-11$이다.`;
  const w4 = `$\\sqrt{0.16}=\\pm 0.4$이다.`;
  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);
  const stem = `다음 중 옳은 것을 고르시오.`;
  const solution = `양수 $${a * a}$의 제곱근은 $\\pm ${a}$로 $2$개이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3h_u1_1_2_004":function() {
  const _l_res = (function() {
  const m = randInt(1, 4);
  const n = m + 1;
  // m < a < n => (m-a) < 0, (n-a) > 0 => (a-m) - (n-a) = 2a - (m+n)
  const s = m + n;
  const corr = `$2a-${s}$`;
  const ds = [`$-2a-${s}$`, `$-2a+${s}$`, `$-2a$`, `$2a$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$${m}<a<${n}$일 때, $\\sqrt{(${m}-a)^{2}}-\\sqrt{(${n}-a)^{2}}$을 간단히 한 것을 고르시오.`;
  const solution = `$${m}-a<0$, $${n}-a>0$이므로 $(a-${m})-(${n}-a)=2a-${s}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3h_u1_1_2_005":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  // k < a < b => (a-k) + (b-k) - (b-a) = 2a - 2k
  const corr = `$2a-${2 * k}$`;
  const ds = [`$2b-${2 * k}$`, `$-2a+${2 * k}$`, `$2a-2b$`, `$2b$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$${k}<a<b$일 때, $\\sqrt{(${k}-a)^{2}}+\\sqrt{(b-${k})^{2}}-\\sqrt{(a-b)^{2}}$을 간단히 한 것을 고르시오.`;
  const solution = `$(a-${k})+(b-${k})-(b-a)=2a-${2 * k}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3h_u1_1_2_015":function() {
  const _l_res = (function() {
  const a = pick([2, 3, 5]);
  const b = pick([2, 4, 5]);
  const c = 3;
  const ans = a + b + c;
  const stem = `$\\sqrt{${25 * a}}=5\\sqrt{a}$, $\\sqrt{\\dfrac{${9 * 7}}{${b * b}}}=\\dfrac{c\\sqrt{7}}{b}$일 때, $a+b+c$의 값을 구하시오. (단, $a$는 자연수이고, $b$와 $c$는 서로소인 자연수이다.)`;
  const solution = `$a=${a}$, $b=${b}$, $c=3$이므로 $a+b+c=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3h_u1_1_2_020":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  const p = pick([5, 6, 7]); // 2 < sqrt(p) < 3
  // k + sqrt(p): a = k+2, b = sqrt(p)-2 => a-b = k+4 - sqrt(p)
  const m = k + 4;
  const corr = `$${m}-\\sqrt{${p}}$`;
  const ds = [`$${m - 4}-\\sqrt{${p}}$`, `$${m - 2}-\\sqrt{${p}}$`, `$${m - 4}+\\sqrt{${p}}$`, `$${m}+\\sqrt{${p}}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$${k}+\\sqrt{${p}}$의 정수 부분을 $a$, 소수 부분을 $b$라고 할 때, $a-b$의 값을 고르시오.`;
  const solution = `$a=${k + 2}$, $b=\\sqrt{${p}}-2$이므로 $a-b=${m}-\\sqrt{${p}}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3h_u1_1_3_001":function() {
  const _l_res = (function() {
  const a = randInt(2, 4);
  const b0 = randInt(5, 8);
  const ans = a - b0;
  const ds = [-5, -1, 9, 16, 1].filter(x => x !== ans).slice(0, 4).map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$\\sqrt{${a * a * a * a}}$의 양의 제곱근을 $a$, $(-${b0})^{2}$의 음의 제곱근을 $b$라고 할 때, $a+b$의 값을 고르시오.`;
  const solution = `$a=${a}$, $b=-${b0}$이므로 $a+b=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3h_u1_1_3_002":function() {
  const _l_res = (function() {
  const ans = 2;
  const stem = `다음 중 옳은 것의 개수를 구하시오. ① $16$의 제곱근은 $4$이다. ② $0$의 제곱근은 없다. ③ $-3$은 $-9$의 음의 제곱근이다. ④ $64$의 제곱근은 $2$개이고, 두 수의 합은 $0$이다. ⑤ $7$은 $(-7)^{2}$의 양의 제곱근이다.`;
  const solution = `④와 ⑤가 옳고 ①($\\pm 4$), ②($0$), ③(음수의 제곱근 없음)은 틀리므로 $2$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3h_u1_1_3_004":function() {
  const _l_res = (function() {
  const p = randInt(1, 3);
  const q = randInt(4, 7);
  // -p < a < q => (a+p) - (q-a) = 2a + p - q
  const d = p - q;
  const corr = `$2a${d}$`;
  const ds = [`$2a+${p + q}$`, `$-2a${d}$`, `$${p + q}$`, `$-${p + q}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$-${p}<a<${q}$일 때, $\\sqrt{(a+${p})^{2}}-\\sqrt{(a-${q})^{2}}$을 간단히 한 것을 고르시오.`;
  const solution = `$a+${p}>0$, $a-${q}<0$이므로 $(a+${p})-(${q}-a)=2a${d}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3h_u1_1_3_006":function() {
  const _l_res = (function() {
  const cfg = pick([
    { a: 8, b: 15, c: 17 },
    { a: 5, b: 12, c: 13 },
    { a: 7, b: 24, c: 25 },
    { a: 6, b: 8, c: 10 }
  ]);
  const stem = `다음 그림과 같은 직각삼각형에서 $x$의 값을 구하시오.`;
  const solution = `피타고라스 정리에 의해 $x=\\sqrt{${cfg.a}^{2}+${cfg.b}^{2}}=${cfg.c}$이다.`;
  const figure = PT.drawRightTri({ acLabel: `${cfg.b} cm`, bcLabel: `${cfg.a} cm`, abLabel: `x cm` });
  return { stem, choices: [], answer: String(cfg.c), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3h_u1_1_3_011":function() {
  const _l_res = (function() {
  const x = pick([20.1, 21.3, 22.2]);
  const y = pick([23.4, 24.5]);
  const vx = Math.sqrt(x).toFixed(3);
  const vy = Math.sqrt(y).toFixed(3);
  const ans = (x + y).toFixed(1);
  const stem = `다음 제곱근표에서 $\\sqrt{x}$의 값은 $${vx}$, $\\sqrt{y}$의 값은 $${vy}$일 때, $x+y$의 값을 구하시오.`;
  const solution = `제곱근표에서 $x=${x}$, $y=${y}$이므로 $x+y=${ans}$이다.`;
  let body = `<rect x="10" y="10" width="260" height="105" fill="#fff" stroke="#111" stroke-width="1.2"/>`;
  body += PT.line(10, 35, 270, 35) + PT.line(55, 10, 55, 115);
  const rx = Math.floor(x), cx = Math.round((x - rx) * 10);
  const ry = Math.floor(y), cy = Math.round((y - ry) * 10);
  body += PT.text(32, 22, '수', { fs: 11 }) + PT.text(110, 22, String(cx), { fs: 11 }) + PT.text(210, 22, String(cy), { fs: 11 });
  body += PT.text(32, 55, String(rx), { fs: 11 }) + PT.text(110, 55, vx, { fs: 11 });
  body += PT.text(32, 90, String(ry), { fs: 11 }) + PT.text(210, 90, vy, { fs: 11 });
  const figure = PT.svg(280, 125, body);
  return { stem, choices: [], answer: ans, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3h_u1_1_3_018":function() {
  const _l_res = (function() {
  const p = pick([3, 5, 7]);
  const a1 = 25 * p, a2 = 4 * p; // sides: 5*sqrt(p) + 2*sqrt(p) = 7*sqrt(p)
  const corr = `$7\\sqrt{${p}}$`;
  const ds = [`$5\\sqrt{${p}}$`, `$6\\sqrt{${p}}$`, `$8\\sqrt{${p}}$`, `$9\\sqrt{${p}}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 그림과 같이 넓이가 각각 $${a1}$, $${a2}$인 두 정사각형 $ABCD$와 $DEFG$를 붙여 놓았을 때, $\\overline{AG}$의 길이를 고르시오. (단, 세 점 $A$, $D$, $G$는 일직선 위에 있다.)`;
  const solution = `$\\overline{AD}=5\\sqrt{${p}}$, $\\overline{DG}=2\\sqrt{${p}}$이므로 $\\overline{AG}=7\\sqrt{${p}}$이다.`;
  let body = `<rect x="20" y="20" width="80" height="80" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>`;
  body += `<rect x="100" y="68" width="32" height="32" fill="#fef9c3" stroke="#111" stroke-width="1.4"/>`;
  body += PT.text(20, 112, 'A', { fs: 11 }) + PT.text(100, 112, 'D', { fs: 11 }) + PT.text(132, 112, 'G', { fs: 11 });
  body += PT.text(60, 60, String(a1), { fs: 12 }) + PT.text(116, 84, String(a2), { fs: 11 });
  const figure = PT.svg(160, 125, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3i_u1_1_2_001":function() {
  const _l_res = (function() {
  const a = randInt(4, 8);
  const b = randInt(3, 6);
  const ans = a * b;
  const ds = [ans - 4, ans - 2, ans + 2, ans + 4].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `양수 $a$, $b$에 대하여 $a^{2}=${a * a}$, $b=\\sqrt{${b * b}}$일 때, $ab$의 값을 고르시오.`;
  const solution = `$a=${a}$, $b=${b}$이므로 $ab=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3i_u1_1_2_002":function() {
  const _l_res = (function() {
  const d = pick([2, 3, 4]);
  const wrong = `$0.${d}$의 음의 제곱근은 $-0.${d / 2}$이다.`;
  const wrongFixed = `$0.4$의 음의 제곱근은 $-0.2$이다.`;
  const ok1 = `$0$의 제곱근은 $0$뿐이다.`;
  const ok2 = `$49$의 제곱근은 $\\pm 7$이다.`;
  const ok3 = `제곱근 $64$는 $8$이다.`;
  const ok4 = `$(-5)^{2}$의 제곱근은 $\\pm 5$이다.`;
  const { choices, answer } = makeChoices(wrongFixed, [ok1, ok2, ok3, ok4]);
  const stem = `다음 중에서 옳지 않은 것을 고르시오.`;
  const solution = `$(-0.2)^{2}=0.04$이므로 $0.4$의 음의 제곱근은 $-\\sqrt{0.4}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3i_u1_1_2_003":function() {
  const _l_res = (function() {
  const s = randInt(5, 9);
  const b = pick([3, 5, 6, 7]);
  const ans = s * s - b;
  const stem = `다음 그림은 한 변의 길이가 $${s}\\,\\mathrm{cm}$인 정사각형에서 한 변의 길이가 $\\sqrt{${b}}\\,\\mathrm{cm}$인 정사각형을 잘라 낸 것이다. 이때 색칠한 부분과 넓이가 같은 정사각형의 한 변의 길이가 $\\sqrt{a}\\,\\mathrm{cm}$일 때, 자연수 $a$의 값을 구하시오.`;
  const solution = `색칠한 부분의 넓이는 $${s}^{2}-(\\sqrt{${b}})^{2}=${ans}\\,\\mathrm{cm}^{2}$이므로 $a=${ans}$이다.`;
  let body = `<rect x="25" y="20" width="90" height="90" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>`;
  body += `<rect x="85" y="20" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
  body += PT.text(70, 124, `${s} cm`, { fs: 11 }) + PT.text(132, 35, `√${b} cm`, { fs: 11 });
  const figure = PT.svg(165, 138, body);
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3i_u1_1_2_005":function() {
  const _l_res = (function() {
  const ans = 3;
  const stem = `다음 수 중에서 근호를 사용하지 않고 나타낼 수 있는 것의 개수를 구하시오. $\\sqrt{196}$, $\\sqrt{0.9}$, $\\sqrt{\\dfrac{25}{64}}$, $\\sqrt{48}$, $\\sqrt{0.\\dot{4}}$, $\\sqrt{\\dfrac{7}{16}}$`;
  const solution = `$\\sqrt{196}=14$, $\\sqrt{\\dfrac{25}{64}}=\\dfrac{5}{8}$, $\\sqrt{0.\\dot{4}}=\\dfrac{2}{3}$의 $3$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3i_u1_1_2_007":function() {
  const _l_res = (function() {
  const m = randInt(1, 3);
  const n = randInt(4, 7);
  // m < a < n => (a-m) - (n-a) = 2a - (m+n)
  const s = m + n;
  const corr = `$2a-${s}$`;
  const ds = [`$-${n - m}$`, `$-2a$`, `$2a+${n - m}$`, `$${s}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$${m}<a<${n}$일 때, $\\sqrt{(${m}-a)^{2}}-\\sqrt{(${n}-a)^{2}}$을 간단히 한 것을 고르시오.`;
  const solution = `$(a-${m})-(${n}-a)=2a-${s}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3i_u1_1_3_001":function() {
  const _l_res = (function() {
  const aSide = pick([2, 4, 6]);
  const bSide = (aSide * 3) / 2;
  const cSide = (bSide * 5) / 3;
  const stem = `다음 그림과 같이 정사각형 모양의 색종이 $A$, $B$, $C$가 이어 붙어 있다. 색종이 $A$의 넓이는 $${aSide * aSide}\\,\\mathrm{cm}^{2}$이고, 색종이 $B$의 한 변의 길이는 색종이 $A$의 한 변의 길이의 $\\dfrac{3}{2}$배이며, 색종이 $C$의 넓이는 색종이 $B$의 넓이의 $\\dfrac{25}{9}$배이다. 색종이 $C$의 한 변의 길이는 몇 $\\mathrm{cm}$인지 구하시오.`;
  const solution = `$A$의 한 변은 $${aSide}$, $B$의 한 변은 $${bSide}$, $C$의 한 변은 $${bSide}\\times\\dfrac{5}{3}=${cSide}\\,\\mathrm{cm}$이다.`;
  let body = `<rect x="20" y="60" width="30" height="30" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="50" y="45" width="45" height="45" fill="#fef9c3" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="95" y="15" width="75" height="75" fill="#dcfce7" stroke="#111" stroke-width="1.3"/>`;
  body += PT.text(35, 75, 'A', { fs: 11 }) + PT.text(72, 67, 'B', { fs: 12 }) + PT.text(132, 52, 'C', { fs: 13 });
  const figure = PT.svg(190, 105, body);
  return { stem, choices: [], answer: String(cSide), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3i_u1_1_3_002":function() {
  const _l_res = (function() {
  const p = pick([3, 5, 7]);
  // 8*sqrt(p) -> area = 64*p -> step 5: area = 64*p / 32 = 2*p
  const ans = 2 * p;
  const stem = `다음 그림과 같이 한 변의 길이가 $8\\sqrt{${p}}\\,\\mathrm{cm}$인 정사각형 모양의 종이를 각 변의 중점을 꼭짓점으로 하는 정사각형 모양으로 접어 나갈 때, $[5\\text{단계}]$에서 생기는 정사각형의 한 변의 길이가 $\\sqrt{a}\\,\\mathrm{cm}$이다. 자연수 $a$의 값을 구하시오.`;
  const solution = `$5$단계 넓이는 $\\dfrac{${64 * p}}{2^{5}}=${ans}$이므로 $a=${ans}$이다.`;
  let body = `<rect x="20" y="20" width="60" height="60" fill="none" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="100" y="20" width="60" height="60" fill="none" stroke="#111" stroke-width="1.2"/>`;
  body += `<polygon points="130,20 160,50 130,80 100,50" fill="#e2e8f0" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(50, 95, `8√${p} cm`, { fs: 11 }) + PT.text(130, 95, '[1단계]', { fs: 11 });
  const figure = PT.svg(185, 110, body);
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3i_u1_1_3_006":function() {
  const _l_res = (function() {
  const lo = randInt(5, 7);
  const hi = lo + 2;
  // -hi < -sqrt(2x) < -lo => lo^2 < 2x < hi^2
  const minX = Math.floor((lo * lo) / 2) + 1;
  const maxX = (hi * hi) % 2 === 0 ? (hi * hi) / 2 - 1 : Math.floor((hi * hi) / 2);
  const ans = maxX - minX + 1;
  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$개`);
  const { choices, answer } = makeChoices(`$${ans}$개`, ds);
  const stem = `부등식 $-${hi}<-\\sqrt{2x}<-${lo}$을 만족시키는 정수 $x$의 개수를 고르시오.`;
  const solution = `$${lo * lo}<2x<${hi * hi}$이므로 정수 $x$는 $${minX}$부터 $${maxX}$까지 $${ans}$개이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3i_u1_1_3_009":function() {
  const _l_res = (function() {
  const k = randInt(4, 8);
  // 7/b * sqrt(b/a) - 1/a * sqrt(a/b) = (7 - 1)/sqrt(ab) = 6/k
  const c1 = k + 1;
  const corr = `$1$`;
  const ds = [`$\\dfrac{1}{6}$`, `$\\dfrac{1}{3}$`, `$\\dfrac{1}{2}$`, `$\\dfrac{3}{2}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$a>0$, $b>0$이고 $\\sqrt{ab}=${k}$일 때, $\\dfrac{${c1}}{b}\\sqrt{\\dfrac{b}{a}}-\\dfrac{1}{a}\\sqrt{\\dfrac{a}{b}}$의 값을 고르시오.`;
  const solution = `$\\dfrac{${c1}}{\\sqrt{ab}}-\\dfrac{1}{\\sqrt{ab}}=\\dfrac{${k}}{${k}}=1$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3i_u1_1_3_011":function() {
  const _l_res = (function() {
  const ok = `$\\sqrt{2000}\\Rightarrow 44.72$`;
  const ds = [`$\\sqrt{0.02}\\Rightarrow 0.04472$`, `$\\sqrt{0.2}\\Rightarrow 1.4142$`, `$\\sqrt{200}\\Rightarrow 44.72$`, `$\\sqrt{20000}\\Rightarrow 447.2$`];
  const { choices, answer } = makeChoices(ok, ds);
  const stem = `$\\sqrt{2}$의 어림한 값은 $1.4142$, $\\sqrt{20}$의 어림한 값은 $4.472$일 때, 다음 수의 어림한 값이 옳은 것을 고르시오.`;
  const solution = `$\\sqrt{2000}=10\\sqrt{20}=44.72$이므로 ${answer}이 옳다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3i_u1_1_3_012":function() {
  const _l_res = (function() {
  const wrong = `$\\sqrt{0.08}=\\dfrac{1}{5x}$`;
  const ds = [`$\\sqrt{56}=2xy$`, `$\\sqrt{98}=7x$`, `$\\sqrt{\\dfrac{8}{7}}=\\dfrac{x^{3}}{y}$`, `$\\sqrt{112}=4y$`];
  const { choices, answer } = makeChoices(wrong, ds);
  const stem = `$x=\\sqrt{2}$, $y=\\sqrt{7}$일 때, 다음 중 옳지 않은 것을 고르시오.`;
  const solution = `$\\sqrt{0.08}=\\dfrac{2\\sqrt{2}}{10}=\\dfrac{x}{5}$이므로 ${answer}이 옳지 않다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3i_u1_1_3_018":function() {
  const _l_res = (function() {
  const k = randInt(7, 9);
  // k - sqrt(10): a = k-4, b = 4 - sqrt(10) => a+3b = k - 4 + 12 - 3*sqrt(10) = (k+8) - 3*sqrt(10)
  const m = k + 8;
  const corr = `$${m}-3\\sqrt{10}$`;
  const ds = [`$${m - 4}-3\\sqrt{10}$`, `$${m - 2}-3\\sqrt{10}$`, `$${m + 1}-3\\sqrt{10}$`, `$${m + 2}-3\\sqrt{10}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$${k}-\\sqrt{10}$의 정수 부분을 $a$, 소수 부분을 $b$라고 할 때, $a+3b$의 값을 고르시오.`;
  const solution = `$a=${k - 4}$, $b=4-\\sqrt{10}$이므로 $a+3b=${m}-3\\sqrt{10}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3i_u1_1_3_019":function() {
  const _l_res = (function() {
  const p = pick([2, 3, 5]);
  // areas p, 4p, 9p -> sides sqrt(p), 2sqrt(p), 3sqrt(p) -> AB+BC = 8*sqrt(p) (approx diagonal/path)
  const k = 8;
  const stem = `다음 그림과 같이 넓이가 각각 $${p}\\,\\mathrm{cm}^{2}$, $${4 * p}\\,\\mathrm{cm}^{2}$, $${9 * p}\\,\\mathrm{cm}^{2}$인 세 정사각형에서 $\\overline{AB}+\\overline{BC}$의 값이 $k\\sqrt{${p}}\\,\\mathrm{cm}$일 때, $k$의 값을 구하시오.`;
  const solution = `세 정사각형의 한 변의 길이의 합을 구하면 $\\overline{AB}+\\overline{BC}=8\\sqrt{${p}}\\,\\mathrm{cm}$이므로 $k=8$이다.`;
  let body = `<rect x="20" y="75" width="25" height="25" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="45" y="50" width="50" height="50" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="95" y="25" width="75" height="75" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>`;
  body += PT.text(20, 112, 'A', { fs: 11 }) + PT.text(70, 42, 'B', { fs: 11 }) + PT.text(170, 112, 'C', { fs: 11 });
  const figure = PT.svg(190, 125, body);
  return { stem, choices: [], answer: String(k), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_2_001":function() {
  const _l_res = (function() {
  const ans = 2;
  const stem = `다음 설명 중 옳지 않은 것의 개수를 구하시오. ① $\\dfrac{1}{16}$의 음의 제곱근은 $-\\dfrac{1}{4}$이다. ② $5$의 제곱근과 $-5$의 제곱근은 서로 같다. ③ 제곱하여 $0.1$이 되는 수는 없다. ④ $(-4)^{2}$의 제곱근은 $\\pm 4$이다. ⑤ $\\sqrt{64}=8$이다.`;
  const solution = `② 음수의 제곱근은 실수 범위에서 없고, ③ $\\pm\\sqrt{0.1}$이 존재하므로 옳지 않은 것은 $2$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_2_002":function() {
  const _l_res = (function() {
  const a0 = randInt(4, 6);
  const b = randInt(7, 10);
  const a = -a0;
  const ans = a + b;
  const ds = [ans - 3, ans - 2, ans + 2, ans + 5].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$\\sqrt{${a0 * a0 * a0 * a0}}$의 음의 제곱근을 $a$, $(-${b})^{2}$의 양의 제곱근을 $b$라고 할 때, $a+b$의 값을 고르시오.`;
  const solution = `$a=-${a0}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_2_003":function() {
  const _l_res = (function() {
  const cnt = pick([3, 4]);
  const sqs = [`$16$`, `$1.44$`, `$\\dfrac{1}{36}$`, `$\\dfrac{9}{16}$`];
  const nonsqs = [`$7.2$`, `$0.9$`];
  const chosen = shuffle(sqs).slice(0, cnt).concat(shuffle(nonsqs).slice(0, 5 - cnt));
  const stem = `다음 수의 제곱근 중 근호를 사용하지 않고 나타낼 수 있는 수의 개수를 구하시오. ${shuffle(chosen).join(', ')}`;
  const solution = `유리수의 제곱인 수의 개수는 $${cnt}$개이다.`;
  return { stem, choices: [], answer: String(cnt), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_2_004":function() {
  const _l_res = (function() {
  const a = randInt(5, 9);
  const b = randInt(a + 1, 12);
  const ans = a * b;
  const stem = `그림과 같이 직사각형 $ABCD$에서 $\\overline{AB}$를 한 변으로 하는 정사각형의 넓이가 $${a * a}$이고 $\\overline{BC}$를 한 변으로 하는 정사각형의 넓이가 $${b * b}$일 때, 직사각형 $ABCD$의 넓이를 구하시오.`;
  const solution = `$\\overline{AB}=${a}$, $\\overline{BC}=${b}$이므로 직사각형 $ABCD$의 넓이는 $${a}\\times ${b}=${ans}$이다.`;
  let body = `<rect x="75" y="25" width="90" height="60" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>`;
  body += `<rect x="15" y="25" width="60" height="60" fill="#fef9c3" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="75" y="85" width="90" height="50" fill="#dcfce7" stroke="#111" stroke-width="1.3"/>`;
  body += PT.text(45, 55, String(a * a), { fs: 12 }) + PT.text(120, 110, String(b * b), { fs: 12 });
  const figure = PT.svg(190, 150, body);
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_2_006":function() {
  const _l_res = (function() {
  const a = randInt(2, 4);
  const b = randInt(5, 8);
  const d = a - b;
  const corr = `$2x${d}$`;
  const ds = [`$${d - 6}$`, `$${b + a}$`, `$-2x${d}$`, `$-2x+${b - a}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$-${a}<x<${b}$일 때, $\\sqrt{(x+${a})^{2}}-\\sqrt{(x-${b})^{2}}$을 간단히 한 식으로 옳은 것을 고르시오.`;
  const solution = `$(x+${a})-(${b}-x)=2x${d}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_2_010":function() {
  const _l_res = (function() {
  const lo = randInt(2, 3);
  const hi = lo + 3;
  // lo^2 < 2x+1 <= hi^2 => minX = floor((lo^2-1)/2)+1, maxX = floor((hi^2-1)/2)
  const minX = Math.floor((lo * lo - 1) / 2) + 1;
  const maxX = Math.floor((hi * hi - 1) / 2);
  const ans = maxX - minX + 1;
  const stem = `$${lo}<\\sqrt{2x+1}\\le ${hi}$를 만족시키는 자연수 $x$의 개수를 구하시오.`;
  const solution = `$${lo * lo}<2x+1\\le ${hi * hi}$에서 $${minX}\\le x\\le ${maxX}$이므로 자연수 $x$는 $${ans}$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_2_019":function() {
  const _l_res = (function() {
  const a = randInt(2, 4);
  const b = a + randInt(1, 2);
  const h = 3;
  // frustum of square pyramid: base1 = b^2, base2 = a^2, height = 3 => vol = (h/3)*(b^2 + ab + a^2) = b^2 + ab + a^2
  const vol = b * b + a * b + a * a;
  const ds = [vol - 6, vol - 3, vol - 1, vol + 2].map(v => `$${v}\\,\\mathrm{cm}^{3}$`);
  const { choices, answer } = makeChoices(`$${vol}\\,\\mathrm{cm}^{3}$`, ds);
  const stem = `그림과 같은 사각뿔대(밑면 넓이 $${b * b}\\,\\mathrm{cm}^{2}$, 윗면 넓이 $${a * a}\\,\\mathrm{cm}^{2}$, 높이 $${h}\\,\\mathrm{cm}$)의 부피를 고르시오.`;
  const solution = `각뿔대의 부피는 $\\dfrac{1}{3}\\times ${h}\\times(${b * b}+\\sqrt{${b * b}\\times ${a * a}}+${a * a})=${vol}\\,\\mathrm{cm}^{3}$이다.`;
  let body = `<polygon points="50,35 110,35 135,100 25,100" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>`;
  body += PT.text(80, 22, `윗면 ${a * a} cm²`, { fs: 11 }) + PT.text(80, 115, `밑면 ${b * b} cm²`, { fs: 11 }) + PT.text(155, 68, `높이 ${h} cm`, { fs: 11 });
  const figure = PT.svg(195, 130, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_3_001":function() {
  const _l_res = (function() {
  const ans = 3;
  const stem = `다음 문장 중 틀린 것은 모두 몇 개인지 구하시오. ① $0.49$의 제곱근은 $0.7$이다. ② $(-4)^{2}$의 제곱근은 $\\pm 4$이다. ③ $-\\left(-\\dfrac{1}{5}\\right)^{2}$의 음의 제곱근은 $-\\dfrac{1}{5}$이다. ④ $1.\\dot{7}$의 제곱근은 $\\pm\\dfrac{4}{3}$이다. ⑤ $\\sqrt{196}$의 양의 제곱근은 $14$이다.`;
  const solution = `①($\\pm 0.7$), ③(음수의 제곱근 없음), ⑤($\\sqrt{14}$)의 $3$개가 틀렸다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_3_002":function() {
  const _l_res = (function() {
  const k = randInt(4, 8);
  // 2k*sqrt(3), 3k*sqrt(3) -> sum of areas = (4+9)*3*k^2 = 39*k^2 -> side = k*sqrt(39)
  // Actually in raw: 12sqrt(3) and 18sqrt(3) -> a=6 => 12=2*6, 18=3*6
  const c1 = 2 * k, c2 = 3 * k;
  const ds = [k - 2, k - 1, k + 1, k + 2].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${k}$`, ds);
  const stem = `한 변의 길이가 각각 $${c1}\\sqrt{3}\\,\\mathrm{cm}$, $${c2}\\sqrt{3}\\,\\mathrm{cm}$인 두 정사각형 모양의 종이를 그림과 같이 오려 붙여 두 정사각형의 넓이의 합과 같은 넓이의 정사각형을 새로 만들었다. 새로 만든 정사각형의 한 변의 길이가 $a\\sqrt{39}\\,\\mathrm{cm}$일 때, $a$의 값을 고르시오.`;
  const solution = `넓이의 합은 $(${c1}\\sqrt{3})^{2}+(${c2}\\sqrt{3})^{2}=39\\times ${k}^{2}$이므로 한 변의 길이는 $${k}\\sqrt{39}\\,\\mathrm{cm}$, 즉 $a=${k}$이다.`;
  let body = `<rect x="20" y="55" width="40" height="40" fill="#fef9c3" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="75" y="35" width="60" height="60" fill="#dcfce7" stroke="#111" stroke-width="1.3"/>`;
  body += PT.text(40, 108, `${c1}√3 cm`, { fs: 10 }) + PT.text(105, 108, `${c2}√3 cm`, { fs: 10 });
  const figure = PT.svg(160, 125, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_3_003":function() {
  const _l_res = (function() {
  const num = randInt(2, 4);
  const den = num + 1;
  // 0 < a < 1, a = num/den => |a - 1/a| = 1/a - a => (a+1/a) - (1/a-a) = 2a => den * { ... } = 2 * num
  const ans = 2 * num;
  const stem = `$0<a<1$이고 $a=\\dfrac{${num}}{${den}}$일 때, $${den}\\left\\{\\left(a+\\dfrac{1}{a}\\right)-\\left|a-\\dfrac{1}{a}\\right|\\right\\}$의 값을 구하시오.`;
  const solution = `$a-\\dfrac{1}{a}<0$이므로 식은 $${den}\\times 2a=2\\times ${num}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_3_004":function() {
  const _l_res = (function() {
  const lo = pick([30, 50, 70]);
  const hi = pick([180, 200, 250]);
  let cnt = 0;
  for (let k = 1; 2 * k * k <= hi; k++) if (2 * k * k >= lo) cnt++;
  const stem = `$${lo}\\le n\\le ${hi}$일 때, $\\sqrt{2n}$이 자연수가 되도록 하는 자연수 $n$의 개수를 구하시오.`;
  const solution = `$n=2k^{2}$ 꼴인 자연수 $n$의 개수는 $${cnt}$개이다.`;
  return { stem, choices: [], answer: String(cnt), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_3_005":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  // B is at k/5 -> 5*B = k
  const stem = `다음 그림에서 수직선 위의 구간 $[0, 1]$을 $5$등분 한 점 중 $0$에서 오른쪽으로 $${k}$번째에 위치한 점 $B$가 나타내는 수의 $5$배를 구하시오.`;
  const solution = `점 $B$가 나타내는 수는 $\\dfrac{${k}}{5}$이므로 $5$배는 $${k}$이다.`;
  const figure = PT.drawNumberLine({ min: 0, max: 1, points: [{ x: k / 5, label: 'B' }] });
  return { stem, choices: [], answer: String(k), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_3_006":function() {
  const _l_res = (function() {
  const k = randInt(2, 4);
  // k <= sqrt(3x) < k+1 => k^2 <= 3x < (k+1)^2
  const minX = Math.ceil((k * k) / 3);
  const maxX = ((k + 1) * (k + 1)) % 3 === 0 ? ((k + 1) * (k + 1)) / 3 - 1 : Math.floor(((k + 1) * (k + 1)) / 3);
  const ans = maxX - minX + 1;
  const stem = `$\\sqrt{3x}$의 정수 부분이 $${k}$인 자연수 $x$의 개수를 구하시오.`;
  const solution = `$${k * k}\\le 3x<${(k + 1) * (k + 1)}$이므로 자연수 $x$는 $${minX}$부터 $${maxX}$까지 $${ans}$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_3_010":function() {
  const _l_res = (function() {
  const s = randInt(2, 4);
  const a = -randInt(3, 5);
  const b = a + s;
  // AC = s*sqrt(2) -> Q = b - s*sqrt(2) => k = s
  const stem = `그림에서 한 변의 길이가 $${s}$인 정사각형 $ABCD$의 대각선에 대하여 $\\overline{AC}=\\overline{AP}$, $\\overline{BD}=\\overline{BQ}$이다. $A$의 좌표가 $${a}$이고 $P$의 좌표가 $${a}+${s}\\sqrt{2}$일 때, $Q$의 좌표가 $${b}-k\\sqrt{2}$이다. $k$의 값을 구하시오.`;
  const solution = `정사각형의 대각선의 길이가 $${s}\\sqrt{2}$이므로 $Q$의 좌표는 $${b}-${s}\\sqrt{2}$, 즉 $k=${s}$이다.`;
  const figure = PT.drawNumberLine({ min: a - 3, max: b + 3, points: [{ x: b - s * Math.SQRT2, label: 'Q' }, { x: a, label: 'A', col: '#111' }, { x: b, label: 'B', col: '#111' }, { x: a + s * Math.SQRT2, label: 'P' }] });
  return { stem, choices: [], answer: String(s), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_3_012":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  const ab = 12 * k * k;
  // a*sqrt(32b/a) - b*sqrt(8a/b) = 4*sqrt(2ab) - 2*sqrt(2ab) = 2*sqrt(2ab) = 2*sqrt(24*k^2) = 4k*sqrt(6)
  const c = 4 * k;
  const stem = `$a>0$, $b>0$이고 $ab=${ab}$일 때, $a\\sqrt{\\dfrac{32b}{a}}-b\\sqrt{\\dfrac{8a}{b}}=c\\sqrt{6}$이다. $c$의 값을 구하시오.`;
  const solution = `$4\\sqrt{2ab}-2\\sqrt{2ab}=2\\sqrt{2ab}=${c}\\sqrt{6}$이므로 $c=${c}$이다.`;
  return { stem, choices: [], answer: String(c), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_3_013":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  const d = k * k;
  const stem = `다음 그림에서 정사각형 $A$, $B$, $C$, $D$의 넓이는 각각 $${8 * d}$, $${4 * d}$, $${2 * d}$, $${d}$이다. 정사각형 $D$의 한 변의 길이를 구하시오.`;
  const solution = `정사각형 $D$의 넓이가 $${d}$이므로 한 변의 길이는 $\\sqrt{${d}}=${k}$이다.`;
  let body = `<rect x="15" y="15" width="75" height="75" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="90" y="37" width="53" height="53" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="143" y="53" width="37" height="37" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="180" y="64" width="26" height="26" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>`;
  body += PT.text(52, 52, `${8 * d}`, { fs: 12 }) + PT.text(116, 64, `${4 * d}`, { fs: 11 }) + PT.text(161, 72, `${2 * d}`, { fs: 10 }) + PT.text(193, 77, `${d}`, { fs: 10 });
  const figure = PT.svg(225, 105, body);
  return { stem, choices: [], answer: String(k), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_3_014":function() {
  const _l_res = (function() {
  // sqrt(3)/2 * (6 - 4*sqrt(2)) + (12 - 2*sqrt(8))/sqrt(3)
  // = 3*sqrt(3) - 2*sqrt(6) + 4*sqrt(3) - (4/3)*sqrt(6) = 7*sqrt(3) - (10/3)*sqrt(6)
  // 3*(7 - 10/3) = 21 - 10 = 11
  const ans = 11;
  const stem = `다음 식을 간단히 하였을 때, $\\sqrt{3}$과 $\\sqrt{6}$의 계수의 합에 $3$을 곱한 값을 구하시오. $\\dfrac{\\sqrt{3}}{2}(6-4\\sqrt{2})+\\dfrac{12-2\\sqrt{8}}{\\sqrt{3}}$`;
  const solution = `식을 정리하면 $7\\sqrt{3}-\\dfrac{10}{3}\\sqrt{6}$이므로 계수의 합에 $3$을 곱하면 $3\\times\\left(7-\\dfrac{10}{3}\\right)=11$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_3_015":function() {
  const _l_res = (function() {
  const p = pick([10, 11, 13, 14, 15]);
  // (3+sqrt(p)) + (6-sqrt(p)) = 9 (integer), so sum of fractional parts a+b = 1!
  const ans = 1;
  const stem = `$3+\\sqrt{${p}}$의 소수 부분을 $a$, $6-\\sqrt{${p}}$의 소수 부분을 $b$라 할 때, $a+b$의 값을 구하시오.`;
  const solution = `$3<\\sqrt{${p}}<4$이므로 $a=\\sqrt{${p}}-3$, $b=4-\\sqrt{${p}}$이다.\n따라서 $a+b=1$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_3_016":function() {
  const _l_res = (function() {
  const k = randInt(5, 9);
  // sqrt(5*k^2) = k*sqrt(5) = k*(a+2) = k*a + 2k
  const ds = [k - 2, k - 1, k + 1, k + 2].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${k}$`, ds);
  const stem = `$\\sqrt{5}$의 소수 부분을 $a$라 할 때, $\\sqrt{${5 * k * k}}$을 $a$를 사용하여 나타내면 $ka+${2 * k}$이다. $k$의 값을 고르시오.`;
  const solution = `$\\sqrt{5}=2+a$이므로 $\\sqrt{${5 * k * k}}=${k}\\sqrt{5}=${k}(a+2)=${k}a+${2 * k}$이다.\n따라서 $k=${k}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_3_017":function() {
  const _l_res = (function() {
  const cfg = pick([
    { R: 5, r: 4, h: 8, a: 128 }, // h = 5 + sqrt(25-16) = 8 => 16*8 = 128
    { R: 10, r: 8, h: 16, a: 1024 },
    { R: 5, r: 3, h: 9, a: 81 }   // h = 5 + 4 = 9 => 9*9 = 81
  ]);
  const stem = `다음 그림과 같이 반지름이 $${cfg.R}\\,\\mathrm{cm}$인 구에 내접하고 밑면의 반지름이 $${cfg.r}\\,\\mathrm{cm}$인 원뿔을 자른다. 원뿔의 부피가 $\\dfrac{a\\pi}{3}\\,\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오. (단, 원뿔의 높이는 구의 반지름보다 크다.)`;
  const solution = `원뿔의 높이는 $${cfg.R}+\\sqrt{${cfg.R}^{2}-${cfg.r}^{2}}=${cfg.h}\\,\\mathrm{cm}$이므로 부피는 $\\dfrac{1}{3}\\pi\\times ${cfg.r}^{2}\\times ${cfg.h}=\\dfrac{${cfg.a}\\pi}{3}\\,\\mathrm{cm}^{3}$이다.`;
  let body = `<circle cx="90" cy="70" r="55" fill="none" stroke="#111" stroke-width="1.4"/>`;
  body += `<polygon points="90,15 50,105 130,105" fill="rgba(37,99,235,0.12)" stroke="#2563eb" stroke-width="1.3"/>`;
  body += PT.line(90, 15, 90, 105, { sw: 1, dash: '3,3' });
  body += PT.text(98, 68, 'O', { fs: 11 }) + PT.text(110, 118, `${cfg.r} cm`, { fs: 11 });
  const figure = PT.svg(180, 135, body);
  return { stem, choices: [], answer: String(cfg.a), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_3_018":function() {
  const _l_res = (function() {
  const s = pick([6, 8, 10, 12]);
  // 4*s + 3*s*sqrt(2) -> a+b = 7*s
  const ans = 7 * s;
  const stem = `다음 그림은 한 변의 길이가 $${s}$인 정사각형 안에 각 변의 중점을 연결한 정사각형을 차례로 그린 것이다. 색칠한 도형의 둘레의 길이가 $a+b\\sqrt{2}$일 때, $a+b$의 값을 구하시오.`;
  const solution = `각 단계의 정사각형 둘레의 합에서 색칠한 도형의 둘레는 $${4 * s}+${3 * s}\\sqrt{2}$이므로 $a+b=${ans}$이다.`;
  let body = `<rect x="25" y="25" width="100" height="100" fill="none" stroke="#111" stroke-width="1.4"/>`;
  body += `<polygon points="75,25 125,75 75,125 25,75" fill="rgba(37,99,235,0.12)" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="50" y="50" width="50" height="50" fill="white" stroke="#111" stroke-width="1.3"/>`;
  body += PT.text(75, 138, `${s} cm`, { fs: 11 });
  const figure = PT.svg(150, 150, body);
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_3_019":function() {
  const _l_res = (function() {
  const a = randInt(2, 4);
  const b = a + 1;
  const tot = a + b;
  // total side = a + b, room A area = a^2, room B area = b^2 -> bathroom height = a
  const stem = `한 변의 길이가 $${tot}\\,\\mathrm{m}$인 정사각형 모양의 집 평면도를 그림과 같이 네 방으로 나누었다. 방 $A$와 방 $B$는 각각 정사각형이고 넓이는 각각 $${a * a}\\,\\mathrm{m}^{2}$, $${b * b}\\,\\mathrm{m}^{2}$이다. 욕실의 세로의 길이를 구하시오.`;
  const solution = `방 $A$의 한 변의 길이가 $${a}\\,\\mathrm{m}$, 방 $B$의 한 변의 길이가 $${b}\\,\\mathrm{m}$이므로 욕실의 세로의 길이는 $${tot}-${b}=${a}\\,\\mathrm{m}$이다.`;
  let body = `<rect x="20" y="20" width="110" height="110" fill="none" stroke="#111" stroke-width="1.5"/>`;
  body += PT.line(83, 20, 83, 130, { sw: 1.2 }) + PT.line(20, 83, 130, 83, { sw: 1.2 });
  body += PT.text(51, 51, `방 B (${b * b})`, { fs: 10 }) + PT.text(106, 51, '주방', { fs: 10 }) + PT.text(51, 106, '욕실', { fs: 10 }) + PT.text(106, 106, `방 A (${a * a})`, { fs: 10 });
  const figure = PT.svg(155, 150, body);
  return { stem, choices: [], answer: String(a), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_01_m3_f3j_u1_1_3_020":function() {
  const _l_res = (function() {
  const c1 = randInt(2, 4);
  const c2 = randInt(4, 6);
  const c3 = randInt(7, 9);
  // min(7, 3+sqrt(3)) = 3+sqrt(3); min(5-sqrt(2), 5-sqrt(5)) = 5-sqrt(5); min(8, 9+sqrt(2)) = 8
  // sum = (3+sqrt(3)) - (5-sqrt(5)) - 8 = -10 + sqrt(3) + sqrt(5)
  const p = c1 - c2 - c3;
  const stem = `$(a, b)$는 두 수 $a$와 $b$ 중 작은 값을 나타낸다. 다음 식을 $p+\\sqrt{3}+\\sqrt{5}$ 꼴로 나타낼 때 정수 $p$의 값을 구하시오. $(${c1 + 4}, ${c1}+\\sqrt{3})-(${c2}-\\sqrt{2}, ${c2}-\\sqrt{5})-(${c3}, ${c3 + 1}+\\sqrt{2})$`;
  const solution = `$(${c1 + 4}, ${c1}+\\sqrt{3})=${c1}+\\sqrt{3}$, $(${c2}-\\sqrt{2}, ${c2}-\\sqrt{5})=${c2}-\\sqrt{5}$, $(${c3}, ${c3 + 1}+\\sqrt{2})=${c3}$이므로\n$(${c1}+\\sqrt{3})-(${c2}-\\sqrt{5})-${c3}=${p}+\\sqrt{3}+\\sqrt{5}$이다. 따라서 $p=${p}$이다.`;
  return { stem, choices: [], answer: String(p), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_91_01_01_m3_f3a_u1_1_2_001": 3, "f1_91_01_01_m3_f3a_u1_1_2_003": 2, "f1_91_01_01_m3_f3a_u1_1_2_006": 3, "f1_91_01_01_m3_f3a_u1_1_2_013": 2, "f1_91_01_01_m3_f3a_u1_1_2_014": 2, "f1_91_01_01_m3_f3a_u1_1_2_015": 3, "f1_91_01_01_m3_f3a_u1_1_3_001": 2, "f1_91_01_01_m3_f3a_u1_1_3_003": 2, "f1_91_01_01_m3_f3a_u1_1_3_006": 3, "f1_91_01_01_m3_f3a_u1_1_3_007": 4, "f1_91_01_01_m3_f3a_u1_1_3_008": 3, "f1_91_01_01_m3_f3a_u1_1_3_009": 4, "f1_91_01_01_m3_f3a_u1_1_3_013": 3, "f1_91_01_01_m3_f3a_u1_1_3_014": 3, "f1_91_01_01_m3_f3a_u1_1_3_019": 4, "f1_91_01_01_m3_f3b_u1_1_2_003": 4, "f1_91_01_01_m3_f3b_u1_1_2_004": 4, "f1_91_01_01_m3_f3b_u1_1_2_008": 4, "f1_91_01_01_m3_f3b_u1_1_2_010": 4, "f1_91_01_01_m3_f3b_u1_1_2_011": 4, "f1_91_01_01_m3_f3b_u1_1_2_014": 3, "f1_91_01_01_m3_f3b_u1_1_2_015": 4, "f1_91_01_01_m3_f3b_u1_1_2_020": 3, "f1_91_01_01_m3_f3b_u1_1_3_001": 3, "f1_91_01_01_m3_f3b_u1_1_3_002": 4, "f1_91_01_01_m3_f3b_u1_1_3_007": 4, "f1_91_01_01_m3_f3b_u1_1_3_012": 3, "f1_91_01_01_m3_f3b_u1_1_3_013": 3, "f1_91_01_01_m3_f3b_u1_1_3_014": 4, "f1_91_01_01_m3_f3c_u1_1_2_001": 2, "f1_91_01_01_m3_f3c_u1_1_2_002": 3, "f1_91_01_01_m3_f3c_u1_1_2_003": 3, "f1_91_01_01_m3_f3c_u1_1_2_006": 4, "f1_91_01_01_m3_f3c_u1_1_2_007": 4, "f1_91_01_01_m3_f3c_u1_1_2_014": 3, "f1_91_01_01_m3_f3c_u1_1_2_018": 4, "f1_91_01_01_m3_f3c_u1_1_3_001": 2, "f1_91_01_01_m3_f3c_u1_1_3_002": 3, "f1_91_01_01_m3_f3c_u1_1_3_003": 3, "f1_91_01_01_m3_f3c_u1_1_3_006": 4, "f1_91_01_01_m3_f3c_u1_1_3_014": 3, "f1_91_01_01_m3_f3d_u1_1_2_001": 2, "f1_91_01_01_m3_f3d_u1_1_2_002": 3, "f1_91_01_01_m3_f3d_u1_1_2_004": 4, "f1_91_01_01_m3_f3d_u1_1_2_005": 3, "f1_91_01_01_m3_f3d_u1_1_2_006": 3, "f1_91_01_01_m3_f3d_u1_1_2_015": 3, "f1_91_01_01_m3_f3d_u1_1_3_001": 2, "f1_91_01_01_m3_f3d_u1_1_3_002": 2, "f1_91_01_01_m3_f3d_u1_1_3_004": 3, "f1_91_01_01_m3_f3d_u1_1_3_005": 3, "f1_91_01_01_m3_f3d_u1_1_3_007": 3, "f1_91_01_01_m3_f3d_u1_1_3_016": 3, "f1_91_01_01_m3_f3e_u1_1_2_001": 2, "f1_91_01_01_m3_f3e_u1_1_2_003": 4, "f1_91_01_01_m3_f3e_u1_1_2_006": 3, "f1_91_01_01_m3_f3e_u1_1_2_009": 4, "f1_91_01_01_m3_f3e_u1_1_2_011": 3, "f1_91_01_01_m3_f3e_u1_1_2_012": 4, "f1_91_01_01_m3_f3e_u1_1_2_014": 4, "f1_91_01_01_m3_f3e_u1_1_2_017": 4, "f1_91_01_01_m3_f3e_u1_1_3_001": 3, "f1_91_01_01_m3_f3e_u1_1_3_002": 4, "f1_91_01_01_m3_f3e_u1_1_3_012": 3, "f1_91_01_01_m3_f3e_u1_1_3_013": 4, "f1_91_01_01_m3_f3f_u1_1_2_001": 2, "f1_91_01_01_m3_f3f_u1_1_2_002": 3, "f1_91_01_01_m3_f3f_u1_1_2_010": 4, "f1_91_01_01_m3_f3f_u1_1_2_012": 4, "f1_91_01_01_m3_f3f_u1_1_3_002": 3, "f1_91_01_01_m3_f3f_u1_1_3_009": 4, "f1_91_01_01_m3_f3f_u1_1_3_013": 3, "f1_91_01_01_m3_f3f_u1_1_3_017": 4, "f1_91_01_01_m3_f3f_u1_1_3_018": 4, "f1_91_01_01_m3_f3g_u1_1_2_001": 2, "f1_91_01_01_m3_f3g_u1_1_2_002": 2, "f1_91_01_01_m3_f3g_u1_1_2_004": 4, "f1_91_01_01_m3_f3g_u1_1_2_007": 3, "f1_91_01_01_m3_f3g_u1_1_2_012": 4, "f1_91_01_01_m3_f3g_u1_1_2_014": 3, "f1_91_01_01_m3_f3g_u1_1_2_017": 4, "f1_91_01_01_m3_f3g_u1_1_3_001": 3, "f1_91_01_01_m3_f3g_u1_1_3_002": 3, "f1_91_01_01_m3_f3g_u1_1_3_007": 4, "f1_91_01_01_m3_f3g_u1_1_3_011": 4, "f1_91_01_01_m3_f3g_u1_1_3_012": 4, "f1_91_01_01_m3_f3g_u1_1_3_013": 3, "f1_91_01_01_m3_f3g_u1_1_3_014": 4, "f1_91_01_01_m3_f3g_u1_1_3_015": 4, "f1_91_01_01_m3_f3h_u1_1_2_001": 2, "f1_91_01_01_m3_f3h_u1_1_2_002": 3, "f1_91_01_01_m3_f3h_u1_1_2_004": 4, "f1_91_01_01_m3_f3h_u1_1_2_005": 4, "f1_91_01_01_m3_f3h_u1_1_2_015": 4, "f1_91_01_01_m3_f3h_u1_1_2_020": 4, "f1_91_01_01_m3_f3h_u1_1_3_001": 2, "f1_91_01_01_m3_f3h_u1_1_3_002": 3, "f1_91_01_01_m3_f3h_u1_1_3_004": 4, "f1_91_01_01_m3_f3h_u1_1_3_006": 3, "f1_91_01_01_m3_f3h_u1_1_3_011": 3, "f1_91_01_01_m3_f3h_u1_1_3_018": 4, "f1_91_01_01_m3_f3i_u1_1_2_001": 2, "f1_91_01_01_m3_f3i_u1_1_2_002": 2, "f1_91_01_01_m3_f3i_u1_1_2_003": 3, "f1_91_01_01_m3_f3i_u1_1_2_005": 3, "f1_91_01_01_m3_f3i_u1_1_2_007": 4, "f1_91_01_01_m3_f3i_u1_1_3_001": 4, "f1_91_01_01_m3_f3i_u1_1_3_002": 4, "f1_91_01_01_m3_f3i_u1_1_3_006": 4, "f1_91_01_01_m3_f3i_u1_1_3_009": 4, "f1_91_01_01_m3_f3i_u1_1_3_011": 3, "f1_91_01_01_m3_f3i_u1_1_3_012": 4, "f1_91_01_01_m3_f3i_u1_1_3_018": 4, "f1_91_01_01_m3_f3i_u1_1_3_019": 4, "f1_91_01_01_m3_f3j_u1_1_2_001": 3, "f1_91_01_01_m3_f3j_u1_1_2_002": 2, "f1_91_01_01_m3_f3j_u1_1_2_003": 3, "f1_91_01_01_m3_f3j_u1_1_2_004": 3, "f1_91_01_01_m3_f3j_u1_1_2_006": 4, "f1_91_01_01_m3_f3j_u1_1_2_010": 4, "f1_91_01_01_m3_f3j_u1_1_2_019": 4, "f1_91_01_01_m3_f3j_u1_1_3_001": 3, "f1_91_01_01_m3_f3j_u1_1_3_002": 4, "f1_91_01_01_m3_f3j_u1_1_3_003": 3, "f1_91_01_01_m3_f3j_u1_1_3_004": 3, "f1_91_01_01_m3_f3j_u1_1_3_005": 4, "f1_91_01_01_m3_f3j_u1_1_3_006": 3, "f1_91_01_01_m3_f3j_u1_1_3_010": 4, "f1_91_01_01_m3_f3j_u1_1_3_012": 3, "f1_91_01_01_m3_f3j_u1_1_3_013": 3, "f1_91_01_01_m3_f3j_u1_1_3_014": 3, "f1_91_01_01_m3_f3j_u1_1_3_015": 3, "f1_91_01_01_m3_f3j_u1_1_3_016": 3, "f1_91_01_01_m3_f3j_u1_1_3_017": 4, "f1_91_01_01_m3_f3j_u1_1_3_018": 4, "f1_91_01_01_m3_f3j_u1_1_3_019": 4, "f1_91_01_01_m3_f3j_u1_1_3_020": 3};
const __F1_NAMES={"f1_91_01_01_m3_f3a_u1_1_2_001": "추가 변형 f1_91_01_01_m3_f3a_u1_1_2_001", "f1_91_01_01_m3_f3a_u1_1_2_003": "추가 변형 f1_91_01_01_m3_f3a_u1_1_2_003", "f1_91_01_01_m3_f3a_u1_1_2_006": "추가 변형 f1_91_01_01_m3_f3a_u1_1_2_006", "f1_91_01_01_m3_f3a_u1_1_2_013": "추가 변형 f1_91_01_01_m3_f3a_u1_1_2_013", "f1_91_01_01_m3_f3a_u1_1_2_014": "추가 변형 f1_91_01_01_m3_f3a_u1_1_2_014", "f1_91_01_01_m3_f3a_u1_1_2_015": "추가 변형 f1_91_01_01_m3_f3a_u1_1_2_015", "f1_91_01_01_m3_f3a_u1_1_3_001": "추가 변형 f1_91_01_01_m3_f3a_u1_1_3_001", "f1_91_01_01_m3_f3a_u1_1_3_003": "추가 변형 f1_91_01_01_m3_f3a_u1_1_3_003", "f1_91_01_01_m3_f3a_u1_1_3_006": "추가 변형 f1_91_01_01_m3_f3a_u1_1_3_006", "f1_91_01_01_m3_f3a_u1_1_3_007": "추가 변형 f1_91_01_01_m3_f3a_u1_1_3_007", "f1_91_01_01_m3_f3a_u1_1_3_008": "추가 변형 f1_91_01_01_m3_f3a_u1_1_3_008", "f1_91_01_01_m3_f3a_u1_1_3_009": "추가 변형 f1_91_01_01_m3_f3a_u1_1_3_009", "f1_91_01_01_m3_f3a_u1_1_3_013": "추가 변형 f1_91_01_01_m3_f3a_u1_1_3_013", "f1_91_01_01_m3_f3a_u1_1_3_014": "추가 변형 f1_91_01_01_m3_f3a_u1_1_3_014", "f1_91_01_01_m3_f3a_u1_1_3_019": "추가 변형 f1_91_01_01_m3_f3a_u1_1_3_019", "f1_91_01_01_m3_f3b_u1_1_2_003": "추가 변형 f1_91_01_01_m3_f3b_u1_1_2_003", "f1_91_01_01_m3_f3b_u1_1_2_004": "추가 변형 f1_91_01_01_m3_f3b_u1_1_2_004", "f1_91_01_01_m3_f3b_u1_1_2_008": "추가 변형 f1_91_01_01_m3_f3b_u1_1_2_008", "f1_91_01_01_m3_f3b_u1_1_2_010": "추가 변형 f1_91_01_01_m3_f3b_u1_1_2_010", "f1_91_01_01_m3_f3b_u1_1_2_011": "추가 변형 f1_91_01_01_m3_f3b_u1_1_2_011", "f1_91_01_01_m3_f3b_u1_1_2_014": "추가 변형 f1_91_01_01_m3_f3b_u1_1_2_014", "f1_91_01_01_m3_f3b_u1_1_2_015": "추가 변형 f1_91_01_01_m3_f3b_u1_1_2_015", "f1_91_01_01_m3_f3b_u1_1_2_020": "추가 변형 f1_91_01_01_m3_f3b_u1_1_2_020", "f1_91_01_01_m3_f3b_u1_1_3_001": "추가 변형 f1_91_01_01_m3_f3b_u1_1_3_001", "f1_91_01_01_m3_f3b_u1_1_3_002": "추가 변형 f1_91_01_01_m3_f3b_u1_1_3_002", "f1_91_01_01_m3_f3b_u1_1_3_007": "추가 변형 f1_91_01_01_m3_f3b_u1_1_3_007", "f1_91_01_01_m3_f3b_u1_1_3_012": "추가 변형 f1_91_01_01_m3_f3b_u1_1_3_012", "f1_91_01_01_m3_f3b_u1_1_3_013": "추가 변형 f1_91_01_01_m3_f3b_u1_1_3_013", "f1_91_01_01_m3_f3b_u1_1_3_014": "추가 변형 f1_91_01_01_m3_f3b_u1_1_3_014", "f1_91_01_01_m3_f3c_u1_1_2_001": "추가 변형 f1_91_01_01_m3_f3c_u1_1_2_001", "f1_91_01_01_m3_f3c_u1_1_2_002": "추가 변형 f1_91_01_01_m3_f3c_u1_1_2_002", "f1_91_01_01_m3_f3c_u1_1_2_003": "추가 변형 f1_91_01_01_m3_f3c_u1_1_2_003", "f1_91_01_01_m3_f3c_u1_1_2_006": "추가 변형 f1_91_01_01_m3_f3c_u1_1_2_006", "f1_91_01_01_m3_f3c_u1_1_2_007": "추가 변형 f1_91_01_01_m3_f3c_u1_1_2_007", "f1_91_01_01_m3_f3c_u1_1_2_014": "추가 변형 f1_91_01_01_m3_f3c_u1_1_2_014", "f1_91_01_01_m3_f3c_u1_1_2_018": "추가 변형 f1_91_01_01_m3_f3c_u1_1_2_018", "f1_91_01_01_m3_f3c_u1_1_3_001": "추가 변형 f1_91_01_01_m3_f3c_u1_1_3_001", "f1_91_01_01_m3_f3c_u1_1_3_002": "추가 변형 f1_91_01_01_m3_f3c_u1_1_3_002", "f1_91_01_01_m3_f3c_u1_1_3_003": "추가 변형 f1_91_01_01_m3_f3c_u1_1_3_003", "f1_91_01_01_m3_f3c_u1_1_3_006": "추가 변형 f1_91_01_01_m3_f3c_u1_1_3_006", "f1_91_01_01_m3_f3c_u1_1_3_014": "추가 변형 f1_91_01_01_m3_f3c_u1_1_3_014", "f1_91_01_01_m3_f3d_u1_1_2_001": "추가 변형 f1_91_01_01_m3_f3d_u1_1_2_001", "f1_91_01_01_m3_f3d_u1_1_2_002": "추가 변형 f1_91_01_01_m3_f3d_u1_1_2_002", "f1_91_01_01_m3_f3d_u1_1_2_004": "추가 변형 f1_91_01_01_m3_f3d_u1_1_2_004", "f1_91_01_01_m3_f3d_u1_1_2_005": "추가 변형 f1_91_01_01_m3_f3d_u1_1_2_005", "f1_91_01_01_m3_f3d_u1_1_2_006": "추가 변형 f1_91_01_01_m3_f3d_u1_1_2_006", "f1_91_01_01_m3_f3d_u1_1_2_015": "추가 변형 f1_91_01_01_m3_f3d_u1_1_2_015", "f1_91_01_01_m3_f3d_u1_1_3_001": "추가 변형 f1_91_01_01_m3_f3d_u1_1_3_001", "f1_91_01_01_m3_f3d_u1_1_3_002": "추가 변형 f1_91_01_01_m3_f3d_u1_1_3_002", "f1_91_01_01_m3_f3d_u1_1_3_004": "추가 변형 f1_91_01_01_m3_f3d_u1_1_3_004", "f1_91_01_01_m3_f3d_u1_1_3_005": "추가 변형 f1_91_01_01_m3_f3d_u1_1_3_005", "f1_91_01_01_m3_f3d_u1_1_3_007": "추가 변형 f1_91_01_01_m3_f3d_u1_1_3_007", "f1_91_01_01_m3_f3d_u1_1_3_016": "추가 변형 f1_91_01_01_m3_f3d_u1_1_3_016", "f1_91_01_01_m3_f3e_u1_1_2_001": "추가 변형 f1_91_01_01_m3_f3e_u1_1_2_001", "f1_91_01_01_m3_f3e_u1_1_2_003": "추가 변형 f1_91_01_01_m3_f3e_u1_1_2_003", "f1_91_01_01_m3_f3e_u1_1_2_006": "추가 변형 f1_91_01_01_m3_f3e_u1_1_2_006", "f1_91_01_01_m3_f3e_u1_1_2_009": "추가 변형 f1_91_01_01_m3_f3e_u1_1_2_009", "f1_91_01_01_m3_f3e_u1_1_2_011": "추가 변형 f1_91_01_01_m3_f3e_u1_1_2_011", "f1_91_01_01_m3_f3e_u1_1_2_012": "추가 변형 f1_91_01_01_m3_f3e_u1_1_2_012", "f1_91_01_01_m3_f3e_u1_1_2_014": "추가 변형 f1_91_01_01_m3_f3e_u1_1_2_014", "f1_91_01_01_m3_f3e_u1_1_2_017": "추가 변형 f1_91_01_01_m3_f3e_u1_1_2_017", "f1_91_01_01_m3_f3e_u1_1_3_001": "추가 변형 f1_91_01_01_m3_f3e_u1_1_3_001", "f1_91_01_01_m3_f3e_u1_1_3_002": "추가 변형 f1_91_01_01_m3_f3e_u1_1_3_002", "f1_91_01_01_m3_f3e_u1_1_3_012": "추가 변형 f1_91_01_01_m3_f3e_u1_1_3_012", "f1_91_01_01_m3_f3e_u1_1_3_013": "추가 변형 f1_91_01_01_m3_f3e_u1_1_3_013", "f1_91_01_01_m3_f3f_u1_1_2_001": "추가 변형 f1_91_01_01_m3_f3f_u1_1_2_001", "f1_91_01_01_m3_f3f_u1_1_2_002": "추가 변형 f1_91_01_01_m3_f3f_u1_1_2_002", "f1_91_01_01_m3_f3f_u1_1_2_010": "추가 변형 f1_91_01_01_m3_f3f_u1_1_2_010", "f1_91_01_01_m3_f3f_u1_1_2_012": "추가 변형 f1_91_01_01_m3_f3f_u1_1_2_012", "f1_91_01_01_m3_f3f_u1_1_3_002": "추가 변형 f1_91_01_01_m3_f3f_u1_1_3_002", "f1_91_01_01_m3_f3f_u1_1_3_009": "추가 변형 f1_91_01_01_m3_f3f_u1_1_3_009", "f1_91_01_01_m3_f3f_u1_1_3_013": "추가 변형 f1_91_01_01_m3_f3f_u1_1_3_013", "f1_91_01_01_m3_f3f_u1_1_3_017": "추가 변형 f1_91_01_01_m3_f3f_u1_1_3_017", "f1_91_01_01_m3_f3f_u1_1_3_018": "추가 변형 f1_91_01_01_m3_f3f_u1_1_3_018", "f1_91_01_01_m3_f3g_u1_1_2_001": "추가 변형 f1_91_01_01_m3_f3g_u1_1_2_001", "f1_91_01_01_m3_f3g_u1_1_2_002": "추가 변형 f1_91_01_01_m3_f3g_u1_1_2_002", "f1_91_01_01_m3_f3g_u1_1_2_004": "추가 변형 f1_91_01_01_m3_f3g_u1_1_2_004", "f1_91_01_01_m3_f3g_u1_1_2_007": "추가 변형 f1_91_01_01_m3_f3g_u1_1_2_007", "f1_91_01_01_m3_f3g_u1_1_2_012": "추가 변형 f1_91_01_01_m3_f3g_u1_1_2_012", "f1_91_01_01_m3_f3g_u1_1_2_014": "추가 변형 f1_91_01_01_m3_f3g_u1_1_2_014", "f1_91_01_01_m3_f3g_u1_1_2_017": "추가 변형 f1_91_01_01_m3_f3g_u1_1_2_017", "f1_91_01_01_m3_f3g_u1_1_3_001": "추가 변형 f1_91_01_01_m3_f3g_u1_1_3_001", "f1_91_01_01_m3_f3g_u1_1_3_002": "추가 변형 f1_91_01_01_m3_f3g_u1_1_3_002", "f1_91_01_01_m3_f3g_u1_1_3_007": "추가 변형 f1_91_01_01_m3_f3g_u1_1_3_007", "f1_91_01_01_m3_f3g_u1_1_3_011": "추가 변형 f1_91_01_01_m3_f3g_u1_1_3_011", "f1_91_01_01_m3_f3g_u1_1_3_012": "추가 변형 f1_91_01_01_m3_f3g_u1_1_3_012", "f1_91_01_01_m3_f3g_u1_1_3_013": "추가 변형 f1_91_01_01_m3_f3g_u1_1_3_013", "f1_91_01_01_m3_f3g_u1_1_3_014": "추가 변형 f1_91_01_01_m3_f3g_u1_1_3_014", "f1_91_01_01_m3_f3g_u1_1_3_015": "추가 변형 f1_91_01_01_m3_f3g_u1_1_3_015", "f1_91_01_01_m3_f3h_u1_1_2_001": "추가 변형 f1_91_01_01_m3_f3h_u1_1_2_001", "f1_91_01_01_m3_f3h_u1_1_2_002": "추가 변형 f1_91_01_01_m3_f3h_u1_1_2_002", "f1_91_01_01_m3_f3h_u1_1_2_004": "추가 변형 f1_91_01_01_m3_f3h_u1_1_2_004", "f1_91_01_01_m3_f3h_u1_1_2_005": "추가 변형 f1_91_01_01_m3_f3h_u1_1_2_005", "f1_91_01_01_m3_f3h_u1_1_2_015": "추가 변형 f1_91_01_01_m3_f3h_u1_1_2_015", "f1_91_01_01_m3_f3h_u1_1_2_020": "추가 변형 f1_91_01_01_m3_f3h_u1_1_2_020", "f1_91_01_01_m3_f3h_u1_1_3_001": "추가 변형 f1_91_01_01_m3_f3h_u1_1_3_001", "f1_91_01_01_m3_f3h_u1_1_3_002": "추가 변형 f1_91_01_01_m3_f3h_u1_1_3_002", "f1_91_01_01_m3_f3h_u1_1_3_004": "추가 변형 f1_91_01_01_m3_f3h_u1_1_3_004", "f1_91_01_01_m3_f3h_u1_1_3_006": "추가 변형 f1_91_01_01_m3_f3h_u1_1_3_006", "f1_91_01_01_m3_f3h_u1_1_3_011": "추가 변형 f1_91_01_01_m3_f3h_u1_1_3_011", "f1_91_01_01_m3_f3h_u1_1_3_018": "추가 변형 f1_91_01_01_m3_f3h_u1_1_3_018", "f1_91_01_01_m3_f3i_u1_1_2_001": "추가 변형 f1_91_01_01_m3_f3i_u1_1_2_001", "f1_91_01_01_m3_f3i_u1_1_2_002": "추가 변형 f1_91_01_01_m3_f3i_u1_1_2_002", "f1_91_01_01_m3_f3i_u1_1_2_003": "추가 변형 f1_91_01_01_m3_f3i_u1_1_2_003", "f1_91_01_01_m3_f3i_u1_1_2_005": "추가 변형 f1_91_01_01_m3_f3i_u1_1_2_005", "f1_91_01_01_m3_f3i_u1_1_2_007": "추가 변형 f1_91_01_01_m3_f3i_u1_1_2_007", "f1_91_01_01_m3_f3i_u1_1_3_001": "추가 변형 f1_91_01_01_m3_f3i_u1_1_3_001", "f1_91_01_01_m3_f3i_u1_1_3_002": "추가 변형 f1_91_01_01_m3_f3i_u1_1_3_002", "f1_91_01_01_m3_f3i_u1_1_3_006": "추가 변형 f1_91_01_01_m3_f3i_u1_1_3_006", "f1_91_01_01_m3_f3i_u1_1_3_009": "추가 변형 f1_91_01_01_m3_f3i_u1_1_3_009", "f1_91_01_01_m3_f3i_u1_1_3_011": "추가 변형 f1_91_01_01_m3_f3i_u1_1_3_011", "f1_91_01_01_m3_f3i_u1_1_3_012": "추가 변형 f1_91_01_01_m3_f3i_u1_1_3_012", "f1_91_01_01_m3_f3i_u1_1_3_018": "추가 변형 f1_91_01_01_m3_f3i_u1_1_3_018", "f1_91_01_01_m3_f3i_u1_1_3_019": "추가 변형 f1_91_01_01_m3_f3i_u1_1_3_019", "f1_91_01_01_m3_f3j_u1_1_2_001": "추가 변형 f1_91_01_01_m3_f3j_u1_1_2_001", "f1_91_01_01_m3_f3j_u1_1_2_002": "추가 변형 f1_91_01_01_m3_f3j_u1_1_2_002", "f1_91_01_01_m3_f3j_u1_1_2_003": "추가 변형 f1_91_01_01_m3_f3j_u1_1_2_003", "f1_91_01_01_m3_f3j_u1_1_2_004": "추가 변형 f1_91_01_01_m3_f3j_u1_1_2_004", "f1_91_01_01_m3_f3j_u1_1_2_006": "추가 변형 f1_91_01_01_m3_f3j_u1_1_2_006", "f1_91_01_01_m3_f3j_u1_1_2_010": "추가 변형 f1_91_01_01_m3_f3j_u1_1_2_010", "f1_91_01_01_m3_f3j_u1_1_2_019": "추가 변형 f1_91_01_01_m3_f3j_u1_1_2_019", "f1_91_01_01_m3_f3j_u1_1_3_001": "추가 변형 f1_91_01_01_m3_f3j_u1_1_3_001", "f1_91_01_01_m3_f3j_u1_1_3_002": "추가 변형 f1_91_01_01_m3_f3j_u1_1_3_002", "f1_91_01_01_m3_f3j_u1_1_3_003": "추가 변형 f1_91_01_01_m3_f3j_u1_1_3_003", "f1_91_01_01_m3_f3j_u1_1_3_004": "추가 변형 f1_91_01_01_m3_f3j_u1_1_3_004", "f1_91_01_01_m3_f3j_u1_1_3_005": "추가 변형 f1_91_01_01_m3_f3j_u1_1_3_005", "f1_91_01_01_m3_f3j_u1_1_3_006": "추가 변형 f1_91_01_01_m3_f3j_u1_1_3_006", "f1_91_01_01_m3_f3j_u1_1_3_010": "추가 변형 f1_91_01_01_m3_f3j_u1_1_3_010", "f1_91_01_01_m3_f3j_u1_1_3_012": "추가 변형 f1_91_01_01_m3_f3j_u1_1_3_012", "f1_91_01_01_m3_f3j_u1_1_3_013": "추가 변형 f1_91_01_01_m3_f3j_u1_1_3_013", "f1_91_01_01_m3_f3j_u1_1_3_014": "추가 변형 f1_91_01_01_m3_f3j_u1_1_3_014", "f1_91_01_01_m3_f3j_u1_1_3_015": "추가 변형 f1_91_01_01_m3_f3j_u1_1_3_015", "f1_91_01_01_m3_f3j_u1_1_3_016": "추가 변형 f1_91_01_01_m3_f3j_u1_1_3_016", "f1_91_01_01_m3_f3j_u1_1_3_017": "추가 변형 f1_91_01_01_m3_f3j_u1_1_3_017", "f1_91_01_01_m3_f3j_u1_1_3_018": "추가 변형 f1_91_01_01_m3_f3j_u1_1_3_018", "f1_91_01_01_m3_f3j_u1_1_3_019": "추가 변형 f1_91_01_01_m3_f3j_u1_1_3_019", "f1_91_01_01_m3_f3j_u1_1_3_020": "추가 변형 f1_91_01_01_m3_f3j_u1_1_3_020"};
const __F1_IDS=["f1_91_01_01_m3_f3a_u1_1_2_001", "f1_91_01_01_m3_f3a_u1_1_2_003", "f1_91_01_01_m3_f3a_u1_1_2_006", "f1_91_01_01_m3_f3a_u1_1_2_013", "f1_91_01_01_m3_f3a_u1_1_2_014", "f1_91_01_01_m3_f3a_u1_1_2_015", "f1_91_01_01_m3_f3a_u1_1_3_001", "f1_91_01_01_m3_f3a_u1_1_3_003", "f1_91_01_01_m3_f3a_u1_1_3_006", "f1_91_01_01_m3_f3a_u1_1_3_007", "f1_91_01_01_m3_f3a_u1_1_3_008", "f1_91_01_01_m3_f3a_u1_1_3_009", "f1_91_01_01_m3_f3a_u1_1_3_013", "f1_91_01_01_m3_f3a_u1_1_3_014", "f1_91_01_01_m3_f3a_u1_1_3_019", "f1_91_01_01_m3_f3b_u1_1_2_003", "f1_91_01_01_m3_f3b_u1_1_2_004", "f1_91_01_01_m3_f3b_u1_1_2_008", "f1_91_01_01_m3_f3b_u1_1_2_010", "f1_91_01_01_m3_f3b_u1_1_2_011", "f1_91_01_01_m3_f3b_u1_1_2_014", "f1_91_01_01_m3_f3b_u1_1_2_015", "f1_91_01_01_m3_f3b_u1_1_2_020", "f1_91_01_01_m3_f3b_u1_1_3_001", "f1_91_01_01_m3_f3b_u1_1_3_002", "f1_91_01_01_m3_f3b_u1_1_3_007", "f1_91_01_01_m3_f3b_u1_1_3_012", "f1_91_01_01_m3_f3b_u1_1_3_013", "f1_91_01_01_m3_f3b_u1_1_3_014", "f1_91_01_01_m3_f3c_u1_1_2_001", "f1_91_01_01_m3_f3c_u1_1_2_002", "f1_91_01_01_m3_f3c_u1_1_2_003", "f1_91_01_01_m3_f3c_u1_1_2_006", "f1_91_01_01_m3_f3c_u1_1_2_007", "f1_91_01_01_m3_f3c_u1_1_2_014", "f1_91_01_01_m3_f3c_u1_1_2_018", "f1_91_01_01_m3_f3c_u1_1_3_001", "f1_91_01_01_m3_f3c_u1_1_3_002", "f1_91_01_01_m3_f3c_u1_1_3_003", "f1_91_01_01_m3_f3c_u1_1_3_006", "f1_91_01_01_m3_f3c_u1_1_3_014", "f1_91_01_01_m3_f3d_u1_1_2_001", "f1_91_01_01_m3_f3d_u1_1_2_002", "f1_91_01_01_m3_f3d_u1_1_2_004", "f1_91_01_01_m3_f3d_u1_1_2_005", "f1_91_01_01_m3_f3d_u1_1_2_006", "f1_91_01_01_m3_f3d_u1_1_2_015", "f1_91_01_01_m3_f3d_u1_1_3_001", "f1_91_01_01_m3_f3d_u1_1_3_002", "f1_91_01_01_m3_f3d_u1_1_3_004", "f1_91_01_01_m3_f3d_u1_1_3_005", "f1_91_01_01_m3_f3d_u1_1_3_007", "f1_91_01_01_m3_f3d_u1_1_3_016", "f1_91_01_01_m3_f3e_u1_1_2_001", "f1_91_01_01_m3_f3e_u1_1_2_003", "f1_91_01_01_m3_f3e_u1_1_2_006", "f1_91_01_01_m3_f3e_u1_1_2_009", "f1_91_01_01_m3_f3e_u1_1_2_011", "f1_91_01_01_m3_f3e_u1_1_2_012", "f1_91_01_01_m3_f3e_u1_1_2_014", "f1_91_01_01_m3_f3e_u1_1_2_017", "f1_91_01_01_m3_f3e_u1_1_3_001", "f1_91_01_01_m3_f3e_u1_1_3_002", "f1_91_01_01_m3_f3e_u1_1_3_012", "f1_91_01_01_m3_f3e_u1_1_3_013", "f1_91_01_01_m3_f3f_u1_1_2_001", "f1_91_01_01_m3_f3f_u1_1_2_002", "f1_91_01_01_m3_f3f_u1_1_2_010", "f1_91_01_01_m3_f3f_u1_1_2_012", "f1_91_01_01_m3_f3f_u1_1_3_002", "f1_91_01_01_m3_f3f_u1_1_3_009", "f1_91_01_01_m3_f3f_u1_1_3_013", "f1_91_01_01_m3_f3f_u1_1_3_017", "f1_91_01_01_m3_f3f_u1_1_3_018", "f1_91_01_01_m3_f3g_u1_1_2_001", "f1_91_01_01_m3_f3g_u1_1_2_002", "f1_91_01_01_m3_f3g_u1_1_2_004", "f1_91_01_01_m3_f3g_u1_1_2_007", "f1_91_01_01_m3_f3g_u1_1_2_012", "f1_91_01_01_m3_f3g_u1_1_2_014", "f1_91_01_01_m3_f3g_u1_1_2_017", "f1_91_01_01_m3_f3g_u1_1_3_001", "f1_91_01_01_m3_f3g_u1_1_3_002", "f1_91_01_01_m3_f3g_u1_1_3_007", "f1_91_01_01_m3_f3g_u1_1_3_011", "f1_91_01_01_m3_f3g_u1_1_3_012", "f1_91_01_01_m3_f3g_u1_1_3_013", "f1_91_01_01_m3_f3g_u1_1_3_014", "f1_91_01_01_m3_f3g_u1_1_3_015", "f1_91_01_01_m3_f3h_u1_1_2_001", "f1_91_01_01_m3_f3h_u1_1_2_002", "f1_91_01_01_m3_f3h_u1_1_2_004", "f1_91_01_01_m3_f3h_u1_1_2_005", "f1_91_01_01_m3_f3h_u1_1_2_015", "f1_91_01_01_m3_f3h_u1_1_2_020", "f1_91_01_01_m3_f3h_u1_1_3_001", "f1_91_01_01_m3_f3h_u1_1_3_002", "f1_91_01_01_m3_f3h_u1_1_3_004", "f1_91_01_01_m3_f3h_u1_1_3_006", "f1_91_01_01_m3_f3h_u1_1_3_011", "f1_91_01_01_m3_f3h_u1_1_3_018", "f1_91_01_01_m3_f3i_u1_1_2_001", "f1_91_01_01_m3_f3i_u1_1_2_002", "f1_91_01_01_m3_f3i_u1_1_2_003", "f1_91_01_01_m3_f3i_u1_1_2_005", "f1_91_01_01_m3_f3i_u1_1_2_007", "f1_91_01_01_m3_f3i_u1_1_3_001", "f1_91_01_01_m3_f3i_u1_1_3_002", "f1_91_01_01_m3_f3i_u1_1_3_006", "f1_91_01_01_m3_f3i_u1_1_3_009", "f1_91_01_01_m3_f3i_u1_1_3_011", "f1_91_01_01_m3_f3i_u1_1_3_012", "f1_91_01_01_m3_f3i_u1_1_3_018", "f1_91_01_01_m3_f3i_u1_1_3_019", "f1_91_01_01_m3_f3j_u1_1_2_001", "f1_91_01_01_m3_f3j_u1_1_2_002", "f1_91_01_01_m3_f3j_u1_1_2_003", "f1_91_01_01_m3_f3j_u1_1_2_004", "f1_91_01_01_m3_f3j_u1_1_2_006", "f1_91_01_01_m3_f3j_u1_1_2_010", "f1_91_01_01_m3_f3j_u1_1_2_019", "f1_91_01_01_m3_f3j_u1_1_3_001", "f1_91_01_01_m3_f3j_u1_1_3_002", "f1_91_01_01_m3_f3j_u1_1_3_003", "f1_91_01_01_m3_f3j_u1_1_3_004", "f1_91_01_01_m3_f3j_u1_1_3_005", "f1_91_01_01_m3_f3j_u1_1_3_006", "f1_91_01_01_m3_f3j_u1_1_3_010", "f1_91_01_01_m3_f3j_u1_1_3_012", "f1_91_01_01_m3_f3j_u1_1_3_013", "f1_91_01_01_m3_f3j_u1_1_3_014", "f1_91_01_01_m3_f3j_u1_1_3_015", "f1_91_01_01_m3_f3j_u1_1_3_016", "f1_91_01_01_m3_f3j_u1_1_3_017", "f1_91_01_01_m3_f3j_u1_1_3_018", "f1_91_01_01_m3_f3j_u1_1_3_019", "f1_91_01_01_m3_f3j_u1_1_3_020"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m3_root",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);const r=type.gen(H.rng(seed>>>0));if(r){const fix=(s)=>typeof s!=="string"?s:s.replace(/(?<![0-9])1([a-z])(?=[^a-zA-Z0-9]|$)/g,"$1");for(const k of ["stem","question","solution","explanation"])if(typeof r[k]==="string")r[k]=fix(r[k]);if(Array.isArray(r.choices))r.choices=r.choices.map(fix);}return r;}});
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
"f1_91_01_02_m3_f3a_u1_1_2_007":function() {
  const _l_res = (function() {
  const irr = pick([11, 13, 17, 19, 23]);
  const r1 = pick([2, 3, 4, 5]);
  const r2 = pick([6, 7, 8, 9]);
  const corr = `$\\sqrt{${irr}}$`;
  const ds = [
    `$\\sqrt{0.0${r1 * r1}}$`,
    `$-\\sqrt{${r2 * r2}}$`,
    `$0.\\dot{${pick([1, 2, 4, 5, 7])}}$`,
    `$-\\dfrac{1}{${pick([9, 16, 25])}}$`
  ];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 중 무리수인 것을 고르시오.`;
  const solution = `$\\sqrt{${irr}}$은 근호 안의 수가 제곱수가 아니므로 순환하지 않는 무한소수, 즉 무리수이다.\n나머지는 모두 유리수이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3a_u1_1_2_008":function() {
  const _l_res = (function() {
  const c = randInt(0, 2); // center A on number line
  const dx = pick([1, 2, 3]);
  const dy = pick([1, 2]);
  const r2 = dx * dx + dy * dy;
  // P = c - sqrt(r2), Q = c + sqrt(r2) -> a + b = 2*c
  const ans = 2 * c;
  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].filter(v => v !== ans);
  const { choices, answer } = makeChoices(`$${ans}$`, ds.map(v => `$${v}$`));
  const stem = `다음 그림과 같이 한 눈금의 길이가 $1$인 모눈종이 위에 수직선과 직각삼각형 $ABC$를 그리고, 점 $A$를 중심으로 하고 $\\overline{AC}$를 반지름으로 하는 원을 그렸다. 원과 수직선이 만나는 점 $P$에 대응하는 수를 $a$, 점 $Q$에 대응하는 수를 $b$라고 할 때, $a+b$의 값을 고르시오.`;
  const solution = `$\\overline{AC}=\\sqrt{${dx}^{2}+${dy}^{2}}=\\sqrt{${r2}}$이므로 $a=${c}-\\sqrt{${r2}}$, $b=${c}+\\sqrt{${r2}}$이다.\n따라서 $a+b=${ans}$이다.`;
  // Draw dynamic grid + number line + right triangle + circle arcs
  const min = c - 4, max = c + 4;
  const w = 320, h = 150, pad = 25, y0 = 110;
  const sc = (w - 2 * pad) / (max - min);
  const tx = v => pad + (v - min) * sc;
  const ty = v => y0 - v * sc;
  let body = '';
  for (let x = min; x <= max; x++) body += PT.line(tx(x), ty(3), tx(x), ty(-1), { sw: 0.5, col: '#e2e8f0' });
  for (let y = -1; y <= 3; y++) body += PT.line(tx(min), ty(y), tx(max), ty(y), { sw: 0.5, col: '#e2e8f0' });
  body += PT.line(pad - 10, y0, w - pad + 10, y0, { sw: 1.4 });
  for (let x = min; x <= max; x++) {
    body += PT.line(tx(x), y0 - 3, tx(x), y0 + 3, { sw: 1 });
    body += PT.text(tx(x), y0 + 14, String(x), { fs: 10 });
  }
  const Ax = tx(c), Ay = ty(0), Bx = tx(c + dx), By = ty(0), Cx = tx(c + dx), Cy = ty(dy);
  body += `<polygon points="${Ax.toFixed(1)},${Ay.toFixed(1)} ${Bx.toFixed(1)},${By.toFixed(1)} ${Cx.toFixed(1)},${Cy.toFixed(1)}" fill="rgba(37,99,235,0.12)" stroke="#111" stroke-width="1.5"/>`;
  const rPx = Math.sqrt(r2) * sc;
  body += `<circle cx="${Ax.toFixed(1)}" cy="${Ay.toFixed(1)}" r="${rPx.toFixed(1)}" fill="none" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="3,3"/>`;
  const pVal = c - Math.sqrt(r2), qVal = c + Math.sqrt(r2);
  body += PT.dot(tx(pVal), y0, 3.5, '#dc2626') + PT.text(tx(pVal), y0 - 12, 'P', { fs: 12, col: '#dc2626' });
  body += PT.dot(tx(qVal), y0, 3.5, '#dc2626') + PT.text(tx(qVal), y0 - 12, 'Q', { fs: 12, col: '#dc2626' });
  body += PT.text(Ax - 8, Ay + 10, 'A', { fs: 11 }) + PT.text(Bx + 8, By + 10, 'B', { fs: 11 }) + PT.text(Cx + 8, Cy - 8, 'C', { fs: 11 });
  const figure = PT.svg(w, h, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3a_u1_1_3_010":function() {
  const _l_res = (function() {
  const k = randInt(-2, 1);
  const n = pick([5, 6, 7, 10, 11, 13]);
  const val = k + Math.sqrt(n);
  const fl = Math.floor(val); // interval [fl, fl+1]
  // intervals A: [0,1], B: [1,2], C: [2,3], D: [3,4], E: [4,5]
  const labels = ['A', 'B', 'C', 'D', 'E'];
  const startMin = Math.min(0, fl - 1);
  const idx = fl - startMin;
  // Make sure startMin=0 and fl in [1,3] so idx is in [1,3]
  const cfg = pick([
    { k: -1, n: 10, fl: 2, label: 'C' },
    { k: -1, n: 6, fl: 1, label: 'B' },
    { k: 1, n: 7, fl: 3, label: 'D' },
    { k: -2, n: 11, fl: 1, label: 'B' },
    { k: 1, n: 13, fl: 4, label: 'E' }
  ]);
  const corr = `$${cfg.label}$`;
  const ds = labels.filter(l => l !== cfg.label).map(l => `$${l}$`);
  const { choices, answer } = makeChoices(corr, ds);
  const expr = cfg.k < 0 ? `${cfg.k}+\\sqrt{${cfg.n}}` : `${cfg.k}+\\sqrt{${cfg.n}}`;
  const stem = `다음 수직선에서 $${expr}$에 대응하는 점이 있는 구간을 고르시오.`;
  const lo = Math.floor(Math.sqrt(cfg.n)), hi = lo + 1;
  const solution = `$${lo}<\\sqrt{${cfg.n}}<${hi}$이므로 $${cfg.fl}<${expr}<${cfg.fl + 1}$이다.\n따라서 대응하는 점이 있는 구간은 $${cfg.label}$이다.`;
  const w = 300, h = 75, pad = 25, y = 45;
  const sc = (w - 2 * pad) / 5;
  let body = PT.line(pad - 10, y, w - pad + 10, y, { sw: 1.4 });
  for (let v = 0; v <= 5; v++) {
    const x = pad + v * sc;
    body += PT.line(x, y - 4, x, y + 4, { sw: 1.2 });
    body += PT.text(x, y + 16, String(v), { fs: 11 });
    if (v < 5) body += PT.text(x + sc / 2, y - 16, labels[v], { fs: 12, col: '#2563eb' });
  }
  const figure = PT.svg(w, h, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3b_u1_1_2_001":function() {
  const _l_res = (function() {
  const k = pick([2, 3, 4, 5]);
  const n = k * k * k * k; // sqrt(n) = k^2, neg sqrt of sqrt(n) = -k
  const ok = `$\\sqrt{${n}}$의 음의 제곱근은 $-${k}$이다.`;
  const w1 = `$-${k}$는 $-${k * k}$의 제곱근이다.`;
  const w2 = `제곱근 $7$과 $7$의 제곱근은 서로 같다.`;
  const w3 = `제곱하여 $0.9$가 되는 수는 없다.`;
  const w4 = `음이 아닌 모든 실수의 제곱근은 $2$개이다.`;
  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);
  const stem = `다음 중 옳은 것을 고르시오.`;
  const solution = `$\\sqrt{${n}}=${k * k}$이므로 ${k * k}의 음의 제곱근은 $-${k}$이다.\n따라서 옳은 것은 ${answer}이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3b_u1_1_3_011":function() {
  const _l_res = (function() {
  const r = randInt(2, 6);
  const d = 2 * r;
  const stem = `다음 그림과 같이 수직선 위의 점 $O$에 대하여 지름 $OA$의 길이가 $${d}$인 원을 수직선 위를 따라 시계 방향으로 굴렸을 때, 점 $A$가 수직선과 처음으로 만나는 점에 대응하는 수를 $a\\pi$라고 하자. $a$의 값을 구하시오.`;
  const solution = `지름이 $${d}$인 원의 둘레의 길이는 $${d}\\pi$이고, 점 $A$는 반 바퀴 구른 후 수직선과 처음으로 만나므로 대응하는 수는 $${r}\\pi$이다.\n따라서 $a=${r}$이다.`;
  let body = PT.line(20, 95, 270, 95, { sw: 1.4 });
  body += `<circle cx="70" cy="65" r="30" fill="none" stroke="#111" stroke-width="1.5"/>`;
  body += PT.dot(70, 95, 3, '#dc2626') + PT.text(70, 108, 'O(0)', { fs: 11 });
  body += PT.dot(70, 35, 3, '#2563eb') + PT.text(70, 23, 'A', { fs: 12, col: '#2563eb' });
  body += PT.line(70, 35, 70, 95, { sw: 1, dash: '3,3' });
  const figure = PT.svg(290, 125, body);
  return { stem, choices: [], answer: String(r), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3c_u1_1_2_009":function() {
  const _l_res = (function() {
  const irrCnt = pick([2, 3]);
  const poolRat = [`$\\sqrt{0.04}$`, `$\\sqrt{0.\\dot{1}}$`, `$0.454545\\cdots$`, `$-\\sqrt{9}$`, `$\\dfrac{5}{7}$`];
  const poolIrr = [`$-\\sqrt{5}$`, `$\\pi$`, `$\\sqrt{11}$`, `$1+\\sqrt{2}$`];
  const chosen = shuffle(poolRat).slice(0, 5 - irrCnt).concat(shuffle(poolIrr).slice(0, irrCnt));
  const listStr = shuffle(chosen).join(', ');
  const stem = `다음 수 중에서 무리수의 개수를 구하시오. ${listStr}`;
  const solution = `근호가 없어지거나 순환소수인 수는 유리수이고, 순환하지 않는 무한소수만 무리수이므로 무리수는 $${irrCnt}$개이다.`;
  return { stem, choices: [], answer: String(irrCnt), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3c_u1_1_2_011":function() {
  const _l_res = (function() {
  const cfg = pick([
    { expr: '5-\\sqrt{6}', fl: 2, label: '④' },
    { expr: '5-\\sqrt{10}', fl: 1, label: '③' },
    { expr: '4-\\sqrt{3}', fl: 2, label: '④' },
    { expr: '3-\\sqrt{5}', fl: 0, label: '②' }
  ]);
  const marks = ['①', '②', '③', '④', '⑤'];
  const corr = cfg.label;
  const ds = marks.filter(m => m !== corr);
  // Make choices the interval names ①..⑤ or A..E; original has ①..⑤ in figure and ans=④
  const choices = marks;
  const answer = corr;
  const stem = `다음 수직선에서 $${cfg.expr}$에 대응하는 점이 존재하는 구간을 고르시오.`;
  const solution = `$${cfg.fl}<${cfg.expr}<${cfg.fl + 1}$이므로 대응하는 점이 존재하는 구간은 ${corr}이다.`;
  const w = 300, h = 75, pad = 25, y = 45;
  const sc = (w - 2 * pad) / 5;
  let body = PT.line(pad - 10, y, w - pad + 10, y, { sw: 1.4 });
  for (let v = -1; v <= 4; v++) {
    const x = pad + (v + 1) * sc;
    body += PT.line(x, y - 4, x, y + 4, { sw: 1.2 });
    body += PT.text(x, y + 16, String(v), { fs: 11 });
    if (v < 4) body += PT.text(x + sc / 2, y - 16, marks[v + 1], { fs: 12, col: '#2563eb' });
  }
  const figure = PT.svg(w, h, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3c_u1_1_3_009":function() {
  const _l_res = (function() {
  const ans = 2;
  const stem = `다음 $<$보기$>$에서 옳은 것의 개수를 구하시오. $<$보기$>$ ㄱ. 순환하지 않는 무한소수는 유리수이다. ㄴ. 무리수에는 양수와 음수가 모두 존재한다. ㄷ. 실수 중에서 유리수가 아닌 수는 모두 무리수이다. ㄹ. 근호를 사용하여 나타낸 수는 모두 무리수이다.`;
  const solution = `ㄱ. 순환하지 않는 무한소수는 무리수이다. (거짓)\nㄴ, ㄷ은 옳다.\nㄹ. $\\sqrt{4}=2$처럼 유리수인 것도 있다. (거짓)\n따라서 옳은 것은 $2$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3c_u1_1_3_011":function() {
  const _l_res = (function() {
  const N = pick([30, 40, 50, 60, 80]);
  const rat = Math.floor(Math.sqrt(N));
  const ans = N - rat;
  const ds = [ans - 3, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$x$는 $${N}$ 이하의 자연수이고 $\\sqrt{x}$는 무리수일 때, $x$의 개수를 고르시오.`;
  const solution = `$1$부터 $${N}$까지의 자연수 중 제곱수는 $1^{2}, 2^{2}, \\cdots, ${rat}^{2}$으로 $${rat}$개이다.\n따라서 $\\sqrt{x}$가 무리수인 $x$의 개수는 $${N}-${rat}=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3c_u1_1_3_013":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  const area1 = 20 * k * k;
  const area2 = 60 * k * k;
  // side1 = 2k*sqrt(5), side2 = 2k*sqrt(15), flowerbed = side1 * side2 = 4k^2 * sqrt(75) = 20k^2 * sqrt(3)
  const a = 20 * k * k;
  const stem = `다음 그림과 같이 넓이가 $${area1}\\,\\mathrm{m}^{2}$, $${area2}\\,\\mathrm{m}^{2}$인 두 정사각형 모양의 밭에 이웃한 직사각형 모양의 화단의 넓이가 $a\\sqrt{3}\\,\\mathrm{m}^{2}$일 때, 유리수 $a$의 값을 구하시오.`;
  const solution = `두 정사각형의 한 변의 길이는 각각 $\\sqrt{${area1}}=${2 * k}\\sqrt{5}$, $\\sqrt{${area2}}=${2 * k}\\sqrt{15}$이다.\n화단의 넓이는 $${2 * k}\\sqrt{5}\\times ${2 * k}\\sqrt{15}=${a}\\sqrt{3}$이므로 $a=${a}$이다.`;
  let body = `<rect x="20" y="70" width="50" height="50" fill="#dcfce7" stroke="#111" stroke-width="1.4"/>`;
  body += `<rect x="70" y="30" width="90" height="90" fill="#dcfce7" stroke="#111" stroke-width="1.4"/>`;
  body += `<rect x="20" y="20" width="50" height="50" fill="#fef9c3" stroke="#111" stroke-width="1.4"/>`;
  body += PT.text(45, 95, `${area1} m²`, { fs: 11 }) + PT.text(115, 75, `${area2} m²`, { fs: 11 }) + PT.text(45, 45, '화단', { fs: 11 });
  const figure = PT.svg(180, 135, body);
  return { stem, choices: [], answer: String(a), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3d_u1_1_2_007":function() {
  const _l_res = (function() {
  const p = pick([29, 31, 38, 41, 43]);
  const corr = `$\\sqrt{${p}}$`;
  const ds = [`$\\sqrt{0.09}$`, `$\\sqrt{0.\\dot{1}}$`, `$3.14$`, `$-\\sqrt{81}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 중 무리수인 것을 고르시오.`;
  const solution = `$\\sqrt{${p}}$은 근호 안이 제곱수가 아니므로 무리수이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3d_u1_1_2_009":function() {
  const _l_res = (function() {
  const ans = 3;
  const stem = `다음 중 옳은 것의 개수를 구하시오. ㄱ. 모든 무한소수는 무리수이다. ㄴ. 모든 순환소수는 유리수이다. ㄷ. 유리수와 무리수를 통틀어 실수라고 한다. ㄹ. 유리수이면서 동시에 무리수인 수가 있다. ㅁ. $\\dfrac{a}{b}$ ($a$, $b$는 정수, $b\\neq 0$)의 꼴로 나타낼 수 없는 수는 무리수이다.`;
  const solution = `ㄴ, ㄷ, ㅁ이 옳고, ㄱ(순환소수는 유리수)과 ㄹ(공통 원소 없음)은 틀렸다.\n따라서 옳은 것은 $3$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3d_u1_1_2_010":function() {
  const _l_res = (function() {
  const a = randInt(-1, 2);
  const dx = pick([1, 2]);
  const dy = pick([1, 2]);
  const b = dx * dx + dy * dy;
  const ans = a + b;
  const stem = `다음 그림에서 모눈 한 칸은 한 변의 길이가 $1$인 정사각형이고 $\\overline{AB}=\\overline{AP}$이다. 점 $P$에 대응하는 수가 $a+\\sqrt{b}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  const solution = `점 $A(${a})$를 중심으로 반지름이 $\\sqrt{${dx}^{2}+${dy}^{2}}=\\sqrt{${b}}$인 호를 오른쪽으로 그렸으므로 $P$에 대응하는 수는 $${a}+\\sqrt{${b}}$이다.\n따라서 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
  const figure = PT.drawNumberLine({ min: a - 2, max: a + 4, points: [{ x: a, label: 'A', col: '#111' }, { x: a + Math.sqrt(b), label: 'P' }] });
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3d_u1_1_2_011":function() {
  const _l_res = (function() {
  const c1 = randInt(2, 5);
  const p1 = pick([3, 5, 7]);
  const a = c1 * c1 * p1;
  const b = randInt(3, 7);
  const n2 = b * b * 6;
  const ans = a + b;
  const stem = `$${c1}\\sqrt{${p1}}=\\sqrt{a}$, $\\sqrt{${n2}}=b\\sqrt{6}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  const solution = `$${c1}\\sqrt{${p1}}=\\sqrt{${a}}$이므로 $a=${a}$이고, $\\sqrt{${n2}}=${b}\\sqrt{6}$이므로 $b=${b}$이다.\n따라서 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3d_u1_1_2_012":function() {
  const _l_res = (function() {
  // sqrt(3)/(3*sqrt(2)) = (1/6)*sqrt(6), sqrt(7)/sqrt(20) = (1/10)*sqrt(35) -> 1/6 + 1/10 = 4/15
  const k = pick([2, 3, 5]);
  const aNum = 1, aDen = 6;
  const bNum = 1, bDen = 10;
  const corr = `$\\dfrac{4}{15}$`;
  const ds = [`$\\dfrac{1}{6}$`, `$\\dfrac{1}{5}$`, `$\\dfrac{1}{3}$`, `$\\dfrac{2}{5}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$\\dfrac{\\sqrt{3}}{3\\sqrt{2}}=a\\sqrt{6}$, $\\dfrac{\\sqrt{7}}{\\sqrt{20}}=b\\sqrt{35}$일 때, $a+b$의 값을 고르시오. (단, $a$, $b$는 유리수)`;
  const solution = `$a=\\dfrac{1}{6}$, $b=\\dfrac{1}{10}$이므로 $a+b=\\dfrac{1}{6}+\\dfrac{1}{10}=\\dfrac{4}{15}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3d_u1_1_3_008":function() {
  const _l_res = (function() {
  const p = pick([2, 3, 5]);
  const q = pick([6, 7, 10]);
  const r = pick([11, 13, 15]);
  const corr = `$\\sqrt{${p}}$, $-\\sqrt{${q}}$, $\\sqrt{${r}}$`;
  const ds = [
    `$\\sqrt{0}$, $\\sqrt{3}$, $\\sqrt{16}$`,
    `$\\sqrt{\\dfrac{1}{3}}$, $\\sqrt{7}$, $\\sqrt{36}$`,
    `$-\\sqrt{25}$, $\\sqrt{10}$, $\\pi$`,
    `$\\sqrt{\\dfrac{1}{64}}$, $\\sqrt{15}$, $3\\pi$`
  ];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 중 무리수만으로 이루어진 것을 고르시오.`;
  const solution = `$\\sqrt{${p}}$, $-\\sqrt{${q}}$, $\\sqrt{${r}}$은 모두 무리수이고 나머지 보기에는 $\\sqrt{0}$, $\\sqrt{36}$, $-\\sqrt{25}$, $\\sqrt{\\dfrac{1}{64}}$ 등 유리수가 포함되어 있다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3d_u1_1_3_010":function() {
  const _l_res = (function() {
  const ans = 2;
  const stem = `다음 보기 중 옳은 것의 개수를 구하시오. ㄱ. 수직선은 무리수에 대응하는 점들로 완전히 채워진다. ㄴ. 수직선 위에 나타낼 수 없는 무리수가 있다. ㄷ. 수직선은 유리수에 대응하는 점들로 완전히 채울 수 없다. ㄹ. 서로 다른 두 실수 사이에는 무수히 많은 실수가 있다.`;
  const solution = `ㄷ, ㄹ이 옳고, ㄱ(실수 전체로 채워짐)과 ㄴ(모든 무리수는 수직선 위에 나타낼 수 있음)은 옳지 않다.\n따라서 옳은 것은 $2$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3d_u1_1_3_012":function() {
  const _l_res = (function() {
  const c = randInt(2, 5);
  // (c*sqrt(2))/sqrt(5) = (c/5)*sqrt(10), 4/sqrt(20) = (2/5)*sqrt(5) => ab = 2c/25
  const corr = `$${frac(2 * c, 25)}$`;
  const ds = [`$${frac(c, 25)}$`, `$${frac(2 * c, 15)}$`, `$${frac(c, 5)}$`, `$${frac(4, 25)}$`].filter(x => x !== corr);
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$a$, $b$가 유리수이고 $\\dfrac{${c}\\sqrt{2}}{\\sqrt{5}}=a\\sqrt{10}$, $\\dfrac{4}{\\sqrt{20}}=b\\sqrt{5}$일 때, $ab$의 값을 고르시오.`;
  const solution = `$a=\\dfrac{${c}}{5}$, $b=\\dfrac{2}{5}$이므로 $ab=${frac(2 * c, 25)}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3d_u1_1_3_018":function() {
  const _l_res = (function() {
  const k = randInt(1, 2);
  const a = 5 * k, b = 4 * k, c = 3 * k;
  const A1 = 6 * a * a, A2 = 6 * b * b, A3 = 6 * c * c;
  // Perimeter of 3 attached squares of sides a > b > c: 4a + 2b + 2c = 34k
  const ans = 4 * a + 2 * b + 2 * c;
  const stem = `다음 그림과 같이 넓이가 $${A1}\\,\\mathrm{m}^{2}$, $${A2}\\,\\mathrm{m}^{2}$, $${A3}\\,\\mathrm{m}^{2}$인 정사각형 $A$, $B$, $C$가 있다. 이 세 정사각형을 나란히 이어 붙인 도형의 둘레의 길이가 $a\\sqrt{6}\\,\\mathrm{m}$일 때, 유리수 $a$의 값을 구하시오.`;
  const solution = `세 정사각형의 한 변의 길이는 각각 $${a}\\sqrt{6}$, $${b}\\sqrt{6}$, $${c}\\sqrt{6}$이다.\n둘레의 길이는 $(4\\times ${a}+2\\times ${b}+2\\times ${c})\\sqrt{6}=${ans}\\sqrt{6}$이므로 $a=${ans}$이다.`;
  let body = `<rect x="20" y="20" width="75" height="75" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>`;
  body += `<rect x="95" y="35" width="60" height="60" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>`;
  body += `<rect x="155" y="50" width="45" height="45" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>`;
  body += PT.text(57, 57, `${A1}m²`, { fs: 11 }) + PT.text(125, 65, `${A2}m²`, { fs: 11 }) + PT.text(177, 72, `${A3}m²`, { fs: 11 });
  const figure = PT.svg(220, 115, body);
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3e_u1_1_2_008":function() {
  const _l_res = (function() {
  const ok = `순환소수는 모두 유리수이다.`;
  const w1 = `$0$은 무리수이다.`;
  const w2 = `모든 유리수는 유한소수로 나타낼 수 있다.`;
  const w3 = `무한소수는 모두 무리수이다.`;
  const w4 = `$\\sqrt{4}$와 같이 근호를 사용하여 나타낸 수는 모두 무리수이다.`;
  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);
  const stem = `다음 중에서 옳은 것을 고르시오.`;
  const solution = `순환소수는 분수로 나타낼 수 있으므로 모두 유리수이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3e_u1_1_3_003":function() {
  const _l_res = (function() {
  const k = randInt(1, 4);
  const corr = `$2a-2b$`;
  const ds = [`$-2a+2b$`, `$2a-2c$`, `$2a+2c$`, `$-2b+2c$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `세 실수 $a$, $b$, $c$에 대하여 $a>c>b>${k}$일 때, $\\sqrt{(a-b)^{2}}+\\sqrt{(b-c)^{2}}+\\sqrt{(c-a)^{2}}$을 간단히 한 것을 고르시오.`;
  const solution = `$a-b>0$, $b-c<0$, $c-a<0$이므로 $(a-b)+(c-b)+(a-c)=2a-2b$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3e_u1_1_3_009":function() {
  const _l_res = (function() {
  const N = pick([100, 120, 150, 200]);
  const rat = Math.floor(Math.sqrt(N));
  const ans = N - rat;
  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$1$부터 $${N}$까지의 자연수 $x$에 대하여 $\\sqrt{x}$가 무리수가 되도록 하는 $x$의 개수를 고르시오.`;
  const solution = `$1$부터 $${N}$까지의 자연수 중 제곱수는 $${rat}$개이므로 $\\sqrt{x}$가 무리수가 되는 $x$는 $${N}-${rat}=${ans}$개이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3e_u1_1_3_010":function() {
  const _l_res = (function() {
  const names = shuffle(['승인', '경수', '리유', '수아']);
  const corr = names[3];
  const ds = [names[0], names[1], names[2], '없음'];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 대화에서 바르게 말한 사람을 고르시오. ${names[0]}: $\\sqrt{7}$과 $\\sqrt{15}$ 사이에는 무리수가 $7$개 있어. ${names[1]}: $2$에 가장 가까운 무리수는 $\\sqrt{5}$야. ${names[2]}: 서로 다른 두 무리수 사이에는 유리수가 유한 개 있어. ${names[3]}: 모든 무리수는 수직선 위에 나타낼 수 있어.`;
  const solution = `서로 다른 두 실수 사이에는 무수히 많은 유리수와 무리수가 있고, 모든 무리수는 수직선 위에 나타낼 수 있으므로 바르게 말한 사람은 ${corr}이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3e_u1_1_3_011":function() {
  const _l_res = (function() {
  const a = -randInt(3, 7);
  const p = pick([2, 3, 5]);
  const corr = 'ㄱ, ㄴ, ㄷ, ㅁ';
  const ds = ['ㄱ, ㄴ, ㄷ', 'ㄱ, ㄴ, ㅁ', 'ㄴ, ㄷ, ㅁ', 'ㄴ, ㄷ, ㅁ, ㅂ'];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$a=${a}$, $b=\\sqrt{${p}}$일 때, 다음 중 무리수인 것을 모두 고르시오. ㄱ. $a+b$ ㄴ. $ab$ ㄷ. $\\dfrac{a}{b}$ ㄹ. $a+b^{2}$ ㅁ. $a^{2}-b$ ㅂ. $a^{2}+b^{2}$`;
  const solution = `ㄹ. $a+b^{2}=${a + p}$(유리수), ㅂ. $a^{2}+b^{2}=${a * a + p}$(유리수)이고 나머지 ㄱ, ㄴ, ㄷ, ㅁ은 모두 무리수이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3f_u1_1_2_009":function() {
  const _l_res = (function() {
  const ans = 2;
  const stem = `다음 $<$보기$>$ 중에서 옳은 것의 개수를 구하시오. $<$보기$>$ ㄱ. 무한소수로 나타내어지는 수는 모두 무리수이다. ㄴ. $\\sqrt{3}$과 $\\sqrt{10}$ 사이의 정수는 $2$개뿐이다. ㄷ. 무리수 중 수직선 위에 나타낼 수 없는 것도 있다. ㄹ. 유리수에 대응하는 점들로 수직선을 완전히 메울 수 있다. ㅁ. 두 무리수 $\\sqrt{6}$과 $\\sqrt{7}$ 사이에는 무수히 많은 유리수가 있다.`;
  const solution = `ㄴ($2$, $3$으로 $2$개)과 ㅁ이 옳고 ㄱ, ㄷ, ㄹ은 옳지 않다.\n따라서 옳은 것은 $2$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3f_u1_1_2_011":function() {
  const _l_res = (function() {
  const a = randInt(2, 5);
  const p = pick([2, 3, 5]);
  const n1 = a * a * p;
  const b = a * a * p;
  const corr = `$${a * a}\\sqrt{${p}}$`; // wait: sqrt(a*b) = sqrt(a * a^2 * p) = a*sqrt(a*p) -> let's use a=3, p=2 => sqrt(18)=3sqrt(2), 3sqrt(2)=sqrt(18) => sqrt(ab)=sqrt(54)=3sqrt(6)
  // Better: n1 = a^2 * p => a = a; c*sqrt(q) = sqrt(b) => b = c^2 * q. Let a = 3, c = 3, q = 2 => b = 18, sqrt(ab) = sqrt(54) = 3sqrt(6)
  const aVal = pick([2, 3, 5]);
  const cVal = aVal;
  const q = pick([2, 3, 5].filter(x => x !== aVal));
  const bVal = cVal * cVal * q;
  const ab = aVal * bVal;
  const ansStr = `$${fmtSqrtN(ab)}$`;
  const ds = [`$${aVal * cVal}$`, `$${aVal}\\sqrt{${q}}$`, `$${cVal}\\sqrt{${aVal + q}}$`, `$${aVal + 1}\\sqrt{${q}}$`];
  const { choices, answer } = makeChoices(ansStr, ds);
  const stem = `$a$, $b$가 유리수이고 $\\sqrt{${aVal * aVal * p}}=${aVal}\\sqrt{${p}}$, $${cVal}\\sqrt{${q}}=\\sqrt{b}$일 때, $\\sqrt{ab}$의 값을 고르시오.`;
  const solution = `$a=${aVal}$, $b=${bVal}$이므로 $\\sqrt{ab}=\\sqrt{${ab}}=${fmtSqrtN(ab)}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3f_u1_1_2_017":function() {
  const _l_res = (function() {
  const c = randInt(0, 2);
  const r2 = 10;
  // a = c - sqrt(10), b = c + sqrt(10) => 3a - b = 2c - 4*sqrt(10)
  const rat = 2 * c;
  const corr = `$${rat === 0 ? '' : rat}-4\\sqrt{10}$`;
  const ds = [
    `$${rat === 0 ? '' : rat}-2\\sqrt{10}$`,
    `$${rat === 0 ? '' : rat}+2\\sqrt{10}$`,
    `$${rat + 2}-4\\sqrt{10}$`,
    `$${rat === 0 ? '' : rat}+4\\sqrt{10}$`
  ];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 그림은 한 칸의 가로와 세로의 길이가 모두 $1$인 모눈종이 위에 정사각형 $ABCD$와 수직선을 그린 것이다. 점 $A(${c})$를 중심으로 하고 $\\overline{AB}=\\overline{AQ}$, $\\overline{AD}=\\overline{AP}$일 때, 점 $P$에 대응하는 수를 $a$, 점 $Q$에 대응하는 수를 $b$라 하자. 이때 $3a-b$의 값을 고르시오.`;
  const solution = `$\\overline{AB}=\\sqrt{1^{2}+3^{2}}=\\sqrt{10}$이므로 $a=${c}-\\sqrt{10}$, $b=${c}+\\sqrt{10}$이다.\n따라서 $3a-b=${rat === 0 ? '' : rat}-4\\sqrt{10}$이다.`;
  const figure = PT.drawNumberLine({ min: c - 4, max: c + 4, points: [{ x: c, label: 'A', col: '#111' }, { x: c - Math.sqrt(10), label: 'P' }, { x: c + Math.sqrt(10), label: 'Q' }] });
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3f_u1_1_3_010":function() {
  const _l_res = (function() {
  const N = pick([100, 120, 150, 200, 250]);
  const rat = Math.floor(Math.sqrt(N));
  const ans = N - rat;
  const stem = `다음은 $1$에서 $${N}$까지의 자연수의 양의 제곱근이 적힌 카드를 차례로 나열한 것이다. 이 $${N}$장의 카드 중에서 무리수가 적힌 카드는 몇 장인지 구하시오.`;
  const solution = `$1$에서 $${N}$까지의 자연수 중 제곱수는 $${rat}$개이므로 무리수가 적힌 카드는 $${N}-${rat}=${ans}$장이다.`;
  let body = '';
  const cards = ['1', '√2', '√3', '2', '···', `√${N}`];
  for (let i = 0; i < cards.length; i++) {
    body += `<rect x="${10 + i * 44}" y="15" width="38" height="44" rx="4" fill="#f8fafc" stroke="#111" stroke-width="1.2"/>`;
    body += PT.text(29 + i * 44, 37, cards[i], { fs: 11 });
  }
  const figure = PT.svg(280, 75, body);
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3f_u1_1_3_011":function() {
  const _l_res = (function() {
  const c = randInt(2, 6);
  const b = c - 1;
  // Square ABCD on number line: B at b, C at c, P at c - sqrt(2) -> B = c - 1
  const stem = `다음 그림과 같이 수직선 위의 $\\square ABCD$는 한 변의 길이가 $1$인 정사각형이다. $\\overline{AC}=\\overline{PC}$이고, 점 $P$에 대응하는 수가 $${c}-\\sqrt{2}$일 때, 점 $B$에 대응하는 수를 구하시오.`;
  const solution = `한 변의 길이가 $1$인 정사각형의 대각선의 길이는 $\\sqrt{2}$이므로 점 $C$에 대응하는 수는 $${c}$이다.\n점 $B$는 점 $C$보다 왼쪽으로 $1$만큼 떨어져 있으므로 $${c}-1=${b}$이다.`;
  const figure = PT.drawNumberLine({ min: c - 3, max: c + 2, points: [{ x: c - Math.sqrt(2), label: 'P' }, { x: b, label: 'B', col: '#111' }, { x: c, label: 'C', col: '#111' }] });
  return { stem, choices: [], answer: String(b), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3g_u1_1_2_010":function() {
  const _l_res = (function() {
  const lo = randInt(3, 7);
  const hi = pick([35, 40, 45, 50]);
  const total = hi - lo; // lo <= a < hi => a in [lo, hi-1]
  let rat = 0;
  for (let k = 1; k * k < hi; k++) if (k * k >= lo) rat++;
  const ans = total - rat;
  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$a$가 $${lo}$ 이상 $${hi}$ 미만의 자연수일 때, $\\sqrt{a}$가 무리수가 되도록 하는 $a$의 개수를 고르시오.`;
  const solution = `$${lo}$ 이상 $${hi}$ 미만의 자연수는 $${total}$개이고 이 중 제곱수는 $${rat}$개이므로 무리수가 되도록 하는 $a$는 $${total}-${rat}=${ans}$개이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3g_u1_1_2_011":function() {
  const _l_res = (function() {
  // Points A < B < C < D on number line
  // -sqrt(5) ~ -2.23, sqrt(3)-2 ~ -0.26, sqrt(11)-3 ~ 0.31, sqrt(2) ~ 1.41
  const labels = ['A', 'B', 'C', 'D'];
  const idx = randInt(0, 3);
  const nums = [`$-\\sqrt{5}$`, `$\\sqrt{3}-2$`, `$\\sqrt{11}-3$`, `$\\sqrt{2}$`];
  const corr = nums[idx];
  const ds = nums.filter(x => x !== corr).concat([`$\\sqrt{5}-1$`]);
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 수직선 위의 네 점 $A$, $B$, $C$, $D$는 네 수 $\\sqrt{3}-2$, $\\sqrt{11}-3$, $-\\sqrt{5}$, $\\sqrt{2}$ 중 하나에 대응한다. 점 $${labels[idx]}$에 대응하는 수를 고르시오.`;
  const solution = `네 수의 크기를 비교하면 $-\\sqrt{5}<\\sqrt{3}-2<0<\\sqrt{11}-3<\\sqrt{2}$이므로 점 $${labels[idx]}$에 대응하는 수는 ${corr}이다.`;
  const figure = PT.drawNumberLine({ min: -3, max: 3, points: [{ x: -2.24, label: 'A' }, { x: -0.27, label: 'B' }, { x: 0.32, label: 'C' }, { x: 1.41, label: 'D' }] });
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3g_u1_1_2_013":function() {
  const _l_res = (function() {
  // a+b+c = perfect square (e.g. 25 or 36)
  const cfg = pick([
    { a: 7, b: 8, c: 10, sumSq: 5 },
    { a: 6, b: 10, c: 20, sumSq: 6 },
    { a: 5, b: 11, c: 20, sumSq: 6 },
    { a: 4, b: 5, c: 7, sumSq: 4 }
  ]);
  const stem = `$\\sqrt{${cfg.a * cfg.a * 5}}=a\\sqrt{5}$, $\\sqrt{${cfg.b * cfg.b * 2}}=b\\sqrt{2}$, $\\sqrt{${cfg.c * cfg.c * 10}}=c\\sqrt{10}$일 때, 유리수 $a$, $b$, $c$에 대하여 $\\sqrt{a+b+c}$의 값을 구하시오.`;
  const solution = `$a=${cfg.a}$, $b=${cfg.b}$, $c=${cfg.c}$이므로 $\\sqrt{a+b+c}=\\sqrt{${cfg.a + cfg.b + cfg.c}}=${cfg.sumSq}$이다.`;
  return { stem, choices: [], answer: String(cfg.sumSq), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3g_u1_1_3_008":function() {
  const _l_res = (function() {
  const r = randInt(2, 6);
  const d = 2 * r;
  const corr = `$${r}\\pi$`;
  const ds = [`$${r - 1}\\pi$`, `$${d}\\pi$`, `$${r + 2}\\pi$`, `$${r * r}\\pi$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 그림과 같이 지름의 길이가 $${d}$인 원이 수직선 위의 원점 $O$에 접하고, $\\overline{OA}$는 이 원의 지름이다. 이 원을 수직선을 따라 오른쪽으로 반 바퀴 굴렸을 때, 원 위의 점 $A$가 수직선과 만나는 점에 대응하는 수를 고르시오.`;
  const solution = `지름이 $${d}$인 원의 둘레는 $${d}\\pi$이고 오른쪽으로 반 바퀴 굴렸으므로 점 $A$가 만나는 점에 대응하는 수는 $${r}\\pi$이다.`;
  let body = PT.line(20, 95, 270, 95, { sw: 1.4 });
  body += `<circle cx="70" cy="65" r="30" fill="none" stroke="#111" stroke-width="1.5"/>`;
  body += PT.dot(70, 95, 3, '#dc2626') + PT.text(70, 108, 'O(0)', { fs: 11 });
  body += PT.dot(70, 35, 3, '#2563eb') + PT.text(70, 23, 'A', { fs: 12, col: '#2563eb' });
  body += PT.line(70, 35, 70, 95, { sw: 1, dash: '3,3' });
  const figure = PT.svg(290, 125, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3g_u1_1_3_009":function() {
  const _l_res = (function() {
  const lo = randInt(15, 25);
  const hi = pick([250, 300, 350]);
  const total = hi - lo;
  let rat = 0;
  for (let k = 1; k * k < hi; k++) if (k * k >= lo) rat++;
  const ans = total - rat;
  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$x$가 $${lo}$ 이상 $${hi}$ 미만의 자연수일 때, $\\sqrt{x}$가 무리수가 되도록 하는 $x$의 개수를 고르시오.`;
  const solution = `$${lo}$ 이상 $${hi}$ 미만의 자연수는 $${total}$개이고 이 중 제곱수는 $${rat}$개이므로 무리수가 되는 $x$는 $${total}-${rat}=${ans}$개이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3g_u1_1_3_010":function() {
  const _l_res = (function() {
  const b = pick([4, 6, 8, 10]);
  // OB = b => diagonal = b => side^2 = b^2/2 => side = sqrt(b^2/2)
  const rad = (b * b) / 2;
  const corr = `$\\sqrt{${rad}}$`;
  const ds = [`$\\sqrt{${b}}$`, `$\\sqrt{${b * 2}}$`, `$${b / 2}$`, `$${b}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 그림은 수직선 위의 원점 $O$를 한 꼭짓점으로 하는 정사각형 $OABC$를 그린 후, $\\overline{OC}=\\overline{OP}$가 되도록 수직선 위에 점 $P$를 정한 것이다. 점 $B$가 나타내는 수가 $${b}$일 때, 점 $P$가 나타내는 수를 고르시오.`;
  const solution = `정사각형 $OABC$의 한 대각선의 길이가 $${b}$이므로 넓이는 $\\dfrac{1}{2}\\times ${b}^{2}=${rad}$이다.\n따라서 한 변의 길이는 $\\sqrt{${rad}}$이므로 점 $P$가 나타내는 수는 $\\sqrt{${rad}}$이다.`;
  const figure = PT.drawNumberLine({ min: 0, max: b + 1, points: [{ x: Math.sqrt(rad), label: 'P' }, { x: b, label: 'B', col: '#111' }] });
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3g_u1_1_3_018":function() {
  const _l_res = (function() {
  const p = pick([2, 3, 5, 7]);
  // sides: sqrt(p), 2sqrt(p), 4sqrt(p) -> A = sqrt(p), B = 3sqrt(p), C = 7sqrt(p) => a+b+c = 11*sqrt(p)
  const corr = `$11\\sqrt{${p}}$`;
  const ds = [`$4\\sqrt{${p}}$`, `$5\\sqrt{${p}}$`, `$7\\sqrt{${p}}$`, `$10\\sqrt{${p}}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 그림은 수직선 위에 정사각형 $P$, $Q$, $R$의 넓이를 $4$배씩 늘여 차례대로 그린 것이다. 정사각형 $P$의 넓이가 $${p}$이고 세 점 $A$, $B$, $C$에 대응하는 수를 $a$, $b$, $c$라 할 때, $a+b+c$의 값을 고르시오.`;
  const solution = `세 정사각형의 한 변의 길이는 차례로 $\\sqrt{${p}}$, $2\\sqrt{${p}}$, $4\\sqrt{${p}}$이다.\n따라서 $a=\\sqrt{${p}}$, $b=3\\sqrt{${p}}$, $c=7\\sqrt{${p}}$이므로 $a+b+c=11\\sqrt{${p}}$이다.`;
  let body = PT.line(15, 110, 275, 110, { sw: 1.4 });
  body += `<rect x="30" y="95" width="15" height="15" fill="none" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="45" y="80" width="30" height="30" fill="none" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="75" y="50" width="60" height="60" fill="none" stroke="#111" stroke-width="1.3"/>`;
  body += PT.text(30, 124, '0', { fs: 11 }) + PT.text(45, 124, 'A', { fs: 11 }) + PT.text(75, 124, 'B', { fs: 11 }) + PT.text(135, 124, 'C', { fs: 11 });
  body += PT.text(37, 102, 'P', { fs: 10 }) + PT.text(60, 95, 'Q', { fs: 11 }) + PT.text(105, 80, 'R', { fs: 12 });
  const figure = PT.svg(290, 140, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3g_u1_1_3_020":function() {
  const _l_res = (function() {
  // Ordered: -sqrt(5)+2 (~ -0.23), 3-sqrt(7) (~ 0.35), sqrt(3)+4 (~ 5.73), 7-sqrt(2) (~ 5.58), 6
  // Wait: 7-sqrt(2) < sqrt(3)+4 < 6 -> 2nd from right is sqrt(3)+4, 2nd from left is 3-sqrt(7) -> sum = 7+sqrt(3)-sqrt(7)
  const k = randInt(0, 2);
  const corr = `$${7 + 2 * k}+\\sqrt{3}-\\sqrt{7}$`;
  const ds = [
    `$${6 + 2 * k}+\\sqrt{3}-\\sqrt{5}$`,
    `$${9 + 2 * k}+\\sqrt{3}-\\sqrt{2}$`,
    `$${10 + 2 * k}-\\sqrt{2}-\\sqrt{7}$`,
    `$${9 + 2 * k}-\\sqrt{7}$`
  ];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 수를 수직선 위에 나타낼 때, 오른쪽에서 두 번째에 오는 수와 왼쪽에서 두 번째에 오는 수의 합을 고르시오. $\\sqrt{3}+${4 + k}$, $${6 + k}$, $${3 + k}-\\sqrt{7}$, $${7 + k}-\\sqrt{2}$, $-\\sqrt{5}+${2 + k}$`;
  const solution = `작은 수부터 나열하면 $-\\sqrt{5}+${2 + k}<${3 + k}-\\sqrt{7}<${7 + k}-\\sqrt{2}<\\sqrt{3}+${4 + k}<${6 + k}$이다.\n오른쪽에서 두 번째 수는 $\\sqrt{3}+${4 + k}$, 왼쪽에서 두 번째 수는 $${3 + k}-\\sqrt{7}$이므로 합은 $${7 + 2 * k}+\\sqrt{3}-\\sqrt{7}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3h_u1_1_2_010":function() {
  const _l_res = (function() {
  const ans = 2;
  const stem = `다음 중 옳지 않은 것의 개수를 구하시오. ① 정수는 모두 유리수이다. ② 순환소수는 모두 무리수이다. ③ 순환소수는 모두 무한소수이다. ④ 무한소수는 모두 무리수이다. ⑤ 실수 중에서 유리수가 아닌 것은 모두 무리수이다.`;
  const solution = `② 순환소수는 유리수이다. ④ 순환하는 무한소수는 유리수이다.\n따라서 옳지 않은 것은 $2$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3h_u1_1_3_010":function() {
  const _l_res = (function() {
  const corr = 'ㄱ, ㄴ';
  const ds = ['ㄱ, ㄷ', 'ㄱ, ㄹ', 'ㄴ, ㄷ', 'ㄷ, ㄹ'];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 $<$보기$>$ 중 옳은 것만을 있는 대로 나열한 것을 고르시오. $<$보기$>$ ㄱ. 무한소수에는 유리수도 있다. ㄴ. 유리수가 아닌 실수는 모두 무리수이다. ㄷ. $1$은 유리수인 동시에 무리수이다. ㄹ. 유리수와 무리수의 합은 유리수이다.`;
  const solution = `ㄱ, ㄴ이 옳고 ㄷ(공통 원소 없음), ㄹ(유리수와 무리수의 합은 무리수)은 옳지 않다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3h_u1_1_3_016":function() {
  const _l_res = (function() {
  const n1 = pick([3, 5, 7]);
  const n2 = pick([3, 5]);
  // n1/sqrt(8) = (n1/4)*sqrt(2), 3/(4*sqrt(3)) = (1/4)*sqrt(3) => x+y = (n1+1)/4
  const ansFrac = frac(n1 + 1, 4);
  const corr = `$${ansFrac}$`;
  const ds = [`$\\dfrac{1}{2}$`, `$1$`, `$2$`, `$\\dfrac{5}{2}$`, `$\\dfrac{7}{4}$`].filter(x => x !== corr).slice(0, 4);
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$\\dfrac{${n1}}{\\sqrt{8}}=x\\sqrt{2}$, $\\dfrac{3}{4\\sqrt{3}}=y\\sqrt{3}$일 때, 두 유리수 $x$, $y$에 대하여 $x+y$의 값을 고르시오.`;
  const solution = `$x=\\dfrac{${n1}}{4}$, $y=\\dfrac{1}{4}$이므로 $x+y=${ansFrac}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3i_u1_1_2_013":function() {
  const _l_res = (function() {
  const a = pick([2, 3, 6]);
  const b = randInt(5, 11);
  const c = pick([2, 3, 5].filter(x => x !== a));
  const ans = a + b + c;
  const stem = `$\\sqrt{${25 * a}}=5\\sqrt{a}$, $\\sqrt{${2 * b * b}}=b\\sqrt{2}$, $\\sqrt{${100 * c}}=10\\sqrt{c}$를 만족시키는 세 유리수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.`;
  const solution = `$a=${a}$, $b=${b}$, $c=${c}$이므로 $a+b+c=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3i_u1_1_2_014":function() {
  const _l_res = (function() {
  const cfg = pick([
    { dec: '0.0012', rad: 3, den: 50 },
    { dec: '0.0027', rad: 3, den: 100 / 3 === 0 ? 50 : 100 }, // wait: 0.0027 = 27/10000 = 3*9/10000 -> (3/100)*sqrt(3)
    { dec: '0.0008', rad: 2, den: 50 }, // 8/10000 = 2*4/10000 -> 2/100 = 1/50
    { dec: '0.0018', rad: 2, den: 100 }
  ]);
  const c = pick([
    { dec: '0.0012', rad: 3, num: 1, den: 50 },
    { dec: '0.0008', rad: 2, num: 1, den: 50 },
    { dec: '0.0027', rad: 3, num: 3, den: 100 },
    { dec: '0.0075', rad: 3, num: 1, den: 20 }
  ]);
  const corr = `$\\dfrac{${c.num}}{${c.den}}$`;
  const ds = [`$\\dfrac{1}{40}$`, `$\\dfrac{1}{25}$`, `$\\dfrac{1}{16}$`, `$\\dfrac{1}{10}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$\\sqrt{${c.dec}}=k\\sqrt{${c.rad}}$일 때, 유리수 $k$의 값을 고르시오.`;
  const solution = `$\\sqrt{${c.dec}}=\\dfrac{${c.num}}{${c.den}}\\sqrt{${c.rad}}$이므로 $k=\\dfrac{${c.num}}{${c.den}}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3i_u1_1_3_007":function() {
  const _l_res = (function() {
  const p = pick([2, 3, 5, 7]);
  const N = pick([40, 50, 60, 80]);
  let rat = 0;
  for (let k = 1; p * k * k <= N; k++) rat++;
  const ans = N - rat;
  const stem = `$a$가 $1$ 이상 $${N}$ 이하의 자연수일 때, $\\sqrt{${p}a}$가 무리수가 되도록 하는 자연수 $a$의 값의 개수를 구하시오.`;
  const solution = `$a=${p}k^{2}$ 꼴일 때 유리수가 되며 그 개수는 $${rat}$개이다.\n따라서 무리수가 되도록 하는 $a$의 개수는 $${N}-${rat}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3i_u1_1_3_008":function() {
  const _l_res = (function() {
  const r = randInt(2, 6);
  const turns = pick([2, 3]);
  const k = 2 * r * turns;
  const stem = `다음 그림과 같이 반지름의 길이가 $${r}$인 원이 수직선 위에서 원점에 접하고 있다. 이 접점을 $A$라 하고, 원을 수직선을 따라 시계 방향으로 $${turns}$바퀴 굴려 점 $A$가 다시 수직선에 접하는 점을 $A^{\\prime}$이라고 하자. 점 $A^{\\prime}$에 대응하는 수가 $k\\pi$일 때, $k$의 값을 구하시오.`;
  const solution = `반지름이 $${r}$인 원의 둘레는 $${2 * r}\\pi$이므로 $${turns}$바퀴 굴리면 $${k}\\pi$만큼 이동한다.\n따라서 $k=${k}$이다.`;
  let body = PT.line(20, 95, 270, 95, { sw: 1.4 });
  body += `<circle cx="65" cy="65" r="30" fill="none" stroke="#111" stroke-width="1.5"/>`;
  body += PT.dot(65, 95, 3, '#dc2626') + PT.text(65, 108, 'A(0)', { fs: 11 });
  body += PT.dot(220, 95, 3, '#2563eb') + PT.text(220, 108, "A'", { fs: 11, col: '#2563eb' });
  const figure = PT.svg(290, 125, body);
  return { stem, choices: [], answer: String(k), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3i_u1_1_3_013":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const num1 = 2 * k;
  // (2k*sqrt(3))/sqrt(2) = k*sqrt(6) -> a=k
  const m = randInt(1, 3);
  const num2 = 4 * m;
  // 4m/sqrt(48) = (m/3)*sqrt(3) -> use m=3 -> b=1, or 12/sqrt(48)=sqrt(3) -> b=1
  const b = randInt(1, 2);
  const ans = k + b;
  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$\\dfrac{${num1}\\sqrt{3}}{\\sqrt{2}}=a\\sqrt{6}$, $\\dfrac{${12 * b}}{\\sqrt{48}}=b\\sqrt{3}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`;
  const solution = `$a=${k}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3i_u1_1_3_014":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  // triangle base = 2k*sqrt(6), height = 3k*sqrt(2), rect height = k*sqrt(6)
  // area = (1/2)*(2k*sqrt(6))*(3k*sqrt(2)) = 6k^2*sqrt(3) -> divide by rect height k*sqrt(6) -> 6k*sqrt(3)/sqrt(6) = 3k*sqrt(2)
  const a = 3 * k;
  const stem = `다음 그림에서 삼각형의 넓이와 직사각형의 넓이가 서로 같다. 직사각형의 가로의 길이가 $a\\sqrt{2}\\,\\mathrm{cm}$일 때, 유리수 $a$의 값을 구하시오.`;
  const solution = `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${2 * k}\\sqrt{6}\\times ${3 * k}\\sqrt{2}=${6 * k * k}\\sqrt{3}$이므로 직사각형의 가로의 길이는 $\\dfrac{${6 * k * k}\\sqrt{3}}{${k}\\sqrt{6}}=${a}\\sqrt{2}$이다.\n따라서 $a=${a}$이다.`;
  let body = `<polygon points="20,100 100,100 60,25" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>`;
  body += `<rect x="130" y="45" width="90" height="55" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>`;
  body += PT.text(60, 114, `${2 * k}√6 cm`, { fs: 11 }) + PT.text(25, 60, `${3 * k}√2 cm`, { fs: 11 });
  body += PT.text(242, 72, `${k}√6 cm`, { fs: 11 });
  const figure = PT.svg(275, 130, body);
  return { stem, choices: [], answer: String(a), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3j_u1_1_2_012":function() {
  const _l_res = (function() {
  const cnt = pick([3, 4]);
  const rats = [`$\\dfrac{2}{3}$`, `$\\sqrt{81}$`, `$1.\\dot{2}$`, `$0.25$`];
  const irrs = [`$-\\sqrt{0.2}$`, `$\\pi$`, `$-\\dfrac{\\sqrt{7}}{4}$`, `$\\sqrt{50}$`];
  const chosen = shuffle(rats).slice(0, 7 - cnt).concat(shuffle(irrs).slice(0, cnt));
  const corr = `$${cnt}$개`;
  const ds = [1, 2, 3, 4, 5].filter(x => x !== cnt).map(x => `$${x}$개`);
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 수 중 무리수의 개수를 고르시오. ${shuffle(chosen).join(', ')}`;
  const solution = `순환하지 않는 무한소수인 무리수는 모두 $${cnt}$개이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3j_u1_1_2_013":function() {
  const _l_res = (function() {
  const ans = 2;
  const stem = `다음 설명 중 옳지 않은 것의 개수를 구하시오. ① 모든 무리수는 무한소수이다. ② $\\sqrt{4}$는 무리수이다. ③ 순환하지 않는 무한소수는 실수가 아니다. ④ 순환소수는 유리수이다. ⑤ 유리수와 무리수의 공통 원소는 없다.`;
  const solution = `② $\\sqrt{4}=2$는 유리수이고, ③ 순환하지 않는 무한소수는 무리수이므로 실수이다.\n따라서 옳지 않은 것은 $2$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_02_m3_f3j_u1_1_3_008":function() {
  const _l_res = (function() {
  const ans = 2;
  const stem = `다음 문장 중 옳은 것은 모두 몇 개인지 구하시오. ① $9$의 제곱근은 $\\sqrt{9}$이다. ② $-\\sqrt{2}$와 $\\sqrt{15}$ 사이에 있는 정수는 $5$개이다. ③ $2+\\sqrt{5}$에 대응하는 점은 수직선 위에 나타낼 수 있다. ④ $\\dfrac{1}{20}$과 $\\dfrac{7}{20}$ 사이에는 서로 다른 $7$개의 유리수가 있다. ⑤ 수직선은 무리수에 대응하는 점만으로 완전히 메울 수 있다.`;
  const solution = `② $-1, 0, 1, 2, 3$의 $5$개(옳음), ③ 모든 실수는 수직선 위에 나타낼 수 있다(옳음).\n나머지 ①, ④, ⑤는 옳지 않으므로 옳은 것은 $2$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_91_01_02_m3_f3a_u1_1_2_007": 2, "f1_91_01_02_m3_f3a_u1_1_2_008": 4, "f1_91_01_02_m3_f3a_u1_1_3_010": 2, "f1_91_01_02_m3_f3b_u1_1_2_001": 2, "f1_91_01_02_m3_f3b_u1_1_3_011": 4, "f1_91_01_02_m3_f3c_u1_1_2_009": 2, "f1_91_01_02_m3_f3c_u1_1_2_011": 4, "f1_91_01_02_m3_f3c_u1_1_3_009": 2, "f1_91_01_02_m3_f3c_u1_1_3_011": 4, "f1_91_01_02_m3_f3c_u1_1_3_013": 4, "f1_91_01_02_m3_f3d_u1_1_2_007": 2, "f1_91_01_02_m3_f3d_u1_1_2_009": 3, "f1_91_01_02_m3_f3d_u1_1_2_010": 4, "f1_91_01_02_m3_f3d_u1_1_2_011": 3, "f1_91_01_02_m3_f3d_u1_1_2_012": 4, "f1_91_01_02_m3_f3d_u1_1_3_008": 2, "f1_91_01_02_m3_f3d_u1_1_3_010": 3, "f1_91_01_02_m3_f3d_u1_1_3_012": 4, "f1_91_01_02_m3_f3d_u1_1_3_018": 4, "f1_91_01_02_m3_f3e_u1_1_2_008": 2, "f1_91_01_02_m3_f3e_u1_1_3_003": 4, "f1_91_01_02_m3_f3e_u1_1_3_009": 4, "f1_91_01_02_m3_f3e_u1_1_3_010": 3, "f1_91_01_02_m3_f3e_u1_1_3_011": 4, "f1_91_01_02_m3_f3f_u1_1_2_009": 3, "f1_91_01_02_m3_f3f_u1_1_2_011": 3, "f1_91_01_02_m3_f3f_u1_1_2_017": 4, "f1_91_01_02_m3_f3f_u1_1_3_010": 4, "f1_91_01_02_m3_f3f_u1_1_3_011": 4, "f1_91_01_02_m3_f3g_u1_1_2_010": 3, "f1_91_01_02_m3_f3g_u1_1_2_011": 3, "f1_91_01_02_m3_f3g_u1_1_2_013": 3, "f1_91_01_02_m3_f3g_u1_1_3_008": 3, "f1_91_01_02_m3_f3g_u1_1_3_009": 3, "f1_91_01_02_m3_f3g_u1_1_3_010": 3, "f1_91_01_02_m3_f3g_u1_1_3_018": 4, "f1_91_01_02_m3_f3g_u1_1_3_020": 3, "f1_91_01_02_m3_f3h_u1_1_2_010": 3, "f1_91_01_02_m3_f3h_u1_1_3_010": 3, "f1_91_01_02_m3_f3h_u1_1_3_016": 4, "f1_91_01_02_m3_f3i_u1_1_2_013": 3, "f1_91_01_02_m3_f3i_u1_1_2_014": 3, "f1_91_01_02_m3_f3i_u1_1_3_007": 4, "f1_91_01_02_m3_f3i_u1_1_3_008": 4, "f1_91_01_02_m3_f3i_u1_1_3_013": 3, "f1_91_01_02_m3_f3i_u1_1_3_014": 4, "f1_91_01_02_m3_f3j_u1_1_2_012": 3, "f1_91_01_02_m3_f3j_u1_1_2_013": 3, "f1_91_01_02_m3_f3j_u1_1_3_008": 4};
const __F1_NAMES={"f1_91_01_02_m3_f3a_u1_1_2_007": "추가 변형 f1_91_01_02_m3_f3a_u1_1_2_007", "f1_91_01_02_m3_f3a_u1_1_2_008": "추가 변형 f1_91_01_02_m3_f3a_u1_1_2_008", "f1_91_01_02_m3_f3a_u1_1_3_010": "추가 변형 f1_91_01_02_m3_f3a_u1_1_3_010", "f1_91_01_02_m3_f3b_u1_1_2_001": "추가 변형 f1_91_01_02_m3_f3b_u1_1_2_001", "f1_91_01_02_m3_f3b_u1_1_3_011": "추가 변형 f1_91_01_02_m3_f3b_u1_1_3_011", "f1_91_01_02_m3_f3c_u1_1_2_009": "추가 변형 f1_91_01_02_m3_f3c_u1_1_2_009", "f1_91_01_02_m3_f3c_u1_1_2_011": "추가 변형 f1_91_01_02_m3_f3c_u1_1_2_011", "f1_91_01_02_m3_f3c_u1_1_3_009": "추가 변형 f1_91_01_02_m3_f3c_u1_1_3_009", "f1_91_01_02_m3_f3c_u1_1_3_011": "추가 변형 f1_91_01_02_m3_f3c_u1_1_3_011", "f1_91_01_02_m3_f3c_u1_1_3_013": "추가 변형 f1_91_01_02_m3_f3c_u1_1_3_013", "f1_91_01_02_m3_f3d_u1_1_2_007": "추가 변형 f1_91_01_02_m3_f3d_u1_1_2_007", "f1_91_01_02_m3_f3d_u1_1_2_009": "추가 변형 f1_91_01_02_m3_f3d_u1_1_2_009", "f1_91_01_02_m3_f3d_u1_1_2_010": "추가 변형 f1_91_01_02_m3_f3d_u1_1_2_010", "f1_91_01_02_m3_f3d_u1_1_2_011": "추가 변형 f1_91_01_02_m3_f3d_u1_1_2_011", "f1_91_01_02_m3_f3d_u1_1_2_012": "추가 변형 f1_91_01_02_m3_f3d_u1_1_2_012", "f1_91_01_02_m3_f3d_u1_1_3_008": "추가 변형 f1_91_01_02_m3_f3d_u1_1_3_008", "f1_91_01_02_m3_f3d_u1_1_3_010": "추가 변형 f1_91_01_02_m3_f3d_u1_1_3_010", "f1_91_01_02_m3_f3d_u1_1_3_012": "추가 변형 f1_91_01_02_m3_f3d_u1_1_3_012", "f1_91_01_02_m3_f3d_u1_1_3_018": "추가 변형 f1_91_01_02_m3_f3d_u1_1_3_018", "f1_91_01_02_m3_f3e_u1_1_2_008": "추가 변형 f1_91_01_02_m3_f3e_u1_1_2_008", "f1_91_01_02_m3_f3e_u1_1_3_003": "추가 변형 f1_91_01_02_m3_f3e_u1_1_3_003", "f1_91_01_02_m3_f3e_u1_1_3_009": "추가 변형 f1_91_01_02_m3_f3e_u1_1_3_009", "f1_91_01_02_m3_f3e_u1_1_3_010": "추가 변형 f1_91_01_02_m3_f3e_u1_1_3_010", "f1_91_01_02_m3_f3e_u1_1_3_011": "추가 변형 f1_91_01_02_m3_f3e_u1_1_3_011", "f1_91_01_02_m3_f3f_u1_1_2_009": "추가 변형 f1_91_01_02_m3_f3f_u1_1_2_009", "f1_91_01_02_m3_f3f_u1_1_2_011": "추가 변형 f1_91_01_02_m3_f3f_u1_1_2_011", "f1_91_01_02_m3_f3f_u1_1_2_017": "추가 변형 f1_91_01_02_m3_f3f_u1_1_2_017", "f1_91_01_02_m3_f3f_u1_1_3_010": "추가 변형 f1_91_01_02_m3_f3f_u1_1_3_010", "f1_91_01_02_m3_f3f_u1_1_3_011": "추가 변형 f1_91_01_02_m3_f3f_u1_1_3_011", "f1_91_01_02_m3_f3g_u1_1_2_010": "추가 변형 f1_91_01_02_m3_f3g_u1_1_2_010", "f1_91_01_02_m3_f3g_u1_1_2_011": "추가 변형 f1_91_01_02_m3_f3g_u1_1_2_011", "f1_91_01_02_m3_f3g_u1_1_2_013": "추가 변형 f1_91_01_02_m3_f3g_u1_1_2_013", "f1_91_01_02_m3_f3g_u1_1_3_008": "추가 변형 f1_91_01_02_m3_f3g_u1_1_3_008", "f1_91_01_02_m3_f3g_u1_1_3_009": "추가 변형 f1_91_01_02_m3_f3g_u1_1_3_009", "f1_91_01_02_m3_f3g_u1_1_3_010": "추가 변형 f1_91_01_02_m3_f3g_u1_1_3_010", "f1_91_01_02_m3_f3g_u1_1_3_018": "추가 변형 f1_91_01_02_m3_f3g_u1_1_3_018", "f1_91_01_02_m3_f3g_u1_1_3_020": "추가 변형 f1_91_01_02_m3_f3g_u1_1_3_020", "f1_91_01_02_m3_f3h_u1_1_2_010": "추가 변형 f1_91_01_02_m3_f3h_u1_1_2_010", "f1_91_01_02_m3_f3h_u1_1_3_010": "추가 변형 f1_91_01_02_m3_f3h_u1_1_3_010", "f1_91_01_02_m3_f3h_u1_1_3_016": "추가 변형 f1_91_01_02_m3_f3h_u1_1_3_016", "f1_91_01_02_m3_f3i_u1_1_2_013": "추가 변형 f1_91_01_02_m3_f3i_u1_1_2_013", "f1_91_01_02_m3_f3i_u1_1_2_014": "추가 변형 f1_91_01_02_m3_f3i_u1_1_2_014", "f1_91_01_02_m3_f3i_u1_1_3_007": "추가 변형 f1_91_01_02_m3_f3i_u1_1_3_007", "f1_91_01_02_m3_f3i_u1_1_3_008": "추가 변형 f1_91_01_02_m3_f3i_u1_1_3_008", "f1_91_01_02_m3_f3i_u1_1_3_013": "추가 변형 f1_91_01_02_m3_f3i_u1_1_3_013", "f1_91_01_02_m3_f3i_u1_1_3_014": "추가 변형 f1_91_01_02_m3_f3i_u1_1_3_014", "f1_91_01_02_m3_f3j_u1_1_2_012": "추가 변형 f1_91_01_02_m3_f3j_u1_1_2_012", "f1_91_01_02_m3_f3j_u1_1_2_013": "추가 변형 f1_91_01_02_m3_f3j_u1_1_2_013", "f1_91_01_02_m3_f3j_u1_1_3_008": "추가 변형 f1_91_01_02_m3_f3j_u1_1_3_008"};
const __F1_IDS=["f1_91_01_02_m3_f3a_u1_1_2_007", "f1_91_01_02_m3_f3a_u1_1_2_008", "f1_91_01_02_m3_f3a_u1_1_3_010", "f1_91_01_02_m3_f3b_u1_1_2_001", "f1_91_01_02_m3_f3b_u1_1_3_011", "f1_91_01_02_m3_f3c_u1_1_2_009", "f1_91_01_02_m3_f3c_u1_1_2_011", "f1_91_01_02_m3_f3c_u1_1_3_009", "f1_91_01_02_m3_f3c_u1_1_3_011", "f1_91_01_02_m3_f3c_u1_1_3_013", "f1_91_01_02_m3_f3d_u1_1_2_007", "f1_91_01_02_m3_f3d_u1_1_2_009", "f1_91_01_02_m3_f3d_u1_1_2_010", "f1_91_01_02_m3_f3d_u1_1_2_011", "f1_91_01_02_m3_f3d_u1_1_2_012", "f1_91_01_02_m3_f3d_u1_1_3_008", "f1_91_01_02_m3_f3d_u1_1_3_010", "f1_91_01_02_m3_f3d_u1_1_3_012", "f1_91_01_02_m3_f3d_u1_1_3_018", "f1_91_01_02_m3_f3e_u1_1_2_008", "f1_91_01_02_m3_f3e_u1_1_3_003", "f1_91_01_02_m3_f3e_u1_1_3_009", "f1_91_01_02_m3_f3e_u1_1_3_010", "f1_91_01_02_m3_f3e_u1_1_3_011", "f1_91_01_02_m3_f3f_u1_1_2_009", "f1_91_01_02_m3_f3f_u1_1_2_011", "f1_91_01_02_m3_f3f_u1_1_2_017", "f1_91_01_02_m3_f3f_u1_1_3_010", "f1_91_01_02_m3_f3f_u1_1_3_011", "f1_91_01_02_m3_f3g_u1_1_2_010", "f1_91_01_02_m3_f3g_u1_1_2_011", "f1_91_01_02_m3_f3g_u1_1_2_013", "f1_91_01_02_m3_f3g_u1_1_3_008", "f1_91_01_02_m3_f3g_u1_1_3_009", "f1_91_01_02_m3_f3g_u1_1_3_010", "f1_91_01_02_m3_f3g_u1_1_3_018", "f1_91_01_02_m3_f3g_u1_1_3_020", "f1_91_01_02_m3_f3h_u1_1_2_010", "f1_91_01_02_m3_f3h_u1_1_3_010", "f1_91_01_02_m3_f3h_u1_1_3_016", "f1_91_01_02_m3_f3i_u1_1_2_013", "f1_91_01_02_m3_f3i_u1_1_2_014", "f1_91_01_02_m3_f3i_u1_1_3_007", "f1_91_01_02_m3_f3i_u1_1_3_008", "f1_91_01_02_m3_f3i_u1_1_3_013", "f1_91_01_02_m3_f3i_u1_1_3_014", "f1_91_01_02_m3_f3j_u1_1_2_012", "f1_91_01_02_m3_f3j_u1_1_2_013", "f1_91_01_02_m3_f3j_u1_1_3_008"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m3_root",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);const r=type.gen(H.rng(seed>>>0));if(r){const fix=(s)=>typeof s!=="string"?s:s.replace(/(?<![0-9])1([a-z])(?=[^a-zA-Z0-9]|$)/g,"$1");for(const k of ["stem","question","solution","explanation"])if(typeof r[k]==="string")r[k]=fix(r[k]);if(Array.isArray(r.choices))r.choices=r.choices.map(fix);}return r;}});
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
"f1_91_01_03_m3_f3a_u1_1_2_004":function() {
  const _l_res = (function() {
  const a = randInt(6, 9);
  const b = randInt(2, 5);
  const c1 = `$\\sqrt{${a * a - randInt(1, 5)}}<${a}$`;
  const c2 = `$-\\sqrt{${b * b + randInt(1, 4)}}<-${b}$`;
  const p = randInt(5, 11);
  const c3 = `$-\\sqrt{${p + 1}}<-\\sqrt{${p}}$`;
  const d = randInt(3, 6);
  const c4 = `$-\\sqrt{(-${d})^{2}}<-\\sqrt{${d * d - 2}}$`;
  const k = pick([2, 3, 5]);
  const wrong = `$-\\sqrt{\\dfrac{1}{${k}}}>-\\dfrac{1}{${k}}$`;
  const { choices, answer } = makeChoices(wrong, [c1, c2, c3, c4]);
  const stem = `다음 중 두 수의 대소 관계가 옳지 않은 것을 고르시오.`;
  const solution = `$\\dfrac{1}{${k}}<\\sqrt{\\dfrac{1}{${k}}}$이므로 음수를 붙이면 $-\\sqrt{\\dfrac{1}{${k}}}<-\\dfrac{1}{${k}}$이다.\n따라서 옳지 않은 것은 ${answer}이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3a_u1_1_2_011":function() {
  const _l_res = (function() {
  const p = pick([2, 3, 5]);
  const c1 = `$-\\sqrt{${p}}+1<\\sqrt{${p}}-1$`;
  const c2 = `$5-\\sqrt{${p}}<4$`; // wait: if p=2, 5-1.414=3.586 < 4; if p=3, 5-1.732=3.268 < 4; if p=5, 5-2.236=2.764 < 4. All true!
  const c3 = `$\\sqrt{7}-2>\\sqrt{5}-2$`;
  const c4 = `$2\\sqrt{5}>\\sqrt{5}+\\sqrt{3}$`;
  const q = pick([2, 3]);
  const wrong = `$\\sqrt{${q}}-1>1$`;
  const { choices, answer } = makeChoices(wrong, [c1, c2, c3, c4]);
  const stem = `다음 중 두 실수의 대소 관계가 옳지 않은 것을 고르시오.`;
  const solution = `$1<\\sqrt{${q}}<2$이므로 $\\sqrt{${q}}-1<1$이다.\n따라서 옳지 않은 것은 ${answer}이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3a_u1_1_3_004":function() {
  const _l_res = (function() {
  const a = randInt(4, 7); // largest: a
  const b = randInt(a + 1, a + 6); // second: sqrt(b) since b < a^2? Wait: a>=4 => a^2>=16, b<=13 => sqrt(b) < 4 <= a!
  const c = pick([2, 3, 5]); // third: sqrt(1/c)
  const d = randInt(2, 3); // fourth: -d
  const e = d * d + randInt(1, 4); // fifth: -sqrt(e)
  const arr = [`$${a}$`, `$\\sqrt{${b}}$`, `$\\sqrt{\\dfrac{1}{${c}}}$`, `$-${d}$`, `$-\\sqrt{${e}}$`];
  const corr = `$\\sqrt{\\dfrac{1}{${c}}}$`;
  const choices = shuffle(arr);
  const marks = ['①', '②', '③', '④', '⑤'];
  const answer = marks[choices.indexOf(corr)];
  const stem = `다음 수를 큰 수부터 차례로 나열할 때, 세 번째에 오는 수를 고르시오.`;
  const solution = `큰 수부터 나열하면 $${a}>\\sqrt{${b}}>\\sqrt{\\dfrac{1}{${c}}}>-${d}>-\\sqrt{${e}}$이다.\n따라서 세 번째에 오는 수는 ${corr}이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3b_u1_1_2_005":function() {
  const _l_res = (function() {
  const cfg = pick([
    { k: 3, p: 10, N: 90 },
    { k: 2, p: 15, N: 60 },
    { k: 4, p: 6, N: 96 },
    { k: 5, p: 6, N: 150 },
    { k: 3, p: 14, N: 126 }
  ]);
  const stem = `$\\sqrt{${cfg.N}n}$이 자연수가 되도록 하는 가장 작은 자연수 $n$의 값을 고르시오.`;
  const ds = [2, 3, 5, 6, 10, 14, 15, 30].filter(v => v !== cfg.p).slice(0, 4).map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${cfg.p}$`, ds);
  const solution = `$${cfg.N}=${cfg.k}^{2}\\times ${cfg.p}$이므로 $\\sqrt{${cfg.N}n}$이 자연수가 되려면 $n=${cfg.p}\\times k^{2}$ ($k$는 자연수) 꼴이어야 한다.\n따라서 가장 작은 자연수 $n$은 $${cfg.p}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3b_u1_1_2_007":function() {
  const _l_res = (function() {
  const a = randInt(4, 9);
  const b = randInt(2, a - 1);
  const ok = `$\\sqrt{(-${a})^{2}}>\\sqrt{(-${b})^{2}}$`;
  const w1 = `$-\\sqrt{7}<-3$`;
  const w2 = `$\\sqrt{2}>\\sqrt{5}$`;
  const w3 = `$\\sqrt{\\dfrac{1}{3}}<\\sqrt{\\dfrac{1}{4}}$`;
  const w4 = `$\\sqrt{35}>6$`;
  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);
  const stem = `다음 중 두 수의 대소 관계가 옳은 것을 고르시오.`;
  const solution = `$\\sqrt{(-${a})^{2}}=${a}$, $\\sqrt{(-${b})^{2}}=${b}$이므로 $${a}>${b}$이다.\n따라서 옳은 것은 ${answer}이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3b_u1_1_3_005":function() {
  const _l_res = (function() {
  const cfg = pick([
    { k: 2, p: 10, N: 40 },
    { k: 3, p: 6, N: 54 },
    { k: 2, p: 6, N: 24 },
    { k: 5, p: 2, N: 50 },
    { k: 4, p: 3, N: 48 }
  ]);
  const ord = pick([2, 3, 4]);
  const ordName = ord === 2 ? '두' : ord === 3 ? '세' : '네';
  const ans = cfg.p * ord * ord;
  const stem = `$\\sqrt{${cfg.N}x}$가 자연수가 되도록 하는 자연수 $x$를 크기가 작은 것부터 차례로 나열할 때, ${ordName} 번째 수를 구하시오.`;
  const solution = `$${cfg.N}=${cfg.k}^{2}\\times ${cfg.p}$이므로 $x=${cfg.p}\\times k^{2}$ ($k$는 자연수) 꼴이어야 한다.\n작은 것부터 나열하면 $${cfg.p}$, $${cfg.p * 4}$, $${cfg.p * 9}$, $\\cdots$이므로 ${ordName} 번째 수는 $${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3b_u1_1_3_018":function() {
  const _l_res = (function() {
  const k = randInt(2, 4);
  const ok = `$${k + 1}\\sqrt{2}-1<${2 * k + 3}-\\sqrt{2}$`;
  // diff: (k+2)*sqrt(2) - (2k+4). For k=2: 4sqrt(2)-8 < 0; k=3: 5sqrt(2)-10 < 0; k=4: 6sqrt(2)-12 < 0!
  const w1 = `$\\sqrt{20}<3\\sqrt{2}$`;
  const w2 = `$0.3>\\sqrt{0.3}$`;
  const w3 = `$\\dfrac{1}{\\sqrt{5}}<\\dfrac{1}{5}$`;
  const w4 = `$3-\\sqrt{\\dfrac{1}{7}}<3-\\sqrt{\\dfrac{1}{6}}$`;
  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);
  const stem = `다음 중 대소 관계가 옳은 것을 고르시오.`;
  const coef = k + 2;
  const rhs = 2 * k + 4;
  const solution = `$(${k + 1}\\sqrt{2}-1)-(${2 * k + 3}-\\sqrt{2})=${coef}\\sqrt{2}-${rhs}=\\sqrt{${2 * coef * coef}}-\\sqrt{${rhs * rhs}}<0$이므로 ${answer}이 옳다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3c_u1_1_3_004":function() {
  const _l_res = (function() {
  const a = randInt(5, 9);
  const ok = `$\\sqrt{${a * a - 1}}<${a}$`;
  const w1 = `$-\\sqrt{6}>-\\sqrt{5}$`;
  const w2 = `$\\sqrt{\\dfrac{7}{9}}<\\dfrac{2}{3}$`;
  const w3 = `$\\sqrt{0.16}<0.3$`;
  const w4 = `$\\dfrac{1}{5}>\\sqrt{\\dfrac{1}{5}}$`;
  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);
  const stem = `다음 중 두 수의 대소 관계가 옳은 것을 고르시오.`;
  const solution = `$${a}=\\sqrt{${a * a}}$이므로 $\\sqrt{${a * a - 1}}<${a}$가 옳다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3c_u1_1_3_005":function() {
  const _l_res = (function() {
  const cfg = pick([
    { N: 72, n: 2, f: '2^{3}\\times 3^{2}' },
    { N: 108, n: 3, f: '2^{2}\\times 3^{3}' },
    { N: 180, n: 5, f: '2^{2}\\times 3^{2}\\times 5' },
    { N: 245, n: 5, f: '5\\times 7^{2}' },
    { N: 147, n: 3, f: '3\\times 7^{2}' }
  ]);
  const stem = `$\\sqrt{${cfg.N}n}$이 자연수가 되도록 하는 가장 작은 자연수 $n$의 값을 구하시오.`;
  const solution = `$${cfg.N}=${cfg.f}$이므로 모든 소인수의 지수가 짝수가 되려면 가장 작은 자연수 $n=${cfg.n}$이다.`;
  return { stem, choices: [], answer: String(cfg.n), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3d_u1_1_2_008":function() {
  const _l_res = (function() {
  const p = pick([5, 6, 7]);
  const q = pick([2, 3]);
  // a = sqrt(p) + sqrt(q), b = sqrt(p) + 1, c = 3 + sqrt(q) => b < a < c
  const corr = `$b<a<c$`;
  const ds = [`$a<b<c$`, `$a<c<b$`, `$b<c<a$`, `$c<b<a$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 중 세 수 $a=\\sqrt{${p}}+\\sqrt{${q}}$, $b=\\sqrt{${p}}+1$, $c=3+\\sqrt{${q}}$의 대소 관계를 바르게 나타낸 것을 고르시오.`;
  const solution = `$a-b=\\sqrt{${q}}-1>0$이므로 $b<a$이고,\n$c-a=3-\\sqrt{${p}}=\\sqrt{9}-\\sqrt{${p}}>0$이므로 $a<c$이다.\n따라서 $b<a<c$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3d_u1_1_3_006":function() {
  const _l_res = (function() {
  const n = pick([4, 9, 16, 25]);
  const corr = `$a^{2}$`;
  const ds = [`$a$`, `$\\sqrt{a}$`, `$\\dfrac{1}{a}$`, `$\\sqrt{\\dfrac{1}{a}}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$a=\\dfrac{1}{${n}}$일 때, 다음 수 $a$, $\\sqrt{a}$, $a^{2}$, $\\dfrac{1}{a}$, $\\sqrt{\\dfrac{1}{a}}$ 중 가장 작은 수를 고르시오.`;
  const solution = `$0<a<1$이므로 $a^{2}<a<\\sqrt{a}<1<\\sqrt{\\dfrac{1}{a}}<\\dfrac{1}{a}$이다.\n따라서 가장 작은 수는 $a^{2}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3e_u1_1_3_004":function() {
  const _l_res = (function() {
  const cfg = pick([
    { N: 150, maxN: 5, m: 6 },
    { N: 96, maxN: 4, m: 6 },
    { N: 216, maxN: 6, m: 6 },
    { N: 147, maxN: 7, m: 3 }
  ]);
  const ds = [2, 3, 4, 5, 6, 7].filter(v => v !== cfg.maxN).slice(0, 4).map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${cfg.maxN}$`, ds);
  const stem = `자연수 $m$, $n$에 대하여 $\\sqrt{\\dfrac{${cfg.N}}{m}}=n$이라 할 때, $n$이 될 수 있는 값 중 가장 큰 값을 고르시오.`;
  const solution = `$\\dfrac{${cfg.N}}{m}$이 제곱수가 되는 가장 큰 값은 $m=${cfg.m}$일 때 $\\sqrt{${cfg.maxN * cfg.maxN}}=${cfg.maxN}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3e_u1_1_3_006":function() {
  const _l_res = (function() {
  const ord = pick([4, 5]);
  const ordName = ord === 4 ? '네' : '다섯';
  const corr = ord === 4 ? `$\\sqrt{x}$` : `$\\sqrt{\\dfrac{1}{x}}$`;
  const all = [`$\\sqrt{x}$`, `$x$`, `$x^{3}$`, `$\\dfrac{1}{x}$`, `$\\sqrt{\\dfrac{1}{x}}$`];
  const ds = all.filter(v => v !== corr);
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$0<x<1$일 때, 다음 수 $\\sqrt{x}$, $x$, $x^{3}$, $\\dfrac{1}{x}$, $\\sqrt{\\dfrac{1}{x}}$, $x^{2}$을 작은 것부터 차례대로 나열할 때, ${ordName} 번째에 오는 수를 고르시오.`;
  const solution = `$0<x<1$이면 $x^{3}<x^{2}<x<\\sqrt{x}<1<\\sqrt{\\dfrac{1}{x}}<\\dfrac{1}{x}$이므로 ${ordName} 번째에 오는 수는 ${corr}이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3e_u1_1_3_007":function() {
  const _l_res = (function() {
  const lo = randInt(4, 6);
  const hi = lo + randInt(2, 4);
  const coef = pick([2, 3, 4]);
  const lo2 = lo * lo, hi2 = hi * hi;
  let minX = Math.floor(lo2 / coef) + 1;
  let maxX = hi2 % coef === 0 ? (hi2 / coef) - 1 : Math.floor(hi2 / coef);
  const ans = maxX - minX;
  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$${lo}<\\sqrt{${coef}x}<${hi}$를 만족시키는 자연수 $x$ 중에서 가장 큰 값을 $a$, 가장 작은 값을 $b$라 할 때, $a-b$의 값을 고르시오.`;
  const solution = `각 변을 제곱하면 $${lo2}<${coef}x<${hi2}$이므로 자연수 $x$는 $${minX}$부터 $${maxX}$까지이다.\n따라서 $a=${maxX}$, $b=${minX}$이므로 $a-b=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3f_u1_1_2_006":function() {
  const _l_res = (function() {
  const lo = randInt(4, 7);
  const hi = lo + 1;
  const coef = pick([2, 3, 5]);
  const n1 = pick(['민준', '서연', '지호', '하은']);
  const n2 = pick(['수빈', '도윤', '예진', '시우']);
  const lo2 = lo * lo, hi2 = hi * hi;
  const m = Math.floor(lo2 / coef) + 1;
  const M = hi2 % coef === 0 ? (hi2 / coef) - 1 : Math.floor(hi2 / coef);
  const ans = M + m;
    const stem = `${n1}${H.josa(n1, '\uACFC\uC640')} ${n2}${H.josa(n2, '\uC774\uAC00')} \uB2E4\uC74C\uACFC \uAC19\uC774 \uB300\uD654\uD558\uC600\uB2E4. ${n1}: \u300c$${lo}<\\sqrt{${coef}x}<${hi}$${H.josa(String(hi), '\uC744\uB97C')} \uB9CC\uC871\uC2DC\uD0A4\uB294 \uC790\uC5F0\uC218 $x$\uAC00 \uC788\uC744\uAE4C?\u300d ${n2}: \u300c$${lo}$${H.josa(String(lo), '\uACFC\uC640')} $${hi}$${H.josa(String(hi), '\uC744\uB97C')} \uADFC\uD638\uB97C \uC0AC\uC6A9\uD574\uC11C \uB098\uD0C0\uB0B4\uBA74 \uC790\uC5F0\uC218 $x$\uB97C \uAD6C\uD560 \uC218 \uC788\uC5B4.\u300d \uC790\uC5F0\uC218 $x$\uC758 \uAC12 \uC911\uC5D0\uC11C \uAC00\uC7A5 \uD070 \uC218\uB97C $M$, \uAC00\uC7A5 \uC791\uC740 \uC218\uB97C $m$\uC774\uB77C \uD560 \uB54C, $M+m$\uC758 \uAC12\uC744 \uAD6C\uD558\uC2DC\uC624.`;
  const solution = `$${lo2}<${coef}x<${hi2}$이므로 가장 작은 자연수는 $m=${m}$, 가장 큰 자연수는 $M=${M}$이다.\n따라서 $M+m=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3f_u1_1_2_020":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  const p = pick([7, 10, 11]); // sqrt(p) < sqrt(12)
  const a = `$\\sqrt{${p}}+${k}$`;
  const b = `$${6 + k}-\\sqrt{6}$`;
  const c = `$2\\sqrt{3}+${k}$`;
  // a < c since p < 12; b - c = 6 - sqrt(6) - sqrt(12) > 0 => c < b. So a < c < b.
  const corr = `$a<c<b$`;
  const ds = [`$a<b<c$`, `$b<c<a$`, `$b<a<c$`, `$c<b<a$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `세 수 $a=\\sqrt{${p}}+${k}$, $b=${6 + k}-\\sqrt{6}$, $c=2\\sqrt{3}+${k}$의 대소 관계를 바르게 나타낸 것을 고르시오.`;
  const solution = `$a-c=\\sqrt{${p}}-\\sqrt{12}<0$이므로 $a<c$이고,\n$b-c=6-\\sqrt{6}-\\sqrt{12}>0$이므로 $c<b$이다.\n따라서 $a<c<b$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3f_u1_1_3_008":function() {
  const _l_res = (function() {
  const corr = `$\\dfrac{1}{a}$`;
  const ds = [`$a$`, `$a^{3}$`, `$\\sqrt{a}$`, `$\\sqrt{\\dfrac{1}{a}}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$0<a<1$일 때, 다음 중에서 그 값이 가장 큰 것을 고르시오.`;
  const solution = `$0<a<1$이면 $a^{3}<a<\\sqrt{a}<1<\\sqrt{\\dfrac{1}{a}}<\\dfrac{1}{a}$이므로 가장 큰 것은 $\\dfrac{1}{a}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3g_u1_1_2_005":function() {
  const _l_res = (function() {
  const cfg = pick([
    { N: 180, a: 5, f: '2^{2}\\times 3^{2}\\times 5' },
    { N: 108, a: 3, f: '2^{2}\\times 3^{3}' },
    { N: 72, a: 2, f: '2^{3}\\times 3^{2}' },
    { N: 120, a: 30, f: '2^{3}\\times 3\\times 5' },
    { N: 252, a: 7, f: '2^{2}\\times 3^{2}\\times 7' }
  ]);
  const ds = [2, 3, 5, 6, 7, 10, 15, 30].filter(v => v !== cfg.a).slice(0, 4).map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${cfg.a}$`, ds);
  const stem = `$\\sqrt{\\dfrac{${cfg.N}}{a}}$이 자연수가 되도록 하는 가장 작은 자연수 $a$의 값을 고르시오.`;
  const solution = `$${cfg.N}=${cfg.f}$이므로 $\\dfrac{${cfg.N}}{a}$이 제곱수가 되도록 하는 가장 작은 자연수 $a$는 $${cfg.a}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3g_u1_1_2_006":function() {
  const _l_res = (function() {
  const maxSq = pick([11, 13, 14, 15]);
  const minSq = pick([5, 6, 7, 8]);
  const ans = maxSq - minSq;
  const stem = `다음 수 중에서 가장 큰 수를 $x$, 가장 작은 수를 $y$라 할 때, $x^{2}-y^{2}$의 값을 구하시오. $\\sqrt{\\dfrac{19}{2}}$, $3$, $-\\sqrt{(-2)^{2}}$, $\\sqrt{${maxSq}}$, $-\\sqrt{${minSq}}$, $-\\sqrt{3}$, $-\\dfrac{3}{2}$`;
  const solution = `가장 큰 수는 $x=\\sqrt{${maxSq}}$, 가장 작은 수는 $y=-\\sqrt{${minSq}}$이다.\n따라서 $x^{2}-y^{2}=${maxSq}-${minSq}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3g_u1_1_3_005":function() {
  const _l_res = (function() {
  const cfg = pick([
    { w: 45, n: 5 },
    { w: 20, n: 5 },
    { w: 27, n: 3 },
    { w: 48, n: 3 },
    { w: 50, n: 2 },
    { w: 75, n: 3 }
  ]);
  const stem = `다음 그림에서 가로의 길이가 $${cfg.w}$, 세로의 길이가 $n$인 직사각형 $ABCD$의 넓이와 정사각형 $EFGH$의 넓이가 같다. 정사각형 $EFGH$의 한 변의 길이가 자연수가 되도록 하는 가장 작은 자연수 $n$의 값을 구하시오.`;
  const solution = `정사각형 $EFGH$의 한 변의 길이는 $\\sqrt{${cfg.w}n}$이다.\n$\\sqrt{${cfg.w}n}$이 자연수가 되도록 하는 가장 작은 자연수 $n$은 $${cfg.n}$이다.`;
  let body = `<polygon points='30,70 30,110 200,110 200,70' fill='#e2e8f0' stroke='#111' stroke-width='1.5'/>`;
  body += `<path d='M30,70 Q115,56 200,70' stroke='#111' stroke-width='1' fill='none' stroke-dasharray='3 3'/>`;
  body += PT.text(115, 52, String(cfg.w), { fs: 13 });
  body += PT.text(212, 92, 'n', { fs: 13, italic: true });
  body += PT.text(18, 70, 'A', { fs: 13 });
  body += PT.text(18, 114, 'B', { fs: 13 });
  body += PT.text(212, 114, 'C', { fs: 13 });
  body += PT.text(212, 70, 'D', { fs: 13 });
  body += `<polygon points='245,30 245,110 315,110 315,30' fill='#e2e8f0' stroke='#111' stroke-width='1.5'/>`;
  body += PT.text(236, 26, 'E', { fs: 13 });
  body += PT.text(236, 118, 'F', { fs: 13 });
  body += PT.text(324, 118, 'G', { fs: 13 });
  body += PT.text(324, 26, 'H', { fs: 13 });
  const figure = PT.svg(340, 130, body);
  return { stem, choices: [], answer: String(cfg.n), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3h_u1_1_2_006":function() {
  const _l_res = (function() {
  const cfg = pick([
    { N: 150, x: 6, f: '2\\times 3\\times 5^{2}' },
    { N: 90, x: 10, f: '2\\times 3^{2}\\times 5' },
    { N: 60, x: 15, f: '2^{2}\\times 3\\times 5' },
    { N: 126, x: 14, f: '2\\times 3^{2}\\times 7' }
  ]);
  const ds = [2, 3, 5, 6, 10, 14, 15].filter(v => v !== cfg.x).slice(0, 4).map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${cfg.x}$`, ds);
  const stem = `$\\sqrt{${cfg.N}x}$가 자연수가 되도록 하는 $x$의 값 중에서 가장 작은 자연수를 고르시오.`;
  const solution = `$${cfg.N}=${cfg.f}$이므로 모든 소인수의 지수가 짝수가 되게 하는 가장 작은 자연수 $x$는 $${cfg.x}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3h_u1_1_2_007":function() {
  const _l_res = (function() {
  const p = pick([2, 3, 5, 7]);
  const ok = `$\\sqrt{\\dfrac{1}{${p}}}>\\dfrac{1}{${p}}$`;
  const w1 = `$-3>-\\sqrt{5}$`;
  const w2 = `$(\\sqrt{2})^{2}<\\sqrt{3}$`;
  const w3 = `$\\sqrt{\\dfrac{1}{4}}<\\sqrt{\\dfrac{1}{5}}$`;
  const w4 = `$\\sqrt{\\dfrac{1}{2}}<0.5$`;
  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);
  const stem = `다음 중 대소 관계가 옳은 것을 고르시오.`;
  const solution = `$0<\\dfrac{1}{${p}}<1$이므로 $\\sqrt{\\dfrac{1}{${p}}}>\\dfrac{1}{${p}}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3h_u1_1_2_008":function() {
  const _l_res = (function() {
  const corr = `$\\dfrac{1}{a}$, $\\sqrt{a}$, $a$, $a^{2}$`;
  const ds = [
    `$\\sqrt{a}$, $\\dfrac{1}{a}$, $a$, $a^{2}$`,
    `$\\dfrac{1}{a}$, $a$, $\\sqrt{a}$, $a^{2}$`,
    `$a^{2}$, $a$, $\\sqrt{a}$, $\\dfrac{1}{a}$`,
    `$\\dfrac{1}{a}$, $\\sqrt{a}$, $a^{2}$, $a$`
  ];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$0<a<1$일 때, 네 수 $\\sqrt{a}$, $a$, $a^{2}$, $\\dfrac{1}{a}$을 큰 것부터 차례로 바르게 나열한 것을 고르시오.`;
  const solution = `$0<a<1$이면 $a^{2}<a<\\sqrt{a}<1<\\dfrac{1}{a}$이므로 큰 것부터 나열하면 $\\dfrac{1}{a}$, $\\sqrt{a}$, $a$, $a^{2}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3h_u1_1_2_013":function() {
  const _l_res = (function() {
  const a = randInt(3, 6);
  const sq = a * a - 1;
  const ok = `$\\sqrt{${sq}}+1>${a}$`;
  const w1 = `$\\sqrt{8}+\\sqrt{5}>3+\\sqrt{5}$`;
  const w2 = `$\\sqrt{5}-1<\\sqrt{3}-1$`;
  const w3 = `$1<2-\\sqrt{3}$`;
  const w4 = `$4-\\sqrt{3}>1+\\sqrt{3}$`;
  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);
  const stem = `다음 중 두 실수의 대소 관계가 옳은 것을 고르시오.`;
  const solution = `$\\sqrt{${sq}}>\\sqrt{${(a - 1) * (a - 1)}}=${a - 1}$이므로 $\\sqrt{${sq}}+1>${a}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3h_u1_1_2_014":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  const a = `$${k + 1}+\\sqrt{3}$`; // between k+2 and k+3
  const b = `$\\sqrt{3}-1$`; // between 0 and 1
  const c = `$${k + 3}$`;
  const corr = `$b<a<c$`;
  const ds = [`$a<b<c$`, `$a<c<b$`, `$b<c<a$`, `$c<b<a$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$a=${k + 1}+\\sqrt{3}$, $b=\\sqrt{3}-1$, $c=${k + 3}$일 때, 세 수 $a$, $b$, $c$의 대소 관계를 바르게 나타낸 것을 고르시오.`;
  const solution = `$1<\\sqrt{3}<2$이므로 $0<b<1$, $${k + 2}<a<${k + 3}$, $c=${k + 3}$이다.\n따라서 $b<a<c$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3h_u1_1_2_018":function() {
  const _l_res = (function() {
  const k = randInt(2, 4);
  const b = k * k * 3; // e.g. 27, 48
  const m = randInt(4, 12);
  // sqrt(2x - 1) < k*sqrt(3) => 2x - 1 < 3k^2 => 2x < 3k^2 + 1 => x < (3k^2+1)/2
  const rhs = b + 1;
  const ans = rhs % 2 === 0 ? (rhs / 2) - 1 : Math.floor(rhs / 2);
  const stem = `부등식 $\\sqrt{2x-1}<${k}\\sqrt{3}$을 만족시키는 $x$의 값 중에서 가장 큰 양의 정수를 구하시오.`;
  const solution = `양변이 모두 $0$ 이상이므로 제곱하면 $2x-1<${b}$, $2x<${rhs}$이다.\n따라서 $x<${rhs / 2}$이므로 가장 큰 양의 정수는 $${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3h_u1_1_3_005":function() {
  const _l_res = (function() {
  const cfg = pick([
    { num: 24, den: 5, ans: 30 },
    { num: 18, den: 5, ans: 10 },
    { num: 12, den: 7, ans: 21 },
    { num: 45, den: 2, ans: 10 },
    { num: 28, den: 3, ans: 21 }
  ]);
  const stem = `$\\sqrt{\\dfrac{${cfg.num}x}{${cfg.den}}}$가 자연수가 되게 하는 $x$의 값 중에서 가장 작은 자연수를 구하시오.`;
  const solution = `분모 $${cfg.den}$을 약분하고 분자의 모든 소인수의 지수가 짝수가 되도록 하는 가장 작은 자연수 $x$는 $${cfg.ans}$이다.`;
  return { stem, choices: [], answer: String(cfg.ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3h_u1_1_3_007":function() {
  const _l_res = (function() {
  const d = pick([2, 3, 5, 7]);
  const wrong = `$0.${d}>\\sqrt{0.${d}}$`;
  const ok1 = `$3<\\sqrt{10}$`;
  const ok2 = `$-5>-\\sqrt{26}$`;
  const ok3 = `$\\sqrt{\\dfrac{2}{3}}<\\sqrt{\\dfrac{3}{4}}$`;
  const ok4 = `$-\\sqrt{\\dfrac{1}{3}}<-\\sqrt{\\dfrac{1}{5}}$`;
  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);
  const stem = `다음 중 두 수의 대소 관계가 옳지 않은 것을 고르시오.`;
  const solution = `$0<0.${d}<1$이므로 $0.${d}<\\sqrt{0.${d}}$이다.\n따라서 옳지 않은 것은 ${answer}이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3h_u1_1_3_008":function() {
  const _l_res = (function() {
  const v = pick(['k', 'x', 'a']);
  const wrong = `$${v}^{3}>\\sqrt{\\dfrac{1}{${v}}}$`;
  const ok1 = `$\\sqrt{${v}}>${v}^{3}$`;
  const ok2 = `$\\sqrt{\\dfrac{1}{${v}}}>${v}$`;
  const ok3 = `$\\sqrt{${v}}<\\dfrac{1}{${v}}$`;
  const ok4 = `$${v}<\\dfrac{1}{${v}}$`;
  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);
  const stem = `$0<${v}<1$일 때, 다음 중 그 값의 대소 관계가 옳지 않은 것을 고르시오.`;
  const solution = `$0<${v}<1$이면 $${v}^{3}<1<\\sqrt{\\dfrac{1}{${v}}}$이므로 ${answer}은 옳지 않다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3h_u1_1_3_015":function() {
  const _l_res = (function() {
  const p = pick([5, 6, 7]);
  const q = pick([10, 11, 13]);
  // A = sqrt(p)+sqrt(q), B = sqrt(q)+3, C = 3+sqrt(p) => C < A < B
  const corr = `$C<A<B$`;
  const ds = [`$A<B<C$`, `$A<C<B$`, `$B<A<C$`, `$C<B<A$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `세 수 $A=\\sqrt{${p}}+\\sqrt{${q}}$, $B=\\sqrt{${q}}+3$, $C=3+\\sqrt{${p}}$의 대소 관계를 바르게 나타낸 것을 고르시오.`;
  const solution = `$B-A=3-\\sqrt{${p}}>0$이므로 $A<B$이고,\n$A-C=\\sqrt{${q}}-3>0$이므로 $C<A$이다.\n따라서 $C<A<B$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3i_u1_1_2_004":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const b = pick([2, 3, 5, 6, 7, 10]);
  const areaIJKL = k * k * b;
  const areaABCD = areaIJKL * 4;
  const ans = k + b;
  const stem = `다음 그림에서 정사각형 $ABCD$의 넓이는 $${areaABCD}$이다. 사각형 $ABCD$의 각 변의 중점을 연결하여 사각형 $EFGH$를 만들고, 사각형 $EFGH$의 각 변의 중점을 연결하여 사각형 $IJKL$을 만들었다. 사각형 $IJKL$의 한 변의 길이가 $a\\sqrt{b}$일 때, $a+b$의 값을 구하시오. (단, $a$, $b$는 자연수이고 $b$는 가장 작은 자연수이다.)`;
  const solution = `중점을 연결한 정사각형의 넓이는 처음 정사각형의 넓이의 $\\dfrac{1}{2}$이므로 사각형 $IJKL$의 넓이는 $${areaABCD}\\times\\dfrac{1}{4}=${areaIJKL}$이다.\n한 변의 길이는 $\\sqrt{${areaIJKL}}=${k}\\sqrt{${b}}$이므로 $a=${k}$, $b=${b}$, $a+b=${ans}$이다.`;
  let body = `<polygon points='100,30 100,190 260,190 260,30' fill='none' stroke='#111' stroke-width='1.5'/>`;
  body += `<polygon points='100,110 180,190 260,110 180,30' fill='none' stroke='#111' stroke-width='1.5'/>`;
  body += `<polygon points='140,150 220,150 220,70 140,70' fill='none' stroke='#111' stroke-width='1.5'/>`;
  const pts = [[90,29,'A'],[90,201,'B'],[270,201,'C'],[270,29,'D'],[88,110,'E'],[180,206,'F'],[272,110,'G'],[180,18,'H'],[132,162,'I'],[228,162,'J'],[228,60,'K'],[132,60,'L']];
  for (const [x,y,t] of pts) body += PT.text(x, y, t, { fs: 13 });
  const figure = PT.svg(340, 220, body);
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3i_u1_1_2_006":function() {
  const _l_res = (function() {
  const a = randInt(6, 9);
  const corr = `$-\\sqrt{${a * a}}$`;
  const ds = [`$-\\sqrt{(-${a - 1})^{2}}$`, `$(-\\sqrt{7})^{2}$`, `$-\\sqrt{\\dfrac{1}{10}}$`, `$\\sqrt{11}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 수 중에서 가장 작은 수를 고르시오.`;
  const solution = `$-\\sqrt{${a * a}}=-${a}$이 나머지 수들보다 작으므로 가장 작은 수는 ${corr}이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3i_u1_1_2_008":function() {
  const _l_res = (function() {
  const d = pick([2, 3, 5]);
  const wrong = `$0.${d}>\\sqrt{0.${d}}$`;
  const ok1 = `$7>\\sqrt{48}$`;
  const ok2 = `$-\\sqrt{6}<-\\sqrt{2}$`;
  const ok3 = `$\\sqrt{\\dfrac{1}{3}}<\\dfrac{2}{3}$`;
  const ok4 = `$-\\sqrt{15}>-4$`;
  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);
  const stem = `다음 중에서 두 수의 대소 관계가 옳지 않은 것을 고르시오.`;
  const solution = `$0.${d}=\\sqrt{0.0${d * d}}<\\sqrt{0.${d}}$이므로 ${answer}이 옳지 않다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3i_u1_1_2_009":function() {
  const _l_res = (function() {
  const lo = randInt(2, 4);
  const hi = lo + randInt(3, 5);
  const coef = pick([2, 3]);
  const lo2 = lo * lo, hi2 = hi * hi;
  const m = Math.floor(lo2 / coef) + 1;
  const M = hi2 % coef === 0 ? (hi2 / coef) - 1 : Math.floor(hi2 / coef);
  const ans = M - m;
  const stem = `$${lo}<\\sqrt{${coef}a}<${hi}$를 만족하는 자연수 $a$의 값 중에서 가장 큰 수를 $M$, 가장 작은 수를 $m$이라고 할 때, $M-m$의 값을 구하시오.`;
  const solution = `각 변을 제곱하면 $${lo2}<${coef}a<${hi2}$이므로 $m=${m}$, $M=${M}$이다.\n따라서 $M-m=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3i_u1_1_2_020":function() {
  const _l_res = (function() {
  const a = randInt(4, 7);
  const p = a * a - 1;
  const q = pick([3, 5, 7]);
  const wrong = `$\\sqrt{${p}}-\\sqrt{${q}}>-\\sqrt{${q}}+${a}$`;
  const ok1 = `$\\sqrt{17}+1>5$`;
  const ok2 = `$\\sqrt{3}+1<3\\sqrt{3}-1$`;
  const ok3 = `$\\sqrt{6}+1<\\sqrt{6}+\\sqrt{2}$`;
  const ok4 = `$4+\\sqrt{3}<8-\\sqrt{3}$`;
  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);
  const stem = `다음 중에서 두 실수의 대소 관계가 옳지 않은 것을 고르시오.`;
  const solution = `양변에 $\\sqrt{${q}}$를 더하면 $\\sqrt{${p}}>${a}$가 되는데 $\\sqrt{${p}}<\\sqrt{${a * a}}=${a}$이므로 ${answer}이 옳지 않다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3j_u1_1_2_007":function() {
  const _l_res = (function() {
  const cfg = pick([
    { N: 540, x: 15 },
    { N: 240, x: 15 },
    { N: 420, x: 105 },
    { N: 360, x: 10 },
    { N: 280, x: 70 }
  ]);
  const stem = `$\\sqrt{\\dfrac{${cfg.N}}{x}}$이 자연수가 되도록 하는 가장 작은 자연수 $x$의 값을 구하시오.`;
  const solution = `$${cfg.N}$을 소인수분해하여 $\\dfrac{${cfg.N}}{x}$이 자연수의 제곱이 되도록 하는 가장 작은 자연수 $x$는 $${cfg.x}$이다.`;
  return { stem, choices: [], answer: String(cfg.x), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3j_u1_1_2_009":function() {
  const _l_res = (function() {
  const a = randInt(3, 5);
  const b = randInt(6, 8);
  const c = b + 1;
  // nums sorted: -(a+1), -a, sqrt(9)=3, a, b, c => 4th is a (or sqrt((a^2*4)/4))
  const n1 = -(a + 1);
  const n2 = -a;
  const n3 = 3;
  const n4 = a;
  // Wait: if a=3, n3=n4! So make n3 = 2 (sqrt(4)) and a >= 3!
  const ans = a;
  const stem = `다음 수를 작은 수부터 크기순으로 나열할 때 네 번째에 오는 수를 구하시오. $-${a}$, $\\sqrt{4}$, $\\sqrt{\\dfrac{${a * a * 4}}{4}}$, $-\\sqrt{${(a + 1) * (a + 1)}}$, $\\sqrt{${b * b}}$, $${c}$`;
  const solution = `작은 수부터 나열하면 $-\\sqrt{${(a + 1) * (a + 1)}}=-${a + 1}$, $-${a}$, $\\sqrt{4}=2$, $\\sqrt{\\dfrac{${a * a * 4}}{4}}=${a}$, $\\sqrt{${b * b}}=${b}$, $${c}$이므로 네 번째에 오는 수는 $${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3j_u1_1_2_020":function() {
  const _l_res = (function() {
  const a = randInt(3, 5);
  const ok = `$${a + 1}<\\sqrt{${a * a + 1}}+1$`;
  const w1 = `$5-\\sqrt{2}>4$`;
  const w2 = `$2<\\sqrt{5}-1$`;
  const w3 = `$\\sqrt{8}-2<\\sqrt{3}-2$`;
  const w4 = `$3\\sqrt{2}+\\sqrt{3}>2\\sqrt{5}+\\sqrt{3}$`;
  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);
  const stem = `두 실수의 대소 관계가 옳은 것을 고르시오.`;
  const solution = `$\\sqrt{${a * a + 1}}>${a}$이므로 양변에 $1$을 더하면 $\\sqrt{${a * a + 1}}+1>${a + 1}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_01_03_m3_f3j_u1_1_3_011":function() {
  const _l_res = (function() {
  const cfg = pick([
    { top: 5, a: 2, b: 30 },
    { top: 6, a: 12, b: 5 },
    { top: 7, a: 12, b: 35 }
  ]);
  const ans = cfg.a + cfg.b;
  const expr = Array.from({ length: cfg.top }, (_, i) => i + 1).join('\\times ');
  const stem = `$\\sqrt{${expr}}=a\\sqrt{b}$일 때, $a+b$의 값을 구하시오. (단, $a$, $b$는 자연수이고 $b$는 가장 작은 자연수이다.)`;
  const solution = `$\\sqrt{${expr}}=${cfg.a}\\sqrt{${cfg.b}}$이므로 $a=${cfg.a}$, $b=${cfg.b}$이다.\n따라서 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_91_01_03_m3_f3a_u1_1_2_004": 3, "f1_91_01_03_m3_f3a_u1_1_2_011": 3, "f1_91_01_03_m3_f3a_u1_1_3_004": 3, "f1_91_01_03_m3_f3b_u1_1_2_005": 3, "f1_91_01_03_m3_f3b_u1_1_2_007": 3, "f1_91_01_03_m3_f3b_u1_1_3_005": 4, "f1_91_01_03_m3_f3b_u1_1_3_018": 4, "f1_91_01_03_m3_f3c_u1_1_3_004": 3, "f1_91_01_03_m3_f3c_u1_1_3_005": 4, "f1_91_01_03_m3_f3d_u1_1_2_008": 4, "f1_91_01_03_m3_f3d_u1_1_3_006": 3, "f1_91_01_03_m3_f3e_u1_1_3_004": 4, "f1_91_01_03_m3_f3e_u1_1_3_006": 4, "f1_91_01_03_m3_f3e_u1_1_3_007": 3, "f1_91_01_03_m3_f3f_u1_1_2_006": 4, "f1_91_01_03_m3_f3f_u1_1_2_020": 4, "f1_91_01_03_m3_f3f_u1_1_3_008": 3, "f1_91_01_03_m3_f3g_u1_1_2_005": 3, "f1_91_01_03_m3_f3g_u1_1_2_006": 3, "f1_91_01_03_m3_f3g_u1_1_3_005": 3, "f1_91_01_03_m3_f3h_u1_1_2_006": 4, "f1_91_01_03_m3_f3h_u1_1_2_007": 3, "f1_91_01_03_m3_f3h_u1_1_2_008": 4, "f1_91_01_03_m3_f3h_u1_1_2_013": 4, "f1_91_01_03_m3_f3h_u1_1_2_014": 4, "f1_91_01_03_m3_f3h_u1_1_2_018": 4, "f1_91_01_03_m3_f3h_u1_1_3_005": 4, "f1_91_01_03_m3_f3h_u1_1_3_007": 3, "f1_91_01_03_m3_f3h_u1_1_3_008": 4, "f1_91_01_03_m3_f3h_u1_1_3_015": 4, "f1_91_01_03_m3_f3i_u1_1_2_004": 4, "f1_91_01_03_m3_f3i_u1_1_2_006": 2, "f1_91_01_03_m3_f3i_u1_1_2_008": 3, "f1_91_01_03_m3_f3i_u1_1_2_009": 4, "f1_91_01_03_m3_f3i_u1_1_2_020": 4, "f1_91_01_03_m3_f3j_u1_1_2_007": 3, "f1_91_01_03_m3_f3j_u1_1_2_009": 3, "f1_91_01_03_m3_f3j_u1_1_2_020": 4, "f1_91_01_03_m3_f3j_u1_1_3_011": 3};
const __F1_NAMES={"f1_91_01_03_m3_f3a_u1_1_2_004": "추가 변형 f1_91_01_03_m3_f3a_u1_1_2_004", "f1_91_01_03_m3_f3a_u1_1_2_011": "추가 변형 f1_91_01_03_m3_f3a_u1_1_2_011", "f1_91_01_03_m3_f3a_u1_1_3_004": "추가 변형 f1_91_01_03_m3_f3a_u1_1_3_004", "f1_91_01_03_m3_f3b_u1_1_2_005": "추가 변형 f1_91_01_03_m3_f3b_u1_1_2_005", "f1_91_01_03_m3_f3b_u1_1_2_007": "추가 변형 f1_91_01_03_m3_f3b_u1_1_2_007", "f1_91_01_03_m3_f3b_u1_1_3_005": "추가 변형 f1_91_01_03_m3_f3b_u1_1_3_005", "f1_91_01_03_m3_f3b_u1_1_3_018": "추가 변형 f1_91_01_03_m3_f3b_u1_1_3_018", "f1_91_01_03_m3_f3c_u1_1_3_004": "추가 변형 f1_91_01_03_m3_f3c_u1_1_3_004", "f1_91_01_03_m3_f3c_u1_1_3_005": "추가 변형 f1_91_01_03_m3_f3c_u1_1_3_005", "f1_91_01_03_m3_f3d_u1_1_2_008": "추가 변형 f1_91_01_03_m3_f3d_u1_1_2_008", "f1_91_01_03_m3_f3d_u1_1_3_006": "추가 변형 f1_91_01_03_m3_f3d_u1_1_3_006", "f1_91_01_03_m3_f3e_u1_1_3_004": "추가 변형 f1_91_01_03_m3_f3e_u1_1_3_004", "f1_91_01_03_m3_f3e_u1_1_3_006": "추가 변형 f1_91_01_03_m3_f3e_u1_1_3_006", "f1_91_01_03_m3_f3e_u1_1_3_007": "추가 변형 f1_91_01_03_m3_f3e_u1_1_3_007", "f1_91_01_03_m3_f3f_u1_1_2_006": "추가 변형 f1_91_01_03_m3_f3f_u1_1_2_006", "f1_91_01_03_m3_f3f_u1_1_2_020": "추가 변형 f1_91_01_03_m3_f3f_u1_1_2_020", "f1_91_01_03_m3_f3f_u1_1_3_008": "추가 변형 f1_91_01_03_m3_f3f_u1_1_3_008", "f1_91_01_03_m3_f3g_u1_1_2_005": "추가 변형 f1_91_01_03_m3_f3g_u1_1_2_005", "f1_91_01_03_m3_f3g_u1_1_2_006": "추가 변형 f1_91_01_03_m3_f3g_u1_1_2_006", "f1_91_01_03_m3_f3g_u1_1_3_005": "추가 변형 f1_91_01_03_m3_f3g_u1_1_3_005", "f1_91_01_03_m3_f3h_u1_1_2_006": "추가 변형 f1_91_01_03_m3_f3h_u1_1_2_006", "f1_91_01_03_m3_f3h_u1_1_2_007": "추가 변형 f1_91_01_03_m3_f3h_u1_1_2_007", "f1_91_01_03_m3_f3h_u1_1_2_008": "추가 변형 f1_91_01_03_m3_f3h_u1_1_2_008", "f1_91_01_03_m3_f3h_u1_1_2_013": "추가 변형 f1_91_01_03_m3_f3h_u1_1_2_013", "f1_91_01_03_m3_f3h_u1_1_2_014": "추가 변형 f1_91_01_03_m3_f3h_u1_1_2_014", "f1_91_01_03_m3_f3h_u1_1_2_018": "추가 변형 f1_91_01_03_m3_f3h_u1_1_2_018", "f1_91_01_03_m3_f3h_u1_1_3_005": "추가 변형 f1_91_01_03_m3_f3h_u1_1_3_005", "f1_91_01_03_m3_f3h_u1_1_3_007": "추가 변형 f1_91_01_03_m3_f3h_u1_1_3_007", "f1_91_01_03_m3_f3h_u1_1_3_008": "추가 변형 f1_91_01_03_m3_f3h_u1_1_3_008", "f1_91_01_03_m3_f3h_u1_1_3_015": "추가 변형 f1_91_01_03_m3_f3h_u1_1_3_015", "f1_91_01_03_m3_f3i_u1_1_2_004": "추가 변형 f1_91_01_03_m3_f3i_u1_1_2_004", "f1_91_01_03_m3_f3i_u1_1_2_006": "추가 변형 f1_91_01_03_m3_f3i_u1_1_2_006", "f1_91_01_03_m3_f3i_u1_1_2_008": "추가 변형 f1_91_01_03_m3_f3i_u1_1_2_008", "f1_91_01_03_m3_f3i_u1_1_2_009": "추가 변형 f1_91_01_03_m3_f3i_u1_1_2_009", "f1_91_01_03_m3_f3i_u1_1_2_020": "추가 변형 f1_91_01_03_m3_f3i_u1_1_2_020", "f1_91_01_03_m3_f3j_u1_1_2_007": "추가 변형 f1_91_01_03_m3_f3j_u1_1_2_007", "f1_91_01_03_m3_f3j_u1_1_2_009": "추가 변형 f1_91_01_03_m3_f3j_u1_1_2_009", "f1_91_01_03_m3_f3j_u1_1_2_020": "추가 변형 f1_91_01_03_m3_f3j_u1_1_2_020", "f1_91_01_03_m3_f3j_u1_1_3_011": "추가 변형 f1_91_01_03_m3_f3j_u1_1_3_011"};
const __F1_IDS=["f1_91_01_03_m3_f3a_u1_1_2_004", "f1_91_01_03_m3_f3a_u1_1_2_011", "f1_91_01_03_m3_f3a_u1_1_3_004", "f1_91_01_03_m3_f3b_u1_1_2_005", "f1_91_01_03_m3_f3b_u1_1_2_007", "f1_91_01_03_m3_f3b_u1_1_3_005", "f1_91_01_03_m3_f3b_u1_1_3_018", "f1_91_01_03_m3_f3c_u1_1_3_004", "f1_91_01_03_m3_f3c_u1_1_3_005", "f1_91_01_03_m3_f3d_u1_1_2_008", "f1_91_01_03_m3_f3d_u1_1_3_006", "f1_91_01_03_m3_f3e_u1_1_3_004", "f1_91_01_03_m3_f3e_u1_1_3_006", "f1_91_01_03_m3_f3e_u1_1_3_007", "f1_91_01_03_m3_f3f_u1_1_2_006", "f1_91_01_03_m3_f3f_u1_1_2_020", "f1_91_01_03_m3_f3f_u1_1_3_008", "f1_91_01_03_m3_f3g_u1_1_2_005", "f1_91_01_03_m3_f3g_u1_1_2_006", "f1_91_01_03_m3_f3g_u1_1_3_005", "f1_91_01_03_m3_f3h_u1_1_2_006", "f1_91_01_03_m3_f3h_u1_1_2_007", "f1_91_01_03_m3_f3h_u1_1_2_008", "f1_91_01_03_m3_f3h_u1_1_2_013", "f1_91_01_03_m3_f3h_u1_1_2_014", "f1_91_01_03_m3_f3h_u1_1_2_018", "f1_91_01_03_m3_f3h_u1_1_3_005", "f1_91_01_03_m3_f3h_u1_1_3_007", "f1_91_01_03_m3_f3h_u1_1_3_008", "f1_91_01_03_m3_f3h_u1_1_3_015", "f1_91_01_03_m3_f3i_u1_1_2_004", "f1_91_01_03_m3_f3i_u1_1_2_006", "f1_91_01_03_m3_f3i_u1_1_2_008", "f1_91_01_03_m3_f3i_u1_1_2_009", "f1_91_01_03_m3_f3i_u1_1_2_020", "f1_91_01_03_m3_f3j_u1_1_2_007", "f1_91_01_03_m3_f3j_u1_1_2_009", "f1_91_01_03_m3_f3j_u1_1_2_020", "f1_91_01_03_m3_f3j_u1_1_3_011"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m3_root",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);const r=type.gen(H.rng(seed>>>0));if(r){const fix=(s)=>typeof s!=="string"?s:s.replace(/(?<![0-9])1([a-z])(?=[^a-zA-Z0-9]|$)/g,"$1");for(const k of ["stem","question","solution","explanation"])if(typeof r[k]==="string")r[k]=fix(r[k]);if(Array.isArray(r.choices))r.choices=r.choices.map(fix);}return r;}});
})();

})(R,H);
})(REGISTER,H);

/* TASK_F9_ATTACH_BEGIN */
(()=>{const P="middle_code_501a50058bcd3e5765b2",A=window.TASK_CODE_PARTS&&window.TASK_CODE_PARTS[P];if(!A)throw Error('middle shared code not loaded: '+P);try{new Function('REGISTER',A.join(''))(REGISTER);}finally{delete window.TASK_CODE_PARTS[P];}})();
/* TASK_F9_ATTACH_END */
// ==BLOCK C2-start==
// dynamic class adapter
(function(REGISTER){
  const __source=(window.__FC2_HELPERS||Object.create(null))["e80de24801c756ff647018241c37e3cbc7e1732566a1f0cb53442ae5568430f6"];if(typeof __source!=="string")throw Error("shared helper missing");
  const __entries = {"fc2_1":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(3, 7);\n  const a = k * k;\n  const b = -k;\n  const ans = a + b;\n  const ds = [ans - 4, ans - 2, ans + 2, ans + 4].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `다음 조건을 모두 만족하는 두 수 $a$, $b$에 대하여 $a>0$, $b<0$일 때, $a+b$의 값을 고르시오. • $\\\\sqrt{a^{2}}=${a}$ • $b$는 $a$의 제곱근이다.`;\n  const solution = `$a>0$이므로 $\\\\sqrt{a^{2}}=a=${a}$이고, $b<0$은 $${a}$의 음의 제곱근이므로 $b=-${k}$이다.\\n따라서 $a+b=${a}+(-${k})=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_2":"return (function() {\n  const _l_res = (function() {\n  const cnt = pick([2, 3, 4]);\n  const sqs = [`$4$`, `$25$`, `$\\\\dfrac{16}{81}$`, `$0.36$`];\n  const nonsqs = [`$12$`, `$0.9$`, `$18$`, `$0.4$`];\n  const chosen = shuffle(sqs).slice(0, cnt).concat(shuffle(nonsqs).slice(0, 5 - cnt));\n  const stem = `다음 수 중에서 그 수의 제곱근을 근호를 사용하지 않고 나타낼 수 있는 것의 개수를 구하시오. ${shuffle(chosen).join(', ')}`;\n  const solution = `제곱수인 수의 제곱근만 근호 없이 나타낼 수 있으므로 모두 $${cnt}$개이다.`;\n  return { stem, choices: [], answer: String(cnt), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_3":"return (function() {\n  const _l_res = (function() {\n  const lo = randInt(2, 4);\n  const hi = lo + randInt(2, 3);\n  const lo2 = lo * lo, hi2 = hi * hi;\n  const minX = Math.floor(lo2 / 2) + 1;\n  const maxX = hi2 % 2 === 0 ? (hi2 / 2) - 1 : Math.floor(hi2 / 2);\n  const ans = maxX - minX + 1;\n  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `자연수 $2x$의 양의 제곱근이 $${lo}$보다 크고 $${hi}$보다 작다고 할 때, $x$가 될 수 있는 자연수의 개수를 고르시오.`;\n  const solution = `$${lo}<\\\\sqrt{2x}<${hi}$에서 $${lo2}<2x<${hi2}$이므로 자연수 $x$는 $${minX}$부터 $${maxX}$까지 모두 $${ans}$개이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_4":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5);\n  const p = pick([2, 3, 5]);\n  const wrong = `$-\\\\dfrac{\\\\sqrt{${p}}}{${a}}=\\\\sqrt{-\\\\dfrac{${p}}{${a * a}}}$`;\n  const ok1 = `$3\\\\sqrt{2}=\\\\sqrt{18}$`;\n  const ok2 = `$-2\\\\sqrt{5}=-\\\\sqrt{20}$`;\n  const ok3 = `$\\\\dfrac{\\\\sqrt{5}}{4}=\\\\sqrt{\\\\dfrac{5}{16}}$`;\n  const ok4 = `$\\\\dfrac{3\\\\sqrt{3}}{2}=\\\\sqrt{\\\\dfrac{27}{4}}$`;\n  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);\n  const stem = `다음 중 옳지 않은 것을 고르시오.`;\n  const solution = `음의 부호는 근호 밖으로 나와야 하므로 $-\\\\dfrac{\\\\sqrt{${p}}}{${a}}=-\\\\sqrt{\\\\dfrac{${p}}{${a * a}}}$이다.\\n따라서 옳지 않은 것은 ${answer}이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_5":"return (function() {\n  const _l_res = (function() {\n  const r1 = pick([45, 46, 47]);\n  const c1 = pick([5, 6, 7]);\n  const r2 = pick([48, 49]);\n  const c2 = pick([6, 7, 8]);\n  const x1 = r1 + c1 / 10;\n  const x2 = r2 + c2 / 10;\n  const v1 = Number(Math.sqrt(x1).toFixed(3));\n  const v2 = Number(Math.sqrt(x2).toFixed(3));\n  const ans = (v1 + v2).toFixed(3);\n  const stem = `다음 제곱근표를 이용하여 구한 수의 값이 $\\\\sqrt{${x1.toFixed(1)}}=a$, $\\\\sqrt{${x2.toFixed(1)}}=b$일 때, $a+b$의 값을 구하시오.`;\n  const solution = `제곱근표에서 $a=${v1}$, $b=${v2}$이므로 $a+b=${ans}$이다.`;\n  let body = `<rect x=\"10\" y=\"10\" width=\"260\" height=\"105\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.line(10, 35, 270, 35, { sw: 1 });\n  body += PT.line(55, 10, 55, 115, { sw: 1 });\n  body += PT.text(32, 22, '수', { fs: 11 });\n  const cols = [c1, c2];\n  body += PT.text(110, 22, String(c1), { fs: 11 }) + PT.text(210, 22, String(c2), { fs: 11 });\n  body += PT.text(32, 55, String(r1), { fs: 11 }) + PT.text(110, 55, v1.toFixed(3), { fs: 11 }) + PT.text(210, 55, Math.sqrt(r1 + c2 / 10).toFixed(3), { fs: 11 });\n  body += PT.text(32, 90, String(r2), { fs: 11 }) + PT.text(110, 90, Math.sqrt(r2 + c1 / 10).toFixed(3), { fs: 11 }) + PT.text(210, 90, v2.toFixed(3), { fs: 11 });\n  const figure = PT.svg(280, 125, body);\n  return { stem, choices: [], answer: ans, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_6":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const ok = `$${k}\\\\sqrt{15}=${k}ab$`;\n  const w1 = `$\\\\sqrt{75}=15b$`;\n  const w2 = `$\\\\sqrt{135}=3\\\\sqrt{ab}$`;\n  const w3 = `$\\\\sqrt{\\\\dfrac{5}{3}}=\\\\dfrac{b}{a^{2}}$`;\n  const w4 = `$\\\\sqrt{300}=20a$`;\n  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);\n  const stem = `$a=\\\\sqrt{3}$, $b=\\\\sqrt{5}$라고 할 때, 다음 중 옳은 것을 고르시오.`;\n  const solution = `$ab=\\\\sqrt{15}$이므로 $${k}\\\\sqrt{15}=${k}ab$가 옳다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_7":"return (function() {\n  const _l_res = (function() {\n  const ans = 2;\n  const stem = `다음 중 옳은 것의 개수를 구하시오. ① $9$의 제곱근 $\\\\to \\\\pm 3$ ② $8$의 제곱근 $\\\\to \\\\pm 4$ ③ 제곱근 $25 \\\\to 5$ ④ $\\\\sqrt{81}$의 제곱근 $\\\\to \\\\pm 9$ ⑤ $\\\\sqrt{64}$의 제곱근 $\\\\to \\\\sqrt{8}$`;\n  const solution = `①과 ③만 옳고 나머지 ②($\\\\pm 2\\\\sqrt{2}$), ④($\\\\pm 3$), ⑤($\\\\pm 2\\\\sqrt{2}$)는 옳지 않으므로 $2$개이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_8":"return (function() {\n  const _l_res = (function() {\n  const p = pick([11, 13, 14, 15]);\n  const corr = `$\\\\sqrt{${p * p}}$`;\n  const ds = [`$0.16$`, `$(-5)^{2}$`, `$\\\\sqrt{16}$`, `$\\\\dfrac{49}{64}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 수의 제곱근 중 근호를 사용하지 않고 나타낼 수 없는 것을 고르시오.`;\n  const solution = `$\\\\sqrt{${p * p}}=${p}$이고 $${p}$의 제곱근은 $\\\\pm\\\\sqrt{${p}}$이므로 근호를 사용하지 않고 나타낼 수 없다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_9":"return (function() {\n  const _l_res = (function() {\n  const lo = randInt(3, 6);\n  const hi = lo + 1;\n  const ans = hi * hi - lo * lo - 1;\n  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `$${lo}<\\\\sqrt{x-1}<${hi}$를 만족하는 자연수 $x$의 개수를 고르시오.`;\n  const solution = `$${lo * lo}<x-1<${hi * hi}$이므로 $${lo * lo + 1}<x<${hi * hi + 1}$인 자연수 $x$는 $${ans}$개이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_10":"return (function() {\n  const _l_res = (function() {\n  const k = pick([2, 4, 6, 8]);\n                                                               \n  const half = k / 2;\n  const corr = half === 1 ? `$\\\\sqrt{2}x$` : `$${half}\\\\sqrt{2}x$`;\n  const ds = [`$${half}x$`, `$${k}x$`, `$${k}\\\\sqrt{2}x$`, `$${half + 1}x$`].filter(v => v !== corr).slice(0, 4);\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$A5$ 용지는 $A4$ 용지를 반으로 자른 것으로 $A4$ 용지와 $A5$ 용지는 서로 닮은 직사각형이다. 다음 그림과 같이 $A4$ 용지의 세로의 길이를 $${k}x$라고 할 때, $A4$ 용지의 가로의 길이를 고르시오.`;\n  const solution = `$A4$의 가로를 $a$라 하면 $${k}x : a = a : ${half}x$이므로 $a^{2}=${k * half}x^{2}$, $a=${corr.slice(1, -1)}$이다.`;\n  let body = `<rect x=\"20\" y=\"20\" width=\"90\" height=\"125\" fill=\"#f8fafc\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.line(20, 82, 110, 82, { sw: 1.2, dash: '4,3' });\n  body += PT.text(65, 50, 'A5', { fs: 13 }) + PT.text(65, 112, 'A5', { fs: 13 });\n  body += PT.text(128, 82, `${k}x`, { fs: 12, italic: true });\n  const figure = PT.svg(160, 160, body);\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_11":"return (function() {\n  const _l_res = (function() {\n  const ans = 2;\n  const stem = `다음 중 소수로 나타내었을 때, 순환소수가 아닌 무한소수인 것의 개수를 구하시오. ① $\\\\sqrt{0.3}$ ② $\\\\sqrt{121}$ ③ $2.\\\\dot{3}$ ④ $\\\\dfrac{\\\\sqrt{3}}{4}$ ⑤ $\\\\sqrt{\\\\dfrac{8}{18}}$`;\n  const solution = `순환소수가 아닌 무한소수는 무리수이므로 ① $\\\\sqrt{0.3}$과 ④ $\\\\dfrac{\\\\sqrt{3}}{4}$의 $2$개이다. (⑤는 $\\\\dfrac{2}{3}$)`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_12":"return (function() {\n  const _l_res = (function() {\n  const p0 = randInt(-5, -3);\n  const q0 = randInt(2, 4);\n  const corr = `$P: ${p0}+\\\\sqrt{10}$, $Q: ${q0}-\\\\sqrt{2}$`;\n  const ds = [\n    `$P: ${p0}+\\\\sqrt{10}$, $Q: ${q0}+\\\\sqrt{2}$`,\n    `$P: ${p0}-\\\\sqrt{10}$, $Q: ${q0}-\\\\sqrt{2}$`,\n    `$P: ${p0 + 2}+\\\\sqrt{10}$, $Q: ${q0}-\\\\sqrt{2}$`,\n    `$P: ${-p0}-\\\\sqrt{10}$, $Q: ${q0 - 1}-\\\\sqrt{2}$`\n  ];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 그림에서 모눈 한 칸은 한 변의 길이가 $1$인 정사각형이다. 두 점 $P(${p0}+\\\\sqrt{10})$, $Q(${q0}-\\\\sqrt{2})$에 대응하는 수를 바르게 짝 지은 것을 고르시오.`;\n  const solution = `$P$는 $${p0}$에서 오른쪽으로 $\\\\sqrt{10}$만큼, $Q$는 $${q0}$에서 왼쪽으로 $\\\\sqrt{2}$만큼 이동한 점이다.`;\n  const figure = PT.drawNumberLine({ min: p0 - 1, max: q0 + 1, points: [{ x: p0 + Math.sqrt(10), label: 'P' }, { x: q0 - Math.sqrt(2), label: 'Q' }] });\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_13":"return (function() {\n  const _l_res = (function() {\n  const a = pick([2, 3, 4]);\n  const b = pick([3, 4, 5]);\n                              \n  const val = 4 * a * b;\n  const corr = `$${fmtSqrtN(val)}$`;\n  const ds = [`$2\\\\sqrt{3}$`, `$4\\\\sqrt{6}$`, `$12\\\\sqrt{3}$`, `$6\\\\sqrt{2}$`, `$2\\\\sqrt{5}$`].filter(x => x !== corr).slice(0, 4);\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$\\\\sqrt{${3 * a * a}}=a\\\\sqrt{3}$, $\\\\sqrt{${2 * b * b}}=b\\\\sqrt{2}$일 때, $\\\\sqrt{4ab}$의 값을 고르시오.`;\n  const solution = `$a=${a}$, $b=${b}$이므로 $\\\\sqrt{4ab}=\\\\sqrt{${val}}=${fmtSqrtN(val)}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_14":"return (function() {\n  const _l_res = (function() {\n  const corr = `$\\\\sqrt{a^{2}+b^{2}}$`;\n  const ds = [`$ab$`, `$a+b$`, `$\\\\dfrac{b^{2}}{a}$`, `$a^{2}b$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$a=\\\\sqrt{2}$, $b=\\\\sqrt{6}$이라고 할 때, $2\\\\sqrt{2}$를 $a$와 $b$로 나타낸 것을 고르시오.`;\n  const solution = `$a^{2}+b^{2}=2+6=8$이므로 $\\\\sqrt{a^{2}+b^{2}}=\\\\sqrt{8}=2\\\\sqrt{2}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_15":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4);\n  const p = pick([2, 3, 5]);\n  const ab = k * k * p;\n                                                                        \n                                                  \n  const m = randInt(2, 5);\n  const abVal = 2 * m * m;\n  const ans = 6 * m;\n  const stem = `$a>0$, $b>0$이고 $ab=${abVal}$일 때, $a\\\\sqrt{\\\\dfrac{8b}{a}}+b\\\\sqrt{\\\\dfrac{2a}{b}}$의 값을 구하시오.`;\n  const solution = `$a\\\\sqrt{\\\\dfrac{8b}{a}}+b\\\\sqrt{\\\\dfrac{2a}{b}}=\\\\sqrt{8ab}+\\\\sqrt{2ab}=3\\\\sqrt{2ab}=3\\\\times ${2 * m}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_16":"return (function() {\n  const _l_res = (function() {\n  const corr = 'ㄱ, ㄴ';\n  const ds = ['ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄴ, ㄹ', 'ㄷ, ㄹ'];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$a<0$일 때, 다음 $<$보기$>$ 중 옳은 것만을 있는 대로 고르시오. $<$보기$>$ ㄱ. $\\\\sqrt{a^{2}}=-a$ ㄴ. $-\\\\sqrt{(4a)^{2}}=4a$ ㄷ. $-\\\\sqrt{(-3a)^{2}}=-3a$ ㄹ. $-\\\\sqrt{25a^{2}}=-5a$`;\n  const solution = `$a<0$이므로 ㄱ. $\\\\sqrt{a^{2}}=-a$ (참), ㄴ. $-\\\\sqrt{(4a)^{2}}=-(-4a)=4a$ (참).\\nㄷ은 $3a$, ㄹ은 $5a$이므로 옳은 것은 ㄱ, ㄴ이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_17":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(1, 4);\n  const b = randInt(3, 7);\n                                                                 \n  const d = a - b;\n  const corr = d === 0 ? `$2x$` : (d > 0 ? `$2x+${d}$` : `$2x${d}$`);\n  const ds = [`$${a - b}$`, `$2x+${a + b}$`, `$-2x+${b - a}$`, `$${a + b}$`].filter(v => v !== corr).slice(0, 4);\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$-${a}<x<${b}$일 때, $\\\\sqrt{(x+${a})^{2}}-\\\\sqrt{(x-${b})^{2}}$을 간단히 한 것을 고르시오.`;\n  const solution = `$x+${a}>0$, $x-${b}<0$이므로 $(x+${a})-(${b}-x)=${corr.slice(1, -1)}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_18":"return (function() {\n  const _l_res = (function() {\n  const lo = pick([12, 18, 24]);\n  const hi = randInt(7, 10);\n  const minN = Math.floor(lo / 3) + 1;\n  const maxN = Math.floor((hi * hi) / 3);\n  const ans = maxN - minN + 1;\n  const stem = `$\\\\sqrt{${lo}}<\\\\sqrt{3n}\\\\le ${hi}$를 만족하는 자연수 $n$의 개수를 구하시오.`;\n  const solution = `$${lo}<3n\\\\le ${hi * hi}$이므로 $${minN}\\\\le n\\\\le ${maxN}$인 자연수 $n$은 $${ans}$개이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_19":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4);\n                                                        \n  const b = randInt(1, 3);\n  const lo = Math.ceil(a - Math.sqrt(10));\n  const hi = Math.floor(b + Math.sqrt(6));\n  let sum = 0;\n  for (let x = lo; x <= hi; x++) sum += x;\n  const stem = `두 수 $${a}-\\\\sqrt{10}$과 $${b}+\\\\sqrt{6}$ 사이에 있는 모든 정수의 합을 구하시오.`;\n  const solution = `$3<\\\\sqrt{10}<4$, $2<\\\\sqrt{6}<3$이므로 $${a}-\\\\sqrt{10}$과 $${b}+\\\\sqrt{6}$ 사이의 정수는 $${lo}$부터 $${hi}$까지이고 합은 $${sum}$이다.`;\n  return { stem, choices: [], answer: String(sum), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_21":"return (function() {\n  const _l_res = (function() {\n  const p = pick([2, 3, 5]);\n  const k = randInt(2, 4);\n                                                                       \n  const n1 = 2 * p;\n  const n2 = 2 * p * k * k * 5;\n  const corr = `$\\\\dfrac{\\\\sqrt{5}}{5}$`;\n  const ds = [`$\\\\dfrac{\\\\sqrt{5}}{3}$`, `$\\\\dfrac{\\\\sqrt{3}}{5}$`, `$\\\\dfrac{2\\\\sqrt{5}}{5}$`, `$\\\\sqrt{5}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$${k}\\\\sqrt{${n1}}:\\\\sqrt{${n2}}=x:1$일 때, $x$의 값을 고르시오.`;\n  const solution = `$x=\\\\dfrac{${k}\\\\sqrt{${n1}}}{\\\\sqrt{${n2}}}=\\\\dfrac{1}{\\\\sqrt{5}}=\\\\dfrac{\\\\sqrt{5}}{5}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_22":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n                                                                                                               \n  const x = 10 * k;\n  const stem = `다음 그림의 삼각형과 직사각형의 넓이가 서로 같을 때, 삼각형의 높이 $x$의 값을 구하시오.`;\n  const solution = `$\\\\dfrac{1}{2}\\\\times\\\\sqrt{24}\\\\times x=${k}\\\\sqrt{30}\\\\times\\\\sqrt{20}$이므로 $\\\\sqrt{6}x=${10 * k}\\\\sqrt{6}$, 즉 $x=${x}$이다.`;\n  let body = `<polygon points=\"20,100 100,100 60,25\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.line(60, 25, 60, 100, { sw: 1, dash: '3,3' });\n  body += `<rect x=\"130\" y=\"45\" width=\"90\" height=\"55\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.text(60, 114, `√24 cm`, { fs: 11 }) + PT.text(75, 65, `x cm`, { fs: 11 });\n  body += PT.text(175, 114, `${k === 1 ? '' : k}√30 cm`, { fs: 11 }) + PT.text(242, 72, `√20 cm`, { fs: 11 });\n  const figure = PT.svg(275, 130, body);\n  return { stem, choices: [], answer: String(x), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_23":"return (function() {\n  const _l_res = (function() {\n  const xCents = pick([245, 382, 514, 673]);\n  const x = xCents / 100;\n  const v = Math.sqrt(x).toFixed(3);\n  const v10 = (Number(v) * 10).toFixed(2);\n  const ans = xCents;\n  const ds = [xCents / 10, xCents * 10, xCents * 100, xCents * 1000].map(u => `$${u}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `제곱근표에서 $\\\\sqrt{${x}}=${v}$일 때, $\\\\sqrt{a}=${v10}$을 만족시키는 $a$의 값을 고르시오.`;\n  const solution = `$${v10}=10\\\\times ${v}=\\\\sqrt{100\\\\times ${x}}=\\\\sqrt{${ans}}$이므로 $a=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_24":"return (function() {\n  const pick = (min, max) => min + Math.floor(Math.random() * (max - min + 1));\n  const a = pick(2, 10);\n  const m = pick(1, 5);\n  const n = pick(2, 6);\n  const k = pick(2, 10);\n  const t = pick(1, 9);\n  const z = pick(2, 9);\n  const x = ((z * z) / 100).toFixed(2);\n  const root = (z / 10).toFixed(1);\n  const fifthIsTrue = Math.random() < 0.5;\n\n  const statements = [\n    `① $(-${a})^2$의 양의 제곱근은 $${a}$이다.`,\n    `② $\\\\dfrac{${m * m}}{${n * n}}$의 음의 제곱근은 $-\\\\dfrac{${m}}{${n}}$이다.`,\n    `③ $\\\\sqrt{${k * k}}$의 제곱근은 $\\\\sqrt{${k}}$이다.`,\n    `④ 제곱하여 $0.${t}$가 되는 수는 없다.`,\n    `⑤ $${x}$의 ${fifthIsTrue ? \"양의 제곱근\" : \"제곱근\"}은 $${root}$이다.`\n  ];\n\n  const truth = [true, true, false, false, fifthIsTrue];\n  const answer = String(truth.filter(value => !value).length);\n  const stem = `다음 중 옳지 않은 것의 개수를 구하시오. ${statements.join(\" \")}`;\n  const solution = `①과 ②는 옳다. ③ $\\\\sqrt{${k * k}}=${k}$의 제곱근은 $\\\\pm\\\\sqrt{${k}}$이므로 옳지 않다. ④ 제곱하여 $0.${t}$가 되는 수는 $\\\\pm\\\\sqrt{0.${t}}$로 존재하므로 옳지 않다. ⑤ $${x}$의 제곱근은 $\\\\pm${root}$이므로 ${fifthIsTrue ? \"양의 제곱근을 말한 ⑤는 옳다\" : \"양수 하나만 말한 ⑤도 옳지 않다\"}. 따라서 옳지 않은 것은 $${answer}$개이다.`;\n\n  return { stem, choices: [], answer, solution };\n})();","fc2_25":"return (function() {\n  const _l_res = (function() {\n  const p = pick([3, 5, 7]);\n  const s0 = 64 * p;                                                                                                 \n  const corr = `$\\\\sqrt{${2 * p}}\\\\,\\\\mathrm{cm}$`;\n  const ds = [`$\\\\sqrt{${p}}\\\\,\\\\mathrm{cm}$`, `$2\\\\sqrt{${p}}\\\\,\\\\mathrm{cm}$`, `$2\\\\sqrt{${2 * p}}\\\\,\\\\mathrm{cm}$`, `$3\\\\sqrt{${p}}\\\\,\\\\mathrm{cm}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 그림과 같이 한 변의 길이가 $\\\\sqrt{${s0}}\\\\,\\\\mathrm{cm}$인 정사각형 모양의 종이를 각 변의 중점을 꼭짓점으로 하는 정사각형 모양으로 접어 나갈 때, $[5\\\\text{단계}]$에서 만들어지는 정사각형의 한 변의 길이를 고르시오.`;\n  const solution = `매 단계 넓이가 $\\\\dfrac{1}{2}$배가 되므로 $[5\\\\text{단계}]$ 정사각형의 넓이는 $\\\\dfrac{${s0}}{2^{5}}=${2 * p}$이고 한 변의 길이는 $\\\\sqrt{${2 * p}}\\\\,\\\\mathrm{cm}$이다.`;\n  let body = `<rect x=\"20\" y=\"20\" width=\"70\" height=\"70\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<rect x=\"115\" y=\"20\" width=\"70\" height=\"70\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += `<polygon points=\"150,20 185,55 150,90 115,55\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(55, 104, `√${s0} cm`, { fs: 11 }) + PT.text(150, 104, '[1단계]', { fs: 11 }) + PT.text(215, 55, '···', { fs: 14 });\n  const figure = PT.svg(240, 120, body);\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_26":"return (function() {\n  const _l_res = (function() {\n  const lo = randInt(2, 3);\n  const hi = lo + 2;\n                                                            \n  const minN = Math.ceil(lo * lo / 2) + 1;\n  const maxN = Math.floor(hi * hi / 2) + 1;\n  let sum = 0;\n  for (let n = minN; n <= maxN; n++) sum += n;\n  const ds = [sum - 6, sum - 3, sum + 3, sum + 6].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${sum}$`, ds);\n  const stem = `부등식 $${lo}\\\\le\\\\sqrt{2(n-1)}\\\\le ${hi}$를 만족시키는 자연수 $n$의 값의 합을 고르시오.`;\n  const solution = `$${lo * lo}\\\\le 2(n-1)\\\\le ${hi * hi}$에서 $${minN}\\\\le n\\\\le ${maxN}$이므로 합은 $${sum}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_27":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(2, 4);\n  const p = pick([2, 3, 5]);\n  const x2 = c * c * p;\n  const k = randInt(2, 4);\n  const ans = k * x2;\n  const stem = `$x=${c}\\\\sqrt{${p}}$일 때, $x$는 $\\\\dfrac{1}{${k}x}$의 몇 배인지 구하시오.`;\n  const solution = `$x\\\\div\\\\dfrac{1}{${k}x}=${k}x^{2}=${k}\\\\times ${x2}=${ans}$배이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_28":"return (function() {\n  const _l_res = (function() {\n  const p = pick([2, 3, 5]);\n  const corr = `$\\\\dfrac{a}{10}$`;\n  const ds = [`$\\\\dfrac{a}{2}$`, `$\\\\dfrac{a}{4}$`, `$\\\\dfrac{a}{5}$`, `$\\\\dfrac{a}{20}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$a=\\\\sqrt{${p}}$라고 할 때, $\\\\sqrt{0.0${p}}$를 $a$를 사용하여 나타낸 것을 고르시오.`;\n  const solution = `$\\\\sqrt{0.0${p}}=\\\\dfrac{\\\\sqrt{${p}}}{10}=\\\\dfrac{a}{10}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_29":"return (function() {\n  const _l_res = (function() {\n  const p = pick([2, 3, 5]);\n  const areaA = 8 * p;\n  const areaD = p;\n  const corr = `$\\\\sqrt{${p}}\\\\,\\\\mathrm{cm}$`;\n  const ds = [`$\\\\dfrac{\\\\sqrt{${p}}}{3}\\\\,\\\\mathrm{cm}$`, `$\\\\dfrac{\\\\sqrt{${2 * p}}}{3}\\\\,\\\\mathrm{cm}$`, `$\\\\sqrt{${2 * p}}\\\\,\\\\mathrm{cm}$`, `$2\\\\sqrt{${p}}\\\\,\\\\mathrm{cm}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 그림에서 사각형 $A$, $B$, $C$, $D$는 모두 정사각형이고, $A$의 넓이는 $B$의 넓이의 $2$배, $B$의 넓이는 $C$의 넓이의 $2$배, $C$의 넓이는 $D$의 넓이의 $2$배라 한다. $A$의 넓이가 $${areaA}\\\\,\\\\mathrm{cm}^{2}$일 때, $D$의 한 변의 길이를 고르시오.`;\n  const solution = `$D$의 넓이는 $${areaA}\\\\div 8=${areaD}\\\\,\\\\mathrm{cm}^{2}$이므로 한 변의 길이는 $\\\\sqrt{${areaD}}\\\\,\\\\mathrm{cm}$이다.`;\n  let body = `<rect x=\"15\" y=\"15\" width=\"75\" height=\"75\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"90\" y=\"37\" width=\"53\" height=\"53\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"143\" y=\"53\" width=\"37\" height=\"37\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"180\" y=\"64\" width=\"26\" height=\"26\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += PT.text(52, 52, 'A', { fs: 13 }) + PT.text(116, 64, 'B', { fs: 12 }) + PT.text(161, 72, 'C', { fs: 11 }) + PT.text(193, 77, 'D', { fs: 10 });\n  const figure = PT.svg(225, 105, body);\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_30":"return (function() {\n  const _l_res = (function() {\n  const d = pick([2, 3, 4, 5]);\n  const corr = `$\\\\sqrt{0.${d}}$`;\n  const ds = [`$\\\\sqrt{0.25}$`, `$\\\\sqrt{64}$`, `$\\\\sqrt{4}$`, `$\\\\sqrt{\\\\dfrac{16}{49}}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 중 근호를 사용하지 않고 나타낼 수 없는 것을 고르시오.`;\n  const solution = `$0.${d}=\\\\dfrac{${d}}{10}$은 유리수의 제곱이 아니므로 $\\\\sqrt{0.${d}}$은 근호를 사용하지 않고 나타낼 수 없다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_31":"return (function() {\n  const _l_res = (function() {\n  const b = pick([10, 12, 14, 16]);\n  const h = pick([7, 9, 11]);\n  const area = (b * h) / 2;\n  const corr = `$\\\\sqrt{${area}}\\\\,\\\\mathrm{m}$`;\n  const ds = [`$\\\\sqrt{${area + 10}}\\\\,\\\\mathrm{m}$`, `$\\\\sqrt{${area + 5}}\\\\,\\\\mathrm{m}$`, `$\\\\sqrt{${area - 5}}\\\\,\\\\mathrm{m}$`, `$\\\\sqrt{${area - 10}}\\\\,\\\\mathrm{m}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 그림과 같이 밑변의 길이가 $${b}\\\\,\\\\mathrm{m}$, 높이가 $${h}\\\\,\\\\mathrm{m}$인 삼각형 모양의 꽃밭이 있다. 이 꽃밭과 넓이가 같은 정사각형 모양의 꽃밭을 만들려고 할 때, 정사각형 모양의 꽃밭의 한 변의 길이를 고르시오.`;\n  const solution = `삼각형의 넓이는 $\\\\dfrac{1}{2}\\\\times ${b}\\\\times ${h}=${area}\\\\,\\\\mathrm{m}^{2}$이므로 정사각형의 한 변의 길이는 $\\\\sqrt{${area}}\\\\,\\\\mathrm{m}$이다.`;\n  let body = `<polygon points=\"30,105 150,105 90,25\" fill=\"#dcfce7\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.line(90, 25, 90, 105, { sw: 1, dash: '3,3' });\n  body += PT.text(90, 120, `${b} m`, { fs: 12 }) + PT.text(112, 65, `${h} m`, { fs: 12 });\n  const figure = PT.svg(180, 135, body);\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_32":"return (function() {\n  const _l_res = (function() {\n  const a0 = randInt(2, 4);\n  const b = randInt(5, 9);\n  const a = -a0;\n  const ans = a + b;\n  const stem = `$\\\\sqrt{${a0 * a0 * a0 * a0}}$의 음의 제곱근을 $a$, $(-${b})^{2}$의 양의 제곱근을 $b$라고 할 때, $a+b$의 값을 구하시오.`;\n  const solution = `$\\\\sqrt{${a0 * a0 * a0 * a0}}=${a0 * a0}$의 음의 제곱근은 $a=-${a0}$, $(-${b})^{2}=${b * b}$의 양의 제곱근은 $b=${b}$이므로 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_33":"return (function() {\n  const _l_res = (function() {\n  const lo = randInt(2, 4);\n  const hi = lo + 2;\n  const minX = Math.floor((lo * lo - 1) / 2) + 1;\n  const maxX = Math.floor((hi * hi - 2) / 2);\n  const ans = maxX - minX + 1;\n  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `$${lo}<\\\\sqrt{2x+1}<${hi}$를 만족시키는 자연수 $x$의 개수를 고르시오.`;\n  const solution = `$${lo * lo}<2x+1<${hi * hi}$에서 $${minX}\\\\le x\\\\le ${maxX}$이므로 자연수 $x$는 $${ans}$개이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_34":"return (function() {\n  const _l_res = (function() {\n  const c1 = randInt(2, 4);\n  const c2 = randInt(1, 3);\n  const c3 = randInt(2, 4);\n                                                        \n  const sa = c1 + c2;\n  const corr = `$${sa}a+${c3}b$`;\n  const ds = [`$${c1 - c2}a+${c3}b$`, `$${sa}a-${c3}b$`, `$${c1 - c2}a-${c3}b$`, `$-${sa}a+${c3}b$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$a>0$, $b<0$일 때, 제곱근의 성질을 이용하여 $\\\\sqrt{(${c1}a)^{2}}+\\\\sqrt{(-${c2 === 1 ? '' : c2}a)^{2}}-\\\\sqrt{(${c3}b)^{2}}$을 간단히 한 것을 고르시오.`;\n  const solution = `$${c1}a+${c2}a-(-${c3}b)=${sa}a+${c3}b$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_35":"return (function() {\n  const _l_res = (function() {\n  const cfg = pick([\n    { n: 3, v1: '1.732', v2: '5.477', q: '0.03', ans: '0.1732' },\n    { n: 2, v1: '1.414', v2: '4.472', q: '0.02', ans: '0.1414' },\n    { n: 5, v1: '2.236', v2: '7.071', q: '0.05', ans: '0.2236' }\n  ]);\n  const stem = `제곱근표에서 $\\\\sqrt{${cfg.n}}$의 값이 $${cfg.v1}$, $\\\\sqrt{${cfg.n * 10}}$의 값이 $${cfg.v2}$일 때, $\\\\sqrt{${cfg.q}}$의 값을 구하시오.`;\n  const solution = `$\\\\sqrt{${cfg.q}}=\\\\dfrac{\\\\sqrt{${cfg.n}}}{10}=${cfg.ans}$이다.`;\n  return { stem, choices: [], answer: cfg.ans, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_36":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4);\n                                                                                       \n  const num = 2 * k * k + 1;\n  const den = 2 * k;\n  const corr = `$\\\\dfrac{${num}\\\\sqrt{2}}{${den}}$`;\n  const ds = [\n    `$\\\\dfrac{${num - 2}\\\\sqrt{2}}{${den}}$`,\n    `$\\\\dfrac{${num + 2}\\\\sqrt{2}}{${den}}$`,\n    `$\\\\dfrac{${num}\\\\sqrt{2}}{${k}}$`,\n    `$\\\\dfrac{${num + 1}\\\\sqrt{2}}{${den * 2}}$`\n  ];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$x=${k}\\\\sqrt{2}$이고 $x$의 역수를 $y$라고 할 때, $x+y$의 값을 고르시오.`;\n  const solution = `$y=\\\\dfrac{1}{${k}\\\\sqrt{2}}=\\\\dfrac{\\\\sqrt{2}}{${den}}$이므로 $x+y=\\\\dfrac{${num}\\\\sqrt{2}}{${den}}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_37":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(4, 9);\n  const corr = 'ㄱ';\n  const ds = ['ㄴ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄷ, ㄹ'];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 $<$보기$>$ 중 옳은 것을 모두 고르시오. $<$보기$>$ ㄱ. 제곱근 $${k * k}$는 $${k}$이다. ㄴ. $-36$의 음의 제곱근은 $-6$이다. ㄷ. $0$의 제곱근은 없다. ㄹ. $0$을 제외한 모든 수의 제곱근은 항상 $2$개이다.`;\n  const solution = `ㄴ, ㄷ, ㄹ은 모두 음수의 제곱근이나 $0$의 제곱근에 대한 설명이 틀렸으므로 옳은 것은 ㄱ뿐이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_38":"return (function() {\n  const _l_res = (function() {\n  const s = pick([4, 6, 8]);\n  const h = pick([4, 6]);\n                                    \n  const area = s * s + (s * h) / 2;\n  const corr = `$\\\\sqrt{${area}}\\\\,\\\\mathrm{m}$`;\n  const ds = [`$\\\\sqrt{${area - 6}}\\\\,\\\\mathrm{m}$`, `$\\\\sqrt{${area - 3}}\\\\,\\\\mathrm{m}$`, `$\\\\sqrt{${area + 1}}\\\\,\\\\mathrm{m}$`, `$\\\\sqrt{${area + 4}}\\\\,\\\\mathrm{m}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 그림과 같이 삼각형과 정사각형을 붙여 놓은 모양의 우리가 있다. 이 우리와 넓이가 같은 정사각형 모양의 우리를 만들 때, 새로 만들어지는 우리의 한 변의 길이를 고르시오.`;\n  const solution = `전체의 넓이는 $${s}^{2}+\\\\dfrac{1}{2}\\\\times ${s}\\\\times ${h}=${area}\\\\,\\\\mathrm{m}^{2}$이므로 한 변의 길이는 $\\\\sqrt{${area}}\\\\,\\\\mathrm{m}$이다.`;\n  let body = `<rect x=\"40\" y=\"60\" width=\"70\" height=\"70\" fill=\"#fef9c3\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<polygon points=\"40,60 110,60 75,20\" fill=\"#fef9c3\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.line(75, 20, 75, 60, { sw: 1, dash: '3,3' });\n  body += PT.text(75, 144, `${s} m`, { fs: 11 }) + PT.text(124, 95, `${s} m`, { fs: 11 }) + PT.text(92, 42, `${h} m`, { fs: 11 });\n  const figure = PT.svg(160, 155, body);\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_39":"return (function() {\n  const _l_res = (function() {\n  const a0 = randInt(3, 5);\n  const b0 = randInt(2, 4);\n  const a = -a0;\n  const b = b0;\n  const ans = a - b;\n  const ds = [ans + 2, ans + 4, -ans, a0 + b0 - 2].filter(v => v !== ans).slice(0, 4).map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `$\\\\sqrt{${a0 * a0 * a0 * a0}}$의 음의 제곱근을 $a$, $\\\\sqrt{(-${b0 * b0})^{2}}$의 양의 제곱근을 $b$라 할 때, $a-b$의 값을 고르시오.`;\n  const solution = `$a=-${a0}$, $b=${b0}$이므로 $a-b=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_40":"return (function() {\n  const _l_res = (function() {\n  const lo = randInt(4, 6);\n  const hi = lo + 1;\n  const minX = Math.floor((lo * lo) / 2) + 1;\n  const maxX = (hi * hi) % 2 === 0 ? (hi * hi) / 2 - 1 : Math.floor((hi * hi) / 2);\n  let sum = 0;\n  for (let x = minX; x <= maxX; x++) sum += x;\n  const ds = [sum - 10, sum - 5, sum + 5, sum + 10].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${sum}$`, ds);\n  const stem = `$${lo}<\\\\sqrt{2x}<${hi}$을 만족시키는 자연수 $x$의 값의 합을 고르시오.`;\n  const solution = `$${lo * lo}<2x<${hi * hi}$이므로 자연수 $x$는 $${minX}$부터 $${maxX}$까지이고 합은 $${sum}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_41":"return (function() {\n  const _l_res = (function() {\n  const cfg = pick([\n    { x: 5.37, v1: '2.317', v2: '7.328', q: 53700, ans: '231.7' },\n    { x: 2.35, v1: '1.533', v2: '4.848', q: 23500, ans: '153.3' },\n    { x: 6.42, v1: '2.534', v2: '8.012', q: 64200, ans: '253.4' }\n  ]);\n  const stem = `제곱근표에서 $\\\\sqrt{${cfg.x}}$의 값이 $${cfg.v1}$, $\\\\sqrt{${cfg.x * 10}}$의 값이 $${cfg.v2}$일 때, $\\\\sqrt{${cfg.q}}$의 값을 구하시오.`;\n  const solution = `$\\\\sqrt{${cfg.q}}=100\\\\sqrt{${cfg.x}}=${cfg.ans}$이다.`;\n  return { stem, choices: [], answer: cfg.ans, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_42":"return (function() {\n  const _l_res = (function() {\n  const wrong = `모든 수의 제곱근은 항상 $2$개가 있다.`;\n  const ok1 = `$\\\\sqrt{(-3)^{2}}=3$이다.`;\n  const ok2 = `$25$의 제곱근은 $\\\\pm 5$이다.`;\n  const ok3 = `제곱근 $7$은 $\\\\sqrt{7}$이다.`;\n  const ok4 = `$-6$은 $36$의 음의 제곱근이다.`;\n  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);\n  const stem = `다음 중 옳지 않은 것을 고르시오.`;\n  const solution = `$0$의 제곱근은 $1$개이고 음수의 제곱근은 실수 범위에서 없으므로 ${answer}이 옳지 않다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_43":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(3, 8);\n  const ok = `$\\\\sqrt{(-${k})^{2}}=${k}$`;\n  const w1 = `$-\\\\sqrt{\\\\left(\\\\dfrac{1}{3}\\\\right)^{2}}=\\\\dfrac{1}{3}$`;\n  const w2 = `$\\\\left(-\\\\sqrt{\\\\dfrac{1}{2}}\\\\right)^{2}=-\\\\dfrac{1}{2}$`;\n  const w3 = `$\\\\sqrt{3^{2}}=9$`;\n  const w4 = `$-\\\\sqrt{(-6)^{2}}=6$`;\n  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);\n  const stem = `다음 중 옳은 것을 고르시오.`;\n  const solution = `$-${k}<0$이므로 $\\\\sqrt{(-${k})^{2}}=${k}$가 옳다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_44":"return (function() {\n  const _l_res = (function() {\n  const c1 = randInt(2, 4);\n  const c2 = randInt(3, 6);\n  const sum = 1 + c1 + c2;\n  const corr = `$-${sum}a$`;\n  const ds = [`$-${sum - 2}a$`, `$-${c2 - c1}a$`, `$${sum - 2}a$`, `$${sum}a$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$a<0$일 때, $\\\\sqrt{a^{2}}+\\\\sqrt{(-${c1}a)^{2}}+\\\\sqrt{(${c2}a)^{2}}$을 간단히 한 것을 고르시오.`;\n  const solution = `$a<0$이므로 $-a-${c1}a-${c2}a=-${sum}a$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_45":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(3, 6);\n  const y0 = pick([2, 4, 6, 8]);\n  const ans = (x + y0 / 10).toFixed(1);\n  const stem = `$(-${x})^{2}$의 양의 제곱근을 $x$, $0.${y0 * y0 < 10 ? '0' + y0 * y0 : y0 * y0}$의 음의 제곱근을 $y$라고 할 때, $x-y$의 값을 구하시오.`;\n  const solution = `$x=${x}$, $y=-0.${y0}$이므로 $x-y=${x}-(-0.${y0})=${ans}$이다.`;\n  return { stem, choices: [], answer: ans, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_46":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(3, 6);\n  const corr = `$${a} \\\\square \\\\sqrt{${a * a + 1}}$`;\n  const ds = [\n    `$-5 \\\\square -\\\\sqrt{26}$`,\n    `$-\\\\dfrac{1}{5} \\\\square -\\\\sqrt{\\\\dfrac{1}{5}}$`,\n    `$\\\\sqrt{17} \\\\square \\\\sqrt{15}$`,\n    `$-\\\\sqrt{2.5} \\\\square -\\\\sqrt{2.8}$`\n  ];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 중 $\\\\square$ 안에 들어갈 부등호의 방향이 나머지 넷과 다른 하나를 고르시오.`;\n  const solution = `$${a}<\\\\sqrt{${a * a + 1}}$이고 나머지 넷은 모두 $>$가 들어간다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_47":"return (function() {\n  const _l_res = (function() {\n  const cfg = pick([\n    { n: 3, v1: '1.732', v2: '5.477', q: '0.3', ans: '0.5477' },\n    { n: 2, v1: '1.414', v2: '4.472', q: '0.2', ans: '0.4472' },\n    { n: 5, v1: '2.236', v2: '7.071', q: '0.5', ans: '0.7071' }\n  ]);\n  const ds = ['0.00' + cfg.v2.replace('.', ''), '0.0' + cfg.v2.replace('.', ''), '0.0' + cfg.v1.replace('.', ''), '0.' + cfg.v1.replace('.', '')];\n  const { choices, answer } = makeChoices(`$${cfg.ans}$`, ds.map(v => `$${v}$`));\n  const stem = `$\\\\sqrt{${cfg.n}}=${cfg.v1}$, $\\\\sqrt{${cfg.n * 10}}=${cfg.v2}$이라 할 때, $\\\\sqrt{${cfg.q}}$의 값을 고르시오.`;\n  const solution = `$\\\\sqrt{${cfg.q}}=\\\\dfrac{\\\\sqrt{${cfg.n * 10}}}{10}=${cfg.ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_48":"return (function() {\n  const _l_res = (function() {\n  const ans = 2;\n  const stem = `다음 보기 중 옳은 것의 개수를 구하시오. ㄱ. $-7$의 제곱근과 $7$의 제곱근은 같다. ㄴ. $(-3)^{2}$의 제곱근은 없다. ㄷ. $169$의 제곱근인 두 수의 합은 $0$이다. ㄹ. 양수의 제곱근은 절댓값이 같은 양수와 음수의 $2$개이다.`;\n  const solution = `ㄷ과 ㄹ만 옳으므로 $2$개이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_49":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(3, 6);\n  const wrong = `$-\\\\sqrt{${k * k}a^{2}}=${k}a$`;\n  const ok1 = `$\\\\sqrt{4a^{2}}=2a$`;\n  const ok2 = `$\\\\sqrt{(-5a)^{2}}=5a$`;\n  const ok3 = `$(-\\\\sqrt{2a})^{2}=2a$`;\n  const ok4 = `$(\\\\sqrt{3a})^{2}=3a$`;\n  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);\n  const stem = `$a>0$일 때, 다음 중 옳지 않은 것을 고르시오.`;\n  const solution = `$a>0$이므로 $-\\\\sqrt{${k * k}a^{2}}=-${k}a$이다. 따라서 ${answer}이 옳지 않다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_50":"return (function() {\n  const _l_res = (function() {\n  const c1 = randInt(3, 6);\n  const c2 = randInt(4, 8);\n  const c3 = randInt(2, 5);\n                                                                          \n  const ans = c1 + c2 + c3;\n  const stem = `$a>0$, $b<0$일 때, $\\\\sqrt{(-${c1}a)^{2}}+\\\\sqrt{(${c2}a)^{2}}-\\\\sqrt{(${c3}b)^{2}}$을 계산한 결과가 $pa+qb$이다. 이때 상수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`;\n  const solution = `$${c1}a+${c2}a+${c3}b=${c1 + c2}a+${c3}b$이므로 $p+q=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_51":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(3, 6);\n  const b = randInt(2, 5);\n  const ans = a + b;\n  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `$\\\\sqrt{${a * a * a * a}}$의 양의 제곱근이 $a$, $3b$의 음의 제곱근이 $-${b}$일 때, $a+b$의 값을 고르시오.`;\n  const solution = `$a=${a}$이고 $3b=${b * b}$? 잠깐: $3b$가 정수가 되도록 설정한다.`;\n                                                    \n  const aVal = randInt(3, 6);\n  const k = randInt(2, 4);\n  const bVal = 3 * k * k / 3;                                                \n  const bAns = 3 * k * k;\n  const tot = aVal + bAns;\n  const ds2 = [tot - 2, tot - 1, tot + 1, tot + 2].map(v => `$${v}$`);\n  const res2 = makeChoices(`$${tot}$`, ds2);\n  const stem2 = `$\\\\sqrt{${aVal * aVal * aVal * aVal}}$의 양의 제곱근이 $a$, $3b$의 음의 제곱근이 $-${3 * k}$일 때, $a+b$의 값을 고르시오.`;\n  const sol2 = `$a=${aVal}$, $3b=${9 * k * k}$에서 $b=${bAns}$이므로 $a+b=${tot}$이다.`;\n  return { stem: stem2, choices: res2.choices, answer: res2.answer, solution: sol2, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_52":"return (function() {\n  const _l_res = (function() {\n  const p = pick([2, 3, 5]);\n  const wrong = `$${p * 10}$`;\n  const ds = [1, 4, 9, 16].map(k => `$${p * k}$`);\n  const { choices, answer } = makeChoices(wrong, ds);\n  const stem = `다음 중 $\\\\sqrt{${4 * p}n}$이 자연수가 되도록 하는 자연수 $n$의 값으로 옳지 않은 것을 고르시오.`;\n  const solution = `$n=${p}k^{2}$ 꼴이어야 하므로 $${p * 10}$은 조건을 만족하지 않는다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_53":"return (function() {\n  const _l_res = (function() {\n  const wrong = `$\\\\sqrt{0.2}=0.04472$`;\n  const ok1 = `$\\\\sqrt{0.02}=0.1414$`;\n  const ok2 = `$\\\\sqrt{200}=14.14$`;\n  const ok3 = `$\\\\sqrt{2000}=44.72$`;\n  const ok4 = `$\\\\sqrt{20000}=141.4$`;\n  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);\n  const stem = `$\\\\sqrt{2}=1.414$, $\\\\sqrt{20}=4.472$일 때, 다음 중 옳지 않은 것을 고르시오.`;\n  const solution = `$\\\\sqrt{0.2}=\\\\dfrac{\\\\sqrt{20}}{10}=0.4472$이므로 ${answer}이 옳지 않다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_54":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(11, 15);\n  const ok = `$${k}$은 $${k * k}$의 양의 제곱근이다.`;\n  const w1 = `$-4$는 $-16$의 음의 제곱근이다.`;\n  const w2 = `$\\\\sqrt{36}=\\\\pm 6$이다.`;\n  const w3 = `양수 $a$의 제곱근은 $\\\\sqrt{a}$이다.`;\n  const w4 = `$\\\\sqrt{(-16)^{2}}$의 양의 제곱근은 $16$이다.`;\n  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);\n  const stem = `다음 중에서 옳은 것을 고르시오.`;\n  const solution = `$${k}^{2}=${k * k}$이므로 $${k}$은 $${k * k}$의 양의 제곱근이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_55":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5);\n  const b = randInt(3, 6);\n                                                                                  \n  const d = a - b;\n  const corr = d === 0 ? `$2x$` : (d > 0 ? `$2x+${d}$` : `$2x${d}$`);\n  const ds = [`$-${a + b}$`, `$${a + b}$`, `$-2x${d >= 0 ? '+' + d : d}$`, `$2x+${a + b}$`].filter(v => v !== corr).slice(0, 4);\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$-${a}<x<${b}$일 때, $\\\\sqrt{(-${a}-x)^{2}}-\\\\sqrt{(${b}-x)^{2}}$을 간단히 한 것을 고르시오.`;\n  const solution = `$-${a}-x<0$, $${b}-x>0$이므로 $(x+${a})-(${b}-x)=${corr.slice(1, -1)}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_56":"return (function() {\n  const _l_res = (function() {\n  const d = pick([2, 3, 5, 7]);\n  const ok = `$0.${d}<\\\\sqrt{0.${d}}$`;\n  const w1 = `$\\\\sqrt{50}>8$`;\n  const w2 = `$\\\\sqrt{7}<2$`;\n  const w3 = `$-\\\\sqrt{26}<-6$`;\n  const w4 = `$\\\\sqrt{\\\\dfrac{1}{2}}<\\\\dfrac{1}{2}$`;\n  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);\n  const stem = `다음 중에서 옳은 것을 고르시오.`;\n  const solution = `$0.${d}=\\\\sqrt{0.0${d * d}}<\\\\sqrt{0.${d}}$이므로 ${answer}이 옳다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_57":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(1, 3);\n  const b = randInt(1, 3);\n  const lo = Math.ceil(a - Math.sqrt(10));\n  const hi = Math.floor(b + Math.sqrt(8));\n  let sum = 0;\n  for (let x = lo; x <= hi; x++) sum += x;\n  const stem = `두 수 $${a}-\\\\sqrt{10}$과 $${b}+\\\\sqrt{8}$ 사이에 있는 모든 정수의 합을 구하시오.`;\n  const solution = `두 수 사이의 정수는 $${lo}$부터 $${hi}$까지이므로 합은 $${sum}$이다.`;\n  return { stem, choices: [], answer: String(sum), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_58":"return (function() {\n  const _l_res = (function() {\n  const wrong = `$\\\\sqrt{6120}=247.4$`;\n  const ok1 = `$\\\\sqrt{612}=24.74$`;\n  const ok2 = `$\\\\sqrt{0.612}=0.7823$`;\n  const ok3 = `$\\\\sqrt{0.0612}=0.2474$`;\n  const ok4 = `$\\\\sqrt{0.00612}=0.07823$`;\n  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);\n  const stem = `$\\\\sqrt{6.12}=2.474$, $\\\\sqrt{61.2}=7.823$일 때, 다음 중 옳지 않은 것을 고르시오.`;\n  const solution = `$\\\\sqrt{6120}=10\\\\sqrt{61.2}=78.23$이므로 ${answer}이 옳지 않다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_59":"return (function() {\n  const _l_res = (function() {\n  const corr = `$a^{3}b$`;\n  const ds = [`$ab$`, `$a^{2}b$`, `$ab^{3}$`, `$3ab$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$a=\\\\sqrt{3}$, $b=\\\\sqrt{5}$일 때, $\\\\sqrt{135}$를 $a$와 $b$를 이용하여 나타낸 것을 고르시오.`;\n  const solution = `$\\\\sqrt{135}=\\\\sqrt{3^{3}\\\\times 5}=a^{3}b$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_60":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n  const x = 6 * k;\n                                                                                            \n                                                  \n  const stem = `다음 그림에서 삼각형과 직사각형의 넓이가 서로 같을 때, $x$의 값을 구하시오.`;\n  const solution = `삼각형의 넓이는 $\\\\dfrac{1}{2}\\\\times\\\\sqrt{48}\\\\times\\\\sqrt{54}=${18}\\\\sqrt{2}$이고 직사각형의 넓이는 $x\\\\sqrt{18}=3\\\\sqrt{2}x$이므로 $x=6$이다.`;\n                              \n  const triH = 54 * k * k;\n  const sol = `삼각형의 넓이는 $\\\\dfrac{1}{2}\\\\times\\\\sqrt{48}\\\\times\\\\sqrt{${triH}}=${18 * k}\\\\sqrt{2}$이고 직사각형의 세로가 $\\\\sqrt{18}=3\\\\sqrt{2}$이므로 $x=${x}$이다.`;\n  let body = `<polygon points=\"20,100 100,100 60,25\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.line(60, 25, 60, 100, { sw: 1, dash: '3,3' });\n  body += `<rect x=\"130\" y=\"45\" width=\"90\" height=\"55\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.text(60, 114, `√48 cm`, { fs: 11 }) + PT.text(78, 65, `√${triH} cm`, { fs: 10 });\n  body += PT.text(175, 114, `x cm`, { fs: 11 }) + PT.text(240, 72, `√18 cm`, { fs: 11 });\n  const figure = PT.svg(275, 130, body);\n  return { stem, choices: [], answer: String(x), solution: sol, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_61":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n  const A1 = 12 * k * k;                     \n  const A2 = 27 * k * k;                     \n                                                                                                                                        \n  const p = 10 * k;\n  const corr = `$${p}\\\\sqrt{3}$`;\n  const ds = [`$${p - 2}\\\\sqrt{2}$`, `$${p - 2}\\\\sqrt{3}$`, `$${p}\\\\sqrt{2}$`, `$${p + 2}\\\\sqrt{3}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 그림에서 $\\\\square AEFB$는 넓이가 $${A1}$인 정사각형이고, $\\\\square ADGH$는 넓이가 $${A2}$인 정사각형이다. 직사각형 $ABCD$의 둘레의 길이를 고르시오.`;\n  const solution = `$\\\\overline{AB}=${2 * k}\\\\sqrt{3}$, $\\\\overline{AD}=${3 * k}\\\\sqrt{3}$이므로 직사각형 $ABCD$의 둘레의 길이는 $2(${2 * k}\\\\sqrt{3}+${3 * k}\\\\sqrt{3})=${p}\\\\sqrt{3}$이다.`;\n  let body = `<rect x=\"20\" y=\"30\" width=\"50\" height=\"50\" fill=\"#fef9c3\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"70\" y=\"30\" width=\"75\" height=\"50\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"70\" y=\"80\" width=\"75\" height=\"75\" fill=\"#dcfce7\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += PT.text(70, 20, 'A', { fs: 11 }) + PT.text(70, 90, 'B', { fs: 11 }) + PT.text(145, 90, 'C', { fs: 11 }) + PT.text(145, 20, 'D', { fs: 11 });\n  const figure = PT.svg(180, 170, body);\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_62":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(4, 7);\n  const a = k * k;\n  const ans = a - k;\n  const ds = [a + k, a, ans - 5, ans - 10].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `다음 조건을 모두 만족시키는 $a$, $b$에 대하여 $a+b$의 값을 고르시오. (단, $a>0$, $b<0$) (가) $\\\\sqrt{a^{2}}=${a}$ (나) $b$는 $a$의 제곱근이다.`;\n  const solution = `$a=${a}$, $b=-${k}$이므로 $a+b=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_63":"return (function() {\n  const _l_res = (function() {\n  const s0 = pick([12, 16, 20, 24]);\n  const area0 = s0 * s0;\n                                          \n  const ans = s0 / 4;\n  const stem = `다음 그림과 같이 넓이가 $${area0}\\\\,\\\\mathrm{cm}^{2}$인 정사각형 모양의 색종이를 각 변의 중점을 꼭짓점으로 하는 정사각형 모양으로 접어 나갈 때, $4$단계에서 생기는 정사각형의 한 변의 길이는 몇 $\\\\mathrm{cm}$인지 구하시오.`;\n  const solution = `$4$단계의 넓이는 $\\\\dfrac{${area0}}{2^{4}}=${ans * ans}\\\\,\\\\mathrm{cm}^{2}$이므로 한 변의 길이는 $${ans}\\\\,\\\\mathrm{cm}$이다.`;\n  let body = `<rect x=\"20\" y=\"20\" width=\"60\" height=\"60\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"100\" y=\"20\" width=\"60\" height=\"60\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += `<polygon points=\"130,20 160,50 130,80 100,50\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(130, 95, '[1단계]', { fs: 11 }) + PT.text(185, 50, '···', { fs: 14 });\n  const figure = PT.svg(210, 110, body);\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_64":"return (function() {\n  const _l_res = (function() {\n  const p = pick([7, 11, 13]);\n  const c = randInt(3, 7);\n  const ans = c * p;\n  const stem = `$x=\\\\sqrt{${p}}$일 때, $${c}x$는 $\\\\dfrac{1}{x}$의 몇 배인지 구하시오.`;\n  const solution = `$${c}x\\\\div\\\\dfrac{1}{x}=${c}x^{2}=${c}\\\\times ${p}=${ans}$배이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_65":"return (function() {\n  const _l_res = (function() {\n  const p = pick([2, 3, 5]);\n                                                                                    \n  const corr = `$1$`;\n  const ds = [`$0.01$`, `$0.1$`, `$10$`, `$100$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$\\\\sqrt{${p * 1000}}$은 $\\\\sqrt{${p * 10}}$의 $A$배이고 $\\\\dfrac{\\\\sqrt{0.${p}}}{\\\\sqrt{${p * 10}}}=B$일 때, $AB$의 값을 고르시오.`;\n  const solution = `$A=10$, $B=\\\\dfrac{1}{10}$이므로 $AB=1$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_66":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4);\n  const b = randInt(2, 5);\n  const ok = `$\\\\sqrt{\\\\dfrac{${a * a * a * a}}{${b * b * b * b}}}$의 제곱근은 $\\\\pm\\\\dfrac{${a}}{${b}}$이다.`;\n  const w1 = `$25$는 $5$의 양의 제곱근이다.`;\n  const w2 = `$-4$는 $-16$의 음의 제곱근이다.`;\n  const w3 = `$17$의 양의 제곱근은 $\\\\pm\\\\sqrt{17}$이다.`;\n  const w4 = `$\\\\sqrt{(-5)^{2}}$의 제곱근은 $\\\\pm 5$이다.`;\n  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);\n  const stem = `다음 중에서 옳은 것을 고르시오.`;\n  const solution = `$\\\\sqrt{\\\\dfrac{${a * a * a * a}}{${b * b * b * b}}}=\\\\dfrac{${a * a}}{${b * b}}$의 제곱근은 $\\\\pm\\\\dfrac{${a}}{${b}}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_67":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4);\n  const b0 = randInt(3, 7);\n  const ans = a - (-b0);\n  const stem = `$\\\\sqrt{${a * a * a * a}}$의 양의 제곱근을 $a$, $\\\\sqrt{(-${b0 * b0})^{2}}$의 음의 제곱근을 $b$라 할 때, $a-b$의 값을 구하시오.`;\n  const solution = `$a=${a}$, $b=-${b0}$이므로 $a-b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_68":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(1, 3);\n  const b = randInt(5, 7);\n  const lo = Math.ceil(a - Math.sqrt(11));\n  const hi = Math.floor(b - Math.sqrt(5));\n  const cnt = hi - lo + 1;\n  const stem = `두 수 $${a}-\\\\sqrt{11}$과 $${b}-\\\\sqrt{5}$ 사이에 있는 정수의 개수를 구하시오.`;\n  const solution = `$${lo}$부터 $${hi}$까지 모두 $${cnt}$개이다.`;\n  return { stem, choices: [], answer: String(cnt), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_69":"return (function() {\n  const _l_res = (function() {\n  const corr = `$\\\\dfrac{a}{10}-100b$`;\n  const ds = [`$\\\\dfrac{a}{10}-10b$`, `$\\\\dfrac{a}{100}-10b$`, `$\\\\dfrac{a}{100}-100b$`, `$\\\\dfrac{a}{1000}-10b$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$\\\\sqrt{2.7}=a$, $\\\\sqrt{31}=b$일 때, $\\\\sqrt{0.027}-\\\\sqrt{310000}$을 $a$, $b$를 사용하여 나타낸 것을 고르시오.`;\n  const solution = `$\\\\sqrt{0.027}=\\\\dfrac{a}{10}$, $\\\\sqrt{310000}=100b$이므로 $\\\\dfrac{a}{10}-100b$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_70":"return (function() {\n  const _l_res = (function() {\n  const a = pick([4, 5, 7, 8]);\n  const b = pick([9, 11, 13]);\n  const ok = `$\\\\dfrac{${a * a}}{${b * b}}$`;\n  const ds = [`$0.009$`, `$0.\\\\dot{3}$`, `$72$`, `$\\\\sqrt{196}$`];\n  const { choices, answer } = makeChoices(ok, ds);\n  const stem = `다음 수의 제곱근 중에서 근호를 사용하지 않고 나타낼 수 있는 것을 고르시오.`;\n  const solution = `$\\\\dfrac{${a * a}}{${b * b}}=\\\\left(\\\\dfrac{${a}}{${b}}\\\\right)^{2}$이므로 제곱근은 $\\\\pm\\\\dfrac{${a}}{${b}}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_71":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(3, 4);\n  const b = a + 1;\n                                                                                         \n  const minX = Math.max(a * a + 1, 11);\n  const maxX = Math.min(b * b - 1, 13);\n  let sum = 0;\n  for (let x = minX; x <= maxX; x++) sum += x;\n  const stem = `두 부등식 $-${b}<-\\\\sqrt{x}<-${a}$, $\\\\sqrt{120}\\\\le x<\\\\sqrt{170}$을 동시에 만족시키는 자연수 $x$의 값의 합을 구하시오.`;\n  const solution = `$${a * a}<x<${b * b}$과 $11\\\\le x\\\\le 13$을 동시에 만족하는 자연수 $x$의 합은 $${sum}$이다.`;\n  return { stem, choices: [], answer: String(sum), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_72":"return (function() {\n  const _l_res = (function() {\n  const p = pick([5, 6, 7, 10]);\n  const c = randInt(2, 5);\n  const ans = c * p;\n  const stem = `$x=\\\\sqrt{${p}}$일 때, $${c}x$는 $\\\\dfrac{1}{x}$의 몇 배인지 구하시오.`;\n  const solution = `$${c}x\\\\div\\\\dfrac{1}{x}=${c}x^{2}=${c}\\\\times ${p}=${ans}$배이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_73":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(6, 10);\n  const ans = 2 * k + 1;\n  const ds = [ans - 3, ans - 2, ans - 1, ans + 1].map(v => `$${v}$개`);\n  const { choices, answer } = makeChoices(`$${ans}$개`, ds);\n  const stem = `자연수 $x$에 대하여 $\\\\sqrt{x}$의 정수 부분을 $f(x)$라 할 때, $f(x)=${k}$을 만족시키는 자연수 $x$의 개수를 고르시오.`;\n  const solution = `$${k * k}\\\\le x<${(k + 1) * (k + 1)}$이므로 자연수 $x$는 $${ans}$개이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_74":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(3, 6);\n  const ab = k * k;\n  const c1 = randInt(5, 8);\n  const c2 = randInt(2, 4);\n  const ans = (c1 - c2) * k;\n  const ds = [ans - 4, ans - 2, ans + 2, ans + 4].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `$a>0$, $b>0$이고 $ab=${ab}$일 때, $\\\\dfrac{${c1}a\\\\sqrt{b}}{\\\\sqrt{a}}-\\\\dfrac{${c2}b\\\\sqrt{a}}{\\\\sqrt{b}}$의 값을 고르시오.`;\n  const solution = `$${c1}\\\\sqrt{ab}-${c2}\\\\sqrt{ab}=${c1 - c2}\\\\times ${k}=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_75":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4);\n  const n = k * k * k * k;\n  const ok = `$\\\\sqrt{${n}}$의 제곱근은 $\\\\pm ${k}$이다.`;\n  const w1 = `$\\\\sqrt{6}$은 $36$의 제곱근이다.`;\n  const w2 = `$\\\\sqrt{(-5)^{2}}$의 음의 제곱근은 $-5$이다.`;\n  const w3 = `$(-6)^{2}$의 제곱근은 없다.`;\n  const w4 = `음이 아닌 모든 정수의 제곱근은 $2$개이다.`;\n  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);\n  const stem = `다음 중 옳은 것을 고르시오.`;\n  const solution = `$\\\\sqrt{${n}}=${k * k}$의 제곱근은 $\\\\pm ${k}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_76":"return (function() {\n  const _l_res = (function() {\n  const d = pick([4, 6, 7, 9]);\n  const ok = `$0.${d * d}$`;\n  const ds = [`$12$`, `$40$`, `$0.4$`, `$1000$`];\n  const { choices, answer } = makeChoices(ok, ds);\n  const stem = `다음 수의 제곱근 중에서 근호를 사용하지 않고 나타낼 수 있는 것을 고르시오.`;\n  const solution = `$0.${d * d}=(0.${d})^{2}$이므로 제곱근은 $\\\\pm 0.${d}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_77":"return (function() {\n  const _l_res = (function() {\n  const corr = `$2a-2b$`;\n  const ds = [`$-2a+2b$`, `$2c$`, `$2a-2c$`, `$0$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$b<a<0<c$일 때, $\\\\sqrt{(a-b)^{2}}+\\\\sqrt{(b-c)^{2}}-\\\\sqrt{(c-a)^{2}}$을 간단히 한 것을 고르시오.`;\n  const solution = `$a-b>0$, $b-c<0$, $c-a>0$이므로 $(a-b)+(c-b)-(c-a)=2a-2b$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_78":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(5, 8);\n  const hi = k * k;\n  const ans = hi % 2 === 0 ? (hi / 2) - 1 : Math.floor(hi / 2);\n  const stem = `$\\\\sqrt{2n}<${k}$을 만족시키는 자연수 $n$의 개수를 구하시오.`;\n  const solution = `$2n<${hi}$이므로 자연수 $n$은 $1$부터 $${ans}$까지 $${ans}$개이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_79":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n                                                                                               \n  const ans = -7 * k;\n  const stem = `두 수 $-${k}-\\\\sqrt{10}$과 $-${k}+\\\\sqrt{10}$ 사이에 있는 모든 정수의 합을 구하시오.`;\n  const solution = `$3<\\\\sqrt{10}<4$이므로 두 수 사이의 정수는 $-${k + 3}$부터 $${3 - k}$까지이고 합은 $${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_80":"return (function() {\n  const _l_res = (function() {\n  const k = pick([10, 20, 30, 40]);\n  const area = 2 * k * k;\n  const ds = [`$10\\\\sqrt{2}$`, `$10\\\\sqrt{5}$`, `$20\\\\sqrt{2}$`, `$40$`, `$30$`].filter(x => x !== `$${k}$`).slice(0, 4);\n  const { choices, answer } = makeChoices(`$${k}$`, ds);\n  const stem = `다음 그림에서 색칠한 정사각형은 큰 정사각형의 각 변의 중점을 연결하여 만든 것이다. 큰 정사각형의 넓이가 $${area}$일 때, 색칠한 정사각형의 한 변의 길이를 고르시오.`;\n  const solution = `색칠한 정사각형의 넓이는 $\\\\dfrac{${area}}{2}=${k * k}$이므로 한 변의 길이는 $${k}$이다.`;\n  let body = `<rect x=\"25\" y=\"25\" width=\"100\" height=\"100\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += `<polygon points=\"75,25 125,75 75,125 25,75\" fill=\"rgba(37,99,235,0.18)\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  const figure = PT.svg(150, 150, body);\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_81":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n  const x = 5 * k;\n  const stem = `다음 그림의 삼각형(밑변 $\\\\sqrt{24}\\\\,\\\\mathrm{cm}$, 높이 $x\\\\,\\\\mathrm{cm}$)과 직사각형(가로 $${k}\\\\sqrt{50}\\\\,\\\\mathrm{cm}$, 세로 $\\\\sqrt{3}\\\\,\\\\mathrm{cm}$)의 넓이가 서로 같을 때, $x$의 값을 구하시오.`;\n  const solution = `$\\\\dfrac{1}{2}\\\\times\\\\sqrt{24}\\\\times x=${k}\\\\sqrt{50}\\\\times\\\\sqrt{3}$에서 $\\\\sqrt{6}x=${5 * k}\\\\sqrt{6}$이므로 $x=${x}$이다.`;\n  let body = `<polygon points=\"20,100 100,100 60,25\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.line(60, 25, 60, 100, { sw: 1, dash: '3,3' });\n  body += `<rect x=\"130\" y=\"45\" width=\"90\" height=\"55\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.text(60, 114, `√24 cm`, { fs: 11 }) + PT.text(75, 65, `x cm`, { fs: 11 });\n  body += PT.text(175, 114, `${k === 1 ? '' : k}√50 cm`, { fs: 11 }) + PT.text(240, 72, `√3 cm`, { fs: 11 });\n  const figure = PT.svg(275, 130, body);\n  return { stem, choices: [], answer: String(x), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_82":"return (function() {\n  const _l_res = (function() {\n  const p = pick([2, 3, 5]);\n  const sum = 25 * p;\n  const s1 = 9 * p;\n  const corr = `$\\\\sqrt{${s1}}\\\\,\\\\mathrm{cm}$`;\n  const ds = [`$\\\\sqrt{${s1 - 9}}\\\\,\\\\mathrm{cm}$`, `$\\\\sqrt{${s1 - 3}}\\\\,\\\\mathrm{cm}$`, `$\\\\sqrt{${s1 + 3}}\\\\,\\\\mathrm{cm}$`, `$\\\\sqrt{${s1 + 6}}\\\\,\\\\mathrm{cm}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `닮음비가 $3:4$인 두 정사각형의 넓이의 합이 $${sum}\\\\,\\\\mathrm{cm}^{2}$일 때, 작은 정사각형의 한 변의 길이를 고르시오.`;\n  const solution = `넓이의 비가 $9:16$이므로 작은 정사각형의 넓이는 $${s1}\\\\,\\\\mathrm{cm}^{2}$이고 한 변의 길이는 $\\\\sqrt{${s1}}\\\\,\\\\mathrm{cm}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_83":"return (function() {\n  const _l_res = (function() {\n  const p = pick([5, 7, 10]);\n  const s0 = 64 * p;                                                        \n  const corr = `$\\\\sqrt{${4 * p}}\\\\,\\\\mathrm{cm}$`;\n  const ds = [`$\\\\sqrt{${2 * p}}\\\\,\\\\mathrm{cm}$`, `$\\\\sqrt{${3 * p}}\\\\,\\\\mathrm{cm}$`, `$\\\\sqrt{${8 * p}}\\\\,\\\\mathrm{cm}$`, `$\\\\sqrt{${16 * p}}\\\\,\\\\mathrm{cm}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 그림과 같이 한 변의 길이가 $\\\\sqrt{${s0}}\\\\,\\\\mathrm{cm}$인 정사각형 모양의 종이를 각 변의 중점을 꼭짓점으로 하는 정사각형 모양으로 접어 나갈 때, $[4\\\\text{단계}]$에서 생기는 정사각형의 한 변의 길이를 고르시오.`;\n  const solution = `$4$단계의 넓이는 $\\\\dfrac{${s0}}{2^{4}}=${4 * p}$이므로 한 변의 길이는 $\\\\sqrt{${4 * p}}\\\\,\\\\mathrm{cm}$이다.`;\n  let body = `<rect x=\"20\" y=\"20\" width=\"60\" height=\"60\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"100\" y=\"20\" width=\"60\" height=\"60\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += `<polygon points=\"130,20 160,50 130,80 100,50\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(50, 95, `√${s0} cm`, { fs: 11 }) + PT.text(130, 95, '[1단계]', { fs: 11 }) + PT.text(185, 50, '···', { fs: 14 });\n  const figure = PT.svg(210, 110, body);\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_84":"return (function() {\n  const _l_res = (function() {\n                                                                   \n                                                         \n  const cfg = pick([\n    { a: 40, b: 34, x: 9 },\n    { a: 30, b: 35, x: 19 },           \n    { a: 20, b: 45, x: 29 },           \n    { a: 15, b: 35, x: 10 }            \n  ]);\n  const stem = `다음 그림과 같은 정사각형 모양의 색종이 $A$, $B$가 있다. 두 색종이의 넓이가 $${cfg.a}+x$, $${cfg.b}-x$이고, $x$는 자연수이다. 각 변의 길이가 모두 자연수일 때, $x$의 값을 구하시오.`;\n  const solution = `두 넓이의 합이 $${cfg.a + cfg.b}$인 두 제곱수를 찾으면 $x=${cfg.x}$이다.`;\n  let body = `<rect x=\"20\" y=\"25\" width=\"70\" height=\"70\" fill=\"#fef9c3\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<rect x=\"110\" y=\"35\" width=\"60\" height=\"60\" fill=\"#dcfce7\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.text(55, 60, `A (${cfg.a}+x)`, { fs: 11 }) + PT.text(140, 65, `B (${cfg.b}-x)`, { fs: 11 });\n  const figure = PT.svg(190, 115, body);\n  return { stem, choices: [], answer: String(cfg.x), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_85":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(4, 8);\n  const ab = k * k;\n  const ans = 4 * k;\n  const stem = `$a>0$, $b>0$이고 $ab=${ab}$일 때, $\\\\dfrac{a\\\\sqrt{9b}}{\\\\sqrt{a}}+\\\\dfrac{b\\\\sqrt{a}}{\\\\sqrt{b}}$의 값을 구하시오.`;\n  const solution = `$3\\\\sqrt{ab}+\\\\sqrt{ab}=4\\\\sqrt{ab}=4\\\\times ${k}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_86":"return (function() {\n  const _l_res = (function() {\n  const corr = `$20a+\\\\dfrac{3}{100}b$`;\n  const ds = [`$20a+\\\\dfrac{3}{10}b$`, `$20a+\\\\dfrac{1}{100}b$`, `$10a+\\\\dfrac{3}{100}b$`, `$25a+\\\\dfrac{3}{100}b$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$\\\\sqrt{5}=a$, $\\\\sqrt{10}=b$일 때, $\\\\sqrt{0.009}+\\\\sqrt{2000}$을 $a$, $b$를 이용하여 나타낸 것을 고르시오.`;\n  const solution = `$\\\\sqrt{0.009}=\\\\dfrac{3}{100}\\\\sqrt{10}=\\\\dfrac{3}{100}b$, $\\\\sqrt{2000}=20\\\\sqrt{5}=20a$이므로 $20a+\\\\dfrac{3}{100}b$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_87":"return (function() {\n  const _l_res = (function() {\n  const h = randInt(3, 6);\n                                           \n  const vol = 18 * h;\n  const corr = `$${h}\\\\sqrt{3}\\\\,\\\\mathrm{cm}$`;\n  const ds = [`$2\\\\sqrt{3}\\\\,\\\\mathrm{cm}$`, `$3\\\\sqrt{3}\\\\,\\\\mathrm{cm}$`, `$${h}\\\\sqrt{2}\\\\,\\\\mathrm{cm}$`, `$6\\\\sqrt{2}\\\\,\\\\mathrm{cm}$`].filter(x => x !== corr).slice(0, 4);\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `가로의 길이가 $3\\\\sqrt{2}\\\\,\\\\mathrm{cm}$, 세로의 길이가 $\\\\sqrt{6}\\\\,\\\\mathrm{cm}$인 직육면체의 부피가 $${vol}\\\\,\\\\mathrm{cm}^{3}$일 때, 이 직육면체의 높이를 고르시오.`;\n  const solution = `높이는 $\\\\dfrac{${vol}}{3\\\\sqrt{2}\\\\times\\\\sqrt{6}}=\\\\dfrac{${vol}}{6\\\\sqrt{3}}=${h}\\\\sqrt{3}\\\\,\\\\mathrm{cm}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_88":"return (function() {\n  const _l_res = (function() {\n                                                                                       \n                                                                                        \n  const k = randInt(0, 2);\n  const corr = `$${1 + k}+5\\\\sqrt{5}$`;\n  const ds = [`$-1-5\\\\sqrt{5}$`, `$-1-\\\\sqrt{5}$`, `$${1 + k}+3\\\\sqrt{5}$`, `$${2 + k}+5\\\\sqrt{5}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 표에서 가로, 세로, 대각선 위에 있는 세 수의 합이 모두 같을 때, $x$의 값을 고르시오.`;\n  const solution = `첫째 줄의 합이 $6\\\\sqrt{5}$이므로 각 줄의 합을 $6\\\\sqrt{5}$로 맞추어 계산하면 $x=${1 + k}+5\\\\sqrt{5}$이다.`;\n  let body = `<rect x=\"10\" y=\"10\" width=\"240\" height=\"105\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += PT.line(10, 45, 250, 45) + PT.line(10, 80, 250, 80) + PT.line(90, 10, 90, 115) + PT.line(170, 10, 170, 115);\n  body += PT.text(50, 28, `-${1 + k}-√5`, { fs: 11 }) + PT.text(130, 28, `${4 + 2 * k}+3√5`, { fs: 11 }) + PT.text(210, 28, `-${3 + k}+√80`, { fs: 11 });\n  body += PT.text(50, 62, '2√5', { fs: 11 }) + PT.text(210, 98, 'x', { fs: 12, italic: true });\n  const figure = PT.svg(260, 125, body);\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_89":"return (function() {\n  const _l_res = (function() {\n  const s = pick([1, 2, 3]);\n                                                            \n  const a = 4 * s, b = 3 * s;\n  const corr = `$${a}+${b}\\\\sqrt{2}$`;\n  const ds = [`$${2 * a}+${s}\\\\sqrt{2}$`, `$${a + 4}+${2 * s}\\\\sqrt{2}$`, `$${a}+${2 * s}\\\\sqrt{2}$`, `$${2 * s}+${4 * s}\\\\sqrt{2}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 그림과 같이 한 변의 길이가 $${s}$인 정사각형과 그 대각선으로 이루어진 도로망이 있다. $P$ 지점에서 $Q$ 지점까지 가는 길의 최단 거리를 고르시오.`;\n  const solution = `대각선 $3$개와 직선 변 $4$개를 지나는 경로가 최단 거리이므로 $${a}+${b}\\\\sqrt{2}$이다.`;\n  let body = '';\n  for (let i = 0; i <= 4; i++) body += PT.line(20 + i * 35, 20, 20 + i * 35, 125, { sw: 1.1 });\n  for (let j = 0; j <= 3; j++) body += PT.line(20, 20 + j * 35, 160, 20 + j * 35, { sw: 1.1 });\n  body += PT.line(20, 20, 125, 125, { sw: 1.1, col: '#2563eb' });\n  body += PT.dot(20, 20, 3.5, '#dc2626') + PT.text(12, 14, 'P', { fs: 12 }) + PT.dot(160, 125, 3.5, '#dc2626') + PT.text(168, 132, 'Q', { fs: 12 });\n  const figure = PT.svg(185, 145, body);\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_90":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(3, 7);\n  const b0 = randInt(5, 9);\n  const ans = a + b0;\n  const stem = `$${a * a}$의 양의 제곱근을 $a$, $${b0 * b0}$의 음의 제곱근을 $b$라고 할 때, $a-b$의 값을 구하시오.`;\n  const solution = `$a=${a}$, $b=-${b0}$이므로 $a-b=${a}-(-${b0})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_91":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(4, 9);\n  const ok = `$${a * a}$의 제곱근은 $2$개이다.`;\n  const w1 = `$\\\\sqrt{16}$의 제곱근은 $4$이다.`;\n  const w2 = `$-36$의 제곱근은 $\\\\pm 6$이다.`;\n  const w3 = `$(-11)^{2}$의 제곱근은 $-11$이다.`;\n  const w4 = `$\\\\sqrt{0.16}=\\\\pm 0.4$이다.`;\n  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);\n  const stem = `다음 중 옳은 것을 고르시오.`;\n  const solution = `양수 $${a * a}$의 제곱근은 $\\\\pm ${a}$로 $2$개이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_92":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(1, 4);\n  const n = m + 1;\n                                                                    \n  const s = m + n;\n  const corr = `$2a-${s}$`;\n  const ds = [`$-2a-${s}$`, `$-2a+${s}$`, `$-2a$`, `$2a$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$${m}<a<${n}$일 때, $\\\\sqrt{(${m}-a)^{2}}-\\\\sqrt{(${n}-a)^{2}}$을 간단히 한 것을 고르시오.`;\n  const solution = `$${m}-a<0$, $${n}-a>0$이므로 $(a-${m})-(${n}-a)=2a-${s}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_93":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n                                                 \n  const corr = `$2a-${2 * k}$`;\n  const ds = [`$2b-${2 * k}$`, `$-2a+${2 * k}$`, `$2a-2b$`, `$2b$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$${k}<a<b$일 때, $\\\\sqrt{(${k}-a)^{2}}+\\\\sqrt{(b-${k})^{2}}-\\\\sqrt{(a-b)^{2}}$을 간단히 한 것을 고르시오.`;\n  const solution = `$(a-${k})+(b-${k})-(b-a)=2a-${2 * k}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_94":"return (function() {\n  const _l_res = (function() {\n  const a = pick([2, 3, 5]);\n  const b = pick([2, 4, 5]);\n  const c = 3;\n  const ans = a + b + c;\n  const stem = `$\\\\sqrt{${25 * a}}=5\\\\sqrt{a}$, $\\\\sqrt{\\\\dfrac{${9 * 7}}{${b * b}}}=\\\\dfrac{c\\\\sqrt{7}}{b}$일 때, $a+b+c$의 값을 구하시오. (단, $a$는 자연수이고, $b$와 $c$는 서로소인 자연수이다.)`;\n  const solution = `$a=${a}$, $b=${b}$, $c=3$이므로 $a+b+c=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_95":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n  const p = pick([5, 6, 7]);                   \n                                                               \n  const m = k + 4;\n  const corr = `$${m}-\\\\sqrt{${p}}$`;\n  const ds = [`$${m - 4}-\\\\sqrt{${p}}$`, `$${m - 2}-\\\\sqrt{${p}}$`, `$${m - 4}+\\\\sqrt{${p}}$`, `$${m}+\\\\sqrt{${p}}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$${k}+\\\\sqrt{${p}}$의 정수 부분을 $a$, 소수 부분을 $b$라고 할 때, $a-b$의 값을 고르시오.`;\n  const solution = `$a=${k + 2}$, $b=\\\\sqrt{${p}}-2$이므로 $a-b=${m}-\\\\sqrt{${p}}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_96":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4);\n  const b0 = randInt(5, 8);\n  const ans = a - b0;\n  const ds = [-5, -1, 9, 16, 1].filter(x => x !== ans).slice(0, 4).map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `$\\\\sqrt{${a * a * a * a}}$의 양의 제곱근을 $a$, $(-${b0})^{2}$의 음의 제곱근을 $b$라고 할 때, $a+b$의 값을 고르시오.`;\n  const solution = `$a=${a}$, $b=-${b0}$이므로 $a+b=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_97":"return (function() {\n  const _l_res = (function() {\n  const ans = 2;\n  const stem = `다음 중 옳은 것의 개수를 구하시오. ① $16$의 제곱근은 $4$이다. ② $0$의 제곱근은 없다. ③ $-3$은 $-9$의 음의 제곱근이다. ④ $64$의 제곱근은 $2$개이고, 두 수의 합은 $0$이다. ⑤ $7$은 $(-7)^{2}$의 양의 제곱근이다.`;\n  const solution = `④와 ⑤가 옳고 ①($\\\\pm 4$), ②($0$), ③(음수의 제곱근 없음)은 틀리므로 $2$개이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_98":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(1, 3);\n  const q = randInt(4, 7);\n                                             \n  const d = p - q;\n  const corr = `$2a${d}$`;\n  const ds = [`$2a+${p + q}$`, `$-2a${d}$`, `$${p + q}$`, `$-${p + q}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$-${p}<a<${q}$일 때, $\\\\sqrt{(a+${p})^{2}}-\\\\sqrt{(a-${q})^{2}}$을 간단히 한 것을 고르시오.`;\n  const solution = `$a+${p}>0$, $a-${q}<0$이므로 $(a+${p})-(${q}-a)=2a${d}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_99":"return (function() {\n  const _l_res = (function() {\n  const cfg = pick([\n    { a: 8, b: 15, c: 17 },\n    { a: 5, b: 12, c: 13 },\n    { a: 7, b: 24, c: 25 },\n    { a: 6, b: 8, c: 10 }\n  ]);\n  const stem = `다음 그림과 같은 직각삼각형에서 $x$의 값을 구하시오.`;\n  const solution = `피타고라스 정리에 의해 $x=\\\\sqrt{${cfg.a}^{2}+${cfg.b}^{2}}=${cfg.c}$이다.`;\n  const figure = PT.drawRightTri({ acLabel: `${cfg.b} cm`, bcLabel: `${cfg.a} cm`, abLabel: `x cm` });\n  return { stem, choices: [], answer: String(cfg.c), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_100":"return (function() {\n  const _l_res = (function() {\n  const x = pick([20.1, 21.3, 22.2]);\n  const y = pick([23.4, 24.5]);\n  const vx = Math.sqrt(x).toFixed(3);\n  const vy = Math.sqrt(y).toFixed(3);\n  const ans = (x + y).toFixed(1);\n  const stem = `다음 제곱근표에서 $\\\\sqrt{x}$의 값은 $${vx}$, $\\\\sqrt{y}$의 값은 $${vy}$일 때, $x+y$의 값을 구하시오.`;\n  const solution = `제곱근표에서 $x=${x}$, $y=${y}$이므로 $x+y=${ans}$이다.`;\n  let body = `<rect x=\"10\" y=\"10\" width=\"260\" height=\"105\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.line(10, 35, 270, 35) + PT.line(55, 10, 55, 115);\n  const rx = Math.floor(x), cx = Math.round((x - rx) * 10);\n  const ry = Math.floor(y), cy = Math.round((y - ry) * 10);\n  body += PT.text(32, 22, '수', { fs: 11 }) + PT.text(110, 22, String(cx), { fs: 11 }) + PT.text(210, 22, String(cy), { fs: 11 });\n  body += PT.text(32, 55, String(rx), { fs: 11 }) + PT.text(110, 55, vx, { fs: 11 });\n  body += PT.text(32, 90, String(ry), { fs: 11 }) + PT.text(210, 90, vy, { fs: 11 });\n  const figure = PT.svg(280, 125, body);\n  return { stem, choices: [], answer: ans, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_101":"return (function() {\n  const _l_res = (function() {\n  const p = pick([3, 5, 7]);\n  const a1 = 25 * p, a2 = 4 * p;                                            \n  const corr = `$7\\\\sqrt{${p}}$`;\n  const ds = [`$5\\\\sqrt{${p}}$`, `$6\\\\sqrt{${p}}$`, `$8\\\\sqrt{${p}}$`, `$9\\\\sqrt{${p}}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 그림과 같이 넓이가 각각 $${a1}$, $${a2}$인 두 정사각형 $ABCD$와 $DEFG$를 붙여 놓았을 때, $\\\\overline{AG}$의 길이를 고르시오. (단, 세 점 $A$, $D$, $G$는 일직선 위에 있다.)`;\n  const solution = `$\\\\overline{AD}=5\\\\sqrt{${p}}$, $\\\\overline{DG}=2\\\\sqrt{${p}}$이므로 $\\\\overline{AG}=7\\\\sqrt{${p}}$이다.`;\n  let body = `<rect x=\"20\" y=\"20\" width=\"80\" height=\"80\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<rect x=\"100\" y=\"68\" width=\"32\" height=\"32\" fill=\"#fef9c3\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.text(20, 112, 'A', { fs: 11 }) + PT.text(100, 112, 'D', { fs: 11 }) + PT.text(132, 112, 'G', { fs: 11 });\n  body += PT.text(60, 60, String(a1), { fs: 12 }) + PT.text(116, 84, String(a2), { fs: 11 });\n  const figure = PT.svg(160, 125, body);\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_102":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(4, 8);\n  const b = randInt(3, 6);\n  const ans = a * b;\n  const ds = [ans - 4, ans - 2, ans + 2, ans + 4].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `양수 $a$, $b$에 대하여 $a^{2}=${a * a}$, $b=\\\\sqrt{${b * b}}$일 때, $ab$의 값을 고르시오.`;\n  const solution = `$a=${a}$, $b=${b}$이므로 $ab=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_103":"return (function() {\n  const _l_res = (function() {\n  const d = pick([2, 3, 4]);\n  const wrong = `$0.${d}$의 음의 제곱근은 $-0.${d / 2}$이다.`;\n  const wrongFixed = `$0.4$의 음의 제곱근은 $-0.2$이다.`;\n  const ok1 = `$0$의 제곱근은 $0$뿐이다.`;\n  const ok2 = `$49$의 제곱근은 $\\\\pm 7$이다.`;\n  const ok3 = `제곱근 $64$는 $8$이다.`;\n  const ok4 = `$(-5)^{2}$의 제곱근은 $\\\\pm 5$이다.`;\n  const { choices, answer } = makeChoices(wrongFixed, [ok1, ok2, ok3, ok4]);\n  const stem = `다음 중에서 옳지 않은 것을 고르시오.`;\n  const solution = `$(-0.2)^{2}=0.04$이므로 $0.4$의 음의 제곱근은 $-\\\\sqrt{0.4}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_104":"return (function() {\n  const _l_res = (function() {\n  const s = randInt(5, 9);\n  const b = pick([3, 5, 6, 7]);\n  const ans = s * s - b;\n  const stem = `다음 그림은 한 변의 길이가 $${s}\\\\,\\\\mathrm{cm}$인 정사각형에서 한 변의 길이가 $\\\\sqrt{${b}}\\\\,\\\\mathrm{cm}$인 정사각형을 잘라 낸 것이다. 이때 색칠한 부분과 넓이가 같은 정사각형의 한 변의 길이가 $\\\\sqrt{a}\\\\,\\\\mathrm{cm}$일 때, 자연수 $a$의 값을 구하시오.`;\n  const solution = `색칠한 부분의 넓이는 $${s}^{2}-(\\\\sqrt{${b}})^{2}=${ans}\\\\,\\\\mathrm{cm}^{2}$이므로 $a=${ans}$이다.`;\n  let body = `<rect x=\"25\" y=\"20\" width=\"90\" height=\"90\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<rect x=\"85\" y=\"20\" width=\"30\" height=\"30\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += PT.text(70, 124, `${s} cm`, { fs: 11 }) + PT.text(132, 35, `√${b} cm`, { fs: 11 });\n  const figure = PT.svg(165, 138, body);\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_105":"return (function() {\n  const _l_res = (function() {\n  const ans = 3;\n  const stem = `다음 수 중에서 근호를 사용하지 않고 나타낼 수 있는 것의 개수를 구하시오. $\\\\sqrt{196}$, $\\\\sqrt{0.9}$, $\\\\sqrt{\\\\dfrac{25}{64}}$, $\\\\sqrt{48}$, $\\\\sqrt{0.\\\\dot{4}}$, $\\\\sqrt{\\\\dfrac{7}{16}}$`;\n  const solution = `$\\\\sqrt{196}=14$, $\\\\sqrt{\\\\dfrac{25}{64}}=\\\\dfrac{5}{8}$, $\\\\sqrt{0.\\\\dot{4}}=\\\\dfrac{2}{3}$의 $3$개이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_106":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(1, 3);\n  const n = randInt(4, 7);\n                                            \n  const s = m + n;\n  const corr = `$2a-${s}$`;\n  const ds = [`$-${n - m}$`, `$-2a$`, `$2a+${n - m}$`, `$${s}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$${m}<a<${n}$일 때, $\\\\sqrt{(${m}-a)^{2}}-\\\\sqrt{(${n}-a)^{2}}$을 간단히 한 것을 고르시오.`;\n  const solution = `$(a-${m})-(${n}-a)=2a-${s}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_107":"return (function() {\n  const _l_res = (function() {\n  const aSide = pick([2, 4, 6]);\n  const bSide = (aSide * 3) / 2;\n  const cSide = (bSide * 5) / 3;\n  const stem = `다음 그림과 같이 정사각형 모양의 색종이 $A$, $B$, $C$가 이어 붙어 있다. 색종이 $A$의 넓이는 $${aSide * aSide}\\\\,\\\\mathrm{cm}^{2}$이고, 색종이 $B$의 한 변의 길이는 색종이 $A$의 한 변의 길이의 $\\\\dfrac{3}{2}$배이며, 색종이 $C$의 넓이는 색종이 $B$의 넓이의 $\\\\dfrac{25}{9}$배이다. 색종이 $C$의 한 변의 길이는 몇 $\\\\mathrm{cm}$인지 구하시오.`;\n  const solution = `$A$의 한 변은 $${aSide}$, $B$의 한 변은 $${bSide}$, $C$의 한 변은 $${bSide}\\\\times\\\\dfrac{5}{3}=${cSide}\\\\,\\\\mathrm{cm}$이다.`;\n  let body = `<rect x=\"20\" y=\"60\" width=\"30\" height=\"30\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"50\" y=\"45\" width=\"45\" height=\"45\" fill=\"#fef9c3\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"95\" y=\"15\" width=\"75\" height=\"75\" fill=\"#dcfce7\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += PT.text(35, 75, 'A', { fs: 11 }) + PT.text(72, 67, 'B', { fs: 12 }) + PT.text(132, 52, 'C', { fs: 13 });\n  const figure = PT.svg(190, 105, body);\n  return { stem, choices: [], answer: String(cSide), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_108":"return (function() {\n  const _l_res = (function() {\n  const p = pick([3, 5, 7]);\n                                                               \n  const ans = 2 * p;\n  const stem = `다음 그림과 같이 한 변의 길이가 $8\\\\sqrt{${p}}\\\\,\\\\mathrm{cm}$인 정사각형 모양의 종이를 각 변의 중점을 꼭짓점으로 하는 정사각형 모양으로 접어 나갈 때, $[5\\\\text{단계}]$에서 생기는 정사각형의 한 변의 길이가 $\\\\sqrt{a}\\\\,\\\\mathrm{cm}$이다. 자연수 $a$의 값을 구하시오.`;\n  const solution = `$5$단계 넓이는 $\\\\dfrac{${64 * p}}{2^{5}}=${ans}$이므로 $a=${ans}$이다.`;\n  let body = `<rect x=\"20\" y=\"20\" width=\"60\" height=\"60\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"100\" y=\"20\" width=\"60\" height=\"60\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += `<polygon points=\"130,20 160,50 130,80 100,50\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(50, 95, `8√${p} cm`, { fs: 11 }) + PT.text(130, 95, '[1단계]', { fs: 11 });\n  const figure = PT.svg(185, 110, body);\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_109":"return (function() {\n  const _l_res = (function() {\n  const lo = randInt(5, 7);\n  const hi = lo + 2;\n                                              \n  const minX = Math.floor((lo * lo) / 2) + 1;\n  const maxX = (hi * hi) % 2 === 0 ? (hi * hi) / 2 - 1 : Math.floor((hi * hi) / 2);\n  const ans = maxX - minX + 1;\n  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$개`);\n  const { choices, answer } = makeChoices(`$${ans}$개`, ds);\n  const stem = `부등식 $-${hi}<-\\\\sqrt{2x}<-${lo}$을 만족시키는 정수 $x$의 개수를 고르시오.`;\n  const solution = `$${lo * lo}<2x<${hi * hi}$이므로 정수 $x$는 $${minX}$부터 $${maxX}$까지 $${ans}$개이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_110":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(4, 8);\n                                                               \n  const c1 = k + 1;\n  const corr = `$1$`;\n  const ds = [`$\\\\dfrac{1}{6}$`, `$\\\\dfrac{1}{3}$`, `$\\\\dfrac{1}{2}$`, `$\\\\dfrac{3}{2}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$a>0$, $b>0$이고 $\\\\sqrt{ab}=${k}$일 때, $\\\\dfrac{${c1}}{b}\\\\sqrt{\\\\dfrac{b}{a}}-\\\\dfrac{1}{a}\\\\sqrt{\\\\dfrac{a}{b}}$의 값을 고르시오.`;\n  const solution = `$\\\\dfrac{${c1}}{\\\\sqrt{ab}}-\\\\dfrac{1}{\\\\sqrt{ab}}=\\\\dfrac{${k}}{${k}}=1$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_111":"return (function() {\n  const _l_res = (function() {\n  const ok = `$\\\\sqrt{2000}\\\\Rightarrow 44.72$`;\n  const ds = [`$\\\\sqrt{0.02}\\\\Rightarrow 0.04472$`, `$\\\\sqrt{0.2}\\\\Rightarrow 1.4142$`, `$\\\\sqrt{200}\\\\Rightarrow 44.72$`, `$\\\\sqrt{20000}\\\\Rightarrow 447.2$`];\n  const { choices, answer } = makeChoices(ok, ds);\n  const stem = `$\\\\sqrt{2}$의 어림한 값은 $1.4142$, $\\\\sqrt{20}$의 어림한 값은 $4.472$일 때, 다음 수의 어림한 값이 옳은 것을 고르시오.`;\n  const solution = `$\\\\sqrt{2000}=10\\\\sqrt{20}=44.72$이므로 ${answer}이 옳다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_112":"return (function() {\n  const _l_res = (function() {\n  const wrong = `$\\\\sqrt{0.08}=\\\\dfrac{1}{5x}$`;\n  const ds = [`$\\\\sqrt{56}=2xy$`, `$\\\\sqrt{98}=7x$`, `$\\\\sqrt{\\\\dfrac{8}{7}}=\\\\dfrac{x^{3}}{y}$`, `$\\\\sqrt{112}=4y$`];\n  const { choices, answer } = makeChoices(wrong, ds);\n  const stem = `$x=\\\\sqrt{2}$, $y=\\\\sqrt{7}$일 때, 다음 중 옳지 않은 것을 고르시오.`;\n  const solution = `$\\\\sqrt{0.08}=\\\\dfrac{2\\\\sqrt{2}}{10}=\\\\dfrac{x}{5}$이므로 ${answer}이 옳지 않다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_113":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(7, 9);\n                                                                                                   \n  const m = k + 8;\n  const corr = `$${m}-3\\\\sqrt{10}$`;\n  const ds = [`$${m - 4}-3\\\\sqrt{10}$`, `$${m - 2}-3\\\\sqrt{10}$`, `$${m + 1}-3\\\\sqrt{10}$`, `$${m + 2}-3\\\\sqrt{10}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$${k}-\\\\sqrt{10}$의 정수 부분을 $a$, 소수 부분을 $b$라고 할 때, $a+3b$의 값을 고르시오.`;\n  const solution = `$a=${k - 4}$, $b=4-\\\\sqrt{10}$이므로 $a+3b=${m}-3\\\\sqrt{10}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_114":"return (function() {\n  const _l_res = (function() {\n  const p = pick([2, 3, 5]);\n                                                                                                     \n  const k = 8;\n  const stem = `다음 그림과 같이 넓이가 각각 $${p}\\\\,\\\\mathrm{cm}^{2}$, $${4 * p}\\\\,\\\\mathrm{cm}^{2}$, $${9 * p}\\\\,\\\\mathrm{cm}^{2}$인 세 정사각형에서 $\\\\overline{AB}+\\\\overline{BC}$의 값이 $k\\\\sqrt{${p}}\\\\,\\\\mathrm{cm}$일 때, $k$의 값을 구하시오.`;\n  const solution = `세 정사각형의 한 변의 길이의 합을 구하면 $\\\\overline{AB}+\\\\overline{BC}=8\\\\sqrt{${p}}\\\\,\\\\mathrm{cm}$이므로 $k=8$이다.`;\n  let body = `<rect x=\"20\" y=\"75\" width=\"25\" height=\"25\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"45\" y=\"50\" width=\"50\" height=\"50\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"95\" y=\"25\" width=\"75\" height=\"75\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += PT.text(20, 112, 'A', { fs: 11 }) + PT.text(70, 42, 'B', { fs: 11 }) + PT.text(170, 112, 'C', { fs: 11 });\n  const figure = PT.svg(190, 125, body);\n  return { stem, choices: [], answer: String(k), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_115":"return (function() {\n  const _l_res = (function() {\n  const ans = 2;\n  const stem = `다음 설명 중 옳지 않은 것의 개수를 구하시오. ① $\\\\dfrac{1}{16}$의 음의 제곱근은 $-\\\\dfrac{1}{4}$이다. ② $5$의 제곱근과 $-5$의 제곱근은 서로 같다. ③ 제곱하여 $0.1$이 되는 수는 없다. ④ $(-4)^{2}$의 제곱근은 $\\\\pm 4$이다. ⑤ $\\\\sqrt{64}=8$이다.`;\n  const solution = `② 음수의 제곱근은 실수 범위에서 없고, ③ $\\\\pm\\\\sqrt{0.1}$이 존재하므로 옳지 않은 것은 $2$개이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_116":"return (function() {\n  const _l_res = (function() {\n  const a0 = randInt(4, 6);\n  const b = randInt(7, 10);\n  const a = -a0;\n  const ans = a + b;\n  const ds = [ans - 3, ans - 2, ans + 2, ans + 5].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `$\\\\sqrt{${a0 * a0 * a0 * a0}}$의 음의 제곱근을 $a$, $(-${b})^{2}$의 양의 제곱근을 $b$라고 할 때, $a+b$의 값을 고르시오.`;\n  const solution = `$a=-${a0}$, $b=${b}$이므로 $a+b=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_117":"return (function() {\n  const _l_res = (function() {\n  const cnt = pick([3, 4]);\n  const sqs = [`$16$`, `$1.44$`, `$\\\\dfrac{1}{36}$`, `$\\\\dfrac{9}{16}$`];\n  const nonsqs = [`$7.2$`, `$0.9$`];\n  const chosen = shuffle(sqs).slice(0, cnt).concat(shuffle(nonsqs).slice(0, 5 - cnt));\n  const stem = `다음 수의 제곱근 중 근호를 사용하지 않고 나타낼 수 있는 수의 개수를 구하시오. ${shuffle(chosen).join(', ')}`;\n  const solution = `유리수의 제곱인 수의 개수는 $${cnt}$개이다.`;\n  return { stem, choices: [], answer: String(cnt), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_118":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(5, 9);\n  const b = randInt(a + 1, 12);\n  const ans = a * b;\n  const stem = `그림과 같이 직사각형 $ABCD$에서 $\\\\overline{AB}$를 한 변으로 하는 정사각형의 넓이가 $${a * a}$이고 $\\\\overline{BC}$를 한 변으로 하는 정사각형의 넓이가 $${b * b}$일 때, 직사각형 $ABCD$의 넓이를 구하시오.`;\n  const solution = `$\\\\overline{AB}=${a}$, $\\\\overline{BC}=${b}$이므로 직사각형 $ABCD$의 넓이는 $${a}\\\\times ${b}=${ans}$이다.`;\n  let body = `<rect x=\"75\" y=\"25\" width=\"90\" height=\"60\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<rect x=\"15\" y=\"25\" width=\"60\" height=\"60\" fill=\"#fef9c3\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"75\" y=\"85\" width=\"90\" height=\"50\" fill=\"#dcfce7\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += PT.text(45, 55, String(a * a), { fs: 12 }) + PT.text(120, 110, String(b * b), { fs: 12 });\n  const figure = PT.svg(190, 150, body);\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_119":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4);\n  const b = randInt(5, 8);\n  const d = a - b;\n  const corr = `$2x${d}$`;\n  const ds = [`$${d - 6}$`, `$${b + a}$`, `$-2x${d}$`, `$-2x+${b - a}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$-${a}<x<${b}$일 때, $\\\\sqrt{(x+${a})^{2}}-\\\\sqrt{(x-${b})^{2}}$을 간단히 한 식으로 옳은 것을 고르시오.`;\n  const solution = `$(x+${a})-(${b}-x)=2x${d}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_120":"return (function() {\n  const _l_res = (function() {\n  const lo = randInt(2, 3);\n  const hi = lo + 3;\n                                                                                \n  const minX = Math.floor((lo * lo - 1) / 2) + 1;\n  const maxX = Math.floor((hi * hi - 1) / 2);\n  const ans = maxX - minX + 1;\n  const stem = `$${lo}<\\\\sqrt{2x+1}\\\\le ${hi}$를 만족시키는 자연수 $x$의 개수를 구하시오.`;\n  const solution = `$${lo * lo}<2x+1\\\\le ${hi * hi}$에서 $${minX}\\\\le x\\\\le ${maxX}$이므로 자연수 $x$는 $${ans}$개이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_121":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4);\n  const b = a + randInt(1, 2);\n  const h = 3;\n                                                                                                                     \n  const vol = b * b + a * b + a * a;\n  const ds = [vol - 6, vol - 3, vol - 1, vol + 2].map(v => `$${v}\\\\,\\\\mathrm{cm}^{3}$`);\n  const { choices, answer } = makeChoices(`$${vol}\\\\,\\\\mathrm{cm}^{3}$`, ds);\n  const stem = `그림과 같은 사각뿔대(밑면 넓이 $${b * b}\\\\,\\\\mathrm{cm}^{2}$, 윗면 넓이 $${a * a}\\\\,\\\\mathrm{cm}^{2}$, 높이 $${h}\\\\,\\\\mathrm{cm}$)의 부피를 고르시오.`;\n  const solution = `각뿔대의 부피는 $\\\\dfrac{1}{3}\\\\times ${h}\\\\times(${b * b}+\\\\sqrt{${b * b}\\\\times ${a * a}}+${a * a})=${vol}\\\\,\\\\mathrm{cm}^{3}$이다.`;\n  let body = `<polygon points=\"50,35 110,35 135,100 25,100\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.text(80, 22, `윗면 ${a * a} cm²`, { fs: 11 }) + PT.text(80, 115, `밑면 ${b * b} cm²`, { fs: 11 }) + PT.text(155, 68, `높이 ${h} cm`, { fs: 11 });\n  const figure = PT.svg(195, 130, body);\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_122":"return (function() {\n  const _l_res = (function() {\n  const ans = 3;\n  const stem = `다음 문장 중 틀린 것은 모두 몇 개인지 구하시오. ① $0.49$의 제곱근은 $0.7$이다. ② $(-4)^{2}$의 제곱근은 $\\\\pm 4$이다. ③ $-\\\\left(-\\\\dfrac{1}{5}\\\\right)^{2}$의 음의 제곱근은 $-\\\\dfrac{1}{5}$이다. ④ $1.\\\\dot{7}$의 제곱근은 $\\\\pm\\\\dfrac{4}{3}$이다. ⑤ $\\\\sqrt{196}$의 양의 제곱근은 $14$이다.`;\n  const solution = `①($\\\\pm 0.7$), ③(음수의 제곱근 없음), ⑤($\\\\sqrt{14}$)의 $3$개가 틀렸다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_123":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(4, 8);\n                                                                                       \n                                                                      \n  const c1 = 2 * k, c2 = 3 * k;\n  const ds = [k - 2, k - 1, k + 1, k + 2].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${k}$`, ds);\n  const stem = `한 변의 길이가 각각 $${c1}\\\\sqrt{3}\\\\,\\\\mathrm{cm}$, $${c2}\\\\sqrt{3}\\\\,\\\\mathrm{cm}$인 두 정사각형 모양의 종이를 그림과 같이 오려 붙여 두 정사각형의 넓이의 합과 같은 넓이의 정사각형을 새로 만들었다. 새로 만든 정사각형의 한 변의 길이가 $a\\\\sqrt{39}\\\\,\\\\mathrm{cm}$일 때, $a$의 값을 고르시오.`;\n  const solution = `넓이의 합은 $(${c1}\\\\sqrt{3})^{2}+(${c2}\\\\sqrt{3})^{2}=39\\\\times ${k}^{2}$이므로 한 변의 길이는 $${k}\\\\sqrt{39}\\\\,\\\\mathrm{cm}$, 즉 $a=${k}$이다.`;\n  let body = `<rect x=\"20\" y=\"55\" width=\"40\" height=\"40\" fill=\"#fef9c3\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"75\" y=\"35\" width=\"60\" height=\"60\" fill=\"#dcfce7\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += PT.text(40, 108, `${c1}√3 cm`, { fs: 10 }) + PT.text(105, 108, `${c2}√3 cm`, { fs: 10 });\n  const figure = PT.svg(160, 125, body);\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_124":"return (function() {\n  const _l_res = (function() {\n  const num = randInt(2, 4);\n  const den = num + 1;\n                                                                                                       \n  const ans = 2 * num;\n  const stem = `$0<a<1$이고 $a=\\\\dfrac{${num}}{${den}}$일 때, $${den}\\\\left\\\\{\\\\left(a+\\\\dfrac{1}{a}\\\\right)-\\\\left|a-\\\\dfrac{1}{a}\\\\right|\\\\right\\\\}$의 값을 구하시오.`;\n  const solution = `$a-\\\\dfrac{1}{a}<0$이므로 식은 $${den}\\\\times 2a=2\\\\times ${num}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_125":"return (function() {\n  const _l_res = (function() {\n  const lo = pick([30, 50, 70]);\n  const hi = pick([180, 200, 250]);\n  let cnt = 0;\n  for (let k = 1; 2 * k * k <= hi; k++) if (2 * k * k >= lo) cnt++;\n  const stem = `$${lo}\\\\le n\\\\le ${hi}$일 때, $\\\\sqrt{2n}$이 자연수가 되도록 하는 자연수 $n$의 개수를 구하시오.`;\n  const solution = `$n=2k^{2}$ 꼴인 자연수 $n$의 개수는 $${cnt}$개이다.`;\n  return { stem, choices: [], answer: String(cnt), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_126":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n                           \n  const stem = `다음 그림에서 수직선 위의 구간 $[0, 1]$을 $5$등분 한 점 중 $0$에서 오른쪽으로 $${k}$번째에 위치한 점 $B$가 나타내는 수의 $5$배를 구하시오.`;\n  const solution = `점 $B$가 나타내는 수는 $\\\\dfrac{${k}}{5}$이므로 $5$배는 $${k}$이다.`;\n  const figure = PT.drawNumberLine({ min: 0, max: 1, points: [{ x: k / 5, label: 'B' }] });\n  return { stem, choices: [], answer: String(k), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_127":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4);\n                                               \n  const minX = Math.ceil((k * k) / 3);\n  const maxX = ((k + 1) * (k + 1)) % 3 === 0 ? ((k + 1) * (k + 1)) / 3 - 1 : Math.floor(((k + 1) * (k + 1)) / 3);\n  const ans = maxX - minX + 1;\n  const stem = `$\\\\sqrt{3x}$의 정수 부분이 $${k}$인 자연수 $x$의 개수를 구하시오.`;\n  const solution = `$${k * k}\\\\le 3x<${(k + 1) * (k + 1)}$이므로 자연수 $x$는 $${minX}$부터 $${maxX}$까지 $${ans}$개이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_128":"return (function() {\n  const _l_res = (function() {\n  const s = randInt(2, 4);\n  const a = -randInt(3, 5);\n  const b = a + s;\n                                                 \n  const stem = `그림에서 한 변의 길이가 $${s}$인 정사각형 $ABCD$의 대각선에 대하여 $\\\\overline{AC}=\\\\overline{AP}$, $\\\\overline{BD}=\\\\overline{BQ}$이다. $A$의 좌표가 $${a}$이고 $P$의 좌표가 $${a}+${s}\\\\sqrt{2}$일 때, $Q$의 좌표가 $${b}-k\\\\sqrt{2}$이다. $k$의 값을 구하시오.`;\n  const solution = `정사각형의 대각선의 길이가 $${s}\\\\sqrt{2}$이므로 $Q$의 좌표는 $${b}-${s}\\\\sqrt{2}$, 즉 $k=${s}$이다.`;\n  const figure = PT.drawNumberLine({ min: a - 3, max: b + 3, points: [{ x: b - s * Math.SQRT2, label: 'Q' }, { x: a, label: 'A', col: '#111' }, { x: b, label: 'B', col: '#111' }, { x: a + s * Math.SQRT2, label: 'P' }] });\n  return { stem, choices: [], answer: String(s), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_129":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n  const ab = 12 * k * k;\n                                                                                                         \n  const c = 4 * k;\n  const stem = `$a>0$, $b>0$이고 $ab=${ab}$일 때, $a\\\\sqrt{\\\\dfrac{32b}{a}}-b\\\\sqrt{\\\\dfrac{8a}{b}}=c\\\\sqrt{6}$이다. $c$의 값을 구하시오.`;\n  const solution = `$4\\\\sqrt{2ab}-2\\\\sqrt{2ab}=2\\\\sqrt{2ab}=${c}\\\\sqrt{6}$이므로 $c=${c}$이다.`;\n  return { stem, choices: [], answer: String(c), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_130":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n  const d = k * k;\n  const stem = `다음 그림에서 정사각형 $A$, $B$, $C$, $D$의 넓이는 각각 $${8 * d}$, $${4 * d}$, $${2 * d}$, $${d}$이다. 정사각형 $D$의 한 변의 길이를 구하시오.`;\n  const solution = `정사각형 $D$의 넓이가 $${d}$이므로 한 변의 길이는 $\\\\sqrt{${d}}=${k}$이다.`;\n  let body = `<rect x=\"15\" y=\"15\" width=\"75\" height=\"75\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"90\" y=\"37\" width=\"53\" height=\"53\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"143\" y=\"53\" width=\"37\" height=\"37\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"180\" y=\"64\" width=\"26\" height=\"26\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += PT.text(52, 52, `${8 * d}`, { fs: 12 }) + PT.text(116, 64, `${4 * d}`, { fs: 11 }) + PT.text(161, 72, `${2 * d}`, { fs: 10 }) + PT.text(193, 77, `${d}`, { fs: 10 });\n  const figure = PT.svg(225, 105, body);\n  return { stem, choices: [], answer: String(k), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_131":"return (function() {\n  const _l_res = (function() {\n                                                           \n                                                                                     \n                                \n  const ans = 11;\n  const stem = `다음 식을 간단히 하였을 때, $\\\\sqrt{3}$과 $\\\\sqrt{6}$의 계수의 합에 $3$을 곱한 값을 구하시오. $\\\\dfrac{\\\\sqrt{3}}{2}(6-4\\\\sqrt{2})+\\\\dfrac{12-2\\\\sqrt{8}}{\\\\sqrt{3}}$`;\n  const solution = `식을 정리하면 $7\\\\sqrt{3}-\\\\dfrac{10}{3}\\\\sqrt{6}$이므로 계수의 합에 $3$을 곱하면 $3\\\\times\\\\left(7-\\\\dfrac{10}{3}\\\\right)=11$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_132":"return (function() {\n  const _l_res = (function() {\n  const p = pick([10, 11, 13, 14, 15]);\n                                                                                 \n  const ans = 1;\n  const stem = `$3+\\\\sqrt{${p}}$의 소수 부분을 $a$, $6-\\\\sqrt{${p}}$의 소수 부분을 $b$라 할 때, $a+b$의 값을 구하시오.`;\n  const solution = `$3<\\\\sqrt{${p}}<4$이므로 $a=\\\\sqrt{${p}}-3$, $b=4-\\\\sqrt{${p}}$이다.\\n따라서 $a+b=1$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_133":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(5, 9);\n                                                 \n  const ds = [k - 2, k - 1, k + 1, k + 2].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${k}$`, ds);\n  const stem = `$\\\\sqrt{5}$의 소수 부분을 $a$라 할 때, $\\\\sqrt{${5 * k * k}}$을 $a$를 사용하여 나타내면 $ka+${2 * k}$이다. $k$의 값을 고르시오.`;\n  const solution = `$\\\\sqrt{5}=2+a$이므로 $\\\\sqrt{${5 * k * k}}=${k}\\\\sqrt{5}=${k}(a+2)=${k}a+${2 * k}$이다.\\n따라서 $k=${k}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_134":"return (function() {\n  const _l_res = (function() {\n  const cfg = pick([\n    { R: 5, r: 4, h: 8, a: 128 },                                         \n    { R: 10, r: 8, h: 16, a: 1024 },\n    { R: 5, r: 3, h: 9, a: 81 }                               \n  ]);\n  const stem = `다음 그림과 같이 반지름이 $${cfg.R}\\\\,\\\\mathrm{cm}$인 구에 내접하고 밑면의 반지름이 $${cfg.r}\\\\,\\\\mathrm{cm}$인 원뿔을 자른다. 원뿔의 부피가 $\\\\dfrac{a\\\\pi}{3}\\\\,\\\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오. (단, 원뿔의 높이는 구의 반지름보다 크다.)`;\n  const solution = `원뿔의 높이는 $${cfg.R}+\\\\sqrt{${cfg.R}^{2}-${cfg.r}^{2}}=${cfg.h}\\\\,\\\\mathrm{cm}$이므로 부피는 $\\\\dfrac{1}{3}\\\\pi\\\\times ${cfg.r}^{2}\\\\times ${cfg.h}=\\\\dfrac{${cfg.a}\\\\pi}{3}\\\\,\\\\mathrm{cm}^{3}$이다.`;\n  let body = `<circle cx=\"90\" cy=\"70\" r=\"55\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<polygon points=\"90,15 50,105 130,105\" fill=\"rgba(37,99,235,0.12)\" stroke=\"#2563eb\" stroke-width=\"1.3\"/>`;\n  body += PT.line(90, 15, 90, 105, { sw: 1, dash: '3,3' });\n  body += PT.text(98, 68, 'O', { fs: 11 }) + PT.text(110, 118, `${cfg.r} cm`, { fs: 11 });\n  const figure = PT.svg(180, 135, body);\n  return { stem, choices: [], answer: String(cfg.a), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_135":"return (function() {\n  const _l_res = (function() {\n  const s = pick([6, 8, 10, 12]);\n                                   \n  const ans = 7 * s;\n  const stem = `다음 그림은 한 변의 길이가 $${s}$인 정사각형 안에 각 변의 중점을 연결한 정사각형을 차례로 그린 것이다. 색칠한 도형의 둘레의 길이가 $a+b\\\\sqrt{2}$일 때, $a+b$의 값을 구하시오.`;\n  const solution = `각 단계의 정사각형 둘레의 합에서 색칠한 도형의 둘레는 $${4 * s}+${3 * s}\\\\sqrt{2}$이므로 $a+b=${ans}$이다.`;\n  let body = `<rect x=\"25\" y=\"25\" width=\"100\" height=\"100\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<polygon points=\"75,25 125,75 75,125 25,75\" fill=\"rgba(37,99,235,0.12)\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"50\" y=\"50\" width=\"50\" height=\"50\" fill=\"white\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += PT.text(75, 138, `${s} cm`, { fs: 11 });\n  const figure = PT.svg(150, 150, body);\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_136":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4);\n  const b = a + 1;\n  const tot = a + b;\n                                                                                    \n  const stem = `한 변의 길이가 $${tot}\\\\,\\\\mathrm{m}$인 정사각형 모양의 집 평면도를 그림과 같이 네 방으로 나누었다. 방 $A$와 방 $B$는 각각 정사각형이고 넓이는 각각 $${a * a}\\\\,\\\\mathrm{m}^{2}$, $${b * b}\\\\,\\\\mathrm{m}^{2}$이다. 욕실의 세로의 길이를 구하시오.`;\n  const solution = `방 $A$의 한 변의 길이가 $${a}\\\\,\\\\mathrm{m}$, 방 $B$의 한 변의 길이가 $${b}\\\\,\\\\mathrm{m}$이므로 욕실의 세로의 길이는 $${tot}-${b}=${a}\\\\,\\\\mathrm{m}$이다.`;\n  let body = `<rect x=\"20\" y=\"20\" width=\"110\" height=\"110\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.line(83, 20, 83, 130, { sw: 1.2 }) + PT.line(20, 83, 130, 83, { sw: 1.2 });\n  body += PT.text(51, 51, `방 B (${b * b})`, { fs: 10 }) + PT.text(106, 51, '주방', { fs: 10 }) + PT.text(51, 106, '욕실', { fs: 10 }) + PT.text(106, 106, `방 A (${a * a})`, { fs: 10 });\n  const figure = PT.svg(155, 150, body);\n  return { stem, choices: [], answer: String(a), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_137":"return (function() {\n  const _l_res = (function() {\n  const c1 = randInt(2, 4);\n  const c2 = randInt(4, 6);\n  const c3 = randInt(7, 9);\n                                                                                                \n                                                                  \n  const p = c1 - c2 - c3;\n  const stem = `$(a, b)$는 두 수 $a$와 $b$ 중 작은 값을 나타낸다. 다음 식을 $p+\\\\sqrt{3}+\\\\sqrt{5}$ 꼴로 나타낼 때 정수 $p$의 값을 구하시오. $(${c1 + 4}, ${c1}+\\\\sqrt{3})-(${c2}-\\\\sqrt{2}, ${c2}-\\\\sqrt{5})-(${c3}, ${c3 + 1}+\\\\sqrt{2})$`;\n  const solution = `$(${c1 + 4}, ${c1}+\\\\sqrt{3})=${c1}+\\\\sqrt{3}$, $(${c2}-\\\\sqrt{2}, ${c2}-\\\\sqrt{5})=${c2}-\\\\sqrt{5}$, $(${c3}, ${c3 + 1}+\\\\sqrt{2})=${c3}$이므로\\n$(${c1}+\\\\sqrt{3})-(${c2}-\\\\sqrt{5})-${c3}=${p}+\\\\sqrt{3}+\\\\sqrt{5}$이다. 따라서 $p=${p}$이다.`;\n  return { stem, choices: [], answer: String(p), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_138":"return (function() {\n  const _l_res = (function() {\n  const irr = pick([11, 13, 17, 19, 23]);\n  const r1 = pick([2, 3, 4, 5]);\n  const r2 = pick([6, 7, 8, 9]);\n  const corr = `$\\\\sqrt{${irr}}$`;\n  const ds = [\n    `$\\\\sqrt{0.0${r1 * r1}}$`,\n    `$-\\\\sqrt{${r2 * r2}}$`,\n    `$0.\\\\dot{${pick([1, 2, 4, 5, 7])}}$`,\n    `$-\\\\dfrac{1}{${pick([9, 16, 25])}}$`\n  ];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 중 무리수인 것을 고르시오.`;\n  const solution = `$\\\\sqrt{${irr}}$은 근호 안의 수가 제곱수가 아니므로 순환하지 않는 무한소수, 즉 무리수이다.\\n나머지는 모두 유리수이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_139":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(0, 2);                           \n  const dx = pick([1, 2, 3]);\n  const dy = pick([1, 2]);\n  const r2 = dx * dx + dy * dy;\n                                                      \n  const ans = 2 * c;\n  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].filter(v => v !== ans);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds.map(v => `$${v}$`));\n  const stem = `다음 그림과 같이 한 눈금의 길이가 $1$인 모눈종이 위에 수직선과 직각삼각형 $ABC$를 그리고, 점 $A$를 중심으로 하고 $\\\\overline{AC}$를 반지름으로 하는 원을 그렸다. 원과 수직선이 만나는 점 $P$에 대응하는 수를 $a$, 점 $Q$에 대응하는 수를 $b$라고 할 때, $a+b$의 값을 고르시오.`;\n  const solution = `$\\\\overline{AC}=\\\\sqrt{${dx}^{2}+${dy}^{2}}=\\\\sqrt{${r2}}$이므로 $a=${c}-\\\\sqrt{${r2}}$, $b=${c}+\\\\sqrt{${r2}}$이다.\\n따라서 $a+b=${ans}$이다.`;\n                                                                   \n  const min = c - 4, max = c + 4;\n  const w = 320, h = 150, pad = 25, y0 = 110;\n  const sc = (w - 2 * pad) / (max - min);\n  const tx = v => pad + (v - min) * sc;\n  const ty = v => y0 - v * sc;\n  let body = '';\n  for (let x = min; x <= max; x++) body += PT.line(tx(x), ty(3), tx(x), ty(-1), { sw: 0.5, col: '#e2e8f0' });\n  for (let y = -1; y <= 3; y++) body += PT.line(tx(min), ty(y), tx(max), ty(y), { sw: 0.5, col: '#e2e8f0' });\n  body += PT.line(pad - 10, y0, w - pad + 10, y0, { sw: 1.4 });\n  for (let x = min; x <= max; x++) {\n    body += PT.line(tx(x), y0 - 3, tx(x), y0 + 3, { sw: 1 });\n    body += PT.text(tx(x), y0 + 14, String(x), { fs: 10 });\n  }\n  const Ax = tx(c), Ay = ty(0), Bx = tx(c + dx), By = ty(0), Cx = tx(c + dx), Cy = ty(dy);\n  body += `<polygon points=\"${Ax.toFixed(1)},${Ay.toFixed(1)} ${Bx.toFixed(1)},${By.toFixed(1)} ${Cx.toFixed(1)},${Cy.toFixed(1)}\" fill=\"rgba(37,99,235,0.12)\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  const rPx = Math.sqrt(r2) * sc;\n  body += `<circle cx=\"${Ax.toFixed(1)}\" cy=\"${Ay.toFixed(1)}\" r=\"${rPx.toFixed(1)}\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.1\" stroke-dasharray=\"3,3\"/>`;\n  const pVal = c - Math.sqrt(r2), qVal = c + Math.sqrt(r2);\n  body += PT.dot(tx(pVal), y0, 3.5, '#dc2626') + PT.text(tx(pVal), y0 - 12, 'P', { fs: 12, col: '#dc2626' });\n  body += PT.dot(tx(qVal), y0, 3.5, '#dc2626') + PT.text(tx(qVal), y0 - 12, 'Q', { fs: 12, col: '#dc2626' });\n  body += PT.text(Ax - 8, Ay + 10, 'A', { fs: 11 }) + PT.text(Bx + 8, By + 10, 'B', { fs: 11 }) + PT.text(Cx + 8, Cy - 8, 'C', { fs: 11 });\n  const figure = PT.svg(w, h, body);\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_140":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(-2, 1);\n  const n = pick([5, 6, 7, 10, 11, 13]);\n  const val = k + Math.sqrt(n);\n  const fl = Math.floor(val);                       \n                                                               \n  const labels = ['A', 'B', 'C', 'D', 'E'];\n  const startMin = Math.min(0, fl - 1);\n  const idx = fl - startMin;\n                                                            \n  const cfg = pick([\n    { k: -1, n: 10, fl: 2, label: 'C' },\n    { k: -1, n: 6, fl: 1, label: 'B' },\n    { k: 1, n: 7, fl: 3, label: 'D' },\n    { k: -2, n: 11, fl: 1, label: 'B' },\n    { k: 1, n: 13, fl: 4, label: 'E' }\n  ]);\n  const corr = `$${cfg.label}$`;\n  const ds = labels.filter(l => l !== cfg.label).map(l => `$${l}$`);\n  const { choices, answer } = makeChoices(corr, ds);\n  const expr = cfg.k < 0 ? `${cfg.k}+\\\\sqrt{${cfg.n}}` : `${cfg.k}+\\\\sqrt{${cfg.n}}`;\n  const stem = `다음 수직선에서 $${expr}$에 대응하는 점이 있는 구간을 고르시오.`;\n  const lo = Math.floor(Math.sqrt(cfg.n)), hi = lo + 1;\n  const solution = `$${lo}<\\\\sqrt{${cfg.n}}<${hi}$이므로 $${cfg.fl}<${expr}<${cfg.fl + 1}$이다.\\n따라서 대응하는 점이 있는 구간은 $${cfg.label}$이다.`;\n  const w = 300, h = 75, pad = 25, y = 45;\n  const sc = (w - 2 * pad) / 5;\n  let body = PT.line(pad - 10, y, w - pad + 10, y, { sw: 1.4 });\n  for (let v = 0; v <= 5; v++) {\n    const x = pad + v * sc;\n    body += PT.line(x, y - 4, x, y + 4, { sw: 1.2 });\n    body += PT.text(x, y + 16, String(v), { fs: 11 });\n    if (v < 5) body += PT.text(x + sc / 2, y - 16, labels[v], { fs: 12, col: '#2563eb' });\n  }\n  const figure = PT.svg(w, h, body);\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_141":"return (function() {\n  const _l_res = (function() {\n  const k = pick([2, 3, 4, 5]);\n  const n = k * k * k * k;                                           \n  const ok = `$\\\\sqrt{${n}}$의 음의 제곱근은 $-${k}$이다.`;\n  const w1 = `$-${k}$는 $-${k * k}$의 제곱근이다.`;\n  const w2 = `제곱근 $7$과 $7$의 제곱근은 서로 같다.`;\n  const w3 = `제곱하여 $0.9$가 되는 수는 없다.`;\n  const w4 = `음이 아닌 모든 실수의 제곱근은 $2$개이다.`;\n  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);\n  const stem = `다음 중 옳은 것을 고르시오.`;\n  const solution = `$\\\\sqrt{${n}}=${k * k}$이므로 ${k * k}의 음의 제곱근은 $-${k}$이다.\\n따라서 옳은 것은 ${answer}이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_142":"return (function() {\n  const _l_res = (function() {\n  const r = randInt(2, 6);\n  const d = 2 * r;\n  const stem = `다음 그림과 같이 수직선 위의 점 $O$에 대하여 지름 $OA$의 길이가 $${d}$인 원을 수직선 위를 따라 시계 방향으로 굴렸을 때, 점 $A$가 수직선과 처음으로 만나는 점에 대응하는 수를 $a\\\\pi$라고 하자. $a$의 값을 구하시오.`;\n  const solution = `지름이 $${d}$인 원의 둘레의 길이는 $${d}\\\\pi$이고, 점 $A$는 반 바퀴 구른 후 수직선과 처음으로 만나므로 대응하는 수는 $${r}\\\\pi$이다.\\n따라서 $a=${r}$이다.`;\n  let body = PT.line(20, 95, 270, 95, { sw: 1.4 });\n  body += `<circle cx=\"70\" cy=\"65\" r=\"30\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.dot(70, 95, 3, '#dc2626') + PT.text(70, 108, 'O(0)', { fs: 11 });\n  body += PT.dot(70, 35, 3, '#2563eb') + PT.text(70, 23, 'A', { fs: 12, col: '#2563eb' });\n  body += PT.line(70, 35, 70, 95, { sw: 1, dash: '3,3' });\n  const figure = PT.svg(290, 125, body);\n  return { stem, choices: [], answer: String(r), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_143":"return (function() {\n  const _l_res = (function() {\n  const irrCnt = pick([2, 3]);\n  const poolRat = [`$\\\\sqrt{0.04}$`, `$\\\\sqrt{0.\\\\dot{1}}$`, `$0.454545\\\\cdots$`, `$-\\\\sqrt{9}$`, `$\\\\dfrac{5}{7}$`];\n  const poolIrr = [`$-\\\\sqrt{5}$`, `$\\\\pi$`, `$\\\\sqrt{11}$`, `$1+\\\\sqrt{2}$`];\n  const chosen = shuffle(poolRat).slice(0, 5 - irrCnt).concat(shuffle(poolIrr).slice(0, irrCnt));\n  const listStr = shuffle(chosen).join(', ');\n  const stem = `다음 수 중에서 무리수의 개수를 구하시오. ${listStr}`;\n  const solution = `근호가 없어지거나 순환소수인 수는 유리수이고, 순환하지 않는 무한소수만 무리수이므로 무리수는 $${irrCnt}$개이다.`;\n  return { stem, choices: [], answer: String(irrCnt), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_144":"return (function() {\n  const _l_res = (function() {\n  const cfg = pick([\n    { expr: '5-\\\\sqrt{6}', fl: 2, label: '④' },\n    { expr: '5-\\\\sqrt{10}', fl: 1, label: '③' },\n    { expr: '4-\\\\sqrt{3}', fl: 2, label: '④' },\n    { expr: '3-\\\\sqrt{5}', fl: 0, label: '②' }\n  ]);\n  const marks = ['①', '②', '③', '④', '⑤'];\n  const corr = cfg.label;\n  const ds = marks.filter(m => m !== corr);\n                                                                                        \n  const choices = marks;\n  const answer = corr;\n  const stem = `다음 수직선에서 $${cfg.expr}$에 대응하는 점이 존재하는 구간을 고르시오.`;\n  const solution = `$${cfg.fl}<${cfg.expr}<${cfg.fl + 1}$이므로 대응하는 점이 존재하는 구간은 ${corr}이다.`;\n  const w = 300, h = 75, pad = 25, y = 45;\n  const sc = (w - 2 * pad) / 5;\n  let body = PT.line(pad - 10, y, w - pad + 10, y, { sw: 1.4 });\n  for (let v = -1; v <= 4; v++) {\n    const x = pad + (v + 1) * sc;\n    body += PT.line(x, y - 4, x, y + 4, { sw: 1.2 });\n    body += PT.text(x, y + 16, String(v), { fs: 11 });\n    if (v < 4) body += PT.text(x + sc / 2, y - 16, marks[v + 1], { fs: 12, col: '#2563eb' });\n  }\n  const figure = PT.svg(w, h, body);\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_145":"return (function() {\n  const _l_res = (function() {\n  const ans = 2;\n  const stem = `다음 $<$보기$>$에서 옳은 것의 개수를 구하시오. $<$보기$>$ ㄱ. 순환하지 않는 무한소수는 유리수이다. ㄴ. 무리수에는 양수와 음수가 모두 존재한다. ㄷ. 실수 중에서 유리수가 아닌 수는 모두 무리수이다. ㄹ. 근호를 사용하여 나타낸 수는 모두 무리수이다.`;\n  const solution = `ㄱ. 순환하지 않는 무한소수는 무리수이다. (거짓)\\nㄴ, ㄷ은 옳다.\\nㄹ. $\\\\sqrt{4}=2$처럼 유리수인 것도 있다. (거짓)\\n따라서 옳은 것은 $2$개이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_146":"return (function() {\n  const _l_res = (function() {\n  const N = pick([30, 40, 50, 60, 80]);\n  const rat = Math.floor(Math.sqrt(N));\n  const ans = N - rat;\n  const ds = [ans - 3, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `$x$는 $${N}$ 이하의 자연수이고 $\\\\sqrt{x}$는 무리수일 때, $x$의 개수를 고르시오.`;\n  const solution = `$1$부터 $${N}$까지의 자연수 중 제곱수는 $1^{2}, 2^{2}, \\\\cdots, ${rat}^{2}$으로 $${rat}$개이다.\\n따라서 $\\\\sqrt{x}$가 무리수인 $x$의 개수는 $${N}-${rat}=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_147":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n  const area1 = 20 * k * k;\n  const area2 = 60 * k * k;\n                                                                                                           \n  const a = 20 * k * k;\n  const stem = `다음 그림과 같이 넓이가 $${area1}\\\\,\\\\mathrm{m}^{2}$, $${area2}\\\\,\\\\mathrm{m}^{2}$인 두 정사각형 모양의 밭에 이웃한 직사각형 모양의 화단의 넓이가 $a\\\\sqrt{3}\\\\,\\\\mathrm{m}^{2}$일 때, 유리수 $a$의 값을 구하시오.`;\n  const solution = `두 정사각형의 한 변의 길이는 각각 $\\\\sqrt{${area1}}=${2 * k}\\\\sqrt{5}$, $\\\\sqrt{${area2}}=${2 * k}\\\\sqrt{15}$이다.\\n화단의 넓이는 $${2 * k}\\\\sqrt{5}\\\\times ${2 * k}\\\\sqrt{15}=${a}\\\\sqrt{3}$이므로 $a=${a}$이다.`;\n  let body = `<rect x=\"20\" y=\"70\" width=\"50\" height=\"50\" fill=\"#dcfce7\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<rect x=\"70\" y=\"30\" width=\"90\" height=\"90\" fill=\"#dcfce7\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<rect x=\"20\" y=\"20\" width=\"50\" height=\"50\" fill=\"#fef9c3\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.text(45, 95, `${area1} m²`, { fs: 11 }) + PT.text(115, 75, `${area2} m²`, { fs: 11 }) + PT.text(45, 45, '화단', { fs: 11 });\n  const figure = PT.svg(180, 135, body);\n  return { stem, choices: [], answer: String(a), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_148":"return (function() {\n  const _l_res = (function() {\n  const p = pick([29, 31, 38, 41, 43]);\n  const corr = `$\\\\sqrt{${p}}$`;\n  const ds = [`$\\\\sqrt{0.09}$`, `$\\\\sqrt{0.\\\\dot{1}}$`, `$3.14$`, `$-\\\\sqrt{81}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 중 무리수인 것을 고르시오.`;\n  const solution = `$\\\\sqrt{${p}}$은 근호 안이 제곱수가 아니므로 무리수이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_149":"return (function() {\n  const _l_res = (function() {\n  const ans = 3;\n  const stem = `다음 중 옳은 것의 개수를 구하시오. ㄱ. 모든 무한소수는 무리수이다. ㄴ. 모든 순환소수는 유리수이다. ㄷ. 유리수와 무리수를 통틀어 실수라고 한다. ㄹ. 유리수이면서 동시에 무리수인 수가 있다. ㅁ. $\\\\dfrac{a}{b}$ ($a$, $b$는 정수, $b\\\\neq 0$)의 꼴로 나타낼 수 없는 수는 무리수이다.`;\n  const solution = `ㄴ, ㄷ, ㅁ이 옳고, ㄱ(순환소수는 유리수)과 ㄹ(공통 원소 없음)은 틀렸다.\\n따라서 옳은 것은 $3$개이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_150":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(-1, 2);\n  const dx = pick([1, 2]);\n  const dy = pick([1, 2]);\n  const b = dx * dx + dy * dy;\n  const ans = a + b;\n  const stem = `다음 그림에서 모눈 한 칸은 한 변의 길이가 $1$인 정사각형이고 $\\\\overline{AB}=\\\\overline{AP}$이다. 점 $P$에 대응하는 수가 $a+\\\\sqrt{b}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  const solution = `점 $A(${a})$를 중심으로 반지름이 $\\\\sqrt{${dx}^{2}+${dy}^{2}}=\\\\sqrt{${b}}$인 호를 오른쪽으로 그렸으므로 $P$에 대응하는 수는 $${a}+\\\\sqrt{${b}}$이다.\\n따라서 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;\n  const figure = PT.drawNumberLine({ min: a - 2, max: a + 4, points: [{ x: a, label: 'A', col: '#111' }, { x: a + Math.sqrt(b), label: 'P' }] });\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_151":"return (function() {\n  const _l_res = (function() {\n  const c1 = randInt(2, 5);\n  const p1 = pick([3, 5, 7]);\n  const a = c1 * c1 * p1;\n  const b = randInt(3, 7);\n  const n2 = b * b * 6;\n  const ans = a + b;\n  const stem = `$${c1}\\\\sqrt{${p1}}=\\\\sqrt{a}$, $\\\\sqrt{${n2}}=b\\\\sqrt{6}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  const solution = `$${c1}\\\\sqrt{${p1}}=\\\\sqrt{${a}}$이므로 $a=${a}$이고, $\\\\sqrt{${n2}}=${b}\\\\sqrt{6}$이므로 $b=${b}$이다.\\n따라서 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_152":"return (function() {\n  const _l_res = (function() {\n                                                                                                 \n  const k = pick([2, 3, 5]);\n  const aNum = 1, aDen = 6;\n  const bNum = 1, bDen = 10;\n  const corr = `$\\\\dfrac{4}{15}$`;\n  const ds = [`$\\\\dfrac{1}{6}$`, `$\\\\dfrac{1}{5}$`, `$\\\\dfrac{1}{3}$`, `$\\\\dfrac{2}{5}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$\\\\dfrac{\\\\sqrt{3}}{3\\\\sqrt{2}}=a\\\\sqrt{6}$, $\\\\dfrac{\\\\sqrt{7}}{\\\\sqrt{20}}=b\\\\sqrt{35}$일 때, $a+b$의 값을 고르시오. (단, $a$, $b$는 유리수)`;\n  const solution = `$a=\\\\dfrac{1}{6}$, $b=\\\\dfrac{1}{10}$이므로 $a+b=\\\\dfrac{1}{6}+\\\\dfrac{1}{10}=\\\\dfrac{4}{15}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_153":"return (function() {\n  const _l_res = (function() {\n  const p = pick([2, 3, 5]);\n  const q = pick([6, 7, 10]);\n  const r = pick([11, 13, 15]);\n  const corr = `$\\\\sqrt{${p}}$, $-\\\\sqrt{${q}}$, $\\\\sqrt{${r}}$`;\n  const ds = [\n    `$\\\\sqrt{0}$, $\\\\sqrt{3}$, $\\\\sqrt{16}$`,\n    `$\\\\sqrt{\\\\dfrac{1}{3}}$, $\\\\sqrt{7}$, $\\\\sqrt{36}$`,\n    `$-\\\\sqrt{25}$, $\\\\sqrt{10}$, $\\\\pi$`,\n    `$\\\\sqrt{\\\\dfrac{1}{64}}$, $\\\\sqrt{15}$, $3\\\\pi$`\n  ];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 중 무리수만으로 이루어진 것을 고르시오.`;\n  const solution = `$\\\\sqrt{${p}}$, $-\\\\sqrt{${q}}$, $\\\\sqrt{${r}}$은 모두 무리수이고 나머지 보기에는 $\\\\sqrt{0}$, $\\\\sqrt{36}$, $-\\\\sqrt{25}$, $\\\\sqrt{\\\\dfrac{1}{64}}$ 등 유리수가 포함되어 있다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_154":"return (function() {\n  const _l_res = (function() {\n  const ans = 2;\n  const stem = `다음 보기 중 옳은 것의 개수를 구하시오. ㄱ. 수직선은 무리수에 대응하는 점들로 완전히 채워진다. ㄴ. 수직선 위에 나타낼 수 없는 무리수가 있다. ㄷ. 수직선은 유리수에 대응하는 점들로 완전히 채울 수 없다. ㄹ. 서로 다른 두 실수 사이에는 무수히 많은 실수가 있다.`;\n  const solution = `ㄷ, ㄹ이 옳고, ㄱ(실수 전체로 채워짐)과 ㄴ(모든 무리수는 수직선 위에 나타낼 수 있음)은 옳지 않다.\\n따라서 옳은 것은 $2$개이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_155":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(2, 5);\n                                                                                   \n  const corr = `$${frac(2 * c, 25)}$`;\n  const ds = [`$${frac(c, 25)}$`, `$${frac(2 * c, 15)}$`, `$${frac(c, 5)}$`, `$${frac(4, 25)}$`].filter(x => x !== corr);\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$a$, $b$가 유리수이고 $\\\\dfrac{${c}\\\\sqrt{2}}{\\\\sqrt{5}}=a\\\\sqrt{10}$, $\\\\dfrac{4}{\\\\sqrt{20}}=b\\\\sqrt{5}$일 때, $ab$의 값을 고르시오.`;\n  const solution = `$a=\\\\dfrac{${c}}{5}$, $b=\\\\dfrac{2}{5}$이므로 $ab=${frac(2 * c, 25)}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_156":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 2);\n  const a = 5 * k, b = 4 * k, c = 3 * k;\n  const A1 = 6 * a * a, A2 = 6 * b * b, A3 = 6 * c * c;\n                                                                           \n  const ans = 4 * a + 2 * b + 2 * c;\n  const stem = `다음 그림과 같이 넓이가 $${A1}\\\\,\\\\mathrm{m}^{2}$, $${A2}\\\\,\\\\mathrm{m}^{2}$, $${A3}\\\\,\\\\mathrm{m}^{2}$인 정사각형 $A$, $B$, $C$가 있다. 이 세 정사각형을 나란히 이어 붙인 도형의 둘레의 길이가 $a\\\\sqrt{6}\\\\,\\\\mathrm{m}$일 때, 유리수 $a$의 값을 구하시오.`;\n  const solution = `세 정사각형의 한 변의 길이는 각각 $${a}\\\\sqrt{6}$, $${b}\\\\sqrt{6}$, $${c}\\\\sqrt{6}$이다.\\n둘레의 길이는 $(4\\\\times ${a}+2\\\\times ${b}+2\\\\times ${c})\\\\sqrt{6}=${ans}\\\\sqrt{6}$이므로 $a=${ans}$이다.`;\n  let body = `<rect x=\"20\" y=\"20\" width=\"75\" height=\"75\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<rect x=\"95\" y=\"35\" width=\"60\" height=\"60\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<rect x=\"155\" y=\"50\" width=\"45\" height=\"45\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.text(57, 57, `${A1}m²`, { fs: 11 }) + PT.text(125, 65, `${A2}m²`, { fs: 11 }) + PT.text(177, 72, `${A3}m²`, { fs: 11 });\n  const figure = PT.svg(220, 115, body);\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_157":"return (function() {\n  const _l_res = (function() {\n  const ok = `순환소수는 모두 유리수이다.`;\n  const w1 = `$0$은 무리수이다.`;\n  const w2 = `모든 유리수는 유한소수로 나타낼 수 있다.`;\n  const w3 = `무한소수는 모두 무리수이다.`;\n  const w4 = `$\\\\sqrt{4}$와 같이 근호를 사용하여 나타낸 수는 모두 무리수이다.`;\n  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);\n  const stem = `다음 중에서 옳은 것을 고르시오.`;\n  const solution = `순환소수는 분수로 나타낼 수 있으므로 모두 유리수이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_158":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 4);\n  const corr = `$2a-2b$`;\n  const ds = [`$-2a+2b$`, `$2a-2c$`, `$2a+2c$`, `$-2b+2c$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `세 실수 $a$, $b$, $c$에 대하여 $a>c>b>${k}$일 때, $\\\\sqrt{(a-b)^{2}}+\\\\sqrt{(b-c)^{2}}+\\\\sqrt{(c-a)^{2}}$을 간단히 한 것을 고르시오.`;\n  const solution = `$a-b>0$, $b-c<0$, $c-a<0$이므로 $(a-b)+(c-b)+(a-c)=2a-2b$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_159":"return (function() {\n  const _l_res = (function() {\n  const N = pick([100, 120, 150, 200]);\n  const rat = Math.floor(Math.sqrt(N));\n  const ans = N - rat;\n  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `$1$부터 $${N}$까지의 자연수 $x$에 대하여 $\\\\sqrt{x}$가 무리수가 되도록 하는 $x$의 개수를 고르시오.`;\n  const solution = `$1$부터 $${N}$까지의 자연수 중 제곱수는 $${rat}$개이므로 $\\\\sqrt{x}$가 무리수가 되는 $x$는 $${N}-${rat}=${ans}$개이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_160":"return (function() {\n  const _l_res = (function() {\n  const names = shuffle(['승인', '경수', '리유', '수아']);\n  const corr = names[3];\n  const ds = [names[0], names[1], names[2], '없음'];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 대화에서 바르게 말한 사람을 고르시오. ${names[0]}: $\\\\sqrt{7}$과 $\\\\sqrt{15}$ 사이에는 무리수가 $7$개 있어. ${names[1]}: $2$에 가장 가까운 무리수는 $\\\\sqrt{5}$야. ${names[2]}: 서로 다른 두 무리수 사이에는 유리수가 유한 개 있어. ${names[3]}: 모든 무리수는 수직선 위에 나타낼 수 있어.`;\n  const solution = `서로 다른 두 실수 사이에는 무수히 많은 유리수와 무리수가 있고, 모든 무리수는 수직선 위에 나타낼 수 있으므로 바르게 말한 사람은 ${corr}이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_161":"return (function() {\n  const _l_res = (function() {\n  const a = -randInt(3, 7);\n  const p = pick([2, 3, 5]);\n  const corr = 'ㄱ, ㄴ, ㄷ, ㅁ';\n  const ds = ['ㄱ, ㄴ, ㄷ', 'ㄱ, ㄴ, ㅁ', 'ㄴ, ㄷ, ㅁ', 'ㄴ, ㄷ, ㅁ, ㅂ'];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$a=${a}$, $b=\\\\sqrt{${p}}$일 때, 다음 중 무리수인 것을 모두 고르시오. ㄱ. $a+b$ ㄴ. $ab$ ㄷ. $\\\\dfrac{a}{b}$ ㄹ. $a+b^{2}$ ㅁ. $a^{2}-b$ ㅂ. $a^{2}+b^{2}$`;\n  const solution = `ㄹ. $a+b^{2}=${a + p}$(유리수), ㅂ. $a^{2}+b^{2}=${a * a + p}$(유리수)이고 나머지 ㄱ, ㄴ, ㄷ, ㅁ은 모두 무리수이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_162":"return (function() {\n  const _l_res = (function() {\n  const ans = 2;\n  const stem = `다음 $<$보기$>$ 중에서 옳은 것의 개수를 구하시오. $<$보기$>$ ㄱ. 무한소수로 나타내어지는 수는 모두 무리수이다. ㄴ. $\\\\sqrt{3}$과 $\\\\sqrt{10}$ 사이의 정수는 $2$개뿐이다. ㄷ. 무리수 중 수직선 위에 나타낼 수 없는 것도 있다. ㄹ. 유리수에 대응하는 점들로 수직선을 완전히 메울 수 있다. ㅁ. 두 무리수 $\\\\sqrt{6}$과 $\\\\sqrt{7}$ 사이에는 무수히 많은 유리수가 있다.`;\n  const solution = `ㄴ($2$, $3$으로 $2$개)과 ㅁ이 옳고 ㄱ, ㄷ, ㄹ은 옳지 않다.\\n따라서 옳은 것은 $2$개이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_163":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5);\n  const p = pick([2, 3, 5]);\n  const n1 = a * a * p;\n  const b = a * a * p;\n  const corr = `$${a * a}\\\\sqrt{${p}}$`;                                                                                                                                                 \n                                                                                                                                         \n  const aVal = pick([2, 3, 5]);\n  const cVal = aVal;\n  const q = pick([2, 3, 5].filter(x => x !== aVal));\n  const bVal = cVal * cVal * q;\n  const ab = aVal * bVal;\n  const ansStr = `$${fmtSqrtN(ab)}$`;\n  const ds = [`$${aVal * cVal}$`, `$${aVal}\\\\sqrt{${q}}$`, `$${cVal}\\\\sqrt{${aVal + q}}$`, `$${aVal + 1}\\\\sqrt{${q}}$`];\n  const { choices, answer } = makeChoices(ansStr, ds);\n  const stem = `$a$, $b$가 유리수이고 $\\\\sqrt{${aVal * aVal * p}}=${aVal}\\\\sqrt{${p}}$, $${cVal}\\\\sqrt{${q}}=\\\\sqrt{b}$일 때, $\\\\sqrt{ab}$의 값을 고르시오.`;\n  const solution = `$a=${aVal}$, $b=${bVal}$이므로 $\\\\sqrt{ab}=\\\\sqrt{${ab}}=${fmtSqrtN(ab)}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_164":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(0, 2);\n  const r2 = 10;\n                                                                   \n  const rat = 2 * c;\n  const corr = `$${rat === 0 ? '' : rat}-4\\\\sqrt{10}$`;\n  const ds = [\n    `$${rat === 0 ? '' : rat}-2\\\\sqrt{10}$`,\n    `$${rat === 0 ? '' : rat}+2\\\\sqrt{10}$`,\n    `$${rat + 2}-4\\\\sqrt{10}$`,\n    `$${rat === 0 ? '' : rat}+4\\\\sqrt{10}$`\n  ];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 그림은 한 칸의 가로와 세로의 길이가 모두 $1$인 모눈종이 위에 정사각형 $ABCD$와 수직선을 그린 것이다. 점 $A(${c})$를 중심으로 하고 $\\\\overline{AB}=\\\\overline{AQ}$, $\\\\overline{AD}=\\\\overline{AP}$일 때, 점 $P$에 대응하는 수를 $a$, 점 $Q$에 대응하는 수를 $b$라 하자. 이때 $3a-b$의 값을 고르시오.`;\n  const solution = `$\\\\overline{AB}=\\\\sqrt{1^{2}+3^{2}}=\\\\sqrt{10}$이므로 $a=${c}-\\\\sqrt{10}$, $b=${c}+\\\\sqrt{10}$이다.\\n따라서 $3a-b=${rat === 0 ? '' : rat}-4\\\\sqrt{10}$이다.`;\n  const figure = PT.drawNumberLine({ min: c - 4, max: c + 4, points: [{ x: c, label: 'A', col: '#111' }, { x: c - Math.sqrt(10), label: 'P' }, { x: c + Math.sqrt(10), label: 'Q' }] });\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_165":"return (function() {\n  const _l_res = (function() {\n  const N = pick([100, 120, 150, 200, 250]);\n  const rat = Math.floor(Math.sqrt(N));\n  const ans = N - rat;\n  const stem = `다음은 $1$에서 $${N}$까지의 자연수의 양의 제곱근이 적힌 카드를 차례로 나열한 것이다. 이 $${N}$장의 카드 중에서 무리수가 적힌 카드는 몇 장인지 구하시오.`;\n  const solution = `$1$에서 $${N}$까지의 자연수 중 제곱수는 $${rat}$개이므로 무리수가 적힌 카드는 $${N}-${rat}=${ans}$장이다.`;\n  let body = '';\n  const cards = ['1', '√2', '√3', '2', '···', `√${N}`];\n  for (let i = 0; i < cards.length; i++) {\n    body += `<rect x=\"${10 + i * 44}\" y=\"15\" width=\"38\" height=\"44\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n    body += PT.text(29 + i * 44, 37, cards[i], { fs: 11 });\n  }\n  const figure = PT.svg(280, 75, body);\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_166":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(2, 6);\n  const b = c - 1;\n                                                                              \n  const stem = `다음 그림과 같이 수직선 위의 $\\\\square ABCD$는 한 변의 길이가 $1$인 정사각형이다. $\\\\overline{AC}=\\\\overline{PC}$이고, 점 $P$에 대응하는 수가 $${c}-\\\\sqrt{2}$일 때, 점 $B$에 대응하는 수를 구하시오.`;\n  const solution = `한 변의 길이가 $1$인 정사각형의 대각선의 길이는 $\\\\sqrt{2}$이므로 점 $C$에 대응하는 수는 $${c}$이다.\\n점 $B$는 점 $C$보다 왼쪽으로 $1$만큼 떨어져 있으므로 $${c}-1=${b}$이다.`;\n  const figure = PT.drawNumberLine({ min: c - 3, max: c + 2, points: [{ x: c - Math.sqrt(2), label: 'P' }, { x: b, label: 'B', col: '#111' }, { x: c, label: 'C', col: '#111' }] });\n  return { stem, choices: [], answer: String(b), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_168":"return (function() {\n  const _l_res = (function() {\n                                        \n                                                                           \n  const labels = ['A', 'B', 'C', 'D'];\n  const idx = randInt(0, 3);\n  const nums = [`$-\\\\sqrt{5}$`, `$\\\\sqrt{3}-2$`, `$\\\\sqrt{11}-3$`, `$\\\\sqrt{2}$`];\n  const corr = nums[idx];\n  const ds = nums.filter(x => x !== corr).concat([`$\\\\sqrt{5}-1$`]);\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 수직선 위의 네 점 $A$, $B$, $C$, $D$는 네 수 $\\\\sqrt{3}-2$, $\\\\sqrt{11}-3$, $-\\\\sqrt{5}$, $\\\\sqrt{2}$ 중 하나에 대응한다. 점 $${labels[idx]}$에 대응하는 수를 고르시오.`;\n  const solution = `네 수의 크기를 비교하면 $-\\\\sqrt{5}<\\\\sqrt{3}-2<0<\\\\sqrt{11}-3<\\\\sqrt{2}$이므로 점 $${labels[idx]}$에 대응하는 수는 ${corr}이다.`;\n  const figure = PT.drawNumberLine({ min: -3, max: 3, points: [{ x: -2.24, label: 'A' }, { x: -0.27, label: 'B' }, { x: 0.32, label: 'C' }, { x: 1.41, label: 'D' }] });\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_169":"return (function() {\n  const _l_res = (function() {\n                                           \n  const cfg = pick([\n    { a: 7, b: 8, c: 10, sumSq: 5 },\n    { a: 6, b: 10, c: 20, sumSq: 6 },\n    { a: 5, b: 11, c: 20, sumSq: 6 },\n    { a: 4, b: 5, c: 7, sumSq: 4 }\n  ]);\n  const stem = `$\\\\sqrt{${cfg.a * cfg.a * 5}}=a\\\\sqrt{5}$, $\\\\sqrt{${cfg.b * cfg.b * 2}}=b\\\\sqrt{2}$, $\\\\sqrt{${cfg.c * cfg.c * 10}}=c\\\\sqrt{10}$일 때, 유리수 $a$, $b$, $c$에 대하여 $\\\\sqrt{a+b+c}$의 값을 구하시오.`;\n  const solution = `$a=${cfg.a}$, $b=${cfg.b}$, $c=${cfg.c}$이므로 $\\\\sqrt{a+b+c}=\\\\sqrt{${cfg.a + cfg.b + cfg.c}}=${cfg.sumSq}$이다.`;\n  return { stem, choices: [], answer: String(cfg.sumSq), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_170":"return (function() {\n  const _l_res = (function() {\n  const r = randInt(2, 6);\n  const d = 2 * r;\n  const corr = `$${r}\\\\pi$`;\n  const ds = [`$${r - 1}\\\\pi$`, `$${d}\\\\pi$`, `$${r + 2}\\\\pi$`, `$${r * r}\\\\pi$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 그림과 같이 지름의 길이가 $${d}$인 원이 수직선 위의 원점 $O$에 접하고, $\\\\overline{OA}$는 이 원의 지름이다. 이 원을 수직선을 따라 오른쪽으로 반 바퀴 굴렸을 때, 원 위의 점 $A$가 수직선과 만나는 점에 대응하는 수를 고르시오.`;\n  const solution = `지름이 $${d}$인 원의 둘레는 $${d}\\\\pi$이고 오른쪽으로 반 바퀴 굴렸으므로 점 $A$가 만나는 점에 대응하는 수는 $${r}\\\\pi$이다.`;\n  let body = PT.line(20, 95, 270, 95, { sw: 1.4 });\n  body += `<circle cx=\"70\" cy=\"65\" r=\"30\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.dot(70, 95, 3, '#dc2626') + PT.text(70, 108, 'O(0)', { fs: 11 });\n  body += PT.dot(70, 35, 3, '#2563eb') + PT.text(70, 23, 'A', { fs: 12, col: '#2563eb' });\n  body += PT.line(70, 35, 70, 95, { sw: 1, dash: '3,3' });\n  const figure = PT.svg(290, 125, body);\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_171":"return (function() {\n  const _l_res = (function() {\n  const lo = randInt(15, 25);\n  const hi = pick([250, 300, 350]);\n  const total = hi - lo;\n  let rat = 0;\n  for (let k = 1; k * k < hi; k++) if (k * k >= lo) rat++;\n  const ans = total - rat;\n  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `$x$가 $${lo}$ 이상 $${hi}$ 미만의 자연수일 때, $\\\\sqrt{x}$가 무리수가 되도록 하는 $x$의 개수를 고르시오.`;\n  const solution = `$${lo}$ 이상 $${hi}$ 미만의 자연수는 $${total}$개이고 이 중 제곱수는 $${rat}$개이므로 무리수가 되는 $x$는 $${total}-${rat}=${ans}$개이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_172":"return (function() {\n  const _l_res = (function() {\n  const b = pick([4, 6, 8, 10]);\n                                                                   \n  const rad = (b * b) / 2;\n  const corr = `$\\\\sqrt{${rad}}$`;\n  const ds = [`$\\\\sqrt{${b}}$`, `$\\\\sqrt{${b * 2}}$`, `$${b / 2}$`, `$${b}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 그림은 수직선 위의 원점 $O$를 한 꼭짓점으로 하는 정사각형 $OABC$를 그린 후, $\\\\overline{OC}=\\\\overline{OP}$가 되도록 수직선 위에 점 $P$를 정한 것이다. 점 $B$가 나타내는 수가 $${b}$일 때, 점 $P$가 나타내는 수를 고르시오.`;\n  const solution = `정사각형 $OABC$의 한 대각선의 길이가 $${b}$이므로 넓이는 $\\\\dfrac{1}{2}\\\\times ${b}^{2}=${rad}$이다.\\n따라서 한 변의 길이는 $\\\\sqrt{${rad}}$이므로 점 $P$가 나타내는 수는 $\\\\sqrt{${rad}}$이다.`;\n  const figure = PT.drawNumberLine({ min: 0, max: b + 1, points: [{ x: Math.sqrt(rad), label: 'P' }, { x: b, label: 'B', col: '#111' }] });\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_173":"return (function() {\n  const _l_res = (function() {\n  const p = pick([2, 3, 5, 7]);\n                                                                                                        \n  const corr = `$11\\\\sqrt{${p}}$`;\n  const ds = [`$4\\\\sqrt{${p}}$`, `$5\\\\sqrt{${p}}$`, `$7\\\\sqrt{${p}}$`, `$10\\\\sqrt{${p}}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 그림은 수직선 위에 정사각형 $P$, $Q$, $R$의 넓이를 $4$배씩 늘여 차례대로 그린 것이다. 정사각형 $P$의 넓이가 $${p}$이고 세 점 $A$, $B$, $C$에 대응하는 수를 $a$, $b$, $c$라 할 때, $a+b+c$의 값을 고르시오.`;\n  const solution = `세 정사각형의 한 변의 길이는 차례로 $\\\\sqrt{${p}}$, $2\\\\sqrt{${p}}$, $4\\\\sqrt{${p}}$이다.\\n따라서 $a=\\\\sqrt{${p}}$, $b=3\\\\sqrt{${p}}$, $c=7\\\\sqrt{${p}}$이므로 $a+b+c=11\\\\sqrt{${p}}$이다.`;\n  let body = PT.line(15, 110, 275, 110, { sw: 1.4 });\n  body += `<rect x=\"30\" y=\"95\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"45\" y=\"80\" width=\"30\" height=\"30\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"75\" y=\"50\" width=\"60\" height=\"60\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += PT.text(30, 124, '0', { fs: 11 }) + PT.text(45, 124, 'A', { fs: 11 }) + PT.text(75, 124, 'B', { fs: 11 }) + PT.text(135, 124, 'C', { fs: 11 });\n  body += PT.text(37, 102, 'P', { fs: 10 }) + PT.text(60, 95, 'Q', { fs: 11 }) + PT.text(105, 80, 'R', { fs: 12 });\n  const figure = PT.svg(290, 140, body);\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_174":"return (function() {\n  const _l_res = (function() {\n                                                                                                 \n                                                                                                                          \n  const k = randInt(0, 2);\n  const corr = `$${7 + 2 * k}+\\\\sqrt{3}-\\\\sqrt{7}$`;\n  const ds = [\n    `$${6 + 2 * k}+\\\\sqrt{3}-\\\\sqrt{5}$`,\n    `$${9 + 2 * k}+\\\\sqrt{3}-\\\\sqrt{2}$`,\n    `$${10 + 2 * k}-\\\\sqrt{2}-\\\\sqrt{7}$`,\n    `$${9 + 2 * k}-\\\\sqrt{7}$`\n  ];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 수를 수직선 위에 나타낼 때, 오른쪽에서 두 번째에 오는 수와 왼쪽에서 두 번째에 오는 수의 합을 고르시오. $\\\\sqrt{3}+${4 + k}$, $${6 + k}$, $${3 + k}-\\\\sqrt{7}$, $${7 + k}-\\\\sqrt{2}$, $-\\\\sqrt{5}+${2 + k}$`;\n  const solution = `작은 수부터 나열하면 $-\\\\sqrt{5}+${2 + k}<${3 + k}-\\\\sqrt{7}<${7 + k}-\\\\sqrt{2}<\\\\sqrt{3}+${4 + k}<${6 + k}$이다.\\n오른쪽에서 두 번째 수는 $\\\\sqrt{3}+${4 + k}$, 왼쪽에서 두 번째 수는 $${3 + k}-\\\\sqrt{7}$이므로 합은 $${7 + 2 * k}+\\\\sqrt{3}-\\\\sqrt{7}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_175":"return (function() {\n  const _l_res = (function() {\n  const ans = 2;\n  const stem = `다음 중 옳지 않은 것의 개수를 구하시오. ① 정수는 모두 유리수이다. ② 순환소수는 모두 무리수이다. ③ 순환소수는 모두 무한소수이다. ④ 무한소수는 모두 무리수이다. ⑤ 실수 중에서 유리수가 아닌 것은 모두 무리수이다.`;\n  const solution = `② 순환소수는 유리수이다. ④ 순환하는 무한소수는 유리수이다.\\n따라서 옳지 않은 것은 $2$개이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_176":"return (function() {\n  const _l_res = (function() {\n  const corr = 'ㄱ, ㄴ';\n  const ds = ['ㄱ, ㄷ', 'ㄱ, ㄹ', 'ㄴ, ㄷ', 'ㄷ, ㄹ'];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 $<$보기$>$ 중 옳은 것만을 있는 대로 나열한 것을 고르시오. $<$보기$>$ ㄱ. 무한소수에는 유리수도 있다. ㄴ. 유리수가 아닌 실수는 모두 무리수이다. ㄷ. $1$은 유리수인 동시에 무리수이다. ㄹ. 유리수와 무리수의 합은 유리수이다.`;\n  const solution = `ㄱ, ㄴ이 옳고 ㄷ(공통 원소 없음), ㄹ(유리수와 무리수의 합은 무리수)은 옳지 않다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_177":"return (function() {\n  const _l_res = (function() {\n  const n1 = pick([3, 5, 7]);\n  const n2 = pick([3, 5]);\n                                                                                 \n  const ansFrac = frac(n1 + 1, 4);\n  const corr = `$${ansFrac}$`;\n  const ds = [`$\\\\dfrac{1}{2}$`, `$1$`, `$2$`, `$\\\\dfrac{5}{2}$`, `$\\\\dfrac{7}{4}$`].filter(x => x !== corr).slice(0, 4);\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$\\\\dfrac{${n1}}{\\\\sqrt{8}}=x\\\\sqrt{2}$, $\\\\dfrac{3}{4\\\\sqrt{3}}=y\\\\sqrt{3}$일 때, 두 유리수 $x$, $y$에 대하여 $x+y$의 값을 고르시오.`;\n  const solution = `$x=\\\\dfrac{${n1}}{4}$, $y=\\\\dfrac{1}{4}$이므로 $x+y=${ansFrac}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_178":"return (function() {\n  const _l_res = (function() {\n  const a = pick([2, 3, 6]);\n  const b = randInt(5, 11);\n  const c = pick([2, 3, 5].filter(x => x !== a));\n  const ans = a + b + c;\n  const stem = `$\\\\sqrt{${25 * a}}=5\\\\sqrt{a}$, $\\\\sqrt{${2 * b * b}}=b\\\\sqrt{2}$, $\\\\sqrt{${100 * c}}=10\\\\sqrt{c}$를 만족시키는 세 유리수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.`;\n  const solution = `$a=${a}$, $b=${b}$, $c=${c}$이므로 $a+b+c=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_179":"return (function() {\n  const _l_res = (function() {\n  const cfg = pick([\n    { dec: '0.0012', rad: 3, den: 50 },\n    { dec: '0.0027', rad: 3, den: 100 / 3 === 0 ? 50 : 100 },                                                          \n    { dec: '0.0008', rad: 2, den: 50 },                                       \n    { dec: '0.0018', rad: 2, den: 100 }\n  ]);\n  const c = pick([\n    { dec: '0.0012', rad: 3, num: 1, den: 50 },\n    { dec: '0.0008', rad: 2, num: 1, den: 50 },\n    { dec: '0.0027', rad: 3, num: 3, den: 100 },\n    { dec: '0.0075', rad: 3, num: 1, den: 20 }\n  ]);\n  const corr = `$\\\\dfrac{${c.num}}{${c.den}}$`;\n  const ds = [`$\\\\dfrac{1}{40}$`, `$\\\\dfrac{1}{25}$`, `$\\\\dfrac{1}{16}$`, `$\\\\dfrac{1}{10}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$\\\\sqrt{${c.dec}}=k\\\\sqrt{${c.rad}}$일 때, 유리수 $k$의 값을 고르시오.`;\n  const solution = `$\\\\sqrt{${c.dec}}=\\\\dfrac{${c.num}}{${c.den}}\\\\sqrt{${c.rad}}$이므로 $k=\\\\dfrac{${c.num}}{${c.den}}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_180":"return (function() {\n  const _l_res = (function() {\n  const p = pick([2, 3, 5, 7]);\n  const N = pick([40, 50, 60, 80]);\n  let rat = 0;\n  for (let k = 1; p * k * k <= N; k++) rat++;\n  const ans = N - rat;\n  const stem = `$a$가 $1$ 이상 $${N}$ 이하의 자연수일 때, $\\\\sqrt{${p}a}$가 무리수가 되도록 하는 자연수 $a$의 값의 개수를 구하시오.`;\n  const solution = `$a=${p}k^{2}$ 꼴일 때 유리수가 되며 그 개수는 $${rat}$개이다.\\n따라서 무리수가 되도록 하는 $a$의 개수는 $${N}-${rat}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_181":"return (function() {\n  const _l_res = (function() {\n  const r = randInt(2, 6);\n  const turns = pick([2, 3]);\n  const k = 2 * r * turns;\n  const stem = `다음 그림과 같이 반지름의 길이가 $${r}$인 원이 수직선 위에서 원점에 접하고 있다. 이 접점을 $A$라 하고, 원을 수직선을 따라 시계 방향으로 $${turns}$바퀴 굴려 점 $A$가 다시 수직선에 접하는 점을 $A^{\\\\prime}$이라고 하자. 점 $A^{\\\\prime}$에 대응하는 수가 $k\\\\pi$일 때, $k$의 값을 구하시오.`;\n  const solution = `반지름이 $${r}$인 원의 둘레는 $${2 * r}\\\\pi$이므로 $${turns}$바퀴 굴리면 $${k}\\\\pi$만큼 이동한다.\\n따라서 $k=${k}$이다.`;\n  let body = PT.line(20, 95, 270, 95, { sw: 1.4 });\n  body += `<circle cx=\"65\" cy=\"65\" r=\"30\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.dot(65, 95, 3, '#dc2626') + PT.text(65, 108, 'A(0)', { fs: 11 });\n  body += PT.dot(220, 95, 3, '#2563eb') + PT.text(220, 108, \"A'\", { fs: 11, col: '#2563eb' });\n  const figure = PT.svg(290, 125, body);\n  return { stem, choices: [], answer: String(k), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_182":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const num1 = 2 * k;\n                                            \n  const m = randInt(1, 3);\n  const num2 = 4 * m;\n                                                                                 \n  const b = randInt(1, 2);\n  const ans = k + b;\n  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `$\\\\dfrac{${num1}\\\\sqrt{3}}{\\\\sqrt{2}}=a\\\\sqrt{6}$, $\\\\dfrac{${12 * b}}{\\\\sqrt{48}}=b\\\\sqrt{3}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`;\n  const solution = `$a=${k}$, $b=${b}$이므로 $a+b=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_183":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n                                                                             \n                                                                                                                                \n  const a = 3 * k;\n  const stem = `다음 그림에서 삼각형의 넓이와 직사각형의 넓이가 서로 같다. 직사각형의 가로의 길이가 $a\\\\sqrt{2}\\\\,\\\\mathrm{cm}$일 때, 유리수 $a$의 값을 구하시오.`;\n  const solution = `삼각형의 넓이는 $\\\\dfrac{1}{2}\\\\times ${2 * k}\\\\sqrt{6}\\\\times ${3 * k}\\\\sqrt{2}=${6 * k * k}\\\\sqrt{3}$이므로 직사각형의 가로의 길이는 $\\\\dfrac{${6 * k * k}\\\\sqrt{3}}{${k}\\\\sqrt{6}}=${a}\\\\sqrt{2}$이다.\\n따라서 $a=${a}$이다.`;\n  let body = `<polygon points=\"20,100 100,100 60,25\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<rect x=\"130\" y=\"45\" width=\"90\" height=\"55\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.text(60, 114, `${2 * k}√6 cm`, { fs: 11 }) + PT.text(25, 60, `${3 * k}√2 cm`, { fs: 11 });\n  body += PT.text(242, 72, `${k}√6 cm`, { fs: 11 });\n  const figure = PT.svg(275, 130, body);\n  return { stem, choices: [], answer: String(a), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_184":"return (function() {\n  const _l_res = (function() {\n  const cnt = pick([3, 4]);\n  const rats = [`$\\\\dfrac{2}{3}$`, `$\\\\sqrt{81}$`, `$1.\\\\dot{2}$`, `$0.25$`];\n  const irrs = [`$-\\\\sqrt{0.2}$`, `$\\\\pi$`, `$-\\\\dfrac{\\\\sqrt{7}}{4}$`, `$\\\\sqrt{50}$`];\n  const chosen = shuffle(rats).slice(0, 7 - cnt).concat(shuffle(irrs).slice(0, cnt));\n  const corr = `$${cnt}$개`;\n  const ds = [1, 2, 3, 4, 5].filter(x => x !== cnt).map(x => `$${x}$개`);\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 수 중 무리수의 개수를 고르시오. ${shuffle(chosen).join(', ')}`;\n  const solution = `순환하지 않는 무한소수인 무리수는 모두 $${cnt}$개이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_185":"return (function() {\n  const _l_res = (function() {\n  const ans = 2;\n  const stem = `다음 설명 중 옳지 않은 것의 개수를 구하시오. ① 모든 무리수는 무한소수이다. ② $\\\\sqrt{4}$는 무리수이다. ③ 순환하지 않는 무한소수는 실수가 아니다. ④ 순환소수는 유리수이다. ⑤ 유리수와 무리수의 공통 원소는 없다.`;\n  const solution = `② $\\\\sqrt{4}=2$는 유리수이고, ③ 순환하지 않는 무한소수는 무리수이므로 실수이다.\\n따라서 옳지 않은 것은 $2$개이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_186":"return (function() {\n  const pick = (min, max) => min + Math.floor(Math.random() * (max - min + 1));\n  const n = pick(2, 9);\n  const p = pick(1, 3);\n  const q = pick(1, 3);\n  const x = pick(1, 5);\n  const y = pick(2, 8);\n  const d = pick(5, 15);\n  const rootBoth = Math.random() < 0.5;\n  const rationalExists = Math.random() < 0.5;\n\n  const integers = [];\n  for (let k = -5; k <= 5; k++) {\n    if (k > -Math.sqrt(p * p + 1) && k < Math.sqrt(q * q + 1)) {\n      integers.push(k);\n    }\n  }\n\n  const truths = [rootBoth, true, true, rationalExists, false];\n  const answer = String(truths.filter(Boolean).length);\n\n  const stem = `다음 문장 중 옳은 것은 모두 몇 개인지 구하시오. ① $${n * n}$의 제곱근은 ${rootBoth ? `$\\\\pm ${n}$` : `$\\\\sqrt{${n * n}}$`}이다. ② $-\\\\sqrt{${p * p + 1}}$와 $\\\\sqrt{${q * q + 1}}$ 사이에 있는 정수는 $${integers.length}$개이다. ③ $${x}+\\\\sqrt{${y * y + 1}}$에 대응하는 점은 수직선 위에 나타낼 수 있다. ④ $\\\\dfrac{1}{${d}}$과 $\\\\dfrac{2}{${d}}$ 사이에는 ${rationalExists ? '서로 다른 $7$개의 유리수가 있다' : '유리수가 정확히 $7$개 있다'}. ⑤ 수직선은 무리수에 대응하는 점만으로 완전히 메울 수 있다.`;\n\n  const solution = `① $${n * n}$의 제곱근은 $${n}$과 $-${n}$이므로 ${rootBoth ? '옳다' : '옳지 않다'}. ② 사이에 있는 정수는 $${integers.join(', ')}$의 $${integers.length}$개이므로 옳다. ③ 모든 실수는 수직선 위의 점에 대응하므로 옳다. ④ 서로 다른 두 유리수 사이에는 유리수가 무한히 많으므로 ${rationalExists ? '옳다' : '옳지 않다'}. ⑤ 유리수에 대응하는 점도 있으므로 옳지 않다. 따라서 옳은 문장은 $${answer}$개이다.`;\n\n  return { stem, choices: [], answer, solution };\n})();","fc2_187":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(6, 9);\n  const b = randInt(2, 5);\n  const c1 = `$\\\\sqrt{${a * a - randInt(1, 5)}}<${a}$`;\n  const c2 = `$-\\\\sqrt{${b * b + randInt(1, 4)}}<-${b}$`;\n  const p = randInt(5, 11);\n  const c3 = `$-\\\\sqrt{${p + 1}}<-\\\\sqrt{${p}}$`;\n  const d = randInt(3, 6);\n  const c4 = `$-\\\\sqrt{(-${d})^{2}}<-\\\\sqrt{${d * d - 2}}$`;\n  const k = pick([2, 3, 5]);\n  const wrong = `$-\\\\sqrt{\\\\dfrac{1}{${k}}}>-\\\\dfrac{1}{${k}}$`;\n  const { choices, answer } = makeChoices(wrong, [c1, c2, c3, c4]);\n  const stem = `다음 중 두 수의 대소 관계가 옳지 않은 것을 고르시오.`;\n  const solution = `$\\\\dfrac{1}{${k}}<\\\\sqrt{\\\\dfrac{1}{${k}}}$이므로 음수를 붙이면 $-\\\\sqrt{\\\\dfrac{1}{${k}}}<-\\\\dfrac{1}{${k}}$이다.\\n따라서 옳지 않은 것은 ${answer}이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_188":"return (function() {\n  const _l_res = (function() {\n  const p = pick([2, 3, 5]);\n  const c1 = `$-\\\\sqrt{${p}}+1<\\\\sqrt{${p}}-1$`;\n  const c2 = `$5-\\\\sqrt{${p}}<4$`;                                                                                                    \n  const c3 = `$\\\\sqrt{7}-2>\\\\sqrt{5}-2$`;\n  const c4 = `$2\\\\sqrt{5}>\\\\sqrt{5}+\\\\sqrt{3}$`;\n  const q = pick([2, 3]);\n  const wrong = `$\\\\sqrt{${q}}-1>1$`;\n  const { choices, answer } = makeChoices(wrong, [c1, c2, c3, c4]);\n  const stem = `다음 중 두 실수의 대소 관계가 옳지 않은 것을 고르시오.`;\n  const solution = `$1<\\\\sqrt{${q}}<2$이므로 $\\\\sqrt{${q}}-1<1$이다.\\n따라서 옳지 않은 것은 ${answer}이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_189":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(4, 7);              \n  const b = randInt(a + 1, a + 6);                                                                                    \n  const c = pick([2, 3, 5]);                    \n  const d = randInt(2, 3);              \n  const e = d * d + randInt(1, 4);                   \n  const arr = [`$${a}$`, `$\\\\sqrt{${b}}$`, `$\\\\sqrt{\\\\dfrac{1}{${c}}}$`, `$-${d}$`, `$-\\\\sqrt{${e}}$`];\n  const corr = `$\\\\sqrt{\\\\dfrac{1}{${c}}}$`;\n  const choices = shuffle(arr);\n  const marks = ['①', '②', '③', '④', '⑤'];\n  const answer = marks[choices.indexOf(corr)];\n  const stem = `다음 수를 큰 수부터 차례로 나열할 때, 세 번째에 오는 수를 고르시오.`;\n  const solution = `큰 수부터 나열하면 $${a}>\\\\sqrt{${b}}>\\\\sqrt{\\\\dfrac{1}{${c}}}>-${d}>-\\\\sqrt{${e}}$이다.\\n따라서 세 번째에 오는 수는 ${corr}이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_190":"return (function() {\n  const _l_res = (function() {\n  const cfg = pick([\n    { k: 3, p: 10, N: 90 },\n    { k: 2, p: 15, N: 60 },\n    { k: 4, p: 6, N: 96 },\n    { k: 5, p: 6, N: 150 },\n    { k: 3, p: 14, N: 126 }\n  ]);\n  const stem = `$\\\\sqrt{${cfg.N}n}$이 자연수가 되도록 하는 가장 작은 자연수 $n$의 값을 고르시오.`;\n  const ds = [2, 3, 5, 6, 10, 14, 15, 30].filter(v => v !== cfg.p).slice(0, 4).map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${cfg.p}$`, ds);\n  const solution = `$${cfg.N}=${cfg.k}^{2}\\\\times ${cfg.p}$이므로 $\\\\sqrt{${cfg.N}n}$이 자연수가 되려면 $n=${cfg.p}\\\\times k^{2}$ ($k$는 자연수) 꼴이어야 한다.\\n따라서 가장 작은 자연수 $n$은 $${cfg.p}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_191":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(4, 9);\n  const b = randInt(2, a - 1);\n  const ok = `$\\\\sqrt{(-${a})^{2}}>\\\\sqrt{(-${b})^{2}}$`;\n  const w1 = `$-\\\\sqrt{7}<-3$`;\n  const w2 = `$\\\\sqrt{2}>\\\\sqrt{5}$`;\n  const w3 = `$\\\\sqrt{\\\\dfrac{1}{3}}<\\\\sqrt{\\\\dfrac{1}{4}}$`;\n  const w4 = `$\\\\sqrt{35}>6$`;\n  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);\n  const stem = `다음 중 두 수의 대소 관계가 옳은 것을 고르시오.`;\n  const solution = `$\\\\sqrt{(-${a})^{2}}=${a}$, $\\\\sqrt{(-${b})^{2}}=${b}$이므로 $${a}>${b}$이다.\\n따라서 옳은 것은 ${answer}이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_192":"return (function() {\n  const _l_res = (function() {\n  const cfg = pick([\n    { k: 2, p: 10, N: 40 },\n    { k: 3, p: 6, N: 54 },\n    { k: 2, p: 6, N: 24 },\n    { k: 5, p: 2, N: 50 },\n    { k: 4, p: 3, N: 48 }\n  ]);\n  const ord = pick([2, 3, 4]);\n  const ordName = ord === 2 ? '두' : ord === 3 ? '세' : '네';\n  const ans = cfg.p * ord * ord;\n  const stem = `$\\\\sqrt{${cfg.N}x}$가 자연수가 되도록 하는 자연수 $x$를 크기가 작은 것부터 차례로 나열할 때, ${ordName} 번째 수를 구하시오.`;\n  const solution = `$${cfg.N}=${cfg.k}^{2}\\\\times ${cfg.p}$이므로 $x=${cfg.p}\\\\times k^{2}$ ($k$는 자연수) 꼴이어야 한다.\\n작은 것부터 나열하면 $${cfg.p}$, $${cfg.p * 4}$, $${cfg.p * 9}$, $\\\\cdots$이므로 ${ordName} 번째 수는 $${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_193":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4);\n  const ok = `$${k + 1}\\\\sqrt{2}-1<${2 * k + 3}-\\\\sqrt{2}$`;\n                                                                                                       \n  const w1 = `$\\\\sqrt{20}<3\\\\sqrt{2}$`;\n  const w2 = `$0.3>\\\\sqrt{0.3}$`;\n  const w3 = `$\\\\dfrac{1}{\\\\sqrt{5}}<\\\\dfrac{1}{5}$`;\n  const w4 = `$3-\\\\sqrt{\\\\dfrac{1}{7}}<3-\\\\sqrt{\\\\dfrac{1}{6}}$`;\n  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);\n  const stem = `다음 중 대소 관계가 옳은 것을 고르시오.`;\n  const coef = k + 2;\n  const rhs = 2 * k + 4;\n  const solution = `$(${k + 1}\\\\sqrt{2}-1)-(${2 * k + 3}-\\\\sqrt{2})=${coef}\\\\sqrt{2}-${rhs}=\\\\sqrt{${2 * coef * coef}}-\\\\sqrt{${rhs * rhs}}<0$이므로 ${answer}이 옳다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_194":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(5, 9);\n  const ok = `$\\\\sqrt{${a * a - 1}}<${a}$`;\n  const w1 = `$-\\\\sqrt{6}>-\\\\sqrt{5}$`;\n  const w2 = `$\\\\sqrt{\\\\dfrac{7}{9}}<\\\\dfrac{2}{3}$`;\n  const w3 = `$\\\\sqrt{0.16}<0.3$`;\n  const w4 = `$\\\\dfrac{1}{5}>\\\\sqrt{\\\\dfrac{1}{5}}$`;\n  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);\n  const stem = `다음 중 두 수의 대소 관계가 옳은 것을 고르시오.`;\n  const solution = `$${a}=\\\\sqrt{${a * a}}$이므로 $\\\\sqrt{${a * a - 1}}<${a}$가 옳다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_195":"return (function() {\n  const _l_res = (function() {\n  const cfg = pick([\n    { N: 72, n: 2, f: '2^{3}\\\\times 3^{2}' },\n    { N: 108, n: 3, f: '2^{2}\\\\times 3^{3}' },\n    { N: 180, n: 5, f: '2^{2}\\\\times 3^{2}\\\\times 5' },\n    { N: 245, n: 5, f: '5\\\\times 7^{2}' },\n    { N: 147, n: 3, f: '3\\\\times 7^{2}' }\n  ]);\n  const stem = `$\\\\sqrt{${cfg.N}n}$이 자연수가 되도록 하는 가장 작은 자연수 $n$의 값을 구하시오.`;\n  const solution = `$${cfg.N}=${cfg.f}$이므로 모든 소인수의 지수가 짝수가 되려면 가장 작은 자연수 $n=${cfg.n}$이다.`;\n  return { stem, choices: [], answer: String(cfg.n), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_196":"return (function() {\n  const _l_res = (function() {\n  const p = pick([5, 6, 7]);\n  const q = pick([2, 3]);\n                                                                         \n  const corr = `$b<a<c$`;\n  const ds = [`$a<b<c$`, `$a<c<b$`, `$b<c<a$`, `$c<b<a$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 중 세 수 $a=\\\\sqrt{${p}}+\\\\sqrt{${q}}$, $b=\\\\sqrt{${p}}+1$, $c=3+\\\\sqrt{${q}}$의 대소 관계를 바르게 나타낸 것을 고르시오.`;\n  const solution = `$a-b=\\\\sqrt{${q}}-1>0$이므로 $b<a$이고,\\n$c-a=3-\\\\sqrt{${p}}=\\\\sqrt{9}-\\\\sqrt{${p}}>0$이므로 $a<c$이다.\\n따라서 $b<a<c$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_197":"return (function() {\n  const _l_res = (function() {\n  const n = pick([4, 9, 16, 25]);\n  const corr = `$a^{2}$`;\n  const ds = [`$a$`, `$\\\\sqrt{a}$`, `$\\\\dfrac{1}{a}$`, `$\\\\sqrt{\\\\dfrac{1}{a}}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$a=\\\\dfrac{1}{${n}}$일 때, 다음 수 $a$, $\\\\sqrt{a}$, $a^{2}$, $\\\\dfrac{1}{a}$, $\\\\sqrt{\\\\dfrac{1}{a}}$ 중 가장 작은 수를 고르시오.`;\n  const solution = `$0<a<1$이므로 $a^{2}<a<\\\\sqrt{a}<1<\\\\sqrt{\\\\dfrac{1}{a}}<\\\\dfrac{1}{a}$이다.\\n따라서 가장 작은 수는 $a^{2}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_198":"return (function() {\n  const _l_res = (function() {\n  const cfg = pick([\n    { N: 150, maxN: 5, m: 6 },\n    { N: 96, maxN: 4, m: 6 },\n    { N: 216, maxN: 6, m: 6 },\n    { N: 147, maxN: 7, m: 3 }\n  ]);\n  const ds = [2, 3, 4, 5, 6, 7].filter(v => v !== cfg.maxN).slice(0, 4).map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${cfg.maxN}$`, ds);\n  const stem = `자연수 $m$, $n$에 대하여 $\\\\sqrt{\\\\dfrac{${cfg.N}}{m}}=n$이라 할 때, $n$이 될 수 있는 값 중 가장 큰 값을 고르시오.`;\n  const solution = `$\\\\dfrac{${cfg.N}}{m}$이 제곱수가 되는 가장 큰 값은 $m=${cfg.m}$일 때 $\\\\sqrt{${cfg.maxN * cfg.maxN}}=${cfg.maxN}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_199":"return (function() {\n  const _l_res = (function() {\n  const ord = pick([4, 5]);\n  const ordName = ord === 4 ? '네' : '다섯';\n  const corr = ord === 4 ? `$\\\\sqrt{x}$` : `$\\\\sqrt{\\\\dfrac{1}{x}}$`;\n  const all = [`$\\\\sqrt{x}$`, `$x$`, `$x^{3}$`, `$\\\\dfrac{1}{x}$`, `$\\\\sqrt{\\\\dfrac{1}{x}}$`];\n  const ds = all.filter(v => v !== corr);\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$0<x<1$일 때, 다음 수 $\\\\sqrt{x}$, $x$, $x^{3}$, $\\\\dfrac{1}{x}$, $\\\\sqrt{\\\\dfrac{1}{x}}$, $x^{2}$을 작은 것부터 차례대로 나열할 때, ${ordName} 번째에 오는 수를 고르시오.`;\n  const solution = `$0<x<1$이면 $x^{3}<x^{2}<x<\\\\sqrt{x}<1<\\\\sqrt{\\\\dfrac{1}{x}}<\\\\dfrac{1}{x}$이므로 ${ordName} 번째에 오는 수는 ${corr}이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_200":"return (function() {\n  const _l_res = (function() {\n  const lo = randInt(4, 6);\n  const hi = lo + randInt(2, 4);\n  const coef = pick([2, 3, 4]);\n  const lo2 = lo * lo, hi2 = hi * hi;\n  let minX = Math.floor(lo2 / coef) + 1;\n  let maxX = hi2 % coef === 0 ? (hi2 / coef) - 1 : Math.floor(hi2 / coef);\n  const ans = maxX - minX;\n  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `$${lo}<\\\\sqrt{${coef}x}<${hi}$를 만족시키는 자연수 $x$ 중에서 가장 큰 값을 $a$, 가장 작은 값을 $b$라 할 때, $a-b$의 값을 고르시오.`;\n  const solution = `각 변을 제곱하면 $${lo2}<${coef}x<${hi2}$이므로 자연수 $x$는 $${minX}$부터 $${maxX}$까지이다.\\n따라서 $a=${maxX}$, $b=${minX}$이므로 $a-b=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_201":"return (function() {\n  const _l_res = (function() {\n  const lo = randInt(4, 7);\n  const hi = lo + 1;\n  const coef = pick([2, 3, 5]);\n  const n1 = pick(['민준', '서연', '지호', '하은']);\n  const n2 = pick(['수빈', '도윤', '예진', '시우']);\n  const lo2 = lo * lo, hi2 = hi * hi;\n  const m = Math.floor(lo2 / coef) + 1;\n  const M = hi2 % coef === 0 ? (hi2 / coef) - 1 : Math.floor(hi2 / coef);\n  const ans = M + m;\n  const stem = `${n1}와 ${n2}가 다음과 같이 대화하였다. ${n1}: 「$${lo}<\\\\sqrt{${coef}x}<${hi}$를 만족시키는 자연수 $x$가 있을까?」 ${n2}: 「$${lo}$과 $${hi}$를 근호를 사용해서 나타내면 자연수 $x$를 구할 수 있어.」 자연수 $x$의 값 중에서 가장 큰 수를 $M$, 가장 작은 수를 $m$이라 할 때, $M+m$의 값을 구하시오.`;\n  const solution = `$${lo2}<${coef}x<${hi2}$이므로 가장 작은 자연수는 $m=${m}$, 가장 큰 자연수는 $M=${M}$이다.\\n따라서 $M+m=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_202":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n  const p = pick([7, 10, 11]);                      \n  const a = `$\\\\sqrt{${p}}+${k}$`;\n  const b = `$${6 + k}-\\\\sqrt{6}$`;\n  const c = `$2\\\\sqrt{3}+${k}$`;\n                                                                                   \n  const corr = `$a<c<b$`;\n  const ds = [`$a<b<c$`, `$b<c<a$`, `$b<a<c$`, `$c<b<a$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `세 수 $a=\\\\sqrt{${p}}+${k}$, $b=${6 + k}-\\\\sqrt{6}$, $c=2\\\\sqrt{3}+${k}$의 대소 관계를 바르게 나타낸 것을 고르시오.`;\n  const solution = `$a-c=\\\\sqrt{${p}}-\\\\sqrt{12}<0$이므로 $a<c$이고,\\n$b-c=6-\\\\sqrt{6}-\\\\sqrt{12}>0$이므로 $c<b$이다.\\n따라서 $a<c<b$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_203":"return (function() {\n  const _l_res = (function() {\n  const corr = `$\\\\dfrac{1}{a}$`;\n  const ds = [`$a$`, `$a^{3}$`, `$\\\\sqrt{a}$`, `$\\\\sqrt{\\\\dfrac{1}{a}}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$0<a<1$일 때, 다음 중에서 그 값이 가장 큰 것을 고르시오.`;\n  const solution = `$0<a<1$이면 $a^{3}<a<\\\\sqrt{a}<1<\\\\sqrt{\\\\dfrac{1}{a}}<\\\\dfrac{1}{a}$이므로 가장 큰 것은 $\\\\dfrac{1}{a}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_204":"return (function() {\n  const _l_res = (function() {\n  const cfg = pick([\n    { N: 180, a: 5, f: '2^{2}\\\\times 3^{2}\\\\times 5' },\n    { N: 108, a: 3, f: '2^{2}\\\\times 3^{3}' },\n    { N: 72, a: 2, f: '2^{3}\\\\times 3^{2}' },\n    { N: 120, a: 30, f: '2^{3}\\\\times 3\\\\times 5' },\n    { N: 252, a: 7, f: '2^{2}\\\\times 3^{2}\\\\times 7' }\n  ]);\n  const ds = [2, 3, 5, 6, 7, 10, 15, 30].filter(v => v !== cfg.a).slice(0, 4).map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${cfg.a}$`, ds);\n  const stem = `$\\\\sqrt{\\\\dfrac{${cfg.N}}{a}}$이 자연수가 되도록 하는 가장 작은 자연수 $a$의 값을 고르시오.`;\n  const solution = `$${cfg.N}=${cfg.f}$이므로 $\\\\dfrac{${cfg.N}}{a}$이 제곱수가 되도록 하는 가장 작은 자연수 $a$는 $${cfg.a}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_205":"return (function() {\n  const _l_res = (function() {\n  const maxSq = pick([11, 13, 14, 15]);\n  const minSq = pick([5, 6, 7, 8]);\n  const ans = maxSq - minSq;\n  const stem = `다음 수 중에서 가장 큰 수를 $x$, 가장 작은 수를 $y$라 할 때, $x^{2}-y^{2}$의 값을 구하시오. $\\\\sqrt{\\\\dfrac{19}{2}}$, $3$, $-\\\\sqrt{(-2)^{2}}$, $\\\\sqrt{${maxSq}}$, $-\\\\sqrt{${minSq}}$, $-\\\\sqrt{3}$, $-\\\\dfrac{3}{2}$`;\n  const solution = `가장 큰 수는 $x=\\\\sqrt{${maxSq}}$, 가장 작은 수는 $y=-\\\\sqrt{${minSq}}$이다.\\n따라서 $x^{2}-y^{2}=${maxSq}-${minSq}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_206":"return (function() {\n  const _l_res = (function() {\n  const cfg = pick([\n    { w: 45, n: 5 },\n    { w: 20, n: 5 },\n    { w: 27, n: 3 },\n    { w: 48, n: 3 },\n    { w: 50, n: 2 },\n    { w: 75, n: 3 }\n  ]);\n  const stem = `다음 그림에서 가로의 길이가 $${cfg.w}$, 세로의 길이가 $n$인 직사각형 $ABCD$의 넓이와 정사각형 $EFGH$의 넓이가 같다. 정사각형 $EFGH$의 한 변의 길이가 자연수가 되도록 하는 가장 작은 자연수 $n$의 값을 구하시오.`;\n  const solution = `정사각형 $EFGH$의 한 변의 길이는 $\\\\sqrt{${cfg.w}n}$이다.\\n$\\\\sqrt{${cfg.w}n}$이 자연수가 되도록 하는 가장 작은 자연수 $n$은 $${cfg.n}$이다.`;\n  let body = `<polygon points='30,70 30,110 200,110 200,70' fill='#e2e8f0' stroke='#111' stroke-width='1.5'/>`;\n  body += `<path d='M30,70 Q115,56 200,70' stroke='#111' stroke-width='1' fill='none' stroke-dasharray='3 3'/>`;\n  body += PT.text(115, 52, String(cfg.w), { fs: 13 });\n  body += PT.text(212, 92, 'n', { fs: 13, italic: true });\n  body += PT.text(18, 70, 'A', { fs: 13 });\n  body += PT.text(18, 114, 'B', { fs: 13 });\n  body += PT.text(212, 114, 'C', { fs: 13 });\n  body += PT.text(212, 70, 'D', { fs: 13 });\n  body += `<polygon points='245,30 245,110 315,110 315,30' fill='#e2e8f0' stroke='#111' stroke-width='1.5'/>`;\n  body += PT.text(236, 26, 'E', { fs: 13 });\n  body += PT.text(236, 118, 'F', { fs: 13 });\n  body += PT.text(324, 118, 'G', { fs: 13 });\n  body += PT.text(324, 26, 'H', { fs: 13 });\n  const figure = PT.svg(340, 130, body);\n  return { stem, choices: [], answer: String(cfg.n), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_207":"return (function() {\n  const _l_res = (function() {\n  const cfg = pick([\n    { N: 150, x: 6, f: '2\\\\times 3\\\\times 5^{2}' },\n    { N: 90, x: 10, f: '2\\\\times 3^{2}\\\\times 5' },\n    { N: 60, x: 15, f: '2^{2}\\\\times 3\\\\times 5' },\n    { N: 126, x: 14, f: '2\\\\times 3^{2}\\\\times 7' }\n  ]);\n  const ds = [2, 3, 5, 6, 10, 14, 15].filter(v => v !== cfg.x).slice(0, 4).map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${cfg.x}$`, ds);\n  const stem = `$\\\\sqrt{${cfg.N}x}$가 자연수가 되도록 하는 $x$의 값 중에서 가장 작은 자연수를 고르시오.`;\n  const solution = `$${cfg.N}=${cfg.f}$이므로 모든 소인수의 지수가 짝수가 되게 하는 가장 작은 자연수 $x$는 $${cfg.x}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_208":"return (function() {\n  const _l_res = (function() {\n  const p = pick([2, 3, 5, 7]);\n  const ok = `$\\\\sqrt{\\\\dfrac{1}{${p}}}>\\\\dfrac{1}{${p}}$`;\n  const w1 = `$-3>-\\\\sqrt{5}$`;\n  const w2 = `$(\\\\sqrt{2})^{2}<\\\\sqrt{3}$`;\n  const w3 = `$\\\\sqrt{\\\\dfrac{1}{4}}<\\\\sqrt{\\\\dfrac{1}{5}}$`;\n  const w4 = `$\\\\sqrt{\\\\dfrac{1}{2}}<0.5$`;\n  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);\n  const stem = `다음 중 대소 관계가 옳은 것을 고르시오.`;\n  const solution = `$0<\\\\dfrac{1}{${p}}<1$이므로 $\\\\sqrt{\\\\dfrac{1}{${p}}}>\\\\dfrac{1}{${p}}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_209":"return (function() {\n  const _l_res = (function() {\n  const corr = `$\\\\dfrac{1}{a}$, $\\\\sqrt{a}$, $a$, $a^{2}$`;\n  const ds = [\n    `$\\\\sqrt{a}$, $\\\\dfrac{1}{a}$, $a$, $a^{2}$`,\n    `$\\\\dfrac{1}{a}$, $a$, $\\\\sqrt{a}$, $a^{2}$`,\n    `$a^{2}$, $a$, $\\\\sqrt{a}$, $\\\\dfrac{1}{a}$`,\n    `$\\\\dfrac{1}{a}$, $\\\\sqrt{a}$, $a^{2}$, $a$`\n  ];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$0<a<1$일 때, 네 수 $\\\\sqrt{a}$, $a$, $a^{2}$, $\\\\dfrac{1}{a}$을 큰 것부터 차례로 바르게 나열한 것을 고르시오.`;\n  const solution = `$0<a<1$이면 $a^{2}<a<\\\\sqrt{a}<1<\\\\dfrac{1}{a}$이므로 큰 것부터 나열하면 $\\\\dfrac{1}{a}$, $\\\\sqrt{a}$, $a$, $a^{2}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_210":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(3, 6);\n  const sq = a * a - 1;\n  const ok = `$\\\\sqrt{${sq}}+1>${a}$`;\n  const w1 = `$\\\\sqrt{8}+\\\\sqrt{5}>3+\\\\sqrt{5}$`;\n  const w2 = `$\\\\sqrt{5}-1<\\\\sqrt{3}-1$`;\n  const w3 = `$1<2-\\\\sqrt{3}$`;\n  const w4 = `$4-\\\\sqrt{3}>1+\\\\sqrt{3}$`;\n  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);\n  const stem = `다음 중 두 실수의 대소 관계가 옳은 것을 고르시오.`;\n  const solution = `$\\\\sqrt{${sq}}>\\\\sqrt{${(a - 1) * (a - 1)}}=${a - 1}$이므로 $\\\\sqrt{${sq}}+1>${a}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_211":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n  const a = `$${k + 1}+\\\\sqrt{3}$`;                       \n  const b = `$\\\\sqrt{3}-1$`;                   \n  const c = `$${k + 3}$`;\n  const corr = `$b<a<c$`;\n  const ds = [`$a<b<c$`, `$a<c<b$`, `$b<c<a$`, `$c<b<a$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$a=${k + 1}+\\\\sqrt{3}$, $b=\\\\sqrt{3}-1$, $c=${k + 3}$일 때, 세 수 $a$, $b$, $c$의 대소 관계를 바르게 나타낸 것을 고르시오.`;\n  const solution = `$1<\\\\sqrt{3}<2$이므로 $0<b<1$, $${k + 2}<a<${k + 3}$, $c=${k + 3}$이다.\\n따라서 $b<a<c$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_212":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4);\n  const b = k * k * 3;               \n  const m = randInt(4, 12);\n                                                                                 \n  const rhs = b + 1;\n  const ans = rhs % 2 === 0 ? (rhs / 2) - 1 : Math.floor(rhs / 2);\n  const stem = `부등식 $\\\\sqrt{2x-1}<${k}\\\\sqrt{3}$을 만족시키는 $x$의 값 중에서 가장 큰 양의 정수를 구하시오.`;\n  const solution = `양변이 모두 $0$ 이상이므로 제곱하면 $2x-1<${b}$, $2x<${rhs}$이다.\\n따라서 $x<${rhs / 2}$이므로 가장 큰 양의 정수는 $${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_213":"return (function() {\n  const _l_res = (function() {\n  const cfg = pick([\n    { num: 24, den: 5, ans: 30 },\n    { num: 18, den: 5, ans: 10 },\n    { num: 12, den: 7, ans: 21 },\n    { num: 45, den: 2, ans: 10 },\n    { num: 28, den: 3, ans: 21 }\n  ]);\n  const stem = `$\\\\sqrt{\\\\dfrac{${cfg.num}x}{${cfg.den}}}$가 자연수가 되게 하는 $x$의 값 중에서 가장 작은 자연수를 구하시오.`;\n  const solution = `분모 $${cfg.den}$을 약분하고 분자의 모든 소인수의 지수가 짝수가 되도록 하는 가장 작은 자연수 $x$는 $${cfg.ans}$이다.`;\n  return { stem, choices: [], answer: String(cfg.ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_214":"return (function() {\n  const _l_res = (function() {\n  const d = pick([2, 3, 5, 7]);\n  const wrong = `$0.${d}>\\\\sqrt{0.${d}}$`;\n  const ok1 = `$3<\\\\sqrt{10}$`;\n  const ok2 = `$-5>-\\\\sqrt{26}$`;\n  const ok3 = `$\\\\sqrt{\\\\dfrac{2}{3}}<\\\\sqrt{\\\\dfrac{3}{4}}$`;\n  const ok4 = `$-\\\\sqrt{\\\\dfrac{1}{3}}<-\\\\sqrt{\\\\dfrac{1}{5}}$`;\n  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);\n  const stem = `다음 중 두 수의 대소 관계가 옳지 않은 것을 고르시오.`;\n  const solution = `$0<0.${d}<1$이므로 $0.${d}<\\\\sqrt{0.${d}}$이다.\\n따라서 옳지 않은 것은 ${answer}이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_215":"return (function() {\n  const _l_res = (function() {\n  const v = pick(['k', 'x', 'a']);\n  const wrong = `$${v}^{3}>\\\\sqrt{\\\\dfrac{1}{${v}}}$`;\n  const ok1 = `$\\\\sqrt{${v}}>${v}^{3}$`;\n  const ok2 = `$\\\\sqrt{\\\\dfrac{1}{${v}}}>${v}$`;\n  const ok3 = `$\\\\sqrt{${v}}<\\\\dfrac{1}{${v}}$`;\n  const ok4 = `$${v}<\\\\dfrac{1}{${v}}$`;\n  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);\n  const stem = `$0<${v}<1$일 때, 다음 중 그 값의 대소 관계가 옳지 않은 것을 고르시오.`;\n  const solution = `$0<${v}<1$이면 $${v}^{3}<1<\\\\sqrt{\\\\dfrac{1}{${v}}}$이므로 ${answer}은 옳지 않다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_216":"return (function() {\n  const _l_res = (function() {\n  const p = pick([5, 6, 7]);\n  const q = pick([10, 11, 13]);\n                                                                   \n  const corr = `$C<A<B$`;\n  const ds = [`$A<B<C$`, `$A<C<B$`, `$B<A<C$`, `$C<B<A$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `세 수 $A=\\\\sqrt{${p}}+\\\\sqrt{${q}}$, $B=\\\\sqrt{${q}}+3$, $C=3+\\\\sqrt{${p}}$의 대소 관계를 바르게 나타낸 것을 고르시오.`;\n  const solution = `$B-A=3-\\\\sqrt{${p}}>0$이므로 $A<B$이고,\\n$A-C=\\\\sqrt{${q}}-3>0$이므로 $C<A$이다.\\n따라서 $C<A<B$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_217":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 6);\n  const b = pick([2, 3, 5, 6, 7, 10]);\n  const areaIJKL = k * k * b;\n  const areaABCD = areaIJKL * 4;\n  const ans = k + b;\n  const stem = `다음 그림에서 정사각형 $ABCD$의 넓이는 $${areaABCD}$이다. 사각형 $ABCD$의 각 변의 중점을 연결하여 사각형 $EFGH$를 만들고, 사각형 $EFGH$의 각 변의 중점을 연결하여 사각형 $IJKL$을 만들었다. 사각형 $IJKL$의 한 변의 길이가 $a\\\\sqrt{b}$일 때, $a+b$의 값을 구하시오. (단, $a$, $b$는 자연수이고 $b$는 가장 작은 자연수이다.)`;\n  const solution = `중점을 연결한 정사각형의 넓이는 처음 정사각형의 넓이의 $\\\\dfrac{1}{2}$이므로 사각형 $IJKL$의 넓이는 $${areaABCD}\\\\times\\\\dfrac{1}{4}=${areaIJKL}$이다.\\n한 변의 길이는 $\\\\sqrt{${areaIJKL}}=${k}\\\\sqrt{${b}}$이므로 $a=${k}$, $b=${b}$, $a+b=${ans}$이다.`;\n  let body = `<polygon points='100,30 100,190 260,190 260,30' fill='none' stroke='#111' stroke-width='1.5'/>`;\n  body += `<polygon points='100,110 180,190 260,110 180,30' fill='none' stroke='#111' stroke-width='1.5'/>`;\n  body += `<polygon points='140,150 220,150 220,70 140,70' fill='none' stroke='#111' stroke-width='1.5'/>`;\n  const pts = [[90,29,'A'],[90,201,'B'],[270,201,'C'],[270,29,'D'],[88,110,'E'],[180,206,'F'],[272,110,'G'],[180,18,'H'],[132,162,'I'],[228,162,'J'],[228,60,'K'],[132,60,'L']];\n  for (const [x,y,t] of pts) body += PT.text(x, y, t, { fs: 13 });\n  const figure = PT.svg(340, 220, body);\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_218":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(6, 9);\n  const corr = `$-\\\\sqrt{${a * a}}$`;\n  const ds = [`$-\\\\sqrt{(-${a - 1})^{2}}$`, `$(-\\\\sqrt{7})^{2}$`, `$-\\\\sqrt{\\\\dfrac{1}{10}}$`, `$\\\\sqrt{11}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 수 중에서 가장 작은 수를 고르시오.`;\n  const solution = `$-\\\\sqrt{${a * a}}=-${a}$이 나머지 수들보다 작으므로 가장 작은 수는 ${corr}이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_219":"return (function() {\n  const _l_res = (function() {\n  const d = pick([2, 3, 5]);\n  const wrong = `$0.${d}>\\\\sqrt{0.${d}}$`;\n  const ok1 = `$7>\\\\sqrt{48}$`;\n  const ok2 = `$-\\\\sqrt{6}<-\\\\sqrt{2}$`;\n  const ok3 = `$\\\\sqrt{\\\\dfrac{1}{3}}<\\\\dfrac{2}{3}$`;\n  const ok4 = `$-\\\\sqrt{15}>-4$`;\n  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);\n  const stem = `다음 중에서 두 수의 대소 관계가 옳지 않은 것을 고르시오.`;\n  const solution = `$0.${d}=\\\\sqrt{0.0${d * d}}<\\\\sqrt{0.${d}}$이므로 ${answer}이 옳지 않다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_220":"return (function() {\n  const _l_res = (function() {\n  const lo = randInt(2, 4);\n  const hi = lo + randInt(3, 5);\n  const coef = pick([2, 3]);\n  const lo2 = lo * lo, hi2 = hi * hi;\n  const m = Math.floor(lo2 / coef) + 1;\n  const M = hi2 % coef === 0 ? (hi2 / coef) - 1 : Math.floor(hi2 / coef);\n  const ans = M - m;\n  const stem = `$${lo}<\\\\sqrt{${coef}a}<${hi}$를 만족하는 자연수 $a$의 값 중에서 가장 큰 수를 $M$, 가장 작은 수를 $m$이라고 할 때, $M-m$의 값을 구하시오.`;\n  const solution = `각 변을 제곱하면 $${lo2}<${coef}a<${hi2}$이므로 $m=${m}$, $M=${M}$이다.\\n따라서 $M-m=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_221":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(4, 7);\n  const p = a * a - 1;\n  const q = pick([3, 5, 7]);\n  const wrong = `$\\\\sqrt{${p}}-\\\\sqrt{${q}}>-\\\\sqrt{${q}}+${a}$`;\n  const ok1 = `$\\\\sqrt{17}+1>5$`;\n  const ok2 = `$\\\\sqrt{3}+1<3\\\\sqrt{3}-1$`;\n  const ok3 = `$\\\\sqrt{6}+1<\\\\sqrt{6}+\\\\sqrt{2}$`;\n  const ok4 = `$4+\\\\sqrt{3}<8-\\\\sqrt{3}$`;\n  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);\n  const stem = `다음 중에서 두 실수의 대소 관계가 옳지 않은 것을 고르시오.`;\n  const solution = `양변에 $\\\\sqrt{${q}}$를 더하면 $\\\\sqrt{${p}}>${a}$가 되는데 $\\\\sqrt{${p}}<\\\\sqrt{${a * a}}=${a}$이므로 ${answer}이 옳지 않다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_222":"return (function() {\n  const _l_res = (function() {\n  const cfg = pick([\n    { N: 540, x: 15 },\n    { N: 240, x: 15 },\n    { N: 420, x: 105 },\n    { N: 360, x: 10 },\n    { N: 280, x: 70 }\n  ]);\n  const stem = `$\\\\sqrt{\\\\dfrac{${cfg.N}}{x}}$이 자연수가 되도록 하는 가장 작은 자연수 $x$의 값을 구하시오.`;\n  const solution = `$${cfg.N}$을 소인수분해하여 $\\\\dfrac{${cfg.N}}{x}$이 자연수의 제곱이 되도록 하는 가장 작은 자연수 $x$는 $${cfg.x}$이다.`;\n  return { stem, choices: [], answer: String(cfg.x), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_223":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(3, 5);\n  const b = randInt(6, 8);\n  const c = b + 1;\n                                                                                 \n  const n1 = -(a + 1);\n  const n2 = -a;\n  const n3 = 3;\n  const n4 = a;\n                                                              \n  const ans = a;\n  const stem = `다음 수를 작은 수부터 크기순으로 나열할 때 네 번째에 오는 수를 구하시오. $-${a}$, $\\\\sqrt{4}$, $\\\\sqrt{\\\\dfrac{${a * a * 4}}{4}}$, $-\\\\sqrt{${(a + 1) * (a + 1)}}$, $\\\\sqrt{${b * b}}$, $${c}$`;\n  const solution = `작은 수부터 나열하면 $-\\\\sqrt{${(a + 1) * (a + 1)}}=-${a + 1}$, $-${a}$, $\\\\sqrt{4}=2$, $\\\\sqrt{\\\\dfrac{${a * a * 4}}{4}}=${a}$, $\\\\sqrt{${b * b}}=${b}$, $${c}$이므로 네 번째에 오는 수는 $${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_224":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(3, 5);\n  const ok = `$${a + 1}<\\\\sqrt{${a * a + 1}}+1$`;\n  const w1 = `$5-\\\\sqrt{2}>4$`;\n  const w2 = `$2<\\\\sqrt{5}-1$`;\n  const w3 = `$\\\\sqrt{8}-2<\\\\sqrt{3}-2$`;\n  const w4 = `$3\\\\sqrt{2}+\\\\sqrt{3}>2\\\\sqrt{5}+\\\\sqrt{3}$`;\n  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);\n  const stem = `두 실수의 대소 관계가 옳은 것을 고르시오.`;\n  const solution = `$\\\\sqrt{${a * a + 1}}>${a}$이므로 양변에 $1$을 더하면 $\\\\sqrt{${a * a + 1}}+1>${a + 1}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_225":"return (function() {\n  const _l_res = (function() {\n  const cfg = pick([\n    { top: 5, a: 2, b: 30 },\n    { top: 6, a: 12, b: 5 },\n    { top: 7, a: 12, b: 35 }\n  ]);\n  const ans = cfg.a + cfg.b;\n  const expr = Array.from({ length: cfg.top }, (_, i) => i + 1).join('\\\\times ');\n  const stem = `$\\\\sqrt{${expr}}=a\\\\sqrt{b}$일 때, $a+b$의 값을 구하시오. (단, $a$, $b$는 자연수이고 $b$는 가장 작은 자연수이다.)`;\n  const solution = `$\\\\sqrt{${expr}}=${cfg.a}\\\\sqrt{${cfg.b}}$이므로 $a=${cfg.a}$, $b=${cfg.b}$이다.\\n따라서 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();"};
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
  const __SH = {"fc2_1":189065811,"fc2_2":834019055,"fc2_3":2275711906,"fc2_4":4188223910,"fc2_5":2356527268,"fc2_6":4006505204,"fc2_7":3936310350,"fc2_8":3303613535,"fc2_9":3164805219,"fc2_10":2707102721,"fc2_11":3338169338,"fc2_12":575668009,"fc2_13":403284943,"fc2_14":2741352201,"fc2_15":1090663005,"fc2_16":3275975035,"fc2_17":1527644599,"fc2_18":1104106030,"fc2_19":4021070547,"fc2_21":3318511046,"fc2_22":1495398460,"fc2_23":606505857,"fc2_24":3697748719,"fc2_25":1487346438,"fc2_26":2207207438,"fc2_27":3964456941,"fc2_28":1477861644,"fc2_29":1924736704,"fc2_30":3438397143,"fc2_31":3104493731,"fc2_32":2699863598,"fc2_33":3851099893,"fc2_34":2046723894,"fc2_35":3138348803,"fc2_36":3321835201,"fc2_37":1869825365,"fc2_38":3817319256,"fc2_39":3011928690,"fc2_40":2626982156,"fc2_41":3848552789,"fc2_42":2321268001,"fc2_43":3346649618,"fc2_44":4169706846,"fc2_45":751596369,"fc2_46":1266643694,"fc2_47":3470644569,"fc2_48":349555194,"fc2_49":1666972846,"fc2_50":3888360212,"fc2_51":3074568096,"fc2_52":942443378,"fc2_53":3269367620,"fc2_54":1425163762,"fc2_55":118025303,"fc2_56":2727260956,"fc2_57":2568373036,"fc2_58":609362723,"fc2_59":3315658420,"fc2_60":3117103774,"fc2_61":319019536,"fc2_62":258496409,"fc2_63":207727644,"fc2_64":3028479661,"fc2_65":399842761,"fc2_66":3392117884,"fc2_67":3906730192,"fc2_68":195758009,"fc2_69":2517256325,"fc2_70":1173190061,"fc2_71":586753531,"fc2_72":2106935084,"fc2_73":2056296092,"fc2_74":332402191,"fc2_75":1587067283,"fc2_76":3258376551,"fc2_77":2325372561,"fc2_78":3908086894,"fc2_79":92620957,"fc2_80":3197327240,"fc2_81":3959739956,"fc2_82":225986612,"fc2_83":2736174107,"fc2_84":1330732438,"fc2_85":923252289,"fc2_86":1900106140,"fc2_87":729079367,"fc2_88":2075433842,"fc2_89":1418992558,"fc2_90":3542263502,"fc2_91":1369382611,"fc2_92":3567382456,"fc2_93":2110424323,"fc2_94":3461092241,"fc2_95":1648790173,"fc2_96":186427384,"fc2_97":1459152795,"fc2_98":956946335,"fc2_99":2596128769,"fc2_100":2958069043,"fc2_101":2640024879,"fc2_102":4158793672,"fc2_103":1127945816,"fc2_104":3790815317,"fc2_105":4107955407,"fc2_106":424614632,"fc2_107":3999046082,"fc2_108":186125285,"fc2_109":4149574767,"fc2_110":358079573,"fc2_111":1987568597,"fc2_112":1256903997,"fc2_113":3016428373,"fc2_114":2536815665,"fc2_115":4009973982,"fc2_116":121371013,"fc2_117":4284129526,"fc2_118":1283297904,"fc2_119":1742576386,"fc2_120":346003353,"fc2_121":2719218407,"fc2_122":3507844528,"fc2_123":1732413167,"fc2_124":1075308661,"fc2_125":3456974314,"fc2_126":3037083400,"fc2_127":930387937,"fc2_128":1981245037,"fc2_129":3998238227,"fc2_130":3105325058,"fc2_131":2357331936,"fc2_132":4061735905,"fc2_133":1271427473,"fc2_134":682183585,"fc2_135":2942859377,"fc2_136":1997642788,"fc2_137":57544911,"fc2_138":2176072143,"fc2_139":220426655,"fc2_140":2252284433,"fc2_141":549586878,"fc2_142":4182889856,"fc2_143":111520918,"fc2_144":3498941032,"fc2_145":1830619279,"fc2_146":3875174500,"fc2_147":4170741882,"fc2_148":2724723864,"fc2_149":2636986136,"fc2_150":4052139230,"fc2_151":366209512,"fc2_152":270375563,"fc2_153":3428548387,"fc2_154":3325106399,"fc2_155":2860235693,"fc2_156":4180905910,"fc2_157":4189478372,"fc2_158":3665771408,"fc2_159":1431897758,"fc2_160":2433863669,"fc2_161":3497726394,"fc2_162":2011108017,"fc2_163":1098085270,"fc2_164":1630303563,"fc2_165":784073024,"fc2_166":3211411309,"fc2_168":2049876881,"fc2_169":3334643980,"fc2_170":981289096,"fc2_171":2939577244,"fc2_172":2529338759,"fc2_173":2727448310,"fc2_174":1824537967,"fc2_175":4030296862,"fc2_176":3153803601,"fc2_177":2664993988,"fc2_178":4063397853,"fc2_179":672701761,"fc2_180":1546026057,"fc2_181":21698382,"fc2_182":1190339475,"fc2_183":979437010,"fc2_184":2096085570,"fc2_185":142340796,"fc2_186":3505173589,"fc2_187":638318915,"fc2_188":2022043285,"fc2_189":3123621467,"fc2_190":4111198810,"fc2_191":3136754331,"fc2_192":1011983335,"fc2_193":875967400,"fc2_194":1620693388,"fc2_195":2550434058,"fc2_196":800531621,"fc2_197":987917545,"fc2_198":3794434112,"fc2_199":3968729992,"fc2_200":906449111,"fc2_201":544813920,"fc2_202":2773084154,"fc2_203":2801387809,"fc2_204":2914629712,"fc2_205":2791806215,"fc2_206":1835557279,"fc2_207":555670342,"fc2_208":678423203,"fc2_209":1725321545,"fc2_210":3764002139,"fc2_211":89273937,"fc2_212":2691940088,"fc2_213":2034895437,"fc2_214":4247625901,"fc2_215":284360898,"fc2_216":3770271501,"fc2_217":3957057683,"fc2_218":3297700769,"fc2_219":4272259733,"fc2_220":4272815440,"fc2_221":4141673760,"fc2_222":3924010079,"fc2_223":337915816,"fc2_224":2234791934,"fc2_225":4041432155};
  const __FIX_REPORT_TEXT = (s) => typeof s !== 'string' ? s : s.replace(/(?<![0-9])1([a-z])(?=[^a-zA-Z0-9]|$)/g, '$1');
const __FIX_REPORT_KO = (s) => typeof s !== 'string' ? s : s
  .replace(/([\uAC00-\uD7A3]{2,3})(\uC640|\uACFC)(?=\s+\uB2E4\uC74C\uACFC \uAC19\uC774 \uB300\uD654\uD558\uC600\uB2E4)/g, (m,n,p) => n + (((n.charCodeAt(n.length-1)-0xAC00)%28) ? '\uACFC' : '\uC640'))
  .replace(/([\uAC00-\uD7A3]{2,3})(\uC774|\uAC00)(?=\s*[:?])/g, (m,n,p) => n + (((n.charCodeAt(n.length-1)-0xAC00)%28) ? '\uC774' : '\uAC00'))
  .replace(/(\$?[78]\$?)\uB97C(?=[\s$.,!?]|$)/g, '$1\uC744')
  .replace(/(\$?12\$?)\uC744(?=[\s$.,!?]|$)/g, '$1\uB97C');

REGISTER({unit:"m3_root", types:__ids.map(id=>({id})), make(id,seed){ const key=String(id); if(!__fns[key]) throw Error('unknown class type '+key); const __callSeed=((Math.imul(seed>>>0,0x9e3779b1)^(__SH[key]>>>0))>>>0); __M.random=__rng(__callSeed); if(__H&&typeof __H.setSeed==='function')__H.setSeed(__callSeed); let raw=null; for(let attempt=0;attempt<20;attempt++){raw=__fns[key](__PT,__H,__G,seed);if(raw)break;} if(!raw) throw Error('empty class output after 20 attempts '+key); const make=()=>{const c0=raw.c??raw.choices??null,c=Array.isArray(c0)&&c0.length?c0.map(String):null;let a=raw.a??raw.answer;if(c){const s=String(a??'').trim(),ix='①②③④⑤'.indexOf(s);if(ix>=0)a=ix+1;else if(Number.isInteger(Number(a))&&Number(a)>=1&&Number(a)<=c.length)a=Number(a);else{const j=c.findIndex(x=>x.trim()===s);a=j>=0?j+1:a;}}else a=String(a??'');const f=raw.figure??raw.figure_svg??raw.svg??null;const out={question:String(raw.q??raw.stem??raw.question??''),choices:c,answer:a,solution:String(raw.e??raw.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(f):f)}; for(const k of ['question','solution']) out[k]=__FIX_REPORT_KO(__FIX_REPORT_TEXT(out[k])); if(out.choices) out.choices=out.choices.map(x=>__FIX_REPORT_TEXT(x)); return out;}; const g=__H&&typeof __H.guard==='function'?__H.guard({make:()=>make()}):null; return g?g.make(key,seed):make(); }});
}) (REGISTER);

// ==BLOCK C2-end==

;
/* PILOT_BANK */
(function(REGISTER,H){
(function(){const S={};new Function('S','globalThis','with(S){'+"(function(root) {\n  'use strict';\n\n  // ===== Seeded PRNG (Mulberry32) =====\n  let _state = 123456789;\n  function setSeed(s) {\n    _state = (Number(s) >>> 0) || 1;\n  }\n  function rand() {\n    let t = (_state += 0x6D2B79F5);\n    t = Math.imul(t ^ (t >>> 15), t | 1);\n    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);\n    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;\n  }\n  function randInt(min, max) {\n    min = Math.ceil(min); max = Math.floor(max);\n    if (max < min) { const t = min; min = max; max = t; }\n    return Math.floor(rand() * (max - min + 1)) + min;\n  }\n  function pick(arr) {\n    return arr[Math.floor(rand() * arr.length)];\n  }\n  function shuffle(arr) {\n    const a = arr.slice();\n    for (let i = a.length - 1; i > 0; i--) {\n      const j = Math.floor(rand() * (i + 1));\n      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;\n    }\n    return a;\n  }\n  function sample(arr, k) {\n    return shuffle(arr).slice(0, k);\n  }\n  function randNonZero(min, max) {\n    let v = 0;\n    for (let i = 0; i < 50; i++) {\n      v = randInt(min, max);\n      if (v !== 0) return v;\n    }\n    return 1;\n  }\n\n  // ===== Number Theory & Rational Math =====\n  function gcd(a, b) {\n    a = Math.abs(Math.trunc(a)); b = Math.abs(Math.trunc(b));\n    while (b) { const t = a % b; a = b; b = t; }\n    return a || 1;\n  }\n  function lcm(a, b) {\n    a = Math.abs(Math.trunc(a)); b = Math.abs(Math.trunc(b));\n    if (!a || !b) return 0;\n    return (a / gcd(a, b)) * b;\n  }\n  function gcdArr(arr) { return arr.reduce((acc, x) => gcd(acc, x)); }\n  function lcmArr(arr) { return arr.reduce((acc, x) => lcm(acc, x)); }\n  function isPrime(n) {\n    n = Math.trunc(n);\n    if (n < 2) return false;\n    if (n === 2 || n === 3) return true;\n    if (n % 2 === 0 || n % 3 === 0) return false;\n    for (let i = 5; i * i <= n; i += 6) {\n      if (n % i === 0 || n % (i + 2) === 0) return false;\n    }\n    return true;\n  }\n  function primeFactors(n) {\n    n = Math.abs(Math.trunc(n));\n    const map = {};\n    let d = 2;\n    while (d * d <= n) {\n      while (n % d === 0) { map[d] = (map[d] || 0) + 1; n = Math.trunc(n / d); }\n      d += (d === 2 ? 1 : 2);\n    }\n    if (n > 1) map[n] = (map[n] || 0) + 1;\n    return map; // { prime: exp }\n  }\n  function fmtPrimeFactors(map) {\n    const keys = Object.keys(map).map(Number).sort((a, b) => a - b);\n    return keys.map(p => map[p] === 1 ? `${p}` : `${p}^{${map[p]}}`).join('\\\\times ');\n  }\n  function divisorCount(n) {\n    const pf = primeFactors(n);\n    return Object.values(pf).reduce((acc, e) => acc * (e + 1), 1);\n  }\n  function divisors(n) {\n    n = Math.abs(Math.trunc(n));\n    const res = [];\n    for (let i = 1; i * i <= n; i++) {\n      if (n % i === 0) { res.push(i); if (i * i !== n) res.push(n / i); }\n    }\n    return res.sort((a, b) => a - b);\n  }\n\n  // Rational fraction helpers: { n, d } with d > 0\n  function frac(n, d = 1) {\n    if (d === 0) throw new Error('Zero denominator');\n    if (d < 0) { n = -n; d = -d; }\n    if (n === 0) return { n: 0, d: 1 };\n    const g = gcd(n, d);\n    return { n: n / g, d: d / g };\n  }\n  function fAdd(a, b) { return frac(a.n * b.d + b.n * a.d, a.d * b.d); }\n  function fSub(a, b) { return frac(a.n * b.d - b.n * a.d, a.d * b.d); }\n  function fMul(a, b) { return frac(a.n * b.n, a.d * b.d); }\n  function fDiv(a, b) { return frac(a.n * b.d, a.d * b.n); }\n  function fNeg(a) { return { n: -a.n, d: a.d }; }\n  function fAbs(a) { return { n: Math.abs(a.n), d: a.d }; }\n  function fInv(a) { return frac(a.d, a.n); }\n  function fEq(a, b) { return a.n === b.n && a.d === b.d; }\n  function fCmp(a, b) { return a.n * b.d - b.n * a.d; }\n  function fmtFrac(f, forceSign = false) {\n    const r = frac(f.n, f.d);\n    const sign = r.n < 0 ? '-' : (forceSign && r.n > 0 ? '+' : '');\n    const an = Math.abs(r.n);\n    if (r.d === 1) return `${sign}${an}`;\n    return `${sign}\\\\dfrac{${an}}{${r.d}}`;\n  }\n  function fmtSignedNum(x) {\n    return x > 0 ? `+${x}` : `${x}`;\n  }\n  function fmtParenNum(x) {\n    return x < 0 ? `(${x})` : `(+${x})`;\n  }\n  function fmtParenFrac(f, showPlus = true) {\n    const r = frac(f.n, f.d);\n    if (r.n < 0) return `(${fmtFrac(r, false)})`;\n    return `(${showPlus ? '+' : ''}${fmtFrac(r, false)})`;\n  }\n  function fmtLinear(a, b, v = 'x') {\n    let s = '';\n    if (a !== 0) {\n      if (a === 1) s += v;\n      else if (a === -1) s += `-${v}`;\n      else s += `${a}${v}`;\n    }\n    if (b !== 0) {\n      if (s === '') s += `${b}`;\n      else s += (b > 0 ? `+${b}` : `${b}`);\n    }\n    return s || '0';\n  }\n  function fmtFracLinear(fa, fb, v = 'x') {\n    const a = frac(fa.n, fa.d), b = frac(fb.n, fb.d);\n    let s = '';\n    if (a.n !== 0) {\n      if (a.n === 1 && a.d === 1) s += v;\n      else if (a.n === -1 && a.d === 1) s += `-${v}`;\n      else s += `${fmtFrac(a)}${v}`;\n    }\n    if (b.n !== 0) {\n      if (s === '') s += fmtFrac(b);\n      else s += (b.n > 0 ? `+${fmtFrac(b)}` : fmtFrac(b));\n    }\n    return s || '0';\n  }\n\n  // ===== Korean Postposition (조사) =====\n  function hasBatchim(str) {\n    const s = String(str).replace(/[\\s\\$\\\\\\{\\}\\(\\)\\[\\]\\.,]/g, '');\n    const ch = s[s.length - 1];\n    if (!ch) return false;\n    const code = ch.charCodeAt(0);\n    if (code >= 0xAC00 && code <= 0xD7A3) return (code - 0xAC00) % 28 !== 0;\n    if ('013678'.includes(ch)) return true; // 영,일,삼,육,칠,팔\n    if ('2459'.includes(ch)) return false; // 이,사,오,구\n    if ('lmnrLMNR'.includes(ch)) return true;\n    return false;\n  }\n  function josa(word, pair) {\n    const [withB, withoutB] = pair.split('/');\n    return hasBatchim(word) ? withB : withoutB;\n  }\n\n  // ===== 5-Choice Auto-Gradable Builder =====\n  function mcEquivalent(a, b) {\n    const parse = (s) => {\n      let t = String(s).replace(/\\$/g, '').replace(/\\\\(?:left|right|,|;|!|quad)/g, '').replace(/\\\\cdot/g, '*').replace(/\\\\times/g, '*').replace(/\\\\pm/g, 'PM');\n      for (let n = 0; n < 12; n++) { const u = t.replace(/\\\\(?:dfrac|frac)\\{([^{}]+)\\}\\{([^{}]+)\\}/g, '(($1)/($2))').replace(/\\\\sqrt\\{([^{}]+)\\}/g, 'S($1)'); if (u === t) break; t = u; }\n      t = t.replace(/\\^\\{([^{}]+)\\}/g, '**($1)').replace(/\\^([0-9]+)/g, '**$1').replace(/[{}]/g, '').replace(/\\s+/g, '');\n      t = t.replace(/(\\d|[xyab])(?=[xyabS(])/g, '$1*').replace(/\\)(?=[xyabS\\d(])/g, ')*').replace(/([xyabS])(?=\\d)/g, '$1*');\n      const pm = t.includes('PM'), expr = t.replace(/PM/g, '');\n      if (!/^[0-9xyabS()+*/.\\-]+$/i.test(expr)) return null;\n      try { const f = new Function('x','y','a','b','S','return (' + expr + ')'); const vals = [[2,3,5,7],[-2,3,7,5],[5,-3,2,11],[3,7,-2,5]]; return {pm, vals: vals.map(v => [f(...v,Math.sqrt), pm ? f(...v,Math.sqrt) : null])}; } catch { return null; }\n    };\n    const x = parse(a), y = parse(b);\n    if (!x || !y || x.pm !== y.pm) return String(a).trim() === String(b).trim();\n    return x.vals.every((v,i) => Math.abs(v[0]-y.vals[i][0]) < 1e-8*Math.max(1,Math.abs(v[0])) && (!x.pm || Math.abs(v[1]-y.vals[i][1]) < 1e-8*Math.max(1,Math.abs(v[1]))));\n  }\n  function buildMC(correctStr, distractors) {\n    const correct = String(correctStr).trim();\n    const pool = [correct];\n    for (const d of distractors) {\n      const s = String(d).trim();\n      if (s && !pool.some(x => mcEquivalent(s, x))) pool.push(s);\n      if (pool.length === 5) break;\n    }\n    const perturb = (s, step) => {\n      const matches = [...s.matchAll(/-?\\d+(?:\\.\\d+)?/g)];\n      for (let i = matches.length - 1; i >= 0; i--) {\n        const m = matches[i]; if (s[m.index - 1] === '^') continue;\n        const n = Number(m[0]) + step; if (!Number.isFinite(n)) continue;\n        const candidate = s.slice(0, m.index) + String(n) + s.slice(m.index + m[0].length);\n        if (!pool.some(x => mcEquivalent(candidate, x))) return candidate;\n      }\n      return null;\n    };\n    for (const d of distractors) { if (pool.length >= 5) break; const s=String(d).trim(); for (const step of [1,-1,2,-2,3,-3]) { const candidate=perturb(s,step); if(candidate&&!pool.some(x=>mcEquivalent(candidate,x))){pool.push(candidate);break;} } }\n    if (pool.length < 5) throw new Error('buildMC needs five distinct choices');\n    const choices = shuffle(pool);\n    const ansIdx = choices.indexOf(correct) + 1;\n    return { choices, answer: String(ansIdx) };\n  }\n\n  function makeIntChoices5(correct, customDistractors = [], wrapMath = true) {\n    const c = Math.trunc(correct);\n    const cand = [...customDistractors];\n    const deltas = [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 10, -10];\n    for (const d of shuffle(deltas)) cand.push(c + d);\n    const fmt = x => wrapMath ? `$${x}$` : `${x}`;\n    const cStr = fmt(c);\n    const dStrs = [];\n    const seen = new Set([cStr]);\n    for (const x of cand) {\n      const s = fmt(Math.trunc(x));\n      if (!seen.has(s)) { seen.add(s); dStrs.push(s); if (dStrs.length >= 4) break; }\n    }\n    return buildMC(cStr, dStrs);\n  }\n\n  function makeFracChoices5(correctFrac, customDistractors = []) {\n    const c = frac(correctFrac.n, correctFrac.d);\n    const cStr = `$${fmtFrac(c)}$`;\n    const seen = new Set([cStr]);\n    const dStrs = [];\n    const tryAdd = f => {\n      if (!f || f.d === 0) return;\n      const r = frac(f.n, f.d);\n      const s = `$${fmtFrac(r)}$`;\n      if (!seen.has(s)) { seen.add(s); dStrs.push(s); }\n    };\n    for (const d of customDistractors) tryAdd(d);\n    tryAdd(fNeg(c));\n    if (c.n !== 0) tryAdd(fInv(c));\n    tryAdd(frac(c.n + 1, c.d));\n    tryAdd(frac(c.n - 1, c.d));\n    tryAdd(frac(c.n + 2, c.d));\n    tryAdd(frac(c.n, c.d + 1));\n    tryAdd(frac(c.n - 2, c.d));\n    tryAdd(frac(c.n + 3, c.d));\n    return buildMC(cStr, dStrs);\n  }\n\n  root.H = {\n    setSeed, rand, randInt, pick, shuffle, sample, randNonZero,\n    gcd, lcm, gcdArr, lcmArr, isPrime, primeFactors, fmtPrimeFactors, divisorCount, divisors,\n    frac, fAdd, fSub, fMul, fDiv, fNeg, fAbs, fInv, fEq, fCmp,\n    fmtFrac, fmtSignedNum, fmtParenNum, fmtParenFrac, fmtLinear, fmtFracLinear,\n    hasBatchim, josa, buildMC, makeIntChoices5, makeFracChoices5\n  };\n  if (!root.PT) root.PT = {};\n})(typeof globalThis !== 'undefined' ? globalThis : window);\n\n\n// ===== Unit 91-01-01 Shared Family Engines =====\n\nglobalThis._R1 = {\n  isSq(n) { const r = Math.round(Math.sqrt(n)); return r * r === n; },\n  pickNonSq(H, lo, hi) {\n    const pool = [];\n    for (let n = lo; n <= hi; n++) if (!this.isSq(n)) pool.push(n);\n    return H.pick(pool);\n  },\n  squareFreePart(n) {\n    const pf = H.primeFactors(n);\n    let sf = 1;\n    for (const [p, e] of Object.entries(pf)) {\n      if (e % 2 === 1) sf *= Number(p);\n    }\n    return sf;\n  },\n  fmtDec2(n) {\n    return (n / 100).toFixed(2).replace(/0$/, '').replace(/\\.$/, '');\n  },\n  fmtLinearVar(c, d, vr = 'x') {\n    let s = '';\n    if (c !== 0) s += c === 1 ? vr : (c === -1 ? `-${vr}` : `${c}${vr}`);\n    if (d !== 0) {\n      if (!s) s = String(d);\n      else s += d > 0 ? `+${d}` : String(d);\n    }\n    return s || '0';\n  },\n  fmtTwoVar(ca, cb) {\n    let s = '';\n    if (ca !== 0) s += ca === 1 ? 'a' : (ca === -1 ? '-a' : `${ca}a`);\n    if (cb !== 0) {\n      const part = Math.abs(cb) === 1 ? 'b' : `${Math.abs(cb)}b`;\n      if (!s) s = cb < 0 ? `-${part}` : part;\n      else s += cb > 0 ? `+${part}` : `-${part}`;\n    }\n    return s || '0';\n  },\n  fmtMonomial(c, vr = 'a') {\n    if (c === 0) return '0';\n    if (c === 1) return vr;\n    if (c === -1) return `-${vr}`;\n    return `${c}${vr}`;\n  },\n  // Make a single property term with exact rational value { str, fracVal }\n  makePropTerm(H, allowFrac = false) {\n    if (allowFrac) {\n      const t = H.randInt(0, 3);\n      let p = H.randInt(1, 7), q = H.randInt(2, 9);\n      while (p === q || H.gcd(p, q) !== 1) { p = H.randInt(1, 7); q = H.randInt(2, 9); }\n      if (t === 0) return { str: `(\\\\sqrt{\\\\dfrac{${p}}{${q}}})^{2}`, f: H.frac(p, q) };\n      if (t === 1) return { str: `(-\\\\sqrt{\\\\dfrac{${p}}{${q}}})^{2}`, f: H.frac(p, q) };\n      if (t === 2) return { str: `\\\\sqrt{(-\\\\dfrac{${p}}{${q}})^{2}}`, f: H.frac(p, q) };\n      return { str: `\\\\sqrt{\\\\dfrac{${p * p}}{${q * q}}}`, f: H.frac(p, q) };\n    }\n    const t = H.randInt(0, 4);\n    const a = H.randInt(2, 16);\n    if (t === 0) return { str: `(\\\\sqrt{${a}})^{2}`, f: H.frac(a, 1) };\n    if (t === 1) return { str: `(-\\\\sqrt{${a}})^{2}`, f: H.frac(a, 1) };\n    if (t === 2) return { str: `\\\\sqrt{${a}^{2}}`, f: H.frac(a, 1) };\n    if (t === 3) return { str: `\\\\sqrt{(-${a})^{2}}`, f: H.frac(a, 1) };\n    const k = H.randInt(2, 14);\n    return { str: `\\\\sqrt{${k * k}}`, f: H.frac(k, 1) };\n  },\n  makeSqrtPair(H, mode) {\n    const _R = this;\n    if (mode === 'radVsRad') {\n      const neg = H.randInt(0, 1) === 1;\n      const a = H.randInt(2, 24);\n      let b = H.randInt(2, 24);\n      while (b === a) b = H.randInt(2, 24);\n      const s1 = neg ? `-\\\\sqrt{${a}}` : `\\\\sqrt{${a}}`;\n      const s2 = neg ? `-\\\\sqrt{${b}}` : `\\\\sqrt{${b}}`;\n      return { lStr: s1, rStr: s2, lVal: neg ? -Math.sqrt(a) : Math.sqrt(a), rVal: neg ? -Math.sqrt(b) : Math.sqrt(b) };\n    }\n    if (mode === 'intVsRad') {\n      const neg = H.randInt(0, 1) === 1;\n      const k = H.randInt(2, 9);\n      let n = k * k + H.pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n      if (n < 2 || _R.isSq(n)) n = k * k + 2;\n      const flip = H.randInt(0, 1) === 1;\n      const s1 = neg ? `-${k}` : `${k}`;\n      const s2 = neg ? `-\\\\sqrt{${n}}` : `\\\\sqrt{${n}}`;\n      const v1 = neg ? -k : k, v2 = neg ? -Math.sqrt(n) : Math.sqrt(n);\n      return { lStr: flip ? s2 : s1, rStr: flip ? s1 : s2, lVal: flip ? v2 : v1, rVal: flip ? v1 : v2 };\n    }\n    if (mode === 'decMix') {\n      const neg = H.randInt(0, 1) === 1;\n      const sub = H.randInt(0, 1);\n      if (sub === 0) {\n        const d1 = H.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]);\n        const d2 = H.pick([0.02, 0.08, 0.15, 0.2, 0.3, 0.4, 0.6, 0.8].filter(x => x !== d1));\n        const s1 = neg ? `-\\\\sqrt{${d1}}` : `\\\\sqrt{${d1}}`;\n        const s2 = neg ? `-\\\\sqrt{${d2}}` : `\\\\sqrt{${d2}}`;\n        return { lStr: s1, rStr: s2, lVal: neg ? -Math.sqrt(d1) : Math.sqrt(d1), rVal: neg ? -Math.sqrt(d2) : Math.sqrt(d2) };\n      }\n      const d = H.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]);\n      const flip = H.randInt(0, 1) === 1;\n      const s1 = neg ? `-${d}` : `${d}`;\n      const s2 = neg ? `-\\\\sqrt{${d}}` : `\\\\sqrt{${d}}`;\n      const v1 = neg ? -d : d, v2 = neg ? -Math.sqrt(d) : Math.sqrt(d);\n      return { lStr: flip ? s2 : s1, rStr: flip ? s1 : s2, lVal: flip ? v2 : v1, rVal: flip ? v1 : v2 };\n    }\n    // fracMix\n    const neg = H.randInt(0, 1) === 1;\n    const sub = H.randInt(0, 1);\n    const p1 = H.randInt(1, 5), q1 = p1 + H.randInt(1, 5);\n    const f1 = H.frac(p1, q1);\n    if (sub === 0) {\n      let p2 = H.randInt(1, 5), q2 = p2 + H.randInt(1, 5);\n      let f2 = H.frac(p2, q2);\n      while (H.fEq(f1, f2)) { p2 = H.randInt(1, 5); q2 = p2 + H.randInt(1, 6); f2 = H.frac(p2, q2); }\n      const s1 = neg ? `-\\\\sqrt{\\\\dfrac{${f1.n}}{${f1.d}}}` : `\\\\sqrt{\\\\dfrac{${f1.n}}{${f1.d}}}`;\n      const s2 = neg ? `-\\\\sqrt{\\\\dfrac{${f2.n}}{${f2.d}}}` : `\\\\sqrt{\\\\dfrac{${f2.n}}{${f2.d}}}`;\n      return { lStr: s1, rStr: s2, lVal: neg ? -Math.sqrt(f1.n/f1.d) : Math.sqrt(f1.n/f1.d), rVal: neg ? -Math.sqrt(f2.n/f2.d) : Math.sqrt(f2.n/f2.d) };\n    }\n    const f2 = H.frac(H.randInt(1, 5), H.randInt(2, 7));\n    const v1 = f1.n / f1.d, v2 = Math.sqrt(f2.n / f2.d);\n    if (Math.abs(v1 - v2) < 1e-6) return _R.makeSqrtPair(H, 'intVsRad');\n    const flip = H.randInt(0, 1) === 1;\n    const s1 = neg ? `-\\\\dfrac{${f1.n}}{${f1.d}}` : `\\\\dfrac{${f1.n}}{${f1.d}}`;\n    const s2 = neg ? `-\\\\sqrt{\\\\dfrac{${f2.n}}{${f2.d}}}` : `\\\\sqrt{\\\\dfrac{${f2.n}}{${f2.d}}}`;\n    const rv1 = neg ? -v1 : v1, rv2 = neg ? -v2 : v2;\n    return { lStr: flip ? s2 : s1, rStr: flip ? s1 : s2, lVal: flip ? rv2 : rv1, rVal: flip ? rv1 : rv2 };\n  }\n};\n\nglobalThis.F = {\n  // 1. 제곱근의 뜻 참/거짓 개념 (5지선다 객관식)\n  sqrtConceptMC(PT, H, v = {}) {\n    const _R = globalThis._R1;\n    const askTrue = v.askTrue !== undefined ? v.askTrue : (H.randInt(0, 1) === 1);\n    const k1 = H.randInt(3, 12);\n    const k2 = H.pick([2, 3, 4, 5]);\n    const n1 = _R.pickNonSq(H, 3, 29);\n    const d1 = H.pick([2, 3, 4, 5, 6, 7, 8, 9]);\n    const k3 = H.randInt(3, 11);\n    const truePool = [\n      `$0$의 제곱근은 $0$ 하나뿐이다.`,\n      `제곱근 $${k1 * k1}$은 $${k1}$이다.`,\n      `$${n1}$의 제곱근은 $\\\\pm\\\\sqrt{${n1}}$이다.`,\n      `$${k1}^{2}$의 음의 제곱근은 $-${k1}$이다.`,\n      `$-\\\\sqrt{${(d1 * d1 / 100).toFixed(2)}}$는 $-${(d1 / 10).toFixed(1)}$이다.`,\n      `$\\\\sqrt{${k2 * k2 * k2 * k2}}$의 양의 제곱근은 $${k2}$이다.`,\n      `$\\\\sqrt{(-${n1})^{2}}$의 제곱근은 $\\\\pm\\\\sqrt{${n1}}$이다.`,\n      `$(-${k3})^{2}$의 제곱근은 $\\\\pm${k3}$이다.`\n    ];\n    const falsePool = [\n      `$0$의 제곱근은 존재하지 않는다.`,\n      `$\\\\sqrt{${k2 * k2 * k2 * k2}}$의 양의 제곱근은 $${k2 * k2}$이다.`,\n      `$${k1 * k1}$의 제곱근은 $${k1}$ 하나뿐이다.`,\n      `제곱근 $${k3 * k3}$은 $\\\\pm${k3}$이다.`,\n      `제곱근 $(-${k1})^{2}$은 $-${k1}$이다.`,\n      `$-${k1 * k1}$의 제곱근은 $-${k1}$이다.`,\n      `$\\\\sqrt{\\\\dfrac{${k2 * k2}}{${(k2 + 1) * (k2 + 1)}}}$의 제곱근은 $\\\\pm\\\\dfrac{${k2}}{${k2 + 1}}$이다.`,\n      `음수의 제곱근은 항상 음수이다.`\n    ];\n    const target = askTrue ? H.pick(truePool) : H.pick(falsePool);\n    const dists = askTrue ? H.sample(falsePool, 4) : H.sample(truePool, 4);\n    const mc = H.buildMC(target, dists);\n    const stem = askTrue ? '다음 중 제곱근에 대한 설명으로 옳은 것은?' : '다음 중 제곱근에 대한 설명으로 옳지 않은 것은?';\n    const sol = askTrue ? `옳은 설명은 \"${target}\"이다.` : `\"${target}\"는 옳지 않은 설명이다.`;\n    return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n  },\n\n  // 2. X의 제곱근 모두 구하기 (5지선다 객관식)\n  findSqrtMC(PT, H, v = {}) {\n    const _R = globalThis._R1;\n    const mode = v.mode || 'sqInt';\n    const verb = v.verb || 'all'; // 'all', 'squared', 'radical'\n    let exprStr, corr, dists, solNote;\n\n    if (mode === 'nonSqInt') {\n      const n = _R.pickNonSq(H, 2, 65);\n      exprStr = String(n);\n      corr = `$\\\\pm\\\\sqrt{${n}}$`;\n      dists = [`$\\\\sqrt{${n}}$`, `$-\\\\sqrt{${n}}$`, `$\\\\pm${n}$`, `$${n}$`, `$-\\\\sqrt{${n + 1}}$`];\n      solNote = `$${n}$의 제곱근은 $\\\\pm\\\\sqrt{${n}}$이다.`;\n    } else if (mode === 'sqInt') {\n      const k = H.randInt(2, 22);\n      exprStr = String(k * k);\n      corr = `$\\\\pm${k}$`;\n      dists = [`$${k}$`, `$-${k}$`, `$\\\\pm\\\\sqrt{${k}}$`, `$\\\\pm${k * k}$`, `$${k + 1}$`];\n      solNote = `$(\\\\pm${k})^2=${k * k}$이므로 $\\\\pm${k}$이다.`;\n    } else if (mode === 'sqFrac') {\n      let p = H.randInt(1, 12), q = H.randInt(2, 13);\n      while (p === q || H.gcd(p, q) !== 1) { p = H.randInt(1, 12); q = H.randInt(2, 13); }\n      exprStr = `\\\\dfrac{${p * p}}{${q * q}}`;\n      corr = `$\\\\pm\\\\dfrac{${p}}{${q}}$`;\n      dists = [`$\\\\dfrac{${p}}{${q}}$`, `$-\\\\dfrac{${p}}{${q}}$`, `$\\\\pm\\\\dfrac{${q}}{${p}}$`, `$\\\\pm\\\\dfrac{${p * p}}{${q * q}}$`, `$\\\\pm\\\\sqrt{\\\\dfrac{${p}}{${q}}}$`];\n      solNote = `$(\\\\pm\\\\dfrac{${p}}{${q}})^2=\\\\dfrac{${p * p}}{${q * q}}$이므로 $\\\\pm\\\\dfrac{${p}}{${q}}$이다.`;\n    } else if (mode === 'nonSqFrac') {\n      let p = H.randInt(1, 11), q = H.randInt(2, 19);\n      while (p === q || H.gcd(p, q) !== 1 || (_R.isSq(p) && _R.isSq(q))) { p = H.randInt(1, 11); q = H.randInt(2, 19); }\n      exprStr = `\\\\dfrac{${p}}{${q}}`;\n      corr = `$\\\\pm\\\\sqrt{\\\\dfrac{${p}}{${q}}}$`;\n      dists = [`$\\\\sqrt{\\\\dfrac{${p}}{${q}}}$`, `$-\\\\sqrt{\\\\dfrac{${p}}{${q}}}$`, `$\\\\pm\\\\dfrac{${p}}{${q}}$`, `$\\\\pm\\\\sqrt{\\\\dfrac{${q}}{${p}}}$`, `$\\\\dfrac{${p}}{${q}}$`];\n      solNote = `$\\\\dfrac{${p}}{${q}}$의 제곱근은 $\\\\pm\\\\sqrt{\\\\dfrac{${p}}{${q}}}$이다.`;\n    } else if (mode === 'sqDec') {\n      const k = H.pick([2,3,4,5,6,7,8,9,11,12,13,14,15,16,17,18,19,21,24,25,27]);\n      const dStr = (k / 10).toFixed(1);\n      exprStr = (k * k / 100).toFixed(2);\n      corr = `$\\\\pm${dStr}$`;\n      dists = [`$${dStr}$`, `$-${dStr}$`, `$\\\\pm${(k / 100).toFixed(2)}$`, `$\\\\pm${k}$`, `$\\\\pm\\\\sqrt{${dStr}}$`];\n      solNote = `$(\\\\pm${dStr})^2=${exprStr}$이므로 $\\\\pm${dStr}$이다.`;\n    } else if (mode === 'nonSqDec') {\n      const d = H.pick([0.2, 0.3, 0.5, 0.6, 0.7, 0.8, 1.2, 1.5, 2.4, 3.6, 4.5, 5.2, 6.4, 7.5, 8.1]);\n      exprStr = String(d);\n      corr = `$\\\\pm\\\\sqrt{${d}}$`;\n      dists = [`$\\\\sqrt{${d}}$`, `$-\\\\sqrt{${d}}$`, `$\\\\pm${d}$`, `$${d}$`, `$\\\\pm\\\\sqrt{${(d * 10).toFixed(0)}}$`];\n      solNote = `$${d}$의 제곱근은 $\\\\pm\\\\sqrt{${d}}$이다.`;\n    } else if (mode === 'nestedSqrtInt') {\n      const m = H.pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 20, 24]);\n      exprStr = `\\\\sqrt{${m * m}}`;\n      if (_R.isSq(m)) {\n        const r = Math.round(Math.sqrt(m));\n        corr = `$\\\\pm${r}$`;\n        dists = [`$\\\\pm${m}$`, `$${r}$`, `$-${r}$`, `$\\\\pm${m * m}$`, `$${m}$`];\n        solNote = `$\\\\sqrt{${m * m}}=${m}$이므로 $${m}$의 제곱근은 $\\\\pm${r}$이다.`;\n      } else {\n        corr = `$\\\\pm\\\\sqrt{${m}}$`;\n        dists = [`$\\\\pm${m}$`, `$\\\\sqrt{${m}}$`, `$-\\\\sqrt{${m}}$`, `$${m}$`, `$\\\\pm${m * m}$`];\n        solNote = `$\\\\sqrt{${m * m}}=${m}$이므로 $${m}$의 제곱근은 $\\\\pm\\\\sqrt{${m}}$이다.`;\n      }\n    } else if (mode === 'nestedSqrtFrac') {\n      const pairs = [[4,9],[9,4],[9,16],[16,9],[4,25],[25,4],[9,25],[16,25],[4,49],[9,49],[16,49],[25,49],[49,64],[144,49]];\n      const [p, q] = H.pick(pairs);\n      const sp = Math.round(Math.sqrt(p)), sq = Math.round(Math.sqrt(q));\n      exprStr = `\\\\sqrt{\\\\dfrac{${p * p}}{${q * q}}}`;\n      const isBothSq = _R.isSq(p) && _R.isSq(q);\n      if (isBothSq) {\n        corr = `$\\\\pm\\\\dfrac{${sp}}{${sq}}$`;\n        dists = [`$\\\\pm\\\\dfrac{${p}}{${q}}$`, `$\\\\dfrac{${sp}}{${sq}}$`, `$-\\\\dfrac{${sp}}{${sq}}$`, `$\\\\pm\\\\sqrt{\\\\dfrac{${sp}}{${sq}}}$`, `$\\\\dfrac{${p}}{${q}}$`];\n        solNote = `$\\\\sqrt{\\\\dfrac{${p * p}}{${q * q}}}=\\\\dfrac{${p}}{${q}}$의 제곱근은 $\\\\pm\\\\dfrac{${sp}}{${sq}}$이다.`;\n      } else {\n        corr = `$\\\\pm\\\\sqrt{\\\\dfrac{${p}}{${q}}}$`;\n        dists = [`$\\\\pm\\\\dfrac{${p}}{${q}}$`, `$\\\\sqrt{\\\\dfrac{${p}}{${q}}}$`, `$-\\\\sqrt{\\\\dfrac{${p}}{${q}}}$`, `$\\\\dfrac{${p}}{${q}}$`, `$\\\\pm\\\\sqrt{\\\\dfrac{${q}}{${p}}}$`];\n        solNote = `$\\\\sqrt{\\\\dfrac{${p * p}}{${q * q}}}=\\\\dfrac{${p}}{${q}}$의 제곱근은 $\\\\pm\\\\sqrt{\\\\dfrac{${p}}{${q}}}$이다.`;\n      }\n    } else if (mode === 'nestedSqrtDec') {\n      const k = H.pick([2, 3, 5, 6, 7, 8]);\n      exprStr = `\\\\sqrt{${(k * k / 100).toFixed(2)}}`;\n      const d = (k / 10).toFixed(1);\n      corr = `$\\\\pm\\\\sqrt{${d}}$`;\n      dists = [`$\\\\pm${d}$`, `$\\\\sqrt{${d}}$`, `$-\\\\sqrt{${d}}$`, `$${d}$`, `$\\\\pm${(k * k / 100).toFixed(2)}$`];\n      solNote = `$${exprStr}=${d}$이므로 $${d}$의 제곱근은 $\\\\pm\\\\sqrt{${d}}$이다.`;\n    } else if (mode === 'negSqParen') {\n      const k = H.randInt(2, 16);\n      const isNeg = H.randInt(0, 1) === 1;\n      exprStr = isNeg ? `(-${k})^{2}` : `${k}^{2}`;\n      corr = `$\\\\pm${k}$`;\n      dists = [`$${k}$`, `$-${k}$`, `$\\\\pm${k * k}$`, `$\\\\pm\\\\sqrt{${k}}$`, `없다`];\n      solNote = `$${exprStr}=${k * k}$이므로 제곱근은 $\\\\pm${k}$이다.`;\n    } else if (mode === 'zeroVal') {\n      const k = H.randInt(2, 15);\n      const forms = [`${k}-${k}`, `(-${k})^{2}-${k}^{2}`, `0\\\\times ${k}`, `\\\\sqrt{0}`];\n      exprStr = H.pick(forms);\n      corr = `$0$`;\n      dists = [`없다`, `$\\\\pm 1$`, `$1$`, `$-1$`, `$\\\\pm${k}$`];\n      solNote = `$${exprStr}=0$이고 $0$의 제곱근은 $0$ 하나뿐이다.`;\n    } else {\n      // negVal: negative number has no real square root\n      const k = H.randInt(2, 15);\n      exprStr = `-${k * k}`;\n      corr = `없다`;\n      dists = [`$-${k}$`, `$\\\\pm${k}$`, `$${k}$`, `$-\\\\sqrt{${k}}$`, `$0$`];\n      solNote = `음수 $-${k * k}$의 제곱근은 없다.`;\n    }\n\n    const mc = H.buildMC(corr, dists);\n    let stem;\n    if (verb === 'squared') stem = `제곱한 값이 $${exprStr}$인 수를 모두 나타낸 것을 고르시오.`;\n    else if (verb === 'radical') stem = `$${exprStr}$의 제곱근을 근호를 사용하여 나타낸 것을 고르시오.`;\n    else stem = `$${exprStr}$의 제곱근을 모두 나타낸 것을 고르시오.`;\n    return { stem, choices: mc.choices, answer: mc.answer, solution: solNote, svg: '' };\n  },\n\n  // 3. 제곱근 X / 양의 제곱근 / 음의 제곱근 (단답 or 객관식)\n  singleSqrt(PT, H, v = {}) {\n    const _R = globalThis._R1;\n    const kind = v.kind || 'plainRoot'; // 'plainRoot', 'pos', 'neg'\n    const numType = v.numType || 'nonSqInt'; // 'nonSqInt', 'sqInt', 'dec', 'frac', 'negSqParen'\n    const isShort = Boolean(v.isShort);\n\n    if (isShort) {\n      const k = H.randInt(2, 18);\n      if (numType === 'negSqParen') {\n        const stem = `제곱근 $(-${k})^{2}$의 값을 구하시오.`;\n        const sol = `$(-${k})^{2}=${k * k}$이므로 제곱근 $${k * k}$은 $\\\\sqrt{${k * k}}=${k}$이다.`;\n        return { stem, choices: [], answer: String(k), solution: sol, svg: '' };\n      }\n      const stem = `$${k * k}$의 양의 제곱근을 구하시오.`;\n      const sol = `$${k * k}$의 양의 제곱근은 $\\\\sqrt{${k * k}}=${k}$이다.`;\n      return { stem, choices: [], answer: String(k), solution: sol, svg: '' };\n    }\n\n    const sign = kind === 'neg' ? '-' : '';\n    let exprStr, corr, dists, sol;\n    if (numType === 'nonSqInt') {\n      const n = _R.pickNonSq(H, 2, 55);\n      exprStr = String(n);\n      corr = `$${sign}\\\\sqrt{${n}}$`;\n      dists = [`$\\\\pm\\\\sqrt{${n}}$`, `$${sign ? '' : '-'}\\\\sqrt{${n}}$`, `$${sign}${n}$`, `$\\\\pm${n}$`, `$${sign}\\\\sqrt{${n + 1}}$`];\n      sol = `$${exprStr}$의 ${kind === 'neg' ? '음의 제곱근' : kind === 'pos' ? '양의 제곱근' : '제곱근(양의 제곱근)'}은 ${corr}이다.`;\n    } else if (numType === 'sqDec') {\n      const k = H.pick([2, 3, 4, 5, 6, 7, 8, 9, 12, 13, 14]);\n      const d = (k / 10).toFixed(1);\n      exprStr = (k * k / 100).toFixed(2);\n      corr = `$${sign}${d}$`;\n      dists = [`$\\\\pm${d}$`, `$${sign ? '' : '-'}${d}$`, `$${sign}${(k / 100).toFixed(2)}$`, `$${sign}${exprStr}$`, `$\\\\pm${exprStr}$`];\n      sol = `$${exprStr}=(${d})^{2}$이므로 구하는 값은 ${corr}이다.`;\n    } else if (numType === 'dec') {\n      const d = H.pick([0.3, 0.5, 0.7, 1.3, 1.7, 2.5, 3.5, 4.2, 5.5, 6.3, 7.2]);\n      exprStr = String(d);\n      corr = `$${sign}\\\\sqrt{${d}}$`;\n      dists = [`$\\\\pm\\\\sqrt{${d}}$`, `$${sign ? '' : '-'}\\\\sqrt{${d}}$`, `$${sign}${d}$`, `$\\\\pm${d}$`, `$${sign}\\\\sqrt{${(d * 10).toFixed(0)}}$`];\n      sol = `구하는 값은 ${corr}이다.`;\n    } else if (numType === 'sqFrac') {\n      let p = H.randInt(1, 9), q = H.randInt(2, 11);\n      while (p === q || H.gcd(p, q) !== 1) { p = H.randInt(1, 9); q = H.randInt(2, 11); }\n      exprStr = `\\\\dfrac{${p * p}}{${q * q}}`;\n      corr = `$${sign}\\\\dfrac{${p}}{${q}}$`;\n      dists = [`$\\\\pm\\\\dfrac{${p}}{${q}}$`, `$${sign ? '' : '-'}\\\\dfrac{${p}}{${q}}$`, `$${sign}\\\\dfrac{${q}}{${p}}$`, `$${sign}\\\\dfrac{${p * p}}{${q * q}}$`, `$\\\\pm\\\\sqrt{\\\\dfrac{${p}}{${q}}}$`];\n      sol = `$\\\\sqrt{\\\\dfrac{${p * p}}{${q * q}}}=\\\\dfrac{${p}}{${q}}$이므로 구하는 값은 ${corr}이다.`;\n    } else {\n      // nonSqFrac\n      let p = H.randInt(1, 13), q = H.randInt(2, 13);\n      while (p === q || H.gcd(p, q) !== 1 || (_R.isSq(p) && _R.isSq(q))) { p = H.randInt(1, 13); q = H.randInt(2, 13); }\n      exprStr = `\\\\dfrac{${p}}{${q}}`;\n      corr = `$${sign}\\\\sqrt{\\\\dfrac{${p}}{${q}}}$`;\n      dists = [`$\\\\pm\\\\sqrt{\\\\dfrac{${p}}{${q}}}$`, `$${sign ? '' : '-'}\\\\sqrt{\\\\dfrac{${p}}{${q}}}$`, `$${sign}\\\\dfrac{${p}}{${q}}$`, `$\\\\pm\\\\dfrac{${p}}{${q}}$`, `$${sign}\\\\sqrt{\\\\dfrac{${q}}{${p}}}$`];\n      sol = `구하는 값은 ${corr}이다.`;\n    }\n    const mc = H.buildMC(corr, dists);\n    const stem = kind === 'plainRoot'\n      ? `제곱근 $${exprStr}$의 값을 고르시오.`\n      : `$${exprStr}$의 ${kind === 'pos' ? '양' : '음'}의 제곱근을 고르시오.`;\n    return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n  },\n\n  // 4. 두~세 제곱근의 합/차/제곱 (단답)\n  sqrtComboShort(PT, H, v = {}) {\n    const mode = v.mode || 'twoDiff';\n    if (mode === 'twoDiff' || mode === 'twoSum') {\n      const a = H.randInt(3, 12);\n      let b = H.randInt(3, 12);\n      while (b === a) b = H.randInt(3, 12);\n      const isSum = mode === 'twoSum';\n      const va = isSum ? -a : a;\n      const vb = isSum ? b : -b;\n      const ans = isSum ? (va + vb) : (va - vb);\n      const stem = isSum\n        ? `$${a * a}$의 음의 제곱근을 $A$, $(-${b})^{2}$의 양의 제곱근을 $B$라 할 때, $A+B$의 값을 구하시오.`\n        : `$${a * a}$의 양의 제곱근을 $a$, $(-${b})^{2}$의 음의 제곱근을 $b$라 할 때, $a-b$의 값을 구하시오.`;\n      const sol = isSum\n        ? `$A=-${a}$, $B=${b}$이므로 $A+B=${ans}$이다.`\n        : `$a=${a}$, $b=-${b}$이므로 $a-b=${a}-(-${b})=${ans}$이다.`;\n      return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n    }\n    if (mode === 'nestedTwo') {\n      const a = H.randInt(3, 11);\n      const b = H.pick([2, 3, 4, 5]);\n      const ans = a - (-b);\n      const stem = `$${a * a}$의 양의 제곱근을 $x$, $\\\\sqrt{${b ** 4}}$의 음의 제곱근을 $y$라 할 때, $x-y$의 값을 구하시오.`;\n      const sol = `$x=${a}$이고 $\\\\sqrt{${b ** 4}}=${b * b}$의 음의 제곱근은 $y=-${b}$이므로 $x-y=${ans}$이다.`;\n      return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n    }\n    if (mode === 'nestedSq') {\n      const a = H.pick([2, 3, 4, 5]);\n      const b = H.pick([2, 3, 4, 5]);\n      const ans = a + b * b;\n      const stem = `$\\\\sqrt{(-${a * a})^{2}}$의 양의 제곱근을 $a$, $\\\\sqrt{${b ** 4}}$의 음의 제곱근을 $b$라 할 때, $a+b^{2}$의 값을 구하시오.`;\n      const sol = `$\\\\sqrt{(-${a * a})^{2}}=${a * a}$이므로 $a=${a}$, $\\\\sqrt{${b ** 4}}=${b * b}$이므로 $b=-${b}$. 따라서 $a+b^{2}=${ans}$이다.`;\n      return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n    }\n    // threeSum\n    const a = H.pick([2, 3, 4, 5]);\n    const b = H.randInt(2, 9);\n    const c = H.randInt(3, 11);\n    const ans = -a + b + c;\n    const stem = `$\\\\sqrt{${a ** 4}}$의 음의 제곱근을 $a$, 제곱근 $${b * b}$을 $b$, $(-${c})^{2}$의 양의 제곱근을 $c$라 할 때, $a+b+c$의 값을 구하시오.`;\n    const sol = `$a=-${a}$, $b=${b}$, $c=${c}$이므로 $a+b+c=${ans}$이다.`;\n    return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n  },\n\n  // 5. 제곱근의 성질 단일항 계산 (단답 or 객관식)\n  sqrtPropSingle(PT, H, v = {}) {\n    const mode = v.mode || 'intSq';\n    const isShort = Boolean(v.isShort);\n    if (isShort) {\n      const a = H.randInt(2, 20);\n      let expr, ans, sol;\n      if (mode === 'posSq') { expr = `(\\\\sqrt{${a}})^{2}`; ans = a; }\n      else if (mode === 'negInSq') { expr = `(-\\\\sqrt{${a}})^{2}`; ans = a; }\n      else if (mode === 'negOutSq') { expr = `-(\\\\sqrt{${a}})^{2}`; ans = -a; }\n      else if (mode === 'bothNegSq') { expr = `-(-\\\\sqrt{${a}})^{2}`; ans = -a; }\n      else if (mode === 'radSqPos') { expr = `\\\\sqrt{${a}^{2}}`; ans = a; }\n      else if (mode === 'negRadSqPos') { expr = `-\\\\sqrt{${a}^{2}}`; ans = -a; }\n      else if (mode === 'radSqNeg') { expr = `\\\\sqrt{(-${a})^{2}}`; ans = a; }\n      else if (mode === 'negRadSqNeg') { expr = `-\\\\sqrt{(-${a})^{2}}`; ans = -a; }\n      else if (mode === 'plainSq') { expr = `\\\\sqrt{${a * a}}`; ans = a; }\n      else { expr = `-\\\\sqrt{${a * a}}`; ans = -a; }\n      const stem = `$${expr}$의 값을 구하시오.`;\n      sol = `$${expr}=${ans}$이다.`;\n      return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n    }\n    // 객관식 (분수, 소수, ±)\n    if (mode === 'pmSq') {\n      const k = H.randInt(4, 22);\n      const corr = `$\\\\pm${k}$`;\n      const dists = [`$${k}$`, `$-${k}$`, `$\\\\pm${k * k}$`, `$\\\\pm${k + 1}$`, `$\\\\pm\\\\sqrt{${k}}$`];\n      const mc = H.buildMC(corr, dists);\n      return { stem: `$\\\\pm\\\\sqrt{${k * k}}$의 값을 고르시오.`, choices: mc.choices, answer: mc.answer, solution: `$\\\\pm\\\\sqrt{${k * k}}=\\\\pm${k}$이다.`, svg: '' };\n    }\n    if (mode === 'frac') {\n      let p = H.randInt(1, 9), q = H.randInt(2, 13);\n      while (p === q || H.gcd(p, q) !== 1) { p = H.randInt(1, 9); q = H.randInt(2, 13); }\n      const sub = H.randInt(0, 4);\n      let expr, fAns;\n      if (sub === 0) { expr = `-(\\\\sqrt{\\\\dfrac{${p}}{${q}}})^{2}`; fAns = H.frac(-p, q); }\n      else if (sub === 1) { expr = `(-\\\\sqrt{\\\\dfrac{${p}}{${q}}})^{2}`; fAns = H.frac(p, q); }\n      else if (sub === 2) { expr = `\\\\sqrt{(-\\\\dfrac{${p}}{${q}})^{2}}`; fAns = H.frac(p, q); }\n      else if (sub === 3) { expr = `-\\\\sqrt{(-\\\\dfrac{${p}}{${q}})^{2}}`; fAns = H.frac(-p, q); }\n      else { expr = `\\\\sqrt{\\\\dfrac{${p * p}}{${q * q}}}`; fAns = H.frac(p, q); }\n      const mc = H.makeFracChoices5(fAns, [H.fNeg(fAns), H.frac(p * p, q * q), H.frac(-p * p, q * q)]);\n      return { stem: `$${expr}$의 값을 고르시오.`, choices: mc.choices, answer: mc.answer, solution: `$${expr}=${H.fmtFrac(fAns)}$이다.`, svg: '' };\n    }\n    // dec\n    const k = H.pick([2,3,4,5,6,7,8,9,11,12,13,14,15,16,18]);\n    const d = (k / 10).toFixed(1);\n    const dSq = (k * k / 100).toFixed(2);\n    const sub = H.randInt(0, 4);\n    let expr, ansStr, neg = false;\n    if (sub === 0) { expr = `-(-\\\\sqrt{${dSq}})^{2}`; ansStr = `-${dSq}`; neg = true; }\n    else if (sub === 1) { expr = `\\\\sqrt{(-${d})^{2}}`; ansStr = d; }\n    else if (sub === 2) { expr = `-\\\\sqrt{${dSq}}`; ansStr = `-${d}`; neg = true; }\n    else if (sub === 3) { expr = `(\\\\sqrt{${dSq}})^{2}`; ansStr = dSq; }\n    else { expr = `\\\\sqrt{${dSq}}`; ansStr = d; }\n    const corr = `$${ansStr}$`;\n    const other = (ansStr === d || ansStr === `-${d}`) ? dSq : d;\n    const dists = [\n      `$${neg ? ansStr.slice(1) : '-' + ansStr}$`,\n      `$${other}$`,\n      `$-${other}$`,\n      `$\\\\pm${d}$`,\n      `$${(k / 100).toFixed(2)}$`\n    ];\n    const mc = H.buildMC(corr, dists);\n    return { stem: `$${expr}$의 값을 고르시오.`, choices: mc.choices, answer: mc.answer, solution: `$${expr}=${ansStr}$이다.`, svg: '' };\n  },\n\n  // 6. 제곱근의 성질 사칙연산 (단답 or 객관식)\n  sqrtPropArith(PT, H, v = {}) {\n    const _R = globalThis._R1;\n    const mode = v.mode || 'int2Add';\n    const isShort = Boolean(v.isShort);\n\n    if (isShort) {\n      if (mode === 'int2Add' || mode === 'int2Sub') {\n        const t1 = _R.makePropTerm(H, false);\n        const t2 = _R.makePropTerm(H, false);\n        const op = mode === 'int2Add' ? '+' : '-';\n        const val = op === '+' ? t1.f.n + t2.f.n : t1.f.n - t2.f.n;\n        return {\n          stem: `$${t1.str}${op}${t2.str}$의 값을 구하시오.`,\n          choices: [], answer: String(val),\n          solution: `$${t1.f.n}${op}${t2.f.n}=${val}$이다.`, svg: ''\n        };\n      }\n      if (mode === 'int2Mul') {\n        const neg1 = H.randInt(0, 1) === 1;\n        const a = H.randInt(2, 11), b = H.randInt(2, 11);\n        const s1 = neg1 ? `-\\\\sqrt{${a}^{2}}` : `(-\\\\sqrt{${a}})^{2}`;\n        const s2 = `\\\\sqrt{(-${b})^{2}}`;\n        const val = (neg1 ? -a : a) * b;\n        return {\n          stem: `$${s1}\\\\times ${s2}$의 값을 구하시오.`,\n          choices: [], answer: String(val),\n          solution: `$${neg1 ? -a : a}\\\\times ${b}=${val}$이다.`, svg: ''\n        };\n      }\n      if (mode === 'int3Mix') {\n        const a = H.randInt(3, 15), b = H.randInt(2, 12), c = H.randInt(2, 10);\n        const val = a - b + c;\n        const stem = `$\\\\sqrt{${a * a}}-\\\\sqrt{(-${b})^{2}}+(-\\\\sqrt{${c}})^{2}$의 값을 구하시오.`;\n        return { stem, choices: [], answer: String(val), solution: `$${a}-${b}+${c}=${val}$이다.`, svg: '' };\n      }\n      if (mode === 'intOrderOps') {\n        const sub = H.randInt(0, 2);\n        if (sub === 0) {\n          const a = H.randInt(2, 9), b = H.randInt(2, 8), c = H.randInt(2, 7);\n          const val = a + b * c;\n          const stem = `$\\\\sqrt{(-${a})^{2}}+\\\\sqrt{${b * b}}\\\\div (-\\\\sqrt{\\\\dfrac{1}{${c}}})^{2}$의 값을 구하시오.`;\n          return { stem, choices: [], answer: String(val), solution: `$${a}+${b}\\\\div \\\\dfrac{1}{${c}}=${a}+${b * c}=${val}$이다.`, svg: '' };\n        }\n        if (sub === 1) {\n          const a = H.randInt(4, 12), k = H.randInt(2, 6), m = H.randInt(2, 7);\n          const val = a - m;\n          const stem = `$\\\\sqrt{${a * a}}-\\\\sqrt{(-${k})^{2}}\\\\times \\\\sqrt{\\\\dfrac{${m * m}}{${k * k}}}$의 값을 구하시오.`;\n          return { stem, choices: [], answer: String(val), solution: `$${a}-${k}\\\\times \\\\dfrac{${m}}{${k}}=${a}-${m}=${val}$이다.`, svg: '' };\n        }\n        const a = H.randInt(2, 9), b = H.randInt(2, 9), d = H.randInt(2, 6), q = H.randInt(2, 6);\n        const val = a + b + q;\n        const stem = `$(\\\\sqrt{${a}})^{2}+(-\\\\sqrt{${b}})^{2}+\\\\sqrt{${(d * q)}^{2}}\\\\div \\\\sqrt{(-${d})^{2}}$의 값을 구하시오.`;\n        return { stem, choices: [], answer: String(val), solution: `$${a}+${b}+${d * q}\\\\div ${d}=${val}$이다.`, svg: '' };\n      }\n      // coeffSq: (sqrt(a))^2 - (-k*sqrt(b))^2\n      const a = H.randInt(5, 25), k = H.randInt(2, 4), b = H.randInt(2, 6);\n      const val = a - k * k * b;\n      const stem = `$(\\\\sqrt{${a}})^{2}-(-${k}\\\\sqrt{${b}})^{2}$의 값을 구하시오.`;\n      return { stem, choices: [], answer: String(val), solution: `$${a}-${k * k * b}=${val}$이다.`, svg: '' };\n    }\n\n    // 객관식 (분수/소수 사칙연산)\n    if (mode === 'decArith') {\n      const k1 = H.pick([2,3,4,5,6,7,8,9]), k2 = H.pick([2,3,4,5,6,7,8,9,11,12,13,14,15,17]);\n      const d1 = (k1 / 10).toFixed(1), d2 = (k2 / 10).toFixed(1);\n      const ansDec = (-(k1 + k2) / 10).toFixed(1);\n      const corr = `$${ansDec}$`;\n      const dists = [\n        `$${((k1 + k2) / 10).toFixed(1)}$`,\n        `$${((k2 - k1) / 10).toFixed(1)}$`,\n        `$${((k1 - k2) / 10).toFixed(1)}$`,\n        `$${(-(k1 + k2 + 1) / 10).toFixed(1)}$`,\n        `$${(-(k1 + k2 - 1) / 10).toFixed(1)}$`\n      ];\n      const mc = H.buildMC(corr, dists);\n      const stem = `$-\\\\sqrt{${(k1 * k1 / 100).toFixed(2)}}-\\\\sqrt{(-${d2})^{2}}$의 값을 고르시오.`;\n      return { stem, choices: mc.choices, answer: mc.answer, solution: `$-${d1}-${d2}=${ansDec}$이다.`, svg: '' };\n    }\n    const t1 = _R.makePropTerm(H, true);\n    const t2 = _R.makePropTerm(H, H.randInt(0, 1) === 1);\n    const op = v.op || H.pick(['+', '-', '×', '÷']);\n    let fAns, opTex;\n    if (op === '+') { fAns = H.fAdd(t1.f, t2.f); opTex = '+'; }\n    else if (op === '-') { fAns = H.fSub(t1.f, t2.f); opTex = '-'; }\n    else if (op === '×') { fAns = H.fMul(t1.f, t2.f); opTex = '\\\\times '; }\n    else { fAns = H.fDiv(t1.f, t2.f); opTex = '\\\\div '; }\n    const mc = H.makeFracChoices5(fAns, [H.fNeg(fAns), H.fAdd(fAns, H.frac(1, 2))]);\n    const stem = `$${t1.str}${opTex}${t2.str}$의 값을 고르시오.`;\n    const sol = `$${H.fmtFrac(t1.f)}${opTex}${H.fmtFrac(t2.f)}=${H.fmtFrac(fAns)}$이다.`;\n    return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n  },\n\n  // 7. a>0 또는 a<0 일 때 sqrt((±ka)^2) 간단히 하기 (객관식)\n  signVarSimpleMC(PT, H, v = {}) {\n    const _R = globalThis._R1;\n    const pos = v.pos !== undefined ? v.pos : (H.randInt(0, 1) === 1);\n    const twoTerms = Boolean(v.twoTerms);\n    const cond = pos ? 'a>0' : 'a<0';\n\n    if (!twoTerms) {\n      const k = H.randInt(2, 14);\n      const inNeg = H.randInt(0, 1) === 1;\n      const outNeg = H.randInt(0, 1) === 1;\n      const expr = `${outNeg ? '-' : ''}\\\\sqrt{(${inNeg ? '-' : ''}${k}a)^{2}}`;\n      // |k a| = (pos ? k*a : -k*a)\n      const c = (pos ? k : -k) * (outNeg ? -1 : 1);\n      const corr = `$${_R.fmtMonomial(c, 'a')}$`;\n      const dists = [\n        `$${_R.fmtMonomial(-c, 'a')}$`,\n        `$${_R.fmtMonomial(c + 1, 'a')}$`,\n        `$${_R.fmtMonomial(c - 1, 'a')}$`,\n        `$${_R.fmtMonomial(k * k, 'a')}$`,\n        `$0$`\n      ];\n      const mc = H.buildMC(corr, dists);\n      const stem = `$${cond}$일 때, 다음 식을 간단히 한 결과를 고르시오.　$${expr}$`;\n      const sol = `$${cond}$이므로 $\\\\sqrt{(${inNeg ? '-' : ''}${k}a)^{2}}=${pos ? k : -k}a$이고, 따라서 결과는 ${corr}이다.`;\n      return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    }\n\n    const k1 = H.randInt(2, 9);\n    let k2 = H.randInt(2, 9);\n    while (k2 === k1) k2 = H.randInt(2, 9);\n    const out1 = H.pick([1, -1]), out2 = H.pick([1, -1]);\n    const in1 = H.pick([1, -1]), in2 = H.pick([1, -1]);\n    const t1 = `${out1 < 0 ? '-' : ''}\\\\sqrt{(${in1 < 0 ? '-' : ''}${k1}a)^{2}}`;\n    const t2 = `${out2 < 0 ? '-' : '+'}\\\\sqrt{(${in2 < 0 ? '-' : ''}${k2}a)^{2}}`;\n    const c1 = out1 * (pos ? k1 : -k1);\n    const c2 = out2 * (pos ? k2 : -k2);\n    const c = c1 + c2;\n    const corr = `$${_R.fmtMonomial(c, 'a')}$`;\n    const cand = [-c, k1 + k2, -(k1 + k2), k1 - k2, k2 - k1, c + 2, c - 2].filter(x => x !== c);\n    const dists = cand.map(x => `$${_R.fmtMonomial(x, 'a')}$`);\n    const mc = H.buildMC(corr, dists);\n    const stem = `$${cond}$일 때, 다음 식을 간단히 한 결과를 고르시오.　$${t1}${t2}$`;\n    const sol = `$${cond}$이므로 $(${_R.fmtMonomial(c1, 'a')})+(${_R.fmtMonomial(c2, 'a')})=${_R.fmtMonomial(c, 'a')}$이다.`;\n    return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n  },\n\n  // 8. 구간 조건에서 sqrt((x-p)^2) ± sqrt((x-q)^2) 간단히 하기 (단답 or 객관식)\n  signRangeExpr(PT, H, v = {}) {\n    const _R = globalThis._R1;\n    const mode = v.mode || 'singleRange';\n    const isShort = Boolean(v.isShort);\n    const vr = v.vr || 'x';\n\n    if (mode === 'zeroDiff') {\n      const k = H.randInt(2, 9);\n      const isTwo = Boolean(v.twoVar);\n      if (isTwo) {\n        const stem = `$a>b$일 때, 다음 식의 값을 구하시오.　$\\\\sqrt{(${k}b-${k}a)^{2}}-\\\\sqrt{(${k}a-${k}b)^{2}}$`;\n        return { stem, choices: [], answer: '0', solution: `$a>b$이므로 두 항이 모두 $${k}a-${k}b$로 같아 차는 $0$이다.`, svg: '' };\n      }\n      const c = H.randInt(2, 12);\n      const stem = `$a<${c}$일 때, 다음 식의 값을 구하시오.　$\\\\sqrt{(a-${c})^{2}}-\\\\sqrt{(${c}-a)^{2}}$`;\n      return { stem, choices: [], answer: '0', solution: `$a<${c}$이므로 두 항이 모두 $${c}-a$로 같아 차는 $0$이다.`, svg: '' };\n    }\n\n    if (mode === 'betweenConst' && isShort) {\n      const p = v.sym ? -H.randInt(2, 7) : H.randInt(0, 5);\n      const q = v.sym ? -p : (p + H.randInt(2, 7));\n      const negBoth = Boolean(v.negBoth);\n      const t1Str = p === 0 ? `\\\\sqrt{${vr}^{2}}` : `\\\\sqrt{(${vr}${p > 0 ? '-' + p : '+' + (-p)})^{2}}`;\n      const t2Str = `\\\\sqrt{(${vr}-${q})^{2}}`;\n      // For p < x < q: |x - p| = x - p, |x - q| = q - x => sum = q - p\n      const val = negBoth ? -(q - p) : (q - p);\n      const expr = negBoth ? `-${t1Str}-${t2Str}` : `${t1Str}+${t2Str}`;\n      const stem = `$${p}<${vr}<${q}$일 때, 다음 식의 값을 구하시오.　$${expr}$`;\n      const sol = `$${p}<${vr}<${q}$이므로 $|${vr}${p === 0 ? '' : (p > 0 ? '-' + p : '+' + (-p))}|=${vr}${p === 0 ? '' : (p > 0 ? '-' + p : '+' + (-p))}$, $|${vr}-${q}|=${q}-${vr}$. 따라서 값은 $${val}$이다.`;\n      return { stem, choices: [], answer: String(val), solution: sol, svg: '' };\n    }\n\n    if (mode === 'betweenLinearMC') {\n      const p = H.randInt(0, 5);\n      const q = p + H.randInt(2, 7);\n      const flip = H.randInt(0, 1) === 1;\n      // |x - p| - |x - q| = (x - p) - (q - x) = 2x - (p + q)\n      // or |x - q| - |x - p| = (q - x) - (x - p) = -2x + (p + q)\n      const c = flip ? -2 : 2;\n      const d = flip ? (p + q) : -(p + q);\n      const t1 = p === 0 ? `\\\\sqrt{(-${vr})^{2}}` : `\\\\sqrt{(${vr}-${p})^{2}}`;\n      const t2 = `\\\\sqrt{(${q}-${vr})^{2}}`;\n      const expr = flip ? `${t2}-${t1}` : `${t1}-${t2}`;\n      const corr = `$${_R.fmtLinearVar(c, d, vr)}$`;\n      const dists = [\n        `$${_R.fmtLinearVar(-c, -d, vr)}$`,\n        `$${_R.fmtLinearVar(c, -d, vr)}$`,\n        `$${_R.fmtLinearVar(-c, d, vr)}$`,\n        `$${q - p}$`,\n        `$${p - q}$`\n      ];\n      const mc = H.buildMC(corr, dists);\n      const stem = `$${p}<${vr}<${q}$일 때, 다음 식을 간단히 한 결과를 고르시오.　$${expr}$`;\n      const sol = `$${p}<${vr}<${q}$이므로 각 절댓값을 풀면 ${corr}이다.`;\n      return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    }\n\n    if (mode === 'doubleSameMC') {\n      const c = H.randInt(2, 9);\n      const gt = H.randInt(0, 1) === 1;\n      const cond = gt ? `${vr}>${c}` : `${vr}<${c}`;\n      const expr = `\\\\sqrt{(${vr}-${c})^{2}}+\\\\sqrt{(${c}-${vr})^{2}}`;\n      const cx = gt ? 2 : -2, cd = gt ? -2 * c : 2 * c;\n      const corr = `$${_R.fmtLinearVar(cx, cd, vr)}$`;\n      const dists = [\n        `$${_R.fmtLinearVar(-cx, -cd, vr)}$`,\n        `$${_R.fmtLinearVar(cx / 2, cd / 2, vr)}$`,\n        `$${_R.fmtLinearVar(cx, -cd, vr)}$`,\n        `$0$`,\n        `$${2 * c}$`\n      ];\n      const mc = H.buildMC(corr, dists);\n      const stem = `$${cond}$일 때, 다음 식을 간단히 한 결과를 고르시오.　$${expr}$`;\n      const sol = `$${cond}$이므로 두 항이 모두 $${_R.fmtLinearVar(cx / 2, cd / 2, vr)}$이 되어 합은 ${corr}이다.`;\n      return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    }\n\n    // singleRange MC: x < c or x > c, ±sqrt((x-c)^2) or sqrt((c-x)^2)\n    const c = H.randNonZero(-8, 8);\n    const gt = H.randInt(0, 1) === 1;\n    const outNeg = H.randInt(0, 1) === 1;\n    const revIn = H.randInt(0, 1) === 1;\n    const cond = gt ? `${vr}>${c}` : `${vr}<${c}`;\n    const inner = revIn\n      ? (c > 0 ? `${c}-${vr}` : `${c}-${vr}`)\n      : (c > 0 ? `${vr}-${c}` : `${vr}+${-c}`);\n    const expr = `${outNeg ? '-' : ''}\\\\sqrt{(${inner})^{2}}`;\n    // |x - c| = (gt ? x - c : -x + c)\n    const cx = (gt ? 1 : -1) * (outNeg ? -1 : 1);\n    const cd = (gt ? -c : c) * (outNeg ? -1 : 1);\n    const corr = `$${_R.fmtLinearVar(cx, cd, vr)}$`;\n    const dists = [\n      `$${_R.fmtLinearVar(-cx, -cd, vr)}$`,\n      `$${_R.fmtLinearVar(cx, -cd, vr)}$`,\n      `$${_R.fmtLinearVar(-cx, cd, vr)}$`,\n      `$${_R.fmtLinearVar(2 * cx, cd, vr)}$`,\n      `$${Math.abs(c)}$`\n    ];\n    const mc = H.buildMC(corr, dists);\n    const stem = `$${cond}$일 때, 다음 식을 간단히 한 결과를 고르시오.　$${expr}$`;\n    const sol = `$${cond}$이므로 부호를 판별하여 근호를 벗기면 ${corr}이다.`;\n    return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n  },\n\n  // 9. 두 문자 a, b 부호 조건 식 간단히 하기 (객관식)\n  signTwoVarMC(PT, H, v = {}) {\n    const _R = globalThis._R1;\n    const mode = v.mode || 'lin2';\n    if (mode === 'prod') {\n      // a < 0, b > 0: sqrt((ka)^2) * sqrt((-mb)^2) - (-sqrt(-ab))^2  (or - sqrt((-ab)^2))\n      const k = H.randInt(2, 6), m = H.randInt(1, 4);\n      // |ka| = -ka, |-mb| = mb => product = -k*m*a*b\n      // (-sqrt(-ab))^2 = -ab (since -ab > 0)\n      // diff = -k*m*ab - (-ab) = -(k*m - 1)*ab\n      const c = -(k * m - 1);\n      const corr = `$${c}ab$`;\n      const dists = [`$${-c}ab$`, `$-${k * m + 1}ab$`, `$${k * m + 1}ab$`, `$-${k * m}ab$`, `$${k * m}ab$`];\n      const mc = H.buildMC(corr, dists);\n      const mStr = m === 1 ? '-b' : `-${m}b`;\n      const stem = `$a<0$, $b>0$일 때, 다음 식을 간단히 한 결과를 고르시오.　$\\\\sqrt{(${k}a)^{2}}\\\\times \\\\sqrt{(${mStr})^{2}}-(-\\\\sqrt{-ab})^{2}$`;\n      const sol = `$a<0$, $b>0$이므로 $(-${k}a)(${m === 1 ? '' : m}b)-(-ab)=${c}ab$이다.`;\n      return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    }\n    if (mode === 'diffOne') {\n      // a > 0, b < 0: sqrt((ka - b)^2) or sqrt((b - ka)^2) => ka - b\n      const k = H.randInt(2, 6);\n      const rev = H.randInt(0, 1) === 1;\n      const expr = rev ? `\\\\sqrt{(b-${k}a)^{2}}` : `\\\\sqrt{(${k}a-b)^{2}}`;\n      const corr = `$${_R.fmtTwoVar(k, -1)}$`;\n      const dists = [\n        `$${_R.fmtTwoVar(-k, 1)}$`,\n        `$${_R.fmtTwoVar(k, 1)}$`,\n        `$${_R.fmtTwoVar(-k, -1)}$`,\n        `$${_R.fmtTwoVar(k + 1, -1)}$`\n      ];\n      const mc = H.buildMC(corr, dists);\n      const stem = `$a>0$, $b<0$일 때, 다음 식을 간단히 한 결과를 고르시오.　$${expr}$`;\n      const sol = `$a>0$, $b<0$이므로 $${k}a-b>0$이다. 따라서 ${corr}이다.`;\n      return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    }\n    // lin2 or lin3: a > 0, b < 0\n    const k1 = H.randInt(2, 5), k2 = H.randInt(1, 4);\n    const sub = H.randInt(0, 2);\n    let expr, ca, cb;\n    if (sub === 0) {\n      // sqrt((k1*a)^2) + sqrt((k2*b)^2) = k1*a - k2*b\n      expr = `\\\\sqrt{(${k1}a)^{2}}+\\\\sqrt{(${k2 === 1 ? '' : k2}b)^{2}}`;\n      ca = k1; cb = -k2;\n    } else if (sub === 1) {\n      // sqrt((k1*a)^2) - sqrt((k2*b)^2) = k1*a + k2*b\n      expr = `\\\\sqrt{(${k1}a)^{2}}-\\\\sqrt{(${k2 === 1 ? '' : k2}b)^{2}}`;\n      ca = k1; cb = k2;\n    } else {\n      // sqrt((k1*a - b)^2) - sqrt(a^2) + sqrt(b^2) = (k1*a - b) - a + (-b) = (k1-1)a - 2b\n      expr = `\\\\sqrt{(${k1}a-b)^{2}}-\\\\sqrt{a^{2}}+\\\\sqrt{b^{2}}`;\n      ca = k1 - 1; cb = -2;\n    }\n    const corr = `$${_R.fmtTwoVar(ca, cb)}$`;\n    const dists = [\n      `$${_R.fmtTwoVar(ca, -cb)}$`,\n      `$${_R.fmtTwoVar(-ca, cb)}$`,\n      `$${_R.fmtTwoVar(-ca, -cb)}$`,\n      `$${_R.fmtTwoVar(ca + 1, cb)}$`,\n      `$${_R.fmtTwoVar(ca, cb + 1)}$`\n    ];\n    const mc = H.buildMC(corr, dists);\n    const stem = `$a>0$, $b<0$일 때, 다음 식을 간단히 한 결과를 고르시오.　$${expr}$`;\n    const sol = `$a>0$, $b<0$이므로 $|a|=a$, $|b|=-b$를 적용하면 ${corr}이다.`;\n    return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n  },\n\n  // 10. sqrt(Ax) 자연수 만들기 - 가장 작은 자연수 x (단답)\n  makeNatMul(PT, H, v = {}) {\n    const _R = globalThis._R1;\n    const mode = v.mode || 'int';\n    if (mode === 'frac') {\n      // sqrt((A*x)/B) where gcd(A, B) = 1\n      const B = H.pick([3, 5, 7, 11]);\n      const k = H.pick([2, 3, 4]);\n      const sfA = H.pick([2, 3, 5, 6, 7].filter(x => H.gcd(x, B) === 1));\n      const A = k * k * sfA;\n      const ans = sfA * B;\n      const stem = `다음 수 $\\\\sqrt{\\\\dfrac{${A}x}{${B}}}$가 자연수가 되도록 하는 가장 작은 자연수 $x$를 구하시오.`;\n      const sol = `$${A}=${H.fmtPrimeFactors(H.primeFactors(A))}$이므로 분모 $${B}$를 약분하고 지수를 짝수로 만드는 가장 작은 $x$는 $${sfA}\\\\times ${B}=${ans}$이다.`;\n      return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n    }\n    if (mode === 'factored') {\n      const primes = H.sample([2, 3, 5, 7, 11], 2).sort((a, b) => a - b);\n      const e1 = H.pick([1, 2, 3]);\n      let e2 = H.pick([1, 2, 3]);\n      if (e1 % 2 === 0 && e2 % 2 === 0) e2 = 1;\n      const ans = (e1 % 2 === 1 ? primes[0] : 1) * (e2 % 2 === 1 ? primes[1] : 1);\n      const f1 = e1 === 1 ? String(primes[0]) : `${primes[0]}^{${e1}}`;\n      const f2 = e2 === 1 ? String(primes[1]) : `${primes[1]}^{${e2}}`;\n      const stem = `다음 수 $\\\\sqrt{${f1}\\\\times ${f2}\\\\times x}$가 자연수가 되도록 하는 가장 작은 자연수 $x$를 구하시오.`;\n      const sol = `소인수의 지수가 모두 짝수가 되어야 하므로 가장 작은 자연수 $x$는 $${ans}$이다.`;\n      return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n    }\n    // mode === 'int'\n    const k = H.pick([1, 2, 3, 4, 5, 6]);\n    const sf = H.pick([2, 3, 5, 6, 7, 10, 11, 13, 14, 15]);\n    const A = k * k * sf;\n    const stem = `다음 수 $\\\\sqrt{${A}x}$가 자연수가 되도록 하는 가장 작은 자연수 $x$를 구하시오.`;\n    const sol = `$${A}=${H.fmtPrimeFactors(H.primeFactors(A))}$이므로 지수가 홀수인 소인수의 곱인 $x=${sf}$이다.`;\n    return { stem, choices: [], answer: String(sf), solution: sol, svg: '' };\n  },\n\n  // 11. sqrt(A/x) 자연수 만들기 - 가장 작은 자연수 x (단답)\n  makeNatDiv(PT, H, v = {}) {\n    const mode = v.mode || 'int';\n    if (mode === 'factored') {\n      const primes = H.sample([2, 3, 5, 7, 11], 2).sort((a, b) => a - b);\n      const e1 = H.pick([2, 3, 4, 5]);\n      let e2 = H.pick([1, 2, 3]);\n      if (e1 % 2 === 0 && e2 % 2 === 0) e2 = 1;\n      const ans = (e1 % 2 === 1 ? primes[0] : 1) * (e2 % 2 === 1 ? primes[1] : 1);\n      const f1 = `${primes[0]}^{${e1}}`;\n      const f2 = e2 === 1 ? String(primes[1]) : `${primes[1]}^{${e2}}`;\n      const stem = `다음 수 $\\\\sqrt{\\\\dfrac{${f1}\\\\times ${f2}}{x}}$가 자연수가 되도록 하는 가장 작은 자연수 $x$를 구하시오.`;\n      const sol = `지수가 홀수인 소인수를 약분해야 하므로 가장 작은 자연수 $x$는 $${ans}$이다.`;\n      return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n    }\n    const k = H.pick([2, 3, 4, 5, 6, 7, 8, 10, 11, 12]);\n    const sf = H.pick([2, 3, 5, 6, 7, 10, 11, 14, 15, 21, 22]);\n    const A = k * k * sf;\n    const stem = `다음 수 $\\\\sqrt{\\\\dfrac{${A}}{x}}$가 자연수가 되도록 하는 가장 작은 자연수 $x$를 구하시오.`;\n    const sol = `$${A}=${H.fmtPrimeFactors(H.primeFactors(A))}$이므로 가장 작은 자연수 $x$는 $${sf}$이다.`;\n    return { stem, choices: [], answer: String(sf), solution: sol, svg: '' };\n  },\n\n  // 12. sqrt(A ± x) 자연수 만들기 - 가장 작은 자연수 x (단답)\n  makeNatAddSub(PT, H, v = {}) {\n    const _R = globalThis._R1;\n    const isAdd = v.isAdd !== undefined ? v.isAdd : true;\n    if (isAdd) {\n      const A = _R.pickNonSq(H, 5, 95);\n      const nextR = Math.floor(Math.sqrt(A)) + 1;\n      const ans = nextR * nextR - A;\n      const stem = `다음 수 $\\\\sqrt{${A}+x}$가 자연수가 되도록 하는 가장 작은 자연수 $x$를 구하시오.`;\n      const sol = `$${A}$보다 큰 가장 작은 제곱수는 $${nextR * nextR}$이므로 $x=${nextR * nextR}-${A}=${ans}$이다.`;\n      return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n    }\n    const A = H.randInt(8, 135);\n    const prevR = Math.ceil(Math.sqrt(A)) - 1; // strictly smaller square\n    const ans = A - prevR * prevR;\n    const stem = `다음 수 $\\\\sqrt{${A}-x}$가 자연수가 되도록 하는 가장 작은 자연수 $x$를 구하시오.`;\n    const sol = `$${A}$보다 작은 가장 큰 제곱수는 $${prevR * prevR}$이므로 $x=${A}-${prevR * prevR}=${ans}$이다.`;\n    return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n  },\n\n  // 13. 자연수/정수 조건 심화 (합, 개수, 최대/최소, 두 식 동시, 단답)\n  makeNatAdvanced(PT, H, v = {}) {\n    const _R = globalThis._R1;\n    const mode = v.mode || 'sumSub';\n\n    if (mode === 'sumSub') {\n      const k = v.coeff || 1;\n      const vr = v.vr || 'x';\n      const A = k === 1 ? H.randInt(14, 48) : (k * H.randInt(16, 40));\n      const xs = [];\n      for (let m = 1; m * m < A; m++) {\n        const diff = A - m * m;\n        if (diff > 0 && diff % k === 0) xs.push(diff / k);\n      }\n      const sum = xs.reduce((a, b) => a + b, 0);\n      const kStr = k === 1 ? vr : `${k}${vr}`;\n      const stem = `다음 수 $\\\\sqrt{${A}-${kStr}}$가 자연수가 되도록 하는 자연수 $${vr}$의 값의 합을 구하시오.`;\n      const sol = `가능한 $${vr}$의 값은 $${xs.sort((a,b)=>a-b).join(', ')}$이므로 합은 $${sum}$이다.`;\n      return { stem, choices: [], answer: String(sum), solution: sol, svg: '' };\n    }\n\n    if (mode === 'sumDiv') {\n      const sf = H.pick([2, 3, 5, 6, 7]);\n      const k = H.pick([4, 6, 8, 9, 10, 12]);\n      const A = k * k * sf;\n      const divs = H.divisors(k);\n      const ns = divs.map(d => sf * d * d);\n      const sum = ns.reduce((a, b) => a + b, 0);\n      const stem = `다음 수 $\\\\sqrt{\\\\dfrac{${A}}{n}}$가 자연수가 되도록 하는 자연수 $n$의 값의 합을 구하시오.`;\n      const sol = `$n=${sf}\\\\times (${k}의\\ 약수)^2$이므로 가능한 $n$은 $${ns.join(', ')}$이고 합은 $${sum}$이다.`;\n      return { stem, choices: [], answer: String(sum), solution: sol, svg: '' };\n    }\n\n    if (mode === 'countIntSub') {\n      const k = v.coeff || 1;\n      const vr = v.vr || 'x';\n      const A = k === 1 ? H.randInt(16, 175) : (k * H.randInt(15, 45));\n      const xs = [];\n      // Integer includes 0!\n      for (let m = 0; m * m < A; m++) {\n        const diff = A - m * m;\n        if (diff > 0 && diff % k === 0) xs.push(diff / k);\n      }\n      const kStr = k === 1 ? vr : `${k}${vr}`;\n      const stem = `주어진 수 $\\\\sqrt{${A}-${kStr}}$가 정수가 되도록 하는 자연수 $${vr}$의 개수를 구하시오.`;\n      const sol = `$${A}-${kStr}$가 $0$ 또는 제곱수가 되는 자연수 $${vr}$는 모두 $${xs.length}$개이다.`;\n      return { stem, choices: [], answer: String(xs.length), solution: sol, svg: '' };\n    }\n\n    if (mode === 'twoSmallestDiff') {\n      const A = _R.pickNonSq(H, 40, 320);\n      const rA = Math.floor(Math.sqrt(A)) + 1;\n      const x = rA * rA - A;\n      const sf = H.pick([2, 3, 5, 6, 7, 10]);\n      const k = H.pick([3, 4, 5, 6]);\n      const B = k * k * sf;\n      const y = sf;\n      const ans = x + y;\n      const stem = `$\\\\sqrt{${A}+x}$와 $\\\\sqrt{${B}y}$가 각각 자연수가 되도록 하는 가장 작은 자연수 $x$, $y$에 대하여 $x+y$의 값을 구하시오.`;\n      const sol = `$x=${rA * rA}-${A}=${x}$, $y=${y}$이므로 $x+y=${ans}$이다.`;\n      return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n    }\n\n    if (mode === 'bothNat') {\n      // Valid (A, x) where both sqrt(A*x) and sqrt(A-x) are natural and x is unique\n      const valid = [\n        [12, 3], [18, 2], [45, 20], [48, 12], [72, 8], [108, 27],\n        [112, 63], [147, 3], [150, 6], [180, 80], [192, 48], [240, 15], [242, 98], [245, 20]\n      ];\n      // Filter to ensure uniqueness: sqrt(A*x) natural => x = sf(A)*t^2, and A - x = u^2 > 0\n      const clean = valid.filter(([A, x]) => {\n        const sf = _R.squareFreePart(A);\n        let cnt = 0;\n        for (let t = 1; sf * t * t < A; t++) {\n          const rem = A - sf * t * t;\n          if (_R.isSq(rem)) cnt++;\n        }\n        return cnt === 1 && _R.isSq(A * x) && _R.isSq(A - x);\n      });\n      const [A, x] = H.pick(clean);\n      const stem = `$\\\\sqrt{${A}x}$와 $\\\\sqrt{${A}-x}$가 모두 자연수가 되도록 하는 자연수 $x$의 값을 구하시오.`;\n      const sol = `$${A}=${H.fmtPrimeFactors(H.primeFactors(A))}$이므로 $x=${_R.squareFreePart(A)}k^{2}$ 꼴이고 $${A}-x$가 제곱수가 되는 자연수는 $x=${x}$이다.`;\n      return { stem, choices: [], answer: String(x), solution: sol, svg: '' };\n    }\n\n    if (mode === 'minMaxSub') {\n      const A = _R.pickNonSq(H, 12, 60);\n      const rMax = Math.floor(Math.sqrt(A));\n      const minX = A - rMax * rMax; // largest square <= A\n      const maxX = A - 1;           // smallest square = 1\n      const isSum = Boolean(v.isSum);\n      const ans = isSum ? (minX + maxX) : (maxX - minX);\n      const stem = isSum\n        ? `$\\\\sqrt{${A}-x}$가 자연수가 되도록 하는 가장 작은 자연수 $x$의 값을 $a$, 가장 큰 자연수 $x$의 값을 $b$라 할 때, $a+b$의 값을 구하시오.`\n        : `$\\\\sqrt{${A}-x}$가 자연수가 되도록 하는 자연수 $x$의 값 중 가장 큰 값과 가장 작은 값의 차를 구하시오.`;\n      const sol = `가장 작은 $x=${A}-${rMax * rMax}=${minX}$, 가장 큰 $x=${A}-1=${maxX}$이므로 구하는 값은 $${ans}$이다.`;\n      return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n    }\n\n    if (mode === 'maxDiffNat') {\n      const A = _R.pickNonSq(H, 30, 120);\n      const rA = Math.floor(Math.sqrt(A));\n      let B = _R.pickNonSq(H, 6, 30);\n      let rB = Math.floor(Math.sqrt(B)) + 1;\n      while (rA <= rB) { B = _R.pickNonSq(H, 6, 30); rB = Math.floor(Math.sqrt(B)) + 1; }\n      const x = A - rA * rA;\n      const y = rB * rB - B;\n      const ans = x + y;\n      const stem = `$\\\\sqrt{${A}-x}-\\\\sqrt{y+${B}}$의 값이 가장 큰 자연수가 되도록 하는 자연수 $x$, $y$에 대하여 $x+y$의 값을 구하시오.`;\n      const sol = `$\\\\sqrt{${A}-x}$가 최대일 때 $x=${A}-${rA * rA}=${x}$, $\\\\sqrt{y+${B}}$가 최소일 때 $y=${rB * rB}-${B}=${y}$이므로 $x+y=${ans}$이다.`;\n      return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n    }\n\n    // minProdNat\n    const A = _R.pickNonSq(H, 5, 35);\n    const B = _R.pickNonSq(H, 10, 45);\n    const rA = Math.floor(Math.sqrt(A)) + 1;\n    const rB = Math.floor(Math.sqrt(B));\n    const x = rA * rA - A;\n    const y = B - rB * rB;\n    const ans = x * y;\n    const stem = `$\\\\sqrt{${A}+x}$와 $\\\\sqrt{${B}-y}$가 자연수가 되도록 하는 자연수 $x$, $y$에 대하여 $xy$의 최솟값을 구하시오.`;\n    const sol = `$x$의 최솟값은 $${rA * rA}-${A}=${x}$, $y$의 최솟값은 $${B}-${rB * rB}=${y}$이므로 $xy$의 최솟값은 $${ans}$이다.`;\n    return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n  },\n\n  // 14. 제곱근의 대소 비교 (5지선다 객관식)\n  compareSqrtMC(PT, H, v = {}) {\n    const _R = globalThis._R1;\n    const mode = v.mode || 'intVsRad';\n    const askTrue = v.askTrue !== undefined ? v.askTrue : (H.randInt(0, 1) === 1);\n    const used = new Set();\n    const pairs = [];\n    for (let tries = 0; tries < 200 && pairs.length < 5; tries++) {\n      const p = _R.makeSqrtPair(H, mode);\n      const key = `${p.lStr}|${p.rStr}`;\n      if (used.has(key) || Math.abs(p.lVal - p.rVal) < 1e-6) continue;\n      used.add(key);\n      pairs.push(p);\n    }\n    const fmtChoice = (p, makeCorr) => {\n      const ts = p.lVal < p.rVal ? '<' : '>';\n      const s = makeCorr ? ts : (ts === '<' ? '>' : '<');\n      return `$${p.lStr} ${s} ${p.rStr}$`;\n    };\n    const corr = fmtChoice(pairs[0], askTrue);\n    const dists = pairs.slice(1).map(p => fmtChoice(p, !askTrue));\n    const mc = H.buildMC(corr, dists);\n    const stem = askTrue ? '다음 중 두 수의 대소 관계가 옳은 것은?' : '다음 중 두 수의 대소 관계가 옳지 않은 것은?';\n    const ts0 = pairs[0].lVal < pairs[0].rVal ? '<' : '>';\n    const sol = askTrue\n      ? `제곱하여 비교하면 $${pairs[0].lStr} ${ts0} ${pairs[0].rStr}$가 옳다.`\n      : `제곱하여 비교하면 $${pairs[0].lStr} ${ts0} ${pairs[0].rStr}$이므로 ${corr}는 옳지 않다.`;\n    return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n  },\n\n  // 15. 제곱근 부등식을 만족하는 자연수 x의 개수 / 합 (단답)\n  sqrtIneqShort(PT, H, v = {}) {\n    const mode = v.mode || 'between';\n    const askSum = Boolean(v.askSum);\n    let ineqStr, lo, hi;\n\n    if (mode === 'upperOnly') {\n      const b = H.randInt(3, 9);\n      const leq = H.randInt(0, 1) === 1;\n      ineqStr = leq ? `\\\\sqrt{x}\\\\leq ${b}` : `\\\\sqrt{x}<${b}`;\n      lo = 1; hi = leq ? b * b : b * b - 1;\n    } else if (mode === 'negBetween') {\n      const a = H.randInt(1, 4);\n      const b = a + H.randInt(2, 4);\n      const leq = H.randInt(0, 1) === 1;\n      ineqStr = leq ? `-${b}\\\\leq -\\\\sqrt{x}\\\\leq -${a}` : `-${b}<-\\\\sqrt{x}<-${a}`;\n      lo = leq ? a * a : a * a + 1;\n      hi = leq ? b * b : b * b - 1;\n    } else if (mode === 'xBetweenRads') {\n      const a = H.randInt(2, 20);\n      const b = a + H.randInt(18, 65);\n      ineqStr = `\\\\sqrt{${a}}<x<\\\\sqrt{${b}}`;\n      lo = Math.floor(Math.sqrt(a)) + 1;\n      hi = Math.ceil(Math.sqrt(b)) - 1;\n    } else if (mode === 'kx') {\n      const k = H.pick([2, 3, 4]);\n      const a = H.randInt(2, 5);\n      const b = a + H.randInt(2, 4);\n      const leqL = H.randInt(0, 1) === 1;\n      ineqStr = `${a}${leqL ? '\\\\leq' : '<'}\\\\sqrt{${k}x}<${b}`;\n      lo = leqL ? Math.ceil((a * a) / k) : Math.floor((a * a) / k) + 1;\n      hi = Math.ceil((b * b) / k) - 1;\n    } else if (mode === 'shift') {\n      const a = H.randInt(2, 6);\n      const b = a + 1;\n      const c = H.randNonZero(-5, 5);\n      const leqL = H.randInt(0, 1) === 1;\n      ineqStr = `${a}${leqL ? '\\\\leq' : '<'}\\\\sqrt{x${c > 0 ? '+' + c : c}}<${b}`;\n      lo = Math.max(1, (leqL ? a * a : a * a + 1) - c);\n      hi = (b * b - 1) - c;\n    } else if (mode === 'div') {\n      const d = H.pick([2, 3, 4]);\n      const a = H.randInt(2, 4);\n      const b = a + H.randInt(1, 2);\n      const c = H.randInt(0, 2);\n      const leq = H.randInt(0, 1) === 1;\n      const numStr = c === 0 ? 'x' : `x+${c}`;\n      ineqStr = `${a}${leq ? '\\\\leq' : '<'}\\\\sqrt{\\\\dfrac{${numStr}}{${d}}}${leq ? '\\\\leq' : '<'}${b}`;\n      lo = Math.max(1, (leq ? a * a * d : a * a * d + 1) - c);\n      hi = (leq ? b * b * d : b * b * d - 1) - c;\n    } else if (mode === 'outCoeff') {\n      const k = H.pick([2, 3]);\n      const a = H.randInt(3, 6);\n      const b = a + H.randInt(2, 4);\n      ineqStr = `${a}<${k}\\\\sqrt{x}<${b}`;\n      lo = Math.floor((a * a) / (k * k)) + 1;\n      hi = Math.ceil((b * b) / (k * k)) - 1;\n    } else if (mode === 'decLower') {\n      const aInt = H.randInt(2, 5);\n      const d = H.randInt(1, 8);\n      const a = aInt + d / 10;\n      const b = aInt + 1;\n      ineqStr = `${a.toFixed(1)}<\\\\sqrt{x}<${b}`;\n      lo = Math.floor(a * a) + 1;\n      hi = b * b - 1;\n    } else {\n      // plain between: a < sqrt(x) < b\n      const a = H.randInt(2, 7);\n      const b = a + H.randInt(1, 2);\n      ineqStr = `${a}<\\\\sqrt{x}<${b}`;\n      lo = a * a + 1;\n      hi = b * b - 1;\n    }\n\n    const cnt = Math.max(0, hi - lo + 1);\n    const sum = cnt > 0 ? Math.trunc((lo + hi) * cnt / 2) : 0;\n    const ans = askSum ? sum : cnt;\n    const stem = askSum\n      ? `부등식 $${ineqStr}$에서 조건을 만족하는 자연수 $x$의 합을 구하시오.`\n      : `부등식 $${ineqStr}$에서 조건을 만족하는 자연수 $x$의 개수를 구하시오.`;\n    const sol = askSum\n      ? `조건을 만족하는 자연수 $x$는 $${lo}$부터 $${hi}$까지이므로 합은 $\\\\dfrac{(${lo}+${hi})\\\\times ${cnt}}{2}=${sum}$이다.`\n      : `조건을 만족하는 자연수 $x$는 $${lo}$부터 $${hi}$까지 모두 $${cnt}$개이다.`;\n    return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n  }\n};\n"+'\n}')(S,S);
const FN={};
FN["y91010001"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtConceptMC\"](PT, H, {\"askTrue\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010002"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtConceptMC\"](PT, H, {\"askTrue\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010003"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"nonSqInt\",\"verb\":\"all\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010004"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"nestedSqrtFrac\",\"verb\":\"all\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010005"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"nestedSqrtInt\",\"verb\":\"all\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010006"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"negSqParen\",\"verb\":\"all\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010007"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"sqInt\",\"verb\":\"all\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010008"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"sqFrac\",\"verb\":\"all\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010009"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"nonSqFrac\",\"verb\":\"all\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010010"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"nonSqDec\",\"verb\":\"all\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010011"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"sqDec\",\"verb\":\"all\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010012"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"singleSqrt\"](PT, H, {\"kind\":\"plainRoot\",\"numType\":\"nonSqInt\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010013"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"singleSqrt\"](PT, H, {\"kind\":\"plainRoot\",\"numType\":\"dec\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010014"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"singleSqrt\"](PT, H, {\"kind\":\"plainRoot\",\"numType\":\"nonSqFrac\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010015"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"singleSqrt\"](PT, H, {\"kind\":\"plainRoot\",\"numType\":\"sqFrac\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010016"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"singleSqrt\"](PT, H, {\"kind\":\"plainRoot\",\"numType\":\"negSqParen\",\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010017"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"singleSqrt\"](PT, H, {\"kind\":\"neg\",\"numType\":\"sqDec\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010018"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"singleSqrt\"](PT, H, {\"kind\":\"pos\",\"numType\":\"sqInt\",\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010019"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"singleSqrt\"](PT, H, {\"kind\":\"pos\",\"numType\":\"nonSqInt\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010020"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"singleSqrt\"](PT, H, {\"kind\":\"neg\",\"numType\":\"nonSqInt\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010021"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"singleSqrt\"](PT, H, {\"kind\":\"neg\",\"numType\":\"nonSqFrac\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010022"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"singleSqrt\"](PT, H, {\"kind\":\"pos\",\"numType\":\"dec\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010023"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"sqInt\",\"verb\":\"squared\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010024"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"sqDec\",\"verb\":\"squared\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010025"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"sqFrac\",\"verb\":\"squared\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010026"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"nonSqInt\",\"verb\":\"squared\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010027"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"nonSqFrac\",\"verb\":\"squared\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010028"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"nonSqInt\",\"verb\":\"radical\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010029"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"nonSqDec\",\"verb\":\"radical\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010030"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"nonSqFrac\",\"verb\":\"radical\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010031"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"nestedSqrtInt\",\"verb\":\"radical\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010032"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"nestedSqrtFrac\",\"verb\":\"radical\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010033"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"nestedSqrtDec\",\"verb\":\"radical\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010034"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"zeroVal\",\"verb\":\"all\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010035"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"findSqrtMC\"](PT, H, {\"mode\":\"negVal\",\"verb\":\"all\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010036"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtComboShort\"](PT, H, {\"mode\":\"twoDiff\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010037"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtComboShort\"](PT, H, {\"mode\":\"twoSum\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010038"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtComboShort\"](PT, H, {\"mode\":\"nestedTwo\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010039"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtComboShort\"](PT, H, {\"mode\":\"threeSum\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010040"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtComboShort\"](PT, H, {\"mode\":\"nestedSq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010041"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropSingle\"](PT, H, {\"mode\":\"posSq\",\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010042"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropSingle\"](PT, H, {\"mode\":\"negInSq\",\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010043"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropSingle\"](PT, H, {\"mode\":\"negOutSq\",\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010044"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropSingle\"](PT, H, {\"mode\":\"bothNegSq\",\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010045"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropSingle\"](PT, H, {\"mode\":\"frac\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010046"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropSingle\"](PT, H, {\"mode\":\"dec\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010047"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropSingle\"](PT, H, {\"mode\":\"plainSq\",\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010048"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropSingle\"](PT, H, {\"mode\":\"negPlainSq\",\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010049"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropSingle\"](PT, H, {\"mode\":\"radSqPos\",\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010050"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropSingle\"](PT, H, {\"mode\":\"negRadSqPos\",\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010051"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropSingle\"](PT, H, {\"mode\":\"radSqNeg\",\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010052"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropSingle\"](PT, H, {\"mode\":\"negRadSqNeg\",\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010053"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropSingle\"](PT, H, {\"mode\":\"pmSq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010054"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropArith\"](PT, H, {\"op\":\"÷\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010055"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropArith\"](PT, H, {\"mode\":\"int2Add\",\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010056"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropArith\"](PT, H, {\"op\":\"-\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010057"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropArith\"](PT, H, {\"mode\":\"int3Mix\",\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010058"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropArith\"](PT, H, {\"op\":\"×\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010059"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropArith\"](PT, H, {\"mode\":\"int2Sub\",\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010060"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropArith\"](PT, H, {\"mode\":\"int2Mul\",\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010061"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropArith\"](PT, H, {\"mode\":\"decArith\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010062"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropArith\"](PT, H, {\"mode\":\"intOrderOps\",\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010063"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropArith\"](PT, H, {\"op\":\"+\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010064"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtPropArith\"](PT, H, {\"mode\":\"coeffSq\",\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010065"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"signVarSimpleMC\"](PT, H, {\"pos\":true,\"twoTerms\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010066"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"signVarSimpleMC\"](PT, H, {\"pos\":true,\"twoTerms\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010067"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"signVarSimpleMC\"](PT, H, {\"pos\":false,\"twoTerms\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010068"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"signVarSimpleMC\"](PT, H, {\"pos\":false,\"twoTerms\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010069"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"signRangeExpr\"](PT, H, {\"mode\":\"betweenConst\",\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010070"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"signRangeExpr\"](PT, H, {\"mode\":\"betweenLinearMC\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010071"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"signRangeExpr\"](PT, H, {\"mode\":\"singleRange\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010072"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"signRangeExpr\"](PT, H, {\"mode\":\"zeroDiff\",\"twoVar\":true,\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010073"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"signRangeExpr\"](PT, H, {\"mode\":\"doubleSameMC\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010074"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"signRangeExpr\"](PT, H, {\"mode\":\"zeroDiff\",\"twoVar\":false,\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010075"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"signRangeExpr\"](PT, H, {\"mode\":\"betweenConst\",\"sym\":true,\"negBoth\":true,\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010076"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"signRangeExpr\"](PT, H, {\"mode\":\"betweenConst\",\"vr\":\"a\",\"isShort\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010077"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"signTwoVarMC\"](PT, H, {\"mode\":\"lin2\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010078"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"signTwoVarMC\"](PT, H, {\"mode\":\"diffOne\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010079"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"signTwoVarMC\"](PT, H, {\"mode\":\"prod\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010080"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"makeNatMul\"](PT, H, {\"mode\":\"int\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010081"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"makeNatMul\"](PT, H, {\"mode\":\"frac\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010082"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"makeNatMul\"](PT, H, {\"mode\":\"factored\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010083"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"makeNatDiv\"](PT, H, {\"mode\":\"int\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010084"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"makeNatDiv\"](PT, H, {\"mode\":\"factored\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010085"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"makeNatAddSub\"](PT, H, {\"isAdd\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010086"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"makeNatAddSub\"](PT, H, {\"isAdd\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010087"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"makeNatAdvanced\"](PT, H, {\"mode\":\"sumSub\",\"coeff\":2});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010088"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"makeNatAdvanced\"](PT, H, {\"mode\":\"sumSub\",\"coeff\":1});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010089"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"makeNatAdvanced\"](PT, H, {\"mode\":\"sumSub\",\"coeff\":1,\"vr\":\"n\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010090"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"makeNatAdvanced\"](PT, H, {\"mode\":\"sumDiv\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010091"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"makeNatAdvanced\"](PT, H, {\"mode\":\"countIntSub\",\"coeff\":1});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010092"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"makeNatAdvanced\"](PT, H, {\"mode\":\"countIntSub\",\"coeff\":1,\"vr\":\"n\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010093"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"makeNatAdvanced\"](PT, H, {\"mode\":\"countIntSub\",\"coeff\":3});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010094"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"makeNatAdvanced\"](PT, H, {\"mode\":\"twoSmallestDiff\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010095"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"makeNatAdvanced\"](PT, H, {\"mode\":\"bothNat\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010096"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"makeNatAdvanced\"](PT, H, {\"mode\":\"minMaxSub\",\"isSum\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010097"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"makeNatAdvanced\"](PT, H, {\"mode\":\"minMaxSub\",\"isSum\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010098"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"makeNatAdvanced\"](PT, H, {\"mode\":\"maxDiffNat\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010099"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"makeNatAdvanced\"](PT, H, {\"mode\":\"minProdNat\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010100"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"compareSqrtMC\"](PT, H, {\"mode\":\"radVsRad\",\"askTrue\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010101"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"compareSqrtMC\"](PT, H, {\"mode\":\"intVsRad\",\"askTrue\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010102"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"compareSqrtMC\"](PT, H, {\"mode\":\"decMix\",\"askTrue\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010103"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"compareSqrtMC\"](PT, H, {\"mode\":\"fracMix\",\"askTrue\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010104"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtIneqShort\"](PT, H, {\"mode\":\"upperOnly\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010105"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtIneqShort\"](PT, H, {\"mode\":\"kx\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010106"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtIneqShort\"](PT, H, {\"mode\":\"xBetweenRads\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010107"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtIneqShort\"](PT, H, {\"mode\":\"between\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010108"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtIneqShort\"](PT, H, {\"mode\":\"negBetween\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010109"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtIneqShort\"](PT, H, {\"mode\":\"shift\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010110"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtIneqShort\"](PT, H, {\"mode\":\"decLower\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010111"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtIneqShort\"](PT, H, {\"mode\":\"div\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010112"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtIneqShort\"](PT, H, {\"mode\":\"outCoeff\",\"askSum\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010113"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtIneqShort\"](PT, H, {\"mode\":\"shift\",\"askSum\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010114"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtIneqShort\"](PT, H, {\"mode\":\"between\",\"askSum\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010115"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtIneqShort\"](PT, H, {\"mode\":\"kx\",\"askSum\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010116"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtIneqShort\"](PT, H, {\"mode\":\"xBetweenRads\",\"askSum\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
const T=Object.keys(FN).map(id=>({id}));const NUM='①②③④⑤';
REGISTER({unit:"m3_root",types:T,make(t,seed){S.H.setSeed(seed);const q=FN[t]();
 const r={question:String(q.stem||q.question||'').replace(/\$\$/g,'$'),solution:String(q.solution||'').replace(/\$\$/g,'$'),answer:q.answer};
 const fig=q.figure||q.svg;if(fig)r.figure=fig;
 if(q.choices&&q.choices.length){r.choices=q.choices;const a=String(q.answer).split(',').map(x=>NUM.indexOf(x.trim())+1);r.answer=a.length===1?a[0]:String(q.answer);}
 else if(/^-?\d+(\.\d+)?$/.test(String(q.answer)))r.answer=Number(q.answer);
 return r;}});})();
(function(){const S={};new Function('S','globalThis','with(S){'+"(function(root) {\n  'use strict';\n\n  // ===== Seeded PRNG (Mulberry32) =====\n  let _state = 123456789;\n  function setSeed(s) {\n    _state = (Number(s) >>> 0) || 1;\n  }\n  function rand() {\n    let t = (_state += 0x6D2B79F5);\n    t = Math.imul(t ^ (t >>> 15), t | 1);\n    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);\n    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;\n  }\n  function randInt(min, max) {\n    min = Math.ceil(min); max = Math.floor(max);\n    if (max < min) { const t = min; min = max; max = t; }\n    return Math.floor(rand() * (max - min + 1)) + min;\n  }\n  function pick(arr) {\n    return arr[Math.floor(rand() * arr.length)];\n  }\n  function shuffle(arr) {\n    const a = arr.slice();\n    for (let i = a.length - 1; i > 0; i--) {\n      const j = Math.floor(rand() * (i + 1));\n      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;\n    }\n    return a;\n  }\n  function sample(arr, k) {\n    return shuffle(arr).slice(0, k);\n  }\n  function randNonZero(min, max) {\n    let v = 0;\n    for (let i = 0; i < 50; i++) {\n      v = randInt(min, max);\n      if (v !== 0) return v;\n    }\n    return 1;\n  }\n\n  // ===== Number Theory & Rational Math =====\n  function gcd(a, b) {\n    a = Math.abs(Math.trunc(a)); b = Math.abs(Math.trunc(b));\n    while (b) { const t = a % b; a = b; b = t; }\n    return a || 1;\n  }\n  function lcm(a, b) {\n    a = Math.abs(Math.trunc(a)); b = Math.abs(Math.trunc(b));\n    if (!a || !b) return 0;\n    return (a / gcd(a, b)) * b;\n  }\n  function gcdArr(arr) { return arr.reduce((acc, x) => gcd(acc, x)); }\n  function lcmArr(arr) { return arr.reduce((acc, x) => lcm(acc, x)); }\n  function isPrime(n) {\n    n = Math.trunc(n);\n    if (n < 2) return false;\n    if (n === 2 || n === 3) return true;\n    if (n % 2 === 0 || n % 3 === 0) return false;\n    for (let i = 5; i * i <= n; i += 6) {\n      if (n % i === 0 || n % (i + 2) === 0) return false;\n    }\n    return true;\n  }\n  function primeFactors(n) {\n    n = Math.abs(Math.trunc(n));\n    const map = {};\n    let d = 2;\n    while (d * d <= n) {\n      while (n % d === 0) { map[d] = (map[d] || 0) + 1; n = Math.trunc(n / d); }\n      d += (d === 2 ? 1 : 2);\n    }\n    if (n > 1) map[n] = (map[n] || 0) + 1;\n    return map; // { prime: exp }\n  }\n  function fmtPrimeFactors(map) {\n    const keys = Object.keys(map).map(Number).sort((a, b) => a - b);\n    return keys.map(p => map[p] === 1 ? `${p}` : `${p}^{${map[p]}}`).join('\\\\times ');\n  }\n  function divisorCount(n) {\n    const pf = primeFactors(n);\n    return Object.values(pf).reduce((acc, e) => acc * (e + 1), 1);\n  }\n  function divisors(n) {\n    n = Math.abs(Math.trunc(n));\n    const res = [];\n    for (let i = 1; i * i <= n; i++) {\n      if (n % i === 0) { res.push(i); if (i * i !== n) res.push(n / i); }\n    }\n    return res.sort((a, b) => a - b);\n  }\n\n  // Rational fraction helpers: { n, d } with d > 0\n  function frac(n, d = 1) {\n    if (d === 0) throw new Error('Zero denominator');\n    if (d < 0) { n = -n; d = -d; }\n    if (n === 0) return { n: 0, d: 1 };\n    const g = gcd(n, d);\n    return { n: n / g, d: d / g };\n  }\n  function fAdd(a, b) { return frac(a.n * b.d + b.n * a.d, a.d * b.d); }\n  function fSub(a, b) { return frac(a.n * b.d - b.n * a.d, a.d * b.d); }\n  function fMul(a, b) { return frac(a.n * b.n, a.d * b.d); }\n  function fDiv(a, b) { return frac(a.n * b.d, a.d * b.n); }\n  function fNeg(a) { return { n: -a.n, d: a.d }; }\n  function fAbs(a) { return { n: Math.abs(a.n), d: a.d }; }\n  function fInv(a) { return frac(a.d, a.n); }\n  function fEq(a, b) { return a.n === b.n && a.d === b.d; }\n  function fCmp(a, b) { return a.n * b.d - b.n * a.d; }\n  function fmtFrac(f, forceSign = false) {\n    const r = frac(f.n, f.d);\n    const sign = r.n < 0 ? '-' : (forceSign && r.n > 0 ? '+' : '');\n    const an = Math.abs(r.n);\n    if (r.d === 1) return `${sign}${an}`;\n    return `${sign}\\\\dfrac{${an}}{${r.d}}`;\n  }\n  function fmtSignedNum(x) {\n    return x > 0 ? `+${x}` : `${x}`;\n  }\n  function fmtParenNum(x) {\n    return x < 0 ? `(${x})` : `(+${x})`;\n  }\n  function fmtParenFrac(f, showPlus = true) {\n    const r = frac(f.n, f.d);\n    if (r.n < 0) return `(${fmtFrac(r, false)})`;\n    return `(${showPlus ? '+' : ''}${fmtFrac(r, false)})`;\n  }\n  function fmtLinear(a, b, v = 'x') {\n    let s = '';\n    if (a !== 0) {\n      if (a === 1) s += v;\n      else if (a === -1) s += `-${v}`;\n      else s += `${a}${v}`;\n    }\n    if (b !== 0) {\n      if (s === '') s += `${b}`;\n      else s += (b > 0 ? `+${b}` : `${b}`);\n    }\n    return s || '0';\n  }\n  function fmtFracLinear(fa, fb, v = 'x') {\n    const a = frac(fa.n, fa.d), b = frac(fb.n, fb.d);\n    let s = '';\n    if (a.n !== 0) {\n      if (a.n === 1 && a.d === 1) s += v;\n      else if (a.n === -1 && a.d === 1) s += `-${v}`;\n      else s += `${fmtFrac(a)}${v}`;\n    }\n    if (b.n !== 0) {\n      if (s === '') s += fmtFrac(b);\n      else s += (b.n > 0 ? `+${fmtFrac(b)}` : fmtFrac(b));\n    }\n    return s || '0';\n  }\n\n  // ===== Korean Postposition (조사) =====\n  function hasBatchim(str) {\n    const s = String(str).replace(/[\\s\\$\\\\\\{\\}\\(\\)\\[\\]\\.,]/g, '');\n    const ch = s[s.length - 1];\n    if (!ch) return false;\n    const code = ch.charCodeAt(0);\n    if (code >= 0xAC00 && code <= 0xD7A3) return (code - 0xAC00) % 28 !== 0;\n    if ('013678'.includes(ch)) return true; // 영,일,삼,육,칠,팔\n    if ('2459'.includes(ch)) return false; // 이,사,오,구\n    if ('lmnrLMNR'.includes(ch)) return true;\n    return false;\n  }\n  function josa(word, pair) {\n    const [withB, withoutB] = pair.split('/');\n    return hasBatchim(word) ? withB : withoutB;\n  }\n\n  // ===== 5-Choice Auto-Gradable Builder =====\n  function buildMC(correctStr, distractors) {\n    const seen = new Set([String(correctStr).trim()]);\n    const pool = [String(correctStr).trim()];\n    for (const d of distractors) {\n      const s = String(d).trim();\n      if (s && !seen.has(s)) {\n        seen.add(s);\n        pool.push(s);\n        if (pool.length === 5) break;\n      }\n    }\n    if (pool.length < 5) {\n      throw new Error(`buildMC needs 5 unique choices, got ${pool.length}: ${pool.join(' | ')}`);\n    }\n    const choices = shuffle(pool);\n    const ansIdx = choices.indexOf(String(correctStr).trim()) + 1;\n    return { choices, answer: String(ansIdx) };\n  }\n\n  function makeIntChoices5(correct, customDistractors = [], wrapMath = true) {\n    const c = Math.trunc(correct);\n    const cand = [...customDistractors];\n    const deltas = [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 10, -10];\n    for (const d of shuffle(deltas)) cand.push(c + d);\n    const fmt = x => wrapMath ? `$${x}$` : `${x}`;\n    const cStr = fmt(c);\n    const dStrs = [];\n    const seen = new Set([cStr]);\n    for (const x of cand) {\n      const s = fmt(Math.trunc(x));\n      if (!seen.has(s)) { seen.add(s); dStrs.push(s); if (dStrs.length >= 4) break; }\n    }\n    return buildMC(cStr, dStrs);\n  }\n\n  function makeFracChoices5(correctFrac, customDistractors = []) {\n    const c = frac(correctFrac.n, correctFrac.d);\n    const cStr = `$${fmtFrac(c)}$`;\n    const seen = new Set([cStr]);\n    const dStrs = [];\n    const tryAdd = f => {\n      if (!f || f.d === 0) return;\n      const r = frac(f.n, f.d);\n      const s = `$${fmtFrac(r)}$`;\n      if (!seen.has(s)) { seen.add(s); dStrs.push(s); }\n    };\n    for (const d of customDistractors) tryAdd(d);\n    tryAdd(fNeg(c));\n    if (c.n !== 0) tryAdd(fInv(c));\n    tryAdd(frac(c.n + 1, c.d));\n    tryAdd(frac(c.n - 1, c.d));\n    tryAdd(frac(c.n + 2, c.d));\n    tryAdd(frac(c.n, c.d + 1));\n    tryAdd(frac(c.n - 2, c.d));\n    tryAdd(frac(c.n + 3, c.d));\n    return buildMC(cStr, dStrs);\n  }\n\n  root.H = {\n    setSeed, rand, randInt, pick, shuffle, sample, randNonZero,\n    gcd, lcm, gcdArr, lcmArr, isPrime, primeFactors, fmtPrimeFactors, divisorCount, divisors,\n    frac, fAdd, fSub, fMul, fDiv, fNeg, fAbs, fInv, fEq, fCmp,\n    fmtFrac, fmtSignedNum, fmtParenNum, fmtParenFrac, fmtLinear, fmtFracLinear,\n    hasBatchim, josa, buildMC, makeIntChoices5, makeFracChoices5\n  };\n  if (!root.PT) root.PT = {};\n})(typeof globalThis !== 'undefined' ? globalThis : window);\n\n\n// ===== Official Picture_Tool Bundles (drawCoordPlaneK21A, drawTableGridQ01N) =====\n;(function(){\n  var __g = (typeof globalThis !== 'undefined' ? globalThis : this);\n  var __prev = __g.PT || null;\n  try { delete __g.PT; } catch(_) { __g.PT = undefined; }\n  var module = undefined, exports = undefined;\n  /* Picture_Tool standalone slim bundle. AST 도달 가능성 · 외부 파일/패키지 불필요.\n * Browser: PT.drawXxx(input); Node: const PT = require('./bundle.js');\n * 버전 확정 호출: PT.render('목록 버전', input), PT.manifest 참조.\n * 서로 다른 문맥은 상태와 보조 함수 이름이 달라 합치지 않는다.\n * HTML의 script 본문 또는 HELPERS_JS에 이 파일 전체를 붙일 수 있다.\n */\n(function(root, hostModule) {\n  const factories = Object.create(null);\nfactories[\"units/m3_trig_plus/figure_tools.js\"] = function(globalThis, window, self, global, console, setTimeout, clearTimeout, Buffer) {\nreturn function(exports, require, module, __filename, __dirname) {\n\n'use strict';\nvar FIGSTYLE = (function () {\nconst FONT = \"'Times New Roman', Georgia, 'Noto Serif KR', 'Malgun Gothic', serif\";\nconst SIZE = {label: 13,side: 13,point: 16,min: 11,max: 19};\nconst STROKE = {main: 2,mark: 1.5,dim: 0.9};\nconst SCREEN_STROKE = [[0.55, 0.85, 0.75], [0.85, 1.2, 1.0], [1.2, 1.6, 1.35], [1.6, 2.75, 1.9]];\nconst DASH = {dim: '3,2.4',hidden: '4,3.3'};\nconst SCREEN_DASH = {dim: [4, 3.2],hidden: [5.5, 4.5]};\nconst SCALE = {figure: 1.35,text: 0.8,stroke: 0.85};\nconst SERIF_FONT = FONT;\nconst DEFAULT_STROKE = '#000000';\nconst MARK_STROKE_WIDTH = STROKE.mark;\nconst TEXT_K = SCALE.text;\nconst BW = {mode: 'bw',isColor: false,outline: '#000000',unknown: '#000000',given: '#000000',pointText: '#000000',rightAngle: '#000000',shade: '#D4D4D8',getGroupColor: () => '#000000',classifyLabel: () => '#000000'};\nconst createTheme = () => BW;\nlet __LABEL_BOXES = [];\nlet __HAS_DOT = false;\nfunction renderFraction(num, den, x, y, options) {\nconst o = options || {},fs = o.fontSize || SIZE.label,fill = o.fill || DEFAULT_STROKE;\nconst w = Math.max(String(num).length, String(den).length) * fs * 0.55 + 2;\nconst one = (t, yy) => `<text x=\"${fmt(x)}\" y=\"${fmt(yy)}\" font-family=\"${FONT}\" font-size=\"${fs}\" fill=\"${fill}\" text-anchor=\"middle\" dominant-baseline=\"central\"${/^[a-z]$/.test(t) ? ' font-style=\"italic\"' : ''}>${escapeXml(t)}</text>`;\nconst sign = o.sign ? `<text x=\"${fmt(x - w / 2 - fs * 0.4)}\" y=\"${fmt(y)}\" font-family=\"${FONT}\" font-size=\"${fs}\" fill=\"${fill}\" text-anchor=\"middle\" dominant-baseline=\"central\">−</text>` : '';\nreturn sign + one(String(num), y - fs * 0.58) + `<line x1=\"${fmt(x - w / 2)}\" y1=\"${fmt(y)}\" x2=\"${fmt(x + w / 2)}\" y2=\"${fmt(y)}\" stroke=\"${fill}\" stroke-width=\"${STROKE.dim}\" />` + one(String(den), y + fs * 0.62);\n}\nfunction fmt(n) {\nreturn Number(n.toFixed(2));\n}\nfunction escapeXml(str) {\nreturn String(str)\n.replace(/&/g, '&amp;')\n.replace(/</g, '&lt;')\n.replace(/>/g, '&gt;')\n.replace(/\"/g, '&quot;');\n}\nfunction vecSub(a, b) {\nreturn {x: a.x - b.x,y: a.y - b.y};\n}\nfunction vecLen(v) {\nreturn Math.hypot(v.x, v.y);\n}\nfunction vecUnit(v) {\nconst l = vecLen(v) || 1;\nreturn {x: v.x / l,y: v.y / l};\n}\nfunction vecAdd(a, b) {\nreturn {x: a.x + b.x,y: a.y + b.y};\n}\nfunction vecScale(v, s) {\nreturn {x: v.x * s,y: v.y * s};\n}\nfunction normalizeAngle(a) {\nconst twoPi = Math.PI * 2;\nreturn ((a % twoPi) + twoPi) % twoPi;\n}\nfunction renderMathText(text, x, y, options) {\nconst opts = options || {};\nconst fontSize = opts.fontSize || 16;\nconst anchor = opts.anchor || 'middle';\nconst baseline = opts.baseline || 'central';\nconst forceItalic = Boolean(opts.italic);\nconst fill = opts.fill || DEFAULT_STROKE;\nconst fr = /^\\s*([-−]?)\\s*(?:\\((\\d+|[a-z])\\)|(\\d+))\\s*\\/\\s*(?:\\((\\d+|[a-z])\\)|(\\d+))\\s*$/.exec(String(text));\nif (fr && !opts.rotate) return renderFraction(fr[2] || fr[3], fr[4] || fr[5], x, y, {fontSize,fill,sign: fr[1]});\nconst raw = String(text).replace(/ /g, String.fromCharCode(160));\nlet inner = '';\nif (forceItalic) {\ninner = `<tspan font-style=\"italic\">${escapeXml(raw)}</tspan>`;\n} else {\nconst tokenRegex = /(cm|mm|[A-Za-z]+|[^A-Za-z]+)/g;\nconst tokens = raw.match(tokenRegex) || [raw];\ninner = tokens\n.map((tok) => {\nif (tok === 'cm' || tok === 'mm' || tok === 'm') {\nreturn `<tspan font-style=\"normal\">${escapeXml(tok)}</tspan>`;\n}\nif (/^[A-Za-z]+$/.test(tok)) {\nreturn `<tspan font-style=\"italic\">${escapeXml(tok)}</tspan>`;\n}\nreturn `<tspan font-style=\"normal\">${escapeXml(tok)}</tspan>`;\n})\n.join('');\n}\nif (inner.indexOf('font-style=\"italic\"') < 0) inner = escapeXml(raw);\nlet tx = x,ta = anchor;\nif (anchor === 'middle' && inner.indexOf('<tspan') >= 0 && /[^A-Za-z]/.test(raw)) {\nconst W = {' ': 0.25,c: 0.44,m: 0.78,i: 0.28,l: 0.28,r: 0.35,t: 0.28};\nlet w = 0;\nfor (const ch of raw) w += ch.charCodeAt(0) === 160 ? 0.25 : W[ch] != null ? W[ch] : /[A-Z]/.test(ch) ? 0.66 : 0.5;\ntx = x - (w * fontSize) / 2; ta = 'start';\n}\nreturn `<text x=\"${fmt(tx)}\" y=\"${fmt(y)}\" font-family=\"${SERIF_FONT}\" font-size=\"${fontSize}\" fill=\"${fill}\" text-anchor=\"${ta}\" dominant-baseline=\"${baseline}\"${opts.rotate ? ` transform=\"rotate(${fmt(opts.rotate)} ${fmt(x)} ${fmt(y)})\"` : ''}>${inner}</text>`;\n}\nfunction resolvePoint(pt, pointMap) {\nif (typeof pt === 'string') {\nif (!pointMap[pt]) {\nthrow new Error(`알 수 없는 점 이름입니다: \"${pt}\"`);\n}\nreturn pointMap[pt];\n}\nif (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {\nreturn pt;\n}\nthrow new Error('점 좌표 또는 점 이름이 올바르지 않습니다.');\n}\nfunction renderTicks(p1, p2, count, tickLen, color) {\nconst n = count || 1;\nconst half = (tickLen || 10) / 2;\nconst strokeCol = color || DEFAULT_STROKE;\nconst dir = vecUnit(vecSub(p2, p1));\nconst perp = {x: -dir.y,y: dir.x};\nconst mid = {x: (p1.x + p2.x) / 2,y: (p1.y + p2.y) / 2};\nconst spacing = 4.5;\nconst out = [];\nfor (let i = 0; i < n; i++) {\nconst offset = (i - (n - 1) / 2) * spacing;\nconst c = vecAdd(mid, vecScale(dir, offset));\nconst a = vecAdd(c, vecScale(perp, half));\nconst b = vecAdd(c, vecScale(perp, -half));\nout.push(\n`<line x1=\"${fmt(a.x)}\" y1=\"${fmt(a.y)}\" x2=\"${fmt(b.x)}\" y2=\"${fmt(b.y)}\" stroke=\"${strokeCol}\" stroke-width=\"${MARK_STROKE_WIDTH}\" stroke-linecap=\"round\" />`\n);\n}\nreturn out.join('\\n  ');\n}\nfunction renderParallelMarks(p1, p2, count, reverse, color) {\nconst n = count || 1;\nconst strokeCol = color || DEFAULT_STROKE;\nlet dir = vecUnit(vecSub(p2, p1));\nif (reverse) dir = vecScale(dir, -1);\nconst perp = {x: -dir.y,y: dir.x};\nconst mid = {x: (p1.x + p2.x) / 2,y: (p1.y + p2.y) / 2};\nconst spacing = 6;\nconst size = 6;\nconst out = [];\nfor (let i = 0; i < n; i++) {\nconst offset = (i - (n - 1) / 2) * spacing;\nconst tip = vecAdd(mid, vecScale(dir, offset + size * 0.4));\nconst left = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, size * 0.75));\nconst right = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, -size * 0.75));\nout.push(\n`<polyline points=\"${fmt(left.x)},${fmt(left.y)} ${fmt(tip.x)},${fmt(tip.y)} ${fmt(right.x)},${fmt(right.y)}\" fill=\"none\" stroke=\"${strokeCol}\" stroke-width=\"${MARK_STROKE_WIDTH}\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />`\n);\n}\nreturn out.join('\\n  ');\n}\nfunction collectSegments(els) {\nconst segs = [];\nconst flat = [].concat(els).join('\\n');\nlet m;\nconst reL = /<line [^>]*?x1=\"([-\\d.]+)\" y1=\"([-\\d.]+)\" x2=\"([-\\d.]+)\" y2=\"([-\\d.]+)\"/g;\nwhile ((m = reL.exec(flat))) segs.push([+m[1], +m[2], +m[3], +m[4]]);\nconst reC = /<circle cx=\"([-\\d.]+)\" cy=\"([-\\d.]+)\" r=\"([-\\d.]+)\"/g;\nwhile ((m = reC.exec(flat))) {\nconst cx0 = +m[1],cy0 = +m[2],rr = +m[3];\nif (rr > 6) for (let k = 0; k < 48; k++) { const t1 = (k * Math.PI) / 24,t2 = ((k + 1) * Math.PI) / 24; segs.push([cx0 + rr * Math.cos(t1), cy0 + rr * Math.sin(t1), cx0 + rr * Math.cos(t2), cy0 + rr * Math.sin(t2)]); }\n}\nconst reP = /<(polygon|polyline) [^>]*?points=\"([^\"]+)\"/g;\nwhile ((m = reP.exec(flat))) {\nconst pts = m[2].trim().split(/\\s+/).map((t) => t.split(',').map(Number));\nfor (let i = 0; i + 1 < pts.length; i++) segs.push([pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]]);\nif (m[1] === 'polygon' && pts.length > 2) segs.push([pts[pts.length - 1][0], pts[pts.length - 1][1], pts[0][0], pts[0][1]]);\n}\nreturn segs;\n}\nfunction boxHits(x0, y0, x1, y1) {\nreturn __LABEL_BOXES.some((q) => x0 < q.x1 && x1 > q.x0 && y0 < q.y1 && y1 > q.y0);\n}\nfunction segHitsRect(sg, x0, y0, x1, y1) {\nconst n = Math.max(2, Math.ceil(Math.hypot(sg[2] - sg[0], sg[3] - sg[1]) / 2));\nfor (let i = 0; i <= n; i++) {\nconst x = sg[0] + ((sg[2] - sg[0]) * i) / n,y = sg[1] + ((sg[3] - sg[1]) * i) / n;\nif (x >= x0 && x <= x1 && y >= y0 && y <= y1) return true;\n}\nreturn false;\n}\nfunction renderAngle(vertex, pFrom, pTo, angleSpec, bounds, theme, allEls) {\nconst spec = Object.assign({}, angleSpec || {});\nconst th = theme || createTheme();\nconst u1 = vecUnit(vecSub(pFrom, vertex));\nconst u2 = vecUnit(vecSub(pTo, vertex));\nif (spec.type === 'right') {\nconst s = spec.size || 12;\nconst c1 = vecAdd(vertex, vecScale(u1, s));\nconst c2 = vecAdd(c1, vecScale(u2, s));\nconst c3 = vecAdd(vertex, vecScale(u2, s));\nreturn `<polyline points=\"${fmt(c1.x)},${fmt(c1.y)} ${fmt(c2.x)},${fmt(c2.y)} ${fmt(c3.x)},${fmt(c3.y)}\" fill=\"none\" stroke=\"${th.rightAngle}\" stroke-width=\"${MARK_STROKE_WIDTH}\" stroke-linejoin=\"miter\" />`;\n}\nlet a1 = Math.atan2(u1.y, u1.x);\nlet a2 = Math.atan2(u2.y, u2.x);\nlet diff = normalizeAngle(a2 - a1);\nif (!spec.reflex && diff > Math.PI) {\nconst tmp = a1;\na1 = a2;\na2 = tmp;\ndiff = normalizeAngle(a2 - a1);\n} else if (spec.reflex && diff <= Math.PI) {\nconst tmp = a1;\na1 = a2;\na2 = tmp;\ndiff = normalizeAngle(a2 - a1);\n}\nconst sideMin = Math.min(Math.hypot(pFrom.x - vertex.x, pFrom.y - vertex.y), Math.hypot(pTo.x - vertex.x, pTo.y - vertex.y));\nconst r = Math.max(6, Math.min((spec.radius || 20) * 0.72, sideMin * 0.28));\nconst markCount = spec.markCount || 1;\nconst out = [];\nconst largeArc = diff > Math.PI ? 1 : 0;\nconst labelColor = spec.label ? th.classifyLabel(spec.label) : null;\nlet markColor = null;\nif (spec.mark) {\nconst groupKey =\nspec.colorGroup != null\n? `angle-custom-${spec.colorGroup}`\n: spec.mark === 'arc' && markCount > 1\n? `angle-arc-${markCount}`\n: `angle-${spec.mark}`;\nmarkColor = th.getGroupColor(groupKey);\n}\nconst arcColor = markColor || labelColor || th.outline;\nconst symColor = markColor || th.outline;\nif (spec.showArc !== false) {\nconst arcs = spec.mark === 'double-arc' ? 2 : spec.mark === 'triple-arc' ? 3 : spec.mark === 'arc' ? markCount : 1;\nfor (let i = 0; i < arcs; i++) {\nconst ri = r - i * 4;\nif (ri <= 4) continue;\nconst sx = vertex.x + ri * Math.cos(a1);\nconst sy = vertex.y + ri * Math.sin(a1);\nconst ex = vertex.x + ri * Math.cos(a1 + diff);\nconst ey = vertex.y + ri * Math.sin(a1 + diff);\nout.push(\n`<path d=\"M ${fmt(sx)} ${fmt(sy)} A ${fmt(ri)} ${fmt(ri)} 0 ${largeArc} 1 ${fmt(ex)} ${fmt(ey)}\" fill=\"none\" stroke=\"${arcColor}\" stroke-width=\"${MARK_STROKE_WIDTH}\" />`\n);\n}\n}\nconst midAngle = a1 + diff / 2;\nconst many = markCount > 1 && spec.mark && spec.mark !== 'arc';\nconst markR = spec.markRadius || (many ? r + 7 : r * 0.65);\nif (spec.mark === 'circle' && !__HAS_DOT) spec.mark = 'dot';\nif (spec.mark === 'dot' || spec.mark === 'circle' || spec.mark === 'cross' || spec.mark === 'triangle') {\nconst spread = many ? Math.min(6.5 / markR, diff / (markCount + 0.3)) : diff > 0.45 ? 0.22 : 0.16;\nfor (let i = 0; i < markCount; i++) {\nconst ang = midAngle + (i - (markCount - 1) / 2) * spread;\nconst mx = vertex.x + markR * Math.cos(ang);\nconst my = vertex.y + markR * Math.sin(ang);\nif (spec.mark === 'dot') {\nout.push(`<circle cx=\"${fmt(mx)}\" cy=\"${fmt(my)}\" r=\"2.3\" fill=\"${symColor}\" />`);\n} else if (spec.mark === 'circle') {\nout.push(\n`<circle cx=\"${fmt(mx)}\" cy=\"${fmt(my)}\" r=\"2.6\" fill=\"#FFFFFF\" stroke=\"${symColor}\" stroke-width=\"1.3\" />`\n);\n} else if (spec.mark === 'cross') {\nconst d = 2.6;\nout.push(\n`<line x1=\"${fmt(mx - d)}\" y1=\"${fmt(my - d)}\" x2=\"${fmt(mx + d)}\" y2=\"${fmt(my + d)}\" stroke=\"${symColor}\" stroke-width=\"1.3\" />`,\n`<line x1=\"${fmt(mx - d)}\" y1=\"${fmt(my + d)}\" x2=\"${fmt(mx + d)}\" y2=\"${fmt(my - d)}\" stroke=\"${symColor}\" stroke-width=\"1.3\" />`\n);\n} else if (spec.mark === 'triangle') {\nconst sz = 3.2;\nconst pA = {x: mx,y: my - sz};\nconst pB = {x: mx - sz * 0.87,y: my + sz * 0.6};\nconst pC = {x: mx + sz * 0.87,y: my + sz * 0.6};\nout.push(\n`<polygon points=\"${fmt(pA.x)},${fmt(pA.y)} ${fmt(pB.x)},${fmt(pB.y)} ${fmt(pC.x)},${fmt(pC.y)}\" fill=\"#FFFFFF\" stroke=\"${symColor}\" stroke-width=\"1.2\" />`\n);\n}\n}\n}\nif (spec.label) {\nconst labelDist = Math.min(spec.labelDistance || r + 14, r + 16);\nlet lx = vertex.x + labelDist * Math.cos(midAngle) + (spec.dx || 0);\nlet ly = vertex.y + labelDist * Math.sin(midAngle) + (spec.dy || 0);\nlet leader = null;\nlet smallFs = null;\nif (allEls && spec.dx == null && spec.dy == null) {\nconst segs = collectSegments(allEls);\nconst fs = Math.min(spec.fontSize || 13, 13);\nlet bw = Math.max(14, String(spec.label).length * fs * 0.6) / 2 + 3;\nlet bh = fs * 0.55 + 2.5;\nconst hit = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);\nconst tryList = (dists, offs) => {\nfor (const d of dists) for (const o of offs) {\nconst a = midAngle + o;\nconst x = vertex.x + d * Math.cos(a),y = vertex.y + d * Math.sin(a);\nif (!hit(x, y)) return {x,y,a,d};\n}\nreturn null;\n};\nlet best = null;\nfor (const [wk, hk, pad, gap, far] of [[0.5, 0.4, 2.8, 5, 20], [0.48, 0.34, 2, 3.5, 42], [0.43, 0.32, 0.6, 3, 46]]) {\nif (best) break;\nconst hw = (Math.max(1.4, String(spec.label).length) * fs * TEXT_K * wk) / 2,hh = fs * TEXT_K * hk;\nconst offs = [0, 0.05, -0.05, 0.1, -0.1, 0.16, -0.16, 0.22, -0.22, 0.28, -0.28].filter((o) => Math.abs(o) < diff / 2 - 0.1);\nfor (let d = r + 7; d <= Math.min(r + far, sideMin - 9) && !best; d += 1) {\nfor (const o of offs) {\nconst a = midAngle + o;\nif (d - r < Math.abs(Math.cos(a)) * hw + Math.abs(Math.sin(a)) * hh + gap) continue;\nconst x = vertex.x + d * Math.cos(a),y = vertex.y + d * Math.sin(a);\nconst W = hw + pad,H = hh + pad;\nif (segs.some((sg) => segHitsRect(sg, x - W, y - H, x + W, y + H)) || boxHits(x - W, y - H, x + W, y + H)) continue;\nbest = {x,y,a,d};\nbreak;\n}\n}\n}\nif (!best && hit(lx, ly)) {\nconst inside = [];\nfor (let d = r + 10; d <= Math.min(r + 46, sideMin - 11); d += 4) inside.push(d);\nbest = tryList(inside, [0, 0.12, -0.12, 0.25, -0.25, 0.4, -0.4].filter((o) => Math.abs(o) < diff / 2 + 0.01));\nif (!best) {\nconst bw0 = bw,bh0 = bh; bw -= 1.5; bh -= 1;\nconst deeper = [];\nfor (let d = r + 10; d <= Math.min(r + 62, sideMin - 11); d += 2) deeper.push(d);\nbest = tryList(deeper, [0, 0.04, -0.04, 0.08, -0.08, 0.14, -0.14, 0.22, -0.22].filter((o) => Math.abs(o) < diff / 2 - 0.02));\nbw = bw0; bh = bh0;\n}\nif (!best) {\nconst bw1 = bw,bh1 = bh,len = Math.max(1.4, String(spec.label).length);\nfor (const f of [11, 10, 9]) {\nbw = (len * f * 0.55) / 2 + 0.5; bh = f * 0.42 + 0.3;\nconst ds = [];\nfor (let d = r + 4; d <= Math.min(r + 55, sideMin - 5); d += 1) ds.push(d);\nbest = tryList(ds, [0, 0.03, -0.03, 0.07, -0.07, 0.12, -0.12, 0.18, -0.18, 0.26, -0.26].filter((o) => Math.abs(o) < diff / 2 - 0.02));\nif (best) { smallFs = f; break; }\n}\nbw = bw1; bh = bh1;\n}\nif (!best) {\nconst far = [];\nfor (let d = r + 16; d <= r + 70; d += 4) far.push(d);\nbest = tryList(far, [0, 0.3, -0.3, 0.6, -0.6, 0.9, -0.9, 1.2, -1.2, 1.6, -1.6, 2.2, -2.2, Math.PI]);\nif (best) leader = best;\n}\n}\nif (best) { lx = best.x; ly = best.y; }\n}\nif (allEls) {\nconst fs3 = Math.min(spec.fontSize || 13, 13);\nconst bw3 = Math.max(14, String(spec.label).length * fs3 * 0.62) / 2 + 3,bh3 = fs3 * 0.55 + 3;\n__LABEL_BOXES.push({x0: lx - bw3,y0: ly - bh3,x1: lx + bw3,y1: ly + bh3});\n}\nif (bounds) {\nexpandBounds(bounds, lx, ly, 18);\n}\nif (leader) {\nconst ux = Math.cos(leader.a),uy = Math.sin(leader.a);\nconst sx = vertex.x + r * 0.55 * Math.cos(midAngle),sy = vertex.y + r * 0.55 * Math.sin(midAngle);\nconst ex = lx - ux * 12,ey = ly - uy * 9;\nconst lc = labelColor || th.outline;\nout.push(`<line data-leader=\"1\" x1=\"${fmt(ex)}\" y1=\"${fmt(ey)}\" x2=\"${fmt(sx)}\" y2=\"${fmt(sy)}\" stroke=\"${lc}\" stroke-width=\"1\" />`);\nconst g = Math.atan2(sy - ey, sx - ex);\nconst hx = (t) => sx - 6 * Math.cos(g + t),hy = (t) => sy - 6 * Math.sin(g + t);\nout.push(`<polyline points=\"${fmt(hx(0.4))},${fmt(hy(0.4))} ${fmt(sx)},${fmt(sy)} ${fmt(hx(-0.4))},${fmt(hy(-0.4))}\" fill=\"none\" stroke=\"${lc}\" stroke-width=\"1\" />`);\n}\nout.push(renderMathText(spec.label, lx, ly, {fontSize: smallFs || Math.min(spec.fontSize || 13, 13),fill: labelColor}));\n}\nreturn out.join('\\n  ');\n}\nfunction createBounds() {\nreturn {minX: Infinity,minY: Infinity,maxX: -Infinity,maxY: -Infinity};\n}\nfunction expandBounds(b, x, y, pad) {\nconst p = pad || 0;\nif (x - p < b.minX) b.minX = x - p;\nif (y - p < b.minY) b.minY = y - p;\nif (x + p > b.maxX) b.maxX = x + p;\nif (y + p > b.maxY) b.maxY = y + p;\n}\nfunction wrapSvg(elements, bounds, options) {\nconst opts = options || {};\nconst pad = opts.padding != null ? opts.padding : 28;\nconst minX = isFinite(bounds.minX) ? bounds.minX - pad : 0;\nconst minY = isFinite(bounds.minY) ? bounds.minY - pad : 0;\nconst maxX = isFinite(bounds.maxX) ? bounds.maxX + pad : 260;\nconst maxY = isFinite(bounds.maxY) ? bounds.maxY + pad : 220;\nconst vbW = Math.max(80, fmt(maxX - minX));\nconst vbH = Math.max(80, fmt(maxY - minY));\nconst width = opts.width || vbW;\nconst height = opts.height || vbH;\nconst bg = opts.background ? `<rect x=\"${fmt(minX)}\" y=\"${fmt(minY)}\" width=\"${vbW}\" height=\"${vbH}\" fill=\"${opts.background}\" />` : '';\nreturn `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"${fmt(minX)} ${fmt(minY)} ${vbW} ${vbH}\" width=\"${width}\" height=\"${height}\">\n  ${bg}\n  ${elements.filter(Boolean).join('\\n  ')}\n</svg>`;\n}\nfunction renderSideLength(p1, p2, label, pts, bounds, th, opt) {\nconst o = opt || {},out = [],t = String(label);\nconst dx = p2.x - p1.x,dy = p2.y - p1.y,L = Math.hypot(dx, dy) || 1;\nconst mx = (p1.x + p2.x) / 2,my = (p1.y + p2.y) / 2;\nlet nx = -dy / L,ny = dx / L;\nconst side = pts.map((q) => (q.x - mx) * nx + (q.y - my) * ny);\nconst pos = side.filter((v) => v > 4).length,neg = side.filter((v) => v < -4).length;\nif (pos > neg) { nx = -nx; ny = -ny; }\nconst outer = pos === 0 || neg === 0;\nconst half = Math.max(8, t.length * 3.4);\nif (outer && L >= half * 2 + 18) {\nconst b = o.bulge || Math.max(14, Math.min(24, L * 0.15));\nconst cx = mx + nx * b * 2,cy = my + ny * b * 2,lx = mx + nx * b + (o.dx || 0),ly = my + ny * b + (o.dy || 0);\nout.push(`<path d=\"M ${fmt(p1.x)} ${fmt(p1.y)} Q ${fmt(cx)} ${fmt(cy)} ${fmt(p2.x)} ${fmt(p2.y)}\" fill=\"none\" stroke=\"${th.outline}\" stroke-width=\"0.9\" stroke-dasharray=\"${DASH.dim}\" />`);\nout.push(`<rect x=\"${fmt(lx - half)}\" y=\"${fmt(ly - 7.5)}\" width=\"${fmt(half * 2)}\" height=\"15\" fill=\"#FFFFFF\" stroke=\"none\" />`);\nout.push(renderMathText(t, lx, ly, {fontSize: 13,fill: th.pointText}));\n__LABEL_BOXES.push({x0: lx - half,y0: ly - 9,x1: lx + half,y1: ly + 9});\nexpandBounds(bounds, lx, ly, half + 4);\n} else {\nlet ang = (Math.atan2(dy, dx) * 180) / Math.PI;\nif (ang > 90) ang -= 180;\nif (ang <= -90) ang += 180;\nconst d = o.ticks ? 12 : 9,lx = mx + nx * d + (o.dx || 0),ly = my + ny * d + (o.dy || 0);\nout.push(renderMathText(t, lx, ly, {fontSize: 13,fill: th.pointText,rotate: ang}));\n__LABEL_BOXES.push({x0: lx - 9,y0: ly - 9,x1: lx + 9,y1: ly + 9});\nexpandBounds(bounds, lx, ly, half);\n}\nreturn out.join('\\n  ');\n}\nfunction renderPointLabels(pointMap, labelSpecs, center, bounds, theme, allEls) {\nconst th = theme || createTheme();\nconst out = [];\nconst specs = labelSpecs || [];\nconst seen = {};\nconst segs = allEls ? collectSegments(allEls) : null;\nfor (let i = 0; i < specs.length; i++) {\nconst item = typeof specs[i] === 'string' ? {point: specs[i]} : specs[i];\nconst nameKey = String(item.text || item.label || item.point) + '@' + item.point;\nif (seen[nameKey]) continue;\nseen[nameKey] = true;\nconst pt = !pointMap[item.point] && item.x != null && item.y != null ? {x: item.x,y: item.y} : resolvePoint(item.point, pointMap);\nconst dir = vecUnit(vecSub(pt, center));\nconst offset = item.distance != null ? item.distance : 15;\nlet lx = item.x != null ? item.x : pt.x + dir.x * offset + (item.dx || 0);\nlet ly = item.y != null ? item.y : pt.y + dir.y * offset + (item.dy || 0);\nif (segs && item.auto) {\nlx = item.ax; ly = item.ay;\nconst bwA = 11,bhA = 10;\nconst badA = (x, y) => segs.some((sg) => segHitsRect(sg, x - bwA, y - bhA, x + bwA, y + bhA)) || boxHits(x - bwA, y - bhA, x + bwA, y + bhA);\nif (badA(lx, ly)) {\nconst baseA = Math.atan2(item.ay - pt.y, item.ax - pt.x);\nlet foundA = null;\nfor (const d of [14, 18, 23, 29]) {\nfor (let k = 0; k < 16 && !foundA; k++) {\nconst o = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 8);\nconst x = pt.x + d * Math.cos(baseA + o),y = pt.y + d * Math.sin(baseA + o);\nif (!badA(x, y)) foundA = {x,y};\n}\nif (foundA) break;\n}\nif (foundA) { lx = foundA.x; ly = foundA.y; }\n}\n__LABEL_BOXES.push({x0: lx - bwA,y0: ly - bhA,x1: lx + bwA,y1: ly + bhA});\n} else if (segs && item.x == null && item.y == null && item.dx == null && item.dy == null) {\nconst txt = String(item.text || item.label || item.point);\nconst bw = Math.max(8, txt.length * 9) / 2 + 2,bh = 10;\nconst bad = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);\nif (bad(lx, ly)) {\nconst base = Math.atan2(dir.y, dir.x);\nlet found = null;\nconst others = Object.keys(pointMap).filter((k) => k !== item.point).map((k) => pointMap[k]);\nconst farness = (c) => Math.min(...others.map((q) => Math.hypot(q.x - c.x, q.y - c.y)), 999);\nconst roomy = (x, y, m) => !segs.some((sg) => segHitsRect(sg, x - bw - m, y - bh - m, x + bw + m, y + bh + m)) && !boxHits(x - bw - m, y - bh - m, x + bw + m, y + bh + m);\nconst dist0 = Math.hypot(pt.x - center.x, pt.y - center.y);\nconst outward = (c) => Math.hypot(c.x - center.x, c.y - center.y) >= dist0 + 4;\nfor (const [margin, onlyOut] of [[4, true], [0, true], [4, false], [0, false]]) {\nfor (const o of [0.4, 0.7, 1.0, 1.3, 1.7, 2.2]) {\nconst cands = [];\nfor (const d of onlyOut ? [offset, offset + 4, offset + 8, offset + 13, offset + 18] : [offset, offset + 4, offset + 8]) {\nfor (const sg of [1, -1]) {\nconst c = {x: pt.x + d * Math.cos(base + sg * o),y: pt.y + d * Math.sin(base + sg * o)};\nif (roomy(c.x, c.y, margin) && (!onlyOut || outward(c))) cands.push(c);\n}\nif (cands.length) break;\n}\nif (cands.length) { found = cands.sort((u, v) => farness(v) - farness(u))[0]; break; }\n}\nif (found) break;\n}\nif (found) { lx = found.x; ly = found.y; }\n}\n__LABEL_BOXES.push({x0: lx - bw,y0: ly - bh,x1: lx + bw,y1: ly + bh});\n}\nexpandBounds(bounds, lx, ly, 12);\nout.push(\nrenderMathText(item.text || item.label || item.point, lx, ly, {fontSize: item.fontSize || 16,italic: item.italic != null ? item.italic : /^[A-Za-z]$/.test(item.text || item.label || item.point),fill: item.fill || th.pointText})\n);\n}\nreturn out.join('\\n  ');\n}\nfunction normalize(svg) {\nsvg = String(svg);\nconst root = /<svg\\b[^>]*>/.exec(svg);\nif (!root || root[0].indexOf('data-figstyle') >= 0) return svg;\nconst vb = /viewBox=[\"']\\s*[-\\d.]+[ ,]+[-\\d.]+[ ,]+([\\d.]+)/.exec(root[0]),w = /\\swidth=[\"']([\\d.]+)(?:px)?[\"']/.exec(root[0]);\nconst k = vb && w && +vb[1] > 0 && +w[1] > 0 ? w[1] / vb[1] : 1;\nconst n = (v) => String(Math.round(v * 100) / 100);\nconst attr = (s, name) => { const m = new RegExp('(?:^|\\\\s)' + name + '=([\"\\'])(.*?)\\\\1').exec(s); return m ? m[2] : null; };\nsvg = svg.replace(/<([a-zA-Z][\\w-]*)((?:\\s+[^\\s<>=\\/]+(?:\\s*=\\s*(?:\"[^\"]*\"|'[^']*'))?)*)(\\s*\\/?)>/g, (all, tag, a, end) => {\nif (!a) return all;\na = a.replace(/(\\sfont-family=)(?:\"([^\"]*)\"|'([^']*)')/g, (m, p, v1, v2) => (/mono|courier|consolas/i.test(v1 || v2) ? m : `${p}\"${FONT}\"`));\na = a.replace(/(font-family:\\s*)(?![^;\"]*(?:mono|ourier|onsolas))[^;\"]+/g, '$1Times New Roman, Georgia, Malgun Gothic, serif');\na = a.replace(/(\\sfont-size=[\"']|font-size:\\s*)([\\d.]+)(?=(?:px)?\\s*[\"';])/g, (m, p, v) => {\nconst e = v * k;\nif (e < SIZE.min - 0.05) return p + n(Math.min(SIZE.min / k, v * 1.2));\nif (e > SIZE.max + 0.05) return p + n(SIZE.max / k);\nreturn m;\n});\nif (tag !== 'text' && tag !== 'tspan' && !/^(#fff(fff)?|white)$/i.test(attr(a, 'stroke') || '')) {\na = a.replace(/(\\sstroke-width=[\"']|stroke-width:\\s*)([\\d.]+)(?=(?:px)?\\s*[\"';])/g, (m, p, v) => {\nconst e = v * k,b = SCREEN_STROKE.find((r) => e >= r[0] && e < r[1]);\nreturn b ? p + n(b[2] / k) : m;\n});\n}\na = a.replace(/(\\sstroke-dasharray=[\"']|stroke-dasharray:\\s*)([\\d.]+)[ ,]+([\\d.]+)(?=\\s*[\"';])/g, (m, p, d1, d2) => {\nconst e = d1 * k;\nif (e <= 2.2 || e > 7.5 || d2 * k > 10) return m;\nconst t = e <= 4.7 ? SCREEN_DASH.dim : SCREEN_DASH.hidden;\nreturn p + n(t[0] / k) + ',' + n(t[1] / k);\n});\na = a.replace(/(\\s(?:fill|stroke)=[\"'])#(?:000|111|111111|111827|222|222222)(?=[\"'])/g, '$1#000000');\nif (tag === 'line' && /marker-(start|mid|end)=/.test(a) && attr(a, 'data-leader') == null) {\nconst len = Math.hypot(attr(a, 'x2') - attr(a, 'x1'), attr(a, 'y2') - attr(a, 'y1')) * k;\nif (len < 14) a = a.replace(/\\smarker-(start|mid|end)=(?:\"[^\"]*\"|'[^']*')/g, '');\n}\nreturn '<' + tag + a + end + '>';\n});\nconst hasFamily = /(?:^|\\s)font-family=/.test(root[0]);\nreturn svg.replace(/<svg\\b/, `<svg data-figstyle=\"1\"${hasFamily ? '' : ` font-family=\"${FONT}\"`}`);\n}\nfunction declutter(svg) {\nif (/transform=\\s*[\"'](?!rotate)|<pattern\\b|<mask|clip-path/.test(svg) || svg.indexOf('<svg', 5) > 0) return svg;\nconst at = (s, k) => { const m = new RegExp('(?:^|[ \\\\t\\\\n])' + k + '=\"([^\"]*)\"').exec(s); return m ? m[1] : null; };\nconst root = /<svg\\b[^>]*>/.exec(svg)[0];\nconst vb = (at(root, 'viewBox') || '').split(/[ ,]+/).map(Number);\nif (vb.length !== 4) return svg;\nconst k = parseFloat(at(root, 'width')) / vb[2] || 1;\nconst blank = svg.replace(/<(defs|marker)\\b[\\s\\S]*?<\\/\\1>/g, (m) => ' '.repeat(m.length));\nconst T = [],twins = [];\nfor (const m of blank.matchAll(/<text\\b([^>]*)>([\\s\\S]*?)<\\/text>/g)) {\nconst a = m[1],t = m[2].replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, 'x').trim();\nconst fs = +(at(a, 'font-size') || 13),x = +at(a, 'x'),y = +at(a, 'y');\nif (!t || at(a, 'x') == null || !isFinite(x) || !isFinite(y)) continue;\nif (/stroke(=\"|:\\s*)#fff/i.test(a) && /fill(=\"|:\\s*)#fff/i.test(a)) { twins.push({i: m.index,all: m[0],key: x + ',' + y + t}); continue; }\nconst w = [...t].reduce((s, ch) => s + (/[ .,°()\\-+−]/.test(ch) ? 0.36 : /[가-힣]/.test(ch) ? 0.95 : 0.52), 0) * fs;\nconst an = at(a, 'text-anchor') || 'start';\nconst cx = an === 'middle' ? x : an === 'end' ? x - w / 2 : x + w / 2;\nconst cy = /central|middle/.test(a) ? y : y - fs * 0.33;\nconst r = /rotate\\(\\s*(-?[\\d.]+)(?:[ ,]+(-?[\\d.]+)[ ,]+(-?[\\d.]+))?/.exec(a);\nconst th = r ? (r[1] * Math.PI) / 180 : 0,ox = r ? +(r[2] || 0) : 0,oy = r ? +(r[3] || 0) : 0;\nconst wx = r ? ox + (cx - ox) * Math.cos(th) - (cy - oy) * Math.sin(th) : cx;\nconst wy = r ? oy + (cx - ox) * Math.sin(th) + (cy - oy) * Math.cos(th) : cy;\nconst target = /\\d.*(°|cm|(?<![a-z])m(?![a-z]))|[xy]\\s*°|°\\s*[+\\-−]/.test(t);\nT.push({i: m.index,all: m[0],key: x + ',' + y + t,t,x: wx,y: wy,hw: w / 2,hh: fs * 0.3,th,target});\n}\nif (!T.some((b) => b.target)) return svg;\nconst seg = [];\nconst push = (p, q, dash) => { if (p.concat(q).every(isFinite)) seg.push({p,q,dash}); };\nfor (const m of blank.matchAll(/<(line|polygon|polyline|path|circle)\\b([^>]*)>/g)) {\nconst tag = m[1],a = m[2],st = at(a, 'stroke');\nif (!st || st === 'none' || /^(#fff(fff)?|white)$/i.test(st) || /transform=/.test(a)) continue;\nconst d = /dasharray/.test(a);\nif (tag === 'line') push([+at(a, 'x1'), +at(a, 'y1')], [+at(a, 'x2'), +at(a, 'y2')], d);\nelse if (tag === 'circle') {\nconst c = [+at(a, 'cx'), +at(a, 'cy')],r = +at(a, 'r');\nfor (let j = 0; j < 36; j++) push([c[0] + r * Math.cos(j / 36 * 2 * Math.PI), c[1] + r * Math.sin(j / 36 * 2 * Math.PI)], [c[0] + r * Math.cos((j + 1) / 36 * 2 * Math.PI), c[1] + r * Math.sin((j + 1) / 36 * 2 * Math.PI)], d);\n} else if (tag !== 'path') {\nconst P = (at(a, 'points') || '').trim().split(/\\s+/).map((s) => s.split(',').map(Number));\nfor (let i = 0; i + 1 < P.length; i++) push(P[i], P[i + 1], d);\nif (tag === 'polygon' && P.length > 2) push(P[P.length - 1], P[0], d);\n} else {\nlet cur = null,start = null;\nfor (const c of (at(a, 'd') || '').matchAll(/([MLQAZHVCmlqazhvc])([^MLQAZHVCmlqazhvc]*)/g)) {\nconst v = (c[2].match(/-?[\\d.]+/g) || []).map(Number),op = c[1];\nif (op === 'M') { cur = [v[0], v[1]]; start = cur; for (let i = 2; i + 1 < v.length; i += 2) { push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; } }\nelse if (op === 'L') for (let i = 0; i + 1 < v.length; i += 2) { if (cur) push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; }\nelse if (op === 'Q' && cur) { const s = cur; for (let j = 1; j <= 12; j++) { const u = j / 12,n = [0, 1].map((e) => (1 - u) * (1 - u) * s[e] + 2 * u * (1 - u) * v[e] + u * u * v[2 + e]); push(cur, n, d); cur = n; } }\nelse if (op === 'Z' && cur && start) { push(cur, start, d); cur = start; }\nelse cur = v.length >= 2 ? [v[v.length - 2], v[v.length - 1]] : null;\n}\n}\n}\nconst inside = (s, cx, cy, hw, hh, th) => {\nconst f = (p) => { const dx = p[0] - cx,dy = p[1] - cy; return [dx * Math.cos(th) + dy * Math.sin(th), -dx * Math.sin(th) + dy * Math.cos(th)]; };\nconst A = f(s.p),B = f(s.q); let lo = 0,hi = 1;\nfor (const e of [0, 1]) {\nconst h = e ? hh : hw,v = B[e] - A[e];\nif (Math.abs(v) < 1e-9) { if (Math.abs(A[e]) > h) return 0; continue; }\nlet t0 = (-h - A[e]) / v,t1 = (h - A[e]) / v; if (t0 > t1) [t0, t1] = [t1, t0];\nlo = Math.max(lo, t0); hi = Math.min(hi, t1);\n}\nreturn hi > lo ? (hi - lo) * Math.hypot(B[0] - A[0], B[1] - A[1]) : 0;\n};\nconst cross = (a, b, c, d) => {\nconst o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));\nreturn o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0;\n};\nconst edits = [];\nfor (const b of T) {\nif (!b.target) continue;\nconst hit = seg.filter((s) => inside(s, b.x, b.y, b.hw, b.hh, b.th) > 1.5 / k);\nif (!hit.length) continue;\nif (hit.every((s) => s.dash)) {\nif (!/paint-order/.test(b.all) && !twins.some((w) => w.key === b.key)) edits.push({b,halo: true});\ncontinue;\n}\nconst g = 1 / k;\nlet best = null;\nfor (let d = 2; d <= 18 && !best; d += 1) {\nfor (let j = 0; j < 24 && !best; j++) {\nconst x = b.x + d * g * Math.cos(j / 24 * 2 * Math.PI),y = b.y + d * g * Math.sin(j / 24 * 2 * Math.PI);\nif (x - b.hw < vb[0] || x + b.hw > vb[0] + vb[2] || y - b.hh < vb[1] || y + b.hh > vb[1] + vb[3]) continue;\nif (seg.some((s) => inside(s, x, y, b.hw + g, b.hh + g, b.th) > 0)) continue;\nif (T.some((o) => o !== b && Math.abs(o.x - x) < o.hw + b.hw && Math.abs(o.y - y) < o.hh + b.hh + 2 * g)) continue;\nif (seg.some((s) => inside(s, b.x, b.y, 1.5 * g, 1.5 * g, 0) === 0 && cross([b.x, b.y], [x, y], s.p, s.q))) continue;\nbest = {x,y};\n}\n}\nif (best) { edits.push({b,dx: best.x - b.x,dy: best.y - b.y}); b.x = best.x; b.y = best.y; }\n}\nconst n = (v) => String(Math.round(v * 100) / 100);\nconst whites = [];\nfor (const e of edits.slice()) if (!e.halo) for (const w of twins) if (w.key === e.b.key) edits.push({b: w,dx: e.dx,dy: e.dy,twin: true});\nfor (const e of edits.sort((p, q) => q.b.i - p.b.i)) {\nconst b = e.b;\nlet s = b.all;\nif (e.halo) {\nconst css = `paint-order:stroke;stroke:#ffffff;stroke-width:${n(5 / k)}px;stroke-linejoin:round;`;\ns = /^<text\\b[^>]*\\sstyle=\"/.test(s) ? s.replace(/(\\sstyle=\")/, '$1' + css) : s.replace('<text', `<text style=\"${css}\"`);\n} else {\ns = s.replace(/(<(?:text|tspan)\\b[^>]*?\\sx=\")(-?[\\d.]+)/g, (m, p, v) => p + n(+v + e.dx))\n.replace(/(<(?:text|tspan)\\b[^>]*?\\sy=\")(-?[\\d.]+)/g, (m, p, v) => p + n(+v + e.dy))\n.replace(/rotate\\(\\s*(-?[\\d.]+)[ ,]+(-?[\\d.]+)[ ,]+(-?[\\d.]+)/, (m, r, ox, oy) => `rotate(${r} ${n(+ox + e.dx)} ${n(+oy + e.dy)}`);\nif (!e.twin) whites.push({x: b.x - e.dx,y: b.y - e.dy,dx: e.dx,dy: e.dy});\n}\nsvg = svg.slice(0, b.i) + s + svg.slice(b.i + b.all.length);\n}\nif (whites.length) svg = svg.replace(/<rect\\b[^>]*>/g, (r) => {\nif (!/fill=\"(#fff(fff)?|white)\"/i.test(r)) return r;\nconst x = +at(r, 'x'),y = +at(r, 'y'),w = +at(r, 'width'),h = +at(r, 'height');\nconst m = whites.find((q) => h < 30 && Math.abs(x + w / 2 - q.x) < 3 && Math.abs(y + h / 2 - q.y) < 4);\nreturn m ? r.replace(/(\\sx=\")[^\"]*/, '$1' + n(x + m.dx)).replace(/(\\sy=\")[^\"]*/, '$1' + n(y + m.dy)) : r;\n});\nreturn svg;\n}\nfunction install(mod) {\nconst base = mod.exports && mod.exports.renderFigure;\nif (!base || base.__figstyle) return;\nconst wrapped = function () { const s = normalize(base.apply(this, arguments)); return api.declutterOn ? declutter(s) : s; };\nwrapped.__figstyle = true;\nmod.exports.renderFigure = wrapped;\n}\nconst using = (boxes, fn) => { __LABEL_BOXES = boxes || []; return fn(); };\nconst core = {text: renderMathText,ticks: renderTicks,parallel: renderParallelMarks,segments: collectSegments,segHitsRect,createBounds,expandBounds,wrapSvg,angle: (b, hasDot, ...args) => { __HAS_DOT = hasDot; return using(b, () => renderAngle(...args)); },sideLength: (b, ...args) => using(b, () => renderSideLength(...args)),pointLabels: (b, ...args) => using(b, () => renderPointLabels(...args))};\nconst api = {install,core};\nreturn api;\n})();\nFIGSTYLE.declutterOn = true;\nconst DEFAULT_STROKE = '#000000';\nconst MARK_STROKE_WIDTH = 1.5;\nconst SHADE_GRAY = '#D4D4D8';\nconst SERIF_FONT = \"'Times New Roman', Georgia, 'Noto Serif KR', serif\";\nconst COLOR_PALETTE = {outline: '#1e3a8a',unknown: '#dc2626',given: '#2563eb',pointText: '#000000',shade: '#bfdbfe',groups: ['#16a34a', '#ea580c', '#7c3aed']};\nfunction createTheme(spec) {\nconst mode = spec && spec.theme === 'color' ? 'color' : 'bw';\nconst isColor = mode === 'color';\nconst groupMap = {};\nlet groupIndex = 0;\nreturn {mode,isColor,outline: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,unknown: isColor ? COLOR_PALETTE.unknown : DEFAULT_STROKE,given: isColor ? COLOR_PALETTE.given : DEFAULT_STROKE,pointText: isColor ? COLOR_PALETTE.pointText : DEFAULT_STROKE,rightAngle: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,shade: isColor ? COLOR_PALETTE.shade : SHADE_GRAY,getGroupColor(key) {\nif (!isColor) return DEFAULT_STROKE;\nif (!groupMap[key]) {\ngroupMap[key] = COLOR_PALETTE.groups[groupIndex % COLOR_PALETTE.groups.length];\ngroupIndex += 1;\n}\nreturn groupMap[key];\n},resolveShadeFill(shade, fill) {\nif (shade === 'gray' || shade === true) {\nreturn isColor ? COLOR_PALETTE.shade : SHADE_GRAY;\n}\nif (isColor && (fill === SHADE_GRAY || fill === 'gray' || fill === 'lightgray')) {\nreturn COLOR_PALETTE.shade;\n}\nreturn fill || 'none';\n},classifyLabel(label) {\nif (!isColor) return DEFAULT_STROKE;\nconst s = String(label == null ? '' : label).trim();\nif (!s) return DEFAULT_STROKE;\nconst stripped = s\n.replace(/(?:^|[\\d\\s.])(cm²|mm²|m²|cm|mm|m)(?![A-Za-z])/g, '')\n.replace(/π/g, '');\nreturn /[A-Za-z]/.test(stripped) ? COLOR_PALETTE.unknown : COLOR_PALETTE.given;\n}};\n}\nfunction rad(deg) {\nreturn (deg * Math.PI) / 180;\n}\nfunction deg(radVal) {\nreturn (radVal * 180) / Math.PI;\n}\nfunction fmt(n) {\nreturn Number(n.toFixed(2));\n}\nfunction escapeXml(str) {\nreturn String(str)\n.replace(/&/g, '&amp;')\n.replace(/</g, '&lt;')\n.replace(/>/g, '&gt;')\n.replace(/\"/g, '&quot;');\n}\nfunction vecSub(a, b) {\nreturn {x: a.x - b.x,y: a.y - b.y};\n}\nfunction vecLen(v) {\nreturn Math.hypot(v.x, v.y);\n}\nfunction vecUnit(v) {\nconst l = vecLen(v) || 1;\nreturn {x: v.x / l,y: v.y / l};\n}\nfunction vecAdd(a, b) {\nreturn {x: a.x + b.x,y: a.y + b.y};\n}\nfunction vecScale(v, s) {\nreturn {x: v.x * s,y: v.y * s};\n}\nfunction dist(a, b) {\nreturn Math.hypot(a.x - b.x, a.y - b.y);\n}\nfunction normalizeAngle(a) {\nconst twoPi = Math.PI * 2;\nreturn ((a % twoPi) + twoPi) % twoPi;\n}\nfunction renderMathText(text, x, y, options) { return FIGSTYLE.core.text(text, x, y, options); }\nfunction resolvePoint(pt, pointMap) {\nif (typeof pt === 'string') {\nif (!pointMap[pt]) {\nthrow new Error(`알 수 없는 점 이름입니다: \"${pt}\"`);\n}\nreturn pointMap[pt];\n}\nif (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {\nreturn pt;\n}\nthrow new Error('점 좌표 또는 점 이름이 올바르지 않습니다.');\n}\nfunction renderTicks(p1, p2, count, tickLen, color) { return FIGSTYLE.core.ticks(p1, p2, count, tickLen, color); }\nfunction renderParallelMarks(p1, p2, count, reverse, color) { return FIGSTYLE.core.parallel(p1, p2, count, reverse, color); }\nfunction collectSegments(els) { return FIGSTYLE.core.segments(els); }\nlet __LABEL_BOXES = [];\nlet __HAS_DOT = false;\nfunction boxHits(x0, y0, x1, y1) {\nreturn __LABEL_BOXES.some((q) => x0 < q.x1 && x1 > q.x0 && y0 < q.y1 && y1 > q.y0);\n}\nfunction segHitsRect(sg, x0, y0, x1, y1) { return FIGSTYLE.core.segHitsRect(sg, x0, y0, x1, y1); }\nfunction renderAngle(vertex, pFrom, pTo, angleSpec, bounds, theme, allEls) { return FIGSTYLE.core.angle(__LABEL_BOXES, __HAS_DOT, vertex, pFrom, pTo, angleSpec, bounds, theme || createTheme(), allEls); }\nfunction createBounds() { return FIGSTYLE.core.createBounds(); }\nfunction expandBounds(b, x, y, pad) { return FIGSTYLE.core.expandBounds(b, x, y, pad); }\nfunction wrapSvg(elements, bounds, options) { return FIGSTYLE.core.wrapSvg(elements, bounds, options); }\nfunction renderSideLength(p1, p2, label, pts, bounds, th, opt) { return FIGSTYLE.core.sideLength(__LABEL_BOXES, p1, p2, label, pts, bounds, th, opt); }\nfunction renderPointLabels(pointMap, labelSpecs, center, bounds, theme, allEls) { return FIGSTYLE.core.pointLabels(__LABEL_BOXES, pointMap, labelSpecs, center, bounds, theme || createTheme(), allEls); }\nconst TEXT_K = 0.8;\nfunction enlargeFigure(svg) {\nconst k = 1.35,lk = 0.85;\nconst n = (v) => String(Math.round(v * 100) / 100);\nreturn svg\n.replace(/(<svg [^>]*?width=\")([0-9.]+)(\" height=\")([0-9.]+)\"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '\"')\n.replace(/font-size=\"([0-9.]+)\"/g, (m, v) => `font-size=\"${n(v * TEXT_K)}\"`)\n.replace(/stroke-width=\"([0-9.]+)\"/g, (m, v) => `stroke-width=\"${n(v * lk)}\"`);\n}\nfunction renderFigure(toolName, data) {\n__HAS_DOT = JSON.stringify(arguments[1] || '').includes('\"mark\":\"dot\"');\n__LABEL_BOXES = [];\nconst map = {};\nif (!map[toolName]) {\nthrow new Error(`존재하지 않는 그림 도구입니다: \"${toolName}\"`);\n}\nreturn enlargeFigure(map[toolName](data));\n}\nmodule.exports = {renderFigure};\n;\n;(function(){const box={exports:{}};(function(module,exports){\nfunction escK21A(s) {\nreturn String(s)\n.replace(/&/g, \"&amp;\")\n.replace(/</g, \"&lt;\")\n.replace(/>/g, \"&gt;\")\n.replace(/\"/g, \"&quot;\");\n}\nfunction fmtNumK21A(n) {\nreturn Number(n.toFixed(2));\n}\nfunction tokenizeMathK21A(str) {\nconst s = String(str).trim();\nconst tokens = [];\nlet i = 0;\nwhile (i < s.length) {\nif (s[i] === \"(\") {\nlet d = 0,j = i;\nwhile (j < s.length) {\nif (s[j] === \"(\") d++;\nelse if (s[j] === \")\") {\nd--;\nif (d === 0) break;\n}\nj++;\n}\nif (j < s.length && s[j + 1] === \"/\" && s[j + 2] === \"(\") {\nlet d2 = 0,k = j + 2;\nwhile (k < s.length) {\nif (s[k] === \"(\") d2++;\nelse if (s[k] === \")\") {\nd2--;\nif (d2 === 0) break;\n}\nk++;\n}\nif (k < s.length) {\ntokens.push({type: \"frac\",num: s.slice(i + 1, j),den: s.slice(j + 3, k)});\ni = k + 1;\ncontinue;\n}\n}\n}\nconst rest = s.slice(i);\nconst m = rest.match(/^([0-9a-zA-Z]+)\\/([0-9a-zA-Z]+)/);\nif (m) {\ntokens.push({type: \"frac\",num: m[1],den: m[2]});\ni += m[0].length;\ncontinue;\n}\nlet j = i;\nwhile (j < s.length) {\nif (s[j] === \"(\") {\nlet d = 0,p = j;\nwhile (p < s.length) {\nif (s[p] === \"(\") d++;\nelse if (s[p] === \")\") {\nd--;\nif (d === 0) break;\n}\np++;\n}\nif (p < s.length && s[p + 1] === \"/\" && s[p + 2] === \"(\") break;\n}\nif (s.slice(j).match(/^([0-9a-zA-Z]+)\\/([0-9a-zA-Z]+)/)) break;\nj++;\n}\nif (j === i) j++;\ntokens.push({type: \"text\",val: s.slice(i, j)});\ni = j;\n}\nreturn tokens;\n}\nfunction measurePlainK21A(txt, fs) {\nlet w = 0;\nfor (const ch of String(txt)) {\nif (/[가-힣ㄱ-ㅎㅏ-ㅣ㉠-㉯]/.test(ch)) w += fs * 0.96;\nelse if (/[A-Z]/.test(ch)) w += fs * 0.68;\nelse if (/[a-z0-9]/.test(ch)) w += fs * 0.56;\nelse if (ch === \"²\" || ch === \"³\" || ch === \"'\") w += fs * 0.42;\nelse if (ch === \"-\" || ch === \"+\" || ch === \"=\") w += fs * 0.58;\nelse if (ch === \"√\") w += fs * 0.64;\nelse w += fs * 0.46;\n}\nreturn w;\n}\nfunction measureMathLabelK21A(text, fs) {\nconst tokens = tokenizeMathK21A(text);\nlet w = 0;\nlet hasFrac = false;\nfor (const tk of tokens) {\nif (tk.type === \"text\") {\nw += measurePlainK21A(tk.val, fs);\n} else {\nhasFrac = true;\nconst nw = measurePlainK21A(tk.num, fs * 0.85);\nconst dw = measurePlainK21A(tk.den, fs * 0.85);\nw += Math.max(nw, dw, fs * 0.75) + 6;\n}\n}\nconst h = hasFrac ? fs * 2.15 : fs * 1.25;\nreturn {w: Math.max(w, 8),h,tokens,hasFrac};\n}\nfunction renderInlineSpansK21A(str, fs, defaultItalic) {\nlet out = \"\";\nconst s = String(str);\nfor (let i = 0; i < s.length; i++) {\nconst ch = s[i];\nif (ch === \"²\" || ch === \"³\") {\nconst sup = ch === \"²\" ? \"2\" : \"3\";\nout += `<tspan dy=\"${fmtNumK21A(-fs * 0.36)}\" font-size=\"${fmtNumK21A(fs * 0.76)}\" font-style=\"normal\">${sup}</tspan><tspan dy=\"${fmtNumK21A(fs * 0.36)}\"></tspan>`;\n} else if (/[a-zA-Z]/.test(ch)) {\nconst st = defaultItalic !== false ? \"italic\" : \"normal\";\nout += `<tspan font-style=\"${st}\" font-family=\"Times New Roman, serif\">${escK21A(ch)}</tspan>`;\n} else if (ch === \"-\") {\nout += `<tspan font-style=\"normal\" font-family=\"Times New Roman, serif\">−</tspan>`;\n} else {\nout += `<tspan font-style=\"normal\">${escK21A(ch)}</tspan>`;\n}\n}\nreturn out;\n}\nfunction renderMathLabelK21A(cx, cy, text, fs, defaultItalic) {\nconst info = measureMathLabelK21A(text, fs);\nlet curX = cx - info.w / 2;\nlet svg = `<g class=\"math-label\">`;\nfor (const tk of info.tokens) {\nif (tk.type === \"text\") {\nconst tw = measurePlainK21A(tk.val, fs);\nconst tx = curX + tw / 2;\nsvg += `<text x=\"${fmtNumK21A(tx)}\" y=\"${fmtNumK21A(cy + fs * 0.34)}\" text-anchor=\"middle\" font-size=\"${fs}\" font-family=\"Times New Roman, Noto Serif KR, serif\" fill=\"#000\">${renderInlineSpansK21A(tk.val, fs, defaultItalic)}</text>`;\ncurX += tw;\n} else {\nconst ffs = fs * 0.86;\nconst nw = measurePlainK21A(tk.num, ffs);\nconst dw = measurePlainK21A(tk.den, ffs);\nconst fw = Math.max(nw, dw, fs * 0.72) + 4;\nconst midX = curX + fw / 2;\nconst barY = cy - 1;\nsvg += `<text x=\"${fmtNumK21A(midX)}\" y=\"${fmtNumK21A(barY - 4)}\" text-anchor=\"middle\" font-size=\"${fmtNumK21A(ffs)}\" font-family=\"Times New Roman, Noto Serif KR, serif\" fill=\"#000\">${renderInlineSpansK21A(tk.num, ffs, defaultItalic)}</text>`;\nsvg += `<line x1=\"${fmtNumK21A(curX + 1.5)}\" y1=\"${fmtNumK21A(barY)}\" x2=\"${fmtNumK21A(curX + fw - 1.5)}\" y2=\"${fmtNumK21A(barY)}\" stroke=\"#000\" stroke-width=\"1.1\"/>`;\nsvg += `<text x=\"${fmtNumK21A(midX)}\" y=\"${fmtNumK21A(barY + ffs + 2)}\" text-anchor=\"middle\" font-size=\"${fmtNumK21A(ffs)}\" font-family=\"Times New Roman, Noto Serif KR, serif\" fill=\"#000\">${renderInlineSpansK21A(tk.den, ffs, defaultItalic)}</text>`;\ncurX += fw + 2;\n}\n}\nsvg += `</g>`;\nreturn {svg,box: {x1: cx - info.w / 2,y1: cy - info.h / 2,x2: cx + info.w / 2,y2: cy + info.h / 2}};\n}\nfunction boxesOverlapK21A(a, b, pad = 2) {\nreturn !(a.x2 + pad < b.x1 || a.x1 - pad > b.x2 || a.y2 + pad < b.y1 || a.y1 - pad > b.y2);\n}\nfunction orientK21A(ax, ay, bx, by, cx, cy) {\nreturn (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);\n}\nfunction segsIntersectK21A(x1, y1, x2, y2, x3, y3, x4, y4) {\nconst o1 = orientK21A(x1, y1, x2, y2, x3, y3);\nconst o2 = orientK21A(x1, y1, x2, y2, x4, y4);\nconst o3 = orientK21A(x3, y3, x4, y4, x1, y1);\nconst o4 = orientK21A(x3, y3, x4, y4, x2, y2);\nreturn o1 * o2 < 0 && o3 * o4 < 0;\n}\nfunction distPointSegK21A(px, py, x1, y1, x2, y2) {\nconst dx = x2 - x1,dy = y2 - y1;\nconst len2 = dx * dx + dy * dy;\nif (len2 === 0) return Math.hypot(px - x1, py - y1);\nlet t = ((px - x1) * dx + (py - y1) * dy) / len2;\nt = Math.max(0, Math.min(1, t));\nreturn Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));\n}\nfunction boxIntersectsSegK21A(box, seg, pad = 2) {\nconst x1 = box.x1 - pad,y1 = box.y1 - pad,x2 = box.x2 + pad,y2 = box.y2 + pad;\nif (Math.max(seg.x1, seg.x2) < x1 || Math.min(seg.x1, seg.x2) > x2 ||\nMath.max(seg.y1, seg.y2) < y1 || Math.min(seg.y1, seg.y2) > y2) {\nreturn false;\n}\nif (seg.x1 >= x1 && seg.x1 <= x2 && seg.y1 >= y1 && seg.y1 <= y2) return true;\nif (seg.x2 >= x1 && seg.x2 <= x2 && seg.y2 >= y1 && seg.y2 <= y2) return true;\nif (segsIntersectK21A(seg.x1, seg.y1, seg.x2, seg.y2, x1, y1, x2, y1)) return true;\nif (segsIntersectK21A(seg.x1, seg.y1, seg.x2, seg.y2, x2, y1, x2, y2)) return true;\nif (segsIntersectK21A(seg.x1, seg.y1, seg.x2, seg.y2, x2, y2, x1, y2)) return true;\nif (segsIntersectK21A(seg.x1, seg.y1, seg.x2, seg.y2, x1, y2, x1, y1)) return true;\nreturn false;\n}\nfunction chooseBestLabelPosK21A(anchorX, anchorY, text, fs, obstacles, prefDx, prefDy, candidates) {\nconst info = measureMathLabelK21A(text, fs);\nconst hw = info.w / 2,hh = info.h / 2;\nconst cands = [];\nif (typeof prefDx === \"number\" && typeof prefDy === \"number\") {\ncands.push([prefDx, prefDy]);\n}\nfor (const c of candidates) cands.push(c);\nlet best = cands[0];\nlet bestScore = Infinity;\nfor (let idx = 0; idx < cands.length; idx++) {\nconst [dx, dy] = cands[idx];\nconst cx = anchorX + dx,cy = anchorY + dy;\nconst box = {x1: cx - hw,y1: cy - hh,x2: cx + hw,y2: cy + hh};\nlet score = idx * 1.5 + Math.hypot(dx, dy) * 0.25;\nfor (const b of obstacles.boxes) {\nif (boxesOverlapK21A(box, b, 3)) score += 5000;\n}\nfor (const s of obstacles.segs) {\nif (boxIntersectsSegK21A(box, s, 2.5)) score += 1800;\nelse {\nconst d = distPointSegK21A(cx, cy, s.x1, s.y1, s.x2, s.y2);\nif (d < Math.max(hw, hh) + 5) score += 80;\n}\n}\nfor (const p of obstacles.pts) {\nif (p.x >= box.x1 - 3 && p.x <= box.x2 + 3 && p.y >= box.y1 - 3 && p.y <= box.y2 + 3) {\nscore += 2500;\n}\n}\nif (score < bestScore) {\nbestScore = score;\nbest = [dx, dy];\nif (score < 15) break;\n}\n}\nreturn {cx: anchorX + best[0],cy: anchorY + best[1],info};\n}\nfunction drawCoordPlaneK21A(input) {\nif (!input || !Array.isArray(input.xRange) || !Array.isArray(input.yRange)) {\nthrow new Error(\"drawCoordPlaneK21A: xRange and yRange are required.\");\n}\nconst [xMin, xMax] = input.xRange;\nconst [yMin, yMax] = input.yRange;\nif (!(xMin < xMax && yMin < yMax)) {\nthrow new Error(\"drawCoordPlaneK21A: invalid xRange or yRange.\");\n}\nconst baseW = input.width || 370;\nconst baseH = input.height || 330;\nconst padL = 42,padR = 46,padT = 36,padB = 38;\nlet plotW = baseW - padL - padR;\nlet plotH = baseH - padT - padB;\nif (input.equalAspect) {\nconst scale = Math.min(plotW / (xMax - xMin), plotH / (yMax - yMin));\nplotW = scale * (xMax - xMin);\nplotH = scale * (yMax - yMin);\n}\nconst toX = (x) => padL + ((x - xMin) / (xMax - xMin)) * plotW;\nconst toY = (y) => padT + ((yMax - y) / (yMax - yMin)) * plotH;\nconst scaleX = plotW / (xMax - xMin);\nconst scaleY = plotH / (yMax - yMin);\nconst obstacles = {segs: [],boxes: [],pts: []};\nconst addSeg = (x1, y1, x2, y2) => {\nobstacles.segs.push({x1,y1,x2,y2});\n};\nlet bgSvg = \"\";\nlet curveSvg = \"\";\nlet axisSvg = \"\";\nlet fgSvg = \"\";\nlet labelSvg = \"\";\nif (Array.isArray(input.polygons)) {\nfor (const poly of input.polygons) {\nif (!Array.isArray(poly.points) || poly.points.length < 3) continue;\nconst pts = poly.points.map(([x, y]) => `${fmtNumK21A(toX(x))},${fmtNumK21A(toY(y))}`).join(\" \");\nconst fill = poly.fill || \"#e5e5e5\";\nconst stroke = poly.stroke ? `stroke=\"#000\" stroke-width=\"1.3\"` : `stroke=\"none\"`;\nbgSvg += `<polygon points=\"${pts}\" fill=\"${escK21A(fill)}\" ${stroke}/>`;\nif (poly.stroke) {\nfor (let i = 0; i < poly.points.length; i++) {\nconst p1 = poly.points[i];\nconst p2 = poly.points[(i + 1) % poly.points.length];\naddSeg(toX(p1[0]), toY(p1[1]), toX(p2[0]), toY(p2[1]));\n}\n}\n}\n}\nif (Array.isArray(input.shadedRegions)) {\nfor (const reg of input.shadedRegions) {\nconst fill = reg.fill || \"#e5e5e5\";\nif (reg.type === \"parabolaSector\") {\nconst a = reg.a;\nconst xA = reg.xA;\nconst yA = a * xA * xA;\nconst r = Math.hypot(xA, yA);\nconst startAng = Math.atan2(yA, xA);\nconst rotRad = ((reg.rotDeg || 135) * Math.PI) / 180;\nconst endAng = startAng + rotRad;\nconst pathPts = [];\nconst N = 60;\nfor (let i = 0; i <= N; i++) {\nconst t = (xA * i) / N;\npathPts.push([toX(t), toY(a * t * t)]);\n}\nfor (let i = 1; i <= N; i++) {\nconst ang = startAng + ((endAng - startAng) * i) / N;\npathPts.push([toX(r * Math.cos(ang)), toY(r * Math.sin(ang))]);\n}\nconst cosR = Math.cos(rotRad),sinR = Math.sin(rotRad);\nfor (let i = N - 1; i >= 0; i--) {\nconst t = (xA * i) / N;\nconst u = t,v = a * t * t;\nconst rx = u * cosR - v * sinR;\nconst ry = u * sinR + v * cosR;\npathPts.push([toX(rx), toY(ry)]);\n}\nconst d = pathPts.map((p, idx) => `${idx === 0 ? \"M\" : \"L\"}${fmtNumK21A(p[0])},${fmtNumK21A(p[1])}`).join(\" \") + \" Z\";\nbgSvg += `<path d=\"${d}\" fill=\"${escK21A(fill)}\" stroke=\"none\"/>`;\n} else if (reg.type === \"betweenQuadratics\") {\nconst q1 = reg.q1,q2 = reg.q2;\nconst xa = reg.xMin,xb = reg.xMax;\nconst N = 60;\nconst pathPts = [];\nfor (let i = 0; i <= N; i++) {\nconst x = xa + ((xb - xa) * i) / N;\nconst y = q1.a * (x - q1.h) * (x - q1.h) + q1.k;\npathPts.push([toX(x), toY(y)]);\n}\nfor (let i = N; i >= 0; i--) {\nconst x = xa + ((xb - xa) * i) / N;\nconst y = q2.a * (x - q2.h) * (x - q2.h) + q2.k;\npathPts.push([toX(x), toY(y)]);\n}\nconst d = pathPts.map((p, idx) => `${idx === 0 ? \"M\" : \"L\"}${fmtNumK21A(p[0])},${fmtNumK21A(p[1])}`).join(\" \") + \" Z\";\nbgSvg += `<path d=\"${d}\" fill=\"${escK21A(fill)}\" stroke=\"none\"/>`;\n}\n}\n}\nif (input.grid) {\nconst xs = input.grid.xStep || 1;\nconst ys = input.grid.yStep || 1;\nfor (let x = Math.ceil(xMin / xs) * xs; x <= xMax + 1e-9; x += xs) {\nconst px = toX(x);\nbgSvg += `<line x1=\"${fmtNumK21A(px)}\" y1=\"${fmtNumK21A(toY(yMax))}\" x2=\"${fmtNumK21A(px)}\" y2=\"${fmtNumK21A(toY(yMin))}\" stroke=\"#d8d8d8\" stroke-width=\"0.8\"/>`;\n}\nfor (let y = Math.ceil(yMin / ys) * ys; y <= yMax + 1e-9; y += ys) {\nconst py = toY(y);\nbgSvg += `<line x1=\"${fmtNumK21A(toX(xMin))}\" y1=\"${fmtNumK21A(py)}\" x2=\"${fmtNumK21A(toX(xMax))}\" y2=\"${fmtNumK21A(py)}\" stroke=\"#d8d8d8\" stroke-width=\"0.8\"/>`;\n}\n}\nconst axesCfg = input.axes || {};\nconst ox = toX(0),oy = toY(0);\nconst xAxisY = Math.max(toY(yMax), Math.min(toY(yMin), oy));\nconst yAxisX = Math.max(toX(xMin), Math.min(toX(xMax), ox));\nconst xStart = toX(xMin),xEnd = toX(xMax) + 8;\nconst yStart = toY(yMin),yEnd = toY(yMax) - 8;\naxisSvg += `<line x1=\"${fmtNumK21A(xStart)}\" y1=\"${fmtNumK21A(xAxisY)}\" x2=\"${fmtNumK21A(xEnd)}\" y2=\"${fmtNumK21A(xAxisY)}\" stroke=\"#000\" stroke-width=\"1.3\"/>`;\naxisSvg += `<polygon points=\"${fmtNumK21A(xEnd + 6)},${fmtNumK21A(xAxisY)} ${fmtNumK21A(xEnd - 3)},${fmtNumK21A(xAxisY - 3.5)} ${fmtNumK21A(xEnd - 3)},${fmtNumK21A(xAxisY + 3.5)}\" fill=\"#000\"/>`;\naddSeg(xStart, xAxisY, xEnd + 6, xAxisY);\naxisSvg += `<line x1=\"${fmtNumK21A(yAxisX)}\" y1=\"${fmtNumK21A(yStart)}\" x2=\"${fmtNumK21A(yAxisX)}\" y2=\"${fmtNumK21A(yEnd)}\" stroke=\"#000\" stroke-width=\"1.3\"/>`;\naxisSvg += `<polygon points=\"${fmtNumK21A(yAxisX)},${fmtNumK21A(yEnd - 6)} ${fmtNumK21A(yAxisX - 3.5)},${fmtNumK21A(yEnd + 3)} ${fmtNumK21A(yAxisX + 3.5)},${fmtNumK21A(yEnd + 3)}\" fill=\"#000\"/>`;\naddSeg(yAxisX, yStart, yAxisX, yEnd - 6);\nif (Array.isArray(input.dropLines)) {\nfor (const dl of input.dropLines) {\nconst px = toX(dl.x),py = toY(dl.y);\nif (dl.toX !== false) {\nfgSvg += `<line x1=\"${fmtNumK21A(px)}\" y1=\"${fmtNumK21A(py)}\" x2=\"${fmtNumK21A(px)}\" y2=\"${fmtNumK21A(xAxisY)}\" stroke=\"#000\" stroke-width=\"1.1\" stroke-dasharray=\"3.5,3\"/>`;\naddSeg(px, py, px, xAxisY);\n}\nif (dl.toY !== false) {\nfgSvg += `<line x1=\"${fmtNumK21A(px)}\" y1=\"${fmtNumK21A(py)}\" x2=\"${fmtNumK21A(yAxisX)}\" y2=\"${fmtNumK21A(py)}\" stroke=\"#000\" stroke-width=\"1.1\" stroke-dasharray=\"3.5,3\"/>`;\naddSeg(px, py, yAxisX, py);\n}\n}\n}\nconst autoLabels = [];\nif (Array.isArray(input.segments)) {\nfor (const seg of input.segments) {\nconst x1 = toX(seg.x1),y1 = toY(seg.y1),x2 = toX(seg.x2),y2 = toY(seg.y2);\nconst sw = seg.strokeWidth || 1.4;\nconst dash = seg.dash ? ` stroke-dasharray=\"4,3\"` : \"\";\ncurveSvg += `<line x1=\"${fmtNumK21A(x1)}\" y1=\"${fmtNumK21A(y1)}\" x2=\"${fmtNumK21A(x2)}\" y2=\"${fmtNumK21A(y2)}\" stroke=\"#000\" stroke-width=\"${sw}\"${dash}/>`;\naddSeg(x1, y1, x2, y2);\nif (seg.label) {\nautoLabels.push({x: x2,y: y2,text: seg.label,dirX: x2 - x1,dirY: y2 - y1});\n}\n}\n}\nif (Array.isArray(input.rightAngles)) {\nfor (const ra of input.rightAngles) {\nconst vx = toX(ra.vertex[0]),vy = toY(ra.vertex[1]);\nconst p1x = toX(ra.p1[0]),p1y = toY(ra.p1[1]);\nconst p2x = toX(ra.p2[0]),p2y = toY(ra.p2[1]);\nconst sz = ra.size || 8;\nconst d1 = Math.hypot(p1x - vx, p1y - vy) || 1;\nconst d2 = Math.hypot(p2x - vx, p2y - vy) || 1;\nconst u1x = ((p1x - vx) / d1) * sz,u1y = ((p1y - vy) / d1) * sz;\nconst u2x = ((p2x - vx) / d2) * sz,u2y = ((p2y - vy) / d2) * sz;\nconst ax = vx + u1x,ay = vy + u1y;\nconst bx = vx + u1x + u2x,by = vy + u1y + u2y;\nconst cx = vx + u2x,cy = vy + u2y;\nfgSvg += `<polyline points=\"${fmtNumK21A(ax)},${fmtNumK21A(ay)} ${fmtNumK21A(bx)},${fmtNumK21A(by)} ${fmtNumK21A(cx)},${fmtNumK21A(cy)}\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.1\"/>`;\naddSeg(ax, ay, bx, by);\naddSeg(bx, by, cx, cy);\n}\n}\nif (Array.isArray(input.lines)) {\nfor (const ln of input.lines) {\nconst sw = ln.strokeWidth || 1.6;\nconst dash = ln.dash ? ` stroke-dasharray=\"4.5,3\"` : \"\";\nif (typeof ln.xVert === \"number\") {\nconst px = toX(ln.xVert);\nconst y1 = toY(yMin),y2 = toY(yMax);\ncurveSvg += `<line x1=\"${fmtNumK21A(px)}\" y1=\"${fmtNumK21A(y1)}\" x2=\"${fmtNumK21A(px)}\" y2=\"${fmtNumK21A(y2)}\" stroke=\"#000\" stroke-width=\"${sw}\"${dash}/>`;\naddSeg(px, y1, px, y2);\nif (ln.label) autoLabels.push({x: px,y: y2,text: ln.label,dirX: 0,dirY: -1});\n} else {\nconst m = ln.m !== undefined ? ln.m : 0;\nconst b = ln.b !== undefined ? ln.b : 0;\nconst lxMin = ln.xMin !== undefined ? ln.xMin : xMin;\nconst lxMax = ln.xMax !== undefined ? ln.xMax : xMax;\nconst pts = [];\nconst addIfIn = (x, y) => {\nif (x >= lxMin - 1e-6 && x <= lxMax + 1e-6 && y >= yMin - 1e-6 && y <= yMax + 1e-6) {\nif (!pts.some((p) => Math.hypot(p[0] - x, p[1] - y) < 1e-4)) pts.push([x, y]);\n}\n};\naddIfIn(lxMin, m * lxMin + b);\naddIfIn(lxMax, m * lxMax + b);\nif (Math.abs(m) > 1e-9) {\naddIfIn((yMin - b) / m, yMin);\naddIfIn((yMax - b) / m, yMax);\n}\nif (pts.length >= 2) {\npts.sort((a, b) => a[0] - b[0]);\nconst p1 = pts[0],p2 = pts[pts.length - 1];\nconst x1 = toX(p1[0]),y1 = toY(p1[1]),x2 = toX(p2[0]),y2 = toY(p2[1]);\ncurveSvg += `<line x1=\"${fmtNumK21A(x1)}\" y1=\"${fmtNumK21A(y1)}\" x2=\"${fmtNumK21A(x2)}\" y2=\"${fmtNumK21A(y2)}\" stroke=\"#000\" stroke-width=\"${sw}\"${dash}/>`;\naddSeg(x1, y1, x2, y2);\nif (ln.label) {\nconst pickEnd = ln.labelAt === \"start\" ? [x1, y1, x1 - x2, y1 - y2] : [x2, y2, x2 - x1, y2 - y1];\nautoLabels.push({x: pickEnd[0],y: pickEnd[1],text: ln.label,dirX: pickEnd[2],dirY: pickEnd[3]});\n}\n}\n}\n}\n}\nif (Array.isArray(input.quadratics)) {\nfor (const q of input.quadratics) {\nconst a = q.a,h = q.h || 0,k = q.k || 0;\nconst qxMin = q.xMin !== undefined ? q.xMin : xMin;\nconst qxMax = q.xMax !== undefined ? q.xMax : xMax;\nconst sw = q.strokeWidth || 1.6;\nconst dash = q.dash ? ` stroke-dasharray=\"4.5,3\"` : \"\";\nconst N = 140;\nlet segPts = [];\nconst allSegs = [];\nfor (let i = 0; i <= N; i++) {\nconst x = qxMin + ((qxMax - qxMin) * i) / N;\nconst y = a * (x - h) * (x - h) + k;\nif (y >= yMin && y <= yMax) {\nsegPts.push([toX(x), toY(y)]);\n} else if (segPts.length > 0) {\nif (segPts.length >= 2) allSegs.push(segPts);\nsegPts = [];\n}\n}\nif (segPts.length >= 2) allSegs.push(segPts);\nfor (const spts of allSegs) {\nconst d = spts.map((p, idx) => `${idx === 0 ? \"M\" : \"L\"}${fmtNumK21A(p[0])},${fmtNumK21A(p[1])}`).join(\" \");\ncurveSvg += `<path d=\"${d}\" fill=\"none\" stroke=\"#000\" stroke-width=\"${sw}\"${dash}/>`;\nfor (let i = 0; i < spts.length - 1; i += 2) {\nconst j = Math.min(i + 2, spts.length - 1);\naddSeg(spts[i][0], spts[i][1], spts[j][0], spts[j][1]);\n}\n}\nif (q.label && allSegs.length > 0) {\nconst lastSeg = allSegs[allSegs.length - 1];\nconst pEnd = lastSeg[lastSeg.length - 1];\nconst pPrev = lastSeg[Math.max(0, lastSeg.length - 4)];\nautoLabels.push({x: pEnd[0],y: pEnd[1],text: q.label,dirX: pEnd[0] - pPrev[0],dirY: pEnd[1] - pPrev[1]});\n}\n}\n}\nif (Array.isArray(input.rotatedParabolas)) {\nfor (const rp of input.rotatedParabolas) {\nconst a = rp.a;\nconst rotRad = ((rp.rotDeg || 0) * Math.PI) / 180;\nconst cosR = Math.cos(rotRad),sinR = Math.sin(rotRad);\nconst tMin = rp.tMin !== undefined ? rp.tMin : 0;\nconst tMax = rp.tMax !== undefined ? rp.tMax : 2;\nconst sw = rp.strokeWidth || 1.6;\nconst dash = rp.dash ? ` stroke-dasharray=\"4.5,3\"` : \"\";\nconst N = 80;\nconst pts = [];\nfor (let i = 0; i <= N; i++) {\nconst t = tMin + ((tMax - tMin) * i) / N;\nconst u = t,v = a * t * t;\nconst rx = u * cosR - v * sinR;\nconst ry = u * sinR + v * cosR;\npts.push([toX(rx), toY(ry)]);\n}\nconst d = pts.map((p, idx) => `${idx === 0 ? \"M\" : \"L\"}${fmtNumK21A(p[0])},${fmtNumK21A(p[1])}`).join(\" \");\ncurveSvg += `<path d=\"${d}\" fill=\"none\" stroke=\"#000\" stroke-width=\"${sw}\"${dash}/>`;\nfor (let i = 0; i < pts.length - 1; i += 2) {\nconst j = Math.min(i + 2, pts.length - 1);\naddSeg(pts[i][0], pts[i][1], pts[j][0], pts[j][1]);\n}\n}\n}\nif (Array.isArray(input.arcs)) {\nfor (const arc of input.arcs) {\nconst cx = arc.cx || 0,cy = arc.cy || 0,r = arc.r;\nconst sDeg = arc.startDeg,eDeg = arc.endDeg;\nconst sw = arc.strokeWidth || 1.6;\nconst dash = arc.dash ? ` stroke-dasharray=\"4.5,3\"` : \"\";\nconst N = 72;\nconst pts = [];\nfor (let i = 0; i <= N; i++) {\nconst rad = ((sDeg + ((eDeg - sDeg) * i) / N) * Math.PI) / 180;\npts.push([toX(cx + r * Math.cos(rad)), toY(cy + r * Math.sin(rad))]);\n}\nconst d = pts.map((p, idx) => `${idx === 0 ? \"M\" : \"L\"}${fmtNumK21A(p[0])},${fmtNumK21A(p[1])}`).join(\" \");\ncurveSvg += `<path d=\"${d}\" fill=\"none\" stroke=\"#000\" stroke-width=\"${sw}\"${dash}/>`;\nfor (let i = 0; i < pts.length - 1; i += 2) {\nconst j = Math.min(i + 2, pts.length - 1);\naddSeg(pts[i][0], pts[i][1], pts[j][0], pts[j][1]);\n}\n}\n}\nif (Array.isArray(input.curvedArrows)) {\nfor (const ca of input.curvedArrows) {\nconst cx = ca.cx || 0,cy = ca.cy || 0,r = ca.r;\nconst sDeg = ca.startDeg,eDeg = ca.endDeg;\nconst N = 40;\nconst pts = [];\nfor (let i = 0; i <= N; i++) {\nconst rad = ((sDeg + ((eDeg - sDeg) * i) / N) * Math.PI) / 180;\npts.push([toX(cx + r * Math.cos(rad)), toY(cy + r * Math.sin(rad))]);\n}\nconst d = pts.map((p, idx) => `${idx === 0 ? \"M\" : \"L\"}${fmtNumK21A(p[0])},${fmtNumK21A(p[1])}`).join(\" \");\ncurveSvg += `<path d=\"${d}\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.5\"/>`;\nconst pEnd = pts[pts.length - 1];\nconst pPrev = pts[pts.length - 3];\nconst ang = Math.atan2(pEnd[1] - pPrev[1], pEnd[0] - pPrev[0]);\nconst headLen = 7;\nconst hx1 = pEnd[0] - headLen * Math.cos(ang - 0.45);\nconst hy1 = pEnd[1] - headLen * Math.sin(ang - 0.45);\nconst hx2 = pEnd[0] - headLen * Math.cos(ang + 0.45);\nconst hy2 = pEnd[1] - headLen * Math.sin(ang + 0.45);\ncurveSvg += `<polygon points=\"${fmtNumK21A(pEnd[0])},${fmtNumK21A(pEnd[1])} ${fmtNumK21A(hx1)},${fmtNumK21A(hy1)} ${fmtNumK21A(hx2)},${fmtNumK21A(hy2)}\" fill=\"#000\"/>`;\nfor (let i = 0; i < pts.length - 1; i += 2) {\nconst j = Math.min(i + 2, pts.length - 1);\naddSeg(pts[i][0], pts[i][1], pts[j][0], pts[j][1]);\n}\n}\n}\nif (Array.isArray(input.points)) {\nfor (const pt of input.points) {\nconst px = toX(pt.x),py = toY(pt.y);\nobstacles.pts.push({x: px,y: py});\nif (pt.dot !== false) {\nconst r = pt.r || 3;\nfgSvg += `<circle cx=\"${fmtNumK21A(px)}\" cy=\"${fmtNumK21A(py)}\" r=\"${r}\" fill=\"#000\"/>`;\n}\n}\n}\nconst xLabelStr = axesCfg.xLabel !== undefined ? axesCfg.xLabel : \"x\";\nconst yLabelStr = axesCfg.yLabel !== undefined ? axesCfg.yLabel : \"y\";\nif (xLabelStr) {\nconst isKor = /[가-힣()]/.test(xLabelStr);\nconst pos = chooseBestLabelPosK21A(\nxEnd + 2,\nxAxisY,\nxLabelStr,\n13.5,\nobstacles,\nundefined,\nundefined,\n[[0, 18], [-12, 18], [10, 14], [0, -16]]\n);\nconst rendered = renderMathLabelK21A(pos.cx, pos.cy, xLabelStr, 13.5, !isKor);\nlabelSvg += rendered.svg;\nobstacles.boxes.push(rendered.box);\n}\nif (yLabelStr) {\nconst isKor = /[가-힣()]/.test(yLabelStr);\nconst pos = chooseBestLabelPosK21A(\nyAxisX,\nyEnd - 4,\nyLabelStr,\n13.5,\nobstacles,\nundefined,\nundefined,\n[[-18, 4], [18, 4], [-26, 8], [0, -14]]\n);\nconst rendered = renderMathLabelK21A(pos.cx, pos.cy, yLabelStr, 13.5, !isKor);\nlabelSvg += rendered.svg;\nobstacles.boxes.push(rendered.box);\n}\nif (axesCfg.showOrigin !== false) {\nconst oText = axesCfg.originLabel || \"O\";\nconst pos = chooseBestLabelPosK21A(\nyAxisX,\nxAxisY,\noText,\n13.5,\nobstacles,\nundefined,\nundefined,\n[[-12, 14], [12, 14], [-12, -12], [12, -12], [-18, 16]]\n);\nconst rendered = renderMathLabelK21A(pos.cx, pos.cy, oText, 13.5, false);\nlabelSvg += rendered.svg;\nobstacles.boxes.push(rendered.box);\n}\nif (input.ticks) {\nif (Array.isArray(input.ticks.x)) {\nfor (const tk of input.ticks.x) {\nconst val = typeof tk === \"object\" ? tk.val : tk;\nconst lbl = typeof tk === \"object\" ? tk.label : String(tk);\nconst px = toX(val);\naxisSvg += `<line x1=\"${fmtNumK21A(px)}\" y1=\"${fmtNumK21A(xAxisY - 3)}\" x2=\"${fmtNumK21A(px)}\" y2=\"${fmtNumK21A(xAxisY + 3)}\" stroke=\"#000\" stroke-width=\"1.1\"/>`;\nconst pos = chooseBestLabelPosK21A(\npx,\nxAxisY,\nlbl,\n13,\nobstacles,\nundefined,\nundefined,\n[[0, 15], [0, -14], [-10, 15], [10, 15], [-14, 17], [14, 17]]\n);\nconst rendered = renderMathLabelK21A(pos.cx, pos.cy, lbl, 13, false);\nlabelSvg += rendered.svg;\nobstacles.boxes.push(rendered.box);\n}\n}\nif (Array.isArray(input.ticks.y)) {\nfor (const tk of input.ticks.y) {\nconst val = typeof tk === \"object\" ? tk.val : tk;\nconst lbl = typeof tk === \"object\" ? tk.label : String(tk);\nconst py = toY(val);\naxisSvg += `<line x1=\"${fmtNumK21A(yAxisX - 3)}\" y1=\"${fmtNumK21A(py)}\" x2=\"${fmtNumK21A(yAxisX + 3)}\" y2=\"${fmtNumK21A(py)}\" stroke=\"#000\" stroke-width=\"1.1\"/>`;\nconst pos = chooseBestLabelPosK21A(\nyAxisX,\npy,\nlbl,\n13,\nobstacles,\nundefined,\nundefined,\n[[-14, 0], [14, 0], [-16, -9], [-16, 9], [16, -9], [16, 9]]\n);\nconst rendered = renderMathLabelK21A(pos.cx, pos.cy, lbl, 13, false);\nlabelSvg += rendered.svg;\nobstacles.boxes.push(rendered.box);\n}\n}\n}\nif (Array.isArray(input.points)) {\nfor (const pt of input.points) {\nif (!pt.label) continue;\nconst px = toX(pt.x),py = toY(pt.y);\nconst pos = chooseBestLabelPosK21A(\npx,\npy,\npt.label,\n14,\nobstacles,\npt.dx,\npt.dy,\n[\n[12, -10], [-12, -10], [12, 12], [-12, 12],\n[0, -14], [0, 15], [15, 0], [-15, 0],\n[18, -12], [-18, -12], [18, 14], [-18, 14]\n]\n);\nconst rendered = renderMathLabelK21A(pos.cx, pos.cy, pt.label, 14, true);\nlabelSvg += rendered.svg;\nobstacles.boxes.push(rendered.box);\n}\n}\nfor (const al of autoLabels) {\nconst info = measureMathLabelK21A(al.text, 13.5);\nconst hw = info.w / 2 + 6,hh = info.h / 2 + 5;\nconst dLen = Math.hypot(al.dirX, al.dirY) || 1;\nconst ux = al.dirX / dLen,uy = al.dirY / dLen;\nconst nx = -uy,ny = ux;\nconst cands = [\n[ux * hw, uy * hh],\n[nx * hw, ny * hh],\n[-nx * hw, -ny * hh],\n[ux * hw + nx * 12, uy * hh + ny * 12],\n[ux * hw - nx * 12, uy * hh - ny * 12],\n[hw, -8],\n[hw, 8],\n[-hw, -8],\n[-hw, 8],\n[0, -hh - 4],\n[0, hh + 4]\n];\nconst pos = chooseBestLabelPosK21A(al.x, al.y, al.text, 13.5, obstacles, undefined, undefined, cands);\nconst rendered = renderMathLabelK21A(pos.cx, pos.cy, al.text, 13.5, true);\nlabelSvg += rendered.svg;\nobstacles.boxes.push(rendered.box);\n}\nif (Array.isArray(input.labels)) {\nfor (const lb of input.labels) {\nconst px = toX(lb.x),py = toY(lb.y);\nconst pos = chooseBestLabelPosK21A(\npx,\npy,\nlb.text,\n13.5,\nobstacles,\nlb.dx,\nlb.dy,\n[[0, 0], [12, -10], [-12, -10], [12, 12], [-12, 12], [0, -14], [0, 14]]\n);\nconst rendered = renderMathLabelK21A(pos.cx, pos.cy, lb.text, 13.5, lb.italic !== false);\nlabelSvg += rendered.svg;\nobstacles.boxes.push(rendered.box);\n}\n}\nlet minX = padL - 14,minY = padT - 14,maxX = padL + plotW + 20,maxY = padT + plotH + 18;\nfor (const s of obstacles.segs) {\nminX = Math.min(minX, s.x1, s.x2);\nmaxX = Math.max(maxX, s.x1, s.x2);\nminY = Math.min(minY, s.y1, s.y2);\nmaxY = Math.max(maxY, s.y1, s.y2);\n}\nfor (const b of obstacles.boxes) {\nminX = Math.min(minX, b.x1);\nmaxX = Math.max(maxX, b.x2);\nminY = Math.min(minY, b.y1);\nmaxY = Math.max(maxY, b.y2);\n}\nconst margin = 12;\nconst vbX = Math.floor(minX - margin);\nconst vbY = Math.floor(minY - margin);\nconst vbW = Math.ceil(maxX - minX + margin * 2);\nconst vbH = Math.ceil(maxY - minY + margin * 2);\nconst maxSide = 380;\nconst ratio = vbW / vbH;\nconst outW = ratio >= 1 ? maxSide : Math.round(maxSide * ratio);\nconst outH = ratio >= 1 ? Math.round(maxSide / ratio) : maxSide;\nreturn `<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"${outW}\" height=\"${outH}\" viewBox=\"${vbX} ${vbY} ${vbW} ${vbH}\" style=\"background:#fff\">${bgSvg}${gridAndAxesWrap(axisSvg, curveSvg, fgSvg, labelSvg)}</svg>`;\n}\nfunction gridAndAxesWrap(axisSvg, curveSvg, fgSvg, labelSvg) {\nreturn `${axisSvg}${curveSvg}${fgSvg}${labelSvg}`;\n}\nconst NEW_TOOLS = {drawCoordPlaneK21A};\nmodule.exports = NEW_TOOLS;\n})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;FIGSTYLE.install(module);\n\n};\n};\nconst links = {\"units/m3_trig_plus/figure_tools.js\":{}};\nconst assets = {};\nconst manifest = {\"drawCoordPlaneK21A\":{\"name\":\"drawCoordPlaneK21A\",\"version\":\"drawCoordPlaneK21A\",\"source\":\"units/m3_trig_plus/figure_tools.js\",\"caller\":\"drawCoordPlaneK21A\",\"component\":false,\"verified\":true,\"sha256\":\"d128b5ef690fe759ca743aaa20ebacf56f1097f1ce582a502a3231df4db20e17\",\"example\":{\"xRange\":[-6,6],\"yRange\":[-5,6],\"equalAspect\":true,\"grid\":{\"xStep\":1,\"yStep\":1},\"axes\":{\"xLabel\":\"x\",\"yLabel\":\"y\",\"showOrigin\":true},\"polygons\":[{\"points\":[[4,0],[2,4],[-4,0],[-4,-3]],\"fill\":\"none\",\"stroke\":true}],\"ticks\":{\"x\":[-4,4],\"y\":[-3,4]},\"points\":[{\"x\":4,\"y\":0,\"label\":\"A\",\"dx\":12,\"dy\":-10},{\"x\":2,\"y\":4,\"label\":\"B\",\"dx\":12,\"dy\":-8},{\"x\":-4,\"y\":0,\"label\":\"C\",\"dx\":-12,\"dy\":-10},{\"x\":-4,\"y\":-3,\"label\":\"D\",\"dx\":-12,\"dy\":12}],\"segments\":[{\"x1\":-4,\"y1\":0,\"x2\":-4,\"y2\":-3,\"strokeWidth\":1.5}],\"shade\":false}}};\n\n  const quiet = {log(){}, info(){}, warn(){}, error(){}, debug(){}};\n  const roots = new Map();\n  function loadRoot(source) {\n    if (roots.has(source)) return roots.get(source);\n    const cache = new Map(), isolated = Object.create(root);\n    isolated.console = quiet;\n    function local(id) {\n      if (cache.has(id)) return cache.get(id).exports;\n      if (Object.prototype.hasOwnProperty.call(assets, id)) return assets[id];\n      if (!factories[id]) throw Error('Unknown bundled context: ' + id);\n      const mod = {exports: {}};\n      cache.set(id, mod);\n      function req(ref) {\n        const dep = links[id] && links[id][ref];\n        if (!dep) throw Error('Unresolved bundled dependency: ' + id + ': ' + ref);\n        return local(dep);\n      }\n      const execute = factories[id](isolated, undefined, undefined, undefined,\n        quiet, root.setTimeout, root.clearTimeout, root.Buffer);\n      const slash = id.lastIndexOf('/');\n      execute.call(isolated, mod.exports, req, mod, 'registry/' + id,\n        slash < 0 ? 'registry' : 'registry/' + id.slice(0, slash));\n      return mod.exports;\n    }\n    const result = local(source);\n    roots.set(source, result);\n    return result;\n  }\n  // 여러 묶음을 함께 읽어도 공개 전역은 PT 하나. 버전 키 충돌은 명시적으로 거부.\n  const previous = root.PT;\n  if (previous && previous.__pictureToolBundle !== 1) throw Error('PT namespace already in use');\n  const api = previous || Object.create(null);\n  if (!previous) {\n    Object.defineProperty(api, '__pictureToolBundle', {value: 1});\n    api.manifest = Object.create(null);\n    api.tools = Object.create(null);\n    api.aliases = Object.create(null);\n    api.render = function(version, input) {\n      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);\n      return api.tools[version](input);\n    };\n  }\n  for (const version of Object.keys(manifest)) {\n    const m = manifest[version], old = api.manifest[version];\n    if (old && (old.sha256 !== m.sha256 || old.caller !== m.caller)) throw Error('Tool version collision: ' + version);\n    if (old) continue;\n    if (Object.prototype.hasOwnProperty.call(api, version) && !api.aliases[version]) throw Error('Reserved PT key: ' + version);\n    const fn = function(input) {\n      const mod = loadRoot(m.source);\n      if (typeof mod.renderFigure !== 'function') throw Error('No renderFigure: ' + m.source);\n      const svg = mod.renderFigure(m.caller, input);\n      if (typeof svg !== 'string' || !/^\\s*<svg\\b/.test(svg)) throw Error('SVG 문자열이 아님: ' + version);\n      return svg;\n    };\n    api.manifest[version] = m;\n    api.tools[version] = fn;\n    api[version] = fn;\n    delete api.aliases[version];\n  }\n  for (const version of Object.keys(manifest)) {\n    const name = manifest[version].name;\n    if (!Object.prototype.hasOwnProperty.call(api, name)) {\n      api[name] = api.tools[version];\n      api.aliases[name] = version;\n    }\n  }\n  root.PT = api;\n  if (hostModule) hostModule.exports = api;\n})(typeof globalThis !== 'undefined' ? globalThis : this,\n   typeof module === 'object' && module && module.exports ? module : null);\n\n  var __cur = __g.PT || {};\n  if (__prev) {\n    var __merged = Object.assign({}, __prev, __cur);\n    __merged.tools = Object.assign({}, __prev.tools || {}, __cur.tools || {});\n    __merged.aliases = Object.assign({}, __prev.aliases || {}, __cur.aliases || {});\n    __g.PT = __merged;\n  }\n})();\n;(function(){\n  var __g = (typeof globalThis !== 'undefined' ? globalThis : this);\n  var __prev = __g.PT || null;\n  try { delete __g.PT; } catch(_) { __g.PT = undefined; }\n  var module = undefined, exports = undefined;\n  /* Picture_Tool standalone slim bundle. AST 도달 가능성 · 외부 파일/패키지 불필요.\n * Browser: PT.drawXxx(input); Node: const PT = require('./bundle.js');\n * 버전 확정 호출: PT.render('목록 버전', input), PT.manifest 참조.\n * 서로 다른 문맥은 상태와 보조 함수 이름이 달라 합치지 않는다.\n * HTML의 script 본문 또는 HELPERS_JS에 이 파일 전체를 붙일 수 있다.\n */\n(function(root, hostModule) {\n  const factories = Object.create(null);\nfactories[\"units/m3_trig_plus/figure_tools.js\"] = function(globalThis, window, self, global, console, setTimeout, clearTimeout, Buffer) {\nreturn function(exports, require, module, __filename, __dirname) {\n\n'use strict';\nvar FIGSTYLE = (function () {\nconst FONT = \"'Times New Roman', Georgia, 'Noto Serif KR', 'Malgun Gothic', serif\";\nconst SIZE = {label: 13,side: 13,point: 16,min: 11,max: 19};\nconst STROKE = {main: 2,mark: 1.5,dim: 0.9};\nconst SCREEN_STROKE = [[0.55, 0.85, 0.75], [0.85, 1.2, 1.0], [1.2, 1.6, 1.35], [1.6, 2.75, 1.9]];\nconst DASH = {dim: '3,2.4',hidden: '4,3.3'};\nconst SCREEN_DASH = {dim: [4, 3.2],hidden: [5.5, 4.5]};\nconst SCALE = {figure: 1.35,text: 0.8,stroke: 0.85};\nconst SERIF_FONT = FONT;\nconst DEFAULT_STROKE = '#000000';\nconst MARK_STROKE_WIDTH = STROKE.mark;\nconst TEXT_K = SCALE.text;\nconst BW = {mode: 'bw',isColor: false,outline: '#000000',unknown: '#000000',given: '#000000',pointText: '#000000',rightAngle: '#000000',shade: '#D4D4D8',getGroupColor: () => '#000000',classifyLabel: () => '#000000'};\nconst createTheme = () => BW;\nlet __LABEL_BOXES = [];\nlet __HAS_DOT = false;\nfunction renderFraction(num, den, x, y, options) {\nconst o = options || {},fs = o.fontSize || SIZE.label,fill = o.fill || DEFAULT_STROKE;\nconst w = Math.max(String(num).length, String(den).length) * fs * 0.55 + 2;\nconst one = (t, yy) => `<text x=\"${fmt(x)}\" y=\"${fmt(yy)}\" font-family=\"${FONT}\" font-size=\"${fs}\" fill=\"${fill}\" text-anchor=\"middle\" dominant-baseline=\"central\"${/^[a-z]$/.test(t) ? ' font-style=\"italic\"' : ''}>${escapeXml(t)}</text>`;\nconst sign = o.sign ? `<text x=\"${fmt(x - w / 2 - fs * 0.4)}\" y=\"${fmt(y)}\" font-family=\"${FONT}\" font-size=\"${fs}\" fill=\"${fill}\" text-anchor=\"middle\" dominant-baseline=\"central\">−</text>` : '';\nreturn sign + one(String(num), y - fs * 0.58) + `<line x1=\"${fmt(x - w / 2)}\" y1=\"${fmt(y)}\" x2=\"${fmt(x + w / 2)}\" y2=\"${fmt(y)}\" stroke=\"${fill}\" stroke-width=\"${STROKE.dim}\" />` + one(String(den), y + fs * 0.62);\n}\nfunction fmt(n) {\nreturn Number(n.toFixed(2));\n}\nfunction escapeXml(str) {\nreturn String(str)\n.replace(/&/g, '&amp;')\n.replace(/</g, '&lt;')\n.replace(/>/g, '&gt;')\n.replace(/\"/g, '&quot;');\n}\nfunction vecSub(a, b) {\nreturn {x: a.x - b.x,y: a.y - b.y};\n}\nfunction vecLen(v) {\nreturn Math.hypot(v.x, v.y);\n}\nfunction vecUnit(v) {\nconst l = vecLen(v) || 1;\nreturn {x: v.x / l,y: v.y / l};\n}\nfunction vecAdd(a, b) {\nreturn {x: a.x + b.x,y: a.y + b.y};\n}\nfunction vecScale(v, s) {\nreturn {x: v.x * s,y: v.y * s};\n}\nfunction normalizeAngle(a) {\nconst twoPi = Math.PI * 2;\nreturn ((a % twoPi) + twoPi) % twoPi;\n}\nfunction renderMathText(text, x, y, options) {\nconst opts = options || {};\nconst fontSize = opts.fontSize || 16;\nconst anchor = opts.anchor || 'middle';\nconst baseline = opts.baseline || 'central';\nconst forceItalic = Boolean(opts.italic);\nconst fill = opts.fill || DEFAULT_STROKE;\nconst fr = /^\\s*([-−]?)\\s*(?:\\((\\d+|[a-z])\\)|(\\d+))\\s*\\/\\s*(?:\\((\\d+|[a-z])\\)|(\\d+))\\s*$/.exec(String(text));\nif (fr && !opts.rotate) return renderFraction(fr[2] || fr[3], fr[4] || fr[5], x, y, {fontSize,fill,sign: fr[1]});\nconst raw = String(text).replace(/ /g, String.fromCharCode(160));\nlet inner = '';\nif (forceItalic) {\ninner = `<tspan font-style=\"italic\">${escapeXml(raw)}</tspan>`;\n} else {\nconst tokenRegex = /(cm|mm|[A-Za-z]+|[^A-Za-z]+)/g;\nconst tokens = raw.match(tokenRegex) || [raw];\ninner = tokens\n.map((tok) => {\nif (tok === 'cm' || tok === 'mm' || tok === 'm') {\nreturn `<tspan font-style=\"normal\">${escapeXml(tok)}</tspan>`;\n}\nif (/^[A-Za-z]+$/.test(tok)) {\nreturn `<tspan font-style=\"italic\">${escapeXml(tok)}</tspan>`;\n}\nreturn `<tspan font-style=\"normal\">${escapeXml(tok)}</tspan>`;\n})\n.join('');\n}\nif (inner.indexOf('font-style=\"italic\"') < 0) inner = escapeXml(raw);\nlet tx = x,ta = anchor;\nif (anchor === 'middle' && inner.indexOf('<tspan') >= 0 && /[^A-Za-z]/.test(raw)) {\nconst W = {' ': 0.25,c: 0.44,m: 0.78,i: 0.28,l: 0.28,r: 0.35,t: 0.28};\nlet w = 0;\nfor (const ch of raw) w += ch.charCodeAt(0) === 160 ? 0.25 : W[ch] != null ? W[ch] : /[A-Z]/.test(ch) ? 0.66 : 0.5;\ntx = x - (w * fontSize) / 2; ta = 'start';\n}\nreturn `<text x=\"${fmt(tx)}\" y=\"${fmt(y)}\" font-family=\"${SERIF_FONT}\" font-size=\"${fontSize}\" fill=\"${fill}\" text-anchor=\"${ta}\" dominant-baseline=\"${baseline}\"${opts.rotate ? ` transform=\"rotate(${fmt(opts.rotate)} ${fmt(x)} ${fmt(y)})\"` : ''}>${inner}</text>`;\n}\nfunction resolvePoint(pt, pointMap) {\nif (typeof pt === 'string') {\nif (!pointMap[pt]) {\nthrow new Error(`알 수 없는 점 이름입니다: \"${pt}\"`);\n}\nreturn pointMap[pt];\n}\nif (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {\nreturn pt;\n}\nthrow new Error('점 좌표 또는 점 이름이 올바르지 않습니다.');\n}\nfunction renderTicks(p1, p2, count, tickLen, color) {\nconst n = count || 1;\nconst half = (tickLen || 10) / 2;\nconst strokeCol = color || DEFAULT_STROKE;\nconst dir = vecUnit(vecSub(p2, p1));\nconst perp = {x: -dir.y,y: dir.x};\nconst mid = {x: (p1.x + p2.x) / 2,y: (p1.y + p2.y) / 2};\nconst spacing = 4.5;\nconst out = [];\nfor (let i = 0; i < n; i++) {\nconst offset = (i - (n - 1) / 2) * spacing;\nconst c = vecAdd(mid, vecScale(dir, offset));\nconst a = vecAdd(c, vecScale(perp, half));\nconst b = vecAdd(c, vecScale(perp, -half));\nout.push(\n`<line x1=\"${fmt(a.x)}\" y1=\"${fmt(a.y)}\" x2=\"${fmt(b.x)}\" y2=\"${fmt(b.y)}\" stroke=\"${strokeCol}\" stroke-width=\"${MARK_STROKE_WIDTH}\" stroke-linecap=\"round\" />`\n);\n}\nreturn out.join('\\n  ');\n}\nfunction renderParallelMarks(p1, p2, count, reverse, color) {\nconst n = count || 1;\nconst strokeCol = color || DEFAULT_STROKE;\nlet dir = vecUnit(vecSub(p2, p1));\nif (reverse) dir = vecScale(dir, -1);\nconst perp = {x: -dir.y,y: dir.x};\nconst mid = {x: (p1.x + p2.x) / 2,y: (p1.y + p2.y) / 2};\nconst spacing = 6;\nconst size = 6;\nconst out = [];\nfor (let i = 0; i < n; i++) {\nconst offset = (i - (n - 1) / 2) * spacing;\nconst tip = vecAdd(mid, vecScale(dir, offset + size * 0.4));\nconst left = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, size * 0.75));\nconst right = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, -size * 0.75));\nout.push(\n`<polyline points=\"${fmt(left.x)},${fmt(left.y)} ${fmt(tip.x)},${fmt(tip.y)} ${fmt(right.x)},${fmt(right.y)}\" fill=\"none\" stroke=\"${strokeCol}\" stroke-width=\"${MARK_STROKE_WIDTH}\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />`\n);\n}\nreturn out.join('\\n  ');\n}\nfunction collectSegments(els) {\nconst segs = [];\nconst flat = [].concat(els).join('\\n');\nlet m;\nconst reL = /<line [^>]*?x1=\"([-\\d.]+)\" y1=\"([-\\d.]+)\" x2=\"([-\\d.]+)\" y2=\"([-\\d.]+)\"/g;\nwhile ((m = reL.exec(flat))) segs.push([+m[1], +m[2], +m[3], +m[4]]);\nconst reC = /<circle cx=\"([-\\d.]+)\" cy=\"([-\\d.]+)\" r=\"([-\\d.]+)\"/g;\nwhile ((m = reC.exec(flat))) {\nconst cx0 = +m[1],cy0 = +m[2],rr = +m[3];\nif (rr > 6) for (let k = 0; k < 48; k++) { const t1 = (k * Math.PI) / 24,t2 = ((k + 1) * Math.PI) / 24; segs.push([cx0 + rr * Math.cos(t1), cy0 + rr * Math.sin(t1), cx0 + rr * Math.cos(t2), cy0 + rr * Math.sin(t2)]); }\n}\nconst reP = /<(polygon|polyline) [^>]*?points=\"([^\"]+)\"/g;\nwhile ((m = reP.exec(flat))) {\nconst pts = m[2].trim().split(/\\s+/).map((t) => t.split(',').map(Number));\nfor (let i = 0; i + 1 < pts.length; i++) segs.push([pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]]);\nif (m[1] === 'polygon' && pts.length > 2) segs.push([pts[pts.length - 1][0], pts[pts.length - 1][1], pts[0][0], pts[0][1]]);\n}\nreturn segs;\n}\nfunction boxHits(x0, y0, x1, y1) {\nreturn __LABEL_BOXES.some((q) => x0 < q.x1 && x1 > q.x0 && y0 < q.y1 && y1 > q.y0);\n}\nfunction segHitsRect(sg, x0, y0, x1, y1) {\nconst n = Math.max(2, Math.ceil(Math.hypot(sg[2] - sg[0], sg[3] - sg[1]) / 2));\nfor (let i = 0; i <= n; i++) {\nconst x = sg[0] + ((sg[2] - sg[0]) * i) / n,y = sg[1] + ((sg[3] - sg[1]) * i) / n;\nif (x >= x0 && x <= x1 && y >= y0 && y <= y1) return true;\n}\nreturn false;\n}\nfunction renderAngle(vertex, pFrom, pTo, angleSpec, bounds, theme, allEls) {\nconst spec = Object.assign({}, angleSpec || {});\nconst th = theme || createTheme();\nconst u1 = vecUnit(vecSub(pFrom, vertex));\nconst u2 = vecUnit(vecSub(pTo, vertex));\nif (spec.type === 'right') {\nconst s = spec.size || 12;\nconst c1 = vecAdd(vertex, vecScale(u1, s));\nconst c2 = vecAdd(c1, vecScale(u2, s));\nconst c3 = vecAdd(vertex, vecScale(u2, s));\nreturn `<polyline points=\"${fmt(c1.x)},${fmt(c1.y)} ${fmt(c2.x)},${fmt(c2.y)} ${fmt(c3.x)},${fmt(c3.y)}\" fill=\"none\" stroke=\"${th.rightAngle}\" stroke-width=\"${MARK_STROKE_WIDTH}\" stroke-linejoin=\"miter\" />`;\n}\nlet a1 = Math.atan2(u1.y, u1.x);\nlet a2 = Math.atan2(u2.y, u2.x);\nlet diff = normalizeAngle(a2 - a1);\nif (!spec.reflex && diff > Math.PI) {\nconst tmp = a1;\na1 = a2;\na2 = tmp;\ndiff = normalizeAngle(a2 - a1);\n} else if (spec.reflex && diff <= Math.PI) {\nconst tmp = a1;\na1 = a2;\na2 = tmp;\ndiff = normalizeAngle(a2 - a1);\n}\nconst sideMin = Math.min(Math.hypot(pFrom.x - vertex.x, pFrom.y - vertex.y), Math.hypot(pTo.x - vertex.x, pTo.y - vertex.y));\nconst r = Math.max(6, Math.min((spec.radius || 20) * 0.72, sideMin * 0.28));\nconst markCount = spec.markCount || 1;\nconst out = [];\nconst largeArc = diff > Math.PI ? 1 : 0;\nconst labelColor = spec.label ? th.classifyLabel(spec.label) : null;\nlet markColor = null;\nif (spec.mark) {\nconst groupKey =\nspec.colorGroup != null\n? `angle-custom-${spec.colorGroup}`\n: spec.mark === 'arc' && markCount > 1\n? `angle-arc-${markCount}`\n: `angle-${spec.mark}`;\nmarkColor = th.getGroupColor(groupKey);\n}\nconst arcColor = markColor || labelColor || th.outline;\nconst symColor = markColor || th.outline;\nif (spec.showArc !== false) {\nconst arcs = spec.mark === 'double-arc' ? 2 : spec.mark === 'triple-arc' ? 3 : spec.mark === 'arc' ? markCount : 1;\nfor (let i = 0; i < arcs; i++) {\nconst ri = r - i * 4;\nif (ri <= 4) continue;\nconst sx = vertex.x + ri * Math.cos(a1);\nconst sy = vertex.y + ri * Math.sin(a1);\nconst ex = vertex.x + ri * Math.cos(a1 + diff);\nconst ey = vertex.y + ri * Math.sin(a1 + diff);\nout.push(\n`<path d=\"M ${fmt(sx)} ${fmt(sy)} A ${fmt(ri)} ${fmt(ri)} 0 ${largeArc} 1 ${fmt(ex)} ${fmt(ey)}\" fill=\"none\" stroke=\"${arcColor}\" stroke-width=\"${MARK_STROKE_WIDTH}\" />`\n);\n}\n}\nconst midAngle = a1 + diff / 2;\nconst many = markCount > 1 && spec.mark && spec.mark !== 'arc';\nconst markR = spec.markRadius || (many ? r + 7 : r * 0.65);\nif (spec.mark === 'circle' && !__HAS_DOT) spec.mark = 'dot';\nif (spec.mark === 'dot' || spec.mark === 'circle' || spec.mark === 'cross' || spec.mark === 'triangle') {\nconst spread = many ? Math.min(6.5 / markR, diff / (markCount + 0.3)) : diff > 0.45 ? 0.22 : 0.16;\nfor (let i = 0; i < markCount; i++) {\nconst ang = midAngle + (i - (markCount - 1) / 2) * spread;\nconst mx = vertex.x + markR * Math.cos(ang);\nconst my = vertex.y + markR * Math.sin(ang);\nif (spec.mark === 'dot') {\nout.push(`<circle cx=\"${fmt(mx)}\" cy=\"${fmt(my)}\" r=\"2.3\" fill=\"${symColor}\" />`);\n} else if (spec.mark === 'circle') {\nout.push(\n`<circle cx=\"${fmt(mx)}\" cy=\"${fmt(my)}\" r=\"2.6\" fill=\"#FFFFFF\" stroke=\"${symColor}\" stroke-width=\"1.3\" />`\n);\n} else if (spec.mark === 'cross') {\nconst d = 2.6;\nout.push(\n`<line x1=\"${fmt(mx - d)}\" y1=\"${fmt(my - d)}\" x2=\"${fmt(mx + d)}\" y2=\"${fmt(my + d)}\" stroke=\"${symColor}\" stroke-width=\"1.3\" />`,\n`<line x1=\"${fmt(mx - d)}\" y1=\"${fmt(my + d)}\" x2=\"${fmt(mx + d)}\" y2=\"${fmt(my - d)}\" stroke=\"${symColor}\" stroke-width=\"1.3\" />`\n);\n} else if (spec.mark === 'triangle') {\nconst sz = 3.2;\nconst pA = {x: mx,y: my - sz};\nconst pB = {x: mx - sz * 0.87,y: my + sz * 0.6};\nconst pC = {x: mx + sz * 0.87,y: my + sz * 0.6};\nout.push(\n`<polygon points=\"${fmt(pA.x)},${fmt(pA.y)} ${fmt(pB.x)},${fmt(pB.y)} ${fmt(pC.x)},${fmt(pC.y)}\" fill=\"#FFFFFF\" stroke=\"${symColor}\" stroke-width=\"1.2\" />`\n);\n}\n}\n}\nif (spec.label) {\nconst labelDist = Math.min(spec.labelDistance || r + 14, r + 16);\nlet lx = vertex.x + labelDist * Math.cos(midAngle) + (spec.dx || 0);\nlet ly = vertex.y + labelDist * Math.sin(midAngle) + (spec.dy || 0);\nlet leader = null;\nlet smallFs = null;\nif (allEls && spec.dx == null && spec.dy == null) {\nconst segs = collectSegments(allEls);\nconst fs = Math.min(spec.fontSize || 13, 13);\nlet bw = Math.max(14, String(spec.label).length * fs * 0.6) / 2 + 3;\nlet bh = fs * 0.55 + 2.5;\nconst hit = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);\nconst tryList = (dists, offs) => {\nfor (const d of dists) for (const o of offs) {\nconst a = midAngle + o;\nconst x = vertex.x + d * Math.cos(a),y = vertex.y + d * Math.sin(a);\nif (!hit(x, y)) return {x,y,a,d};\n}\nreturn null;\n};\nlet best = null;\nfor (const [wk, hk, pad, gap, far] of [[0.5, 0.4, 2.8, 5, 20], [0.48, 0.34, 2, 3.5, 42], [0.43, 0.32, 0.6, 3, 46]]) {\nif (best) break;\nconst hw = (Math.max(1.4, String(spec.label).length) * fs * TEXT_K * wk) / 2,hh = fs * TEXT_K * hk;\nconst offs = [0, 0.05, -0.05, 0.1, -0.1, 0.16, -0.16, 0.22, -0.22, 0.28, -0.28].filter((o) => Math.abs(o) < diff / 2 - 0.1);\nfor (let d = r + 7; d <= Math.min(r + far, sideMin - 9) && !best; d += 1) {\nfor (const o of offs) {\nconst a = midAngle + o;\nif (d - r < Math.abs(Math.cos(a)) * hw + Math.abs(Math.sin(a)) * hh + gap) continue;\nconst x = vertex.x + d * Math.cos(a),y = vertex.y + d * Math.sin(a);\nconst W = hw + pad,H = hh + pad;\nif (segs.some((sg) => segHitsRect(sg, x - W, y - H, x + W, y + H)) || boxHits(x - W, y - H, x + W, y + H)) continue;\nbest = {x,y,a,d};\nbreak;\n}\n}\n}\nif (!best && hit(lx, ly)) {\nconst inside = [];\nfor (let d = r + 10; d <= Math.min(r + 46, sideMin - 11); d += 4) inside.push(d);\nbest = tryList(inside, [0, 0.12, -0.12, 0.25, -0.25, 0.4, -0.4].filter((o) => Math.abs(o) < diff / 2 + 0.01));\nif (!best) {\nconst bw0 = bw,bh0 = bh; bw -= 1.5; bh -= 1;\nconst deeper = [];\nfor (let d = r + 10; d <= Math.min(r + 62, sideMin - 11); d += 2) deeper.push(d);\nbest = tryList(deeper, [0, 0.04, -0.04, 0.08, -0.08, 0.14, -0.14, 0.22, -0.22].filter((o) => Math.abs(o) < diff / 2 - 0.02));\nbw = bw0; bh = bh0;\n}\nif (!best) {\nconst bw1 = bw,bh1 = bh,len = Math.max(1.4, String(spec.label).length);\nfor (const f of [11, 10, 9]) {\nbw = (len * f * 0.55) / 2 + 0.5; bh = f * 0.42 + 0.3;\nconst ds = [];\nfor (let d = r + 4; d <= Math.min(r + 55, sideMin - 5); d += 1) ds.push(d);\nbest = tryList(ds, [0, 0.03, -0.03, 0.07, -0.07, 0.12, -0.12, 0.18, -0.18, 0.26, -0.26].filter((o) => Math.abs(o) < diff / 2 - 0.02));\nif (best) { smallFs = f; break; }\n}\nbw = bw1; bh = bh1;\n}\nif (!best) {\nconst far = [];\nfor (let d = r + 16; d <= r + 70; d += 4) far.push(d);\nbest = tryList(far, [0, 0.3, -0.3, 0.6, -0.6, 0.9, -0.9, 1.2, -1.2, 1.6, -1.6, 2.2, -2.2, Math.PI]);\nif (best) leader = best;\n}\n}\nif (best) { lx = best.x; ly = best.y; }\n}\nif (allEls) {\nconst fs3 = Math.min(spec.fontSize || 13, 13);\nconst bw3 = Math.max(14, String(spec.label).length * fs3 * 0.62) / 2 + 3,bh3 = fs3 * 0.55 + 3;\n__LABEL_BOXES.push({x0: lx - bw3,y0: ly - bh3,x1: lx + bw3,y1: ly + bh3});\n}\nif (bounds) {\nexpandBounds(bounds, lx, ly, 18);\n}\nif (leader) {\nconst ux = Math.cos(leader.a),uy = Math.sin(leader.a);\nconst sx = vertex.x + r * 0.55 * Math.cos(midAngle),sy = vertex.y + r * 0.55 * Math.sin(midAngle);\nconst ex = lx - ux * 12,ey = ly - uy * 9;\nconst lc = labelColor || th.outline;\nout.push(`<line data-leader=\"1\" x1=\"${fmt(ex)}\" y1=\"${fmt(ey)}\" x2=\"${fmt(sx)}\" y2=\"${fmt(sy)}\" stroke=\"${lc}\" stroke-width=\"1\" />`);\nconst g = Math.atan2(sy - ey, sx - ex);\nconst hx = (t) => sx - 6 * Math.cos(g + t),hy = (t) => sy - 6 * Math.sin(g + t);\nout.push(`<polyline points=\"${fmt(hx(0.4))},${fmt(hy(0.4))} ${fmt(sx)},${fmt(sy)} ${fmt(hx(-0.4))},${fmt(hy(-0.4))}\" fill=\"none\" stroke=\"${lc}\" stroke-width=\"1\" />`);\n}\nout.push(renderMathText(spec.label, lx, ly, {fontSize: smallFs || Math.min(spec.fontSize || 13, 13),fill: labelColor}));\n}\nreturn out.join('\\n  ');\n}\nfunction createBounds() {\nreturn {minX: Infinity,minY: Infinity,maxX: -Infinity,maxY: -Infinity};\n}\nfunction expandBounds(b, x, y, pad) {\nconst p = pad || 0;\nif (x - p < b.minX) b.minX = x - p;\nif (y - p < b.minY) b.minY = y - p;\nif (x + p > b.maxX) b.maxX = x + p;\nif (y + p > b.maxY) b.maxY = y + p;\n}\nfunction wrapSvg(elements, bounds, options) {\nconst opts = options || {};\nconst pad = opts.padding != null ? opts.padding : 28;\nconst minX = isFinite(bounds.minX) ? bounds.minX - pad : 0;\nconst minY = isFinite(bounds.minY) ? bounds.minY - pad : 0;\nconst maxX = isFinite(bounds.maxX) ? bounds.maxX + pad : 260;\nconst maxY = isFinite(bounds.maxY) ? bounds.maxY + pad : 220;\nconst vbW = Math.max(80, fmt(maxX - minX));\nconst vbH = Math.max(80, fmt(maxY - minY));\nconst width = opts.width || vbW;\nconst height = opts.height || vbH;\nconst bg = opts.background ? `<rect x=\"${fmt(minX)}\" y=\"${fmt(minY)}\" width=\"${vbW}\" height=\"${vbH}\" fill=\"${opts.background}\" />` : '';\nreturn `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"${fmt(minX)} ${fmt(minY)} ${vbW} ${vbH}\" width=\"${width}\" height=\"${height}\">\n  ${bg}\n  ${elements.filter(Boolean).join('\\n  ')}\n</svg>`;\n}\nfunction renderSideLength(p1, p2, label, pts, bounds, th, opt) {\nconst o = opt || {},out = [],t = String(label);\nconst dx = p2.x - p1.x,dy = p2.y - p1.y,L = Math.hypot(dx, dy) || 1;\nconst mx = (p1.x + p2.x) / 2,my = (p1.y + p2.y) / 2;\nlet nx = -dy / L,ny = dx / L;\nconst side = pts.map((q) => (q.x - mx) * nx + (q.y - my) * ny);\nconst pos = side.filter((v) => v > 4).length,neg = side.filter((v) => v < -4).length;\nif (pos > neg) { nx = -nx; ny = -ny; }\nconst outer = pos === 0 || neg === 0;\nconst half = Math.max(8, t.length * 3.4);\nif (outer && L >= half * 2 + 18) {\nconst b = o.bulge || Math.max(14, Math.min(24, L * 0.15));\nconst cx = mx + nx * b * 2,cy = my + ny * b * 2,lx = mx + nx * b + (o.dx || 0),ly = my + ny * b + (o.dy || 0);\nout.push(`<path d=\"M ${fmt(p1.x)} ${fmt(p1.y)} Q ${fmt(cx)} ${fmt(cy)} ${fmt(p2.x)} ${fmt(p2.y)}\" fill=\"none\" stroke=\"${th.outline}\" stroke-width=\"0.9\" stroke-dasharray=\"${DASH.dim}\" />`);\nout.push(`<rect x=\"${fmt(lx - half)}\" y=\"${fmt(ly - 7.5)}\" width=\"${fmt(half * 2)}\" height=\"15\" fill=\"#FFFFFF\" stroke=\"none\" />`);\nout.push(renderMathText(t, lx, ly, {fontSize: 13,fill: th.pointText}));\n__LABEL_BOXES.push({x0: lx - half,y0: ly - 9,x1: lx + half,y1: ly + 9});\nexpandBounds(bounds, lx, ly, half + 4);\n} else {\nlet ang = (Math.atan2(dy, dx) * 180) / Math.PI;\nif (ang > 90) ang -= 180;\nif (ang <= -90) ang += 180;\nconst d = o.ticks ? 12 : 9,lx = mx + nx * d + (o.dx || 0),ly = my + ny * d + (o.dy || 0);\nout.push(renderMathText(t, lx, ly, {fontSize: 13,fill: th.pointText,rotate: ang}));\n__LABEL_BOXES.push({x0: lx - 9,y0: ly - 9,x1: lx + 9,y1: ly + 9});\nexpandBounds(bounds, lx, ly, half);\n}\nreturn out.join('\\n  ');\n}\nfunction renderPointLabels(pointMap, labelSpecs, center, bounds, theme, allEls) {\nconst th = theme || createTheme();\nconst out = [];\nconst specs = labelSpecs || [];\nconst seen = {};\nconst segs = allEls ? collectSegments(allEls) : null;\nfor (let i = 0; i < specs.length; i++) {\nconst item = typeof specs[i] === 'string' ? {point: specs[i]} : specs[i];\nconst nameKey = String(item.text || item.label || item.point) + '@' + item.point;\nif (seen[nameKey]) continue;\nseen[nameKey] = true;\nconst pt = !pointMap[item.point] && item.x != null && item.y != null ? {x: item.x,y: item.y} : resolvePoint(item.point, pointMap);\nconst dir = vecUnit(vecSub(pt, center));\nconst offset = item.distance != null ? item.distance : 15;\nlet lx = item.x != null ? item.x : pt.x + dir.x * offset + (item.dx || 0);\nlet ly = item.y != null ? item.y : pt.y + dir.y * offset + (item.dy || 0);\nif (segs && item.auto) {\nlx = item.ax; ly = item.ay;\nconst bwA = 11,bhA = 10;\nconst badA = (x, y) => segs.some((sg) => segHitsRect(sg, x - bwA, y - bhA, x + bwA, y + bhA)) || boxHits(x - bwA, y - bhA, x + bwA, y + bhA);\nif (badA(lx, ly)) {\nconst baseA = Math.atan2(item.ay - pt.y, item.ax - pt.x);\nlet foundA = null;\nfor (const d of [14, 18, 23, 29]) {\nfor (let k = 0; k < 16 && !foundA; k++) {\nconst o = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 8);\nconst x = pt.x + d * Math.cos(baseA + o),y = pt.y + d * Math.sin(baseA + o);\nif (!badA(x, y)) foundA = {x,y};\n}\nif (foundA) break;\n}\nif (foundA) { lx = foundA.x; ly = foundA.y; }\n}\n__LABEL_BOXES.push({x0: lx - bwA,y0: ly - bhA,x1: lx + bwA,y1: ly + bhA});\n} else if (segs && item.x == null && item.y == null && item.dx == null && item.dy == null) {\nconst txt = String(item.text || item.label || item.point);\nconst bw = Math.max(8, txt.length * 9) / 2 + 2,bh = 10;\nconst bad = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);\nif (bad(lx, ly)) {\nconst base = Math.atan2(dir.y, dir.x);\nlet found = null;\nconst others = Object.keys(pointMap).filter((k) => k !== item.point).map((k) => pointMap[k]);\nconst farness = (c) => Math.min(...others.map((q) => Math.hypot(q.x - c.x, q.y - c.y)), 999);\nconst roomy = (x, y, m) => !segs.some((sg) => segHitsRect(sg, x - bw - m, y - bh - m, x + bw + m, y + bh + m)) && !boxHits(x - bw - m, y - bh - m, x + bw + m, y + bh + m);\nconst dist0 = Math.hypot(pt.x - center.x, pt.y - center.y);\nconst outward = (c) => Math.hypot(c.x - center.x, c.y - center.y) >= dist0 + 4;\nfor (const [margin, onlyOut] of [[4, true], [0, true], [4, false], [0, false]]) {\nfor (const o of [0.4, 0.7, 1.0, 1.3, 1.7, 2.2]) {\nconst cands = [];\nfor (const d of onlyOut ? [offset, offset + 4, offset + 8, offset + 13, offset + 18] : [offset, offset + 4, offset + 8]) {\nfor (const sg of [1, -1]) {\nconst c = {x: pt.x + d * Math.cos(base + sg * o),y: pt.y + d * Math.sin(base + sg * o)};\nif (roomy(c.x, c.y, margin) && (!onlyOut || outward(c))) cands.push(c);\n}\nif (cands.length) break;\n}\nif (cands.length) { found = cands.sort((u, v) => farness(v) - farness(u))[0]; break; }\n}\nif (found) break;\n}\nif (found) { lx = found.x; ly = found.y; }\n}\n__LABEL_BOXES.push({x0: lx - bw,y0: ly - bh,x1: lx + bw,y1: ly + bh});\n}\nexpandBounds(bounds, lx, ly, 12);\nout.push(\nrenderMathText(item.text || item.label || item.point, lx, ly, {fontSize: item.fontSize || 16,italic: item.italic != null ? item.italic : /^[A-Za-z]$/.test(item.text || item.label || item.point),fill: item.fill || th.pointText})\n);\n}\nreturn out.join('\\n  ');\n}\nfunction normalize(svg) {\nsvg = String(svg);\nconst root = /<svg\\b[^>]*>/.exec(svg);\nif (!root || root[0].indexOf('data-figstyle') >= 0) return svg;\nconst vb = /viewBox=[\"']\\s*[-\\d.]+[ ,]+[-\\d.]+[ ,]+([\\d.]+)/.exec(root[0]),w = /\\swidth=[\"']([\\d.]+)(?:px)?[\"']/.exec(root[0]);\nconst k = vb && w && +vb[1] > 0 && +w[1] > 0 ? w[1] / vb[1] : 1;\nconst n = (v) => String(Math.round(v * 100) / 100);\nconst attr = (s, name) => { const m = new RegExp('(?:^|\\\\s)' + name + '=([\"\\'])(.*?)\\\\1').exec(s); return m ? m[2] : null; };\nsvg = svg.replace(/<([a-zA-Z][\\w-]*)((?:\\s+[^\\s<>=\\/]+(?:\\s*=\\s*(?:\"[^\"]*\"|'[^']*'))?)*)(\\s*\\/?)>/g, (all, tag, a, end) => {\nif (!a) return all;\na = a.replace(/(\\sfont-family=)(?:\"([^\"]*)\"|'([^']*)')/g, (m, p, v1, v2) => (/mono|courier|consolas/i.test(v1 || v2) ? m : `${p}\"${FONT}\"`));\na = a.replace(/(font-family:\\s*)(?![^;\"]*(?:mono|ourier|onsolas))[^;\"]+/g, '$1Times New Roman, Georgia, Malgun Gothic, serif');\na = a.replace(/(\\sfont-size=[\"']|font-size:\\s*)([\\d.]+)(?=(?:px)?\\s*[\"';])/g, (m, p, v) => {\nconst e = v * k;\nif (e < SIZE.min - 0.05) return p + n(Math.min(SIZE.min / k, v * 1.2));\nif (e > SIZE.max + 0.05) return p + n(SIZE.max / k);\nreturn m;\n});\nif (tag !== 'text' && tag !== 'tspan' && !/^(#fff(fff)?|white)$/i.test(attr(a, 'stroke') || '')) {\na = a.replace(/(\\sstroke-width=[\"']|stroke-width:\\s*)([\\d.]+)(?=(?:px)?\\s*[\"';])/g, (m, p, v) => {\nconst e = v * k,b = SCREEN_STROKE.find((r) => e >= r[0] && e < r[1]);\nreturn b ? p + n(b[2] / k) : m;\n});\n}\na = a.replace(/(\\sstroke-dasharray=[\"']|stroke-dasharray:\\s*)([\\d.]+)[ ,]+([\\d.]+)(?=\\s*[\"';])/g, (m, p, d1, d2) => {\nconst e = d1 * k;\nif (e <= 2.2 || e > 7.5 || d2 * k > 10) return m;\nconst t = e <= 4.7 ? SCREEN_DASH.dim : SCREEN_DASH.hidden;\nreturn p + n(t[0] / k) + ',' + n(t[1] / k);\n});\na = a.replace(/(\\s(?:fill|stroke)=[\"'])#(?:000|111|111111|111827|222|222222)(?=[\"'])/g, '$1#000000');\nif (tag === 'line' && /marker-(start|mid|end)=/.test(a) && attr(a, 'data-leader') == null) {\nconst len = Math.hypot(attr(a, 'x2') - attr(a, 'x1'), attr(a, 'y2') - attr(a, 'y1')) * k;\nif (len < 14) a = a.replace(/\\smarker-(start|mid|end)=(?:\"[^\"]*\"|'[^']*')/g, '');\n}\nreturn '<' + tag + a + end + '>';\n});\nconst hasFamily = /(?:^|\\s)font-family=/.test(root[0]);\nreturn svg.replace(/<svg\\b/, `<svg data-figstyle=\"1\"${hasFamily ? '' : ` font-family=\"${FONT}\"`}`);\n}\nfunction declutter(svg) {\nif (/transform=\\s*[\"'](?!rotate)|<pattern\\b|<mask|clip-path/.test(svg) || svg.indexOf('<svg', 5) > 0) return svg;\nconst at = (s, k) => { const m = new RegExp('(?:^|[ \\\\t\\\\n])' + k + '=\"([^\"]*)\"').exec(s); return m ? m[1] : null; };\nconst root = /<svg\\b[^>]*>/.exec(svg)[0];\nconst vb = (at(root, 'viewBox') || '').split(/[ ,]+/).map(Number);\nif (vb.length !== 4) return svg;\nconst k = parseFloat(at(root, 'width')) / vb[2] || 1;\nconst blank = svg.replace(/<(defs|marker)\\b[\\s\\S]*?<\\/\\1>/g, (m) => ' '.repeat(m.length));\nconst T = [],twins = [];\nfor (const m of blank.matchAll(/<text\\b([^>]*)>([\\s\\S]*?)<\\/text>/g)) {\nconst a = m[1],t = m[2].replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, 'x').trim();\nconst fs = +(at(a, 'font-size') || 13),x = +at(a, 'x'),y = +at(a, 'y');\nif (!t || at(a, 'x') == null || !isFinite(x) || !isFinite(y)) continue;\nif (/stroke(=\"|:\\s*)#fff/i.test(a) && /fill(=\"|:\\s*)#fff/i.test(a)) { twins.push({i: m.index,all: m[0],key: x + ',' + y + t}); continue; }\nconst w = [...t].reduce((s, ch) => s + (/[ .,°()\\-+−]/.test(ch) ? 0.36 : /[가-힣]/.test(ch) ? 0.95 : 0.52), 0) * fs;\nconst an = at(a, 'text-anchor') || 'start';\nconst cx = an === 'middle' ? x : an === 'end' ? x - w / 2 : x + w / 2;\nconst cy = /central|middle/.test(a) ? y : y - fs * 0.33;\nconst r = /rotate\\(\\s*(-?[\\d.]+)(?:[ ,]+(-?[\\d.]+)[ ,]+(-?[\\d.]+))?/.exec(a);\nconst th = r ? (r[1] * Math.PI) / 180 : 0,ox = r ? +(r[2] || 0) : 0,oy = r ? +(r[3] || 0) : 0;\nconst wx = r ? ox + (cx - ox) * Math.cos(th) - (cy - oy) * Math.sin(th) : cx;\nconst wy = r ? oy + (cx - ox) * Math.sin(th) + (cy - oy) * Math.cos(th) : cy;\nconst target = /\\d.*(°|cm|(?<![a-z])m(?![a-z]))|[xy]\\s*°|°\\s*[+\\-−]/.test(t);\nT.push({i: m.index,all: m[0],key: x + ',' + y + t,t,x: wx,y: wy,hw: w / 2,hh: fs * 0.3,th,target});\n}\nif (!T.some((b) => b.target)) return svg;\nconst seg = [];\nconst push = (p, q, dash) => { if (p.concat(q).every(isFinite)) seg.push({p,q,dash}); };\nfor (const m of blank.matchAll(/<(line|polygon|polyline|path|circle)\\b([^>]*)>/g)) {\nconst tag = m[1],a = m[2],st = at(a, 'stroke');\nif (!st || st === 'none' || /^(#fff(fff)?|white)$/i.test(st) || /transform=/.test(a)) continue;\nconst d = /dasharray/.test(a);\nif (tag === 'line') push([+at(a, 'x1'), +at(a, 'y1')], [+at(a, 'x2'), +at(a, 'y2')], d);\nelse if (tag === 'circle') {\nconst c = [+at(a, 'cx'), +at(a, 'cy')],r = +at(a, 'r');\nfor (let j = 0; j < 36; j++) push([c[0] + r * Math.cos(j / 36 * 2 * Math.PI), c[1] + r * Math.sin(j / 36 * 2 * Math.PI)], [c[0] + r * Math.cos((j + 1) / 36 * 2 * Math.PI), c[1] + r * Math.sin((j + 1) / 36 * 2 * Math.PI)], d);\n} else if (tag !== 'path') {\nconst P = (at(a, 'points') || '').trim().split(/\\s+/).map((s) => s.split(',').map(Number));\nfor (let i = 0; i + 1 < P.length; i++) push(P[i], P[i + 1], d);\nif (tag === 'polygon' && P.length > 2) push(P[P.length - 1], P[0], d);\n} else {\nlet cur = null,start = null;\nfor (const c of (at(a, 'd') || '').matchAll(/([MLQAZHVCmlqazhvc])([^MLQAZHVCmlqazhvc]*)/g)) {\nconst v = (c[2].match(/-?[\\d.]+/g) || []).map(Number),op = c[1];\nif (op === 'M') { cur = [v[0], v[1]]; start = cur; for (let i = 2; i + 1 < v.length; i += 2) { push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; } }\nelse if (op === 'L') for (let i = 0; i + 1 < v.length; i += 2) { if (cur) push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; }\nelse if (op === 'Q' && cur) { const s = cur; for (let j = 1; j <= 12; j++) { const u = j / 12,n = [0, 1].map((e) => (1 - u) * (1 - u) * s[e] + 2 * u * (1 - u) * v[e] + u * u * v[2 + e]); push(cur, n, d); cur = n; } }\nelse if (op === 'Z' && cur && start) { push(cur, start, d); cur = start; }\nelse cur = v.length >= 2 ? [v[v.length - 2], v[v.length - 1]] : null;\n}\n}\n}\nconst inside = (s, cx, cy, hw, hh, th) => {\nconst f = (p) => { const dx = p[0] - cx,dy = p[1] - cy; return [dx * Math.cos(th) + dy * Math.sin(th), -dx * Math.sin(th) + dy * Math.cos(th)]; };\nconst A = f(s.p),B = f(s.q); let lo = 0,hi = 1;\nfor (const e of [0, 1]) {\nconst h = e ? hh : hw,v = B[e] - A[e];\nif (Math.abs(v) < 1e-9) { if (Math.abs(A[e]) > h) return 0; continue; }\nlet t0 = (-h - A[e]) / v,t1 = (h - A[e]) / v; if (t0 > t1) [t0, t1] = [t1, t0];\nlo = Math.max(lo, t0); hi = Math.min(hi, t1);\n}\nreturn hi > lo ? (hi - lo) * Math.hypot(B[0] - A[0], B[1] - A[1]) : 0;\n};\nconst cross = (a, b, c, d) => {\nconst o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));\nreturn o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0;\n};\nconst edits = [];\nfor (const b of T) {\nif (!b.target) continue;\nconst hit = seg.filter((s) => inside(s, b.x, b.y, b.hw, b.hh, b.th) > 1.5 / k);\nif (!hit.length) continue;\nif (hit.every((s) => s.dash)) {\nif (!/paint-order/.test(b.all) && !twins.some((w) => w.key === b.key)) edits.push({b,halo: true});\ncontinue;\n}\nconst g = 1 / k;\nlet best = null;\nfor (let d = 2; d <= 18 && !best; d += 1) {\nfor (let j = 0; j < 24 && !best; j++) {\nconst x = b.x + d * g * Math.cos(j / 24 * 2 * Math.PI),y = b.y + d * g * Math.sin(j / 24 * 2 * Math.PI);\nif (x - b.hw < vb[0] || x + b.hw > vb[0] + vb[2] || y - b.hh < vb[1] || y + b.hh > vb[1] + vb[3]) continue;\nif (seg.some((s) => inside(s, x, y, b.hw + g, b.hh + g, b.th) > 0)) continue;\nif (T.some((o) => o !== b && Math.abs(o.x - x) < o.hw + b.hw && Math.abs(o.y - y) < o.hh + b.hh + 2 * g)) continue;\nif (seg.some((s) => inside(s, b.x, b.y, 1.5 * g, 1.5 * g, 0) === 0 && cross([b.x, b.y], [x, y], s.p, s.q))) continue;\nbest = {x,y};\n}\n}\nif (best) { edits.push({b,dx: best.x - b.x,dy: best.y - b.y}); b.x = best.x; b.y = best.y; }\n}\nconst n = (v) => String(Math.round(v * 100) / 100);\nconst whites = [];\nfor (const e of edits.slice()) if (!e.halo) for (const w of twins) if (w.key === e.b.key) edits.push({b: w,dx: e.dx,dy: e.dy,twin: true});\nfor (const e of edits.sort((p, q) => q.b.i - p.b.i)) {\nconst b = e.b;\nlet s = b.all;\nif (e.halo) {\nconst css = `paint-order:stroke;stroke:#ffffff;stroke-width:${n(5 / k)}px;stroke-linejoin:round;`;\ns = /^<text\\b[^>]*\\sstyle=\"/.test(s) ? s.replace(/(\\sstyle=\")/, '$1' + css) : s.replace('<text', `<text style=\"${css}\"`);\n} else {\ns = s.replace(/(<(?:text|tspan)\\b[^>]*?\\sx=\")(-?[\\d.]+)/g, (m, p, v) => p + n(+v + e.dx))\n.replace(/(<(?:text|tspan)\\b[^>]*?\\sy=\")(-?[\\d.]+)/g, (m, p, v) => p + n(+v + e.dy))\n.replace(/rotate\\(\\s*(-?[\\d.]+)[ ,]+(-?[\\d.]+)[ ,]+(-?[\\d.]+)/, (m, r, ox, oy) => `rotate(${r} ${n(+ox + e.dx)} ${n(+oy + e.dy)}`);\nif (!e.twin) whites.push({x: b.x - e.dx,y: b.y - e.dy,dx: e.dx,dy: e.dy});\n}\nsvg = svg.slice(0, b.i) + s + svg.slice(b.i + b.all.length);\n}\nif (whites.length) svg = svg.replace(/<rect\\b[^>]*>/g, (r) => {\nif (!/fill=\"(#fff(fff)?|white)\"/i.test(r)) return r;\nconst x = +at(r, 'x'),y = +at(r, 'y'),w = +at(r, 'width'),h = +at(r, 'height');\nconst m = whites.find((q) => h < 30 && Math.abs(x + w / 2 - q.x) < 3 && Math.abs(y + h / 2 - q.y) < 4);\nreturn m ? r.replace(/(\\sx=\")[^\"]*/, '$1' + n(x + m.dx)).replace(/(\\sy=\")[^\"]*/, '$1' + n(y + m.dy)) : r;\n});\nreturn svg;\n}\nfunction install(mod) {\nconst base = mod.exports && mod.exports.renderFigure;\nif (!base || base.__figstyle) return;\nconst wrapped = function () { const s = normalize(base.apply(this, arguments)); return api.declutterOn ? declutter(s) : s; };\nwrapped.__figstyle = true;\nmod.exports.renderFigure = wrapped;\n}\nconst using = (boxes, fn) => { __LABEL_BOXES = boxes || []; return fn(); };\nconst core = {text: renderMathText,ticks: renderTicks,parallel: renderParallelMarks,segments: collectSegments,segHitsRect,createBounds,expandBounds,wrapSvg,angle: (b, hasDot, ...args) => { __HAS_DOT = hasDot; return using(b, () => renderAngle(...args)); },sideLength: (b, ...args) => using(b, () => renderSideLength(...args)),pointLabels: (b, ...args) => using(b, () => renderPointLabels(...args))};\nconst api = {install,core};\nreturn api;\n})();\nFIGSTYLE.declutterOn = true;\nconst DEFAULT_STROKE = '#000000';\nconst MARK_STROKE_WIDTH = 1.5;\nconst SHADE_GRAY = '#D4D4D8';\nconst SERIF_FONT = \"'Times New Roman', Georgia, 'Noto Serif KR', serif\";\nconst COLOR_PALETTE = {outline: '#1e3a8a',unknown: '#dc2626',given: '#2563eb',pointText: '#000000',shade: '#bfdbfe',groups: ['#16a34a', '#ea580c', '#7c3aed']};\nfunction createTheme(spec) {\nconst mode = spec && spec.theme === 'color' ? 'color' : 'bw';\nconst isColor = mode === 'color';\nconst groupMap = {};\nlet groupIndex = 0;\nreturn {mode,isColor,outline: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,unknown: isColor ? COLOR_PALETTE.unknown : DEFAULT_STROKE,given: isColor ? COLOR_PALETTE.given : DEFAULT_STROKE,pointText: isColor ? COLOR_PALETTE.pointText : DEFAULT_STROKE,rightAngle: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,shade: isColor ? COLOR_PALETTE.shade : SHADE_GRAY,getGroupColor(key) {\nif (!isColor) return DEFAULT_STROKE;\nif (!groupMap[key]) {\ngroupMap[key] = COLOR_PALETTE.groups[groupIndex % COLOR_PALETTE.groups.length];\ngroupIndex += 1;\n}\nreturn groupMap[key];\n},resolveShadeFill(shade, fill) {\nif (shade === 'gray' || shade === true) {\nreturn isColor ? COLOR_PALETTE.shade : SHADE_GRAY;\n}\nif (isColor && (fill === SHADE_GRAY || fill === 'gray' || fill === 'lightgray')) {\nreturn COLOR_PALETTE.shade;\n}\nreturn fill || 'none';\n},classifyLabel(label) {\nif (!isColor) return DEFAULT_STROKE;\nconst s = String(label == null ? '' : label).trim();\nif (!s) return DEFAULT_STROKE;\nconst stripped = s\n.replace(/(?:^|[\\d\\s.])(cm²|mm²|m²|cm|mm|m)(?![A-Za-z])/g, '')\n.replace(/π/g, '');\nreturn /[A-Za-z]/.test(stripped) ? COLOR_PALETTE.unknown : COLOR_PALETTE.given;\n}};\n}\nfunction rad(deg) {\nreturn (deg * Math.PI) / 180;\n}\nfunction deg(radVal) {\nreturn (radVal * 180) / Math.PI;\n}\nfunction fmt(n) {\nreturn Number(n.toFixed(2));\n}\nfunction escapeXml(str) {\nreturn String(str)\n.replace(/&/g, '&amp;')\n.replace(/</g, '&lt;')\n.replace(/>/g, '&gt;')\n.replace(/\"/g, '&quot;');\n}\nfunction vecSub(a, b) {\nreturn {x: a.x - b.x,y: a.y - b.y};\n}\nfunction vecLen(v) {\nreturn Math.hypot(v.x, v.y);\n}\nfunction vecUnit(v) {\nconst l = vecLen(v) || 1;\nreturn {x: v.x / l,y: v.y / l};\n}\nfunction vecAdd(a, b) {\nreturn {x: a.x + b.x,y: a.y + b.y};\n}\nfunction vecScale(v, s) {\nreturn {x: v.x * s,y: v.y * s};\n}\nfunction dist(a, b) {\nreturn Math.hypot(a.x - b.x, a.y - b.y);\n}\nfunction normalizeAngle(a) {\nconst twoPi = Math.PI * 2;\nreturn ((a % twoPi) + twoPi) % twoPi;\n}\nfunction renderMathText(text, x, y, options) { return FIGSTYLE.core.text(text, x, y, options); }\nfunction resolvePoint(pt, pointMap) {\nif (typeof pt === 'string') {\nif (!pointMap[pt]) {\nthrow new Error(`알 수 없는 점 이름입니다: \"${pt}\"`);\n}\nreturn pointMap[pt];\n}\nif (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {\nreturn pt;\n}\nthrow new Error('점 좌표 또는 점 이름이 올바르지 않습니다.');\n}\nfunction renderTicks(p1, p2, count, tickLen, color) { return FIGSTYLE.core.ticks(p1, p2, count, tickLen, color); }\nfunction renderParallelMarks(p1, p2, count, reverse, color) { return FIGSTYLE.core.parallel(p1, p2, count, reverse, color); }\nfunction collectSegments(els) { return FIGSTYLE.core.segments(els); }\nlet __LABEL_BOXES = [];\nlet __HAS_DOT = false;\nfunction boxHits(x0, y0, x1, y1) {\nreturn __LABEL_BOXES.some((q) => x0 < q.x1 && x1 > q.x0 && y0 < q.y1 && y1 > q.y0);\n}\nfunction segHitsRect(sg, x0, y0, x1, y1) { return FIGSTYLE.core.segHitsRect(sg, x0, y0, x1, y1); }\nfunction renderAngle(vertex, pFrom, pTo, angleSpec, bounds, theme, allEls) { return FIGSTYLE.core.angle(__LABEL_BOXES, __HAS_DOT, vertex, pFrom, pTo, angleSpec, bounds, theme || createTheme(), allEls); }\nfunction createBounds() { return FIGSTYLE.core.createBounds(); }\nfunction expandBounds(b, x, y, pad) { return FIGSTYLE.core.expandBounds(b, x, y, pad); }\nfunction wrapSvg(elements, bounds, options) { return FIGSTYLE.core.wrapSvg(elements, bounds, options); }\nfunction renderSideLength(p1, p2, label, pts, bounds, th, opt) { return FIGSTYLE.core.sideLength(__LABEL_BOXES, p1, p2, label, pts, bounds, th, opt); }\nfunction renderPointLabels(pointMap, labelSpecs, center, bounds, theme, allEls) { return FIGSTYLE.core.pointLabels(__LABEL_BOXES, pointMap, labelSpecs, center, bounds, theme || createTheme(), allEls); }\nconst TEXT_K = 0.8;\nfunction enlargeFigure(svg) {\nconst k = 1.35,lk = 0.85;\nconst n = (v) => String(Math.round(v * 100) / 100);\nreturn svg\n.replace(/(<svg [^>]*?width=\")([0-9.]+)(\" height=\")([0-9.]+)\"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '\"')\n.replace(/font-size=\"([0-9.]+)\"/g, (m, v) => `font-size=\"${n(v * TEXT_K)}\"`)\n.replace(/stroke-width=\"([0-9.]+)\"/g, (m, v) => `stroke-width=\"${n(v * lk)}\"`);\n}\nfunction renderFigure(toolName, data) {\n__HAS_DOT = JSON.stringify(arguments[1] || '').includes('\"mark\":\"dot\"');\n__LABEL_BOXES = [];\nconst map = {};\nif (!map[toolName]) {\nthrow new Error(`존재하지 않는 그림 도구입니다: \"${toolName}\"`);\n}\nreturn enlargeFigure(map[toolName](data));\n}\nmodule.exports = {renderFigure};\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;(function(){const box={exports:{}};(function(module,exports){\nfunction escQ01N(s) {\nreturn String(s)\n.replace(/&/g, \"&amp;\")\n.replace(/</g, \"&lt;\")\n.replace(/>/g, \"&gt;\")\n.replace(/\"/g, \"&quot;\");\n}\nfunction fmtMinusQ01N(s) {\nreturn String(s).replace(/-/g, \"\\u2212\");\n}\nfunction parseFracQ01N(raw) {\nconst s = String(raw).trim();\nlet m = s.match(/^([+\\-\\u2212]?)\\s*\\(([^()]+)\\)\\s*\\/\\s*\\(([^()]+)\\)$/);\nif (m) return {sign: m[1].replace(\"-\", \"\\u2212\"),num: fmtMinusQ01N(m[2].trim()),den: fmtMinusQ01N(m[3].trim())};\nm = s.match(/^([+\\-\\u2212]?)\\s*([0-9A-Za-z]+)\\s*\\/\\s*([0-9A-Za-z]+)$/);\nif (m) return {sign: m[1].replace(\"-\", \"\\u2212\"),num: fmtMinusQ01N(m[2].trim()),den: fmtMinusQ01N(m[3].trim())};\nreturn null;\n}\nfunction isSingleVarQ01N(s) {\nreturn /^[A-Za-z]'?$/.test(String(s).trim());\n}\nfunction measureTextWidthQ01N(str, fontSize) {\nlet w = 0;\nfor (const ch of String(str)) {\nif (/[가-힣ㄱ-ㅎㅏ-ㅣ①-⑤㉠-㉭]/.test(ch)) w += fontSize * 0.96;\nelse if (/[0-9]/.test(ch)) w += fontSize * 0.58;\nelse if (/[A-Z]/.test(ch)) w += fontSize * 0.72;\nelse if (/[a-z]/.test(ch)) w += fontSize * 0.56;\nelse if (ch === \" \") w += fontSize * 0.32;\nelse if (ch === \".\" || ch === \"'\") w += fontSize * 0.32;\nelse w += fontSize * 0.62;\n}\nreturn Math.max(fontSize * 0.55, w);\n}\nfunction renderMathTextQ01N(cx, cy, rawText, opts) {\nconst o = opts || {};\nconst fontSize = o.fontSize || 13.5;\nconst frac = parseFracQ01N(rawText);\nif (frac) {\nconst subSize = Math.max(12, fontSize - 1);\nconst numW = measureTextWidthQ01N(frac.num, subSize);\nconst denW = measureTextWidthQ01N(frac.den, subSize);\nconst barW = Math.max(numW, denW) + 6;\nconst signW = frac.sign ? fontSize * 0.72 : 0;\nconst totalW = signW + barW;\nconst leftX = cx - totalW / 2;\nconst barLeft = leftX + signW;\nconst barCx = barLeft + barW / 2;\nconst totalH = subSize * 2.25;\nlet svg = \"\";\nif (o.bgMask) {\nsvg += `<rect x=\"${(leftX - 3).toFixed(2)}\" y=\"${(cy - totalH / 2 - 2).toFixed(2)}\" width=\"${(totalW + 6).toFixed(2)}\" height=\"${(totalH + 4).toFixed(2)}\" fill=\"#ffffff\"/>`;\n}\nif (frac.sign) {\nsvg += `<text x=\"${(leftX + signW * 0.45).toFixed(2)}\" y=\"${(cy + 4.5).toFixed(2)}\" font-family=\"serif\" font-size=\"${fontSize}\" text-anchor=\"middle\" fill=\"#111111\">${escQ01N(frac.sign)}</text>`;\n}\nsvg += `<line x1=\"${barLeft.toFixed(2)}\" y1=\"${cy.toFixed(2)}\" x2=\"${(barLeft + barW).toFixed(2)}\" y2=\"${cy.toFixed(2)}\" stroke=\"#111111\" stroke-width=\"1.1\"/>`;\nsvg += `<text x=\"${barCx.toFixed(2)}\" y=\"${(cy - 3.5).toFixed(2)}\" font-family=\"serif\" font-size=\"${subSize}\" text-anchor=\"middle\" fill=\"#111111\">${escQ01N(frac.num)}</text>`;\nsvg += `<text x=\"${barCx.toFixed(2)}\" y=\"${(cy + subSize + 0.5).toFixed(2)}\" font-family=\"serif\" font-size=\"${subSize}\" text-anchor=\"middle\" fill=\"#111111\">${escQ01N(frac.den)}</text>`;\nreturn {svg,bbox: {x1: leftX - 2,y1: cy - totalH / 2 - 1,x2: leftX + totalW + 2,y2: cy + totalH / 2 + 1}};\n}\nconst txt = fmtMinusQ01N(rawText);\nconst italic = o.italic !== undefined ? o.italic : isSingleVarQ01N(rawText);\nconst w = measureTextWidthQ01N(txt, fontSize);\nconst h = fontSize * 1.15;\nconst family = /[가-힣ㄱ-ㅎㅏ-ㅣ㉠-㉭]/.test(txt) ? \"sans-serif\" : \"serif\";\nconst weight = o.bold ? ' font-weight=\"bold\"' : \"\";\nconst style = italic ? ' font-style=\"italic\"' : \"\";\nlet svg = \"\";\nif (o.bgMask) {\nsvg += `<rect x=\"${(cx - w / 2 - 3).toFixed(2)}\" y=\"${(cy - h / 2 - 2).toFixed(2)}\" width=\"${(w + 6).toFixed(2)}\" height=\"${(h + 4).toFixed(2)}\" fill=\"#ffffff\"/>`;\n}\nsvg += `<text x=\"${cx.toFixed(2)}\" y=\"${(cy + fontSize * 0.36).toFixed(2)}\" font-family=\"${family}\"${style}${weight} font-size=\"${fontSize}\" text-anchor=\"middle\" fill=\"#111111\">${escQ01N(txt)}</text>`;\nreturn {svg,bbox: {x1: cx - w / 2 - 1,y1: cy - h / 2 - 1,x2: cx + w / 2 + 1,y2: cy + h / 2 + 1}};\n}\nconst NEW_TOOLS = {drawTableGridQ01N: function (input) {\nif (!input || !Array.isArray(input.rows) || input.rows.length < 2) {\nthrow new Error(\"drawTableGridQ01N: rows는 2행 이상의 2차원 배열이어야 합니다.\");\n}\nconst rows = input.rows;\nconst nRows = rows.length;\nconst nCols = rows[0].length;\nif (nCols < 2) throw new Error(\"drawTableGridQ01N: 열 수는 2 이상이어야 합니다.\");\nfor (let r = 0; r < nRows; r++) {\nif (!Array.isArray(rows[r]) || rows[r].length !== nCols) {\nthrow new Error(\"drawTableGridQ01N: 모든 행의 열 개수가 같아야 합니다.\");\n}\n}\nconst mode = input.mode || \"table\";\nif (mode !== \"table\" && mode !== \"magicGrid\") {\nthrow new Error(\"drawTableGridQ01N: mode는 table 또는 magicGrid여야 합니다.\");\n}\nconst shadeHeaderRow = input.shadeHeaderRow !== undefined ? input.shadeHeaderRow : mode === \"table\";\nconst shadeFirstCol = input.shadeFirstCol !== undefined ? input.shadeFirstCol : mode === \"table\";\nlet cellW,cellH,canvasW,canvasH,startX,startY;\nif (mode === \"magicGrid\") {\ncellW = input.cellWidth || 68;\ncellH = input.cellHeight || 68;\nconst gridW = cellW * nCols;\nconst gridH = cellH * nRows;\ncanvasW = Math.max(350, gridW + 32);\ncanvasH = gridH + 28;\nstartX = (canvasW - gridW) / 2;\nstartY = (canvasH - gridH) / 2;\n} else {\nconst targetW = Math.max(340, Math.min(420, Number(input.width) || 388));\ncellW = input.cellWidth || (targetW - 24) / nCols;\ncellH = input.cellHeight || 34;\nconst gridW = cellW * nCols;\nconst gridH = cellH * nRows;\ncanvasW = gridW + 24;\ncanvasH = gridH + 24;\nstartX = 12;\nstartY = 12;\n}\nlet svg = \"\";\nfor (let r = 0; r < nRows; r++) {\nfor (let c = 0; c < nCols; c++) {\nconst x = startX + c * cellW;\nconst y = startY + r * cellH;\nconst shaded = (shadeHeaderRow && r === 0) || (shadeFirstCol && c === 0);\nconst fill = shaded ? \"#e6e6e6\" : \"#ffffff\";\nsvg += `<rect x=\"${x.toFixed(2)}\" y=\"${y.toFixed(2)}\" width=\"${cellW.toFixed(2)}\" height=\"${cellH.toFixed(2)}\" fill=\"${fill}\" stroke=\"#111111\" stroke-width=\"${mode === \"magicGrid\" ? 1.5 : 1.0}\"/>`;\nconst val = String(rows[r][c] === null || rows[r][c] === undefined ? \"\" : rows[r][c]).trim();\nif (val !== \"\") {\nconst isBold = mode === \"table\" && (r === 0 || c === 0);\nconst italic = isSingleVarQ01N(val);\nconst res = renderMathTextQ01N(x + cellW / 2, y + cellH / 2, val, {fontSize: mode === \"magicGrid\" ? 15 : 13.5,bold: isBold,italic});\nsvg += res.svg;\n}\n}\n}\nconst gridW = cellW * nCols;\nconst gridH = cellH * nRows;\nsvg += `<rect x=\"${startX.toFixed(2)}\" y=\"${startY.toFixed(2)}\" width=\"${gridW.toFixed(2)}\" height=\"${gridH.toFixed(2)}\" fill=\"none\" stroke=\"#111111\" stroke-width=\"1.8\"/>`;\nconst outW = Math.round(canvasW);\nconst outH = Math.round(canvasH);\nreturn `<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"${outW}\" height=\"${outH}\" viewBox=\"0 0 ${canvasW.toFixed(1)} ${canvasH.toFixed(1)}\" style=\"background:#ffffff\">${svg}</svg>`;\n}};\nmodule.exports = NEW_TOOLS;\n})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;FIGSTYLE.install(module);\n\n};\n};\nconst links = {\"units/m3_trig_plus/figure_tools.js\":{}};\nconst assets = {};\nconst manifest = {\"drawTableGridQ01N\":{\"name\":\"drawTableGridQ01N\",\"version\":\"drawTableGridQ01N\",\"source\":\"units/m3_trig_plus/figure_tools.js\",\"caller\":\"drawTableGridQ01N\",\"component\":false,\"verified\":true,\"sha256\":\"d128b5ef690fe759ca743aaa20ebacf56f1097f1ce582a502a3231df4db20e17\",\"example\":{\"mode\":\"magicGrid\",\"rows\":[[\"7\",\"3\",\"13\"],[\"29\",\"27\",\"51\"],[\"19\",\"2\",\"43\"],[\"57\",\"91\",\"37\"],[\"11\",\"23\",\"5\"]],\"cellWidth\":62,\"cellHeight\":42}}};\n\n  const quiet = {log(){}, info(){}, warn(){}, error(){}, debug(){}};\n  const roots = new Map();\n  function loadRoot(source) {\n    if (roots.has(source)) return roots.get(source);\n    const cache = new Map(), isolated = Object.create(root);\n    isolated.console = quiet;\n    function local(id) {\n      if (cache.has(id)) return cache.get(id).exports;\n      if (Object.prototype.hasOwnProperty.call(assets, id)) return assets[id];\n      if (!factories[id]) throw Error('Unknown bundled context: ' + id);\n      const mod = {exports: {}};\n      cache.set(id, mod);\n      function req(ref) {\n        const dep = links[id] && links[id][ref];\n        if (!dep) throw Error('Unresolved bundled dependency: ' + id + ': ' + ref);\n        return local(dep);\n      }\n      const execute = factories[id](isolated, undefined, undefined, undefined,\n        quiet, root.setTimeout, root.clearTimeout, root.Buffer);\n      const slash = id.lastIndexOf('/');\n      execute.call(isolated, mod.exports, req, mod, 'registry/' + id,\n        slash < 0 ? 'registry' : 'registry/' + id.slice(0, slash));\n      return mod.exports;\n    }\n    const result = local(source);\n    roots.set(source, result);\n    return result;\n  }\n  // 여러 묶음을 함께 읽어도 공개 전역은 PT 하나. 버전 키 충돌은 명시적으로 거부.\n  const previous = root.PT;\n  if (previous && previous.__pictureToolBundle !== 1) throw Error('PT namespace already in use');\n  const api = previous || Object.create(null);\n  if (!previous) {\n    Object.defineProperty(api, '__pictureToolBundle', {value: 1});\n    api.manifest = Object.create(null);\n    api.tools = Object.create(null);\n    api.aliases = Object.create(null);\n    api.render = function(version, input) {\n      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);\n      return api.tools[version](input);\n    };\n  }\n  for (const version of Object.keys(manifest)) {\n    const m = manifest[version], old = api.manifest[version];\n    if (old && (old.sha256 !== m.sha256 || old.caller !== m.caller)) throw Error('Tool version collision: ' + version);\n    if (old) continue;\n    if (Object.prototype.hasOwnProperty.call(api, version) && !api.aliases[version]) throw Error('Reserved PT key: ' + version);\n    const fn = function(input) {\n      const mod = loadRoot(m.source);\n      if (typeof mod.renderFigure !== 'function') throw Error('No renderFigure: ' + m.source);\n      const svg = mod.renderFigure(m.caller, input);\n      if (typeof svg !== 'string' || !/^\\s*<svg\\b/.test(svg)) throw Error('SVG 문자열이 아님: ' + version);\n      return svg;\n    };\n    api.manifest[version] = m;\n    api.tools[version] = fn;\n    api[version] = fn;\n    delete api.aliases[version];\n  }\n  for (const version of Object.keys(manifest)) {\n    const name = manifest[version].name;\n    if (!Object.prototype.hasOwnProperty.call(api, name)) {\n      api[name] = api.tools[version];\n      api.aliases[name] = version;\n    }\n  }\n  root.PT = api;\n  if (hostModule) hostModule.exports = api;\n})(typeof globalThis !== 'undefined' ? globalThis : this,\n   typeof module === 'object' && module && module.exports ? module : null);\n\n  var __cur = __g.PT || {};\n  if (__prev) {\n    var __merged = Object.assign({}, __prev, __cur);\n    __merged.tools = Object.assign({}, __prev.tools || {}, __cur.tools || {});\n    __merged.aliases = Object.assign({}, __prev.aliases || {}, __cur.aliases || {});\n    __g.PT = __merged;\n  }\n})();\n\n// ===== Unit 91-01-02 Shared Family Engines =====\n\nglobalThis._R2 = {\n  isSq(n) { const r = Math.round(Math.sqrt(n)); return r * r === n; },\n  pickNonSq(H, lo, hi) {\n    const pool = [];\n    for (let n = lo; n <= hi; n++) if (!this.isSq(n)) pool.push(n);\n    return H.pick(pool);\n  },\n  // Clean decimal string from integer mantissa and power-of-10 shift (mant * 10^shift)\n  fmtDecShift(mant, shift) {\n    const neg = mant < 0;\n    let s = String(Math.abs(Math.round(mant)));\n    if (shift >= 0) {\n      s = s + '0'.repeat(shift);\n    } else {\n      const p = -shift;\n      if (s.length <= p) s = '0.' + '0'.repeat(p - s.length) + s;\n      else s = s.slice(0, s.length - p) + '.' + s.slice(s.length - p);\n      s = s.replace(/\\.?0+$/, '');\n      if (s === '') s = '0';\n    }\n    return (neg ? '-' : '') + s;\n  },\n  // Generate a random rational number string & reason\n  makeRational(H) {\n    const t = H.randInt(0, 7);\n    if (t === 0) {\n      const k = H.randInt(2, 15);\n      return { str: `\\\\sqrt{${k * k}}`, why: `\\\\sqrt{${k * k}}=${k}` };\n    }\n    if (t === 1) {\n      const k = H.pick([1, 2, 3, 4, 5, 6, 7, 8, 9]);\n      const sq = (k * k / 100).toFixed(2);\n      return { str: `\\\\sqrt{${sq}}`, why: `\\\\sqrt{${sq}}=${(k / 10).toFixed(1)}` };\n    }\n    if (t === 2) {\n      const k = H.randInt(2, 12);\n      return { str: `\\\\sqrt{(-${k})^{2}}`, why: `\\\\sqrt{(-${k})^{2}}=${k}` };\n    }\n    if (t === 3) {\n      let p = H.randInt(1, 9), q = H.randInt(2, 11);\n      while (p === q || H.gcd(p, q) !== 1) { p = H.randInt(1, 9); q = H.randInt(2, 11); }\n      return { str: `\\\\sqrt{\\\\dfrac{${p * p}}{${q * q}}}`, why: `\\\\sqrt{\\\\dfrac{${p * p}}{${q * q}}}=\\\\dfrac{${p}}{${q}}` };\n    }\n    if (t === 4) {\n      const a = H.randInt(0, 5), d = H.randInt(1, 8);\n      return { str: `${a}.\\\\overline{${d}}`, why: `순환소수는 유리수` };\n    }\n    if (t === 5) {\n      const d1 = H.randInt(1, 9), d2 = H.randInt(1, 9);\n      return { str: `0.${d1}${d2}${d1}${d2}\\\\cdots`, why: `순환소수는 유리수` };\n    }\n    if (t === 6) {\n      const k = H.randInt(2, 11);\n      return { str: `-\\\\sqrt{${k * k}}`, why: `-\\\\sqrt{${k * k}}=-${k}` };\n    }\n    const p = H.randInt(1, 7), q = H.randInt(2, 9);\n    const f = H.frac(-p, q);\n    return { str: H.fmtFrac(f), why: `분수 꼴이므로 유리수` };\n  },\n  // Generate a random irrational number string & reason\n  makeIrrational(H) {\n    const t = H.randInt(0, 6);\n    if (t === 0) {\n      const n = this.pickNonSq(H, 2, 35);\n      return { str: `\\\\sqrt{${n}}`, why: `${n}은 제곱수가 아니므로 무리수` };\n    }\n    if (t === 1) {\n      const k = H.randInt(2, 7);\n      return { str: `${k}\\\\pi`, why: `\\\\pi는 무리수` };\n    }\n    if (t === 2) {\n      const k = H.randInt(2, 7);\n      return { str: `\\\\dfrac{\\\\pi}{${k}}`, why: `\\\\pi는 무리수` };\n    }\n    if (t === 3) {\n      const d = H.pick([0.2, 0.3, 0.5, 0.6, 0.7, 0.8, 1.2, 2.5, 6.4]);\n      const neg = H.randInt(0, 1) === 1;\n      return { str: `${neg ? '-' : ''}\\\\sqrt{${d}}`, why: `근호를 없앨 수 없으므로 무리수` };\n    }\n    if (t === 4) {\n      const p = H.pick([2, 3, 5, 7]), q = H.pick([3, 5, 7, 11].filter(x => x !== p));\n      return { str: `\\\\sqrt{\\\\dfrac{${p}}{${q}}}`, why: `근호를 없앨 수 없으므로 무리수` };\n    }\n    if (t === 5) {\n      const a = H.randInt(1, 5), n = this.pickNonSq(H, 2, 15);\n      return { str: `${a}+\\\\sqrt{${n}}`, why: `유리수+무리수는 무리수` };\n    }\n    const n = this.pickNonSq(H, 2, 20);\n    return { str: `-\\\\sqrt{${n}}`, why: `${n}은 제곱수가 아니므로 무리수` };\n  },\n  // Dynamic Figure: Number line + Grid + Right Triangle(s) + Compass Arc(s) via PT.drawCoordPlaneK21A\n  gridArcSvg(opts) {\n    const { xMin, xMax, yMax, triangles, arcs, hideTicks, fixedLabels } = opts;\n    const polygons = [];\n    const segments = [];\n    const labels = [];\n    for (const tri of (triangles || [])) {\n      polygons.push({ points: tri.pts, fill: '#e5e5e5', stroke: true });\n      if (tri.diag) {\n        const [[x1, y1], [x2, y2]] = tri.diag;\n        segments.push({ x1, y1, x2, y2, strokeWidth: 1.6 });\n      }\n      for (const v of (tri.verts || [])) {\n        labels.push({ x: v.x, y: v.y, text: String(v.label), dx: v.dx || 0, dy: v.dy || -10, italic: true });\n      }\n    }\n    const ptArcs = [];\n    const points = [];\n    for (const arc of (arcs || [])) {\n      const r = Math.hypot(arc.sx - arc.cx, arc.sy);\n      const startDeg = (Math.atan2(arc.sy, arc.sx - arc.cx) * 180) / Math.PI;\n      const endDeg = arc.ex > arc.cx ? 0 : 180;\n      ptArcs.push({ cx: arc.cx, cy: 0, r, startDeg, endDeg, dash: true, strokeWidth: 1.6 });\n      points.push({ x: arc.ex, y: 0, label: String(arc.label), dx: 0, dy: 18 });\n    }\n    const xTicks = [];\n    if (!hideTicks) {\n      for (let x = xMin; x <= xMax; x++) xTicks.push(x);\n    } else if (Array.isArray(fixedLabels)) {\n      for (const fl of fixedLabels) xTicks.push({ val: fl.x, label: String(fl.text) });\n    }\n    return PT.drawCoordPlaneK21A({\n      xRange: [xMin, xMax],\n      yRange: [-0.9, yMax + 0.5],\n      equalAspect: true,\n      grid: { xStep: 1, yStep: 1 },\n      axes: { xLabel: '', yLabel: '', showOrigin: false },\n      polygons,\n      segments,\n      arcs: ptArcs,\n      ticks: { x: xTicks, y: [] },\n      points,\n      labels,\n      shade: false\n    });\n  },\n  // Dynamic Figure: Square Root Table (제곱근표) 5x5 via PT.drawTableGridQ01N\n  sqrtTableSvg(rows, cols, isTenScale) {\n    const tableRows = [['수', ...cols.map(String)]];\n    rows.forEach((rVal) => {\n      const rLabel = isTenScale ? String(rVal) : rVal.toFixed(1);\n      const row = [rLabel];\n      cols.forEach((c) => {\n        const num = isTenScale ? (rVal + c / 10) : (rVal + c / 100);\n        row.push(Math.sqrt(num).toFixed(3));\n      });\n      tableRows.push(row);\n    });\n    return PT.drawTableGridQ01N({\n      mode: 'table',\n      rows: tableRows,\n      shadeHeaderRow: true,\n      shadeFirstCol: true,\n      cellWidth: 56,\n      cellHeight: 28\n    });\n  }\n};\n\nglobalThis.F = {\n  // 1. 유리수 vs 무리수 판별 (5지선다 객관식)\n  classifyRationalMC(PT, H, v = {}) {\n    const _R = globalThis._R2;\n    const askIrr = v.askIrr !== undefined ? v.askIrr : (H.randInt(0, 1) === 1);\n    const used = new Set();\n    const valueKey = (n) => 'v:' + Number(n).toPrecision(14);\n    const numericKey = (o) => {\n      const s = String(o.str).replace(/\\s/g, '');\n      let m;\n      if ((m = s.match(/^\\\\sqrt\\{(\\d+)\\}$/))) { const r=Math.sqrt(Number(m[1])); if(Number.isInteger(r)) return valueKey(r); }\n      if ((m = s.match(/^\\\\sqrt\\{(\\d+\\.\\d+)\\}$/))) { const r=Math.sqrt(Number(m[1])); if(Number.isInteger(r*10)) return valueKey(Number(r.toFixed(1))); }\n      if ((m = s.match(/^\\\\sqrt\\{\\(-(?:(\\d+))\\)\\^(?:\\{2\\}|2)\\}$/))) return valueKey(Number(m[1]));\n      if ((m = s.match(/^\\\\sqrt\\{\\\\dfrac\\{(\\d+)\\}\\{(\\d+)\\}\\}$/))) { const a=Math.sqrt(Number(m[1])),b=Math.sqrt(Number(m[2])); if(Number.isInteger(a)&&Number.isInteger(b)) return valueKey(a/b); }\n      if ((m = s.match(/^(-?\\d+)\\.\\\\overline\\{(\\d)\\}$/))) return valueKey(Number(m[1])+Number(m[2])/9);\n      if ((m = s.match(/^0\\.(\\d)(\\d)\\1\\2\\\\cdots$/))) return valueKey((10*Number(m[1])+Number(m[2]))/99);\n      if ((m = s.match(/^(-?)\\\\sqrt\\{(\\d+)\\}$/)) && Number.isInteger(Math.sqrt(Number(m[2])))) return valueKey((m[1]?-1:1)*Math.sqrt(Number(m[2])));\n      if ((m = s.match(/^(-?)\\\\dfrac\\{(\\d+)\\}\\{(\\d+)\\}$/))) return valueKey((m[1]?-1:1)*Number(m[2])/Number(m[3]));\n      if (/^-?\\d+$/.test(s)) return valueKey(Number(s));\n      return 's:'+s;\n    };\n    const pickUnique = (gen) => {\n      for (let t = 0; t < 100; t++) {\n        const o = gen(), k = numericKey(o);\n        if (!used.has(k)) { used.add(k); return o; }\n      }\n      throw new Error('could not generate a distinct classification value');\n    };\n    const target = askIrr ? pickUnique(() => _R.makeIrrational(H)) : pickUnique(() => _R.makeRational(H));\n    const dists = [];\n    for (let i = 0; i < 4; i++) {\n      dists.push(askIrr ? pickUnique(() => _R.makeRational(H)) : pickUnique(() => _R.makeIrrational(H)));\n    }\n    const mc = H.buildMC(`$${target.str}$`, dists.map(d => `$${d.str}$`));\n    const stem = askIrr ? '다음 중 무리수인 것은?' : '다음 중 유리수인 것은?';\n    const why = target.why.includes('\\\\pi는') ? target.why.replace('\\\\pi는', '$\\\\pi$는') : target.why.includes('\\\\') ? '$' + target.why + '$' : target.why;\n    const sol = askIrr\n      ? `$${target.str}$는 ${why}이므로 무리수이다. 나머지 수는 모두 유리수이다.`\n      : `$${target.str}$는 ${why}이므로 유리수이다. 나머지 수는 모두 무리수이다.`;\n    return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n  },\n\n  // 2. 무리수의 개수 구하기 (단답)\n  countIrrationals(PT, H, v = {}) {\n    const _R = globalThis._R2;\n    const nIrr = H.randInt(2, 4);\n    const nRat = 6 - nIrr;\n    const used = new Set();\n    const list = [];\n    const add = (gen, isIrr) => {\n      for (let t = 0; t < 60; t++) {\n        const o = gen();\n        if (!used.has(o.str)) { used.add(o.str); list.push({ ...o, isIrr }); return; }\n      }\n    };\n    for (let i = 0; i < nIrr; i++) add(() => _R.makeIrrational(H), true);\n    for (let i = 0; i < nRat; i++) add(() => _R.makeRational(H), false);\n    const sh = H.shuffle(list);\n    const stem = `다음 수 중 무리수의 개수를 구하시오.\\n` + sh.map(o => `$${o.str}$`).join(', ');\n    const irrs = sh.filter(o => o.isIrr).map(o => `$${o.str}$`).join(', ');\n    const sol = `무리수는 ${irrs}의 ${nIrr}개이다.`;\n    return { stem, choices: [], answer: String(nIrr), solution: sol, svg: '' };\n  },\n\n  // 3. 무리수·실수·수직선 개념 참/거짓 (5지선다 객관식)\n  realNumberConceptMC(PT, H, v = {}) {\n    const _R = globalThis._R2;\n    const askTrue = v.askTrue !== undefined ? v.askTrue : (H.randInt(0, 1) === 1);\n    const k1 = H.randInt(4, 15);\n    const n1 = _R.pickNonSq(H, 2, 23);\n    const n2 = _R.pickNonSq(H, 3, 29);\n    const d1 = H.randInt(1, 8), d2 = H.randInt(1, 9);\n    const p1 = H.randInt(1, 4), q1 = p1 + H.randInt(1, 4);\n    const truePool = [\n      `$0.\\\\overline{${d1}${d2}}$는 수직선 위의 한 점에 대응한다.`,\n      `$\\\\sqrt{${n1}}$과 $\\\\sqrt{${n1 + 1}}$ 사이에는 무수히 많은 유리수가 존재한다.`,\n      `유리수 전체와 무리수 전체를 합친 것을 실수라고 한다.`,\n      `서로 다른 두 유리수 사이에는 무수히 많은 무리수가 있다.`,\n      `모든 실수는 수직선 위의 한 점에 대응한다.`,\n      `$\\\\sqrt{${n2}}$는 실수이다.`,\n      `$\\\\sqrt{${n1}}$은 순환하지 않는 무한소수이다.`,\n      `순환하는 무한소수는 모두 유리수이다.`,\n      `유리수 중에는 무한소수로 나타낼 수 있는 수가 있다.`,\n      `$\\\\sqrt{${k1 * k1}}$은 유리수이다.`,\n      `유리수가 아닌 실수는 모두 무리수이다.`,\n      `무리수는 분수 $\\\\dfrac{\\\\text{정수}}{\\\\text{0이 아닌 정수}}$ 꼴로 나타낼 수 없다.`\n    ];\n    const falsePool = [\n      `근호($\\\\sqrt{\\\\phantom{x}}$)를 사용하여 나타낸 수는 모두 무리수이다.`,\n      `모든 무한소수는 무리수이다.`,\n      `$\\\\dfrac{${p1}}{${q1}}$와 $\\\\dfrac{${p1}}{${q1 + 1}}$ 사이에는 무리수가 존재하지 않는다.`,\n      `수직선 위의 모든 점은 유리수에 대응한다.`,\n      `$0$은 유리수이면서 동시에 무리수이다.`,\n      `$\\\\sqrt{${n2}}$는 실수가 아니다.`,\n      `순환소수는 모두 무리수이다.`,\n      `소수는 유한소수 또는 순환소수로만 이루어져 있다.`,\n      `서로 다른 두 무리수 사이에는 정수가 항상 존재한다.`,\n      `$\\\\sqrt{${k1 * k1}}$은 무리수이다.`\n    ];\n    const target = askTrue ? H.pick(truePool) : H.pick(falsePool);\n    const dists = askTrue ? H.sample(falsePool, 4) : H.sample(truePool, 4);\n    const mc = H.buildMC(target, dists);\n    const stem = askTrue ? '다음 실수에 대한 설명 중 옳은 것은?' : '다음 실수에 대한 설명 중 옳지 않은 것은?';\n    const sol = askTrue\n      ? `옳은 설명은 \"${target}\"이다.`\n      : `\"${target}\"는 옳지 않은 설명이다.`;\n    return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n  },\n\n  // 4. 수직선 위의 피타고라스 회전 호 (SVG)\n  pythagoreanNumLineMC(PT, H, v = {}) {\n    const _R = globalThis._R2;\n    const mode = v.mode || 'triSingle';\n    const legsPool = [[1,1],[1,2],[2,1],[1,3],[3,1],[2,3],[3,2]];\n\n    if (mode === 'squareSingle') {\n      const x0 = H.randInt(-3, 5);\n      const dir = H.pick([1, -1]); // +1 right, -1 left\n      const bx = dir === 1 ? x0 : x0;\n      const sx = dir === 1 ? x0 + 1 : x0 - 1;\n      const dx = dir === 1 ? x0 + 1 : x0 - 1;\n      const rad = Math.SQRT2;\n      const pVal = x0 + dir * rad;\n      const xMin = Math.min(x0 - 2, Math.floor(pVal) - 1);\n      const xMax = Math.max(x0 + 2, Math.ceil(pVal) + 1);\n      const sqPts = dir === 1\n        ? [[x0,0],[x0+1,0],[x0+1,1],[x0,1]]\n        : [[x0-1,0],[x0,0],[x0,1],[x0-1,1]];\n      const svg = _R.gridArcSvg({\n        xMin, xMax, yMax: 2,\n        triangles: [{\n          pts: sqPts,\n          diag: [[x0,0],[dx,1]],\n          verts: [\n            { x: x0, y: 0, dx: 0, dy: -8, label: 'B' },\n            { x: dx, y: 1, dx: dir * 8, dy: -6, label: 'D' },\n            { x: x0, y: 1, dx: -dir * 8, dy: -6, label: 'A' },\n            { x: sx, y: 0, dx: dir * 8, dy: -8, label: 'C' }\n          ]\n        }],\n        arcs: [{ cx: x0, sx: dx, sy: 1, ex: pVal, label: 'P' }]\n      });\n      const fmt = (a, s) => a === 0 ? (s > 0 ? `\\\\sqrt{2}` : `-\\\\sqrt{2}`) : (s > 0 ? `${a}+\\\\sqrt{2}` : `${a}-\\\\sqrt{2}`);\n      const corr = `$${fmt(x0, dir)}$`;\n      const dists = [\n        `$${fmt(x0, -dir)}$`,\n        `$${fmt(x0 + 1, dir)}$`,\n        `$${fmt(x0 - 1, dir)}$`,\n        `$${fmt(-x0 || 2, dir)}$`,\n        `$${fmt(x0 + 2, -dir)}$`\n      ];\n      const mc = H.buildMC(corr, dists);\n      const stem = '다음 그림의 정사각형 $ABCD$의 한 변의 길이는 $1$이다. $\\\\overline{BD}=\\\\overline{BP}$일 때, 점 $P$에 대응하는 수를 고르시오.';\n      const sol = `정사각형의 대각선 길이는 $\\\\overline{BD}=\\\\sqrt{1^2+1^2}=\\\\sqrt{2}$이고 기준점이 $${x0}$이므로 점 $P$는 ${corr}이다.`;\n      return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg };\n    }\n\n    if (mode === 'triSingle' || mode === 'refPointArc') {\n      const [w, h] = H.pick(legsPool);\n      const d = w * w + h * h;\n      const r = Math.sqrt(d);\n      const x0 = H.randInt(-3, 4);\n      const dir = H.pick([1, -1]);\n      const ax = x0 + dir * w;\n      const pVal = x0 + dir * r;\n      const xMin = Math.min(x0 - 1, ax - 1, Math.floor(pVal) - 1);\n      const xMax = Math.max(x0 + 1, ax + 1, Math.ceil(pVal) + 1);\n      const svg = _R.gridArcSvg({\n        xMin, xMax, yMax: h + 1,\n        triangles: [{\n          pts: [[x0,0],[ax,0],[ax,h]],\n          verts: [\n            { x: x0, y: 0, dx: -dir * 8, dy: -8, label: 'B' },\n            { x: ax, y: h, dx: dir * 8, dy: -6, label: 'A' },\n            { x: ax, y: 0, dx: dir * 8, dy: -8, label: 'C' }\n          ]\n        }],\n        arcs: [{ cx: x0, sx: ax, sy: h, ex: pVal, label: 'P' }]\n      });\n      const fmt = (a, s, n) => a === 0 ? (s > 0 ? `\\\\sqrt{${n}}` : `-\\\\sqrt{${n}}`) : (s > 0 ? `${a}+\\\\sqrt{${n}}` : `${a}-\\\\sqrt{${n}}`);\n      const corr = `$${fmt(x0, dir, d)}$`;\n      const dists = [\n        `$${fmt(x0, -dir, d)}$`,\n        `$${fmt(x0 + 1, dir, d)}$`,\n        `$${fmt(x0 - 1, dir, d)}$`,\n        `$${fmt(x0, dir, d + 1)}$`,\n        `$${fmt(ax, dir, d)}$`\n      ];\n      const mc = H.buildMC(corr, dists);\n      const stem = mode === 'refPointArc'\n        ? `다음 그림에서 모눈 한 칸의 한 변의 길이는 $1$이고 점 $B$에 대응하는 수는 $${x0}$이다. $\\\\overline{BA}=\\\\overline{BP}$일 때, 점 $P$에 대응하는 수를 고르시오.`\n        : `다음 그림에서 모눈 한 칸의 한 변의 길이는 $1$이다. $\\\\overline{BA}=\\\\overline{BP}$일 때, 점 $P$에 대응하는 수를 고르시오.`;\n      const sol = `직각삼각형의 빗변 길이는 $\\\\overline{BA}=\\\\sqrt{${w}^2+${h}^2}=\\\\sqrt{${d}}$이고 기준점 $B$가 $${x0}$이므로 점 $P$는 ${corr}이다.`;\n      return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg };\n    }\n\n    if (mode === 'twoTrianglesABCD') {\n      const targetIdx = v.targetIdx ?? H.randInt(0, 3);\n      const labels = ['A', 'B', 'C', 'D'];\n      const [w1, h1] = H.pick([[1,2],[2,1],[1,1]]);\n      const [w2, h2] = H.pick([[1,2],[2,1],[1,3]].filter(([a,b]) => a*a+b*b !== w1*w1+h1*h1));\n      const d1 = w1*w1 + h1*h1, d2 = w2*w2 + h2*h2;\n      const r1 = Math.sqrt(d1), r2 = Math.sqrt(d2);\n      const c1 = H.randInt(-3, -1);\n      const c2 = H.randInt(1, 3);\n      const pts = [\n        { label: 'A', cx: c1, dir: -1, d: d1, val: c1 - r1 },\n        { label: 'B', cx: c1, dir: 1, d: d1, val: c1 + r1 },\n        { label: 'C', cx: c2, dir: -1, d: d2, val: c2 - r2 },\n        { label: 'D', cx: c2, dir: 1, d: d2, val: c2 + r2 }\n      ];\n      const xMin = Math.floor(c1 - r1) - 1;\n      const xMax = Math.ceil(c2 + r2) + 1;\n      const svg = _R.gridArcSvg({\n        xMin, xMax, yMax: Math.max(h1, h2) + 1,\n        triangles: [\n          { pts: [[c1,0],[c1+w1,0],[c1+w1,h1]], fill: 'rgba(59,130,246,0.14)', stroke: '#2563eb' },\n          { pts: [[c2,0],[c2+w2,0],[c2+w2,h2]], fill: 'rgba(16,185,129,0.14)', stroke: '#059669' }\n        ],\n        arcs: [\n          { cx: c1, sx: c1+w1, sy: h1, ex: c1-r1, label: 'A', color: '#dc2626', labelDy: 34 },\n          { cx: c1, sx: c1+w1, sy: h1, ex: c1+r1, label: 'B', color: '#2563eb', labelDy: 34 },\n          { cx: c2, sx: c2+w2, sy: h2, ex: c2-r2, label: 'C', color: '#7c3aed', labelDy: 34 },\n          { cx: c2, sx: c2+w2, sy: h2, ex: c2+r2, label: 'D', color: '#059669', labelDy: 34 }\n        ]\n      });\n      const t = pts[targetIdx];\n      const fmt = (a, s, n) => s > 0 ? `${a}+\\\\sqrt{${n}}` : `${a}-\\\\sqrt{${n}}`;\n      const corr = `$${fmt(t.cx, t.dir, t.d)}$`;\n      const dists = [\n        `$${fmt(t.cx, -t.dir, t.d)}$`,\n        `$${fmt(t.cx + 1, t.dir, t.d)}$`,\n        `$${fmt(t.cx - 1, t.dir, t.d)}$`,\n        `$${fmt(-t.cx, t.dir, t.d)}$`,\n        `$${fmt(t.cx, t.dir, t.d === d1 ? d2 : d1)}$`\n      ];\n      const mc = H.buildMC(corr, dists);\n      const stem = `다음 그림에서 모눈 한 칸의 길이는 $1$이다. 두 직각삼각형의 빗변을 반지름으로 하는 원을 그었을 때, 점 $${t.label}$의 좌표를 고르시오.`;\n      const sol = `중심이 $${t.cx}$, 반지름이 $\\\\sqrt{${t.d}}$인 원과 수직선의 교점이므로 점 $${t.label}$의 좌표는 ${corr}이다.`;\n      return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg };\n    }\n\n    if (mode === 'givenQFindP') {\n      const [w, h] = H.pick([[1,2],[2,1],[1,3],[3,1],[2,3]]);\n      const d = w*w + h*h, r = Math.sqrt(d);\n      const x0 = H.randInt(-2, 5);\n      const xMin = Math.floor(x0 - r) - 1;\n      const xMax = Math.ceil(x0 + r) + 1;\n      const svg = _R.gridArcSvg({\n        xMin, xMax, yMax: h + 1,\n        hideTicks: true,\n        triangles: [{\n          pts: [[x0,0],[x0+w,0],[x0+w,h]],\n          verts: [\n            { x: x0, y: 0, dx: 0, dy: -8, label: 'B' },\n            { x: x0+w, y: h, dx: 8, dy: -6, label: 'A' }\n          ]\n        }],\n        arcs: [\n          { cx: x0, sx: x0+w, sy: h, ex: x0-r, label: 'P', color: '#dc2626' },\n          { cx: x0, sx: x0+w, sy: h, ex: x0+r, label: 'Q', color: '#2563eb' }\n        ]\n      });\n      const fmt = (a, s, n) => a === 0 ? (s > 0 ? `\\\\sqrt{${n}}` : `-\\\\sqrt{${n}}`) : (s > 0 ? `${a}+\\\\sqrt{${n}}` : `${a}-\\\\sqrt{${n}}`);\n      const qStr = fmt(x0, 1, d);\n      const corr = `$${fmt(x0, -1, d)}$`;\n      const dists = [\n        `$${fmt(x0, 1, d)}$`,\n        `$${fmt(x0 - 1, -1, d)}$`,\n        `$${fmt(x0 + 1, -1, d)}$`,\n        `$${fmt(-x0 || 2, -1, d)}$`,\n        `$${fmt(x0, -1, d + 1)}$`\n      ];\n      const mc = H.buildMC(corr, dists);\n      const stem = `다음 그림에서 모눈 한 칸의 가로와 세로의 길이는 각각 $1$이다. $\\\\overline{BA}=\\\\overline{BP}=\\\\overline{BQ}$이고 점 $Q$에 대응하는 수가 $${qStr}$일 때, 점 $P$에 대응하는 수를 고르시오.`;\n      const sol = `빗변의 길이가 $\\\\sqrt{${w}^2+${h}^2}=\\\\sqrt{${d}}$이고 $Q$가 $${qStr}$이므로 중심 $B$는 $${x0}$이다. 따라서 $P$는 ${corr}이다.`;\n      return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg };\n    }\n\n    if (mode === 'findABShort') {\n      const [w, h] = H.pick([[1,2],[2,1],[1,3],[3,1],[2,3],[3,2]]);\n      const d = w*w + h*h, r = Math.sqrt(d);\n      const a = H.randNonZero(-4, 4);\n      const pVal = a - r;\n      const xMin = Math.floor(pVal) - 1;\n      const xMax = a + w + 1;\n      const svg = _R.gridArcSvg({\n        xMin, xMax, yMax: h + 1,\n        triangles: [{\n          pts: [[a,0],[a+w,0],[a+w,h]],\n          verts: [\n            { x: a, y: 0, dx: 0, dy: -8, label: 'B' },\n            { x: a+w, y: h, dx: 8, dy: -6, label: 'A' }\n          ]\n        }],\n        arcs: [{ cx: a, sx: a+w, sy: h, ex: pVal, label: 'P', color: '#dc2626' }]\n      });\n      const ans = a * d;\n      const stem = `다음 그림에서 모눈 한 칸은 한 변의 길이가 $1$인 정사각형이다. $\\\\overline{AB}=\\\\overline{BP}$이고 점 $P$에 대응하는 수가 $a-\\\\sqrt{b}$일 때, $ab$의 값을 구하시오. (단, $a, b$는 정수이고 $b>0$이다.)`;\n      const sol = `중심이 $${a}$이고 반지름이 $\\\\sqrt{${w}^2+${h}^2}=\\\\sqrt{${d}}$이므로 $P$는 $${a}-\\\\sqrt{${d}}$이다. 따라서 $a=${a}$, $b=${d}$이므로 $ab=${ans}$이다.`;\n      return { stem, choices: [], answer: String(ans), solution: sol, svg };\n    }\n\n    // mode === 'twoArcsSumMC' (075)\n    const [w1, h1] = H.pick([[1,1],[1,2]]);\n    const [w2, h2] = H.pick([[1,2],[2,1],[1,3]].filter(([a,b]) => a*a+b*b !== w1*w1+h1*h1));\n    const d1 = w1*w1 + h1*h1, d2 = w2*w2 + h2*h2;\n    const x0 = H.randInt(-2, 3);\n    const k = H.randInt(1, 5);\n    const pVal = x0 - Math.sqrt(d1), qVal = x0 + Math.sqrt(d2);\n    const xMin = Math.floor(pVal) - 1;\n    const xMax = Math.ceil(qVal) + 1;\n    const svg = _R.gridArcSvg({\n      xMin, xMax, yMax: Math.max(h1, h2) + 1,\n      triangles: [\n        { pts: [[x0,0],[x0-w1,0],[x0-w1,h1]], fill: 'rgba(239,68,68,0.12)', stroke: '#dc2626', verts: [{ x: x0-w1, y: h1, dx: -8, dy: -6, label: 'B' }] },\n        { pts: [[x0,0],[x0+w2,0],[x0+w2,h2]], fill: 'rgba(59,130,246,0.12)', stroke: '#2563eb', verts: [{ x: x0, y: 0, dx: 0, dy: -10, label: 'A' }, { x: x0+w2, y: h2, dx: 8, dy: -6, label: 'C' }] }\n      ],\n      arcs: [\n        { cx: x0, sx: x0-w1, sy: h1, ex: pVal, label: 'P', color: '#dc2626' },\n        { cx: x0, sx: x0+w2, sy: h2, ex: qVal, label: 'Q', color: '#2563eb' }\n      ]\n    });\n    const cInt = 2 * x0 + k;\n    const fmtSum = (ci, s2, s1) => {\n      let s = ci === 0 ? '' : String(ci);\n      s += (s2 > 0 ? (s ? '+' : '') : '-') + `\\\\sqrt{${d2}}`;\n      s += (s1 > 0 ? '+' : '-') + `\\\\sqrt{${d1}}`;\n      return `$${s}$`;\n    };\n    const corr = fmtSum(cInt, 1, -1);\n    const dists = [\n      fmtSum(cInt, 1, 1),\n      fmtSum(cInt, -1, 1),\n      fmtSum(cInt, -1, -1),\n      fmtSum(cInt - k, 1, -1),\n      fmtSum(-cInt || 3, 1, -1)\n    ];\n    const mc = H.buildMC(corr, dists);\n    const stem = `다음 그림에서 모눈 한 칸의 가로와 세로의 길이는 각각 $1$이다. $\\\\overline{AB}=\\\\overline{AP}$, $\\\\overline{AC}=\\\\overline{AQ}$이고 두 점 $P$, $Q$에 대응하는 수가 각각 $p$, $q$일 때, $p+q+${k}$의 값을 고르시오.`;\n    const sol = `$p=${x0}-\\\\sqrt{${d1}}$, $q=${x0}+\\\\sqrt{${d2}}$이므로 $p+q+${k}=${corr.slice(1, -1)}$이다.`;\n    return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg };\n  },\n\n  // 5. 제곱근표 읽기 (SVG, 단답)\n  sqrtTableRead(PT, H, v = {}) {\n    const _R = globalThis._R2;\n    const isTen = Boolean(v.isTen);\n    const colStart = H.randInt(0, 5);\n    const cols = [0,1,2,3,4].map(i => colStart + i);\n    const baseRow = isTen ? H.randInt(11, 88) : (H.randInt(11, 88) / 10);\n    const rows = [0,1,2,3,4].map(i => isTen ? (baseRow + i) : Number((baseRow + i * 0.1).toFixed(1)));\n    // Pick a cell whose toFixed(3) does not end in '0' to avoid trailing-zero ambiguity\n    let ri = 0, ci = 0, num, ansStr;\n    for (let tries = 0; tries < 50; tries++) {\n      ri = H.randInt(0, 4);\n      ci = H.randInt(0, 4);\n      num = isTen ? Number((rows[ri] + cols[ci] / 10).toFixed(1)) : Number((rows[ri] + cols[ci] / 100).toFixed(2));\n      ansStr = Math.sqrt(num).toFixed(3);\n      if (!ansStr.endsWith('0')) break;\n    }\n    const svg = _R.sqrtTableSvg(rows, cols, isTen);\n    const stem = `다음 제곱근표를 이용하여 $\\\\sqrt{${num}}$의 값을 구하시오.`;\n    const rLbl = isTen ? String(rows[ri]) : rows[ri].toFixed(1);\n    const sol = `제곱근표에서 가로줄 ${rLbl}과 세로줄 ${cols[ci]}이 만나는 곳의 수를 읽으면 $\\\\sqrt{${num}}=${ansStr}$이다.`;\n    return { stem, choices: [], answer: ansStr, solution: sol, svg };\n  },\n\n  // 6. 제곱근표 역으로 찾기 (SVG, 5지선다 객관식)\n  sqrtTableReverseMC(PT, H, v = {}) {\n    const _R = globalThis._R2;\n    const colStart = H.randInt(0, 5);\n    const cols = [0,1,2,3,4].map(i => colStart + i);\n    const baseRow = H.randInt(15, 75) / 10;\n    const rows = [0,1,2,3,4].map(i => Number((baseRow + i * 0.1).toFixed(1)));\n    const ri = H.randInt(0, 4), ci = H.randInt(0, 4);\n    const num = Number((rows[ri] + cols[ci] / 100).toFixed(2));\n    const valStr = Math.sqrt(num).toFixed(3);\n    const svg = _R.sqrtTableSvg(rows, cols, false);\n    const dists = [];\n    for (let dr = -2; dr <= 2; dr++) {\n      for (let dc = -2; dc <= 2; dc++) {\n        if (dr === 0 && dc === 0) continue;\n        const n2 = Number((num + dr * 0.1 + dc * 0.01).toFixed(2));\n        if (n2 > 0) dists.push(`$${n2}$`);\n      }\n    }\n    const mc = H.buildMC(`$${num}$`, H.shuffle(dists));\n    const stem = `다음 제곱근표에서 제곱근의 값이 $${valStr}$일 때, 어떤 수의 제곱근인지 고르시오.`;\n    const sol = `제곱근표에서 $${valStr}$는 가로줄 ${rows[ri].toFixed(1)}과 세로줄 ${cols[ci]}이 만나는 곳에 있으므로 $${num}$의 제곱근이다.`;\n    return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg };\n  },\n\n  // 7. 제곱근의 근삿값 (10의 거듭제곱 / 제곱수 배수, 단답)\n  sqrtShiftApprox(PT, H, v = {}) {\n    const _R = globalThis._R2;\n    const mode = v.mode || 'scale10';\n    if (mode === 'multSq') {\n      const a = H.pick([2, 3, 5, 6, 7]);\n      const rInt = Math.round(Math.sqrt(a) * 1000); // 3 decimal places\n      const rStr = _R.fmtDecShift(rInt, -3);\n      const small = v.small || false;\n      const k = small ? H.pick([2, 3, 4]) : H.pick([2, 3, 4, 5, 6, 7, 8, 9]);\n      const rad = small ? _R.fmtDecShift(k * k * a, -2) : String(k * k * a);\n      const ansStr = small ? _R.fmtDecShift(k * rInt, -4) : _R.fmtDecShift(k * rInt, -3);\n      const stem = `$\\\\sqrt{${a}}=${rStr}$일 때, $\\\\sqrt{${rad}}$의 값을 구하시오.`;\n      const factorStr = small ? (k / 10).toFixed(1) : String(k);\n      const sol = `$\\\\sqrt{${rad}}=${factorStr}\\\\sqrt{${a}}=${factorStr}\\\\times ${rStr}=${ansStr}$이다.`;\n      return { stem, choices: [], answer: ansStr, solution: sol, svg: '' };\n    }\n    if (mode === 'multSq10') {\n      const a = H.pick([2, 3, 5, 6, 7]);\n      const r1Int = Math.round(Math.sqrt(a) * 1000);\n      const r2Int = Math.round(Math.sqrt(10 * a) * 1000);\n      const r1Str = _R.fmtDecShift(r1Int, -3);\n      const r2Str = _R.fmtDecShift(r2Int, -3);\n      const k = H.pick([2, 3]);\n      const exp = v.small ? H.pick([-4, -3, -2, -1]) : H.pick([1, 2, 3, 4]);\n      const baseNum = k * k * a;\n      const radStr = _R.fmtDecShift(baseNum, exp);\n      // baseNum * 10^exp = k^2 * (a or 10a) * 10^(2m)\n      const isOdd = ((exp % 2) + 2) % 2 === 1;\n      const m = isOdd ? (exp - 1) / 2 : exp / 2;\n      const usedInt = isOdd ? r2Int : r1Int;\n      const usedRad = isOdd ? 10 * a : a;\n      const ansStr = _R.fmtDecShift(k * usedInt, -3 + m);\n      const stem = `$\\\\sqrt{${a}}=${r1Str}$, $\\\\sqrt{${10 * a}}=${r2Str}$일 때, $\\\\sqrt{${radStr}}$의 값을 구하시오.`;\n      const sol = `$\\\\sqrt{${radStr}}=${k}\\\\sqrt{${usedRad}}\\\\times 10^{${m}}=${ansStr}$이다.`;\n      return { stem, choices: [], answer: ansStr, solution: sol, svg: '' };\n    }\n    // mode === 'scale10'\n    const decBase = v.decBase || false;\n    const baseTen = decBase ? H.pick([12,15,18,21,23,27,32,35,38,42,46,53,57,62,68,73,84]) : H.pick([2,3,5,6,7,8]) * 10;\n    const a1 = baseTen / 10;\n    const a2 = baseTen;\n    const r1Int = Math.round(Math.sqrt(a1) * 1000);\n    const r2Int = Math.round(Math.sqrt(a2) * 1000);\n    const r1Str = _R.fmtDecShift(r1Int, -3);\n    const r2Str = _R.fmtDecShift(r2Int, -3);\n    const exp = v.small ? H.pick([-4, -3, -2, -1]) : H.pick([1, 2, 3, 4]);\n    const radStr = _R.fmtDecShift(baseTen, exp);\n    // baseTen * 10^exp = a1 * 10^(exp+1) or a2 * 10^exp\n    const useA2 = ((exp % 2) + 2) % 2 === 0;\n    const m = useA2 ? exp / 2 : (exp + 1) / 2;\n    const usedInt = useA2 ? r2Int : r1Int;\n    const usedA = useA2 ? a2 : a1;\n    const ansStr = _R.fmtDecShift(usedInt, -3 + m);\n    const stem = `$\\\\sqrt{${a1}}=${r1Str}$, $\\\\sqrt{${a2}}=${r2Str}$일 때, $\\\\sqrt{${radStr}}$의 값을 구하시오.`;\n    const sol = `$\\\\sqrt{${radStr}}=\\\\sqrt{${usedA}}\\\\times 10^{${m}}=${ansStr}$이다.`;\n    return { stem, choices: [], answer: ansStr, solution: sol, svg: '' };\n  },\n\n  // 8. 무리수의 정수 부분 구하기 (단답)\n  intPartShort(PT, H, v = {}) {\n    const _R = globalThis._R2;\n    const mode = v.mode || 'plain';\n    let exprStr, val, ip, note;\n    if (mode === 'plain') {\n      const n = _R.pickNonSq(H, 2, 48);\n      val = Math.sqrt(n); ip = Math.floor(val);\n      exprStr = `\\\\sqrt{${n}}`;\n      note = `$${ip}<\\\\sqrt{${n}}<${ip + 1}$`;\n    } else if (mode === 'coeff') {\n      const k = H.randInt(2, 5);\n      const n = H.pick([2, 3, 5, 6, 7]);\n      val = k * Math.sqrt(n); ip = Math.floor(val);\n      exprStr = `${k}\\\\sqrt{${n}}`;\n      note = `$${k}\\\\sqrt{${n}}=\\\\sqrt{${k * k * n}}$이고 $${ip}<\\\\sqrt{${k * k * n}}<${ip + 1}$`;\n    } else if (mode === 'add') {\n      const a = H.randInt(1, 7);\n      const n = _R.pickNonSq(H, 2, 24);\n      val = a + Math.sqrt(n); ip = Math.floor(val);\n      const rf = H.randInt(0, 1) === 1;\n      exprStr = rf ? `\\\\sqrt{${n}}+${a}` : `${a}+\\\\sqrt{${n}}`;\n      note = `$${Math.floor(Math.sqrt(n))}<\\\\sqrt{${n}}<${Math.floor(Math.sqrt(n)) + 1}$이므로 $${ip}<${exprStr}<${ip + 1}$`;\n    } else if (mode === 'rootSub') {\n      const n = _R.pickNonSq(H, 5, 35);\n      const fl = Math.floor(Math.sqrt(n));\n      const a = H.randInt(1, fl);\n      val = Math.sqrt(n) - a; ip = Math.floor(val);\n      exprStr = `\\\\sqrt{${n}}-${a}`;\n      note = `$${fl}<\\\\sqrt{${n}}<${fl + 1}$이므로 $${ip}<${exprStr}<${ip + 1}$`;\n    } else {\n      // mode === 'intSub'\n      const n = _R.pickNonSq(H, 2, 30);\n      const fl = Math.floor(Math.sqrt(n));\n      const a = fl + H.randInt(2, 6);\n      val = a - Math.sqrt(n); ip = Math.floor(val);\n      exprStr = `${a}-\\\\sqrt{${n}}`;\n      note = `$${fl}<\\\\sqrt{${n}}<${fl + 1}$이므로 $${a - fl - 1}<${a}-\\\\sqrt{${n}}<${a - fl}$`;\n    }\n    const stem = `$${exprStr}$의 정수 부분을 구하시오.`;\n    const sol = `${note}이므로 정수 부분은 $${ip}$이다.`;\n    return { stem, choices: [], answer: String(ip), solution: sol, svg: '' };\n  },\n\n  // 9. 무리수의 소수 부분 구하기 (5지선다 객관식)\n  fracPartMC(PT, H, v = {}) {\n    const _R = globalThis._R2;\n    const mode = v.mode || 'plain';\n    let exprStr, radStr, ip, corr, dists, note;\n    if (mode === 'plain') {\n      const n = _R.pickNonSq(H, 2, 48);\n      ip = Math.floor(Math.sqrt(n));\n      exprStr = `\\\\sqrt{${n}}`;\n      corr = `$\\\\sqrt{${n}}-${ip}$`;\n      dists = [\n        `$\\\\sqrt{${n}}-${ip - 1 || ip + 2}$`,\n        `$\\\\sqrt{${n}}-${ip + 1}$`,\n        `$${ip}-\\\\sqrt{${n}}$`,\n        `$${ip + 1}-\\\\sqrt{${n}}$`,\n        `$\\\\sqrt{${n}}+${ip}$`\n      ];\n      note = `정수 부분이 $${ip}$이므로 소수 부분은 ${corr}`;\n    } else if (mode === 'coeff') {\n      const k = H.randInt(2, 5);\n      const n = H.pick([2, 3, 5, 6, 7]);\n      const sq = k * k * n;\n      ip = Math.floor(Math.sqrt(sq));\n      exprStr = `${k}\\\\sqrt{${n}}`;\n      corr = `$${k}\\\\sqrt{${n}}-${ip}$`;\n      dists = [\n        `$${k}\\\\sqrt{${n}}-${ip - 1}$`,\n        `$${k}\\\\sqrt{${n}}-${ip + 1}$`,\n        `$${ip}-${k}\\\\sqrt{${n}}$`,\n        `$${ip + 1}-${k}\\\\sqrt{${n}}$`,\n        `$${k}\\\\sqrt{${n}}-${ip + 2}$`\n      ];\n      note = `$${k}\\\\sqrt{${n}}=\\\\sqrt{${sq}}$의 정수 부분이 $${ip}$이므로 소수 부분은 ${corr}`;\n    } else if (mode === 'add') {\n      const a = H.randInt(1, 7);\n      const n = _R.pickNonSq(H, 2, 24);\n      const fl = Math.floor(Math.sqrt(n));\n      ip = a + fl;\n      exprStr = H.randInt(0, 1) === 0 ? `${a}+\\\\sqrt{${n}}` : `\\\\sqrt{${n}}+${a}`;\n      corr = `$\\\\sqrt{${n}}-${fl}$`;\n      dists = [\n        `$\\\\sqrt{${n}}-${fl + 1}$`,\n        `$\\\\sqrt{${n}}-${ip}$`,\n        `$${fl + 1}-\\\\sqrt{${n}}$`,\n        `$${fl}-\\\\sqrt{${n}}$`,\n        `$\\\\sqrt{${n}}+${fl}$`\n      ];\n      note = `정수 부분이 $${ip}$이므로 소수 부분은 $(${exprStr})-${ip}=\\\\sqrt{${n}}-${fl}$`;\n    } else if (mode === 'rootSub') {\n      const n = _R.pickNonSq(H, 10, 95);\n      const fl = Math.floor(Math.sqrt(n));\n      const a = H.randInt(1, fl);\n      ip = fl - a;\n      exprStr = `\\\\sqrt{${n}}-${a}`;\n      corr = `$\\\\sqrt{${n}}-${fl}$`;\n      dists = [\n        `$\\\\sqrt{${n}}-${fl - 1}$`,\n        `$\\\\sqrt{${n}}-${fl + 1}$`,\n        `$${fl}-\\\\sqrt{${n}}$`,\n        `$${fl + 1}-\\\\sqrt{${n}}$`,\n        `$\\\\sqrt{${n}}-${ip || fl + 2}$`\n      ];\n      note = `정수 부분이 $${ip}$이므로 소수 부분은 $(${exprStr})-${ip}=\\\\sqrt{${n}}-${fl}$`;\n    } else {\n      // mode === 'intSub': a - sqrt(n)\n      const n = _R.pickNonSq(H, 2, 48);\n      const fl = Math.floor(Math.sqrt(n));\n      const a = fl + H.randInt(2, 6);\n      ip = a - fl - 1;\n      const c = fl + 1; // (a - sqrt(n)) - (a - fl - 1) = (fl + 1) - sqrt(n)\n      exprStr = `${a}-\\\\sqrt{${n}}`;\n      corr = `$${c}-\\\\sqrt{${n}}$`;\n      dists = [\n        `$${fl}-\\\\sqrt{${n}}$`,\n        `$\\\\sqrt{${n}}-${fl}$`,\n        `$\\\\sqrt{${n}}-${c}$`,\n        `$${c + 1}-\\\\sqrt{${n}}$`,\n        `$${ip}-\\\\sqrt{${n}}$`\n      ];\n      note = `정수 부분이 $${ip}$이므로 소수 부분은 $(${exprStr})-${ip}=${c}-\\\\sqrt{${n}}$`;\n    }\n    const mc = H.buildMC(corr, dists);\n    const stem = `$${exprStr}$의 소수 부분으로 알맞은 것을 고르시오.`;\n    const sol = `${note}이다.`;\n    return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n  }\n};\n"+'\n}')(S,S);
const FN={};
FN["y91010117"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"classifyRationalMC\"](PT, H, {\"askIrr\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010118"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"classifyRationalMC\"](PT, H, {\"askIrr\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010119"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"countIrrationals\"](PT, H, {});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010120"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"realNumberConceptMC\"](PT, H, {\"askTrue\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010121"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"realNumberConceptMC\"](PT, H, {\"askTrue\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010122"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"pythagoreanNumLineMC\"](PT, H, {\"mode\":\"triSingle\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010123"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"pythagoreanNumLineMC\"](PT, H, {\"mode\":\"squareSingle\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010124"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"pythagoreanNumLineMC\"](PT, H, {\"mode\":\"twoTrianglesABCD\",\"targetIdx\":0});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010125"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"pythagoreanNumLineMC\"](PT, H, {\"mode\":\"twoTrianglesABCD\",\"targetIdx\":1});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010126"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"pythagoreanNumLineMC\"](PT, H, {\"mode\":\"twoTrianglesABCD\",\"targetIdx\":2});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010127"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"pythagoreanNumLineMC\"](PT, H, {\"mode\":\"twoTrianglesABCD\",\"targetIdx\":3});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010128"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"pythagoreanNumLineMC\"](PT, H, {\"mode\":\"refPointArc\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010129"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"pythagoreanNumLineMC\"](PT, H, {\"mode\":\"givenQFindP\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010130"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"pythagoreanNumLineMC\"](PT, H, {\"mode\":\"findABShort\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010131"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"pythagoreanNumLineMC\"](PT, H, {\"mode\":\"twoArcsSumMC\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010132"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtTableRead\"](PT, H, {\"isTen\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010133"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtTableReverseMC\"](PT, H, {});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010134"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtTableRead\"](PT, H, {\"isTen\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010135"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtShiftApprox\"](PT, H, {\"mode\":\"multSq\",\"small\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010136"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtShiftApprox\"](PT, H, {\"mode\":\"multSq\",\"small\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010137"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtShiftApprox\"](PT, H, {\"mode\":\"multSq10\",\"small\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010138"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtShiftApprox\"](PT, H, {\"mode\":\"multSq10\",\"small\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010139"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtShiftApprox\"](PT, H, {\"mode\":\"scale10\",\"decBase\":true,\"small\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010140"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtShiftApprox\"](PT, H, {\"mode\":\"scale10\",\"decBase\":true,\"small\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010141"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtShiftApprox\"](PT, H, {\"mode\":\"scale10\",\"decBase\":false,\"small\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010142"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sqrtShiftApprox\"](PT, H, {\"mode\":\"scale10\",\"decBase\":false,\"small\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010143"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"intPartShort\"](PT, H, {\"mode\":\"plain\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010144"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"intPartShort\"](PT, H, {\"mode\":\"coeff\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010145"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"intPartShort\"](PT, H, {\"mode\":\"add\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010146"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"intPartShort\"](PT, H, {\"mode\":\"rootSub\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010147"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"intPartShort\"](PT, H, {\"mode\":\"intSub\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010148"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"fracPartMC\"](PT, H, {\"mode\":\"plain\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010149"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"fracPartMC\"](PT, H, {\"mode\":\"coeff\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010150"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"fracPartMC\"](PT, H, {\"mode\":\"add\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010151"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"fracPartMC\"](PT, H, {\"mode\":\"intSub\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010152"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"fracPartMC\"](PT, H, {\"mode\":\"rootSub\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
const T=Object.keys(FN).map(id=>({id}));const NUM='①②③④⑤';
REGISTER({unit:"m3_root",types:T,make(t,seed){S.H.setSeed(seed);const q=FN[t]();
 const r={question:String(q.stem||q.question||'').replace(/\$\$/g,'$'),solution:String(q.solution||'').replace(/\$\$/g,'$'),answer:q.answer};
 const fig=q.figure||q.svg;if(fig)r.figure=fig;
 if(q.choices&&q.choices.length){r.choices=q.choices;const a=String(q.answer).split(',').map(x=>NUM.indexOf(x.trim())+1);r.answer=a.length===1?a[0]:String(q.answer);}
 else if(/^-?\d+(\.\d+)?$/.test(String(q.answer)))r.answer=Number(q.answer);
 return r;}});})();
(function(){const S={};new Function('S','globalThis','with(S){'+"(function(root) {\n  'use strict';\n\n  // ===== Seeded PRNG (Mulberry32) =====\n  let _state = 123456789;\n  function setSeed(s) {\n    _state = (Number(s) >>> 0) || 1;\n  }\n  function rand() {\n    let t = (_state += 0x6D2B79F5);\n    t = Math.imul(t ^ (t >>> 15), t | 1);\n    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);\n    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;\n  }\n  function randInt(min, max) {\n    min = Math.ceil(min); max = Math.floor(max);\n    if (max < min) { const t = min; min = max; max = t; }\n    return Math.floor(rand() * (max - min + 1)) + min;\n  }\n  function pick(arr) {\n    return arr[Math.floor(rand() * arr.length)];\n  }\n  function shuffle(arr) {\n    const a = arr.slice();\n    for (let i = a.length - 1; i > 0; i--) {\n      const j = Math.floor(rand() * (i + 1));\n      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;\n    }\n    return a;\n  }\n  function sample(arr, k) {\n    return shuffle(arr).slice(0, k);\n  }\n  function randNonZero(min, max) {\n    let v = 0;\n    for (let i = 0; i < 50; i++) {\n      v = randInt(min, max);\n      if (v !== 0) return v;\n    }\n    return 1;\n  }\n\n  // ===== Number Theory & Rational Math =====\n  function gcd(a, b) {\n    a = Math.abs(Math.trunc(a)); b = Math.abs(Math.trunc(b));\n    while (b) { const t = a % b; a = b; b = t; }\n    return a || 1;\n  }\n  function lcm(a, b) {\n    a = Math.abs(Math.trunc(a)); b = Math.abs(Math.trunc(b));\n    if (!a || !b) return 0;\n    return (a / gcd(a, b)) * b;\n  }\n  function gcdArr(arr) { return arr.reduce((acc, x) => gcd(acc, x)); }\n  function lcmArr(arr) { return arr.reduce((acc, x) => lcm(acc, x)); }\n  function isPrime(n) {\n    n = Math.trunc(n);\n    if (n < 2) return false;\n    if (n === 2 || n === 3) return true;\n    if (n % 2 === 0 || n % 3 === 0) return false;\n    for (let i = 5; i * i <= n; i += 6) {\n      if (n % i === 0 || n % (i + 2) === 0) return false;\n    }\n    return true;\n  }\n  function primeFactors(n) {\n    n = Math.abs(Math.trunc(n));\n    const map = {};\n    let d = 2;\n    while (d * d <= n) {\n      while (n % d === 0) { map[d] = (map[d] || 0) + 1; n = Math.trunc(n / d); }\n      d += (d === 2 ? 1 : 2);\n    }\n    if (n > 1) map[n] = (map[n] || 0) + 1;\n    return map; // { prime: exp }\n  }\n  function fmtPrimeFactors(map) {\n    const keys = Object.keys(map).map(Number).sort((a, b) => a - b);\n    return keys.map(p => map[p] === 1 ? `${p}` : `${p}^{${map[p]}}`).join('\\\\times ');\n  }\n  function divisorCount(n) {\n    const pf = primeFactors(n);\n    return Object.values(pf).reduce((acc, e) => acc * (e + 1), 1);\n  }\n  function divisors(n) {\n    n = Math.abs(Math.trunc(n));\n    const res = [];\n    for (let i = 1; i * i <= n; i++) {\n      if (n % i === 0) { res.push(i); if (i * i !== n) res.push(n / i); }\n    }\n    return res.sort((a, b) => a - b);\n  }\n\n  // Rational fraction helpers: { n, d } with d > 0\n  function frac(n, d = 1) {\n    if (d === 0) throw new Error('Zero denominator');\n    if (d < 0) { n = -n; d = -d; }\n    if (n === 0) return { n: 0, d: 1 };\n    const g = gcd(n, d);\n    return { n: n / g, d: d / g };\n  }\n  function fAdd(a, b) { return frac(a.n * b.d + b.n * a.d, a.d * b.d); }\n  function fSub(a, b) { return frac(a.n * b.d - b.n * a.d, a.d * b.d); }\n  function fMul(a, b) { return frac(a.n * b.n, a.d * b.d); }\n  function fDiv(a, b) { return frac(a.n * b.d, a.d * b.n); }\n  function fNeg(a) { return { n: -a.n, d: a.d }; }\n  function fAbs(a) { return { n: Math.abs(a.n), d: a.d }; }\n  function fInv(a) { return frac(a.d, a.n); }\n  function fEq(a, b) { return a.n === b.n && a.d === b.d; }\n  function fCmp(a, b) { return a.n * b.d - b.n * a.d; }\n  function fmtFrac(f, forceSign = false) {\n    const r = frac(f.n, f.d);\n    const sign = r.n < 0 ? '-' : (forceSign && r.n > 0 ? '+' : '');\n    const an = Math.abs(r.n);\n    if (r.d === 1) return `${sign}${an}`;\n    return `${sign}\\\\dfrac{${an}}{${r.d}}`;\n  }\n  function fmtSignedNum(x) {\n    return x > 0 ? `+${x}` : `${x}`;\n  }\n  function fmtParenNum(x) {\n    return x < 0 ? `(${x})` : `(+${x})`;\n  }\n  function fmtParenFrac(f, showPlus = true) {\n    const r = frac(f.n, f.d);\n    if (r.n < 0) return `(${fmtFrac(r, false)})`;\n    return `(${showPlus ? '+' : ''}${fmtFrac(r, false)})`;\n  }\n  function fmtLinear(a, b, v = 'x') {\n    let s = '';\n    if (a !== 0) {\n      if (a === 1) s += v;\n      else if (a === -1) s += `-${v}`;\n      else s += `${a}${v}`;\n    }\n    if (b !== 0) {\n      if (s === '') s += `${b}`;\n      else s += (b > 0 ? `+${b}` : `${b}`);\n    }\n    return s || '0';\n  }\n  function fmtFracLinear(fa, fb, v = 'x') {\n    const a = frac(fa.n, fa.d), b = frac(fb.n, fb.d);\n    let s = '';\n    if (a.n !== 0) {\n      if (a.n === 1 && a.d === 1) s += v;\n      else if (a.n === -1 && a.d === 1) s += `-${v}`;\n      else s += `${fmtFrac(a)}${v}`;\n    }\n    if (b.n !== 0) {\n      if (s === '') s += fmtFrac(b);\n      else s += (b.n > 0 ? `+${fmtFrac(b)}` : fmtFrac(b));\n    }\n    return s || '0';\n  }\n\n  // ===== Korean Postposition (조사) =====\n  function hasBatchim(str) {\n    const s = String(str).replace(/[\\s\\$\\\\\\{\\}\\(\\)\\[\\]\\.,]/g, '');\n    const ch = s[s.length - 1];\n    if (!ch) return false;\n    const code = ch.charCodeAt(0);\n    if (code >= 0xAC00 && code <= 0xD7A3) return (code - 0xAC00) % 28 !== 0;\n    if ('013678'.includes(ch)) return true; // 영,일,삼,육,칠,팔\n    if ('2459'.includes(ch)) return false; // 이,사,오,구\n    if ('lmnrLMNR'.includes(ch)) return true;\n    return false;\n  }\n  function josa(word, pair) {\n    const [withB, withoutB] = pair.split('/');\n    return hasBatchim(word) ? withB : withoutB;\n  }\n\n  // ===== 5-Choice Auto-Gradable Builder =====\n  function buildMC(correctStr, distractors) {\n    const seen = new Set([String(correctStr).trim()]);\n    const pool = [String(correctStr).trim()];\n    for (const d of distractors) {\n      const s = String(d).trim();\n      if (s && !seen.has(s)) {\n        seen.add(s);\n        pool.push(s);\n        if (pool.length === 5) break;\n      }\n    }\n    if (pool.length < 5) {\n      throw new Error(`buildMC needs 5 unique choices, got ${pool.length}: ${pool.join(' | ')}`);\n    }\n    const choices = shuffle(pool);\n    const ansIdx = choices.indexOf(String(correctStr).trim()) + 1;\n    return { choices, answer: String(ansIdx) };\n  }\n\n  function makeIntChoices5(correct, customDistractors = [], wrapMath = true) {\n    const c = Math.trunc(correct);\n    const cand = [...customDistractors];\n    const deltas = [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 10, -10];\n    for (const d of shuffle(deltas)) cand.push(c + d);\n    const fmt = x => wrapMath ? `$${x}$` : `${x}`;\n    const cStr = fmt(c);\n    const dStrs = [];\n    const seen = new Set([cStr]);\n    for (const x of cand) {\n      const s = fmt(Math.trunc(x));\n      if (!seen.has(s)) { seen.add(s); dStrs.push(s); if (dStrs.length >= 4) break; }\n    }\n    return buildMC(cStr, dStrs);\n  }\n\n  function makeFracChoices5(correctFrac, customDistractors = []) {\n    const c = frac(correctFrac.n, correctFrac.d);\n    const cStr = `$${fmtFrac(c)}$`;\n    const seen = new Set([cStr]);\n    const dStrs = [];\n    const tryAdd = f => {\n      if (!f || f.d === 0) return;\n      const r = frac(f.n, f.d);\n      const s = `$${fmtFrac(r)}$`;\n      if (!seen.has(s)) { seen.add(s); dStrs.push(s); }\n    };\n    for (const d of customDistractors) tryAdd(d);\n    tryAdd(fNeg(c));\n    if (c.n !== 0) tryAdd(fInv(c));\n    tryAdd(frac(c.n + 1, c.d));\n    tryAdd(frac(c.n - 1, c.d));\n    tryAdd(frac(c.n + 2, c.d));\n    tryAdd(frac(c.n, c.d + 1));\n    tryAdd(frac(c.n - 2, c.d));\n    tryAdd(frac(c.n + 3, c.d));\n    return buildMC(cStr, dStrs);\n  }\n\n  root.H = {\n    setSeed, rand, randInt, pick, shuffle, sample, randNonZero,\n    gcd, lcm, gcdArr, lcmArr, isPrime, primeFactors, fmtPrimeFactors, divisorCount, divisors,\n    frac, fAdd, fSub, fMul, fDiv, fNeg, fAbs, fInv, fEq, fCmp,\n    fmtFrac, fmtSignedNum, fmtParenNum, fmtParenFrac, fmtLinear, fmtFracLinear,\n    hasBatchim, josa, buildMC, makeIntChoices5, makeFracChoices5\n  };\n  if (!root.PT) root.PT = {};\n})(typeof globalThis !== 'undefined' ? globalThis : window);\n\n\n// ===== Official Picture_Tool Bundles (drawNumberLineK04) =====\n;(function(){\n  var __g = (typeof globalThis !== 'undefined' ? globalThis : this);\n  var __prev = __g.PT || null;\n  try { delete __g.PT; } catch(_) { __g.PT = undefined; }\n  var module = undefined, exports = undefined;\n  /* Picture_Tool standalone slim bundle. AST 도달 가능성 · 외부 파일/패키지 불필요.\n * Browser: PT.drawXxx(input); Node: const PT = require('./bundle.js');\n * 버전 확정 호출: PT.render('목록 버전', input), PT.manifest 참조.\n * 서로 다른 문맥은 상태와 보조 함수 이름이 달라 합치지 않는다.\n * HTML의 script 본문 또는 HELPERS_JS에 이 파일 전체를 붙일 수 있다.\n */\n(function(root, hostModule) {\n  const factories = Object.create(null);\nfactories[\"units/m3_trig_plus/figure_tools.js\"] = function(globalThis, window, self, global, console, setTimeout, clearTimeout, Buffer) {\nreturn function(exports, require, module, __filename, __dirname) {\n\n'use strict';\nvar FIGSTYLE = (function () {\nconst FONT = \"'Times New Roman', Georgia, 'Noto Serif KR', 'Malgun Gothic', serif\";\nconst SIZE = {label: 13,side: 13,point: 16,min: 11,max: 19};\nconst STROKE = {main: 2,mark: 1.5,dim: 0.9};\nconst SCREEN_STROKE = [[0.55, 0.85, 0.75], [0.85, 1.2, 1.0], [1.2, 1.6, 1.35], [1.6, 2.75, 1.9]];\nconst DASH = {dim: '3,2.4',hidden: '4,3.3'};\nconst SCREEN_DASH = {dim: [4, 3.2],hidden: [5.5, 4.5]};\nconst SCALE = {figure: 1.35,text: 0.8,stroke: 0.85};\nconst SERIF_FONT = FONT;\nconst DEFAULT_STROKE = '#000000';\nconst MARK_STROKE_WIDTH = STROKE.mark;\nconst TEXT_K = SCALE.text;\nconst BW = {mode: 'bw',isColor: false,outline: '#000000',unknown: '#000000',given: '#000000',pointText: '#000000',rightAngle: '#000000',shade: '#D4D4D8',getGroupColor: () => '#000000',classifyLabel: () => '#000000'};\nconst createTheme = () => BW;\nlet __LABEL_BOXES = [];\nlet __HAS_DOT = false;\nfunction renderFraction(num, den, x, y, options) {\nconst o = options || {},fs = o.fontSize || SIZE.label,fill = o.fill || DEFAULT_STROKE;\nconst w = Math.max(String(num).length, String(den).length) * fs * 0.55 + 2;\nconst one = (t, yy) => `<text x=\"${fmt(x)}\" y=\"${fmt(yy)}\" font-family=\"${FONT}\" font-size=\"${fs}\" fill=\"${fill}\" text-anchor=\"middle\" dominant-baseline=\"central\"${/^[a-z]$/.test(t) ? ' font-style=\"italic\"' : ''}>${escapeXml(t)}</text>`;\nconst sign = o.sign ? `<text x=\"${fmt(x - w / 2 - fs * 0.4)}\" y=\"${fmt(y)}\" font-family=\"${FONT}\" font-size=\"${fs}\" fill=\"${fill}\" text-anchor=\"middle\" dominant-baseline=\"central\">−</text>` : '';\nreturn sign + one(String(num), y - fs * 0.58) + `<line x1=\"${fmt(x - w / 2)}\" y1=\"${fmt(y)}\" x2=\"${fmt(x + w / 2)}\" y2=\"${fmt(y)}\" stroke=\"${fill}\" stroke-width=\"${STROKE.dim}\" />` + one(String(den), y + fs * 0.62);\n}\nfunction fmt(n) {\nreturn Number(n.toFixed(2));\n}\nfunction escapeXml(str) {\nreturn String(str)\n.replace(/&/g, '&amp;')\n.replace(/</g, '&lt;')\n.replace(/>/g, '&gt;')\n.replace(/\"/g, '&quot;');\n}\nfunction vecSub(a, b) {\nreturn {x: a.x - b.x,y: a.y - b.y};\n}\nfunction vecLen(v) {\nreturn Math.hypot(v.x, v.y);\n}\nfunction vecUnit(v) {\nconst l = vecLen(v) || 1;\nreturn {x: v.x / l,y: v.y / l};\n}\nfunction vecAdd(a, b) {\nreturn {x: a.x + b.x,y: a.y + b.y};\n}\nfunction vecScale(v, s) {\nreturn {x: v.x * s,y: v.y * s};\n}\nfunction normalizeAngle(a) {\nconst twoPi = Math.PI * 2;\nreturn ((a % twoPi) + twoPi) % twoPi;\n}\nfunction renderMathText(text, x, y, options) {\nconst opts = options || {};\nconst fontSize = opts.fontSize || 16;\nconst anchor = opts.anchor || 'middle';\nconst baseline = opts.baseline || 'central';\nconst forceItalic = Boolean(opts.italic);\nconst fill = opts.fill || DEFAULT_STROKE;\nconst fr = /^\\s*([-−]?)\\s*(?:\\((\\d+|[a-z])\\)|(\\d+))\\s*\\/\\s*(?:\\((\\d+|[a-z])\\)|(\\d+))\\s*$/.exec(String(text));\nif (fr && !opts.rotate) return renderFraction(fr[2] || fr[3], fr[4] || fr[5], x, y, {fontSize,fill,sign: fr[1]});\nconst raw = String(text).replace(/ /g, String.fromCharCode(160));\nlet inner = '';\nif (forceItalic) {\ninner = `<tspan font-style=\"italic\">${escapeXml(raw)}</tspan>`;\n} else {\nconst tokenRegex = /(cm|mm|[A-Za-z]+|[^A-Za-z]+)/g;\nconst tokens = raw.match(tokenRegex) || [raw];\ninner = tokens\n.map((tok) => {\nif (tok === 'cm' || tok === 'mm' || tok === 'm') {\nreturn `<tspan font-style=\"normal\">${escapeXml(tok)}</tspan>`;\n}\nif (/^[A-Za-z]+$/.test(tok)) {\nreturn `<tspan font-style=\"italic\">${escapeXml(tok)}</tspan>`;\n}\nreturn `<tspan font-style=\"normal\">${escapeXml(tok)}</tspan>`;\n})\n.join('');\n}\nif (inner.indexOf('font-style=\"italic\"') < 0) inner = escapeXml(raw);\nlet tx = x,ta = anchor;\nif (anchor === 'middle' && inner.indexOf('<tspan') >= 0 && /[^A-Za-z]/.test(raw)) {\nconst W = {' ': 0.25,c: 0.44,m: 0.78,i: 0.28,l: 0.28,r: 0.35,t: 0.28};\nlet w = 0;\nfor (const ch of raw) w += ch.charCodeAt(0) === 160 ? 0.25 : W[ch] != null ? W[ch] : /[A-Z]/.test(ch) ? 0.66 : 0.5;\ntx = x - (w * fontSize) / 2; ta = 'start';\n}\nreturn `<text x=\"${fmt(tx)}\" y=\"${fmt(y)}\" font-family=\"${SERIF_FONT}\" font-size=\"${fontSize}\" fill=\"${fill}\" text-anchor=\"${ta}\" dominant-baseline=\"${baseline}\"${opts.rotate ? ` transform=\"rotate(${fmt(opts.rotate)} ${fmt(x)} ${fmt(y)})\"` : ''}>${inner}</text>`;\n}\nfunction resolvePoint(pt, pointMap) {\nif (typeof pt === 'string') {\nif (!pointMap[pt]) {\nthrow new Error(`알 수 없는 점 이름입니다: \"${pt}\"`);\n}\nreturn pointMap[pt];\n}\nif (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {\nreturn pt;\n}\nthrow new Error('점 좌표 또는 점 이름이 올바르지 않습니다.');\n}\nfunction renderTicks(p1, p2, count, tickLen, color) {\nconst n = count || 1;\nconst half = (tickLen || 10) / 2;\nconst strokeCol = color || DEFAULT_STROKE;\nconst dir = vecUnit(vecSub(p2, p1));\nconst perp = {x: -dir.y,y: dir.x};\nconst mid = {x: (p1.x + p2.x) / 2,y: (p1.y + p2.y) / 2};\nconst spacing = 4.5;\nconst out = [];\nfor (let i = 0; i < n; i++) {\nconst offset = (i - (n - 1) / 2) * spacing;\nconst c = vecAdd(mid, vecScale(dir, offset));\nconst a = vecAdd(c, vecScale(perp, half));\nconst b = vecAdd(c, vecScale(perp, -half));\nout.push(\n`<line x1=\"${fmt(a.x)}\" y1=\"${fmt(a.y)}\" x2=\"${fmt(b.x)}\" y2=\"${fmt(b.y)}\" stroke=\"${strokeCol}\" stroke-width=\"${MARK_STROKE_WIDTH}\" stroke-linecap=\"round\" />`\n);\n}\nreturn out.join('\\n  ');\n}\nfunction renderParallelMarks(p1, p2, count, reverse, color) {\nconst n = count || 1;\nconst strokeCol = color || DEFAULT_STROKE;\nlet dir = vecUnit(vecSub(p2, p1));\nif (reverse) dir = vecScale(dir, -1);\nconst perp = {x: -dir.y,y: dir.x};\nconst mid = {x: (p1.x + p2.x) / 2,y: (p1.y + p2.y) / 2};\nconst spacing = 6;\nconst size = 6;\nconst out = [];\nfor (let i = 0; i < n; i++) {\nconst offset = (i - (n - 1) / 2) * spacing;\nconst tip = vecAdd(mid, vecScale(dir, offset + size * 0.4));\nconst left = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, size * 0.75));\nconst right = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, -size * 0.75));\nout.push(\n`<polyline points=\"${fmt(left.x)},${fmt(left.y)} ${fmt(tip.x)},${fmt(tip.y)} ${fmt(right.x)},${fmt(right.y)}\" fill=\"none\" stroke=\"${strokeCol}\" stroke-width=\"${MARK_STROKE_WIDTH}\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />`\n);\n}\nreturn out.join('\\n  ');\n}\nfunction collectSegments(els) {\nconst segs = [];\nconst flat = [].concat(els).join('\\n');\nlet m;\nconst reL = /<line [^>]*?x1=\"([-\\d.]+)\" y1=\"([-\\d.]+)\" x2=\"([-\\d.]+)\" y2=\"([-\\d.]+)\"/g;\nwhile ((m = reL.exec(flat))) segs.push([+m[1], +m[2], +m[3], +m[4]]);\nconst reC = /<circle cx=\"([-\\d.]+)\" cy=\"([-\\d.]+)\" r=\"([-\\d.]+)\"/g;\nwhile ((m = reC.exec(flat))) {\nconst cx0 = +m[1],cy0 = +m[2],rr = +m[3];\nif (rr > 6) for (let k = 0; k < 48; k++) { const t1 = (k * Math.PI) / 24,t2 = ((k + 1) * Math.PI) / 24; segs.push([cx0 + rr * Math.cos(t1), cy0 + rr * Math.sin(t1), cx0 + rr * Math.cos(t2), cy0 + rr * Math.sin(t2)]); }\n}\nconst reP = /<(polygon|polyline) [^>]*?points=\"([^\"]+)\"/g;\nwhile ((m = reP.exec(flat))) {\nconst pts = m[2].trim().split(/\\s+/).map((t) => t.split(',').map(Number));\nfor (let i = 0; i + 1 < pts.length; i++) segs.push([pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]]);\nif (m[1] === 'polygon' && pts.length > 2) segs.push([pts[pts.length - 1][0], pts[pts.length - 1][1], pts[0][0], pts[0][1]]);\n}\nreturn segs;\n}\nfunction boxHits(x0, y0, x1, y1) {\nreturn __LABEL_BOXES.some((q) => x0 < q.x1 && x1 > q.x0 && y0 < q.y1 && y1 > q.y0);\n}\nfunction segHitsRect(sg, x0, y0, x1, y1) {\nconst n = Math.max(2, Math.ceil(Math.hypot(sg[2] - sg[0], sg[3] - sg[1]) / 2));\nfor (let i = 0; i <= n; i++) {\nconst x = sg[0] + ((sg[2] - sg[0]) * i) / n,y = sg[1] + ((sg[3] - sg[1]) * i) / n;\nif (x >= x0 && x <= x1 && y >= y0 && y <= y1) return true;\n}\nreturn false;\n}\nfunction renderAngle(vertex, pFrom, pTo, angleSpec, bounds, theme, allEls) {\nconst spec = Object.assign({}, angleSpec || {});\nconst th = theme || createTheme();\nconst u1 = vecUnit(vecSub(pFrom, vertex));\nconst u2 = vecUnit(vecSub(pTo, vertex));\nif (spec.type === 'right') {\nconst s = spec.size || 12;\nconst c1 = vecAdd(vertex, vecScale(u1, s));\nconst c2 = vecAdd(c1, vecScale(u2, s));\nconst c3 = vecAdd(vertex, vecScale(u2, s));\nreturn `<polyline points=\"${fmt(c1.x)},${fmt(c1.y)} ${fmt(c2.x)},${fmt(c2.y)} ${fmt(c3.x)},${fmt(c3.y)}\" fill=\"none\" stroke=\"${th.rightAngle}\" stroke-width=\"${MARK_STROKE_WIDTH}\" stroke-linejoin=\"miter\" />`;\n}\nlet a1 = Math.atan2(u1.y, u1.x);\nlet a2 = Math.atan2(u2.y, u2.x);\nlet diff = normalizeAngle(a2 - a1);\nif (!spec.reflex && diff > Math.PI) {\nconst tmp = a1;\na1 = a2;\na2 = tmp;\ndiff = normalizeAngle(a2 - a1);\n} else if (spec.reflex && diff <= Math.PI) {\nconst tmp = a1;\na1 = a2;\na2 = tmp;\ndiff = normalizeAngle(a2 - a1);\n}\nconst sideMin = Math.min(Math.hypot(pFrom.x - vertex.x, pFrom.y - vertex.y), Math.hypot(pTo.x - vertex.x, pTo.y - vertex.y));\nconst r = Math.max(6, Math.min((spec.radius || 20) * 0.72, sideMin * 0.28));\nconst markCount = spec.markCount || 1;\nconst out = [];\nconst largeArc = diff > Math.PI ? 1 : 0;\nconst labelColor = spec.label ? th.classifyLabel(spec.label) : null;\nlet markColor = null;\nif (spec.mark) {\nconst groupKey =\nspec.colorGroup != null\n? `angle-custom-${spec.colorGroup}`\n: spec.mark === 'arc' && markCount > 1\n? `angle-arc-${markCount}`\n: `angle-${spec.mark}`;\nmarkColor = th.getGroupColor(groupKey);\n}\nconst arcColor = markColor || labelColor || th.outline;\nconst symColor = markColor || th.outline;\nif (spec.showArc !== false) {\nconst arcs = spec.mark === 'double-arc' ? 2 : spec.mark === 'triple-arc' ? 3 : spec.mark === 'arc' ? markCount : 1;\nfor (let i = 0; i < arcs; i++) {\nconst ri = r - i * 4;\nif (ri <= 4) continue;\nconst sx = vertex.x + ri * Math.cos(a1);\nconst sy = vertex.y + ri * Math.sin(a1);\nconst ex = vertex.x + ri * Math.cos(a1 + diff);\nconst ey = vertex.y + ri * Math.sin(a1 + diff);\nout.push(\n`<path d=\"M ${fmt(sx)} ${fmt(sy)} A ${fmt(ri)} ${fmt(ri)} 0 ${largeArc} 1 ${fmt(ex)} ${fmt(ey)}\" fill=\"none\" stroke=\"${arcColor}\" stroke-width=\"${MARK_STROKE_WIDTH}\" />`\n);\n}\n}\nconst midAngle = a1 + diff / 2;\nconst many = markCount > 1 && spec.mark && spec.mark !== 'arc';\nconst markR = spec.markRadius || (many ? r + 7 : r * 0.65);\nif (spec.mark === 'circle' && !__HAS_DOT) spec.mark = 'dot';\nif (spec.mark === 'dot' || spec.mark === 'circle' || spec.mark === 'cross' || spec.mark === 'triangle') {\nconst spread = many ? Math.min(6.5 / markR, diff / (markCount + 0.3)) : diff > 0.45 ? 0.22 : 0.16;\nfor (let i = 0; i < markCount; i++) {\nconst ang = midAngle + (i - (markCount - 1) / 2) * spread;\nconst mx = vertex.x + markR * Math.cos(ang);\nconst my = vertex.y + markR * Math.sin(ang);\nif (spec.mark === 'dot') {\nout.push(`<circle cx=\"${fmt(mx)}\" cy=\"${fmt(my)}\" r=\"2.3\" fill=\"${symColor}\" />`);\n} else if (spec.mark === 'circle') {\nout.push(\n`<circle cx=\"${fmt(mx)}\" cy=\"${fmt(my)}\" r=\"2.6\" fill=\"#FFFFFF\" stroke=\"${symColor}\" stroke-width=\"1.3\" />`\n);\n} else if (spec.mark === 'cross') {\nconst d = 2.6;\nout.push(\n`<line x1=\"${fmt(mx - d)}\" y1=\"${fmt(my - d)}\" x2=\"${fmt(mx + d)}\" y2=\"${fmt(my + d)}\" stroke=\"${symColor}\" stroke-width=\"1.3\" />`,\n`<line x1=\"${fmt(mx - d)}\" y1=\"${fmt(my + d)}\" x2=\"${fmt(mx + d)}\" y2=\"${fmt(my - d)}\" stroke=\"${symColor}\" stroke-width=\"1.3\" />`\n);\n} else if (spec.mark === 'triangle') {\nconst sz = 3.2;\nconst pA = {x: mx,y: my - sz};\nconst pB = {x: mx - sz * 0.87,y: my + sz * 0.6};\nconst pC = {x: mx + sz * 0.87,y: my + sz * 0.6};\nout.push(\n`<polygon points=\"${fmt(pA.x)},${fmt(pA.y)} ${fmt(pB.x)},${fmt(pB.y)} ${fmt(pC.x)},${fmt(pC.y)}\" fill=\"#FFFFFF\" stroke=\"${symColor}\" stroke-width=\"1.2\" />`\n);\n}\n}\n}\nif (spec.label) {\nconst labelDist = Math.min(spec.labelDistance || r + 14, r + 16);\nlet lx = vertex.x + labelDist * Math.cos(midAngle) + (spec.dx || 0);\nlet ly = vertex.y + labelDist * Math.sin(midAngle) + (spec.dy || 0);\nlet leader = null;\nlet smallFs = null;\nif (allEls && spec.dx == null && spec.dy == null) {\nconst segs = collectSegments(allEls);\nconst fs = Math.min(spec.fontSize || 13, 13);\nlet bw = Math.max(14, String(spec.label).length * fs * 0.6) / 2 + 3;\nlet bh = fs * 0.55 + 2.5;\nconst hit = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);\nconst tryList = (dists, offs) => {\nfor (const d of dists) for (const o of offs) {\nconst a = midAngle + o;\nconst x = vertex.x + d * Math.cos(a),y = vertex.y + d * Math.sin(a);\nif (!hit(x, y)) return {x,y,a,d};\n}\nreturn null;\n};\nlet best = null;\nfor (const [wk, hk, pad, gap, far] of [[0.5, 0.4, 2.8, 5, 20], [0.48, 0.34, 2, 3.5, 42], [0.43, 0.32, 0.6, 3, 46]]) {\nif (best) break;\nconst hw = (Math.max(1.4, String(spec.label).length) * fs * TEXT_K * wk) / 2,hh = fs * TEXT_K * hk;\nconst offs = [0, 0.05, -0.05, 0.1, -0.1, 0.16, -0.16, 0.22, -0.22, 0.28, -0.28].filter((o) => Math.abs(o) < diff / 2 - 0.1);\nfor (let d = r + 7; d <= Math.min(r + far, sideMin - 9) && !best; d += 1) {\nfor (const o of offs) {\nconst a = midAngle + o;\nif (d - r < Math.abs(Math.cos(a)) * hw + Math.abs(Math.sin(a)) * hh + gap) continue;\nconst x = vertex.x + d * Math.cos(a),y = vertex.y + d * Math.sin(a);\nconst W = hw + pad,H = hh + pad;\nif (segs.some((sg) => segHitsRect(sg, x - W, y - H, x + W, y + H)) || boxHits(x - W, y - H, x + W, y + H)) continue;\nbest = {x,y,a,d};\nbreak;\n}\n}\n}\nif (!best && hit(lx, ly)) {\nconst inside = [];\nfor (let d = r + 10; d <= Math.min(r + 46, sideMin - 11); d += 4) inside.push(d);\nbest = tryList(inside, [0, 0.12, -0.12, 0.25, -0.25, 0.4, -0.4].filter((o) => Math.abs(o) < diff / 2 + 0.01));\nif (!best) {\nconst bw0 = bw,bh0 = bh; bw -= 1.5; bh -= 1;\nconst deeper = [];\nfor (let d = r + 10; d <= Math.min(r + 62, sideMin - 11); d += 2) deeper.push(d);\nbest = tryList(deeper, [0, 0.04, -0.04, 0.08, -0.08, 0.14, -0.14, 0.22, -0.22].filter((o) => Math.abs(o) < diff / 2 - 0.02));\nbw = bw0; bh = bh0;\n}\nif (!best) {\nconst bw1 = bw,bh1 = bh,len = Math.max(1.4, String(spec.label).length);\nfor (const f of [11, 10, 9]) {\nbw = (len * f * 0.55) / 2 + 0.5; bh = f * 0.42 + 0.3;\nconst ds = [];\nfor (let d = r + 4; d <= Math.min(r + 55, sideMin - 5); d += 1) ds.push(d);\nbest = tryList(ds, [0, 0.03, -0.03, 0.07, -0.07, 0.12, -0.12, 0.18, -0.18, 0.26, -0.26].filter((o) => Math.abs(o) < diff / 2 - 0.02));\nif (best) { smallFs = f; break; }\n}\nbw = bw1; bh = bh1;\n}\nif (!best) {\nconst far = [];\nfor (let d = r + 16; d <= r + 70; d += 4) far.push(d);\nbest = tryList(far, [0, 0.3, -0.3, 0.6, -0.6, 0.9, -0.9, 1.2, -1.2, 1.6, -1.6, 2.2, -2.2, Math.PI]);\nif (best) leader = best;\n}\n}\nif (best) { lx = best.x; ly = best.y; }\n}\nif (allEls) {\nconst fs3 = Math.min(spec.fontSize || 13, 13);\nconst bw3 = Math.max(14, String(spec.label).length * fs3 * 0.62) / 2 + 3,bh3 = fs3 * 0.55 + 3;\n__LABEL_BOXES.push({x0: lx - bw3,y0: ly - bh3,x1: lx + bw3,y1: ly + bh3});\n}\nif (bounds) {\nexpandBounds(bounds, lx, ly, 18);\n}\nif (leader) {\nconst ux = Math.cos(leader.a),uy = Math.sin(leader.a);\nconst sx = vertex.x + r * 0.55 * Math.cos(midAngle),sy = vertex.y + r * 0.55 * Math.sin(midAngle);\nconst ex = lx - ux * 12,ey = ly - uy * 9;\nconst lc = labelColor || th.outline;\nout.push(`<line data-leader=\"1\" x1=\"${fmt(ex)}\" y1=\"${fmt(ey)}\" x2=\"${fmt(sx)}\" y2=\"${fmt(sy)}\" stroke=\"${lc}\" stroke-width=\"1\" />`);\nconst g = Math.atan2(sy - ey, sx - ex);\nconst hx = (t) => sx - 6 * Math.cos(g + t),hy = (t) => sy - 6 * Math.sin(g + t);\nout.push(`<polyline points=\"${fmt(hx(0.4))},${fmt(hy(0.4))} ${fmt(sx)},${fmt(sy)} ${fmt(hx(-0.4))},${fmt(hy(-0.4))}\" fill=\"none\" stroke=\"${lc}\" stroke-width=\"1\" />`);\n}\nout.push(renderMathText(spec.label, lx, ly, {fontSize: smallFs || Math.min(spec.fontSize || 13, 13),fill: labelColor}));\n}\nreturn out.join('\\n  ');\n}\nfunction createBounds() {\nreturn {minX: Infinity,minY: Infinity,maxX: -Infinity,maxY: -Infinity};\n}\nfunction expandBounds(b, x, y, pad) {\nconst p = pad || 0;\nif (x - p < b.minX) b.minX = x - p;\nif (y - p < b.minY) b.minY = y - p;\nif (x + p > b.maxX) b.maxX = x + p;\nif (y + p > b.maxY) b.maxY = y + p;\n}\nfunction wrapSvg(elements, bounds, options) {\nconst opts = options || {};\nconst pad = opts.padding != null ? opts.padding : 28;\nconst minX = isFinite(bounds.minX) ? bounds.minX - pad : 0;\nconst minY = isFinite(bounds.minY) ? bounds.minY - pad : 0;\nconst maxX = isFinite(bounds.maxX) ? bounds.maxX + pad : 260;\nconst maxY = isFinite(bounds.maxY) ? bounds.maxY + pad : 220;\nconst vbW = Math.max(80, fmt(maxX - minX));\nconst vbH = Math.max(80, fmt(maxY - minY));\nconst width = opts.width || vbW;\nconst height = opts.height || vbH;\nconst bg = opts.background ? `<rect x=\"${fmt(minX)}\" y=\"${fmt(minY)}\" width=\"${vbW}\" height=\"${vbH}\" fill=\"${opts.background}\" />` : '';\nreturn `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"${fmt(minX)} ${fmt(minY)} ${vbW} ${vbH}\" width=\"${width}\" height=\"${height}\">\n  ${bg}\n  ${elements.filter(Boolean).join('\\n  ')}\n</svg>`;\n}\nfunction renderSideLength(p1, p2, label, pts, bounds, th, opt) {\nconst o = opt || {},out = [],t = String(label);\nconst dx = p2.x - p1.x,dy = p2.y - p1.y,L = Math.hypot(dx, dy) || 1;\nconst mx = (p1.x + p2.x) / 2,my = (p1.y + p2.y) / 2;\nlet nx = -dy / L,ny = dx / L;\nconst side = pts.map((q) => (q.x - mx) * nx + (q.y - my) * ny);\nconst pos = side.filter((v) => v > 4).length,neg = side.filter((v) => v < -4).length;\nif (pos > neg) { nx = -nx; ny = -ny; }\nconst outer = pos === 0 || neg === 0;\nconst half = Math.max(8, t.length * 3.4);\nif (outer && L >= half * 2 + 18) {\nconst b = o.bulge || Math.max(14, Math.min(24, L * 0.15));\nconst cx = mx + nx * b * 2,cy = my + ny * b * 2,lx = mx + nx * b + (o.dx || 0),ly = my + ny * b + (o.dy || 0);\nout.push(`<path d=\"M ${fmt(p1.x)} ${fmt(p1.y)} Q ${fmt(cx)} ${fmt(cy)} ${fmt(p2.x)} ${fmt(p2.y)}\" fill=\"none\" stroke=\"${th.outline}\" stroke-width=\"0.9\" stroke-dasharray=\"${DASH.dim}\" />`);\nout.push(`<rect x=\"${fmt(lx - half)}\" y=\"${fmt(ly - 7.5)}\" width=\"${fmt(half * 2)}\" height=\"15\" fill=\"#FFFFFF\" stroke=\"none\" />`);\nout.push(renderMathText(t, lx, ly, {fontSize: 13,fill: th.pointText}));\n__LABEL_BOXES.push({x0: lx - half,y0: ly - 9,x1: lx + half,y1: ly + 9});\nexpandBounds(bounds, lx, ly, half + 4);\n} else {\nlet ang = (Math.atan2(dy, dx) * 180) / Math.PI;\nif (ang > 90) ang -= 180;\nif (ang <= -90) ang += 180;\nconst d = o.ticks ? 12 : 9,lx = mx + nx * d + (o.dx || 0),ly = my + ny * d + (o.dy || 0);\nout.push(renderMathText(t, lx, ly, {fontSize: 13,fill: th.pointText,rotate: ang}));\n__LABEL_BOXES.push({x0: lx - 9,y0: ly - 9,x1: lx + 9,y1: ly + 9});\nexpandBounds(bounds, lx, ly, half);\n}\nreturn out.join('\\n  ');\n}\nfunction renderPointLabels(pointMap, labelSpecs, center, bounds, theme, allEls) {\nconst th = theme || createTheme();\nconst out = [];\nconst specs = labelSpecs || [];\nconst seen = {};\nconst segs = allEls ? collectSegments(allEls) : null;\nfor (let i = 0; i < specs.length; i++) {\nconst item = typeof specs[i] === 'string' ? {point: specs[i]} : specs[i];\nconst nameKey = String(item.text || item.label || item.point) + '@' + item.point;\nif (seen[nameKey]) continue;\nseen[nameKey] = true;\nconst pt = !pointMap[item.point] && item.x != null && item.y != null ? {x: item.x,y: item.y} : resolvePoint(item.point, pointMap);\nconst dir = vecUnit(vecSub(pt, center));\nconst offset = item.distance != null ? item.distance : 15;\nlet lx = item.x != null ? item.x : pt.x + dir.x * offset + (item.dx || 0);\nlet ly = item.y != null ? item.y : pt.y + dir.y * offset + (item.dy || 0);\nif (segs && item.auto) {\nlx = item.ax; ly = item.ay;\nconst bwA = 11,bhA = 10;\nconst badA = (x, y) => segs.some((sg) => segHitsRect(sg, x - bwA, y - bhA, x + bwA, y + bhA)) || boxHits(x - bwA, y - bhA, x + bwA, y + bhA);\nif (badA(lx, ly)) {\nconst baseA = Math.atan2(item.ay - pt.y, item.ax - pt.x);\nlet foundA = null;\nfor (const d of [14, 18, 23, 29]) {\nfor (let k = 0; k < 16 && !foundA; k++) {\nconst o = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 8);\nconst x = pt.x + d * Math.cos(baseA + o),y = pt.y + d * Math.sin(baseA + o);\nif (!badA(x, y)) foundA = {x,y};\n}\nif (foundA) break;\n}\nif (foundA) { lx = foundA.x; ly = foundA.y; }\n}\n__LABEL_BOXES.push({x0: lx - bwA,y0: ly - bhA,x1: lx + bwA,y1: ly + bhA});\n} else if (segs && item.x == null && item.y == null && item.dx == null && item.dy == null) {\nconst txt = String(item.text || item.label || item.point);\nconst bw = Math.max(8, txt.length * 9) / 2 + 2,bh = 10;\nconst bad = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);\nif (bad(lx, ly)) {\nconst base = Math.atan2(dir.y, dir.x);\nlet found = null;\nconst others = Object.keys(pointMap).filter((k) => k !== item.point).map((k) => pointMap[k]);\nconst farness = (c) => Math.min(...others.map((q) => Math.hypot(q.x - c.x, q.y - c.y)), 999);\nconst roomy = (x, y, m) => !segs.some((sg) => segHitsRect(sg, x - bw - m, y - bh - m, x + bw + m, y + bh + m)) && !boxHits(x - bw - m, y - bh - m, x + bw + m, y + bh + m);\nconst dist0 = Math.hypot(pt.x - center.x, pt.y - center.y);\nconst outward = (c) => Math.hypot(c.x - center.x, c.y - center.y) >= dist0 + 4;\nfor (const [margin, onlyOut] of [[4, true], [0, true], [4, false], [0, false]]) {\nfor (const o of [0.4, 0.7, 1.0, 1.3, 1.7, 2.2]) {\nconst cands = [];\nfor (const d of onlyOut ? [offset, offset + 4, offset + 8, offset + 13, offset + 18] : [offset, offset + 4, offset + 8]) {\nfor (const sg of [1, -1]) {\nconst c = {x: pt.x + d * Math.cos(base + sg * o),y: pt.y + d * Math.sin(base + sg * o)};\nif (roomy(c.x, c.y, margin) && (!onlyOut || outward(c))) cands.push(c);\n}\nif (cands.length) break;\n}\nif (cands.length) { found = cands.sort((u, v) => farness(v) - farness(u))[0]; break; }\n}\nif (found) break;\n}\nif (found) { lx = found.x; ly = found.y; }\n}\n__LABEL_BOXES.push({x0: lx - bw,y0: ly - bh,x1: lx + bw,y1: ly + bh});\n}\nexpandBounds(bounds, lx, ly, 12);\nout.push(\nrenderMathText(item.text || item.label || item.point, lx, ly, {fontSize: item.fontSize || 16,italic: item.italic != null ? item.italic : /^[A-Za-z]$/.test(item.text || item.label || item.point),fill: item.fill || th.pointText})\n);\n}\nreturn out.join('\\n  ');\n}\nfunction normalize(svg) {\nsvg = String(svg);\nconst root = /<svg\\b[^>]*>/.exec(svg);\nif (!root || root[0].indexOf('data-figstyle') >= 0) return svg;\nconst vb = /viewBox=[\"']\\s*[-\\d.]+[ ,]+[-\\d.]+[ ,]+([\\d.]+)/.exec(root[0]),w = /\\swidth=[\"']([\\d.]+)(?:px)?[\"']/.exec(root[0]);\nconst k = vb && w && +vb[1] > 0 && +w[1] > 0 ? w[1] / vb[1] : 1;\nconst n = (v) => String(Math.round(v * 100) / 100);\nconst attr = (s, name) => { const m = new RegExp('(?:^|\\\\s)' + name + '=([\"\\'])(.*?)\\\\1').exec(s); return m ? m[2] : null; };\nsvg = svg.replace(/<([a-zA-Z][\\w-]*)((?:\\s+[^\\s<>=\\/]+(?:\\s*=\\s*(?:\"[^\"]*\"|'[^']*'))?)*)(\\s*\\/?)>/g, (all, tag, a, end) => {\nif (!a) return all;\na = a.replace(/(\\sfont-family=)(?:\"([^\"]*)\"|'([^']*)')/g, (m, p, v1, v2) => (/mono|courier|consolas/i.test(v1 || v2) ? m : `${p}\"${FONT}\"`));\na = a.replace(/(font-family:\\s*)(?![^;\"]*(?:mono|ourier|onsolas))[^;\"]+/g, '$1Times New Roman, Georgia, Malgun Gothic, serif');\na = a.replace(/(\\sfont-size=[\"']|font-size:\\s*)([\\d.]+)(?=(?:px)?\\s*[\"';])/g, (m, p, v) => {\nconst e = v * k;\nif (e < SIZE.min - 0.05) return p + n(Math.min(SIZE.min / k, v * 1.2));\nif (e > SIZE.max + 0.05) return p + n(SIZE.max / k);\nreturn m;\n});\nif (tag !== 'text' && tag !== 'tspan' && !/^(#fff(fff)?|white)$/i.test(attr(a, 'stroke') || '')) {\na = a.replace(/(\\sstroke-width=[\"']|stroke-width:\\s*)([\\d.]+)(?=(?:px)?\\s*[\"';])/g, (m, p, v) => {\nconst e = v * k,b = SCREEN_STROKE.find((r) => e >= r[0] && e < r[1]);\nreturn b ? p + n(b[2] / k) : m;\n});\n}\na = a.replace(/(\\sstroke-dasharray=[\"']|stroke-dasharray:\\s*)([\\d.]+)[ ,]+([\\d.]+)(?=\\s*[\"';])/g, (m, p, d1, d2) => {\nconst e = d1 * k;\nif (e <= 2.2 || e > 7.5 || d2 * k > 10) return m;\nconst t = e <= 4.7 ? SCREEN_DASH.dim : SCREEN_DASH.hidden;\nreturn p + n(t[0] / k) + ',' + n(t[1] / k);\n});\na = a.replace(/(\\s(?:fill|stroke)=[\"'])#(?:000|111|111111|111827|222|222222)(?=[\"'])/g, '$1#000000');\nif (tag === 'line' && /marker-(start|mid|end)=/.test(a) && attr(a, 'data-leader') == null) {\nconst len = Math.hypot(attr(a, 'x2') - attr(a, 'x1'), attr(a, 'y2') - attr(a, 'y1')) * k;\nif (len < 14) a = a.replace(/\\smarker-(start|mid|end)=(?:\"[^\"]*\"|'[^']*')/g, '');\n}\nreturn '<' + tag + a + end + '>';\n});\nconst hasFamily = /(?:^|\\s)font-family=/.test(root[0]);\nreturn svg.replace(/<svg\\b/, `<svg data-figstyle=\"1\"${hasFamily ? '' : ` font-family=\"${FONT}\"`}`);\n}\nfunction declutter(svg) {\nif (/transform=\\s*[\"'](?!rotate)|<pattern\\b|<mask|clip-path/.test(svg) || svg.indexOf('<svg', 5) > 0) return svg;\nconst at = (s, k) => { const m = new RegExp('(?:^|[ \\\\t\\\\n])' + k + '=\"([^\"]*)\"').exec(s); return m ? m[1] : null; };\nconst root = /<svg\\b[^>]*>/.exec(svg)[0];\nconst vb = (at(root, 'viewBox') || '').split(/[ ,]+/).map(Number);\nif (vb.length !== 4) return svg;\nconst k = parseFloat(at(root, 'width')) / vb[2] || 1;\nconst blank = svg.replace(/<(defs|marker)\\b[\\s\\S]*?<\\/\\1>/g, (m) => ' '.repeat(m.length));\nconst T = [],twins = [];\nfor (const m of blank.matchAll(/<text\\b([^>]*)>([\\s\\S]*?)<\\/text>/g)) {\nconst a = m[1],t = m[2].replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, 'x').trim();\nconst fs = +(at(a, 'font-size') || 13),x = +at(a, 'x'),y = +at(a, 'y');\nif (!t || at(a, 'x') == null || !isFinite(x) || !isFinite(y)) continue;\nif (/stroke(=\"|:\\s*)#fff/i.test(a) && /fill(=\"|:\\s*)#fff/i.test(a)) { twins.push({i: m.index,all: m[0],key: x + ',' + y + t}); continue; }\nconst w = [...t].reduce((s, ch) => s + (/[ .,°()\\-+−]/.test(ch) ? 0.36 : /[가-힣]/.test(ch) ? 0.95 : 0.52), 0) * fs;\nconst an = at(a, 'text-anchor') || 'start';\nconst cx = an === 'middle' ? x : an === 'end' ? x - w / 2 : x + w / 2;\nconst cy = /central|middle/.test(a) ? y : y - fs * 0.33;\nconst r = /rotate\\(\\s*(-?[\\d.]+)(?:[ ,]+(-?[\\d.]+)[ ,]+(-?[\\d.]+))?/.exec(a);\nconst th = r ? (r[1] * Math.PI) / 180 : 0,ox = r ? +(r[2] || 0) : 0,oy = r ? +(r[3] || 0) : 0;\nconst wx = r ? ox + (cx - ox) * Math.cos(th) - (cy - oy) * Math.sin(th) : cx;\nconst wy = r ? oy + (cx - ox) * Math.sin(th) + (cy - oy) * Math.cos(th) : cy;\nconst target = /\\d.*(°|cm|(?<![a-z])m(?![a-z]))|[xy]\\s*°|°\\s*[+\\-−]/.test(t);\nT.push({i: m.index,all: m[0],key: x + ',' + y + t,t,x: wx,y: wy,hw: w / 2,hh: fs * 0.3,th,target});\n}\nif (!T.some((b) => b.target)) return svg;\nconst seg = [];\nconst push = (p, q, dash) => { if (p.concat(q).every(isFinite)) seg.push({p,q,dash}); };\nfor (const m of blank.matchAll(/<(line|polygon|polyline|path|circle)\\b([^>]*)>/g)) {\nconst tag = m[1],a = m[2],st = at(a, 'stroke');\nif (!st || st === 'none' || /^(#fff(fff)?|white)$/i.test(st) || /transform=/.test(a)) continue;\nconst d = /dasharray/.test(a);\nif (tag === 'line') push([+at(a, 'x1'), +at(a, 'y1')], [+at(a, 'x2'), +at(a, 'y2')], d);\nelse if (tag === 'circle') {\nconst c = [+at(a, 'cx'), +at(a, 'cy')],r = +at(a, 'r');\nfor (let j = 0; j < 36; j++) push([c[0] + r * Math.cos(j / 36 * 2 * Math.PI), c[1] + r * Math.sin(j / 36 * 2 * Math.PI)], [c[0] + r * Math.cos((j + 1) / 36 * 2 * Math.PI), c[1] + r * Math.sin((j + 1) / 36 * 2 * Math.PI)], d);\n} else if (tag !== 'path') {\nconst P = (at(a, 'points') || '').trim().split(/\\s+/).map((s) => s.split(',').map(Number));\nfor (let i = 0; i + 1 < P.length; i++) push(P[i], P[i + 1], d);\nif (tag === 'polygon' && P.length > 2) push(P[P.length - 1], P[0], d);\n} else {\nlet cur = null,start = null;\nfor (const c of (at(a, 'd') || '').matchAll(/([MLQAZHVCmlqazhvc])([^MLQAZHVCmlqazhvc]*)/g)) {\nconst v = (c[2].match(/-?[\\d.]+/g) || []).map(Number),op = c[1];\nif (op === 'M') { cur = [v[0], v[1]]; start = cur; for (let i = 2; i + 1 < v.length; i += 2) { push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; } }\nelse if (op === 'L') for (let i = 0; i + 1 < v.length; i += 2) { if (cur) push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; }\nelse if (op === 'Q' && cur) { const s = cur; for (let j = 1; j <= 12; j++) { const u = j / 12,n = [0, 1].map((e) => (1 - u) * (1 - u) * s[e] + 2 * u * (1 - u) * v[e] + u * u * v[2 + e]); push(cur, n, d); cur = n; } }\nelse if (op === 'Z' && cur && start) { push(cur, start, d); cur = start; }\nelse cur = v.length >= 2 ? [v[v.length - 2], v[v.length - 1]] : null;\n}\n}\n}\nconst inside = (s, cx, cy, hw, hh, th) => {\nconst f = (p) => { const dx = p[0] - cx,dy = p[1] - cy; return [dx * Math.cos(th) + dy * Math.sin(th), -dx * Math.sin(th) + dy * Math.cos(th)]; };\nconst A = f(s.p),B = f(s.q); let lo = 0,hi = 1;\nfor (const e of [0, 1]) {\nconst h = e ? hh : hw,v = B[e] - A[e];\nif (Math.abs(v) < 1e-9) { if (Math.abs(A[e]) > h) return 0; continue; }\nlet t0 = (-h - A[e]) / v,t1 = (h - A[e]) / v; if (t0 > t1) [t0, t1] = [t1, t0];\nlo = Math.max(lo, t0); hi = Math.min(hi, t1);\n}\nreturn hi > lo ? (hi - lo) * Math.hypot(B[0] - A[0], B[1] - A[1]) : 0;\n};\nconst cross = (a, b, c, d) => {\nconst o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));\nreturn o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0;\n};\nconst edits = [];\nfor (const b of T) {\nif (!b.target) continue;\nconst hit = seg.filter((s) => inside(s, b.x, b.y, b.hw, b.hh, b.th) > 1.5 / k);\nif (!hit.length) continue;\nif (hit.every((s) => s.dash)) {\nif (!/paint-order/.test(b.all) && !twins.some((w) => w.key === b.key)) edits.push({b,halo: true});\ncontinue;\n}\nconst g = 1 / k;\nlet best = null;\nfor (let d = 2; d <= 18 && !best; d += 1) {\nfor (let j = 0; j < 24 && !best; j++) {\nconst x = b.x + d * g * Math.cos(j / 24 * 2 * Math.PI),y = b.y + d * g * Math.sin(j / 24 * 2 * Math.PI);\nif (x - b.hw < vb[0] || x + b.hw > vb[0] + vb[2] || y - b.hh < vb[1] || y + b.hh > vb[1] + vb[3]) continue;\nif (seg.some((s) => inside(s, x, y, b.hw + g, b.hh + g, b.th) > 0)) continue;\nif (T.some((o) => o !== b && Math.abs(o.x - x) < o.hw + b.hw && Math.abs(o.y - y) < o.hh + b.hh + 2 * g)) continue;\nif (seg.some((s) => inside(s, b.x, b.y, 1.5 * g, 1.5 * g, 0) === 0 && cross([b.x, b.y], [x, y], s.p, s.q))) continue;\nbest = {x,y};\n}\n}\nif (best) { edits.push({b,dx: best.x - b.x,dy: best.y - b.y}); b.x = best.x; b.y = best.y; }\n}\nconst n = (v) => String(Math.round(v * 100) / 100);\nconst whites = [];\nfor (const e of edits.slice()) if (!e.halo) for (const w of twins) if (w.key === e.b.key) edits.push({b: w,dx: e.dx,dy: e.dy,twin: true});\nfor (const e of edits.sort((p, q) => q.b.i - p.b.i)) {\nconst b = e.b;\nlet s = b.all;\nif (e.halo) {\nconst css = `paint-order:stroke;stroke:#ffffff;stroke-width:${n(5 / k)}px;stroke-linejoin:round;`;\ns = /^<text\\b[^>]*\\sstyle=\"/.test(s) ? s.replace(/(\\sstyle=\")/, '$1' + css) : s.replace('<text', `<text style=\"${css}\"`);\n} else {\ns = s.replace(/(<(?:text|tspan)\\b[^>]*?\\sx=\")(-?[\\d.]+)/g, (m, p, v) => p + n(+v + e.dx))\n.replace(/(<(?:text|tspan)\\b[^>]*?\\sy=\")(-?[\\d.]+)/g, (m, p, v) => p + n(+v + e.dy))\n.replace(/rotate\\(\\s*(-?[\\d.]+)[ ,]+(-?[\\d.]+)[ ,]+(-?[\\d.]+)/, (m, r, ox, oy) => `rotate(${r} ${n(+ox + e.dx)} ${n(+oy + e.dy)}`);\nif (!e.twin) whites.push({x: b.x - e.dx,y: b.y - e.dy,dx: e.dx,dy: e.dy});\n}\nsvg = svg.slice(0, b.i) + s + svg.slice(b.i + b.all.length);\n}\nif (whites.length) svg = svg.replace(/<rect\\b[^>]*>/g, (r) => {\nif (!/fill=\"(#fff(fff)?|white)\"/i.test(r)) return r;\nconst x = +at(r, 'x'),y = +at(r, 'y'),w = +at(r, 'width'),h = +at(r, 'height');\nconst m = whites.find((q) => h < 30 && Math.abs(x + w / 2 - q.x) < 3 && Math.abs(y + h / 2 - q.y) < 4);\nreturn m ? r.replace(/(\\sx=\")[^\"]*/, '$1' + n(x + m.dx)).replace(/(\\sy=\")[^\"]*/, '$1' + n(y + m.dy)) : r;\n});\nreturn svg;\n}\nfunction install(mod) {\nconst base = mod.exports && mod.exports.renderFigure;\nif (!base || base.__figstyle) return;\nconst wrapped = function () { const s = normalize(base.apply(this, arguments)); return api.declutterOn ? declutter(s) : s; };\nwrapped.__figstyle = true;\nmod.exports.renderFigure = wrapped;\n}\nconst using = (boxes, fn) => { __LABEL_BOXES = boxes || []; return fn(); };\nconst core = {text: renderMathText,ticks: renderTicks,parallel: renderParallelMarks,segments: collectSegments,segHitsRect,createBounds,expandBounds,wrapSvg,angle: (b, hasDot, ...args) => { __HAS_DOT = hasDot; return using(b, () => renderAngle(...args)); },sideLength: (b, ...args) => using(b, () => renderSideLength(...args)),pointLabels: (b, ...args) => using(b, () => renderPointLabels(...args))};\nconst api = {install,core};\nreturn api;\n})();\nFIGSTYLE.declutterOn = true;\nconst DEFAULT_STROKE = '#000000';\nconst MARK_STROKE_WIDTH = 1.5;\nconst SHADE_GRAY = '#D4D4D8';\nconst SERIF_FONT = \"'Times New Roman', Georgia, 'Noto Serif KR', serif\";\nconst COLOR_PALETTE = {outline: '#1e3a8a',unknown: '#dc2626',given: '#2563eb',pointText: '#000000',shade: '#bfdbfe',groups: ['#16a34a', '#ea580c', '#7c3aed']};\nfunction createTheme(spec) {\nconst mode = spec && spec.theme === 'color' ? 'color' : 'bw';\nconst isColor = mode === 'color';\nconst groupMap = {};\nlet groupIndex = 0;\nreturn {mode,isColor,outline: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,unknown: isColor ? COLOR_PALETTE.unknown : DEFAULT_STROKE,given: isColor ? COLOR_PALETTE.given : DEFAULT_STROKE,pointText: isColor ? COLOR_PALETTE.pointText : DEFAULT_STROKE,rightAngle: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,shade: isColor ? COLOR_PALETTE.shade : SHADE_GRAY,getGroupColor(key) {\nif (!isColor) return DEFAULT_STROKE;\nif (!groupMap[key]) {\ngroupMap[key] = COLOR_PALETTE.groups[groupIndex % COLOR_PALETTE.groups.length];\ngroupIndex += 1;\n}\nreturn groupMap[key];\n},resolveShadeFill(shade, fill) {\nif (shade === 'gray' || shade === true) {\nreturn isColor ? COLOR_PALETTE.shade : SHADE_GRAY;\n}\nif (isColor && (fill === SHADE_GRAY || fill === 'gray' || fill === 'lightgray')) {\nreturn COLOR_PALETTE.shade;\n}\nreturn fill || 'none';\n},classifyLabel(label) {\nif (!isColor) return DEFAULT_STROKE;\nconst s = String(label == null ? '' : label).trim();\nif (!s) return DEFAULT_STROKE;\nconst stripped = s\n.replace(/(?:^|[\\d\\s.])(cm²|mm²|m²|cm|mm|m)(?![A-Za-z])/g, '')\n.replace(/π/g, '');\nreturn /[A-Za-z]/.test(stripped) ? COLOR_PALETTE.unknown : COLOR_PALETTE.given;\n}};\n}\nfunction rad(deg) {\nreturn (deg * Math.PI) / 180;\n}\nfunction deg(radVal) {\nreturn (radVal * 180) / Math.PI;\n}\nfunction fmt(n) {\nreturn Number(n.toFixed(2));\n}\nfunction escapeXml(str) {\nreturn String(str)\n.replace(/&/g, '&amp;')\n.replace(/</g, '&lt;')\n.replace(/>/g, '&gt;')\n.replace(/\"/g, '&quot;');\n}\nfunction vecSub(a, b) {\nreturn {x: a.x - b.x,y: a.y - b.y};\n}\nfunction vecLen(v) {\nreturn Math.hypot(v.x, v.y);\n}\nfunction vecUnit(v) {\nconst l = vecLen(v) || 1;\nreturn {x: v.x / l,y: v.y / l};\n}\nfunction vecAdd(a, b) {\nreturn {x: a.x + b.x,y: a.y + b.y};\n}\nfunction vecScale(v, s) {\nreturn {x: v.x * s,y: v.y * s};\n}\nfunction dist(a, b) {\nreturn Math.hypot(a.x - b.x, a.y - b.y);\n}\nfunction normalizeAngle(a) {\nconst twoPi = Math.PI * 2;\nreturn ((a % twoPi) + twoPi) % twoPi;\n}\nfunction renderMathText(text, x, y, options) { return FIGSTYLE.core.text(text, x, y, options); }\nfunction resolvePoint(pt, pointMap) {\nif (typeof pt === 'string') {\nif (!pointMap[pt]) {\nthrow new Error(`알 수 없는 점 이름입니다: \"${pt}\"`);\n}\nreturn pointMap[pt];\n}\nif (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {\nreturn pt;\n}\nthrow new Error('점 좌표 또는 점 이름이 올바르지 않습니다.');\n}\nfunction renderTicks(p1, p2, count, tickLen, color) { return FIGSTYLE.core.ticks(p1, p2, count, tickLen, color); }\nfunction renderParallelMarks(p1, p2, count, reverse, color) { return FIGSTYLE.core.parallel(p1, p2, count, reverse, color); }\nfunction collectSegments(els) { return FIGSTYLE.core.segments(els); }\nlet __LABEL_BOXES = [];\nlet __HAS_DOT = false;\nfunction boxHits(x0, y0, x1, y1) {\nreturn __LABEL_BOXES.some((q) => x0 < q.x1 && x1 > q.x0 && y0 < q.y1 && y1 > q.y0);\n}\nfunction segHitsRect(sg, x0, y0, x1, y1) { return FIGSTYLE.core.segHitsRect(sg, x0, y0, x1, y1); }\nfunction renderAngle(vertex, pFrom, pTo, angleSpec, bounds, theme, allEls) { return FIGSTYLE.core.angle(__LABEL_BOXES, __HAS_DOT, vertex, pFrom, pTo, angleSpec, bounds, theme || createTheme(), allEls); }\nfunction createBounds() { return FIGSTYLE.core.createBounds(); }\nfunction expandBounds(b, x, y, pad) { return FIGSTYLE.core.expandBounds(b, x, y, pad); }\nfunction wrapSvg(elements, bounds, options) { return FIGSTYLE.core.wrapSvg(elements, bounds, options); }\nfunction renderSideLength(p1, p2, label, pts, bounds, th, opt) { return FIGSTYLE.core.sideLength(__LABEL_BOXES, p1, p2, label, pts, bounds, th, opt); }\nfunction renderPointLabels(pointMap, labelSpecs, center, bounds, theme, allEls) { return FIGSTYLE.core.pointLabels(__LABEL_BOXES, pointMap, labelSpecs, center, bounds, theme || createTheme(), allEls); }\nconst TEXT_K = 0.8;\nfunction enlargeFigure(svg) {\nconst k = 1.35,lk = 0.85;\nconst n = (v) => String(Math.round(v * 100) / 100);\nreturn svg\n.replace(/(<svg [^>]*?width=\")([0-9.]+)(\" height=\")([0-9.]+)\"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '\"')\n.replace(/font-size=\"([0-9.]+)\"/g, (m, v) => `font-size=\"${n(v * TEXT_K)}\"`)\n.replace(/stroke-width=\"([0-9.]+)\"/g, (m, v) => `stroke-width=\"${n(v * lk)}\"`);\n}\nfunction renderFigure(toolName, data) {\n__HAS_DOT = JSON.stringify(arguments[1] || '').includes('\"mark\":\"dot\"');\n__LABEL_BOXES = [];\nconst map = {};\nif (!map[toolName]) {\nthrow new Error(`존재하지 않는 그림 도구입니다: \"${toolName}\"`);\n}\nreturn enlargeFigure(map[toolName](data));\n}\nmodule.exports = {renderFigure};\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;(function(){const box={exports:{}};(function(module,exports){\nfunction escXmlK04(s) {\nreturn String(s)\n.replace(/&/g, \"&amp;\")\n.replace(/</g, \"&lt;\")\n.replace(/>/g, \"&gt;\")\n.replace(/\"/g, \"&quot;\");\n}\nfunction formatMathTextK04(s) {\nconst str = String(s).trim();\nif (str === \"...\" || str === \"⋯\") return \"⋯\";\nif (/^-[0-9]+(\\.[0-9]+)?$/.test(str)) return \"\\u2212\" + str.slice(1);\nreturn str;\n}\nconst NEW_TOOLS = {drawNumberLineK04: function (input) {\nif (!input || !Array.isArray(input.range) || input.range.length !== 2) {\nthrow new Error(\"drawNumberLineK04: range [min, max]가 필요합니다.\");\n}\nconst minV = Number(input.range[0]);\nconst maxV = Number(input.range[1]);\nconst step = input.step === undefined ? 1 : Number(input.step);\nif (!Number.isFinite(minV) || !Number.isFinite(maxV) || minV >= maxV || !Number.isFinite(step) || step <= 0) {\nthrow new Error(\"drawNumberLineK04: 올바른 range와 step이 필요합니다.\");\n}\nconst points = Array.isArray(input.points) ? input.points : [];\nfor (const pt of points) {\nconst v = Number(pt.value);\nif (!Number.isFinite(v) || v < minV || v > maxV) {\nthrow new Error(\"drawNumberLineK04: 점의 값이 range 범위 밖입니다.\");\n}\n}\nconst targetW = Math.max(340, Math.min(420, Number(input.width) || 380));\nconst totalH = 96;\nconst axisY = 50;\nconst leftArrowX = 16;\nconst rightArrowX = targetW - 16;\nconst spanLeft = 44;\nconst spanRight = targetW - 44;\nconst mapX = (v) => spanLeft + ((v - minV) / (maxV - minV)) * (spanRight - spanLeft);\nconst parts = [];\nparts.push(`<rect x=\"0\" y=\"0\" width=\"${targetW}\" height=\"${totalH}\" fill=\"#ffffff\"/>`);\nparts.push(`<line x1=\"${leftArrowX}\" y1=\"${axisY}\" x2=\"${rightArrowX}\" y2=\"${axisY}\" stroke=\"#000000\" stroke-width=\"1.5\"/>`);\nparts.push(`<polygon points=\"${leftArrowX},${axisY} ${leftArrowX + 8},${axisY - 4} ${leftArrowX + 8},${axisY + 4}\" fill=\"#000000\"/>`);\nparts.push(`<polygon points=\"${rightArrowX},${axisY} ${rightArrowX - 8},${axisY - 4} ${rightArrowX - 8},${axisY + 4}\" fill=\"#000000\"/>`);\nconst count = Math.round((maxV - minV) / step);\nfor (let i = 0; i <= count; i++) {\nconst v = Math.round((minV + i * step) * 1e9) / 1e9;\nif (v > maxV + 1e-9) break;\nconst x = mapX(v);\nparts.push(`<line x1=\"${x.toFixed(2)}\" y1=\"${axisY - 5}\" x2=\"${x.toFixed(2)}\" y2=\"${axisY + 5}\" stroke=\"#000000\" stroke-width=\"1.2\"/>`);\nconst labelTxt = formatMathTextK04(v);\nparts.push(\n`<text x=\"${x.toFixed(2)}\" y=\"${axisY + 23}\" text-anchor=\"middle\" font-family=\"serif\" font-size=\"14\" fill=\"#000000\">${escXmlK04(labelTxt)}</text>`\n);\n}\nfor (const pt of points) {\nconst x = mapX(Number(pt.value));\nparts.push(`<circle cx=\"${x.toFixed(2)}\" cy=\"${axisY}\" r=\"4\" fill=\"#000000\"/>`);\nif (pt.label) {\nconst isVar = /^[A-Za-z]$/.test(String(pt.label).trim());\nconst styleAttr = isVar ? ` font-style=\"italic\"` : \"\";\nparts.push(\n`<text x=\"${x.toFixed(2)}\" y=\"${axisY - 14}\" text-anchor=\"middle\" font-family=\"serif\" font-size=\"14\"${styleAttr} fill=\"#000000\">${escXmlK04(pt.label)}</text>`\n);\n}\n}\nreturn `<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"${targetW}\" height=\"${totalH}\" viewBox=\"0 0 ${targetW} ${totalH}\">${parts.join(\"\")}</svg>`;\n}};\nmodule.exports = NEW_TOOLS;\n})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;FIGSTYLE.install(module);\n\n};\n};\nconst links = {\"units/m3_trig_plus/figure_tools.js\":{}};\nconst assets = {};\nconst manifest = {\"drawNumberLineK04\":{\"name\":\"drawNumberLineK04\",\"version\":\"drawNumberLineK04\",\"source\":\"units/m3_trig_plus/figure_tools.js\",\"caller\":\"drawNumberLineK04\",\"component\":false,\"verified\":true,\"sha256\":\"d128b5ef690fe759ca743aaa20ebacf56f1097f1ce582a502a3231df4db20e17\",\"example\":{\"range\":[-5,4],\"step\":1,\"points\":[{\"value\":-4,\"label\":\"A\"},{\"value\":-2.5,\"label\":\"B\"},{\"value\":-1,\"label\":\"C\"},{\"value\":0,\"label\":\"D\"},{\"value\":2,\"label\":\"E\"}],\"shade\":false}}};\n\n  const quiet = {log(){}, info(){}, warn(){}, error(){}, debug(){}};\n  const roots = new Map();\n  function loadRoot(source) {\n    if (roots.has(source)) return roots.get(source);\n    const cache = new Map(), isolated = Object.create(root);\n    isolated.console = quiet;\n    function local(id) {\n      if (cache.has(id)) return cache.get(id).exports;\n      if (Object.prototype.hasOwnProperty.call(assets, id)) return assets[id];\n      if (!factories[id]) throw Error('Unknown bundled context: ' + id);\n      const mod = {exports: {}};\n      cache.set(id, mod);\n      function req(ref) {\n        const dep = links[id] && links[id][ref];\n        if (!dep) throw Error('Unresolved bundled dependency: ' + id + ': ' + ref);\n        return local(dep);\n      }\n      const execute = factories[id](isolated, undefined, undefined, undefined,\n        quiet, root.setTimeout, root.clearTimeout, root.Buffer);\n      const slash = id.lastIndexOf('/');\n      execute.call(isolated, mod.exports, req, mod, 'registry/' + id,\n        slash < 0 ? 'registry' : 'registry/' + id.slice(0, slash));\n      return mod.exports;\n    }\n    const result = local(source);\n    roots.set(source, result);\n    return result;\n  }\n  // 여러 묶음을 함께 읽어도 공개 전역은 PT 하나. 버전 키 충돌은 명시적으로 거부.\n  const previous = root.PT;\n  if (previous && previous.__pictureToolBundle !== 1) throw Error('PT namespace already in use');\n  const api = previous || Object.create(null);\n  if (!previous) {\n    Object.defineProperty(api, '__pictureToolBundle', {value: 1});\n    api.manifest = Object.create(null);\n    api.tools = Object.create(null);\n    api.aliases = Object.create(null);\n    api.render = function(version, input) {\n      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);\n      return api.tools[version](input);\n    };\n  }\n  for (const version of Object.keys(manifest)) {\n    const m = manifest[version], old = api.manifest[version];\n    if (old && (old.sha256 !== m.sha256 || old.caller !== m.caller)) throw Error('Tool version collision: ' + version);\n    if (old) continue;\n    if (Object.prototype.hasOwnProperty.call(api, version) && !api.aliases[version]) throw Error('Reserved PT key: ' + version);\n    const fn = function(input) {\n      const mod = loadRoot(m.source);\n      if (typeof mod.renderFigure !== 'function') throw Error('No renderFigure: ' + m.source);\n      const svg = mod.renderFigure(m.caller, input);\n      if (typeof svg !== 'string' || !/^\\s*<svg\\b/.test(svg)) throw Error('SVG 문자열이 아님: ' + version);\n      return svg;\n    };\n    api.manifest[version] = m;\n    api.tools[version] = fn;\n    api[version] = fn;\n    delete api.aliases[version];\n  }\n  for (const version of Object.keys(manifest)) {\n    const name = manifest[version].name;\n    if (!Object.prototype.hasOwnProperty.call(api, name)) {\n      api[name] = api.tools[version];\n      api.aliases[name] = version;\n    }\n  }\n  root.PT = api;\n  if (hostModule) hostModule.exports = api;\n})(typeof globalThis !== 'undefined' ? globalThis : this,\n   typeof module === 'object' && module && module.exports ? module : null);\n\n  var __cur = __g.PT || {};\n  if (__prev) {\n    var __merged = Object.assign({}, __prev, __cur);\n    __merged.tools = Object.assign({}, __prev.tools || {}, __cur.tools || {});\n    __merged.aliases = Object.assign({}, __prev.aliases || {}, __cur.aliases || {});\n    __g.PT = __merged;\n  }\n})();\n\n// ===== Unit 91-01-03 Shared Family Engines =====\n\nglobalThis._R3 = {\n  NON_SQ: [2,3,5,6,7,8,10,11,12,13,14,15,17,18,19,20,21,22,23,24,26,27,28,29,30,31,32,33,34,35],\n  isSq(n) { const r = Math.round(Math.sqrt(n)); return r * r === n; },\n  pickNonSq(H, lo, hi) {\n    const pool = [];\n    for (let n = lo; n <= hi; n++) if (!this.isSq(n)) pool.push(n);\n    return H.pick(pool);\n  },\n  // Format a + c*sqrt(n) cleanly\n  fmtRadExpr(a, c, n, rootFirst = false) {\n    const absC = Math.abs(c);\n    const rad = absC === 1 ? `\\\\sqrt{${n}}` : `${absC}\\\\sqrt{${n}}`;\n    if (a === 0) return c < 0 ? `-${rad}` : rad;\n    if (rootFirst) {\n      const rPart = c < 0 ? `-${rad}` : rad;\n      return a > 0 ? `${rPart}+${a}` : `${rPart}${a}`;\n    }\n    return c > 0 ? `${a}+${rad}` : `${a}-${rad}`;\n  },\n  // Build dynamic number line with 5 labeled intervals ㄱ, ㄴ, ㄷ, ㄹ, ㅁ via PT.drawNumberLineK04\n  numLineIntervalSvg(base) {\n    const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];\n    const points = labels.map((lb, i) => ({ value: base + i + 0.5, label: lb }));\n    return PT.drawNumberLineK04({\n      range: [base, base + 5],\n      step: 1,\n      points,\n      shade: false\n    });\n  },\n  // Generate a pair of real numbers { lStr, rStr, lVal, rVal, note } for comparison\n  makePair(H, mode) {\n    const _R = this;\n    if (mode === 'intVsRoot') {\n      const neg = H.randInt(0, 1) === 1;\n      const k = H.randInt(2, 9);\n      const sq = k * k;\n      let n = sq + H.pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n      if (n < 2 || _R.isSq(n)) n = sq + 2;\n      const flip = H.randInt(0, 1) === 1;\n      const intStr = neg ? `-${k}` : `${k}`;\n      const radStr = neg ? `-\\\\sqrt{${n}}` : `\\\\sqrt{${n}}`;\n      const intVal = neg ? -k : k;\n      const radVal = neg ? -Math.sqrt(n) : Math.sqrt(n);\n      const lStr = flip ? radStr : intStr, rStr = flip ? intStr : radStr;\n      const lVal = flip ? radVal : intVal, rVal = flip ? intVal : radVal;\n      return { lStr, rStr, lVal, rVal, note: `$${intStr}=${neg ? '-' : ''}\\\\sqrt{${sq}}$` };\n    }\n    if (mode === 'decFracVsRoot') {\n      if (H.randInt(0, 1) === 0) {\n        const neg = H.randInt(0, 1) === 1;\n        const d = H.pick([2, 3, 4, 5, 6, 7, 8, 9]);\n        const dec = (d / 10).toFixed(1);\n        const sq = (d * d / 100).toFixed(2);\n        const radDec = H.pick([0.2, 0.3, 0.5, 0.6, 0.7, 0.8].filter(x => Math.abs(x - d * d / 100) > 0.05));\n        const flip = H.randInt(0, 1) === 1;\n        const s1 = neg ? `-${dec}` : `${dec}`;\n        const s2 = neg ? `-\\\\sqrt{${radDec}}` : `\\\\sqrt{${radDec}}`;\n        const v1 = neg ? -d / 10 : d / 10;\n        const v2 = neg ? -Math.sqrt(radDec) : Math.sqrt(radDec);\n        return { lStr: flip ? s2 : s1, rStr: flip ? s1 : s2, lVal: flip ? v2 : v1, rVal: flip ? v1 : v2, note: `$${s1}=${neg ? '-' : ''}\\\\sqrt{${sq}}$` };\n      } else {\n        const neg = H.randInt(0, 1) === 1;\n        const den = H.pick([3, 5, 6, 7, 8, 9]);\n        const num = H.randInt(1, den - 1);\n        const g = H.gcd(num, den);\n        const nn = num / g, dd = den / g;\n        const useOne = H.randInt(0, 1) === 1;\n        const s1 = useOne ? (neg ? '-1' : '1') : (neg ? `-\\\\dfrac{${nn}}{${dd}}` : `\\\\dfrac{${nn}}{${dd}}`);\n        const v1 = useOne ? (neg ? -1 : 1) : (neg ? -nn / dd : nn / dd);\n        const num2 = H.randInt(1, dd - 1);\n        const f2 = H.frac(num2, dd);\n        const s2 = neg ? `-\\\\sqrt{\\\\dfrac{${f2.n}}{${f2.d}}}` : `\\\\sqrt{\\\\dfrac{${f2.n}}{${f2.d}}}`;\n        const v2 = neg ? -Math.sqrt(f2.n / f2.d) : Math.sqrt(f2.n / f2.d);\n        if (Math.abs(v1 - v2) < 1e-6) return _R.makePair(H, 'intVsRoot');\n        const flip = H.randInt(0, 1) === 1;\n        return { lStr: flip ? s2 : s1, rStr: flip ? s1 : s2, lVal: flip ? v2 : v1, rVal: flip ? v1 : v2, note: `제곱하여 비교` };\n      }\n    }\n    if (mode === 'commonRoot') {\n      const sub = H.randInt(0, 2);\n      if (sub === 0) {\n        // sqrt(n) + a vs sqrt(n) + b\n        const n = _R.pickNonSq(H, 2, 20);\n        const a = H.randNonZero(-8, 8);\n        let b = a + H.pick([-3, -2, -1, 1, 2, 3]);\n        if (b === 0) b = a + 2;\n        const rf = H.randInt(0, 1) === 1;\n        return {\n          lStr: _R.fmtRadExpr(a, 1, n, rf), rStr: _R.fmtRadExpr(b, 1, n, rf),\n          lVal: a + Math.sqrt(n), rVal: b + Math.sqrt(n),\n          note: `양변에서 $\\\\sqrt{${n}}$을 빼면 $${a}$와 $${b}$의 비교`\n        };\n      } else if (sub === 1) {\n        // a - sqrt(m) vs a - sqrt(n)\n        const a = H.randInt(2, 10);\n        const m = _R.pickNonSq(H, 2, 18);\n        let n = _R.pickNonSq(H, 2, 22);\n        while (n === m) n = _R.pickNonSq(H, 2, 22);\n        return {\n          lStr: `${a}-\\\\sqrt{${m}}`, rStr: `${a}-\\\\sqrt{${n}}`,\n          lVal: a - Math.sqrt(m), rVal: a - Math.sqrt(n),\n          note: `$${m}$과 $${n}$의 대소에서 음의 부호로 방향 반대`\n        };\n      } else {\n        // sqrt(m) + a vs sqrt(n) + a\n        const a = H.randNonZero(-9, 9);\n        const m = _R.pickNonSq(H, 2, 20);\n        let n = _R.pickNonSq(H, 2, 24);\n        while (n === m) n = _R.pickNonSq(H, 2, 24);\n        const rf = H.randInt(0, 1) === 1;\n        return {\n          lStr: _R.fmtRadExpr(a, 1, m, rf), rStr: _R.fmtRadExpr(a, 1, n, rf),\n          lVal: a + Math.sqrt(m), rVal: a + Math.sqrt(n),\n          note: `양변에서 $${a}$를 빼면 $\\\\sqrt{${m}}$과 $\\\\sqrt{${n}}$의 비교`\n        };\n      }\n    }\n    if (mode === 'rootShiftVsInt') {\n      const sign = H.pick([1, -1]);\n      const n = _R.pickNonSq(H, 2, 26);\n      const fl = Math.floor(Math.sqrt(n));\n      const a = H.randInt(-4, 9);\n      const approx = a + sign * fl;\n      const c = approx + H.pick([-1, 0, 1, 2]);\n      const rf = sign > 0 && H.randInt(0, 1) === 1;\n      const flip = H.randInt(0, 1) === 1;\n      const eStr = _R.fmtRadExpr(a, sign, n, rf);\n      const eVal = a + sign * Math.sqrt(n);\n      return {\n        lStr: flip ? `${c}` : eStr, rStr: flip ? eStr : `${c}`,\n        lVal: flip ? c : eVal, rVal: flip ? eVal : c,\n        note: `$${fl}<\\\\sqrt{${n}}<${fl+1}$`\n      };\n    }\n    if (mode === 'coeffRoot') {\n      const sub = H.randInt(0, 2);\n      if (sub === 0) {\n        // sqrt(m) + sqrt(n) vs 2*sqrt(n)\n        const m = _R.pickNonSq(H, 2, 15);\n        let n = _R.pickNonSq(H, 2, 15);\n        while (n === m) n = _R.pickNonSq(H, 2, 15);\n        const flip = H.randInt(0, 1) === 1;\n        const s1 = `\\\\sqrt{${m}}+\\\\sqrt{${n}}`, s2 = `2\\\\sqrt{${n}}`;\n        const v1 = Math.sqrt(m) + Math.sqrt(n), v2 = 2 * Math.sqrt(n);\n        return { lStr: flip ? s2 : s1, rStr: flip ? s1 : s2, lVal: flip ? v2 : v1, rVal: flip ? v1 : v2, note: `$\\\\sqrt{${m}}$과 $\\\\sqrt{${n}}$의 비교` };\n      } else if (sub === 1) {\n        // a + c*sqrt(n) vs (c+1)*sqrt(n)\n        const n = _R.pickNonSq(H, 2, 15);\n        const c = H.randInt(2, 5);\n        const a = H.randInt(1, 5);\n        const s1 = `${a}+${c}\\\\sqrt{${n}}`, s2 = `${c+1}\\\\sqrt{${n}}`;\n        const v1 = a + c * Math.sqrt(n), v2 = (c + 1) * Math.sqrt(n);\n        const flip = H.randInt(0, 1) === 1;\n        return { lStr: flip ? s2 : s1, rStr: flip ? s1 : s2, lVal: flip ? v2 : v1, rVal: flip ? v1 : v2, note: `차는 $${a}-\\\\sqrt{${n}}$` };\n      } else {\n        // c1*sqrt(n) + b1 vs c2*sqrt(n) + b2\n        const n = H.pick([2, 3, 5, 6, 7]);\n        const c2 = H.randInt(2, 5);\n        const diffC = H.randInt(1, 3);\n        const c1 = c2 + diffC;\n        const b1 = H.randNonZero(-4, 4);\n        const b2 = b1 + H.randInt(1, 7);\n        const s1 = _R.fmtRadExpr(b1, c1, n, true);\n        const s2 = _R.fmtRadExpr(b2, c2, n, true);\n        const v1 = c1 * Math.sqrt(n) + b1, v2 = c2 * Math.sqrt(n) + b2;\n        if (Math.abs(v1 - v2) < 0.05) return _R.makePair(H, 'rootShiftVsInt');\n        return { lStr: s1, rStr: s2, lVal: v1, rVal: v2, note: `$${diffC}\\\\sqrt{${n}}$과 $${b2-b1}$의 비교` };\n      }\n    }\n    // default: commonTermCancel (a ± sqrt(c) vs ±sqrt(b) ± sqrt(c))\n    const c = _R.pickNonSq(H, 2, 19);\n    const signC = H.pick([1, -1]);\n    const k = H.randInt(1, 5);\n    const negK = H.randInt(0, 1) === 1;\n    let b = k * k + H.pick([-3, -2, -1, 1, 2, 3]);\n    if (b < 2 || _R.isSq(b)) b = k * k + 2;\n    const s1 = negK\n      ? (signC > 0 ? `-${k}+\\\\sqrt{${c}}` : `-${k}-\\\\sqrt{${c}}`)\n      : (signC > 0 ? `${k}+\\\\sqrt{${c}}` : `${k}-\\\\sqrt{${c}}`);\n    const s2 = negK\n      ? (signC > 0 ? `-\\\\sqrt{${b}}+\\\\sqrt{${c}}` : `-\\\\sqrt{${b}}-\\\\sqrt{${c}}`)\n      : (signC > 0 ? `\\\\sqrt{${b}}+\\\\sqrt{${c}}` : `\\\\sqrt{${b}}-\\\\sqrt{${c}}`);\n    const v1 = (negK ? -k : k) + signC * Math.sqrt(c);\n    const v2 = (negK ? -Math.sqrt(b) : Math.sqrt(b)) + signC * Math.sqrt(c);\n    const flip = H.randInt(0, 1) === 1;\n    return { lStr: flip ? s2 : s1, rStr: flip ? s1 : s2, lVal: flip ? v2 : v1, rVal: flip ? v1 : v2, note: `공통항을 소거하여 비교` };\n  }\n};\n\nglobalThis.F = {\n  // 1. 수직선 위 무리수 구간 찾기 (SVG)\n  numLineInterval(PT, H, v = {}) {\n    const _R = globalThis._R3;\n    const kind = v.kind || 'add';\n    let base, exprStr, val, radN, coeff, shift, fl;\n    for (let tries = 0; tries < 80; tries++) {\n      base = H.randInt(-3, 2);\n      if (kind === 'doubleAdd') {\n        radN = H.pick([2, 3, 5, 6, 7, 8]);\n        coeff = 2;\n        const rVal = 2 * Math.sqrt(radN);\n        const target = base + H.randInt(0, 4) + 0.5;\n        shift = Math.round(target - rVal);\n        val = shift + rVal;\n        exprStr = _R.fmtRadExpr(shift, 2, radN, false);\n      } else if (kind === 'sub') {\n        radN = _R.pickNonSq(H, 2, 15);\n        coeff = -1;\n        const rVal = Math.sqrt(radN);\n        const target = base + H.randInt(0, 4) + 0.5;\n        shift = Math.round(target + rVal);\n        val = shift - rVal;\n        exprStr = _R.fmtRadExpr(shift, -1, radN, false);\n      } else {\n        radN = _R.pickNonSq(H, 2, 15);\n        coeff = 1;\n        const rVal = Math.sqrt(radN);\n        const target = base + H.randInt(0, 4) + 0.5;\n        shift = Math.round(target - rVal);\n        val = shift + rVal;\n        exprStr = _R.fmtRadExpr(shift, 1, radN, false);\n      }\n      fl = Math.floor(val);\n      const fracPart = val - fl;\n      if (fl >= base && fl <= base + 4 && fracPart > 0.12 && fracPart < 0.88) break;\n    }\n    const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];\n    const idx = fl - base;\n    const svg = _R.numLineIntervalSvg(base);\n    const stem = `다음 그림의 수직선에서 $${exprStr}$에 대응하는 점이 존재하는 구간을 고르시오.`;\n    const sqTerm = Math.abs(coeff) === 2 ? `${4 * radN}` : `${radN}`;\n    const rFl = Math.floor(Math.abs(coeff) * Math.sqrt(radN));\n    const sol = `$${rFl} < ${Math.abs(coeff) === 2 ? '2' : ''}\\\\sqrt{${radN}} (=\\\\sqrt{${sqTerm}}) < ${rFl + 1}$이므로 $${fl} < ${exprStr} < ${fl + 1}$이다. 따라서 해당하는 구간은 ${labels[idx]}이다.`;\n    return { stem, choices: labels, answer: String(idx + 1), solution: sol, svg };\n  },\n\n  // 2. 두 실수 사이의 정수 개수 (단답)\n  countIntsBetween(PT, H, v = {}) {\n    const _R = globalThis._R3;\n    const style = v.style || 'mix';\n    let s1, s2, v1, v2, lo, hi, cnt, fl1, fl2;\n    for (let tries = 0; tries < 80; tries++) {\n      const m = _R.pickNonSq(H, 2, style === 'large' ? 35 : 22);\n      let n = _R.pickNonSq(H, 2, style === 'large' ? 35 : 22);\n      if (style === 'sameRad') n = m;\n      else while (n === m) n = _R.pickNonSq(H, 2, style === 'large' ? 35 : 22);\n\n      let a = H.randInt(-5, 5), b = H.randInt(-3, 6);\n      let c1 = -1, c2 = 1;\n      if (style === 'zeroLeft') { a = 0; c1 = -1; b = H.randInt(1, 5); c2 = 1; }\n      else if (style === 'posBoth') { a = H.randInt(-4, 2); c1 = 1; b = H.randInt(1, 6); c2 = 1; }\n      else if (style === 'subAdd') { a = H.randInt(-2, 5); c1 = -1; b = H.randInt(1, 6); c2 = 1; }\n      else if (style === 'rootFirst') { a = H.randInt(-7, -2); c1 = 1; b = H.randInt(1, 5); c2 = 1; }\n      else if (style === 'sameRad') { a = H.randInt(-5, -1); c1 = 1; b = H.randInt(1, 6); c2 = 1; }\n\n      v1 = a + c1 * Math.sqrt(m);\n      v2 = b + c2 * Math.sqrt(n);\n      if (Math.abs(v1 - v2) < 1.8) continue;\n      lo = Math.min(v1, v2); hi = Math.max(v1, v2);\n      const lowInt = Math.ceil(lo);\n      const highInt = Math.floor(hi);\n      cnt = highInt - lowInt + 1;\n      if (cnt >= 2 && cnt <= 15) {\n        const rf1 = style === 'rootFirst' || style === 'sameRad';\n        const rf2 = style === 'rootFirst' && H.randInt(0, 1) === 1;\n        s1 = _R.fmtRadExpr(a, c1, m, rf1);\n        s2 = _R.fmtRadExpr(b, c2, n, rf2);\n        if (style === 'revOrder') { const ts = s1; s1 = s2; s2 = ts; const tv = v1; v1 = v2; v2 = tv; }\n        fl1 = Math.floor(lo); fl2 = Math.floor(hi);\n        break;\n      }\n    }\n    const lowInt = Math.ceil(lo), highInt = Math.floor(hi);\n    const stem = `다음 두 실수 $${s1}$, $${s2}$ 사이에 있는 정수의 개수를 구하시오.`;\n    const sol = `두 수의 범위를 구하면 $${fl1} < ${v1 < v2 ? s1 : s2} < ${fl1 + 1}$, $${fl2} < ${v1 < v2 ? s2 : s1} < ${fl2 + 1}$이므로 사이의 정수는 $${lowInt}$부터 $${highInt}$까지 모두 $${cnt}$개이다.`;\n    return { stem, choices: [], answer: String(cnt), solution: sol, svg: '' };\n  },\n\n  // 3. 두 실수의 대소 비교 (5지선다 객관식)\n  compareTwoRealsMC(PT, H, v = {}) {\n    const _R = globalThis._R3;\n    const mode = v.mode || 'rootShiftVsInt';\n    const askTrue = v.askTrue !== undefined ? v.askTrue : (H.randInt(0, 1) === 1);\n    const used = new Set();\n    const pairs = [];\n    for (let tries = 0; tries < 200 && pairs.length < 5; tries++) {\n      const p = _R.makePair(H, mode);\n      const key = `${p.lStr}|${p.rStr}`;\n      if (used.has(key) || Math.abs(p.lVal - p.rVal) < 1e-6) continue;\n      used.add(key);\n      pairs.push(p);\n    }\n    // Index 0 is the unique target (true if askTrue, false if !askTrue)\n    const fmtChoice = (p, makeCorrect) => {\n      const trueSign = p.lVal < p.rVal ? '<' : '>';\n      const shownSign = makeCorrect ? trueSign : (trueSign === '<' ? '>' : '<');\n      return `$${p.lStr} ${shownSign} ${p.rStr}$`;\n    };\n    const correctChoice = fmtChoice(pairs[0], askTrue);\n    const distractors = pairs.slice(1).map(p => fmtChoice(p, !askTrue));\n    const mc = H.buildMC(correctChoice, distractors);\n    const stem = askTrue\n      ? `다음 중 두 실수의 대소 관계가 옳은 것은?`\n      : `다음 중 두 실수의 대소 관계가 옳지 않은 것은?`;\n    const trueSign0 = pairs[0].lVal < pairs[0].rVal ? '<' : '>';\n    const sol = askTrue\n      ? `$${pairs[0].lStr} ${trueSign0} ${pairs[0].rStr}$가 성립하므로 옳은 것은 ${correctChoice}이다. (${pairs[0].note})`\n      : `$${pairs[0].lStr} ${trueSign0} ${pairs[0].rStr}$이므로 ${correctChoice}는 옳지 않다. (${pairs[0].note})`;\n    return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n  },\n\n  // 4. 세 실수의 대소 관계 (5지선다 객관식)\n  orderThreeRealsMC(PT, H, v = {}) {\n    const _R = globalThis._R3;\n    const mode = v.mode || 'subInt';\n    const vars = v.vars || ['x', 'y', 'z'];\n    let items = [];\n    for (let tries = 0; tries < 100; tries++) {\n      if (mode === 'subInt') {\n        const a = H.randInt(4, 9);\n        const m = _R.pickNonSq(H, 2, 14);\n        let n = _R.pickNonSq(H, 2, 14);\n        while (n === m) n = _R.pickNonSq(H, 2, 14);\n        const c = a - Math.floor(Math.sqrt(Math.max(m, n))) - H.pick([0, 1]);\n        items = [\n          { str: `${a}-\\\\sqrt{${m}}`, val: a - Math.sqrt(m) },\n          { str: `${a}-\\\\sqrt{${n}}`, val: a - Math.sqrt(n) },\n          { str: `${c}`, val: c }\n        ];\n      } else if (mode === 'mixInt') {\n        const m = _R.pickNonSq(H, 2, 14);\n        const n = _R.pickNonSq(H, 2, 14);\n        const k = H.randInt(2, 6);\n        items = [\n          { str: `\\\\sqrt{${m}}+${k}`, val: Math.sqrt(m) + k },\n          { str: `${k + 2}-\\\\sqrt{${n}}`, val: k + 2 - Math.sqrt(n) },\n          { str: `${k + 1}`, val: k + 1 }\n        ];\n      } else if (mode === 'twoRoots') {\n        const m = _R.pickNonSq(H, 2, 12);\n        let n = _R.pickNonSq(H, 2, 12);\n        while (n === m) n = _R.pickNonSq(H, 2, 12);\n        const k1 = Math.floor(Math.sqrt(n)) + 1;\n        const k2 = Math.floor(Math.sqrt(m));\n        items = [\n          { str: `\\\\sqrt{${m}}+\\\\sqrt{${n}}`, val: Math.sqrt(m) + Math.sqrt(n) },\n          { str: `\\\\sqrt{${m}}+${k1}`, val: Math.sqrt(m) + k1 },\n          { str: `\\\\sqrt{${n}}+${k2}`, val: Math.sqrt(n) + k2 }\n        ];\n      } else {\n        const m = _R.pickNonSq(H, 5, 22);\n        const n = _R.pickNonSq(H, 2, 12);\n        const k = H.randInt(1, 3);\n        const c = Math.floor(Math.sqrt(m)) + 1;\n        items = [\n          { str: `\\\\sqrt{${m}}`, val: Math.sqrt(m) },\n          { str: `${k}+\\\\sqrt{${n}}`, val: k + Math.sqrt(n) },\n          { str: `${c}`, val: c }\n        ];\n      }\n      // Verify all pairwise gaps >= 0.08\n      const d01 = Math.abs(items[0].val - items[1].val);\n      const d02 = Math.abs(items[0].val - items[2].val);\n      const d12 = Math.abs(items[1].val - items[2].val);\n      if (d01 >= 0.08 && d02 >= 0.08 && d12 >= 0.08) break;\n    }\n    const perm = H.shuffle([0, 1, 2]);\n    const assigned = vars.map((vr, i) => ({ name: vr, str: items[perm[i]].str, val: items[perm[i]].val }));\n    const sorted = [...assigned].sort((p, q) => p.val - q.val);\n    const correctStr = `$${sorted[0].name} < ${sorted[1].name} < ${sorted[2].name}$`;\n    const allPerms = [\n      [0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]\n    ].map(p => `$${vars[p[0]]} < ${vars[p[1]]} < ${vars[p[2]]}$`);\n    const distractors = H.shuffle(allPerms.filter(s => s !== correctStr)).slice(0, 4);\n    const mc = H.buildMC(correctStr, distractors);\n    const stem = `다음 세 실수 $${assigned[0].name}=${assigned[0].str}$, $${assigned[1].name}=${assigned[1].str}$, $${assigned[2].name}=${assigned[2].str}$의 대소 관계로 옳은 것을 고르시오.`;\n    const approxList = assigned.map(o => `$${o.name} \\\\approx ${o.val.toFixed(2)}$`).join(', ');\n    const sol = `어림값(또는 두 수의 차)을 비교하면 ${approxList}이므로 ${correctStr}이다.`;\n    return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n  }\n};\n"+'\n}')(S,S);
const FN={};
FN["y91010153"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"numLineInterval\"](PT, H, {\"kind\":\"doubleAdd\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010154"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"numLineInterval\"](PT, H, {\"kind\":\"sub\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010155"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"numLineInterval\"](PT, H, {\"kind\":\"add\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010156"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"countIntsBetween\"](PT, H, {\"style\":\"subAdd\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010157"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"countIntsBetween\"](PT, H, {\"style\":\"zeroLeft\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010158"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"countIntsBetween\"](PT, H, {\"style\":\"posBoth\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010159"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"countIntsBetween\"](PT, H, {\"style\":\"rootFirst\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010160"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"countIntsBetween\"](PT, H, {\"style\":\"large\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010161"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"countIntsBetween\"](PT, H, {\"style\":\"revOrder\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010162"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"countIntsBetween\"](PT, H, {\"style\":\"sameRad\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010163"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"compareTwoRealsMC\"](PT, H, {\"mode\":\"intVsRoot\",\"askTrue\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010164"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"compareTwoRealsMC\"](PT, H, {\"mode\":\"intVsRoot\",\"askTrue\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010165"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"compareTwoRealsMC\"](PT, H, {\"mode\":\"decFracVsRoot\",\"askTrue\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010166"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"compareTwoRealsMC\"](PT, H, {\"mode\":\"decFracVsRoot\",\"askTrue\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010167"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"compareTwoRealsMC\"](PT, H, {\"mode\":\"commonRoot\",\"askTrue\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010168"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"compareTwoRealsMC\"](PT, H, {\"mode\":\"commonRoot\",\"askTrue\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010169"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"compareTwoRealsMC\"](PT, H, {\"mode\":\"rootShiftVsInt\",\"askTrue\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010170"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"compareTwoRealsMC\"](PT, H, {\"mode\":\"rootShiftVsInt\",\"askTrue\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010171"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"compareTwoRealsMC\"](PT, H, {\"mode\":\"coeffRoot\",\"askTrue\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010172"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"compareTwoRealsMC\"](PT, H, {\"mode\":\"coeffRoot\",\"askTrue\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010173"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"compareTwoRealsMC\"](PT, H, {\"mode\":\"commonTermCancel\",\"askTrue\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010174"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"compareTwoRealsMC\"](PT, H, {\"mode\":\"commonTermCancel\",\"askTrue\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010175"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"orderThreeRealsMC\"](PT, H, {\"mode\":\"subInt\",\"vars\":[\"x\",\"y\",\"z\"]});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010176"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"orderThreeRealsMC\"](PT, H, {\"mode\":\"rootShiftMix\",\"vars\":[\"x\",\"y\",\"z\"]});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010177"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"orderThreeRealsMC\"](PT, H, {\"mode\":\"mixInt\",\"vars\":[\"x\",\"y\",\"z\"]});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010178"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"orderThreeRealsMC\"](PT, H, {\"mode\":\"twoRoots\",\"vars\":[\"x\",\"y\",\"z\"]});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010179"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"orderThreeRealsMC\"](PT, H, {\"mode\":\"mixInt\",\"vars\":[\"a\",\"b\",\"c\"]});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91010180"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"orderThreeRealsMC\"](PT, H, {\"mode\":\"twoRoots\",\"vars\":[\"a\",\"b\",\"c\"]});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
const T=Object.keys(FN).map(id=>({id}));const NUM='①②③④⑤';
REGISTER({unit:"m3_root",types:T,make(t,seed){S.H.setSeed(seed);const q=FN[t]();
 const r={question:String(q.stem||q.question||'').replace(/\$\$/g,'$'),solution:String(q.solution||'').replace(/\$\$/g,'$'),answer:q.answer};
 const fig=q.figure||q.svg;if(fig)r.figure=fig;
 if(q.choices&&q.choices.length){r.choices=q.choices;const a=String(q.answer).split(',').map(x=>NUM.indexOf(x.trim())+1);r.answer=a.length===1?a[0]:String(q.answer);}
 else if(/^-?\d+(\.\d+)?$/.test(String(q.answer)))r.answer=Number(q.answer);
 return r;}});})();
})(REGISTER,H);
