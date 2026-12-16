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
    { a: 30, b: 35, x: 19 }, // 49 + 16
    { a: 20, b: 45, x: 29 }, // 49 + 16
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

REGISTER({unit:"m3_root", types:__ids.map(id=>({id})), make(id,seed){ const key=String(id); if(!__fns[key]) throw Error('unknown class type '+key); const __callSeed=((Math.imul(seed>>>0,0x9e3779b1)^(__SH[key]>>>0))>>>0); __M.random=__rng(__callSeed); if(__H&&typeof __H.setSeed==='function')__H.setSeed(__callSeed); const raw=__fns[key](__PT,__H,__G,seed); if(!raw) throw Error('empty class output '+key); const make=()=>{const c0=raw.c??raw.choices??null,c=Array.isArray(c0)&&c0.length?c0.map(String):null;let a=raw.a??raw.answer;if(c){const s=String(a??'').trim(),ix='①②③④⑤'.indexOf(s);if(ix>=0)a=ix+1;else if(Number.isInteger(Number(a))&&Number(a)>=1&&Number(a)<=c.length)a=Number(a);else{const j=c.findIndex(x=>x.trim()===s);a=j>=0?j+1:a;}}else a=String(a??'');const f=raw.figure??raw.figure_svg??raw.svg??null;const out={question:String(raw.q??raw.stem??raw.question??''),choices:c,answer:a,solution:String(raw.e??raw.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(f):f)}; for(const k of ['question','solution']) out[k]=__FIX_REPORT_KO(__FIX_REPORT_TEXT(out[k])); if(out.choices) out.choices=out.choices.map(x=>__FIX_REPORT_TEXT(x)); return out;}; const g=__H&&typeof __H.guard==='function'?__H.guard({make:()=>make()}):null; return g?g.make(key,seed):make(); }});
}) (REGISTER);

// ==BLOCK C2-end==
