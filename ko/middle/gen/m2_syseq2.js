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

  function solChoices(R, x0, y0, v1 = 'x', v2 = 'y') {
    const correct = `$${v1}=${x0}$, $${v2}=${y0}$`;
    const wrongs = [
      `$${v1}=${y0}$, $${v2}=${x0}$`,
      `$${v1}=${-x0}$, $${v2}=${y0}$`,
      `$${v1}=${x0}$, $${v2}=${-y0}$`,
      `$${v1}=${-x0}$, $${v2}=${-y0}$`,
      `$${v1}=${x0+1}$, $${v2}=${y0-1}$`,
      `$${v1}=${x0-1}$, $${v2}=${y0+1}$`,
      `$${v1}=${x0+2}$, $${v2}=${y0}$`
    ];
    return H.choices(R, correct, wrongs);
  }


  T.push({
    id: 'm2syseq201', gen(R) {
      const mode = R.int(0, 1);
      const x0 = R.nz(-6, 6), y0 = R.nz(-6, 6);
      if (mode === 0) {
        const subX = R.int(0, 1) === 1;
        let eq1, eq2;
        if (!subX) {
          const m = R.nz(-4, 4), n = y0 - m * x0;
          eq1 = `y=${H.poly([[m,'x'],[n,'']])}`;
          let a = R.nz(-5, 6), b = R.nz(-4, 4);
          if (a + b * m === 0) a += 1;
          eq2 = `${H.poly([[a,'x'],[b,'y']])}=${a * x0 + b * y0}`;
        } else {
          const m = R.nz(-4, 4), n = x0 - m * y0;
          eq1 = `x=${H.poly([[m,'y'],[n,'']])}`;
          let a = R.nz(-4, 4), b = R.nz(-5, 6);
          if (a * m + b === 0) b += 1;
          eq2 = `${H.poly([[a,'x'],[b,'y']])}=${a * x0 + b * y0}`;
        }
        const ch = solChoices(R, x0, y0);
        return {
          question: `다음 연립방정식을 대입법으로 푸세요.\n$${eq1}$\n$${eq2}$`,
          choices: ch.choices, answer: ch.answer,
          solution: `$${eq1}$${H.josa(eq1,'을를')} $${eq2}$에 대입하여 풀면 $x=${x0}$, $y=${y0}$이다.`
        };
      } else {
        const k = R.nz(-5, 5), c1 = x0 + k * y0;
        let p = R.int(2, 5), q = R.nz(-5, 5);
        if (q - p * k === 0) q += 1;
        const c2 = p * x0 + q * y0;
        const aVal = q - p * k, rhs = c2 - p * c1;
        const eq1 = `${H.poly([[1,'x'],[k,'y']])}=${c1}`;
        const eq2 = `${H.poly([[p,'x'],[q,'y']])}=${c2}`;
        return {
          question: `연립방정식 $${eq1}$, $${eq2}$에서 첫째 식을 $x$를 $y$에 대한 식으로 나타낸 후 둘째 식에 대입하여 $x$를 소거하였더니 $ay=${rhs}$${H.josa(rhs,'이가')} 되었다. 이때 상수 $a$의 값을 구하세요.`,
          answer: aVal,
          solution: `$x=${H.poly([[-k,'y'],[c1,'']])}$${H.josa(c1,'을를')} $${eq2}$에 대입하여 정리하면 $${aVal}y=${rhs}$이므로 $a=${aVal}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'm2syseq202', gen(R) {
      const mode = R.int(0, 1);
      const x0 = R.nz(-6, 6), y0 = R.nz(-6, 6);
      if (mode === 0) {
        const a1 = R.nz(-5, 6), b1 = R.nz(-5, 6);
        let a2 = R.nz(-5, 6), b2 = R.nz(-5, 6);
        if (a1 * b2 === a2 * b1) b2 += 1;
        const c1 = a1 * x0 + b1 * y0, c2 = a2 * x0 + b2 * y0;
        const eq1 = `${H.poly([[a1,'x'],[b1,'y']])}=${c1}`;
        const eq2 = `${H.poly([[a2,'x'],[b2,'y']])}=${c2}`;
        const ch = solChoices(R, x0, y0);
        return {
          question: `다음 연립방정식의 해를 구하세요.\n$${eq1}$\n$${eq2}$`,
          choices: ch.choices, answer: ch.answer,
          solution: `두 식을 가감법으로 연립하여 풀면 $x=${x0}$, $y=${y0}$이다.`
        };
      } else {
        const pairs = [[2,3],[2,5],[3,4],[3,5],[4,5],[2,7],[3,7]];
        const [p, q] = R.pick(pairs);
        const elimX = R.int(0, 1) === 1;
        let a1, b1, a2, b2;
        if (elimX) {
          a1 = p; a2 = q;
          b1 = R.nz(-5, 5); b2 = R.nz(-5, 5);
          if (a1 * b2 === a2 * b1) b2 += 1;
        } else {
          b1 = p; b2 = q;
          a1 = R.nz(-5, 5); a2 = R.nz(-5, 5);
          if (a1 * b2 === a2 * b1) a2 += 1;
        }
        const c1 = a1 * x0 + b1 * y0, c2 = a2 * x0 + b2 * y0;
        const eq1 = `${H.poly([[a1,'x'],[b1,'y']])}=${c1}`;
        const eq2 = `${H.poly([[a2,'x'],[b2,'y']])}=${c2}`;
        const target = elimX ? 'x' : 'y';
        const correct = `$\\text{㉠}\\times${q}-\\text{㉡}\\times${p}$`.replace(/\\text\{([㉠㉡])\}/g, '$1');
        const wrongs = [
          `㉠$\\times${q}+$㉡$\\times${p}$`,
          `㉠$\\times${p}-$㉡$\\times${q}$`,
          `㉠$\\times${p}+$㉡$\\times${q}$`,
          `㉠$\\times${p+q}-$㉡$\\times${p}$`
        ];
        const ch = H.choices(R, `㉠$\\times${q}-$㉡$\\times${p}$`, wrongs);
        return {
          question: `다음 연립방정식에서 $${target}$를 소거할 때, 필요한 계산식을 고르세요.\n㉠ $${eq1}$\n㉡ $${eq2}$`,
          choices: ch.choices, answer: ch.answer,
          solution: `$${target}$의 계수의 절댓값을 같게 만들려면 ㉠에 $${q}$를 곱하고 ㉡에 $${p}$를 곱하여 빼야 하므로 ㉠$\\times${q}-$㉡$\\times${p}$이다.`
        };
      }
    }
  });


  ;


  ;


  ;


  ;


  T.push({
    id: 'm2syseq207', gen(R) {
      const mode = R.int(0, 1);
      const x0 = R.nz(-4, 4), y0 = R.nz(-4, 4);
      const a = R.nz(-5, 5), b = R.nz(-5, 5);
      if (mode === 0) {
        const p = R.nz(-4, 5), q = R.nz(-4, 5);
        const c1 = a * x0 + p * y0, c2 = b * x0 + q * y0;
        const eq1 = `ax${p === 1 ? '+y' : p === -1 ? '-y' : H.sign(p) + 'y'}=${c1}`;
        const eq2 = `bx${q === 1 ? '+y' : q === -1 ? '-y' : H.sign(q) + 'y'}=${c2}`;
        const op = R.int(0, 2);
        const expr = op === 0 ? 'a+b' : op === 1 ? 'a-b' : 'ab';
        const ans = op === 0 ? a + b : op === 1 ? a - b : a * b;
        return {
          question: `연립방정식 $${eq1}$, $${eq2}$의 해가 $\\left(${x0}, ${y0}\\right)$일 때, 상수 $a$, $b$에 대하여 $${expr}$의 값을 구하세요.`,
          answer: ans,
          solution: `$x=${x0}$, $y=${y0}$${H.josa(y0,'을를')} 두 식에 대입하면 $a=${a}$, $b=${b}$이므로 $${expr}=${ans}$이다.`
        };
      } else {

        const p = R.nz(-4, 4), c1 = a * x0 + p * y0;
        const q = R.nz(-4, 4), r = R.nz(-4, 4), c2 = q * x0 + r * y0;
        const eq1 = `${H.poly([[1,'x'],[p,'y']])}=${x0 + p * y0}`;
        const eq2 = `${H.poly([[q,'x'],[r,'y']])}=b`;
        const realA = y0, realB = c2;
        const askSq = R.int(0, 1) === 1;
        const expr = askSq ? 'a^{2}+b^{2}' : 'a+b';
        const ans = askSq ? realA * realA + realB * realB : realA + realB;
        return {
          question: `연립방정식 $${eq1}$, $${eq2}$의 해가 $\\left(${x0}, a\\right)$일 때, 상수 $a$, $b$에 대하여 $${expr}$의 값을 구하세요.`,
          answer: ans,
          solution: `$x=${x0}$, $y=a$를 첫째 식에 대입하면 $a=${realA}$이고, 이를 둘째 식에 대입하면 $b=${realB}$이다. 따라서 $${expr}=${ans}$이다.`
        };
      }
    }
  });


  ;


  ;


  ;


  ;

  return H.guard({
    unit: 'm2_syseq2', types: T,
    make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); }
  });
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2syseq201","m2syseq202","m2syseq207"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

