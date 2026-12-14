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
  const P = (x, y) => ({ type: 'xy', x: +x.toFixed(3), y: +y.toFixed(3) });
  ;
  const PAIRS_H = [
    { h: 12, d1: 5, c1: 13, d2: 9, c2: 15 },
    { h: 12, d1: 9, c1: 15, d2: 16, c2: 20 },
    { h: 12, d1: 5, c1: 13, d2: 16, c2: 20 },
    { h: 12, d1: 16, c1: 20, d2: 5, c2: 13 },
    { h: 12, d1: 9, c1: 15, d2: 5, c2: 13 },
    { h: 12, d1: 16, c1: 20, d2: 9, c2: 15 },
    { h: 15, d1: 8, c1: 17, d2: 20, c2: 25 },
    { h: 15, d1: 20, c1: 25, d2: 8, c2: 17 },
    { h: 15, d1: 9, c1: 18, d2: 20, c2: 25 },
    { h: 8, d1: 6, c1: 10, d2: 15, c2: 17 },
    { h: 8, d1: 15, c1: 17, d2: 6, c2: 10 },
    { h: 24, d1: 7, c1: 25, d2: 10, c2: 26 },
    { h: 24, d1: 10, c1: 26, d2: 18, c2: 30 },
    { h: 24, d1: 18, c1: 30, d2: 32, c2: 40 },
    { h: 24, d1: 7, c1: 25, d2: 18, c2: 30 },
    { h: 20, d1: 15, c1: 25, d2: 21, c2: 29 },
    { h: 20, d1: 21, c1: 29, d2: 15, c2: 25 },
    { h: 16, d1: 12, c1: 20, d2: 30, c2: 34 },
    { h: 16, d1: 30, c1: 34, d2: 12, c2: 20 },
    { h: 6, d1: 8, c1: 10, d2: 8, c2: 10 }
  ].filter(p => p.h * p.h + p.d1 * p.d1 === p.c1 * p.c1 && p.h * p.h + p.d2 * p.d2 === p.c2 * p.c2);

  ;


  ;


  T.push({
    id: 'm2pytha102',
    gen(R) {
      const p = R.pick(PAIRS_H);
      const { h, d1, c1, d2, c2 } = p;
      const vNames = R.pick([['A', 'B', 'C', 'D'], ['A', 'B', 'C', 'H'], ['P', 'Q', 'R', 'H']]);
      const [A, B, C, Hpt] = vNames;
      const mode = R.int(0, 2);



      const askType = R.int(0, 2);

      const xB = 0, xH = 8, xC = 15, yA = 9;
      const pts = { [B]: P(xB, 0), [Hpt]: P(xH, 0), [C]: P(xC, 0), [A]: P(xH, yA) };

      let xVal, yVal, lAB, lBD, lAD, lDC, lAC, sol1, sol2;
      if (mode === 0) {
        xVal = h; yVal = d2;
        lAB = String(c1); lBD = String(d1); lAD = 'x'; lDC = 'y'; lAC = String(c2);
        sol1 = `직각삼각형 ${A}${B}${Hpt}에서 $x^{2}+${d1}^{2}=${c1}^{2}$이므로 $x^{2}=${c1 * c1}-${d1 * d1}=${h * h}$, $x=${h}$이다.`;
        sol2 = `직각삼각형 ${A}${C}${Hpt}에서 $${h}^{2}+y^{2}=${c2}^{2}$이므로 $y^{2}=${c2 * c2}-${h * h}=${d2 * d2}$, $y=${d2}$이다.`;
      } else if (mode === 1) {
        xVal = h; yVal = c2;
        lAB = String(c1); lBD = String(d1); lAD = 'x'; lDC = String(d2); lAC = 'y';
        sol1 = `직각삼각형 ${A}${B}${Hpt}에서 $x^{2}+${d1}^{2}=${c1}^{2}$이므로 $x^{2}=${c1 * c1}-${d1 * d1}=${h * h}$, $x=${h}$이다.`;
        sol2 = `직각삼각형 ${A}${C}${Hpt}에서 $${h}^{2}+${d2}^{2}=y^{2}$이므로 $y^{2}=${h * h}+${d2 * d2}=${c2 * c2}$, $y=${c2}$이다.`;
      } else {
        xVal = d1; yVal = h;
        lAB = String(c1); lBD = 'x'; lAD = 'y'; lDC = String(d2); lAC = String(c2);
        sol1 = `직각삼각형 ${A}${C}${Hpt}에서 $y^{2}+${d2}^{2}=${c2}^{2}$이므로 $y^{2}=${c2 * c2}-${d2 * d2}=${h * h}$, $y=${h}$이다.`;
        sol2 = `직각삼각형 ${A}${B}${Hpt}에서 $x^{2}+${h}^{2}=${c1}^{2}$이므로 $x^{2}=${c1 * c1}-${h * h}=${d1 * d1}$, $x=${d1}$이다.`;
      }

      const figure = {
        tool: 'drawGeometryP38A',
        input: {
          points: pts,
          segments: [[A, B], [B, C], [C, A], [A, Hpt]],
          rightAngles: [{ vertex: Hpt, p1: A, p2: C, size: 8 }],
          dims: [
            { from: A, to: B, label: lAB, side: 'left', bulge: 16 },
            { from: B, to: Hpt, label: lBD, side: 'bottom', bulge: 14 },
            { from: Hpt, to: C, label: lDC, side: 'bottom', bulge: 14 },
            { from: A, to: C, label: lAC, side: 'right', bulge: 16 },
            { from: A, to: Hpt, label: lAD, side: 'left', bulge: 10 }
          ],
          pointLabels: [A, B, C, Hpt],
          shade: false
        }
      };

      if (askType === 2) {
        const question = `다음 그림과 같은 $\\triangle ${A}${B}${C}$에서 $\\overline{${A}${Hpt}} \\perp \\overline{${B}${C}}$일 때, 양수 $x$, $y$의 값을 각각 바르게 구한 것을 고르세요.`;
        const corr = `$x=${xVal}$, $y=${yVal}$`;
        const wrongs = [
          `$x=${yVal}$, $y=${xVal}$`,
          `$x=${xVal + 2}$, $y=${yVal}$`,
          `$x=${xVal}$, $y=${yVal + 2}$`,
          `$x=${xVal + 1}$, $y=${yVal + 1}$`,
          `$x=${Math.max(1, xVal - 2)}$, $y=${yVal}$`,
          `$x=${xVal}$, $y=${Math.max(1, yVal - 2)}$`,
          `$x=${xVal + 3}$, $y=${yVal + 3}$`
        ];
        const ch = H.choices(R, corr, wrongs);
        const solution = `${sol1} ${sol2} 따라서 $x=${xVal}$, $y=${yVal}$이다.`;
        return { question, figure, choices: ch.choices, answer: ch.answer, solution };
      } else {
        const ans = xVal + yVal;
        const question = `다음 그림과 같은 $\\triangle ${A}${B}${C}$에서 $\\overline{${A}${Hpt}} \\perp \\overline{${B}${C}}$일 때, $x+y$의 값을 구하세요.`;
        const solution = `${sol1} ${sol2} 따라서 $x+y=${xVal}+${yVal}=${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      }
    }
  });


  T.push({
    id: 'm2pytha103',
    gen(R) {
      const vNames = R.pick([['A', 'B', 'C', 'D', 'E'], ['O', 'A', 'B', 'C', 'D'], ['P', 'Q', 'R', 'S', 'T']]);
      const [A, B, C, D, E] = vNames;
      const mode = R.int(0, 2);




      const pA = [0, 0], pB = [5, 0], pC = [5, 5];

      const pD = [5 - 3.536, 5 + 3.536];

      const pE = [1.464 - 4.928, 8.536 + 0.845];

      const pts = {
        [A]: P(pA[0], pA[1]),
        [B]: P(pB[0], pB[1]),
        [C]: P(pC[0], pC[1]),
        [D]: P(pD[0], pD[1]),
        [E]: P(pE[0], pE[1])
      };

      let k, s1, s2, s3, s4, ans, question, solution, dims;
      if (mode === 0) {
        k = R.int(2, 15);
        s1 = s2 = s3 = s4 = k + ' cm';
        ans = 2 * k;
        dims = [
          { from: A, to: B, label: s1, side: 'bottom', bulge: 12 },
          { from: B, to: C, label: s2, side: 'right', bulge: 12 },
          { from: C, to: D, label: s3, side: 'right', bulge: 12 },
          { from: D, to: E, label: s4, side: 'top', bulge: 12 }
        ];
        question = `다음 그림에서 $\\overline{${A}${B}}=\\overline{${B}${C}}=\\overline{${C}${D}}=\\overline{${D}${E}}=${k}$ cm이고 $\\angle ${A}${B}${C}=\\angle ${A}${C}${D}=\\angle ${A}${D}${E}=90^{\\circ}$일 때, $\\overline{${A}${E}}$의 길이를 구하세요.`;
        solution = `$\\overline{${A}${C}}^{2}=${k}^{2}+${k}^{2}=${2 * k * k}$, $\\overline{${A}${D}}^{2}=\\overline{${A}${C}}^{2}+${k}^{2}=${3 * k * k}$, $\\overline{${A}${E}}^{2}=\\overline{${A}${D}}^{2}+${k}^{2}=${4 * k * k}$이므로 $\\overline{${A}${E}}=${2 * k}$ cm이다.`;
      } else if (mode === 1) {
        k = R.int(2, 12);
        s1 = s2 = s3 = s4 = String(k);
        ans = 4 * k * k;
        dims = [
          { from: A, to: B, label: s1, side: 'bottom', bulge: 12 },
          { from: B, to: C, label: s2, side: 'right', bulge: 12 },
          { from: C, to: D, label: s3, side: 'right', bulge: 12 },
          { from: D, to: E, label: s4, side: 'top', bulge: 12 },
          { from: A, to: E, label: 'x', side: 'left', bulge: 14 }
        ];
        question = `다음 그림에서 $\\overline{${A}${B}}=\\overline{${B}${C}}=\\overline{${C}${D}}=\\overline{${D}${E}}=${k}$, $\\angle ${A}${B}${C}=\\angle ${A}${C}${D}=\\angle ${A}${D}${E}=90^{\\circ}$일 때, $x^{2}$의 값을 구하세요.`;
        solution = `$\\overline{${A}${C}}^{2}=${k}^{2}+${k}^{2}=${2 * k * k}$, $\\overline{${A}${D}}^{2}=\\overline{${A}${C}}^{2}+${k}^{2}=${3 * k * k}$이므로 $x^{2}=\\overline{${A}${D}}^{2}+${k}^{2}=${3 * k * k}+${k * k}=${ans}$이다.`;
      } else {
        const a = R.int(2, 8), b = R.int(2, 8), c = R.int(2, 8), d = R.int(2, 8);
        s1 = String(a); s2 = String(b); s3 = String(c); s4 = String(d);
        const ac2 = a * a + b * b, ad2 = ac2 + c * c;
        ans = ad2 + d * d;
        dims = [
          { from: A, to: B, label: s1, side: 'bottom', bulge: 12 },
          { from: B, to: C, label: s2, side: 'right', bulge: 12 },
          { from: C, to: D, label: s3, side: 'right', bulge: 12 },
          { from: D, to: E, label: s4, side: 'top', bulge: 12 },
          { from: A, to: E, label: 'x', side: 'left', bulge: 14 }
        ];
        question = `다음 그림에서 $\\overline{${A}${B}}=${a}$, $\\overline{${B}${C}}=${b}$, $\\overline{${C}${D}}=${c}$, $\\overline{${D}${E}}=${d}$이고 $\\angle ${A}${B}${C}=\\angle ${A}${C}${D}=\\angle ${A}${D}${E}=90^{\\circ}$일 때, $x^{2}$의 값을 구하세요.`;
        solution = `$\\overline{${A}${C}}^{2}=${a}^{2}+${b}^{2}=${ac2}$, $\\overline{${A}${D}}^{2}=${ac2}+${c}^{2}=${ad2}$이므로 $x^{2}=${ad2}+${d}^{2}=${ans}$이다.`;
      }

      const figure = {
        tool: 'drawGeometryP38A',
        input: {
          points: pts,
          segments: [[A, B], [B, C], [C, A], [C, D], [D, A], [D, E], [E, A]],
          rightAngles: [
            { vertex: B, p1: A, p2: C, size: 7 },
            { vertex: C, p1: A, p2: D, size: 7 },
            { vertex: D, p1: A, p2: E, size: 7 }
          ],
          dims,
          pointLabels: [A, B, C, D, E],
          shade: false
        }
      };

      return { question, figure, answer: ans, solution };
    }
  });


  ;


  ;


  ;


  ;


  ;

  return {
    unit: 'm2_pyth',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2pytha102","m2pytha103"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const P = (x, y) => ({ type: 'xy', x: +x.toFixed(3), y: +y.toFixed(3) });
  const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [12, 16, 20], [15, 20, 25], [9, 40, 41], [10, 24, 26], [16, 30, 34], [18, 24, 30], [20, 21, 29], [12, 35, 37], [14, 48, 50], [24, 32, 40]];

  function euclidPoints(a, b) {
    const c = Math.sqrt(a * a + b * b);
    const s = 14 / c;
    const B = [0, 0], C = [c * s, 0];
    const xA = (a * a) / c * s, yA = (a * b) / c * s;
    const A = [xA, yA], L = [xA, 0], M = [xA, -c * s];
    const F = [0, -c * s], G = [c * s, -c * s];
    const uAB = [-yA, xA];
    const E = [B[0] + uAB[0], B[1] + uAB[1]], D = [A[0] + uAB[0], A[1] + uAB[1]];
    const uAC = [yA, c * s - xA];
    const I = [A[0] + uAC[0], A[1] + uAC[1]], H = [C[0] + uAC[0], C[1] + uAC[1]];
    return { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), E: P(E[0], E[1]), F: P(F[0], F[1]), G: P(G[0], G[1]), H: P(H[0], H[1]), I: P(I[0], I[1]), L: P(L[0], L[1]), M: P(M[0], M[1]) };
  }


  T.push({
    id: 'm2pytha4901',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {

        const [a, b, c] = R.pick([[3, 4, 5], [6, 8, 10], [9, 12, 15], [12, 16, 20], [15, 20, 25], [5, 12, 13], [8, 15, 17]]);
        const askRight = R.int(0, 1) === 1;
        const pts = euclidPoints(a, b);
        const shadePts = askRight ? ['L', 'M', 'G', 'C'] : ['B', 'F', 'M', 'L'];
        const rectName = askRight ? 'LMGC' : 'BFML';
        const ans = askRight ? b * b : a * a;
        const givenSide = askRight ? 'AC' : 'AB';
        const givenVal = askRight ? b : a;
        const sqName = askRight ? 'ACHI' : 'ADEB';
        const dims = askRight
          ? [{ from: 'A', to: 'B', label: a + ' cm', side: 'top', bulge: 12 }, { from: 'B', to: 'C', label: c + ' cm', side: 'bottom', bulge: 10 }]
          : [{ from: 'A', to: 'C', label: b + ' cm', side: 'top', bulge: 12 }, { from: 'B', to: 'C', label: c + ' cm', side: 'bottom', bulge: 10 }];
        const figure = {
          tool: 'drawGeometryP38A',
          input: {
            points: pts,
            shades: [{ points: shadePts }],
            segments: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A', 'D'], ['D', 'E'], ['E', 'B'], ['A', 'I'], ['I', 'H'], ['H', 'C'], ['B', 'F'], ['F', 'G'], ['G', 'C'], ['A', 'M']],
            rightAngles: [{ vertex: 'A', p1: 'B', p2: 'C', size: 7 }, { vertex: 'M', p1: 'A', p2: 'G', size: 7 }],
            dims,
            pointLabels: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'L', 'M'],
            shade: true
          }
        };
        const question = `다음 그림과 같이 $\\angle A=90^\\circ$인 직각삼각형 $ABC$의 각 변을 한 변으로 하는 정사각형을 그렸습니다. $\\overline{${askRight ? 'AB' : 'AC'}}=${askRight ? a : b}\\text{ cm}$, $\\overline{BC}=${c}\\text{ cm}$일 때, 색칠한 사각형 $${rectName}$의 넓이를 구하세요. (단, 단위는 $\\text{cm}^2$)`;
        const solution = `직각삼각형 $ABC$에서 피타고라스 정리에 의해 $\\overline{${givenSide}}^2 = ${c}^2 - ${askRight ? a : b}^2 = ${c * c} - ${(askRight ? a : b) ** 2} = ${ans}$이다. 색칠한 직사각형 $${rectName}$의 넓이는 정사각형 $${sqName}$의 넓이와 같으므로 $\\overline{${givenSide}}^2 = ${ans}$($\\text{cm}^2$)이다.`;
        return { question, figure, answer: ans, solution };
      }
      if (mode === 2) {

        const [a, b, c] = R.pick(TRIPLES);
        const askHyp = R.int(0, 1) === 1;
        const pts = euclidPoints(a, b);
        const s1 = a * a, s2 = b * b, s3 = c * c;
        const ans = askHyp ? c : a;
        const figure = {
          tool: 'drawGeometryP38A',
          input: {
            points: pts,
            segments: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A', 'D'], ['D', 'E'], ['E', 'B'], ['A', 'I'], ['I', 'H'], ['H', 'C'], ['B', 'F'], ['F', 'G'], ['G', 'C']],
            rightAngles: [{ vertex: 'A', p1: 'B', p2: 'C', size: 7 }],
            pointLabels: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
            shade: false
          }
        };
        if (askHyp) {
          const question = `다음 그림은 $\\angle A=90^\\circ$인 직각삼각형 $ABC$의 각 변을 한 변으로 하는 세 개의 정사각형을 그린 것입니다. 사각형 $ADEB$의 넓이가 $${s1}\\text{ cm}^2$, 사각형 $ACHI$의 넓이가 $${s2}\\text{ cm}^2$일 때, $\\overline{BC}$의 길이를 구하세요. (단, 단위는 $\\text{cm}$)`;
          const solution = `사각형 $BFGC$의 넓이는 사각형 $ADEB$와 사각형 $ACHI$의 넓이의 합과 같으므로 $\\overline{BC}^2 = ${s1} + ${s2} = ${s3}$이다. 따라서 $\\overline{BC} = ${c}$($\\text{cm}$)이다.`;
          return { question, figure, answer: ans, solution };
        } else {
          const question = `다음 그림은 $\\angle A=90^\\circ$인 직각삼각형 $ABC$의 세 변을 각각 한 변으로 하는 정사각형을 그린 것입니다. 사각형 $BFGC$의 넓이가 $${s3}\\text{ cm}^2$이고 사각형 $ACHI$의 넓이가 $${s2}\\text{ cm}^2$일 때, $\\overline{AB}$의 길이를 구하세요. (단, 단위는 $\\text{cm}$)`;
          const solution = `사각형 $ADEB$의 넓이는 $\\overline{AB}^2 = ${s3} - ${s2} = ${s1}$이다. 따라서 $\\overline{AB} = ${a}$($\\text{cm}$)이다.`;
          return { question, figure, answer: ans, solution };
        }
      }

      const ans = R.int(2, 12);
      const s1 = ans * ans;
      const s2 = R.int(5, 40);
      const s3 = s1 + s2;
      const pts = euclidPoints(6, 8);
      const figure = {
        tool: 'drawGeometryP38A',
        input: {
          points: pts,
          segments: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A', 'D'], ['D', 'E'], ['E', 'B'], ['A', 'I'], ['I', 'H'], ['H', 'C'], ['B', 'F'], ['F', 'G'], ['G', 'C']],
          rightAngles: [{ vertex: 'A', p1: 'B', p2: 'C', size: 7 }],
          pointLabels: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
          shade: false
        }
      };
      const question = `다음 그림은 $\\angle A=90^\\circ$인 직각삼각형 $ABC$의 세 변을 각각 한 변으로 하는 정사각형을 그린 것입니다. 사각형 $BFGC$의 넓이가 $${s3}\\text{ cm}^2$이고 사각형 $ACHI$의 넓이가 $${s2}\\text{ cm}^2$일 때, $\\overline{AB}$의 길이를 구하세요. (단, 단위는 $\\text{cm}$)`;
      const solution = `$\\overline{AB}^2 + \\overline{AC}^2 = \\overline{BC}^2$이므로 사각형 $ADEB$의 넓이는 $\\overline{AB}^2 = ${s3} - ${s2} = ${s1}$($\\text{cm}^2$)이다. 따라서 $\\overline{AB} = ${ans}$($\\text{cm}$)이다.`;
      return { question, figure, answer: ans, solution };
    }
  });


  ;


  T.push({
    id: 'm2pytha4903',
    gen(R) {
      const mode = R.int(1, 3);



      const a = R.int(2, 10);
      let b = R.int(3, 12);
      if (a === b) b += 1;
      const s = 14 / (a + b);
      const L = (a + b) * s;
      const pts = {
        A: P(0, L), B: P(0, 0), C: P(L, 0), D: P(L, L),
        E: P(0, b * s), F: P(a * s, 0), G: P(L, a * s), H: P(b * s, L)
      };
      const innerSq = a * a + b * b;
      const outerSq = (a + b) * (a + b);

      if (mode === 1) {

        const figure = {
          tool: 'drawGeometryP38A',
          input: {
            points: pts,
            shades: [{ points: ['E', 'F', 'G', 'H'] }],
            segments: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['E', 'F'], ['F', 'G'], ['G', 'H'], ['H', 'E']],
            rightAngles: [{ vertex: 'A', p1: 'E', p2: 'H', size: 7 }, { vertex: 'B', p1: 'F', p2: 'E', size: 7 }, { vertex: 'C', p1: 'G', p2: 'F', size: 7 }, { vertex: 'D', p1: 'H', p2: 'G', size: 7 }],
            dims: [{ from: 'A', to: 'E', label: a + ' cm', side: 'left', bulge: 10 }, { from: 'A', to: 'H', label: b + ' cm', side: 'top', bulge: 10 }],
            pointLabels: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
            shade: true
          }
        };
        const sub = R.int(1, 2);
        const question = sub === 1
          ? `다음 그림에서 사각형 $ABCD$는 정사각형이고 $4$개의 직각삼각형은 모두 합동입니다. $\\overline{AE}=${a}\\text{ cm}$, $\\overline{AH}=${b}\\text{ cm}$일 때, 사각형 $EFGH$의 넓이를 구하세요. (단, 단위는 $\\text{cm}^2$)`
          : `다음 그림과 같은 정사각형 $ABCD$에서 $\\overline{AE}=\\overline{BF}=\\overline{CG}=\\overline{DH}=${a}\\text{ cm}$, $\\overline{AH}=\\overline{BE}=\\overline{CF}=\\overline{DG}=${b}\\text{ cm}$일 때, 정사각형 $EFGH$의 넓이를 구하세요. (단, 단위는 $\\text{cm}^2$)`;
        const solution = `직각삼각형 $AEH$에서 피타고라스 정리에 의해 $\\overline{EH}^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${innerSq}$이다. 따라서 정사각형 $EFGH$의 넓이는 $\\overline{EH}^2 = ${innerSq}$($\\text{cm}^2$)이다.`;
        return { question, figure, answer: innerSq, solution };
      }
      if (mode === 2) {

        const figure = {
          tool: 'drawGeometryP38A',
          input: {
            points: pts,
            shades: [{ points: ['E', 'F', 'G', 'H'] }],
            segments: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['E', 'F'], ['F', 'G'], ['G', 'H'], ['H', 'E']],
            rightAngles: [{ vertex: 'A', p1: 'E', p2: 'H', size: 7 }, { vertex: 'B', p1: 'F', p2: 'E', size: 7 }, { vertex: 'C', p1: 'G', p2: 'F', size: 7 }, { vertex: 'D', p1: 'H', p2: 'G', size: 7 }],
            ticks: [{ from: 'A', to: 'E', count: 1 }, { from: 'B', to: 'F', count: 1 }, { from: 'C', to: 'G', count: 1 }, { from: 'D', to: 'H', count: 1 }],
            dims: [{ from: 'A', to: 'E', label: a + ' cm', side: 'left', bulge: 10 }],
            pointLabels: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
            shade: true
          }
        };
        const question = `다음 그림과 같은 정사각형 $ABCD$에서 $\\overline{AE}=\\overline{BF}=\\overline{CG}=\\overline{DH}=${a}\\text{ cm}$이고 사각형 $EFGH$의 넓이가 $${innerSq}\\text{ cm}^2$일 때, 정사각형 $ABCD$의 넓이를 구하세요. (단, 단위는 $\\text{cm}^2$)`;
        const solution = `정사각형 $EFGH$의 넓이가 $${innerSq}\\text{ cm}^2$이므로 직각삼각형 $AEH$에서 $\\overline{AH}^2 = ${innerSq} - ${a}^2 = ${b * b}$가 되어 $\\overline{AH} = ${b}$($\\text{cm}$)이다. 따라서 정사각형 $ABCD$의 한 변의 길이는 $${a} + ${b} = ${a + b}$($\\text{cm}$)이므로 그 넓이는 $${a + b}^2 = ${outerSq}$($\\text{cm}^2$)이다.`;
        return { question, figure, answer: outerSq, solution };
      }

      const figure = {
        tool: 'drawGeometryP38A',
        input: {
          points: pts,
          shades: [{ points: ['E', 'F', 'G', 'H'] }],
          segments: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['E', 'F'], ['F', 'G'], ['G', 'H'], ['H', 'E']],
          rightAngles: [{ vertex: 'A', p1: 'E', p2: 'H', size: 7 }, { vertex: 'B', p1: 'F', p2: 'E', size: 7 }, { vertex: 'C', p1: 'G', p2: 'F', size: 7 }, { vertex: 'D', p1: 'H', p2: 'G', size: 7 }],
          dims: [{ from: 'A', to: 'B', label: (a + b) + ' cm', side: 'left', bulge: 12 }, { from: 'A', to: 'H', label: b + ' cm', side: 'top', bulge: 10 }],
          pointLabels: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
          shade: true
        }
      };
      const question = `다음 그림과 같이 한 변의 길이가 $${a + b}\\text{ cm}$인 정사각형 $ABCD$에서 $4$개의 합동인 직각삼각형을 제외한 정사각형 $EFGH$를 만들었습니다. $\\overline{AH}=${b}\\text{ cm}$일 때, 사각형 $EFGH$의 넓이를 구하세요. (단, 단위는 $\\text{cm}^2$)`;
      const solution = `$\\overline{AE} = ${a + b} - ${b} = ${a}$($\\text{cm}$)이므로 직각삼각형 $AEH$에서 $\\overline{EH}^2 = ${a}^2 + ${b}^2 = ${innerSq}$이다. 따라서 정사각형 $EFGH$의 넓이는 $${innerSq}$($\\text{cm}^2$)이다.`;
      return { question, figure, answer: innerSq, solution };
    }
  });


  ;


  ;


  T.push({
    id: 'm2pytha4906',
    gen(R) {
      const mode = R.int(1, 3);
      const nonTriples = [[4, 5, 6], [5, 7, 10], [6, 10, 12], [8, 10, 13], [7, 9, 11], [5, 8, 10], [6, 9, 11], [7, 10, 12], [8, 11, 14], [9, 12, 16], [10, 12, 15], [7, 12, 14], [9, 13, 15], [11, 13, 16], [6, 7, 9], [8, 9, 12]];

      if (mode === 1) {

        const [a, b, c] = R.pick(TRIPLES.slice(0, 10));
        const rightVertex = R.pick(['A', 'B', 'C']);

        const s = 12 / c;
        let pts, dims;
        if (rightVertex === 'A') {
          const xA = (a * a) / c * s, yA = (a * b) / c * s;
          pts = { B: P(0, 0), C: P(c * s, 0), A: P(xA, yA) };
          dims = [{ from: 'A', to: 'B', label: String(a), side: 'top', bulge: 10 }, { from: 'A', to: 'C', label: String(b), side: 'top', bulge: 10 }, { from: 'B', to: 'C', label: String(c), side: 'bottom', bulge: 10 }];
        } else if (rightVertex === 'C') {
          pts = { B: P(0, 0), C: P(b * s, 0), A: P(b * s, a * s) };
          dims = [{ from: 'A', to: 'B', label: String(c), side: 'top', bulge: 10 }, { from: 'A', to: 'C', label: String(a), side: 'right', bulge: 10 }, { from: 'B', to: 'C', label: String(b), side: 'bottom', bulge: 10 }];
        } else {
          pts = { B: P(0, 0), C: P(b * s, 0), A: P(0, a * s) };
          dims = [{ from: 'A', to: 'B', label: String(a), side: 'left', bulge: 10 }, { from: 'A', to: 'C', label: String(c), side: 'top', bulge: 10 }, { from: 'B', to: 'C', label: String(b), side: 'bottom', bulge: 10 }];
        }
        const figure = {
          tool: 'drawGeometryP38A',
          input: {
            points: pts,
            segments: [['A', 'B'], ['B', 'C'], ['C', 'A']],
            dims,
            pointLabels: ['A', 'B', 'C'],
            shade: false
          }
        };
        const hypName = rightVertex === 'A' ? 'BC' : rightVertex === 'B' ? 'AC' : 'AB';
        const correct = `$\\overline{${hypName}}=${c}$, $${c * c}$ (직각인 각: $\\angle ${rightVertex}=90^\\circ$)`;
        const otherV1 = rightVertex === 'A' ? 'B' : 'A';
        const otherV2 = rightVertex === 'C' ? 'B' : 'C';
        const wrongs = [
          `$\\overline{${hypName}}=${c}$, $${c * c}$ (직각인 각: $\\angle ${otherV1}=90^\\circ$)`,
          `$\\overline{${hypName}}=${c}$, $${c * c}$ (직각인 각: $\\angle ${otherV2}=90^\\circ$)`,
          `$\\overline{${hypName}}=${c}$, $${a * a + b}$ (직각인 각: $\\angle ${rightVertex}=90^\\circ$)`,
          `$\\overline{${hypName}}=${b}$, $${b * b}$ (직각인 각: $\\angle ${rightVertex}=90^\\circ$)`,
          `$\\overline{${hypName}}=${a}$, $${a * a}$ (직각인 각: $\\angle ${otherV1}=90^\\circ$)`
        ];
        const ch = H.choices(R, correct, wrongs);
        const question = `다음 그림의 $\\triangle ABC$에서 가장 긴 변의 길이와 그 제곱의 값, 그리고 직각인 각을 바르게 짝지은 것을 고르세요.`;
        const solution = `세 변 중 가장 긴 변은 $\\overline{${hypName}}=${c}$이고, $${c}^2 = ${c * c}$, 나머지 두 변의 길이의 제곱의 합은 $${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${c * c}$이므로 $\\triangle ABC$는 $\\angle ${rightVertex}=90^\\circ$인 직각삼각형이다.`;
        return { question, figure, choices: ch.choices, answer: ch.answer, solution };
      }
      if (mode === 2) {

        const rightOne = R.pick(TRIPLES.slice(0, 12));
        const wrongFour = R.sample(nonTriples, 5);
        const fmt = (arr) => `$${arr[0]}$, $${arr[1]}$, $${arr[2]}$`;
        const correct = fmt(rightOne);
        const wrongs = wrongFour.map(fmt);
        const ch = H.choices(R, correct, wrongs);
        const question = `삼각형의 세 변의 길이가 다음과 같을 때, 직각삼각형인 것을 고르세요.`;
        const solution = `$${rightOne[0]}^2 + ${rightOne[1]}^2 = ${rightOne[0] ** 2} + ${rightOne[1] ** 2} = ${rightOne[2] ** 2} = ${rightOne[2]}^2$이므로 세 변의 길이가 $${rightOne[0]}$, $${rightOne[1]}$, $${rightOne[2]}$인 삼각형은 직각삼각형이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution };
      }

      const wrongOne = R.pick(nonTriples);
      const rightFour = R.sample(TRIPLES.slice(0, 12), 5);
      const fmt = (arr) => `$${arr[0]}$, $${arr[1]}$, $${arr[2]}$`;
      const correct = fmt(wrongOne);
      const wrongs = rightFour.map(fmt);
      const ch = H.choices(R, correct, wrongs);
      const question = `삼각형의 세 변의 길이가 다음과 같을 때, 직각삼각형이 아닌 것을 고르세요.`;
      const solution = `$${wrongOne[0]}^2 + ${wrongOne[1]}^2 = ${wrongOne[0] ** 2 + wrongOne[1] ** 2} \\ne ${wrongOne[2] ** 2} = ${wrongOne[2]}^2$이므로 세 변의 길이가 $${wrongOne[0]}$, $${wrongOne[1]}$, $${wrongOne[2]}$인 삼각형은 직각삼각형이 아니다.`;
      return { question, choices: ch.choices, answer: ch.answer, solution };
    }
  });


  ;


  T.push({
    id: 'm2pytha4908',
    gen(R) {
      const mode = R.int(1, 2);
      if (mode === 1) {

        const [a, b, c] = R.pick(TRIPLES.slice(0, 12));
        const sub = R.int(1, 2);
        const given1 = sub === 1 ? a : b;
        const given2 = sub === 1 ? b : c;
        const ans = sub === 1 ? c : a;


        const correct = `$${ans}\\text{ cm}$`;
        const wNums = [ans - 2, ans - 1, ans + 1, ans + 2, ans + 3, ans + 4].filter(v => v > 0 && v !== ans);
        const wrongs = wNums.map(v => `$${v}\\text{ cm}$`);
        const ch = H.choices(R, correct, wrongs);
        const question = `다음 중 두 변의 길이가 $${given1}\\text{ cm}$, $${given2}\\text{ cm}$인 직각삼각형의 나머지 한 변의 길이가 될 수 있는 것을 고르세요.`;
        const solText = sub === 1
          ? `나머지 한 변의 길이를 $x\\text{ cm}$라 할 때, $x$가 빗변의 길이이면 $x^2 = ${a}^2 + ${b}^2 = ${c * c}$이므로 $x = ${c}$이다.`
          : `나머지 한 변의 길이를 $x\\text{ cm}$라 할 때, $${c}\\text{ cm}$가 빗변의 길이이면 $x^2 = ${c}^2 - ${b}^2 = ${a * a}$이므로 $x = ${a}$이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution: solText };
      }

      const [a, b, c] = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]);
      const askObtuse = R.int(0, 1) === 1;
      if (askObtuse) {

        const ans = a + b - c - 1;
        const question = `세 변의 길이가 $${a}\\text{ cm}$, $${b}\\text{ cm}$, $x\\text{ cm}$인 삼각형이 둔각삼각형이 되도록 하는 자연수 $x$의 개수를 구하세요. (단, $x > ${b}$)`;
        const solution = `삼각형의 결정 조건에 의해 $x < ${a} + ${b} = ${a + b}$이고, 가장 긴 변의 길이가 $x$인 둔각삼각형이 되려면 $x^2 > ${a}^2 + ${b}^2 = ${c * c}$에서 $x > ${c}$이어야 한다. 따라서 $${c} < x < ${a + b}$이므로 자연수 $x$의 개수는 $${ans}$이다.`;
        return { question, answer: ans, solution };
      } else {

        const [ea, eb, ec] = R.pick([[6, 8, 10], [9, 12, 15], [12, 16, 20], [15, 20, 25], [8, 15, 17], [10, 24, 26]]);
        const ans = ec - eb - 1;
        const question = `세 변의 길이가 $${ea}\\text{ cm}$, $${eb}\\text{ cm}$, $x\\text{ cm}$인 삼각형이 예각삼각형이 되도록 하는 자연수 $x$의 개수를 구하세요. (단, $x > ${eb}$)`;
        const solution = `가장 긴 변의 길이가 $x$인 예각삼각형이 되려면 $x^2 < ${ea}^2 + ${eb}^2 = ${ec * ec}$에서 $x < ${ec}$이어야 한다. 따라서 $${eb} < x < ${ec}$이므로 자연수 $x$의 개수는 $${ans}$이다.`;
        return { question, answer: ans, solution };
      }
    }
  });

  return {
    unit: 'm2_pyth',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2pytha4901","m2pytha4903","m2pytha4906","m2pytha4908"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const P = (x, y) => ({ type: 'xy', x: +x.toFixed(3), y: +y.toFixed(3) });
  ;
  ;


  ;


  T.push({
    id: 'm2pythb10202',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode < 3) {
        const ad = R.int(3, 15), bc = R.int(ad + 1, 18);
        const ans = ad * ad + bc * bc;
        const O = [0, 0], A = [0, 5], B = [-4, 0], C = [0, -6], D = [4.5, 0];
        if (mode === 0) {
          const figure = {
            tool: 'drawGeometryP38A',
            input: {
              points: { A: P(...A), B: P(...B), C: P(...C), D: P(...D), O: P(...O) },
              segments: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C'], ['B', 'D']],
              rightAngles: [{ vertex: 'O', p1: 'A', p2: 'D', size: 7 }],
              dims: [
                { from: 'A', to: 'D', label: String(ad), side: 'top', bulge: 14 },
                { from: 'B', to: 'C', label: String(bc), side: 'bottom', bulge: 14 }
              ],
              pointLabels: ['A', 'B', 'C', 'D'],
              shade: false
            }
          };
          return {
            question: `다음 그림과 같이 두 대각선이 직교하는 사각형 $ABCD$에서 $\\overline{AD}=${ad}$, $\\overline{BC}=${bc}$일 때, $\\overline{AB}^2+\\overline{CD}^2$의 값을 구하세요.`,
            figure,
            answer: ans,
            solution: `두 대각선이 직교하는 사각형 $ABCD$에서 $\\overline{AB}^2+\\overline{CD}^2=\\overline{BC}^2+\\overline{AD}^2$이므로 $\\overline{AB}^2+\\overline{CD}^2=${bc}^2+${ad}^2=${bc * bc}+${ad * ad}=${ans}$이다.`
          };
        } else if (mode === 1) {
          const A2 = [-3.5, 3.5], B2 = [-3.5, -3.5], C2 = [4, -4], D2 = [5, 5];
          const figure = {
            tool: 'drawGeometryP38A',
            input: {
              points: { A: P(...A2), B: P(...B2), C: P(...C2), D: P(...D2), O: P(0, 0) },
              segments: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C'], ['B', 'D']],
              rightAngles: [{ vertex: 'O', p1: 'A', p2: 'D', size: 7 }],
              dims: [
                { from: 'A', to: 'D', label: ad + ' cm', side: 'top', bulge: 16 },
                { from: 'B', to: 'C', label: bc + ' cm', side: 'bottom', bulge: 16 },
                { from: 'A', to: 'B', label: 'x cm', side: 'left', bulge: 16 },
                { from: 'C', to: 'D', label: 'y cm', side: 'right', bulge: 16 }
              ],
              pointLabels: ['A', 'B', 'C', 'D', 'O'],
              shade: false
            }
          };
          return {
            question: `다음 그림의 사각형 $ABCD$에서 $\\angle AOD=90^\\circ$이고 $\\overline{AD}=${ad}$ cm, $\\overline{BC}=${bc}$ cm, $\\overline{AB}=x$ cm, $\\overline{CD}=y$ cm일 때, $x^2+y^2$의 값을 구하세요.`,
            figure,
            answer: ans,
            solution: `두 대각선이 직교하는 사각형 $ABCD$에서 $\\overline{AB}^2+\\overline{CD}^2=\\overline{BC}^2+\\overline{AD}^2$이므로 $x^2+y^2=${bc}^2+${ad}^2=${bc * bc}+${ad * ad}=${ans}$이다.`
          };
        } else {
          const A2 = [-3.5, 3.5], B2 = [-3.5, -3.5], C2 = [4, -4], D2 = [5, 5];
          const figure = {
            tool: 'drawGeometryP38A',
            input: {
              points: { A: P(...A2), B: P(...B2), C: P(...C2), D: P(...D2), O: P(0, 0) },
              segments: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C'], ['B', 'D']],
              rightAngles: [{ vertex: 'O', p1: 'A', p2: 'D', size: 7 }],
              dims: [
                { from: 'A', to: 'D', label: ad + ' cm', side: 'top', bulge: 16 },
                { from: 'B', to: 'C', label: bc + ' cm', side: 'bottom', bulge: 16 }
              ],
              pointLabels: ['A', 'B', 'C', 'D', 'O'],
              shade: false
            }
          };
          return {
            question: `다음 그림의 사각형 $ABCD$에서 $\\angle AOD=90^\\circ$이고 $\\overline{AD}=${ad}$ cm, $\\overline{BC}=${bc}$ cm일 때, $\\overline{AB}^2+\\overline{CD}^2$의 값을 구하세요.`,
            figure,
            answer: ans,
            solution: `두 대각선이 직교하는 사각형 $ABCD$에서 $\\overline{AB}^2+\\overline{CD}^2=\\overline{BC}^2+\\overline{AD}^2$이므로 $\\overline{AB}^2+\\overline{CD}^2=${bc}^2+${ad}^2=${bc * bc}+${ad * ad}=${ans}$이다.`
          };
        }
      } else {
        const O = [0, 0], A = [0, 5], B = [-4, 0], C = [0, -6], D = [4.5, 0];
        const figure = {
          tool: 'drawGeometryP38A',
          input: {
            points: { A: P(...A), B: P(...B), C: P(...C), D: P(...D), O: P(...O) },
            segments: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C'], ['B', 'D']],
            rightAngles: [{ vertex: 'O', p1: 'A', p2: 'D', size: 7 }],
            dims: [
              { from: 'A', to: 'O', label: 'a', inside: true, bulge: 6 },
              { from: 'B', to: 'O', label: 'b', inside: true, bulge: 6 },
              { from: 'C', to: 'O', label: 'c', inside: true, bulge: 6 },
              { from: 'D', to: 'O', label: 'd', inside: true, bulge: 6 }
            ],
            pointLabels: ['A', 'B', 'C', 'D', 'O'],
            shade: false
          }
        };
        const sub = R.int(0, 1);
        const item = [
          {
            box: `피타고라스 정리에 의하여\n$\\overline{AB}^2=\\text{(가)}$\n$\\text{(나)}=b^2+c^2$\n$\\overline{CD}^2=\\text{(다)}$\n$\\overline{DA}^2=a^2+d^2$\n따라서 $\\overline{AB}^2+\\overline{CD}^2=\\overline{BC}^2+\\overline{DA}^2$이다.`,
            ask: '(가), (나), (다)',
            ok: '$a^2+b^2$, $\\overline{BC}^2$, $c^2+d^2$',
            wr: [
              '$a^2+d^2$, $\\overline{BC}^2$, $b^2+c^2$',
              '$a^2+b^2$, $\\overline{DA}^2$, $c^2+d^2$',
              '$b^2+c^2$, $\\overline{BC}^2$, $a^2+d^2$',
              '$a^2+c^2$, $\\overline{BC}^2$, $b^2+d^2$'
            ]
          },
          {
            box: `피타고라스 정리에 의하여\n$\\text{(가)}=a^2+b^2$\n$\\text{(나)}=b^2+c^2$\n$\\overline{CD}^2=c^2+d^2$\n$\\text{(다)}=a^2+d^2$\n따라서 $\\overline{AB}^2+\\overline{CD}^2=\\overline{BC}^2+\\overline{DA}^2$이다.`,
            ask: '(가), (나), (다)',
            ok: '$\\overline{AB}^2$, $\\overline{BC}^2$, $\\overline{DA}^2$',
            wr: [
              '$\\overline{AB}^2$, $\\overline{DA}^2$, $\\overline{BC}^2$',
              '$\\overline{BC}^2$, $\\overline{AB}^2$, $\\overline{DA}^2$',
              '$\\overline{DA}^2$, $\\overline{BC}^2$, $\\overline{AB}^2$',
              '$\\overline{AB}^2$, $\\overline{CD}^2$, $\\overline{DA}^2$'
            ]
          }
        ][sub];
        const ch = H.choices(R, item.ok, item.wr);
        return {
          question: `다음은 사각형 $ABCD$에서 두 대각선이 점 $O$에서 직교할 때, $\\overline{AB}^2+\\overline{CD}^2=\\overline{BC}^2+\\overline{DA}^2$이 성립함을 설명하는 과정입니다. ${item.ask}에 알맞은 것을 차례대로 나열한 것을 고르세요.\n${item.box}`,
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: `네 직각삼각형 $AOB$, $BOC$, $COD$, $DOA$에서 각각 피타고라스 정리를 적용하면 ${item.ask}에 알맞은 것은 차례대로 ${item.ok}이다.`
        };
      }
    }
  });


  ;


  ;


  ;


  ;


  ;

  return {
    unit: 'm2_pyth',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2pythb10202"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const P = (x, y) => ({ type: 'origin', x: +x.toFixed(3), y: +y.toFixed(3) });

  T.push({
    id: 'h18m2pyth01',
    gen(R) {
      const mode = R.int(0, 2);
      const s1 = R.int(3, 28), s2 = R.int(3, 28);
      const s3 = s1 + s2;
      const B = [0, 0], C = [10, 0], A = [3.6, 4.8];
      const pts = { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]) };
      const segs = [['A', 'B'], ['B', 'C'], ['C', 'A']];
      const ras = [{ vertex: 'A', p1: 'B', p2: 'C', size: 8 }];
      const pl = [{ point: 'A', dy: -12 }, { point: 'B', dx: -12, dy: 4 }, { point: 'C', dx: 12, dy: 4 }];
      if (mode === 0) {
        const askHyp = R.int(0, 1) === 0;
        const ans = askHyp ? s3 : s2;
        const semi = askHyp
          ? [
              { p1: 'A', p2: 'B', outwardRef: 'C', away: true, fill: 'none', label: s1 + ' cm²' },
              { p1: 'A', p2: 'C', outwardRef: 'B', away: true, fill: 'none', label: s2 + ' cm²' },
              { p1: 'B', p2: 'C', outwardRef: 'A', away: true, fill: '#dcdcdc' }
            ]
          : [
              { p1: 'A', p2: 'B', outwardRef: 'C', away: true, fill: 'none', label: s1 + ' cm²' },
              { p1: 'A', p2: 'C', outwardRef: 'B', away: true, fill: '#dcdcdc' },
              { p1: 'B', p2: 'C', outwardRef: 'A', away: true, fill: 'none', label: s3 + ' cm²' }
            ];
        const figure = { tool: 'drawGeometryP40A', input: { points: pts, semicircles: semi, segments: segs, rightAngles: ras, pointLabels: pl, shade: false } };
        const qText = askHyp
          ? `다음 그림은 $\\angle A=90^\\circ$인 직각삼각형 $ABC$의 세 변을 각각 지름으로 하는 반원을 그린 것입니다. $\\overline{AB}$, ${H.m('\\overline{AC}', '을를')} 지름으로 하는 반원의 넓이가 각각 $${s1}$ cm$^2$, $${s2}$ cm$^2$일 때, 색칠한 $\\overline{BC}$를 지름으로 하는 반원의 넓이는 몇 cm$^2$인지 구하세요.`
          : `다음 그림은 $\\angle A=90^\\circ$인 직각삼각형 $ABC$의 세 변을 각각 지름으로 하는 반원을 그린 것입니다. $\\overline{AB}$, ${H.m('\\overline{BC}', '을를')} 지름으로 하는 반원의 넓이가 각각 $${s1}$ cm$^2$, $${s3}$ cm$^2$일 때, 색칠한 $\\overline{AC}$를 지름으로 하는 반원의 넓이는 몇 cm$^2$인지 구하세요.`;
        return {
          question: qText,
          figure,
          answer: ans,
          solution: askHyp
            ? `빗변을 지름으로 하는 반원의 넓이는 다른 두 변을 지름으로 하는 반원의 넓이의 합과 같으므로 $${s1}+${s2}=${s3}$(cm$^2$)이다.`
            : `빗변을 지름으로 하는 반원의 넓이는 다른 두 변을 지름으로 하는 반원의 넓이의 합과 같으므로 색칠한 반원의 넓이는 $${s3}-${s1}=${s2}$(cm$^2$)이다.`
        };
      } else if (mode === 1) {
        const askHyp = R.int(0, 1) === 0;
        const ans = askHyp ? s3 : s2;
        const semi = [
          { p1: 'A', p2: 'B', outwardRef: 'C', away: true, fill: 'none', label: 'S₁' },
          { p1: 'A', p2: 'C', outwardRef: 'B', away: true, fill: !askHyp ? '#dcdcdc' : 'none', label: 'S₂' },
          { p1: 'B', p2: 'C', outwardRef: 'A', away: true, fill: askHyp ? '#dcdcdc' : 'none', label: 'S₃' }
        ];
        const figure = { tool: 'drawGeometryP40A', input: { points: pts, semicircles: semi, segments: segs, rightAngles: ras, pointLabels: pl, shade: false } };
        const qText = askHyp
          ? `다음 그림과 같이 $\\angle A=90^\\circ$인 직각삼각형 $ABC$의 세 변 $\\overline{AB}$, $\\overline{AC}$, ${H.m('\\overline{BC}', '을를')} 각각 지름으로 하는 반원의 넓이를 차례로 $S_1$, $S_2$, $S_3$이라 할 때, $S_1=${s1}\\pi$ cm$^2$, $S_2=${s2}\\pi$ cm$^2$입니다. $S_3=k\\pi$ cm$^2$일 때, $k$의 값을 구하세요.`
          : `다음 그림과 같이 $\\angle A=90^\\circ$인 직각삼각형 $ABC$의 세 변 $\\overline{AB}$, $\\overline{AC}$, ${H.m('\\overline{BC}', '을를')} 각각 지름으로 하는 반원의 넓이를 차례로 $S_1$, $S_2$, $S_3$이라 할 때, $S_1=${s1}\\pi$ cm$^2$, $S_3=${s3}\\pi$ cm$^2$입니다. $S_2=k\\pi$ cm$^2$일 때, $k$의 값을 구하세요.`;
        return {
          question: qText,
          figure,
          answer: ans,
          solution: askHyp
            ? `$S_3=S_1+S_2=${s1}\\pi+${s2}\\pi=${s3}\\pi$(cm$^2$)이므로 $k=${s3}$이다.`
            : `$S_3=S_1+S_2$이므로 $S_2=S_3-S_1=${s3}\\pi-${s1}\\pi=${s2}\\pi$(cm$^2$)에서 $k=${s2}$이다.`
        };
      } else {
        const r1 = R.int(2, 6) * 2, r2 = R.int(2, 6) * 2;
        const ab = 2 * r1, ac = 2 * r2;
        const area1 = (r1 * r1) / 2, area2 = (r2 * r2) / 2;
        const ans = area1 + area2;
        const semi = [
          { p1: 'A', p2: 'B', outwardRef: 'C', away: true, fill: 'none', label: area1 + 'π cm²' },
          { p1: 'A', p2: 'C', outwardRef: 'B', away: true, fill: 'none', label: area2 + 'π cm²' },
          { p1: 'B', p2: 'C', outwardRef: 'A', away: true, fill: '#dcdcdc' }
        ];
        const figure = {
          tool: 'drawGeometryP40A',
          input: {
            points: pts,
            semicircles: semi,
            segments: segs,
            rightAngles: ras,
            dims: [
              { from: 'A', to: 'B', label: ab + ' cm', inside: true, bulge: 6 },
              { from: 'A', to: 'C', label: ac + ' cm', inside: true, bulge: -6 }
            ],
            pointLabels: pl,
            shade: false
          }
        };
        return {
          question: `다음 그림과 같이 $\\angle A=90^\\circ$이고 $\\overline{AB}=${ab}$ cm, $\\overline{AC}=${ac}$ cm인 직각삼각형 $ABC$의 세 변을 각각 지름으로 하는 반원을 그렸습니다. 색칠한 $\\overline{BC}$를 지름으로 하는 반원의 넓이를 $k\\pi$ cm$^2$라 할 때, $k$의 값을 구하세요.`,
          figure,
          answer: ans,
          solution: `$\\overline{AB}$, ${H.m('\\overline{AC}', '을를')} 지름으로 하는 반원의 넓이는 각각 $\\frac{1}{2}\\times \\pi \\times ${r1}^2=${area1}\\pi$(cm$^2$), $\\frac{1}{2}\\times \\pi \\times ${r2}^2=${area2}\\pi$(cm$^2$)이다. 따라서 색칠한 반원의 넓이는 $${area1}\\pi+${area2}\\pi=${ans}\\pi$(cm$^2$)이므로 $k=${ans}$이다.`
        };
      }
    }
  });

  ;

  ;

  return {
    unit: 'm2_pyth',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h18m2pyth01"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const P = (x, y) => ({ type: 'xy', x: +x.toFixed(3), y: +y.toFixed(3) });


  ;

  ;


  ;


  ;


  ;

  ;
  ;


  ;


  T.push({
    id: 'x05m2pyth06',
    gen(R) {
      const a = R.int(2, 12), b = R.int(2, 12), c = R.int(2, 12), d = R.int(2, 12);
      const mode = R.int(0, 3);
      const A = [0, 0], B = [6, 0], C = [6, 5];
      const ac = Math.hypot(6, 5), ux1 = -5 / ac, uy1 = 6 / ac, D = [C[0] + 4.5 * ux1, C[1] + 4.5 * uy1];
      const ad = Math.hypot(D[0], D[1]), ux2 = -D[1] / ad, uy2 = D[0] / ad, E = [D[0] + 4 * ux2, D[1] + 4 * uy2];
      const figure = {
        tool: 'drawGeometryP38A',
        input: {
          points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), E: P(E[0], E[1]) },
          segments: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'E'], ['A', 'C'], ['A', 'D'], ['A', 'E']],
          rightAngles: [{ vertex: 'B', p1: 'A', p2: 'C', size: 7 }, { vertex: 'C', p1: 'A', p2: 'D', size: 7 }, { vertex: 'D', p1: 'A', p2: 'E', size: 7 }],
          pointLabels: [{ point: 'A', dx: -6, dy: 12 }, { point: 'B', dx: 10, dy: 10 }, { point: 'C', dx: 12, dy: 0 }, { point: 'D', dx: 6, dy: -12 }, { point: 'E', dx: -12, dy: -6 }],
          shade: false
        }
      };
      if (mode === 0) {
        const k = R.int(2, 25);
        return {
          question: `다음 그림에서 $\\angle ABC=\\angle ACD=\\angle ADE=90^{\\circ}$이고 $\\overline{AB}=\\overline{BC}=\\overline{CD}=\\overline{DE}=${k}$ cm일 때, $\\overline{AE}$의 길이는 몇 cm인지 구하세요.`,
          figure, answer: 2 * k,
          solution: `$\\overline{AC}^{2}=${k}^{2}+${k}^{2}=2\\times ${k}^{2}$, $\\overline{AD}^{2}=3\\times ${k}^{2}$, $\\overline{AE}^{2}=4\\times ${k}^{2}=\\left(${2 * k}\\right)^{2}$이므로 $\\overline{AE}=${2 * k}$ cm이다.`
        };
      }
      if (mode === 1) {
        const ans = a * a + b * b + c * c + d * d;
        return {
          question: `다음 그림에서 $\\angle ABC=\\angle ACD=\\angle ADE=90^{\\circ}$이고 $\\overline{AB}=${a}$, $\\overline{BC}=${b}$, $\\overline{CD}=${c}$, $\\overline{DE}=${d}$일 때, $\\overline{AE}^{2}$의 값을 구하세요.`,
          figure, answer: ans,
          solution: `피타고라스 정리를 차례로 적용하면 $\\overline{AE}^{2}=\\overline{AB}^{2}+\\overline{BC}^{2}+\\overline{CD}^{2}+\\overline{DE}^{2}=${a}^{2}+${b}^{2}+${c}^{2}+${d}^{2}=${ans}$이다.`
        };
      }
      if (mode === 2) {
        const ans = (a * a + b * b) + (a * a + b * b + c * c);
        return {
          question: `다음 그림에서 $\\angle ABC=\\angle ACD=\\angle ADE=90^{\\circ}$이고 $\\overline{AB}=${a}$, $\\overline{BC}=${b}$, $\\overline{CD}=${c}$, $\\overline{DE}=${d}$일 때, $\\overline{AC}^{2}+\\overline{AD}^{2}$의 값을 구하세요.`,
          figure, answer: ans,
          solution: `$\\overline{AC}^{2}=${a}^{2}+${b}^{2}=${a * a + b * b}$이고 $\\overline{AD}^{2}=\\overline{AC}^{2}+${c}^{2}=${a * a + b * b + c * c}$이므로 $\\overline{AC}^{2}+\\overline{AD}^{2}=${ans}$이다.`
        };
      }
      const ae = R.int(7, 20), ae2 = ae * ae;
      let s3 = a * a + b * b + c * c;
      while (s3 >= ae2) { s3 -= 10; }
      const de2 = ae2 - s3;
      return {
        question: `다음 그림에서 $\\angle ABC=\\angle ACD=\\angle ADE=90^{\\circ}$이고 $\\overline{AB}^{2}+\\overline{BC}^{2}+\\overline{CD}^{2}=${s3}$, $\\overline{AE}=${ae}$일 때, $\\overline{DE}^{2}$의 값을 구하세요.`,
        figure, answer: de2,
        solution: `$\\overline{AE}^{2}=\\overline{AB}^{2}+\\overline{BC}^{2}+\\overline{CD}^{2}+\\overline{DE}^{2}$이므로 $${ae}^{2}=${s3}+\\overline{DE}^{2}$에서 $\\overline{DE}^{2}=${de2}$이다.`
      };
    }
  });


  T.push({
    id: 'x05m2pyth07',
    gen(R) {
      let be = R.int(5, 15), cd = R.int(5, 15), de = R.int(3, Math.min(be, cd) - 1);
      const sum2 = be * be + cd * cd, bc2 = sum2 - de * de;
      const mode = R.int(0, 3);
      const figure = {
        tool: 'drawGeometryP38A',
        input: {
          points: { A: P(6, 8), B: P(0, 0), C: P(15, 0), D: P(3.3, 4.4), E: P(10.5, 4) },
          segments: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['D', 'E'], ['B', 'E'], ['C', 'D']],
          rightAngles: [{ vertex: 'A', p1: 'B', p2: 'C', size: 8 }],
          pointLabels: [{ point: 'A', dx: 0, dy: -12 }, { point: 'B', dx: -12, dy: 8 }, { point: 'C', dx: 12, dy: 8 }, { point: 'D', dx: -12, dy: -4 }, { point: 'E', dx: 12, dy: -4 }],
          shade: false
        }
      };
      if (mode === 0) {
        return {
          question: `다음 그림과 같이 $\\angle A=90^{\\circ}$인 직각삼각형 $ABC$에서 두 변 $AB$, $AC$ 위에 각각 점 $D$, $E$가 있다. $\\overline{BE}=${be}$, $\\overline{CD}=${cd}$일 때, $\\overline{DE}^{2}+\\overline{BC}^{2}$의 값을 구하세요.`,
          figure, answer: sum2,
          solution: `$\\angle A=90^{\\circ}$인 직각삼각형에서 $\\overline{DE}^{2}+\\overline{BC}^{2}=\\overline{BE}^{2}+\\overline{CD}^{2}=${be}^{2}+${cd}^{2}=${sum2}$이다.`
        };
      }
      if (mode === 1) {
        return {
          question: `다음 그림과 같이 $\\angle A=90^{\\circ}$인 직각삼각형 $ABC$의 두 변 $AB$, $AC$ 위의 점 $D$, $E$에 대하여 $\\overline{BE}=${be}$, $\\overline{CD}=${cd}$, $\\overline{DE}=${de}$일 때, $\\overline{BC}^{2}$의 값을 구하세요.`,
          figure, answer: bc2,
          solution: `$\\overline{DE}^{2}+\\overline{BC}^{2}=\\overline{BE}^{2}+\\overline{CD}^{2}$이므로 $${de}^{2}+\\overline{BC}^{2}=${be}^{2}+${cd}^{2}$에서 $\\overline{BC}^{2}=${bc2}$이다.`
        };
      }
      if (mode === 2) {
        return {
          question: `다음 그림과 같이 $\\angle A=90^{\\circ}$인 직각삼각형 $ABC$의 두 변 $AB$, $AC$ 위의 점 $D$, $E$에 대하여 $\\overline{BC}^{2}=${bc2}$, $\\overline{DE}=${de}$, $\\overline{BE}=${be}$일 때, $\\overline{CD}$의 길이를 구하세요.`,
          figure, answer: cd,
          solution: `$\\overline{BE}^{2}+\\overline{CD}^{2}=\\overline{DE}^{2}+\\overline{BC}^{2}$이므로 $${be}^{2}+\\overline{CD}^{2}=${de}^{2}+${bc2}=${sum2}$에서 $\\overline{CD}^{2}=${cd * cd}$, $\\overline{CD}=${cd}$이다.`
        };
      }
      const ad = R.int(2, 7), ae = R.int(2, 7), ab = ad + R.int(2, 7), ac = ae + R.int(2, 7);
      const ans = ad * ad + ae * ae + ab * ab + ac * ac;
      return {
        question: `다음 그림과 같이 $\\angle A=90^{\\circ}$인 직각삼각형 $ABC$에서 점 $D$, $E$가 각각 변 $AB$, $AC$ 위에 있다. $\\overline{AD}=${ad}$, $\\overline{AE}=${ae}$, $\\overline{AB}=${ab}$, $\\overline{AC}=${ac}$일 때, $\\overline{BE}^{2}+\\overline{CD}^{2}$의 값을 구하세요.`,
        figure, answer: ans,
        solution: `$\\overline{BE}^{2}+\\overline{CD}^{2}=\\left(\\overline{AB}^{2}+\\overline{AE}^{2}\\right)+\\left(\\overline{AC}^{2}+\\overline{AD}^{2}\\right)=${ab}^{2}+${ae}^{2}+${ac}^{2}+${ad}^{2}=${ans}$이다.`
      };
    }
  });


  T.push({
    id: 'x05m2pyth08',
    gen(R) {
      const a = R.int(2, 12), b = R.int(a + 1, 15);
      const inner = a * a + b * b, outer = (a + b) * (a + b), tris = 2 * a * b;
      const mode = R.int(0, 3);
      const sc = 12 / (a + b), da = +(a * sc).toFixed(3), db = +(b * sc).toFixed(3), s = +((a + b) * sc).toFixed(3);
      const figure = {
        tool: 'drawGeometryP38A',
        input: {
          points: { B: P(0, 0), C: P(s, 0), D: P(s, s), A: P(0, s), E: P(0, db), F: P(da, 0), G: P(s, da), H: P(db, s) },
          segments: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['E', 'F'], ['F', 'G'], ['G', 'H'], ['H', 'E']],
          shades: [{ points: ['E', 'F', 'G', 'H'] }],
          rightAngles: [{ vertex: 'A', p1: 'E', p2: 'H', size: 7 }, { vertex: 'B', p1: 'F', p2: 'E', size: 7 }, { vertex: 'C', p1: 'G', p2: 'F', size: 7 }, { vertex: 'D', p1: 'H', p2: 'G', size: 7 }],
          pointLabels: [{ point: 'A', dx: -10, dy: -10 }, { point: 'B', dx: -10, dy: 10 }, { point: 'C', dx: 10, dy: 10 }, { point: 'D', dx: 10, dy: -10 }, { point: 'E', dx: -12, dy: 0 }, { point: 'F', dx: 0, dy: 14 }, { point: 'G', dx: 12, dy: 0 }, { point: 'H', dx: 0, dy: -12 }],
          shade: false
        }
      };
      if (mode === 0) {
        return {
          question: `다음 그림과 같이 한 변의 길이가 ${H.m(a + b)} cm인 정사각형 $ABCD$의 네 변 위에 $\\overline{AE}=\\overline{BF}=\\overline{CG}=\\overline{DH}=${a}$ cm가 되도록 점 $E$, $F$, $G$, $H$를 잡았을 때, 색칠한 정사각형 $EFGH$의 넓이는 몇 제곱센티미터인지 구하세요.`,
          figure, answer: inner,
          solution: `$\\overline{AH}=${a + b}-${a}=${b}$ cm이므로 직각삼각형 $AEH$에서 $\\overline{EH}^{2}=${a}^{2}+${b}^{2}=${inner}$이다. 따라서 정사각형 $EFGH$의 넓이는 ${H.m(inner, '이다')}.`
        };
      }
      if (mode === 1) {
        return {
          question: `다음 그림과 같이 정사각형 $ABCD$를 합동인 직각삼각형 $4$개와 정사각형 $EFGH$로 나누었다. $\\overline{AE}=${a}$ cm이고 정사각형 $EFGH$의 넓이가 ${H.m(inner)} 제곱센티미터일 때, 정사각형 $ABCD$의 넓이는 몇 제곱센티미터인지 구하세요.`,
          figure, answer: outer,
          solution: `$\\overline{EH}^{2}=\\overline{AE}^{2}+\\overline{AH}^{2}$에서 $${inner}=${a}^{2}+\\overline{AH}^{2}$이므로 $\\overline{AH}=${b}$ cm이다. 따라서 정사각형 $ABCD$의 한 변의 길이는 $${a}+${b}=${a + b}$ cm이고 넓이는 $${outer}$이다.`
        };
      }
      if (mode === 2) {
        return {
          question: `다음 그림과 같이 정사각형 $ABCD$에서 $\\overline{AE}=\\overline{BF}=\\overline{CG}=\\overline{DH}=${a}$ cm, $\\overline{AH}=\\overline{BE}=\\overline{CF}=\\overline{DG}=${b}$ cm일 때, 네 직각삼각형 $AEH$, $BFE$, $CGF$, $DHG$의 넓이의 합은 몇 제곱센티미터인지 구하세요.`,
          figure, answer: tris,
          solution: `네 직각삼각형은 모두 합동이므로 넓이의 합은 $4\\times\\left(\\frac{1}{2}\\times ${a}\\times ${b}\\right)=${tris}$이다.`
        };
      }
      return {
        question: `다음 그림과 같이 합동인 네 직각삼각형과 정사각형 $EFGH$로 이루어진 정사각형 $ABCD$의 넓이가 ${H.m(outer)} 제곱센티미터이고 정사각형 $EFGH$의 넓이가 ${H.m(inner)} 제곱센티미터일 때, 삼각형 $AEH$의 넓이는 몇 제곱센티미터인지 구하세요.`,
        figure, answer: (a * b) / 2,
        solution: `네 직각삼각형의 넓이의 합은 $${outer}-${inner}=${tris}$이므로 삼각형 $AEH$의 넓이는 $\\frac{${tris}}{4}=${(a * b) / 2}$이다.`
      };
    }
  });

  return {
    unit: 'm2_pyth',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["x05m2pyth06","x05m2pyth07","x05m2pyth08"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const XY = (x, y) => ({ type: 'xy', x: +x.toFixed(3), y: +y.toFixed(3) });

  ;

  ;

  ;

  ;

  T.push({
    id: 'x27m2pyth05',
    gen(R) {
      const acutes = [
        [3, 3, 4], [4, 5, 6], [5, 6, 7], [6, 7, 8], [7, 8, 9],
        [4, 4, 5], [5, 5, 7], [6, 8, 9], [7, 9, 11], [8, 10, 12],
        [5, 7, 8], [6, 7, 9], [8, 9, 12], [9, 10, 13], [10, 11, 14]
      ];
      const rights = [
        [3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15],
        [7, 24, 25], [12, 16, 20], [10, 24, 26], [15, 20, 25], [9, 40, 41]
      ];
      const obtuses = [
        [3, 4, 6], [4, 5, 7], [5, 7, 9], [5, 10, 11], [7, 9, 14],
        [8, 15, 16], [6, 10, 12], [8, 10, 13], [5, 7, 10], [7, 9, 12],
        [4, 6, 8], [6, 8, 11], [7, 10, 13], [9, 12, 16], [10, 12, 17]
      ];

      const mode = R.int(0, 3);
      if (mode === 0) {
        const target = R.pick(['예각삼각형', '직각삼각형', '둔각삼각형']);
        const fmt = ([a, b, c]) => `$${a}$, $${b}$, $${c}$`;
        let cor, wlist;
        if (target === '예각삼각형') {
          cor = fmt(R.pick(acutes));
          wlist = [...R.sample(rights, 2), ...R.sample(obtuses, 3)].map(fmt);
        } else if (target === '직각삼각형') {
          cor = fmt(R.pick(rights));
          wlist = [...R.sample(acutes, 2), ...R.sample(obtuses, 3)].map(fmt);
        } else {
          cor = fmt(R.pick(obtuses));
          wlist = [...R.sample(acutes, 3), ...R.sample(rights, 2)].map(fmt);
        }
        const ch = H.choices(R, cor, wlist);
        const question = `세 변의 길이가 각각 다음과 같은 삼각형 중에서 ${H.josa(target, '은는') ? target + H.josa(target, '은는') : target} 어느 것인지 고르세요.`;
        const solution = `가장 긴 변의 길이를 $c$, 나머지 두 변의 길이를 $a$, $b$라 할 때, $a^{2}+b^{2}>c^{2}$이면 예각삼각형, $a^{2}+b^{2}=c^{2}$이면 직각삼각형, $a^{2}+b^{2}<c^{2}$이면 둔각삼각형이므로 ${target}인 것은 ${cor}이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution };
      } else if (mode === 1) {
        const pool = [
          ...R.sample(acutes, 2).map(t => ({ t, k: '예각' })),
          ...R.sample(rights, 2).map(t => ({ t, k: '직각' })),
          ...R.sample(obtuses, 2).map(t => ({ t, k: '둔각' }))
        ];
        const items = R.sample(pool, 5);
        const askKind = R.pick(['예각삼각형', '직각삼각형', '둔각삼각형']);
        const shortK = askKind.slice(0, 2);
        const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
        const matched = [];
        const lines = items.map((it, idx) => {
          if (it.k === shortK) matched.push(labels[idx]);
          return `${labels[idx]}. $${it.t[0]}$, $${it.t[1]}$, $${it.t[2]}$`;
        });
        const answer = matched.length;
        const question = `다음 보기의 세 수를 세 변의 길이로 하는 삼각형 중에서 ${askKind}은 모두 몇 개인지 구하세요.\n${lines.join('\n')}`;
        const solution = `가장 긴 변의 제곱과 나머지 두 변의 제곱의 합을 비교하면 ${askKind}인 것은 ${matched.length ? matched.join(', ') + '으로' : '없으므로'} 모두 $${answer}$개이다.`;
        return { question, answer, solution };
      } else if (mode === 2) {
        const [a, b, c] = R.pick([...acutes, ...rights, ...obtuses]);
        const k = R.int(1, 2);
        const A = a * k, B = b * k, C = c * k;
        const diff = A * A + B * B - C * C;
        const kind = diff > 0 ? '예각' : diff === 0 ? '직각' : '둔각';
        const cmp = diff > 0 ? '>' : diff === 0 ? '=' : '<';
        const cor = `$${A}^{2}+${B}^{2} ${cmp} ${C}^{2}$이므로 $\\angle C$가 ${kind}인 ${kind}삼각형이다.`;
        const wrongs = [
          `$${A}^{2}+${B}^{2} > ${C}^{2}$이므로 $\\angle C$가 예각인 예각삼각형이다.`,
          `$${A}^{2}+${B}^{2} = ${C}^{2}$이므로 $\\angle C$가 직각인 직각삼각형이다.`,
          `$${A}^{2}+${B}^{2} < ${C}^{2}$이므로 $\\angle C$가 둔각인 둔각삼각형이다.`,
          `$${A}^{2}+${B}^{2} > ${C}^{2}$이므로 $\\angle C$가 둔각인 둔각삼각형이다.`,
          `$${A}^{2}+${B}^{2} < ${C}^{2}$이므로 $\\angle C$가 예각인 예각삼각형이다.`
        ].filter(x => x !== cor);
        const ch = H.choices(R, cor, wrongs);
        const question = `세 변의 길이가 $\\overline{BC}=${A}$, $\\overline{CA}=${B}$, $\\overline{AB}=${C}$인 삼각형 $ABC$는 어떤 삼각형인지 바르게 설명한 것을 고르세요.`;
        const solution = `$\\overline{BC}^{2}+\\overline{CA}^{2}=${A}^{2}+${B}^{2}=${A * A + B * B}$이고 가장 긴 변의 제곱은 $\\overline{AB}^{2}=${C}^{2}=${C * C}$이므로 ${cor}`;
        return { question, choices: ch.choices, answer: ch.answer, solution };
      } else {
        const [a, b, c] = R.pick(rights);
        const isObtuse = R.int(0, 1) === 1;
        let question, answer, solution;
        if (isObtuse) {
          const maxC = a + b - 1;
          const minC = c + 1;
          answer = maxC - minC + 1;
          question = `세 변의 길이가 $${a}$, $${b}$, $x$인 삼각형이 둔각삼각형이 되도록 하는 자연수 $x$의 개수를 구하세요. (단, $x>${b}$)`;
          solution = `가장 긴 변의 길이가 $x$이므로 삼각형의 결정조건에서 $x<${a}+${b}=${a + b}$이고, 둔각삼각형이 되려면 $x^{2}>${a}^{2}+${b}^{2}=${c}^{2}$에서 $x>${c}$이어야 한다. 따라서 $${c}<x<${a + b}$$를 만족하는 자연수 $x$는 $${minC}$부터 $${maxC}$까지 모두 $${answer}$개이다.`;
        } else {
          const minX = b;
          const maxX = c - 1;
          answer = maxX - minX + 1;
          question = `세 변의 길이가 $${a}$, $${b}$, $x$인 삼각형이 예각삼각형이 되도록 하는 자연수 $x$의 개수를 구하세요. (단, $x\\ge ${b}$)`;
          solution = `$x\\ge ${b}$이므로 가장 긴 변의 길이는 $x$이고, 예각삼각형이 되려면 $x^{2}<${a}^{2}+${b}^{2}=${c}^{2}$에서 $x<${c}$이어야 한다. 따라서 $${b}\\le x<${c}$$를 만족하는 자연수 $x$는 $${minX}$부터 $${maxX}$까지 모두 $${answer}$개이다.`;
        }
        return { question, answer, solution };
      }
    }
  });

  T.push({
    id: 'x27m2pyth06',
    gen(R) {
      const pyths = [
        [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15],
        [7, 24, 25], [12, 16, 20], [10, 24, 26], [15, 20, 25]
      ];
      const [shortLeg, longLeg, hyp] = R.pick(pyths);
      const k = R.int(1, 3);
      const a = shortLeg * k;
      const b = longLeg * k;
      const c = hyp * k;
      const innerSide = b - a;
      const innerArea = innerSide * innerSide;
      const outerArea = c * c;
      const innerNames = R.pick([['E', 'F', 'G', 'H'], ['P', 'Q', 'R', 'S']]);
      const [P1, P2, P3, P4] = innerNames;

      const ang = +(Math.acos(a / c) * 180 / Math.PI).toFixed(4);
      const scale = 140 / c;
      const mode = R.int(0, 4);

      let sides = [];
      let question, answer, solution;

      if (mode === 0) {
        sides = [
          { a: 'A', b: 'B', text: String(c), arc: true, of: ['A', 'B', 'C', 'D'] },
          { a: 'A', b: P1, text: String(a) }
        ];
        answer = 4 * innerSide;
        question = `다음 그림과 같이 합동인 직각삼각형 $4$개를 맞추어 정사각형 $ABCD$를 만들었을 때, $\\overline{AB}=${c}$, $\\overline{A${P1}}=${a}$입니다. 안쪽의 정사각형 $${P1}${P2}${P3}${P4}$의 둘레의 길이를 구하세요.`;
        solution = `직각삼각형 $AB${P1}$에서 $\\overline{B${P1}}=\\sqrt{${c}^{2}-${a}^{2}}=${b}$이고 $\\overline{B${P2}}=\\overline{A${P1}}=${a}$이므로 정사각형 $${P1}${P2}${P3}${P4}$의 한 변의 길이는 $${b}-${a}=${innerSide}$이다. 따라서 둘레의 길이는 $4\\times ${innerSide}=${answer}$이다.`;
      } else if (mode === 1) {
        sides = [
          { a: 'A', b: 'B', text: String(c), arc: true, of: ['A', 'B', 'C', 'D'] },
          { a: 'B', b: P1, text: String(b) }
        ];
        answer = innerArea;
        question = `다음 그림은 합동인 네 개의 직각삼각형을 붙여 정사각형 $ABCD$를 만든 것입니다. $\\overline{AB}=${c}$, $\\overline{B${P1}}=${b}$일 때, 색칠한 정사각형 $${P1}${P2}${P3}${P4}$의 넓이를 구하세요.`;
        solution = `직각삼각형 $AB${P1}$에서 $\\overline{A${P1}}=\\sqrt{${c}^{2}-${b}^{2}}=${a}$이므로 정사각형 $${P1}${P2}${P3}${P4}$의 한 변의 길이는 $\\overline{${P1}${P2}}=\\overline{B${P1}}-\\overline{B${P2}}=${b}-${a}=${innerSide}$이다. 따라서 구하는 넓이는 $${innerSide}^{2}=${answer}$이다.`;
      } else if (mode === 2) {
        sides = [
          { a: 'A', b: P1, text: String(a) }
        ];
        answer = outerArea;
        question = `다음 그림과 같이 합동인 직각삼각형 $4$개로 만든 정사각형 $ABCD$에서 $\\overline{A${P1}}=${a}$이고 안쪽의 정사각형 $${P1}${P2}${P3}${P4}$의 넓이가 ${H.m(innerArea, '일')} 때, 정사각형 $ABCD$의 넓이를 구하세요.`;
        solution = `정사각형 $${P1}${P2}${P3}${P4}$의 한 변의 길이는 $\\sqrt{${innerArea}}=${innerSide}$이므로 $\\overline{B${P1}}=\\overline{B${P2}}+\\overline{${P1}${P2}}=${a}+${innerSide}=${b}$이다. 따라서 정사각형 $ABCD$의 넓이는 $\\overline{AB}^{2}=${a}^{2}+${b}^{2}=${answer}$이다.`;
      } else if (mode === 3) {
        sides = [
          { a: 'A', b: 'B', text: String(c), arc: true, of: ['A', 'B', 'C', 'D'] }
        ];
        answer = (a * b) / 2;
        question = `다음 그림과 같이 한 변의 길이가 ${H.m(c)}인 정사각형 $ABCD$는 합동인 직각삼각형 $4$개와 정사각형 $${P1}${P2}${P3}${P4}$로 이루어져 있습니다. 정사각형 $${P1}${P2}${P3}${P4}$의 넓이가 ${H.m(innerArea, '일')} 때, 직각삼각형 $AB${P1}$의 넓이를 구하세요.`;
        solution = `정사각형 $ABCD$의 넓이는 $${c}^{2}=${outerArea}$이므로 직각삼각형 $4$개의 넓이의 합은 $${outerArea}-${innerArea}=${outerArea - innerArea}$이다. 따라서 직각삼각형 $AB${P1}$ 한 개의 넓이는 $\\frac{${outerArea - innerArea}}{4}=${answer}$이다.`;
      } else {
        sides = [
          { a: 'B', b: 'C', text: String(c), arc: true, of: ['A', 'B', 'C', 'D'] },
          { a: 'B', b: P2, text: String(a) }
        ];
        answer = outerArea + innerArea;
        question = `다음 그림에서 정사각형 $ABCD$는 합동인 직각삼각형 $4$개를 맞추어 만든 것입니다. $\\overline{BC}=${c}$, $\\overline{B${P2}}=${a}$일 때, 두 정사각형 $ABCD$와 $${P1}${P2}${P3}${P4}$의 넓이의 합을 구하세요.`;
        solution = `직각삼각형 $BC${P2}$에서 $\\overline{C${P2}}=\\sqrt{${c}^{2}-${a}^{2}}=${b}$이므로 정사각형 $${P1}${P2}${P3}${P4}$의 한 변의 길이는 $${b}-${a}=${innerSide}$이다. 따라서 두 정사각형의 넓이의 합은 $${c}^{2}+${innerSide}^{2}=${outerArea}+${innerArea}=${answer}$이다.`;
      }

      const figure = {
        tool: 'drawAngleExact',
        input: {
          kind: 'build',
          steps: [
            { seg: ['B', 'C'], len: +(c * scale).toFixed(3), dir: 0 },
            { p: 'A', at: 'B', from: 'C', turn: 90, len: +(c * scale).toFixed(3) },
            { p: 'D', at: 'C', from: 'B', turn: -90, len: +(c * scale).toFixed(3) },
            { p: P2, at: 'B', from: 'C', turn: 90 - ang, len: +(a * scale).toFixed(3) },
            { p: P3, at: 'C', from: 'D', turn: 90 - ang, len: +(a * scale).toFixed(3) },
            { p: P4, at: 'D', from: 'A', turn: 90 - ang, len: +(a * scale).toFixed(3) },
            { p: P1, at: 'A', from: 'B', turn: 90 - ang, len: +(a * scale).toFixed(3) }
          ],
          polys: [{ pts: [P1, P2, P3, P4], fill: '#e5e7eb' }],
          lines: [
            ['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'],
            ['A', P1], ['B', P2], ['C', P3], ['D', P4],
            [P1, P2], [P2, P3], [P3, P4], [P4, P1]
          ],
          marks: [
            { at: P1, a: 'B', b: 'A', v: 90 },
            { at: P2, a: 'C', b: 'B', v: 90 },
            { at: P3, a: 'D', b: 'C', v: 90 },
            { at: P4, a: 'A', b: 'D', v: 90 }
          ],
          sides
        }
      };

      return { question, figure, answer, solution };
    }
  });

  T.push({
    id: 'x27m2pyth07',
    gen(R) {
      const combos = [
        [12, 9, 15, 5, 13], [12, 16, 20, 5, 13], [12, 16, 20, 9, 15],
        [15, 20, 25, 8, 17], [15, 8, 17, 20, 25], [8, 6, 10, 15, 17],
        [8, 15, 17, 6, 10], [24, 10, 26, 7, 25], [24, 18, 30, 7, 25],
        [20, 15, 25, 21, 29]
      ];
      const [h0, b10, c10, b20, c20] = R.pick(combos);
      const k = R.int(1, 3);
      const h = h0 * k, b1 = b10 * k, c1 = c10 * k, b2 = b20 * k, c2 = c20 * k;
      const foot = R.pick(['D', 'H']);
      const mode = R.int(0, 4);

      const scale = 150 / Math.max(b1 + b2, h);
      let sides = [];
      let question, answer, solution;

      if (mode === 0) {
        sides = [
          { a: 'A', b: 'B', text: String(c1), arc: true, of: ['A', 'B', 'C'] },
          { a: 'B', b: foot, text: String(b1), arc: true, of: ['A', 'B', 'C'] },
          { a: 'A', b: 'C', text: String(c2), arc: true, of: ['A', 'B', 'C'] },
          { a: 'A', b: foot, text: 'x' },
          { a: foot, b: 'C', text: 'y', arc: true, of: ['A', 'B', 'C'] }
        ];
        answer = h + b2;
        question = `다음 그림의 삼각형 $ABC$에서 $\\overline{A${foot}}\\perp\\overline{BC}$이고 $\\overline{AB}=${c1}$, $\\overline{B${foot}}=${b1}$, $\\overline{AC}=${c2}$일 때, $x+y$의 값을 구하세요.`;
        solution = `직각삼각형 $AB${foot}$에서 $x=\\sqrt{${c1}^{2}-${b1}^{2}}=${h}$이다. 직각삼각형 $AC${foot}$에서 $y=\\sqrt{${c2}^{2}-${h}^{2}}=${b2}$이므로 $x+y=${h}+${b2}=${answer}$이다.`;
      } else if (mode === 1) {
        sides = [
          { a: 'A', b: 'B', text: String(c1), arc: true, of: ['A', 'B', 'C'] },
          { a: 'B', b: foot, text: String(b1), arc: true, of: ['A', 'B', 'C'] },
          { a: foot, b: 'C', text: String(b2), arc: true, of: ['A', 'B', 'C'] },
          { a: 'A', b: foot, text: 'x' },
          { a: 'A', b: 'C', text: 'y', arc: true, of: ['A', 'B', 'C'] }
        ];
        answer = c2 - h;
        question = `다음 그림의 삼각형 $ABC$에서 $\\overline{A${foot}}\\perp\\overline{BC}$이고 $\\overline{AB}=${c1}$, $\\overline{B${foot}}=${b1}$, $\\overline{${foot}C}=${b2}$일 때, $y-x$의 값을 구하세요.`;
        solution = `직각삼각형 $AB${foot}$에서 $x=\\sqrt{${c1}^{2}-${b1}^{2}}=${h}$이다. 직각삼각형 $AC${foot}$에서 $y=\\sqrt{${h}^{2}+${b2}^{2}}=${c2}$이므로 $y-x=${c2}-${h}=${answer}$이다.`;
      } else if (mode === 2) {
        sides = [
          { a: 'B', b: foot, text: String(b1), arc: true, of: ['A', 'B', 'C'] },
          { a: foot, b: 'C', text: String(b2), arc: true, of: ['A', 'B', 'C'] },
          { a: 'A', b: 'C', text: String(c2), arc: true, of: ['A', 'B', 'C'] },
          { a: 'A', b: foot, text: 'x' },
          { a: 'A', b: 'B', text: 'y', arc: true, of: ['A', 'B', 'C'] }
        ];
        answer = h + c1;
        question = `다음 그림에서 $\\overline{A${foot}}\\perp\\overline{BC}$이고 $\\overline{B${foot}}=${b1}$, $\\overline{${foot}C}=${b2}$, $\\overline{AC}=${c2}$일 때, $x+y$의 값을 구하세요.`;
        solution = `직각삼각형 $AC${foot}$에서 $x=\\sqrt{${c2}^{2}-${b2}^{2}}=${h}$이고, 직각삼각형 $AB${foot}$에서 $y=\\sqrt{${b1}^{2}+${h}^{2}}=${c1}$이므로 $x+y=${h}+${c1}=${answer}$이다.`;
      } else if (mode === 3) {
        sides = [
          { a: 'A', b: 'B', text: String(c1), arc: true, of: ['A', 'B', 'C'] },
          { a: 'A', b: 'C', text: String(c2), arc: true, of: ['A', 'B', 'C'] },
          { a: foot, b: 'C', text: String(b2), arc: true, of: ['A', 'B', 'C'] },
          { a: 'B', b: foot, text: 'x', arc: true, of: ['A', 'B', 'C'] },
          { a: 'A', b: foot, text: 'y' }
        ];
        answer = b1 + b2 + c1 + c2;
        question = `다음 그림의 삼각형 $ABC$에서 $\\overline{A${foot}}\\perp\\overline{BC}$이고 $\\overline{AB}=${c1}$, $\\overline{AC}=${c2}$, $\\overline{${foot}C}=${b2}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하세요.`;
        solution = `직각삼각형 $AC${foot}$에서 $y=\\sqrt{${c2}^{2}-${b2}^{2}}=${h}$이고, 직각삼각형 $AB${foot}$에서 $x=\\sqrt{${c1}^{2}-${h}^{2}}=${b1}$이다. 따라서 $\\triangle ABC$의 둘레의 길이는 $${c1}+\\left(${b1}+${b2}\\right)+${c2}=${answer}$이다.`;
      } else {
        sides = [
          { a: 'A', b: 'B', text: String(c1), arc: true, of: ['A', 'B', 'C'] },
          { a: 'B', b: foot, text: String(b1), arc: true, of: ['A', 'B', 'C'] },
          { a: 'A', b: 'C', text: String(c2), arc: true, of: ['A', 'B', 'C'] }
        ];
        answer = ((b1 + b2) * h) / 2;
        question = `다음 그림과 같은 삼각형 $ABC$에서 꼭짓점 $A$에서 변 $BC$에 내린 수선의 발을 ${H.m(foot, '이라')} 할 때, $\\overline{AB}=${c1}$, $\\overline{B${foot}}=${b1}$, $\\overline{AC}=${c2}$입니다. 삼각형 $ABC$의 넓이를 구하세요.`;
        solution = `직각삼각형 $AB${foot}$에서 $\\overline{A${foot}}=\\sqrt{${c1}^{2}-${b1}^{2}}=${h}$이고, 직각삼각형 $AC${foot}$에서 $\\overline{${foot}C}=\\sqrt{${c2}^{2}-${h}^{2}}=${b2}$이다. 따라서 $\\overline{BC}=${b1}+${b2}=${b1 + b2}$이므로 $\\triangle ABC$의 넓이는 $\\frac{1}{2}\\times ${b1 + b2}\\times ${h}=${answer}$이다.`;
      }

      const figure = {
        tool: 'drawAngleExact',
        input: {
          kind: 'build',
          steps: [
            { seg: ['B', 'C'], len: +((b1 + b2) * scale).toFixed(3), dir: 0 },
            { p: foot, at: 'B', from: 'C', turn: 0, len: +(b1 * scale).toFixed(3) },
            { p: 'A', at: foot, from: 'C', turn: 90, len: +(h * scale).toFixed(3) }
          ],
          lines: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A', foot]],
          marks: [{ at: foot, a: 'A', b: 'C', v: 90 }],
          sides
        }
      };

      return { question, figure, answer, solution };
    }
  });

  T.push({
    id: 'x27m2pyth08',
    gen(R) {
      const rights = [
        [3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15],
        [7, 24, 25], [12, 16, 20], [10, 24, 26], [15, 20, 25], [9, 40, 41],
        [12, 35, 37], [16, 30, 34]
      ];
      const nonRights = [
        [4, 5, 6], [5, 7, 10], [6, 10, 12], [7, 9, 11], [8, 10, 13],
        [5, 8, 11], [6, 9, 11], [7, 10, 12], [8, 12, 15], [9, 13, 16],
        [4, 7, 8], [6, 7, 9], [7, 11, 13], [10, 12, 15], [11, 13, 17]
      ];

      const mode = R.int(0, 3);
      if (mode === 0) {
        const isFindRight = R.int(0, 1) === 1;
        const fmt = ([a, b, c]) => `$${a}$, $${b}$, $${c}$`;
        let cor, wrongs, question, solution;
        if (isFindRight) {
          const r = R.pick(rights);
          cor = fmt(r);
          wrongs = R.sample(nonRights, 5).map(fmt);
          question = `세 변의 길이가 각각 다음과 같은 삼각형 중에서 직각삼각형인 것을 고르세요.`;
          solution = `$${r[0]}^{2}+${r[1]}^{2}=${r[0] * r[0]}+${r[1] * r[1]}=${r[2] * r[2]}=${r[2]}^{2}$이 성립하므로 세 변의 길이가 ${cor}인 삼각형은 직각삼각형이다.`;
        } else {
          const nr = R.pick(nonRights);
          cor = fmt(nr);
          wrongs = R.sample(rights, 5).map(fmt);
          question = `세 변의 길이가 각각 다음과 같은 삼각형 중에서 직각삼각형이 아닌 것을 고르세요.`;
          solution = `$${nr[0]}^{2}+${nr[1]}^{2}=${nr[0] * nr[0]}+${nr[1] * nr[1]}=${nr[0] * nr[0] + nr[1] * nr[1]}\\ne ${nr[2]}^{2}$이므로 세 변의 길이가 ${cor}인 삼각형은 직각삼각형이 아니다.`;
        }
        const ch = H.choices(R, cor, wrongs);
        return { question, choices: ch.choices, answer: ch.answer, solution };
      } else if (mode === 1) {
        const kRight = R.int(1, 4);
        const rSample = R.sample(rights, kRight).map(t => ({ t, r: true }));
        const nrSample = R.sample(nonRights, 5 - kRight).map(t => ({ t, r: false }));
        const items = R.shuffle([...rSample, ...nrSample]);
        const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
        const matched = [];
        const lines = items.map((it, idx) => {
          if (it.r) matched.push(labels[idx]);
          return `${labels[idx]}. $${it.t[0]}$, $${it.t[1]}$, $${it.t[2]}$`;
        });
        const answer = kRight;
        const question = `다음 보기의 세 수를 세 변의 길이로 하는 삼각형 중에서 직각삼각형은 모두 몇 개인지 구하세요.\n${lines.join('\n')}`;
        const solution = `가장 긴 변의 길이의 제곱이 나머지 두 변의 길이의 제곱의 합과 같은 것은 ${matched.join(', ')}으로 직각삼각형은 모두 $${answer}$개이다.`;
        return { question, answer, solution };
      } else if (mode === 2) {
        const [a, b, c] = R.pick(rights);
        const perm = R.pick([
          { ab: a, bc: b, ca: c, ang: 'B', hyp: 'CA' },
          { ab: c, bc: a, ca: b, ang: 'C', hyp: 'AB' },
          { ab: b, bc: c, ca: a, ang: 'A', hyp: 'BC' }
        ]);
        const c2 = c * c;
        const cor = `가장 긴 변의 제곱이 $${c2}$이므로 $\\angle ${perm.ang}=90^{\\circ}$인 직각삼각형이다.`;
        const others = ['A', 'B', 'C'].filter(v => v !== perm.ang);
        const wrongs = [
          `가장 긴 변의 제곱이 $${c2}$이므로 $\\angle ${others[0]}=90^{\\circ}$인 직각삼각형이다.`,
          `가장 긴 변의 제곱이 $${c2}$이므로 $\\angle ${others[1]}=90^{\\circ}$인 직각삼각형이다.`,
          `가장 긴 변의 제곱이 $${b * b}$이므로 $\\angle ${perm.ang}=90^{\\circ}$인 직각삼각형이다.`,
          `가장 긴 변의 제곱이 $${a * a + b * b + 10}$이므로 직각삼각형이 아니다.`
        ];
        const ch = H.choices(R, cor, wrongs);
        const question = `세 변의 길이가 $\\overline{AB}=${perm.ab}$, $\\overline{BC}=${perm.bc}$, $\\overline{CA}=${perm.ca}$인 삼각형 $ABC$에 대한 설명으로 옳은 것을 고르세요.`;
        const solution = `세 변 중 가장 긴 변은 $\\overline{${perm.hyp}}=${c}$이고 $${a}^{2}+${b}^{2}=${c}^{2}=${c2}$$이므로 변 $${perm.hyp}$의 대각인 $\\angle ${perm.ang}=90^{\\circ}$인 직각삼각형이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution };
      } else {
        const [a, b, c] = R.pick(rights);
        const askHyp = R.int(0, 1) === 1;
        let question, answer, solution;
        if (askHyp) {
          answer = c;
          question = `세 변의 길이가 $${a}$, $${b}$, $x$인 삼각형이 직각삼각형일 때, 가장 긴 변의 길이인 자연수 $x$의 값을 구하세요.`;
          solution = `가장 긴 변의 길이가 $x$이므로 피타고라스 정리에 의하여 $$x^{2}=${a}^{2}+${b}^{2}=${c * c}$$에서 $x=${answer}$이다.`;
        } else {
          answer = b;
          question = `가장 긴 변의 길이가 $${c}$이고 나머지 두 변의 길이가 $${a}$, $x$인 삼각형이 직각삼각형이 되도록 하는 자연수 $x$의 값을 구하세요.`;
          solution = `가장 긴 변의 길이가 $${c}$이므로 $${a}^{2}+x^{2}=${c}^{2}$$에서 $x^{2}=${c * c}-${a * a}=${b * b}$이므로 $x=${answer}$이다.`;
        }
        return { question, answer, solution };
      }
    }
  });

  T.push({
    id: 'f1_82_03_01_m2_f2i_u6_1_3_020',
    gen(R) {
      const [diff, ab, dc] = R.pick([[5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]]);
      const ad = R.int(4, 9), bc = ad + diff;
      const points = { A: XY(0, ab), B: XY(0, 0), C: XY(bc, 0), D: XY(ad, ab), H: XY(ad, 0) };
      const figure = {
        tool: 'drawGeometryP38A',
        input: {
          points,
          segments: [['A','B'],['B','C'],['C','D'],['D','A'],['D','H']],
          rightAngles: [{vertex:'A',p1:'B',p2:'D',size:7},{vertex:'B',p1:'A',p2:'C',size:7},{vertex:'H',p1:'D',p2:'C',size:7}],
          dims: [{from:'A',to:'B',label:`${ab} cm`,side:'left',bulge:12},{from:'A',to:'D',label:`${ad} cm`,side:'top',bulge:12},{from:'B',to:'C',label:`${bc} cm`,side:'bottom',bulge:12}],
          pointLabels: ['A','B','C','D','H'], shade: false
        }
      };
      return {
        question: `\uB2E4\uC74C \uADF8\uB9BC\uACFC \uAC19\uC740 \uC9C1\uAC01\uC0AC\uB2E4\uB9AC\uAF34 $ABCD$\uC5D0\uC11C $\\overline{DC}$\uC758 \uAE38\uC774\uB97C \uAD6C\uD558\uC2DC\uC624.`,
        figure, answer: String(dc),
        solution: `\uC810 $D$\uC5D0\uC11C $\\overline{BC}$\uC5D0 \uB0B4\uB9B0 \uC218\uC120\uC758 \uBC1C\uC744 $H$\uB77C \uD558\uBA74 $\\overline{DH}=${ab}$, $\\overline{HC}=${bc}-${ad}=${diff}$\uC774\uB2E4.\n\uB530\uB77C\uC11C $\\overline{DC}=\\sqrt{${ab}^{2}+${diff}^{2}}=${dc}$\uC774\uB2E4.`
      };
    }
  });

  T.push({
    id: 'f1_82_03_01_m2_f2h_u5_1_3_018',
    gen(R) {
      const a = R.int(4, 8), b = a + R.int(3, 6), ans = 2 * b * b;
      return {
        question: `\uC138 \uBCC0\uC758 \uAE38\uC774\uAC00 $${a}\\text{ cm}$, $${b}\\text{ cm}$, $x\\text{ cm}$\uC778 \uC0BC\uAC01\uD615\uC774 \uC9C1\uAC01\uC0BC\uAC01\uD615\uC774 \uB418\uB3C4\uB85D \uD558\uB294 $x$\uC5D0 \uB300\uD558\uC5EC $x^{2}$\uC758 \uAC12\uC744 \uBAA8\uB450 \uB354\uD55C \uAC12\uC744 \uAD6C\uD558\uC2DC\uC624.`,
        answer: String(ans),
        solution: `\uAC00\uC7A5 \uAE34 \uBCC0\uC774 $x$\uC77C \uB54C $x^{2}=${a}^{2}+${b}^{2}=${a*a+b*b}$\uC774\uACE0, \uAC00\uC7A5 \uAE34 \uBCC0\uC774 $${b}$\uC77C \uB54C $x^{2}=${b}^{2}-${a}^{2}=${b*b-a*a}$\uC774\uB2E4.\n\uB530\uB77C\uC11C \uB450 \uAC12\uC758 \uD569\uC740 $${a*a+b*b}+${b*b-a*a}=${ans}$\uC774\uB2E4.`
      };
    }
  });

  T.push({
    id: 'f1_82_03_01_m2_f2j_u5_1_2_018',
    gen(R) {
      const rights = R.shuffle([[3,4,5],[5,12,13],[6,8,10],[7,24,25],[8,15,17],[9,12,15]]).slice(0,4);
      const bad = R.pick([[9,12,16],[5,10,12],[6,9,12],[7,10,13]]);
      const fmt = ([a,b,c]) => `$${a}$, $${b}$, $${c}$`;
      const correct = fmt(bad), ch = H.choices(R, correct, rights.map(fmt));
      return {
        question: `\uC138 \uBCC0\uC758 \uAE38\uC774\uAC00 \uB2E4\uC74C\uACFC \uAC19\uC740 \uC0BC\uAC01\uD615 \uC911\uC5D0\uC11C \uC9C1\uAC01\uC0BC\uAC01\uD615\uC774 \uC544\uB2CC \uAC83\uC744 \uCC3E\uC73C\uC2DC\uC624.`,
        choices: ch.choices, answer: ch.answer,
        solution: `$${bad[0]}^{2}+${bad[1]}^{2}=${bad[0]*bad[0]+bad[1]*bad[1]}\\ne ${bad[2]}^{2}=${bad[2]*bad[2]}$\uC774\uBBC0\uB85C \uC774 \uC0BC\uAC01\uD615\uC740 \uC9C1\uAC01\uC0BC\uAC01\uD615\uC774 \uC544\uB2C8\uB2E4.`
      };
    }
  });

  T.push({
    id: 'f1_82_03_01_m2_f2j_u5_1_2_019',
    gen(R) {
      const [diff, ab, cd] = R.pick([[5,12,13],[6,8,10],[8,15,17],[9,12,15]]);
      const ad = R.int(8, 14), bc = ad + diff;
      const points = { A: XY(0, ab), B: XY(0, 0), C: XY(bc, 0), D: XY(ad, ab), H: XY(ad, 0) };
      const figure = {
        tool: 'drawGeometryP38A',
        input: {
          points,
          segments: [['A','B'],['B','C'],['C','D'],['D','A'],['D','H']],
          rightAngles: [{vertex:'A',p1:'B',p2:'D',size:7},{vertex:'B',p1:'A',p2:'C',size:7},{vertex:'H',p1:'D',p2:'C',size:7}],
          dims: [{from:'A',to:'B',label:`${ab} cm`,side:'left',bulge:12},{from:'A',to:'D',label:`${ad} cm`,side:'top',bulge:12},{from:'B',to:'C',label:`${bc} cm`,side:'bottom',bulge:12}],
          pointLabels: ['A','B','C','D','H'], shade: false
        }
      };
      return {
        question: `\uB2E4\uC74C \uADF8\uB9BC\uACFC \uAC19\uC740 \uC9C1\uAC01\uC0AC\uB2E4\uB9AC\uAF34 $ABCD$\uC5D0\uC11C $\\overline{CD}$\uC758 \uAE38\uC774\uB97C \uAD6C\uD558\uC2DC\uC624.`,
        figure, answer: String(cd),
        solution: `\uC810 $D$\uC5D0\uC11C $\\overline{BC}$\uC5D0 \uB0B4\uB9B0 \uC218\uC120\uC758 \uBC1C\uC744 $H$\uB77C \uD558\uBA74 $\\overline{DH}=${ab}$, $\\overline{HC}=${bc}-${ad}=${diff}$\uC774\uB2E4.\n\uB530\uB77C\uC11C $\\overline{CD}=\\sqrt{${ab}^{2}+${diff}^{2}}=${cd}$\uC774\uB2E4.`
      };
    }
  });

  T.push({
    id: 'f1_82_03_02_m2_f2a_u5_1_3_020',
    gen(R) {
      const [dx, dy, hyp] = R.pick([[3,4,5],[4,3,5],[6,8,10],[5,12,13]]);
      const ax = R.int(1, 4), cx = ax + dx, cy = R.int(1, 4), ay = cy + dy;
      return {
        question: `\uC88C\uD45C\uD3C9\uBA74 \uC704\uC758 \uB450 \uC810 $A(${ax}, ${ay})$, $C(${cx}, ${cy})$ \uC0AC\uC774\uC758 \uAC70\uB9AC\uB97C \uAD6C\uD558\uC2DC\uC624.`,
        answer: String(hyp),
        solution: `$|${cx}-${ax}|=${dx}$, $|${ay}-${cy}|=${dy}$\uC774\uBBC0\uB85C \uD53C\uD0C0\uACE0\uB77C\uC2A4 \uC815\uB9AC\uC5D0 \uC758\uD558\uC5EC $\\overline{AC}=\\sqrt{${dx}^{2}+${dy}^{2}}=${hyp}$\uC774\uB2E4.`
      };
    }
  });

  T.push({
    id: 'f1_82_03_02_m2_f2h_u5_1_1_019',
    gen(R) {
      const [ab, bc, ac] = R.pick([[9,12,15],[6,8,10],[5,12,13],[8,15,17]]);
      const cd = R.int(5, 11), x2 = bc * bc, y2 = ac * ac + cd * cd, ans = x2 + y2;
      const wrongs = [-20,-10,10,20,30].map(d => ans + d).filter((v,i,a) => v >= 10 && v !== ans && a.indexOf(v) === i).map(v => `$${v}$`);
      const ch = H.choices(R, `$${ans}$`, wrongs);
      const D = XY(bc + ab * cd / ac, bc * cd / ac);
      const figure = {
        tool: 'drawGeometryP38A',
        input: {
          points: { A: XY(0, ab), B: XY(0, 0), C: XY(bc, 0), D },
          segments: [['A','B'],['B','C'],['C','D'],['D','A'],['A','C']],
          rightAngles: [{vertex:'B',p1:'A',p2:'C',size:7},{vertex:'C',p1:'A',p2:'D',size:7}],
          dims: [{from:'A',to:'B',label:`${ab} cm`,side:'left',bulge:12},{from:'B',to:'C',label:'x cm',side:'bottom',bulge:12},{from:'A',to:'C',label:`${ac} cm`,side:'left',bulge:12},{from:'C',to:'D',label:`${cd} cm`,side:'right',bulge:12},{from:'A',to:'D',label:'y cm',side:'top',bulge:12}],
          pointLabels: ['A','B','C','D'], shade: false
        }
      };
      return {
        question: `\uB2E4\uC74C \uADF8\uB9BC\uC5D0\uC11C $\\triangle ABC$\uC640 $\\triangle ACD$\uAC00 \uBAA8\uB450 \uC9C1\uAC01\uC0BC\uAC01\uD615\uC774\uACE0, $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{AC}=${ac}\\text{ cm}$, $\\overline{CD}=${cd}\\text{ cm}$\uC77C \uB54C $x^{2}+y^{2}$\uC758 \uAC12\uC744 \uAD6C\uD558\uC2DC\uC624.`,
        figure, choices: ch.choices, answer: ch.answer,
        solution: `$\\triangle ABC$\uC5D0\uC11C $x^{2}=${ac}^{2}-${ab}^{2}=${x2}$\uC774\uACE0, $\\triangle ACD$\uC5D0\uC11C $y^{2}=${ac}^{2}+${cd}^{2}=${y2}$\uC774\uB2E4.\n\uB530\uB77C\uC11C $x^{2}+y^{2}=${x2}+${y2}=${ans}$\uC774\uB2E4.`
      };
    }
  });

  return {
    unit: 'm2_pyth',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["x27m2pyth05","x27m2pyth07","x27m2pyth08","f1_82_03_01_m2_f2i_u6_1_3_020","f1_82_03_01_m2_f2h_u5_1_3_018","f1_82_03_01_m2_f2j_u5_1_2_018","f1_82_03_01_m2_f2j_u5_1_2_019","f1_82_03_02_m2_f2a_u5_1_3_020","f1_82_03_02_m2_f2h_u5_1_1_019"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);


/* TASK_F9_ATTACH_BEGIN */
(()=>{const P="middle_code_97eae7a7fe6b85819b53",A=window.TASK_CODE_PARTS&&window.TASK_CODE_PARTS[P];if(!A)throw Error('middle shared code not loaded: '+P);try{new Function('REGISTER',A.join(''))(REGISTER);}finally{delete window.TASK_CODE_PARTS[P];}})();
/* TASK_F9_ATTACH_END */
