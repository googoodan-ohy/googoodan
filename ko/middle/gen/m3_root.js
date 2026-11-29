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

