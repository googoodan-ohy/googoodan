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
  const lerp = (A, B, t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
  ;


  ;


  ;


  T.push({
    id: 'm2similar2a5003',
    gen(R) {
      const mode = R.int(0, 3);
      const mn = R.int(3, 18), bc = 2 * mn, an = R.int(3, 16), ac = 2 * an;
      const A = [6.5, 9], B = [0, 0], C = [12, 0];
      const M = lerp(A, B, 0.5), N = lerp(A, C, 0.5);
      const pts = { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), M: P(M[0], M[1]), N: P(N[0], N[1]) };
      const segs = [['A', 'B'], ['B', 'C'], ['C', 'A'], ['M', 'N']];
      let ticks = [{ from: 'A', to: 'M', count: 1 }, { from: 'M', to: 'B', count: 1 }];
      let parallels = [], dims = [], q = '', ans = 0, sol = '';
      if (mode === 0) {
        ticks.push({ from: 'A', to: 'N', count: 2 }, { from: 'N', to: 'C', count: 2 });
        dims = [{ from: 'M', to: 'N', label: 'x cm', side: 'bottom', bulge: 12 }, { from: 'B', to: 'C', label: bc + ' cm', side: 'bottom', bulge: 18 }];
        ans = mn;
        q = `다음 그림의 $\\triangle ABC$에서 두 점 $M$, $N$이 각각 $\\overline{AB}$, $\\overline{AC}$의 중점이고 $\\overline{BC}=${bc}$ cm일 때, $x$의 값을 구하세요.`;
        sol = `삼각형의 두 변의 중점을 연결한 선분의 성질에 의해 $x=\\frac{1}{2}\\overline{BC}=\\frac{1}{2} \\times ${bc}=${ans}$이다.`;
      } else if (mode === 1) {
        ticks.push({ from: 'A', to: 'N', count: 2 }, { from: 'N', to: 'C', count: 2 });
        dims = [{ from: 'M', to: 'N', label: mn + ' cm', side: 'bottom', bulge: 12 }, { from: 'B', to: 'C', label: 'x cm', side: 'bottom', bulge: 18 }];
        ans = bc;
        q = `다음 그림과 같은 $\\triangle ABC$에서 두 점 $M$, $N$은 각각 $\\overline{AB}$, $\\overline{AC}$의 중점입니다. $\\overline{MN}=${mn}$ cm일 때, $x$의 값을 구하세요.`;
        sol = `$\\overline{BC}=2\\overline{MN}$이므로 $x=2 \\times ${mn}=${ans}$이다.`;
      } else if (mode === 2) {
        parallels = [{ from: 'M', to: 'N', count: 1 }, { from: 'B', to: 'C', count: 1 }];
        dims = [{ from: 'A', to: 'N', label: an + ' cm', side: 'right', bulge: 14 }, { from: 'N', to: 'C', label: 'x cm', side: 'right', bulge: 14 }];
        ans = an;
        q = `다음 그림의 $\\triangle ABC$에서 점 $M$이 $\\overline{AB}$의 중점이고 $\\overline{MN} \\parallel \\overline{BC}$입니다. $\\overline{AN}=${an}$ cm일 때, $x$의 값을 구하세요.`;
        sol = `점 $M$이 $\\overline{AB}$의 중점이고 $\\overline{MN} \\parallel \\overline{BC}$이므로 점 $N$은 $\\overline{AC}$의 중점이다. 따라서 $x=\\overline{AN}=${ans}$이다.`;
      } else {
        parallels = [{ from: 'M', to: 'N', count: 1 }, { from: 'B', to: 'C', count: 1 }];
        dims = [{ from: 'A', to: 'N', label: 'x cm', side: 'right', bulge: 12 }, { from: 'A', to: 'C', label: ac + ' cm', side: 'right', bulge: 26 }];
        ans = an;
        q = `다음 그림의 $\\triangle ABC$에서 점 $M$이 $\\overline{AB}$의 중점이고 $\\overline{MN} \\parallel \\overline{BC}$입니다. $\\overline{AC}=${ac}$ cm일 때, $x$의 값을 구하세요.`;
        sol = `점 $N$은 $\\overline{AC}$의 중점이므로 $x=\\frac{1}{2}\\overline{AC}=\\frac{1}{2} \\times ${ac}=${ans}$이다.`;
      }
      return {
        question: q,
        figure: {
          tool: 'drawGeometryP36A',
          input: { points: pts, segments: segs, ticks, parallels, dims, pointLabels: ['A', 'B', 'C', 'M', 'N'], shade: false }
        },
        answer: ans,
        solution: sol
      };
    }
  });


  ;


  T.push({
    id: 'm2similar2a5005',
    gen(R) {
      const mode = R.int(0, 3);
      let pts = {}, segs = [], ticks = [], dims = [], labels = [], q = '', ans = 0, sol = '';
      if (mode === 0) {
        const d = R.int(4, 10), e = R.int(5, 11), f = R.int(Math.abs(d - e) + 2, d + e - 2);
        const ab = 2 * d, bc = 2 * e, ca = 2 * f;
        const A = [5, 9], B = [0, 0], C = [12, 0], D = lerp(A, B, 0.5), E = lerp(B, C, 0.5), F = lerp(A, C, 0.5);
        pts = { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), E: P(E[0], E[1]), F: P(F[0], F[1]) };
        segs = [['A', 'B'], ['B', 'C'], ['C', 'A'], ['D', 'E'], ['E', 'F'], ['F', 'D']];
        ticks = [{ from: 'A', to: 'D', count: 1 }, { from: 'D', to: 'B', count: 1 }, { from: 'B', to: 'E', count: 2 }, { from: 'E', to: 'C', count: 2 }, { from: 'A', to: 'F', count: 3 }, { from: 'F', to: 'C', count: 3 }];
        dims = [{ from: 'A', to: 'B', label: ab + ' cm', side: 'left', bulge: 18 }, { from: 'B', to: 'C', label: bc + ' cm', side: 'bottom', bulge: 18 }, { from: 'A', to: 'C', label: ca + ' cm', side: 'right', bulge: 18 }];
        labels = ['A', 'B', 'C', 'D', 'E', 'F'];
        ans = d + e + f;
        q = `다음 그림과 같은 $\\triangle ABC$에서 세 변 $\\overline{AB}$, $\\overline{BC}$, $\\overline{CA}$의 중점을 각각 $D$, $E$, $F$라 할 때, $\\overline{AB}=${ab}$ cm, $\\overline{BC}=${bc}$ cm, $\\overline{CA}=${ca}$ cm입니다. $\\triangle DEF$의 둘레의 길이는 몇 cm인지 구하세요.`;
        sol = `$\\triangle DEF$의 둘레의 길이는 $\\triangle ABC$의 둘레의 길이의 $\\frac{1}{2}$이므로 $\\frac{1}{2} \\times (${ab}+${bc}+${ca})=${ans}$ (cm)이다.`;
      } else if (mode === 1) {
        const d = R.int(4, 10), e = R.int(5, 11), f = R.int(Math.abs(d - e) + 2, d + e - 2);
        const A = [5, 9], B = [0, 0], C = [12, 0], D = lerp(A, B, 0.5), E = lerp(B, C, 0.5), F = lerp(A, C, 0.5);
        pts = { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), E: P(E[0], E[1]), F: P(F[0], F[1]) };
        segs = [['A', 'B'], ['B', 'C'], ['C', 'A'], ['D', 'E'], ['E', 'F'], ['F', 'D']];
        ticks = [{ from: 'A', to: 'D', count: 1 }, { from: 'D', to: 'B', count: 1 }, { from: 'B', to: 'E', count: 2 }, { from: 'E', to: 'C', count: 2 }, { from: 'A', to: 'F', count: 3 }, { from: 'F', to: 'C', count: 3 }];
        dims = [{ from: 'D', to: 'F', label: e + ' cm', side: 'top', bulge: 10 }, { from: 'D', to: 'E', label: f + ' cm', side: 'left', bulge: 10 }, { from: 'E', to: 'F', label: d + ' cm', side: 'right', bulge: 10 }];
        labels = ['A', 'B', 'C', 'D', 'E', 'F'];
        ans = 2 * (d + e + f);
        q = `다음 그림과 같은 $\\triangle ABC$에서 세 변 $\\overline{AB}$, $\\overline{BC}$, $\\overline{CA}$의 중점을 각각 $D$, $E$, $F$라 하고 $\\overline{DF}=${e}$ cm, $\\overline{DE}=${f}$ cm, $\\overline{EF}=${d}$ cm일 때, $\\triangle ABC$의 둘레의 길이는 몇 cm인지 구하세요.`;
        sol = `$\\triangle ABC$의 둘레의 길이는 $\\triangle DEF$의 둘레의 길이의 $2$배이므로 $2 \\times (${e}+${f}+${d})=${ans}$ (cm)이다.`;
      } else if (mode === 2) {
        const ac = 2 * R.int(4, 14);
        const A = [2, 9], B = [0, 0], C = [12, 0], D = [10, 8];
        const Ppt = lerp(A, B, 0.5), Q = lerp(B, C, 0.5), Rpt = lerp(C, D, 0.5), S = lerp(D, A, 0.5);
        pts = { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), P: P(Ppt[0], Ppt[1]), Q: P(Q[0], Q[1]), R: P(Rpt[0], Rpt[1]), S: P(S[0], S[1]) };
        segs = [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C'], ['P', 'Q'], ['Q', 'R'], ['R', 'S'], ['S', 'P']];
        dims = [{ from: 'A', to: 'C', label: ac + ' cm', side: 'top', bulge: 12 }];
        labels = ['A', 'B', 'C', 'D', 'P', 'Q', 'R', 'S'];
        ans = ac;
        q = `다음 그림에서 점 $P$, $Q$, $R$, $S$는 사각형 $ABCD$의 각 변의 중점입니다. $\\overline{AC}=${ac}$ cm일 때, $\\overline{PQ}+\\overline{RS}$의 길이는 몇 cm인지 구하세요.`;
        sol = `$\\triangle ABC$와 $\\triangle ADC$에서 $\\overline{PQ}=\\frac{1}{2}\\overline{AC}=${ac / 2}$ (cm), $\\overline{RS}=\\frac{1}{2}\\overline{AC}=${ac / 2}$ (cm)이므로 $\\overline{PQ}+\\overline{RS}=${ans}$ (cm)이다.`;
      } else {
        const ac = 2 * R.int(4, 12), bd = 2 * R.int(4, 12);
        const A = [2, 9], B = [0, 0], C = [12, 0], D = [10, 8];
        const E = lerp(A, B, 0.5), F = lerp(B, C, 0.5), G = lerp(C, D, 0.5), Hpt = lerp(D, A, 0.5);
        pts = { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), E: P(E[0], E[1]), F: P(F[0], F[1]), G: P(G[0], G[1]), H: P(Hpt[0], Hpt[1]) };
        segs = [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C'], ['B', 'D'], ['E', 'F'], ['F', 'G'], ['G', 'H'], ['H', 'E']];
        labels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
        ans = ac + bd;
        q = `다음 그림에서 사각형 $ABCD$의 각 변 $\\overline{AB}$, $\\overline{BC}$, $\\overline{CD}$, $\\overline{DA}$의 중점을 각각 $E$, $F$, $G$, $H$라 할 때, $\\overline{AC}=${ac}$ cm, $\\overline{BD}=${bd}$ cm입니다. 사각형 $EFGH$의 둘레의 길이는 몇 cm인지 구하세요.`;
        sol = `$\\overline{EF}=\\overline{HG}=\\frac{1}{2}\\overline{AC}=${ac / 2}$ (cm), $\\overline{EH}=\\overline{FG}=\\frac{1}{2}\\overline{BD}=${bd / 2}$ (cm)이므로 사각형 $EFGH$의 둘레의 길이는 $\\overline{AC}+\\overline{BD}=${ac}+${bd}=${ans}$ (cm)이다.`;
      }
      return {
        question: q,
        figure: {
          tool: 'drawGeometryP36A',
          input: { points: pts, segments: segs, ticks, dims, pointLabels: labels, shade: false }
        },
        answer: ans,
        solution: sol
      };
    }
  });


  T.push({
    id: 'm2similar2a5006',
    gen(R) {
      const mode = R.int(0, 3);
      const mp = R.int(2, 9), pq = R.int(2, 9);
      const ad = 2 * mp, bc = 2 * (mp + pq), mn = 2 * mp + pq;
      const A = [3, 8], D = [9, 8], B = [0, 0], C = [14, 0];
      const M = lerp(A, B, 0.5), N = lerp(D, C, 0.5);
      const Ppt = lerp(B, D, 0.5), Q = lerp(A, C, 0.5);
      const pts = { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), M: P(M[0], M[1]), N: P(N[0], N[1]) };
      let segs = [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['M', 'N']];
      let ticks = [{ from: 'A', to: 'M', count: 1 }, { from: 'M', to: 'B', count: 1 }, { from: 'D', to: 'N', count: 2 }, { from: 'N', to: 'C', count: 2 }];
      let dims = [], labels = ['A', 'B', 'C', 'D', 'M', 'N'], q = '', ans = 0, sol = '';
      if (mode === 0) {
        dims = [{ from: 'A', to: 'D', label: ad + ' cm', side: 'top', bulge: 16 }, { from: 'B', to: 'C', label: bc + ' cm', side: 'bottom', bulge: 18 }];
        ans = mn;
        q = `다음 그림과 같이 $\\overline{AD} \\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\overline{AB}$, $\\overline{DC}$의 중점을 각각 $M$, $N$이라 할 때, $\\overline{AD}=${ad}$ cm, $\\overline{BC}=${bc}$ cm입니다. $\\overline{MN}$의 길이는 몇 cm인지 구하세요.`;
        sol = `사다리꼴의 두 변의 중점을 연결한 선분의 성질에 의해 $\\overline{MN}=\\frac{1}{2}(\\overline{AD}+\\overline{BC})=\\frac{1}{2} \\times (${ad}+${bc})=${ans}$ (cm)이다.`;
      } else if (mode === 1) {
        pts.P = P(Q[0], Q[1]);
        segs.push(['A', 'C']);
        labels.push('P');
        dims = [{ from: 'A', to: 'D', label: ad + ' cm', side: 'top', bulge: 16 }, { from: 'B', to: 'C', label: bc + ' cm', side: 'bottom', bulge: 18 }];
        ans = mp + pq;
        q = `다음 그림과 같이 $\\overline{AD} \\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\overline{AB}$, $\\overline{DC}$의 중점을 각각 $M$, $N$이라 하고 $\\overline{AC}$와 $\\overline{MN}$의 교점을 $P$라 할 때, $\\overline{AD}=${ad}$ cm, $\\overline{BC}=${bc}$ cm이면 $\\overline{MP}$의 길이는 몇 cm인지 구하세요.`;
        sol = `$\\triangle ABC$에서 점 $M$은 $\\overline{AB}$의 중점이고 $\\overline{MP} \\parallel \\overline{BC}$이므로 $\\overline{MP}=\\frac{1}{2}\\overline{BC}=\\frac{1}{2} \\times ${bc}=${ans}$ (cm)이다.`;
      } else if (mode === 2) {
        pts.P = P(Ppt[0], Ppt[1]); pts.Q = P(Q[0], Q[1]);
        segs.push(['B', 'D'], ['A', 'C']);
        labels.push('P', 'Q');
        dims = [{ from: 'P', to: 'Q', label: pq + ' cm', side: 'bottom', bulge: 10 }, { from: 'B', to: 'C', label: bc + ' cm', side: 'bottom', bulge: 18 }];
        ans = ad;
        q = `다음 그림과 같이 $\\overline{AD} \\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\overline{AB}$, $\\overline{CD}$의 중점을 각각 $M$, $N$이라 하고 $\\overline{MN}$과 $\\overline{BD}$, $\\overline{AC}$의 교점을 각각 $P$, $Q$라 하자. $\\overline{BC}=${bc}$ cm, $\\overline{PQ}=${pq}$ cm일 때, $\\overline{AD}$의 길이는 몇 cm인지 구하세요.`;
        sol = `$\\overline{MQ}=\\frac{1}{2}\\overline{BC}=${mp + pq}$ (cm)이므로 $\\overline{MP}=\\overline{MQ}-\\overline{PQ}=${mp + pq}-${pq}=${mp}$ (cm)이고, $\\overline{AD}=2\\overline{MP}=2 \\times ${mp}=${ans}$ (cm)이다.`;
      } else {
        pts.P = P(Ppt[0], Ppt[1]); pts.Q = P(Q[0], Q[1]);
        segs.push(['B', 'D'], ['A', 'C']);
        labels.push('P', 'Q');
        dims = [{ from: 'A', to: 'D', label: ad + ' cm', side: 'top', bulge: 16 }, { from: 'P', to: 'Q', label: pq + ' cm', side: 'bottom', bulge: 10 }];
        ans = bc;
        q = `다음 그림과 같이 $\\overline{AD} \\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\overline{AB}$, $\\overline{DC}$의 중점을 각각 $M$, $N$이라 하고 $\\overline{DB}$, $\\overline{AC}$가 $\\overline{MN}$과 만나는 점을 각각 $P$, $Q$라 하자. $\\overline{AD}=${ad}$ cm, $\\overline{PQ}=${pq}$ cm일 때, $\\overline{BC}$의 길이는 몇 cm인지 구하세요.`;
        sol = `$\\overline{MP}=\\frac{1}{2}\\overline{AD}=${mp}$ (cm)이므로 $\\overline{MQ}=\\overline{MP}+\\overline{PQ}=${mp}+${pq}=${mp + pq}$ (cm)이고, $\\overline{BC}=2\\overline{MQ}=2 \\times ${mp + pq}=${ans}$ (cm)이다.`;
      }
      return {
        question: q,
        figure: {
          tool: 'drawGeometryP36A',
          input: {
            points: pts,
            segments: segs,
            parallels: [{ from: 'A', to: 'D', count: 1 }, { from: 'M', to: 'N', count: 1 }, { from: 'B', to: 'C', count: 1 }],
            ticks,
            dims,
            pointLabels: labels,
            shade: false
          }
        },
        answer: ans,
        solution: sol
      };
    }
  });


  T.push({
    id: 'm2similar2a5007',
    gen(R) {
      const mode = R.int(0, 3);
      const A = [5.5, 9], B = [0, 0], C = [12, 0], D = [6, 0];
      let pts = { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]) };
      let segs = [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A', 'D']];
      let ticks = [{ from: 'B', to: 'D', count: 1 }, { from: 'D', to: 'C', count: 1 }];
      let shades = [], labels = ['A', 'B', 'C', 'D'], q = '', ans = 0, sol = '';
      if (mode === 0) {
        const half = R.int(6, 30), tot = 2 * half;
        shades = [{ points: ['A', 'D', 'C'] }];
        ans = half;
        q = `다음 그림과 같은 $\\triangle ABC$에서 점 $D$는 $\\overline{BC}$의 중점이고 $\\triangle ABC$의 넓이가 $${tot}\\text{ cm}^{2}$가 아닌 $${tot}$ $\\text{cm}^{2}$... 즉 $\\triangle ABC$의 넓이가 $${tot}$ 제곱센티미터일 때, 색칠한 $\\triangle ADC$의 넓이는 몇 제곱센티미터인지 구하세요.`;
        q = `다음 그림과 같은 $\\triangle ABC$에서 $\\overline{AD}$는 $\\triangle ABC$의 중선입니다. $\\triangle ABC$의 넓이가 $${tot}$일 때, 색칠한 $\\triangle ADC$의 넓이를 구하세요.`;
        sol = `삼각형의 중선은 그 삼각형의 넓이를 이등분하므로 $\\triangle ADC=\\frac{1}{2}\\triangle ABC=\\frac{1}{2} \\times ${tot}=${ans}$이다.`;
      } else if (mode === 1) {
        const unit = R.int(3, 15), tot = 6 * unit;
        const E = lerp(A, D, 1 / 3), F = lerp(A, D, 2 / 3);
        pts.E = P(E[0], E[1]); pts.F = P(F[0], F[1]);
        segs.push(['C', 'E'], ['C', 'F']);
        ticks.push({ from: 'A', to: 'E', count: 2 }, { from: 'E', to: 'F', count: 2 }, { from: 'F', to: 'D', count: 2 });
        shades = [{ points: ['E', 'F', 'C'] }];
        labels.push('E', 'F');
        ans = unit;
        q = `다음 그림에서 점 $D$는 $\\overline{BC}$의 중점이고 $\\overline{AE}=\\overline{EF}=\\overline{FD}$입니다. $\\triangle ABC$의 넓이가 $${tot}$일 때, 색칠한 $\\triangle EFC$의 넓이를 구하세요.`;
        sol = `$\\triangle ADC=\\frac{1}{2}\\triangle ABC=${3 * unit}$이고 $\\overline{AE}=\\overline{EF}=\\overline{FD}$이므로 $\\triangle EFC=\\frac{1}{3}\\triangle ADC=\\frac{1}{3} \\times ${3 * unit}=${ans}$이다.`;
      } else if (mode === 2) {
        const unit = R.int(4, 20), tot = 4 * unit;
        const N = lerp(A, D, 0.5);
        pts = { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), M: P(D[0], D[1]), N: P(N[0], N[1]) };
        segs = [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A', 'M'], ['B', 'N']];
        ticks = [{ from: 'B', to: 'M', count: 1 }, { from: 'M', to: 'C', count: 1 }, { from: 'A', to: 'N', count: 2 }, { from: 'N', to: 'M', count: 2 }];
        shades = [{ points: ['A', 'B', 'N'] }];
        labels = ['A', 'B', 'C', 'M', 'N'];
        ans = tot;
        q = `다음 그림에서 $\\overline{AM}$은 $\\triangle ABC$의 한 중선이고 $\\overline{BN}$은 $\\triangle ABM$의 한 중선입니다. 색칠한 $\\triangle ABN$의 넓이가 $${unit}$일 때, $\\triangle ABC$의 넓이를 구하세요.`;
        sol = `$\\triangle ABM=2\\triangle ABN=2 \\times ${unit}=${2 * unit}$이고, $\\triangle ABC=2\\triangle ABM=2 \\times ${2 * unit}=${ans}$이다.`;
      } else {
        const unit = R.int(4, 20), tot = 4 * unit;
        const N = lerp(A, D, 0.5);
        pts = { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), M: P(D[0], D[1]), N: P(N[0], N[1]) };
        segs = [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A', 'M'], ['B', 'N']];
        ticks = [{ from: 'B', to: 'M', count: 1 }, { from: 'M', to: 'C', count: 1 }, { from: 'A', to: 'N', count: 2 }, { from: 'N', to: 'M', count: 2 }];
        shades = [{ points: ['B', 'M', 'N'] }];
        labels = ['A', 'B', 'C', 'M', 'N'];
        ans = unit;
        q = `다음 그림에서 $\\overline{AM}$은 $\\triangle ABC$의 한 중선이고 $\\overline{BN}$은 $\\triangle ABM$의 한 중선입니다. $\\triangle ABC$의 넓이가 $${tot}$일 때, 색칠한 $\\triangle BNM$의 넓이를 구하세요.`;
        sol = `$\\triangle ABM=\\frac{1}{2}\\triangle ABC=${2 * unit}$이고, $\\triangle BNM=\\frac{1}{2}\\triangle ABM=\\frac{1}{2} \\times ${2 * unit}=${ans}$이다.`;
      }
      return {
        question: q,
        figure: {
          tool: 'drawGeometryP36A',
          input: { points: pts, segments: segs, ticks, shades, pointLabels: labels }
        },
        answer: ans,
        solution: sol
      };
    }
  });


  ;

  return {
    unit: 'm2_similar2',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2similar2a5003","m2similar2a5005","m2similar2a5006","m2similar2a5007"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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


  T.push({
    id: 'm2similar2b10001',
    gen(R) {
      const mode = R.int(0, 3);
      const [A, B, C] = R.pick([['A', 'B', 'C'], ['P', 'Q', 'R'], ['D', 'E', 'F'], ['K', 'L', 'M']]);
      const D = R.pick(['D', 'M', 'H', 'N'].filter(x => ![A, B, C].includes(x)));
      const pA = [5, 11], pB = [0, 0], pC = [12, 0];

      if (mode === 1) {

        const gm = R.int(2, 12);
        const bgp = gm * 4;
        const pM = [(pA[0] + pC[0]) / 2, (pA[1] + pC[1]) / 2];
        const pG = [(pA[0] + pB[0] + pC[0]) / 3, (pA[1] + pB[1] + pC[1]) / 3];
        const pGp = [(pA[0] + pG[0] + pC[0]) / 3, (pA[1] + pG[1] + pC[1]) / 3];
        const askBM = R.int(0, 1) === 1;
        const ans = askBM ? gm * 9 : bgp;
        const target = askBM ? `\\overline{${B}${D}}` : `\\overline{${B}G'}`;
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pM[0], pM[1]), G: P(pG[0], pG[1]), "G'": P(pGp[0], pGp[1]) },
            segments: [[A, B], [B, C], [C, A], [B, D], [A, G], [C, G], [G, "G'"]],
            dims: [{ from: "G'", to: D, label: gm + ' cm', side: 'right', bulge: 12 }],
            pointLabels: [A, B, C, D, 'G', "G'"],
            shade: false
          }
        };
        return {
          question: `다음 그림에서 $\\overline{${B}${D}}$${H.josa(D, '은는')} $\\triangle ${A}${B}${C}$의 중선이고 두 점 $G$, $G'$은 각각 $\\triangle ${A}${B}${C}$, $\\triangle ${A}G${C}$의 무게중심입니다. $\\overline{G'${D}}=${gm}$ cm일 때, $${target}$의 길이는 몇 cm인지 구하세요.`,
          figure,
          answer: ans,
          solution: `점 $G'$이 $\\triangle ${A}G${C}$의 무게중심이므로 $\\overline{GG'}=2\\overline{G'${D}}=${2 * gm}$ cm이고 $\\overline{G${D}}=${3 * gm}$ cm이다. 점 $G$가 $\\triangle ${A}${B}${C}$의 무게중심이므로 $\\overline{${B}G}=2\\overline{G${D}}=${6 * gm}$ cm이다. 따라서 $${target}=${ans}$ cm이다.`
        };
      }


      const gpd = R.int(1, 10);
      const gd = gpd * 3, ggp = gpd * 2, ag = gpd * 6, ad = gpd * 9;
      const pD = [(pB[0] + pC[0]) / 2, (pB[1] + pC[1]) / 2];
      const pG = [(pA[0] + pB[0] + pC[0]) / 3, (pA[1] + pB[1] + pC[1]) / 3];
      const pGp = [(pG[0] + pB[0] + pC[0]) / 3, (pG[1] + pB[1] + pC[1]) / 3];

      let givenTex, givenVal, askTex, ans, dimFrom, dimTo;
      if (mode === 0) {
        givenTex = `\\overline{G'${D}}`; givenVal = gpd; askTex = `\\overline{${A}G}`; ans = ag; dimFrom = "G'"; dimTo = D;
      } else if (mode === 2) {
        givenTex = `\\overline{G'${D}}`; givenVal = gpd; askTex = `\\overline{${A}${D}}`; ans = ad; dimFrom = "G'"; dimTo = D;
      } else {
        const sub = R.int(0, 2);
        if (sub === 0) { givenTex = `\\overline{GG'}`; givenVal = ggp; askTex = `\\overline{${A}${D}}`; ans = ad; dimFrom = 'G'; dimTo = "G'"; }
        else if (sub === 1) { givenTex = `\\overline{${A}G}`; givenVal = ag; askTex = `\\overline{G'${D}}`; ans = gpd; dimFrom = A; dimTo = 'G'; }
        else { givenTex = `\\overline{${A}G'}`; givenVal = ag + ggp; askTex = `\\overline{G'${D}}`; ans = gpd; dimFrom = A; dimTo = "G'"; }
      }

      const figure = {
        tool: 'drawGeometryP36A',
        input: {
          points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), G: P(pG[0], pG[1]), "G'": P(pGp[0], pGp[1]) },
          segments: [[A, B], [B, C], [C, A], [A, D], [B, G], [C, G]],
          dims: [{ from: dimFrom, to: dimTo, label: givenVal + ' cm', side: 'right', bulge: 12 }],
          pointLabels: [A, B, C, D, 'G', "G'"],
          shade: false
        }
      };

      return {
        question: `다음 그림에서 점 $G$와 $G'$은 각각 $\\triangle ${A}${B}${C}$와 $\\triangle G${B}${C}$의 무게중심이고 $${givenTex}=${givenVal}$ cm일 때, $${askTex}$의 길이는 몇 cm인지 구하세요.`,
        figure,
        answer: ans,
        solution: `점 $G$가 $\\triangle ${A}${B}${C}$의 무게중심이므로 $\\overline{${A}G}:\\overline{G${D}}=2:1$이고, 점 $G'$이 $\\triangle G${B}${C}$의 무게중심이므로 $\\overline{GG'}:\\overline{G'${D}}=2:1$이다. 따라서 $\\overline{${A}G}:\\overline{GG'}:\\overline{G'${D}}=6:2:1$이므로 $${askTex}=${ans}$ cm이다.`
      };
    }
  });


  ;


  T.push({
    id: 'm2similar2b10003',
    gen(R) {
      const mode = R.int(0, 4);
      const [A, B, C] = R.pick([['A', 'B', 'C'], ['P', 'Q', 'R'], ['K', 'L', 'M']]);
      const [D, E, F] = ['D', 'E', 'F'];
      const pA = [5, 10.5], pB = [0, 0], pC = [12, 0];
      const pD = [(pB[0] + pC[0]) / 2, (pB[1] + pC[1]) / 2];
      const pE = [(pA[0] + pC[0]) / 2, (pA[1] + pC[1]) / 2];
      const pF = [(pA[0] + pB[0]) / 2, (pA[1] + pB[1]) / 2];
      const pG = [(pA[0] + pB[0] + pC[0]) / 3, (pA[1] + pB[1] + pC[1]) / 3];

      if (mode === 0 || mode === 1) {

        const unit = R.int(2, 18);
        const total = 6 * unit;
        const givenSmall = mode === 0;
        const smallNames = [
          [`\\triangle G${A}${F}`, [A, F, 'G']],
          [`\\triangle G${B}${F}`, [B, F, 'G']],
          [`\\triangle G${B}${D}`, [B, D, 'G']],
          [`\\triangle G${C}${D}`, [C, D, 'G']],
          [`\\triangle G${C}${E}`, [C, E, 'G']],
          [`\\triangle G${A}${E}`, [A, E, 'G']]
        ];
        const [sName, sPts] = R.pick(smallNames);
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [E]: P(pE[0], pE[1]), [F]: P(pF[0], pF[1]), G: P(pG[0], pG[1]) },
            segments: [[A, B], [B, C], [C, A], [A, D], [B, E], [C, F]],
            shades: [{ points: sPts }],
            pointLabels: [A, B, C, D, E, F, 'G']
          }
        };
        if (givenSmall) {
          return {
            question: `다음 그림에서 세 점 $${D}$, $${E}$, $${F}$는 각각 $\\overline{${B}${C}}$, $\\overline{${C}${A}}$, $\\overline{${A}${B}}$의 중점이고 점 $G$는 $\\triangle ${A}${B}${C}$의 무게중심입니다. $${sName}$의 넓이가 $${unit}\\text{ cm}^2$일 때, $\\triangle ${A}${B}${C}$의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
            figure,
            answer: total,
            solution: `삼각형의 세 중선에 의하여 삼각형의 넓이는 $6$등분되므로 $\\triangle ${A}${B}${C}=6${sName}=6\\times ${unit}=${total}$($\\text{cm}^2$)이다.`
          };
        } else {
          return {
            question: `다음 그림에서 세 점 $${D}$, $${E}$, $${F}$는 각각 $\\overline{${B}${C}}$, $\\overline{${C}${A}}$, $\\overline{${A}${B}}$의 중점이고 점 $G$는 $\\triangle ${A}${B}${C}$의 무게중심입니다. $\\triangle ${A}${B}${C}$의 넓이가 $${total}\\text{ cm}^2$일 때, 색칠한 $${sName}$의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
            figure,
            answer: unit,
            solution: `삼각형의 세 중선에 의하여 삼각형의 넓이는 $6$등분되므로 $${sName}=\\frac{1}{6}\\triangle ${A}${B}${C}=\\frac{1}{6}\\times ${total}=${unit}$($\\text{cm}^2$)이다.`
          };
        }
      }

      if (mode === 2) {

        const unit = R.int(3, 20);
        const total = 6 * unit, quadArea = 2 * unit;
        const quads = [
          [`사각형 $${A}${F}G${E}$`, [A, F, 'G', E]],
          [`사각형 $${B}${D}G${F}$`, [B, D, 'G', F]],
          [`사각형 $${C}${E}G${D}$`, [C, E, 'G', D]],
          [`$\\triangle G${A}${B}$`, [A, B, 'G']],
          [`$\\triangle G${B}${C}$`, [B, C, 'G']]
        ];
        const [qName, qPts] = R.pick(quads);
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [E]: P(pE[0], pE[1]), [F]: P(pF[0], pF[1]), G: P(pG[0], pG[1]) },
            segments: [[A, B], [B, C], [C, A], [A, D], [B, E], [C, F]],
            shades: [{ points: qPts }],
            pointLabels: [A, B, C, D, E, F, 'G']
          }
        };
        return {
          question: `다음 그림에서 점 $G$가 $\\triangle ${A}${B}${C}$의 무게중심이고 $\\triangle ${A}${B}${C}$의 넓이가 $${total}\\text{ cm}^2$일 때, 색칠한 ${qName}의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
          figure,
          answer: quadArea,
          solution: `삼각형의 세 중선은 넓이를 $6$등분하므로 색칠한 부분의 넓이는 $\\triangle ${A}${B}${C}$의 넓이의 $\\frac{2}{6}=\\frac{1}{3}$이다. 따라서 구하는 넓이는 $\\frac{1}{3}\\times ${total}=${quadArea}$($\\text{cm}^2$)이다.`
        };
      }

      if (mode === 3) {

        const unit = R.int(2, 12);
        const total = 12 * unit;
        const pDm = pE;
        const pEm = [(pG[0] + pC[0]) / 2, (pG[1] + pC[1]) / 2];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pDm[0], pDm[1]), [E]: P(pEm[0], pEm[1]), G: P(pG[0], pG[1]) },
            segments: [[A, B], [B, C], [C, A], [B, D], [G, C], [D, E]],
            ticks: [{ from: 'G', to: E, count: 1 }, { from: E, to: C, count: 1 }],
            shades: [{ points: [D, 'G', E] }],
            pointLabels: [A, B, C, D, E, 'G']
          }
        };
        return {
          question: `다음 그림에서 $\\overline{${B}${D}}$는 $\\triangle ${A}${B}${C}$의 중선이고 점 $G$는 $\\triangle ${A}${B}${C}$의 무게중심입니다. 점 $${E}$가 $\\overline{G${C}}$의 중점이고 $\\triangle ${A}${B}${C}$의 넓이가 $${total}\\text{ cm}^2$일 때, 색칠한 $\\triangle ${D}G${E}$의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
          figure,
          answer: unit,
          solution: `$\\triangle G${D}${C}=\\frac{1}{6}\\triangle ${A}${B}${C}=${2 * unit}$($\\text{cm}^2$)이고 점 $${E}$가 $\\overline{G${C}}$의 중점이므로 $\\triangle ${D}G${E}=\\frac{1}{2}\\triangle G${D}${C}=${unit}$($\\text{cm}^2$)이다.`
        };
      }


      const unit = R.int(2, 12);
      const total = 12 * unit;
      const figure = {
        tool: 'drawGeometryP36A',
        input: {
          points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pF[0], pF[1]), [E]: P(pE[0], pE[1]), G: P(pG[0], pG[1]) },
          segments: [[A, B], [B, C], [C, A], [B, E], [C, D], [D, E]],
          parallels: [{ from: D, to: E, count: 1 }, { from: B, to: C, count: 1 }],
          shades: [{ points: [D, 'G', E] }],
          pointLabels: [A, B, C, D, E, 'G']
        }
      };
      return {
        question: `다음 그림에서 점 $G$는 $\\triangle ${A}${B}${C}$의 무게중심입니다. $\\triangle ${A}${B}${C}=${total}\\text{ cm}^2$, $\\overline{${D}${E}} \\parallel \\overline{${B}${C}}$일 때, 색칠한 $\\triangle ${D}G${E}$의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
        figure,
        answer: unit,
        solution: `점 $G$가 무게중심이므로 점 $${D}$, $${E}$는 각각 $\\overline{${A}${B}}$, $\\overline{${A}${C}}$의 중점이다. $\\triangle ${A}${D}${E}=\\frac{1}{4}\\triangle ${A}${B}${C}=${3 * unit}$($\\text{cm}^2$)이고 $\\overline{${B}G}:\\overline{G${E}}=2:1$에서 $\\triangle ${D}G${E}=\\frac{1}{3}\\triangle ${A}${D}${E}=${unit}$($\\text{cm}^2$)이다.`
      };
    }
  });


  ;


  ;


  T.push({
    id: 'm2similar2b10006',
    gen(R) {
      const mode = R.int(0, 3);
      const pairs = [[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5]];
      const [a, b] = R.pick(pairs);
      const k = R.int(1, 4);
      const l1 = a * k, l2 = b * k;

      if (mode === 0) {

        const ansStr = `$${a * a}:${b * b}$`;
        const wrongs = [
          `$${a}:${b}$`, `$${b}:${a}$`, `$${b * b}:${a * a}$`, `$${a * a * a}:${b * b * b}$`,
          `$${2 * a}:${2 * b}$`, `$${a}:${b * b}$`, `$${a * a}:${b}$`, `$${a + 1}:${b + 1}$`
        ];
        const ch = H.choices(R, ansStr, wrongs);
        const figure = {
          tool: 'drawSolid3DH3',
          input: {
            solids: [
              { kind: 'rectPrism', w: 4, d: 3, h: 4, shapeLabel: 'A', dims: [{ anchor: 'w', label: l1 + ' cm' }] },
              { kind: 'rectPrism', w: 6, d: 4.5, h: 6, shapeLabel: 'B', dims: [{ anchor: 'w', label: l2 + ' cm' }] }
            ],
            shade: false
          }
        };
        return {
          question: `다음 그림에서 두 직육면체 $A$, $B$는 서로 닮은 도형이고 대응하는 모서리의 길이가 각각 $${l1}$ cm, $${l2}$ cm일 때, 두 직육면체 $A$, $B$의 겉넓이의 비를 고르세요.`,
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: `두 직육면체 $A$, $B$의 닮음비가 $${l1}:${l2}=${a}:${b}$이므로 겉넓이의 비는 $${a}^2:${b}^2=${a * a}:${b * b}$이다.`
        };
      }

      if (mode === 1) {

        const unit = R.int(2, 12);
        const sA = a * a * unit, sB = b * b * unit;
        const askB = R.int(0, 1) === 0;
        const solidKind = R.pick([
          ['원기둥', 'cylinder', 'h'],
          ['사각뿔', 'pyramid', 'w'],
          ['직육면체', 'rectPrism', 'w']
        ]);
        const [sKor, sKind, sAnchor] = solidKind;
        const figure = {
          tool: 'drawSolid3DH3',
          input: {
            solids: [
              { kind: sKind, w: 4, d: 3, r: 3, h: 5, shapeLabel: 'A', dims: [{ anchor: sAnchor, label: l1 + ' cm' }] },
              { kind: sKind, w: 6, d: 4.5, r: 4.5, h: 7.5, shapeLabel: 'B', dims: [{ anchor: sAnchor, label: l2 + ' cm' }] }
            ],
            shade: false
          }
        };
        return {
          question: `다음 그림의 두 ${sKor} $A$, $B$가 서로 닮은 도형이고 대응하는 모서리(또는 높이)의 길이가 각각 $${l1}$ cm, $${l2}$ cm입니다. ${sKor} $${askB ? 'A' : 'B'}$의 겉넓이가 $${askB ? sA : sB}\\text{ cm}^2$일 때, ${sKor} $${askB ? 'B' : 'A'}$의 겉넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
          figure,
          answer: askB ? sB : sA,
          solution: `두 ${sKor} $A$, $B$의 닮음비가 $${l1}:${l2}=${a}:${b}$이므로 겉넓이의 비는 $${a * a}:${b * b}$이다. 따라서 구하는 겉넓이는 $${askB ? sB : sA}\\text{ cm}^2$이다.`
        };
      }

      if (mode === 2) {

        const ansStr = `$${a * a * a}:${b * b * b}$`;
        const wrongs = [
          `$${a}:${b}$`, `$${a * a}:${b * b}$`, `$${b * b * b}:${a * a * a}$`, `$${b * b}:${a * a}$`,
          `$${3 * a}:${3 * b}$`, `$${a}:${b * b * b}$`, `$${a * a * a}:${b}$`, `$${a + 2}:${b + 2}$`
        ];
        const ch = H.choices(R, ansStr, wrongs);
        const isCyl = R.int(0, 1) === 0;
        const figure = {
          tool: 'drawSolid3DH3',
          input: {
            solids: isCyl
              ? [
                  { kind: 'cylinder', r: 2.5, h: 5, shapeLabel: 'A', dims: [{ anchor: 'h', label: l1 + ' cm' }] },
                  { kind: 'cylinder', r: 3.75, h: 7.5, shapeLabel: 'B', dims: [{ anchor: 'h', label: l2 + ' cm' }] }
                ]
              : [
                  { kind: 'rectPrism', w: 4, d: 3, h: 4, shapeLabel: 'A', dims: [{ anchor: 'w', label: l1 + ' cm' }] },
                  { kind: 'rectPrism', w: 6, d: 4.5, h: 6, shapeLabel: 'B', dims: [{ anchor: 'w', label: l2 + ' cm' }] }
                ],
            shade: false
          }
        };
        const sName = isCyl ? '원기둥' : '직육면체';
        return {
          question: `다음 그림에서 두 ${sName} $A$, $B$는 서로 닮은 도형이고 대응하는 길이가 각각 $${l1}$ cm, $${l2}$ cm일 때, 두 ${sName} $A$, $B$의 부피의 비를 고르세요.`,
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: `두 ${sName} $A$, $B$의 닮음비가 $${l1}:${l2}=${a}:${b}$이므로 부피의 비는 $${a}^3:${b}^3=${a * a * a}:${b * b * b}$이다.`
        };
      }


      const smallPairs = [[1, 2], [1, 3], [2, 3], [1, 4], [2, 4]];
      const [pa, pb] = R.pick(smallPairs);
      const pk = R.int(1, 3);
      const r1 = pa * pk, r2 = pb * pk;
      const unit = R.int(1, 6);
      const vA = pa * pa * pa * unit, vB = pb * pb * pb * unit;
      const askA = R.int(0, 1) === 0;
      const figure = {
        tool: 'drawSolid3DH3',
        input: {
          solids: [
            { kind: 'cylinder', r: 2, h: 4, shapeLabel: 'A', dims: [{ anchor: 'r', label: r1 + ' cm' }] },
            { kind: 'cylinder', r: 4, h: 8, shapeLabel: 'B', dims: [{ anchor: 'r', label: r2 + ' cm' }] }
          ],
          shade: false
        }
      };
      return {
        question: `다음 그림에서 두 원기둥 $A$, $B$가 서로 닮은 도형이고 밑면의 반지름의 길이가 각각 $${r1}$ cm, $${r2}$ cm입니다. 원기둥 $${askA ? 'B' : 'A'}$의 부피가 $${askA ? vB : vA}\\pi\\text{ cm}^3$일 때, 원기둥 $${askA ? 'A' : 'B'}$의 부피는 몇 $\\pi\\text{ cm}^3$인지 $\\pi$ 앞의 수를 구하세요.`,
        figure,
        answer: askA ? vA : vB,
        solution: `두 원기둥 $A$, $B$의 닮음비가 $${r1}:${r2}=${pa}:${pb}$이므로 부피의 비는 $${pa}^3:${pb}^3=${pa * pa * pa}:${pb * pb * pb}$이다. 따라서 원기둥 $${askA ? 'A' : 'B'}$의 부피는 $${askA ? vA : vB}\\pi\\text{ cm}^3$이다.`
      };
    }
  });


  ;


  ;

  return {
    unit: 'm2_similar2',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2similar2b10006"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const P = (x, y) => ({ type: 'xy', x: +Number(x).toFixed(3), y: +Number(y).toFixed(3) });


  ;


  T.push({
    id: 'h2similar2c02',
    gen(R) {
      const mode = R.int(0, 4);
      const [A, B, C] = R.pick([['A', 'B', 'C'], ['P', 'Q', 'R'], ['K', 'L', 'M']]);
      const [D, E, F] = ['D', 'E', 'F'];
      const pA = [5, 10.5], pB = [0, 0], pC = [12, 0];
      const pD = [(pB[0] + pC[0]) / 2, (pB[1] + pC[1]) / 2];
      const pE = [(pA[0] + pC[0]) / 2, (pA[1] + pC[1]) / 2];
      const pF = [(pA[0] + pB[0]) / 2, (pA[1] + pB[1]) / 2];
      const pG = [(pA[0] + pB[0] + pC[0]) / 3, (pA[1] + pB[1] + pC[1]) / 3];

      if (mode === 0 || mode === 1) {
        const unit = R.int(2, 22);
        const total = 6 * unit;
        const givenSmall = mode === 0;
        const smallNames = [
          [`\\triangle G${A}${F}`, [A, F, 'G']],
          [`\\triangle G${B}${F}`, [B, F, 'G']],
          [`\\triangle G${B}${D}`, [B, D, 'G']],
          [`\\triangle G${C}${D}`, [C, D, 'G']],
          [`\\triangle G${C}${E}`, [C, E, 'G']],
          [`\\triangle G${A}${E}`, [A, E, 'G']]
        ];
        const [sName, sPts] = R.pick(smallNames);
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]),
              [D]: P(pD[0], pD[1]), [E]: P(pE[0], pE[1]), [F]: P(pF[0], pF[1]),
              G: P(pG[0], pG[1])
            },
            segments: [[A, B], [B, C], [C, A], [A, D], [B, E], [C, F]],
            shades: [{ points: sPts }],
            pointLabels: [A, B, C, D, E, F, 'G']
          }
        };
        if (givenSmall) {
          return {
            question: `다음 그림에서 세 점 $${D}$, $${E}$, $${F}$는 각각 $\\overline{${B}${C}}$, $\\overline{${C}${A}}$, $\\overline{${A}${B}}$의 중점이고 점 $G$는 $\\triangle ${A}${B}${C}$의 무게중심입니다. $${sName}$의 넓이가 $${unit}\\text{ cm}^2$일 때, $\\triangle ${A}${B}${C}$의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
            figure,
            answer: total,
            solution: `삼각형의 세 중선에 의하여 삼각형의 넓이는 $6$등분되므로 $\\triangle ${A}${B}${C}=6${sName}=6\\times ${unit}=${total}$($\\text{cm}^2$)이다.`
          };
        } else {
          return {
            question: `다음 그림에서 세 점 $${D}$, $${E}$, $${F}$는 각각 $\\overline{${B}${C}}$, $\\overline{${C}${A}}$, $\\overline{${A}${B}}$의 중점이고 점 $G$는 $\\triangle ${A}${B}${C}$의 무게중심입니다. $\\triangle ${A}${B}${C}$의 넓이가 $${total}\\text{ cm}^2$일 때, 색칠한 $${sName}$의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
            figure,
            answer: unit,
            solution: `삼각형의 세 중선에 의하여 삼각형의 넓이는 $6$등분되므로 $${sName}=\\frac{1}{6}\\triangle ${A}${B}${C}=\\frac{1}{6}\\times ${total}=${unit}$($\\text{cm}^2$)이다.`
          };
        }
      }

      if (mode === 2) {
        const unit = R.int(3, 25);
        const total = 6 * unit, quadArea = 2 * unit;
        const quads = [
          [`사각형 $${A}${F}G${E}$`, [A, F, 'G', E]],
          [`사각형 $${B}${D}G${F}$`, [B, D, 'G', F]],
          [`사각형 $${C}${E}G${D}$`, [C, E, 'G', D]],
          [`$\\triangle G${A}${B}$`, [A, B, 'G']],
          [`$\\triangle G${B}${C}$`, [B, C, 'G']],
          [`$\\triangle G${C}${A}$`, [C, A, 'G']]
        ];
        const [qName, qPts] = R.pick(quads);
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]),
              [D]: P(pD[0], pD[1]), [E]: P(pE[0], pE[1]), [F]: P(pF[0], pF[1]),
              G: P(pG[0], pG[1])
            },
            segments: [[A, B], [B, C], [C, A], [A, D], [B, E], [C, F]],
            shades: [{ points: qPts }],
            pointLabels: [A, B, C, D, E, F, 'G']
          }
        };
        return {
          question: `다음 그림에서 점 $G$가 $\\triangle ${A}${B}${C}$의 무게중심이고 $\\triangle ${A}${B}${C}$의 넓이가 $${total}\\text{ cm}^2$일 때, 색칠한 ${qName}의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
          figure,
          answer: quadArea,
          solution: `삼각형의 세 중선은 넓이를 $6$등분하므로 색칠한 부분의 넓이는 $\\triangle ${A}${B}${C}$의 넓이의 $\\frac{2}{6}=\\frac{1}{3}$이다. 따라서 구하는 넓이는 $\\frac{1}{3}\\times ${total}=${quadArea}$($\\text{cm}^2$)이다.`
        };
      }

      if (mode === 3) {
        const unit = R.int(2, 18);
        const total = 12 * unit;
        const pDm = pE;
        const pEm = [(pG[0] + pC[0]) / 2, (pG[1] + pC[1]) / 2];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]),
              [D]: P(pDm[0], pDm[1]), [E]: P(pEm[0], pEm[1]),
              G: P(pG[0], pG[1])
            },
            segments: [[A, B], [B, C], [C, A], [B, D], ['G', C], [D, E]],
            ticks: [{ from: 'G', to: E, count: 1 }, { from: E, to: C, count: 1 }],
            shades: [{ points: [D, 'G', E] }],
            pointLabels: [A, B, C, D, E, 'G']
          }
        };
        return {
          question: `다음 그림에서 $\\overline{${B}${D}}$는 $\\triangle ${A}${B}${C}$의 중선이고 점 $G$는 $\\triangle ${A}${B}${C}$의 무게중심입니다. 점 $${E}$가 $\\overline{G${C}}$의 중점이고 $\\triangle ${A}${B}${C}$의 넓이가 $${total}\\text{ cm}^2$일 때, 색칠한 $\\triangle ${D}G${E}$의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
          figure,
          answer: unit,
          solution: `$\\triangle G${D}${C}=\\frac{1}{6}\\triangle ${A}${B}${C}=${2 * unit}$($\\text{cm}^2$)이고 점 $${E}$가 $\\overline{G${C}}$의 중점이므로 $\\triangle ${D}G${E}=\\frac{1}{2}\\triangle G${D}${C}=${unit}$($\\text{cm}^2$)이다.`
        };
      }


      const unit = R.int(2, 18);
      const total = 12 * unit;
      const figure = {
        tool: 'drawGeometryP36A',
        input: {
          points: {
            [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]),
            [D]: P(pF[0], pF[1]), [E]: P(pE[0], pE[1]),
            G: P(pG[0], pG[1])
          },
          segments: [[A, B], [B, C], [C, A], [B, E], [C, D], [D, E]],
          parallels: [{ from: D, to: E, count: 1 }, { from: B, to: C, count: 1 }],
          shades: [{ points: [D, 'G', E] }],
          pointLabels: [A, B, C, D, E, 'G']
        }
      };
      return {
        question: `다음 그림에서 점 $G$는 $\\triangle ${A}${B}${C}$의 무게중심입니다. $\\triangle ${A}${B}${C}=${total}\\text{ cm}^2$, $\\overline{${D}${E}} \\parallel \\overline{${B}${C}}$일 때, 색칠한 $\\triangle ${D}G${E}$의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
        figure,
        answer: unit,
        solution: `점 $G$가 무게중심이므로 점 $${D}$, $${E}$는 각각 $\\overline{${A}${B}}$, $\\overline{${A}${C}}$의 중점이다. $\\triangle ${A}${D}${E}=\\frac{1}{4}\\triangle ${A}${B}${C}=${3 * unit}$($\\text{cm}^2$)이고 $\\overline{${B}G}:\\overline{G${E}}=2:1$에서 $\\triangle ${D}G${E}=\\frac{1}{3}\\triangle ${A}${D}${E}=${unit}$($\\text{cm}^2$)이다.`
      };
    }
  });

  return { unit: 'm2_similar2', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h2similar2c02"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  T.push({
    id: 'm2similar2a1601',
    gen(R) {
      const mode = R.int(0, 2);
      const [m, n] = R.pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]);
      let p = R.int(2, 5), q = R.int(2, 5);
      while (p === q) q = R.int(2, 5);
      const ae = m * p, ad = m * q;
      const ac_true = n * p, ab_true = n * q;
      const [A, B, C, D, E] = R.pick([['A', 'B', 'C', 'D', 'E'], ['O', 'P', 'Q', 'R', 'S']]);

      if (mode === 0) {
        const isParallel = R.int(0, 1) === 1;
        const ac = isParallel ? ac_true : (R.int(0, 1) ? ab_true : ac_true + R.pick([-2, -1, 1, 2]));
        const ab = isParallel ? ab_true : (ac === ab_true ? ac_true : ab_true);
        const pA = [0, 0], pE = [-2.5, 3.0], pD = [2.2, 3.0];
        const k = 1.5;
        const pC = [-k * pE[0], -k * pE[1]], pB = [-k * pD[0], -k * pD[1]];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [E]: P(pE[0], pE[1]) },
            segments: [[E, D], [B, C], [E, C], [D, B]],
            dims: [
              { from: E, to: A, label: String(ae), side: 'left', bulge: 12 },
              { from: D, to: A, label: String(ad), side: 'right', bulge: 12 },
              { from: A, to: B, label: String(ab), side: 'left', bulge: 14 },
              { from: A, to: C, label: String(ac), side: 'right', bulge: 14 }
            ],
            pointLabels: [A, B, C, D, E],
            shade: false
          }
        };
        const g1 = H.gcd(ae, ac), g2 = H.gcd(ad, ab);
        const r1 = `${ae / g1}:${ac / g1}`, r2 = `${ad / g2}:${ab / g2}`;
        const correct = isParallel
          ? `$\\overline{${A}${E}}:\\overline{${A}${C}}=\\overline{${A}${D}}:\\overline{${A}${B}}=${r1}$이므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행하다.`
          : `$\\overline{${A}${E}}:\\overline{${A}${C}}=${r1}$, $\\overline{${A}${D}}:\\overline{${A}${B}}=${r2}$로 같지 않으므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행하지 않다.`;
        const wrongs = [
          isParallel
            ? `$\\overline{${A}${E}}:\\overline{${A}${C}}=${r1}$이지만 길이의 비가 다르므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행하지 않다.`
            : `$\\overline{${A}${E}}:\\overline{${A}${C}}=\\overline{${A}${D}}:\\overline{${A}${B}}$이므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행하다.`,
          `$\\overline{${A}${E}}:\\overline{${A}${D}}=\\overline{${A}${B}}:\\overline{${A}${C}}$가 성립하지 않으므로 평행 여부를 알 수 없다.`,
          `$\\angle ${E}${A}${D}=\\angle ${C}${A}${B}$이므로 변의 길이와 관계없이 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 항상 평행하다.`,
          `$\\overline{${A}${E}}+\\overline{${A}${C}}\\ne \\overline{${A}${D}}+\\overline{${A}${B}}$이므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행하지 않다.`,
          `$\\overline{${B}${C}}$와 $\\overline{${D}${E}}$의 길이가 주어지지 않아 평행 여부를 판단할 수 없다.`
        ];
        const ch = H.choices(R, correct, wrongs);
        const question = `다음 그림에서 $\\overline{${A}${E}}=${ae}$, $\\overline{${A}${D}}=${ad}$, $\\overline{${A}${B}}=${ab}$, $\\overline{${A}${C}}=${ac}$일 때, $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$의 평행 여부에 대한 설명으로 옳은 것을 고르세요.`;
        const solution = `$\\overline{${A}${E}}:\\overline{${A}${C}}=${ae}:${ac}=${r1}$이고 $\\overline{${A}${D}}:\\overline{${A}${B}}=${ad}:${ab}=${r2}$이다. 따라서 ${correct}`;
        return { question, figure, choices: ch.choices, answer: ch.answer, solution };
      } else if (mode === 1) {
        const isParallel = R.int(0, 1) === 1;
        const ec_true = ae + ac_true;
        const ec = isParallel ? ec_true : ec_true + R.pick([-3, -2, 2, 3]);
        const ab = ab_true;
        const ac = ec - ae;
        const pA = [0, 0], pE = [-3.2, 2.6], pD = [1.8, 2.6];
        const k = 1.5;
        const pC = [-k * pE[0], -k * pE[1]], pB = [-k * pD[0], -k * pD[1]];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [E]: P(pE[0], pE[1]) },
            segments: [[E, D], [B, C], [E, C], [D, B]],
            dims: [
              { from: D, to: B, label: String(ad + ab), side: 'left', bulge: 18 },
              { from: A, to: B, label: String(ab), side: 'left', bulge: 10 },
              { from: E, to: C, label: String(ec), side: 'right', bulge: 18 },
              { from: A, to: C, label: String(ac), side: 'bottom', bulge: 12 }
            ],
            pointLabels: [A, B, C, D, E],
            shade: false
          }
        };
        const bd = ad + ab;
        const g1 = H.gcd(ab, bd), g2 = H.gcd(ac, ec);
        const r1 = `${ab / g1}:${bd / g1}`, r2 = `${ac / g2}:${ec / g2}`;
        const correct = isParallel
          ? `$\\overline{${A}${B}}:\\overline{${B}${D}}=\\overline{${A}${C}}:\\overline{${C}${E}}=${r1}$이므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행하다.`
          : `$\\overline{${A}${B}}:\\overline{${B}${D}}=${r1}$, $\\overline{${A}${C}}:\\overline{${C}${E}}=${r2}$로 같지 않으므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행하지 않다.`;
        const wrongs = [
          isParallel
            ? `$\\overline{${A}${B}}:\\overline{${B}${D}}\\ne \\overline{${A}${C}}:\\overline{${C}${E}}$이므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행하지 않다.`
            : `$\\overline{${A}${B}}:\\overline{${B}${D}}=\\overline{${A}${C}}:\\overline{${C}${E}}$이므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행하다.`,
          `$\\overline{${A}${B}}:\\overline{${A}${C}}=${ab}:${ac}$이므로 두 선분은 항상 평행하다.`,
          `$\\overline{${B}${D}}$와 $\\overline{${C}${E}}$의 길이가 다르므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행하지 않다.`,
          `맞꼭지각의 크기가 주어지지 않아 평행 여부를 알 수 없다.`,
          `$\\overline{${B}${C}}$의 길이를 모르므로 평행 여부를 판단할 수 없다.`
        ];
        const ch = H.choices(R, correct, wrongs);
        const question = `다음 그림에서 점 ${H.m(A, '은는')} $\\overline{${B}${D}}$와 $\\overline{${C}${E}}$의 교점이고 $\\overline{${B}${D}}=${bd}$, $\\overline{${A}${B}}=${ab}$, $\\overline{${C}${E}}=${ec}$, $\\overline{${A}${C}}=${ac}$일 때, 옳은 것을 고르세요.`;
        const solution = `$\\overline{${A}${B}}:\\overline{${B}${D}}=${ab}:${bd}=${r1}$이고 $\\overline{${A}${C}}:\\overline{${C}${E}}=${ac}:${ec}=${r2}$이다. 따라서 ${correct}`;
        return { question, figure, choices: ch.choices, answer: ch.answer, solution };
      } else {
        const ans = ac_true;
        const ab = ab_true;
        const pA = [0, 0], pE = [-2.2, 2.8], pD = [2.4, 2.8];
        const k = 1.5;
        const pC = [-k * pE[0], -k * pE[1]], pB = [-k * pD[0], -k * pD[1]];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [E]: P(pE[0], pE[1]) },
            segments: [[E, D], [B, C], [E, C], [D, B]],
            dims: [
              { from: E, to: A, label: String(ae), side: 'left', bulge: 12 },
              { from: D, to: A, label: String(ad), side: 'right', bulge: 12 },
              { from: A, to: B, label: String(ab), side: 'left', bulge: 14 },
              { from: A, to: C, label: 'x', side: 'right', bulge: 14 }
            ],
            pointLabels: [A, B, C, D, E],
            shade: false
          }
        };
        const question = `다음 그림에서 $\\overline{${A}${E}}=${ae}$, $\\overline{${A}${D}}=${ad}$, $\\overline{${A}${B}}=${ab}$, $\\overline{${A}${C}}=x$일 때, $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$가 서로 평행이 되도록 하는 $x$의 값을 구하세요.`;
        const solution = `$\\overline{${B}${C}}$와 $\\overline{${D}${E}}$가 평행하려면 $\\overline{${A}${E}}:\\overline{${A}${C}}=\\overline{${A}${D}}:\\overline{${A}${B}}$이어야 한다. 따라서 $${ae}:x=${ad}:${ab}$에서 $x=${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      }
    }
  });

  T.push({
    id: 'm2similar2a1602',
    gen(R) {
      const mode = R.int(0, 2);
      const [m, n] = R.pick([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5]]);
      let p = R.int(2, 5), q = R.int(2, 5);
      while (p === q) q = R.int(2, 5);

      if (mode === 0) {
        const [A, B, C, D, E] = R.pick([['A', 'B', 'C', 'D', 'E'], ['P', 'Q', 'R', 'S', 'T']]);
        const ab = m * p, ac = m * q;
        const ad = (m + n) * p, ae_true = (m + n) * q;
        const isParallel = R.int(0, 1) === 1;
        const ae = isParallel ? ae_true : ae_true + R.pick([-2, -1, 1, 2]);
        const pD = [0, 0], pE = [8, 0], pA = [2.6, 7.2];
        const r = m / (m + n);
        const pB = [pA[0] * (1 - r) + pD[0] * r, pA[1] * (1 - r) + pD[1] * r];
        const pC = [pA[0] * (1 - r) + pE[0] * r, pA[1] * (1 - r) + pE[1] * r];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [E]: P(pE[0], pE[1]) },
            segments: [[A, D], [D, E], [E, A], [B, C]],
            dims: [
              { from: A, to: B, label: String(ab), side: 'left', bulge: 10 },
              { from: A, to: D, label: String(ad), side: 'left', bulge: 22 },
              { from: A, to: C, label: String(ac), side: 'right', bulge: 10 },
              { from: A, to: E, label: String(ae), side: 'right', bulge: 22 }
            ],
            pointLabels: [A, B, C, D, E],
            shade: false
          }
        };
        const g1 = H.gcd(ab, ad), g2 = H.gcd(ac, ae);
        const r1 = `${ab / g1}:${ad / g1}`, r2 = `${ac / g2}:${ae / g2}`;
        const correct = isParallel
          ? `$\\overline{${A}${B}}:\\overline{${A}${D}}=\\overline{${A}${C}}:\\overline{${A}${E}}=${r1}$이므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행하다.`
          : `$\\overline{${A}${B}}:\\overline{${A}${D}}=${r1}$, $\\overline{${A}${C}}:\\overline{${A}${E}}=${r2}$로 같지 않으므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행하지 않다.`;
        const wrongs = [
          isParallel
            ? `$\\overline{${A}${B}}:\\overline{${A}${D}}\\ne \\overline{${A}${C}}:\\overline{${A}${E}}$이므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행하지 않다.`
            : `$\\overline{${A}${B}}:\\overline{${A}${D}}=\\overline{${A}${C}}:\\overline{${A}${E}}$이므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행하다.`,
          `$\\overline{${A}${B}}\\ne \\overline{${A}${C}}$이므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행하지 않다.`,
          `$\\angle ${A}$가 공통이므로 변의 길이와 관계없이 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 항상 평행하다.`,
          `$\\overline{${B}${C}}$와 $\\overline{${D}${E}}$의 길이가 주어지지 않아 평행 여부를 알 수 없다.`,
          `$\\overline{${A}${D}}-\\overline{${A}${B}}\\ne \\overline{${A}${E}}-\\overline{${A}${C}}$이므로 평행 여부를 판단할 수 없다.`
        ];
        const ch = H.choices(R, correct, wrongs);
        const question = `다음 그림에서 $\\overline{${A}${B}}=${ab}$, $\\overline{${A}${D}}=${ad}$, $\\overline{${A}${C}}=${ac}$, $\\overline{${A}${E}}=${ae}$일 때, $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$의 평행 여부에 대한 설명으로 옳은 것을 고르세요.`;
        const solution = `$\\overline{${A}${B}}:\\overline{${A}${D}}=${ab}:${ad}=${r1}$이고 $\\overline{${A}${C}}:\\overline{${A}${E}}=${ac}:${ae}=${r2}$이다. 따라서 ${correct}`;
        return { question, figure, choices: ch.choices, answer: ch.answer, solution };
      } else if (mode === 1) {
        const [A, B, C, D, E] = R.pick([['A', 'B', 'C', 'D', 'E'], ['P', 'Q', 'R', 'S', 'T']]);
        const ad = m * p, db = n * p;
        const ae = m * q, ec_true = n * q;
        const isParallel = R.int(0, 1) === 1;
        const ec = isParallel ? ec_true : ec_true + R.pick([-2, -1, 1, 2]);
        const pB = [0, 0], pC = [8, 0], pA = [3.5, 7.5];
        const r = m / (m + n);
        const pD = [pA[0] * (1 - r) + pB[0] * r, pA[1] * (1 - r) + pB[1] * r];
        const pE = [pA[0] * (1 - r) + pC[0] * r, pA[1] * (1 - r) + pC[1] * r];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [E]: P(pE[0], pE[1]) },
            segments: [[A, B], [B, C], [C, A], [D, E]],
            dims: [
              { from: A, to: D, label: String(ad), side: 'left', bulge: 12 },
              { from: D, to: B, label: String(db), side: 'left', bulge: 12 },
              { from: A, to: E, label: String(ae), side: 'right', bulge: 12 },
              { from: E, to: C, label: String(ec), side: 'right', bulge: 12 }
            ],
            pointLabels: [A, B, C, D, E],
            shade: false
          }
        };
        const g1 = H.gcd(ad, db), g2 = H.gcd(ae, ec);
        const r1 = `${ad / g1}:${db / g1}`, r2 = `${ae / g2}:${ec / g2}`;
        const correct = isParallel
          ? `$\\overline{${A}${D}}:\\overline{${D}${B}}=\\overline{${A}${E}}:\\overline{${E}${C}}=${r1}$이므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행하다.`
          : `$\\overline{${A}${D}}:\\overline{${D}${B}}=${r1}$, $\\overline{${A}${E}}:\\overline{${E}${C}}=${r2}$로 같지 않으므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행하지 않다.`;
        const wrongs = [
          isParallel
            ? `$\\overline{${A}${D}}:\\overline{${D}${B}}\\ne \\overline{${A}${E}}:\\overline{${E}${C}}$이므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행하지 않다.`
            : `$\\overline{${A}${D}}:\\overline{${D}${B}}=\\overline{${A}${E}}:\\overline{${E}${C}}$이므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행하다.`,
          `$\\overline{${A}${D}}+\\overline{${D}${B}}\\ne \\overline{${A}${E}}+\\overline{${E}${C}}$이므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행하지 않다.`,
          `$\\overline{${D}${E}}$와 $\\overline{${B}${C}}$의 길이가 주어지지 않아 평행 여부를 알 수 없다.`,
          `$\\angle ${A}$의 크기를 모르므로 두 선분의 평행 여부를 판단할 수 없다.`,
          `$\\overline{${A}${D}}\\ne \\overline{${A}${E}}$이므로 $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$는 평행할 수 없다.`
        ];
        const ch = H.choices(R, correct, wrongs);
        const question = `다음 그림에서 $\\overline{${A}${D}}=${ad}$, $\\overline{${D}${B}}=${db}$, $\\overline{${A}${E}}=${ae}$, $\\overline{${E}${C}}=${ec}$일 때, $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$의 평행 여부에 대한 설명으로 옳은 것을 고르세요.`;
        const solution = `$\\overline{${A}${D}}:\\overline{${D}${B}}=${ad}:${db}=${r1}$이고 $\\overline{${A}${E}}:\\overline{${E}${C}}=${ae}:${ec}=${r2}$이다. 따라서 ${correct}`;
        return { question, figure, choices: ch.choices, answer: ch.answer, solution };
      } else {
        const [A, B, C, D, E] = R.pick([['A', 'B', 'C', 'D', 'E'], ['P', 'Q', 'R', 'S', 'T']]);
        const ad = m * p, db = n * p;
        const ae = m * q, ec = n * q;
        const ans = ec;
        const pB = [0, 0], pC = [8, 0], pA = [3.5, 7.5];
        const r = m / (m + n);
        const pD = [pA[0] * (1 - r) + pB[0] * r, pA[1] * (1 - r) + pB[1] * r];
        const pE = [pA[0] * (1 - r) + pC[0] * r, pA[1] * (1 - r) + pC[1] * r];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [E]: P(pE[0], pE[1]) },
            segments: [[A, B], [B, C], [C, A], [D, E]],
            dims: [
              { from: A, to: D, label: String(ad), side: 'left', bulge: 12 },
              { from: D, to: B, label: String(db), side: 'left', bulge: 12 },
              { from: A, to: E, label: String(ae), side: 'right', bulge: 12 },
              { from: E, to: C, label: 'x', side: 'right', bulge: 12 }
            ],
            pointLabels: [A, B, C, D, E],
            shade: false
          }
        };
        const question = `다음 그림의 $\\triangle ${A}${B}${C}$에서 $\\overline{${A}${D}}=${ad}$, $\\overline{${D}${B}}=${db}$, $\\overline{${A}${E}}=${ae}$, $\\overline{${E}${C}}=x$일 때, $\\overline{${B}${C}}$와 $\\overline{${D}${E}}$가 서로 평행이 되도록 하는 $x$의 값을 구하세요.`;
        const solution = `$\\overline{${B}${C}}$와 $\\overline{${D}${E}}$가 평행하려면 $\\overline{${A}${D}}:\\overline{${D}${B}}=\\overline{${A}${E}}:\\overline{${E}${C}}$이어야 한다. 따라서 $${ad}:${db}=${ae}:x$에서 $x=${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      }
    }
  });

  return {
    unit: 'm2_similar2',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2similar2a1601", "m2similar2a1602"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

