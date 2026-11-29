(()=>{})();

(function (REGISTER0, H) {
const DEC = (m) => { const v = +(+m).toFixed(9); if ((String(v).split('.')[1] || '').length > 4) throw new Error('긴 소수'); return String(v); };
const SUP = { 2: '²', 3: '³' };
const UNIT = (s) => s.replace(/(c?m)\$\^\{([23])\}\$\$/g, (a, u, n) => u + SUP[n]).replace(/(\$[^$]*\\(?:right\)|pi))\s+(c?m)\^\{([23])\}$/, (a, e, u, n) => e + '$ ' + u + SUP[n]).replace(/\$ (c?m)\^\{([23])\}/g, (a, u, n) => '$ ' + u + SUP[n])
  .replace('길이뿐만 아니라 모든 내각의 크기도 같아야', '길이와 모든 내각의 크기가 각각 같아야').replace('크기뿐만 아니라 모든 변의 길이도 같아야', '크기와 모든 변의 길이가 각각 같아야').replace('모두 고른 것을 찾으세요', '모두 고른 것을 고르세요').replace(/\\;/g, '\\quad ');
const VAL = (c) => { const t = c.replace(/\$/g, '').replace(/\\times/g, '*').replace(/\^\{(\d+)\}/g, '**$1'); return /^[\d\s*]+$/.test(t) ? Function('return ' + t)() : c; };
const TX = (s) => typeof s !== 'string' ? s : UNIT(s).replace(/\d+\.\d{7,}/g, DEC).split('$').map((p, i) => i % 2 ? p.replace(/\/\//g, '\\parallel ').replace(/\^\{o\}/g, '^{\\circ}').replace(/\^\{circ\}/g, '^{\\circ}').replace(/\\angle(?=[A-Z])/g, '\\angle ') : p.replace(/\/\//g, '∥')).join('$');
const FIX = (g) => { const orig = g.make; const gd = H.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = TX(r.question); r.solution = TX(r.solution); if (r.choices) { r.choices = r.choices.map(TX); if (new Set(r.choices.map(VAL)).size < r.choices.length) throw new Error('보기 같은 값'); }
  else if (typeof r.answer === 'number') r.answer = +DEC(r.answer.toFixed(10)); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER) {
REGISTER((function (H) {
  const T = [];
  const PT_SETS = [
    ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'],
    ['P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', 'A'],
    ['D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O'],
    ['B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M']
  ];
  T.push({
    id: 'basic01',
    gen(R) {
      const n = R.int(5, 10);
      const rot = R.int(0, 35);
      const cx = 170, cy = 110, rad = 62;
      const vertices = [];
      for (let i = 0; i < n; i++) {
        const a = ((rot + (360 * i) / n - 90) * Math.PI) / 180;
        vertices.push({
          x: Math.round(cx + rad * Math.cos(a)),
          y: Math.round(cy + rad * Math.sin(a))
        });
      }
      const askLine = R.int(0, 3) === 0;
      const target = askLine ? '변으로 이루어진 교선(선분)' : '교점';
      const question = `다음 그림과 같은 도형에서 ${target}의 개수를 구하세요.`;
      const solution = `주어진 도형은 꼭짓점이 $${n}$개, 변이 $${n}$개인 다각형이므로 ${target}의 개수는 $${n}$이다.`;
      return {
        question,
        figure: { tool: 'point_line_plane', input: { mode: 'polygon', vertices } },
        answer: n,
        solution
      };
    }
  });
  T.push({
    id: 'basic02',
    gen(R) {
      const isPrism = R.int(0, 1) === 0;
      const L = R.pick(PT_SETS);
      if (!isPrism) {
        const sides = R.pick([3, 4, 5, 6]);
        const nameMap = { 3: '삼각뿔', 4: '사각뿔', 5: '오각뿔', 6: '육각뿔' };
        const labels = L.slice(0, sides + 1);
        const top = labels[0];
        const base = labels.slice(1);
        const mode = R.int(0, 1);
        let f1, f2, ansEdge;
        if (mode === 0) {
          const i = R.int(0, sides - 1);
          const j = (i + 1) % sides;
          const k = (i + 2) % sides;
          f1 = `${top}${base[i]}${base[j]}`;
          f2 = `${top}${base[j]}${base[k]}`;
          ansEdge = `모서리 ${top}${base[j]}`;
        } else {
          const i = R.int(0, sides - 1);
          const j = (i + 1) % sides;
          f1 = `${top}${base[i]}${base[j]}`;
          f2 = base.join('');
          ansEdge = `모서리 ${base[i]}${base[j]}`;
        }
        const edges = [];
        for (let i = 0; i < sides; i++) {
          edges.push(`모서리 ${top}${base[i]}`);
          edges.push(`모서리 ${base[i]}${base[(i + 1) % sides]}`);
        }
        const wrongs = edges.filter(x => x !== ansEdge);
        const ch = H.choices(R, ansEdge, wrongs);
        return {
          question: `다음 그림과 같은 ${nameMap[sides]}에서 면 ${f1}${H.josa(f1, '과와')} 면 ${f2}의 교선을 고르세요.`,
          figure: { tool: 'solid_3d', input: { kind: 'pyramid', sides, labels } },
          choices: ch.choices,
          answer: ch.answer,
          solution: `면 ${f1}${H.josa(f1, '과와')} 면 ${f2}${H.josa(f2, '이가')} 만나서 생기는 교선은 ${ansEdge}이다.`
        };
      } else {
        const sides = R.pick([3, 4, 5, 6]);
        const nameMap = { 3: '삼각기둥', 4: '사각기둥', 5: '오각기둥', 6: '육각기둥' };
        const labels = L.slice(0, sides * 2);
        const topB = labels.slice(0, sides);
        const botB = labels.slice(sides, sides * 2);
        const mode = R.int(0, 1);
        let f1, f2, ansEdge;
        if (mode === 0) {
          const i = R.int(0, sides - 1);
          const j = (i + 1) % sides;
          f1 = topB.join('');
          f2 = `${topB[i]}${ botB[i]}${botB[j]}${topB[j]}`;
          ansEdge = `모서리 ${topB[i]}${topB[j]}`;
        } else {
          const i = R.int(0, sides - 1);
          const j = (i + 1) % sides;
          const k = (i + 2) % sides;
          f1 = `${topB[i]}${botB[i]}${botB[j]}${topB[j]}`;
          f2 = `${topB[j]}${botB[j]}${botB[k]}${topB[k]}`;
          ansEdge = `모서리 ${topB[j]}${botB[j]}`;
        }
        const edges = [];
        for (let i = 0; i < sides; i++) {
          const j = (i + 1) % sides;
          edges.push(`모서리 ${topB[i]}${topB[j]}`);
          edges.push(`모서리 ${botB[i]}${botB[j]}`);
          edges.push(`모서리 ${topB[i]}${botB[i]}`);
        }
        const wrongs = edges.filter(x => x !== ansEdge);
        const ch = H.choices(R, ansEdge, wrongs);
        return {
          question: `다음 그림과 같은 ${nameMap[sides]}에서 면 ${f1}${H.josa(f1, '과와')} 면 ${f2}의 교선을 고르세요.`,
          figure: { tool: 'solid_3d', input: { kind: 'prism', sides, labels } },
          choices: ch.choices,
          answer: ch.answer,
          solution: `면 ${f1}${H.josa(f1, '과와')} 면 ${f2}${H.josa(f2, '이가')} 만나서 생기는 교선은 ${ansEdge}이다.`
        };
      }
    }
  });
  ;
  ;
  T.push({
    id: 'basic05',
    gen(R) {
      const pts = R.pick([['A', 'B', 'C', 'D'], ['P', 'Q', 'R', 'S']]);
      const mode = R.int(0, 2);
      const a = R.int(6, 14);
      const b = R.int(7, 15);
      const c = R.int(6, 14);
      const d = R.int(7, 15);
      const diag = R.int(Math.max(Math.abs(a - b), Math.abs(c - d)) + 2, Math.min(a + b, c + d) - 1);
      let vertices, segments, dimensions, p1, p2, ans, curveLen;
      if (mode === 0) {
        vertices = [
          { x: 170, y: 42, label: pts[0], labelDeg: 90 },
          { x: 96, y: 112, label: pts[1], labelDeg: 180 },
          { x: 170, y: 182, label: pts[2], labelDeg: -90 },
          { x: 244, y: 112, label: pts[3], labelDeg: 0 }
        ];
        segments = [{ from: 1, to: 3 }];
        dimensions = [
          { from: 0, to: 1, label: `${a} cm`, side: 'left', bulge: 18 },
          { from: 1, to: 2, label: `${b} cm`, side: 'left', bulge: 18 },
          { from: 2, to: 3, label: `${c} cm`, side: 'right', bulge: 18 },
          { from: 0, to: 3, label: `${d} cm`, side: 'right', bulge: 18 },
          { from: 1, to: 3, label: `${diag} cm`, side: 'top', bulge: 12 }
        ];
        const askDiag = R.int(0, 2) !== 0;
        if (askDiag) {
          p1 = pts[1]; p2 = pts[3]; ans = diag; curveLen = a + d;
        } else {
          p1 = pts[0]; p2 = pts[1]; ans = a; curveLen = d + diag;
        }
      } else if (mode === 1) {
        vertices = [
          { x: 170, y: 40, label: pts[0], labelDeg: 90 },
          { x: 102, y: 118, label: pts[1], labelDeg: 180 },
          { x: 158, y: 182, label: pts[2], labelDeg: -90 },
          { x: 238, y: 142, label: pts[3], labelDeg: 0 }
        ];
        segments = [{ from: 0, to: 2 }];
        dimensions = [
          { from: 0, to: 1, label: `${a} cm`, side: 'left', bulge: 18 },
          { from: 1, to: 2, label: `${b} cm`, side: 'left', bulge: 18 },
          { from: 2, to: 3, label: `${c} cm`, side: 'bottom', bulge: 18 },
          { from: 0, to: 3, label: `${d} cm`, side: 'right', bulge: 18 },
          { from: 0, to: 2, label: `${diag} cm`, side: 'right', bulge: 12 }
        ];
        const askDiag = R.int(0, 2) !== 0;
        if (askDiag) {
          p1 = pts[0]; p2 = pts[2]; ans = diag; curveLen = a + b;
        } else {
          p1 = pts[0]; p2 = pts[3]; ans = d; curveLen = diag + c;
        }
      } else {
        vertices = [
          { x: 105, y: 158, label: pts[0], labelDeg: 215 },
          { x: 245, y: 134, label: pts[1], labelDeg: 0 },
          { x: 212, y: 46, label: pts[2], labelDeg: 65 },
          { x: 114, y: 94, label: pts[3], labelDeg: 145 }
        ];
        segments = [{ from: 1, to: 3 }];
        dimensions = [
          { from: 0, to: 3, label: `${a} cm`, side: 'left', bulge: 18 },
          { from: 3, to: 2, label: `${b} cm`, side: 'top', bulge: 20 },
          { from: 2, to: 1, label: `${c} cm`, side: 'right', bulge: 18 },
          { from: 0, to: 1, label: `${d} cm`, side: 'bottom', bulge: 22 },
          { from: 3, to: 1, label: `${diag} cm`, side: 'top', bulge: 11 }
        ];
        p1 = pts[3]; p2 = pts[1]; ans = diag; curveLen = b + c;
      }
      const question = `다음 그림에서 두 점 ${p1}, ${p2} 사이의 거리를 구하세요. (단, 단위는 cm)`;
      const solution = `두 점 ${p1}, ${p2} 사이의 거리는 두 점을 잇는 선분 중 가장 짧은 선분 ${p1}${p2}의 길이이므로 $${ans}$ cm이다.`;
      return {
        question,
        figure: {
          tool: 'point_line_plane',
          input: { mode: 'polygon', vertices, segments, dimensions }
        },
        answer: ans,
        solution
      };
    }
  });
  ;
  T.push({
    id: 'basic07',
    gen(R) {
      const names = R.pick([
        ['A', 'M', 'N', 'B'],
        ['P', 'M', 'N', 'Q'],
        ['A', 'P', 'Q', 'B']
      ]);
      const [A, M, N, B] = names;
      const mode = R.int(0, 3);
      const u = R.int(2, 12);
      let points, dimensions, question, ans, solution;
      if (mode === 0) {
        points = [
          { label: A, pos: 0 },
          { label: M, pos: 2 },
          { label: N, pos: 3 },
          { label: B, pos: 4 }
        ];
        const sub = R.int(0, 2);
        if (sub === 0) {
          const total = 4 * u;
          const askAN = R.int(0, 1) === 0;
          ans = askAN ? 3 * u : u;
          const target = askAN ? `${A}${N}` : `${M}${N}`;
          dimensions = [{ from: A, to: B, label: `${total} cm`, side: 'top', bulge: 26 }];
          question = `다음 그림에서 점 ${M}${H.josa(M, '은는')} 선분 ${A}${B}의 중점이고 점 ${N}${H.josa(N, '은는')} 선분 ${M}${B}의 중점입니다. 선분 ${A}${B}의 길이가 $${total}$ cm일 때, 선분 ${target}의 길이를 구하세요. (단, 단위는 cm)`;
          solution = `선분 ${M}${B}의 길이는 $\\frac{1}{2} \\times ${total} = ${2 * u}$ cm이고, 선분 ${M}${N}의 길이는 $\\frac{1}{2} \\times ${2 * u} = ${u}$ cm이므로 선분 ${target}의 길이는 $${ans}$ cm이다.`;
        } else if (sub === 1) {
          ans = 4 * u;
          dimensions = [{ from: M, to: N, label: `${u} cm`, side: 'bottom', bulge: 16 }];
          question = `다음 그림에서 두 점 ${M}, ${N}${H.josa(N, '은는')} 각각 선분 ${A}${B}, 선분 ${M}${B}의 중점입니다. 선분 ${M}${N}의 길이가 $${u}$ cm일 때, 선분 ${A}${B}의 길이를 구하세요. (단, 단위는 cm)`;
          solution = `선분 ${M}${B}의 길이는 $2 \\times ${u} = ${2 * u}$ cm이고, 선분 ${A}${B}의 길이는 $2 \\times ${2 * u} = ${ans}$ cm이다.`;
        } else {
          ans = 3 * u;
          dimensions = [{ from: N, to: B, label: `${u} cm`, side: 'top', bulge: 16 }];
          question = `다음 그림에서 점 ${M}${H.josa(M, '은는')} 선분 ${A}${B}의 중점이고 점 ${N}${H.josa(N, '은는')} 선분 ${M}${B}의 중점입니다. 선분 ${N}${B}의 길이가 $${u}$ cm일 때, 선분 ${A}${N}의 길이를 구하세요. (단, 단위는 cm)`;
          solution = `선분 ${M}${N}의 길이는 $${u}$ cm이고 선분 ${A}${M}의 길이는 $${2 * u}$ cm이므로 선분 ${A}${N}의 길이는 $${2 * u} + ${u} = ${ans}$ cm이다.`;
        }
      } else if (mode === 1) {
        points = [
          { label: A, pos: 0 },
          { label: N, pos: 1 },
          { label: M, pos: 2 },
          { label: B, pos: 4 }
        ];
        const askNB = R.int(0, 1) === 0;
        ans = askNB ? 3 * u : 4 * u;
        const target = askNB ? `${N}${B}` : `${A}${B}`;
        dimensions = [{ from: N, to: M, label: `${u} cm`, side: 'top', bulge: 16 }];
        question = `다음 그림에서 점 ${M}${H.josa(M, '은는')} 선분 ${A}${B}의 중점이고 점 ${N}${H.josa(N, '은는')} 선분 ${A}${M}의 중점입니다. 선분 ${N}${M}의 길이가 $${u}$ cm일 때, 선분 ${target}의 길이를 구하세요. (단, 단위는 cm)`;
        solution = `선분 ${A}${M}의 길이는 $2 \\times ${u} = ${2 * u}$ cm이고 선분 ${M}${B}의 길이도 $${2 * u}$ cm이므로 선분 ${target}의 길이는 $${ans}$ cm이다.`;
      } else {
        points = [
          { label: A, pos: 0 },
          { label: M, pos: 1 },
          { label: N, pos: 2 },
          { label: B, pos: 3 }
        ];
        const givenTwo = R.int(0, 1) === 0;
        if (givenTwo) {
          const g = 2 * u;
          ans = 3 * u;
          dimensions = [{ from: M, to: B, label: `${g} cm`, side: 'top', bulge: 20 }];
          question = `다음 그림에서 두 점 ${M}, ${N}${H.josa(N, '이가')} 선분 ${A}${B}의 삼등분점이고 선분 ${M}${B}의 길이가 $${g}$ cm일 때, 선분 ${A}${B}의 길이를 구하세요. (단, 단위는 cm)`;
          solution = `두 점 ${M}, ${N}${H.josa(N, '이가')} 선분 ${A}${B}의 삼등분점이므로 선분 ${A}${M}의 길이는 $\\frac{1}{2} \\times ${g} = ${u}$ cm이고, 선분 ${A}${B}의 길이는 $3 \\times ${u} = ${ans}$ cm이다.`;
        } else {
          ans = 3 * u;
          dimensions = [{ from: M, to: N, label: `${u} cm`, side: 'top', bulge: 16 }];
          question = `다음 그림에서 두 점 ${M}, ${N}${H.josa(N, '이가')} 선분 ${A}${B}의 삼등분점이고 선분 ${M}${N}의 길이가 $${u}$ cm일 때, 선분 ${A}${B}의 길이를 구하세요. (단, 단위는 cm)`;
          solution = `선분 ${A}${M}, 선분 ${M}${N}, 선분 ${N}${B}의 길이가 모두 $${u}$ cm로 같으므로 선분 ${A}${B}의 길이는 $3 \\times ${u} = ${ans}$ cm이다.`;
        }
      }
      return {
        question,
        figure: { tool: 'collinear_segments', input: { kind: 'segment', points, dimensions } },
        answer: ans,
        solution
      };
    }
  });
  T.push({
    id: 'basic08',
    gen(R) {
      const names = R.pick([
        ['A', 'M', 'C', 'N', 'B'],
        ['A', 'M', 'B', 'N', 'C'],
        ['A', 'P', 'C', 'Q', 'B'],
        ['A', 'M', 'P', 'N', 'B']
      ]);
      const [A, M, C, N, B] = names;
      const mode = R.int(0, 3);
      let points, dimensions, question, ans, solution;
      if (mode === 0) {
        const p1 = R.int(2, 6);
        const p2 = R.int(2, 6);
        const half = R.int(5, 20);
        const total = 2 * half;
        ans = half;
        points = [
          { label: A, pos: 0 },
          { label: M, pos: p1 },
          { label: C, pos: 2 * p1 },
          { label: N, pos: 2 * p1 + p2 },
          { label: B, pos: 2 * (p1 + p2) }
        ];
        dimensions = [{ from: A, to: B, label: `${total} cm`, side: 'top', bulge: 26 }];
        question = `다음 그림에서 두 점 ${M}, ${N}${H.josa(N, '은는')} 각각 선분 ${A}${C}, 선분 ${C}${B}의 중점입니다. 선분 ${A}${B}의 길이가 $${total}$ cm일 때, 선분 ${M}${N}의 길이를 구하세요. (단, 단위는 cm)`;
        solution = `(선분 ${M}${N}) $=$ (선분 ${M}${C}) $+$ (선분 ${C}${N}) $= \\frac{1}{2} \\times$ (선분 ${A}${B}) $= \\frac{1}{2} \\times ${total} = ${ans}$ cm이다.`;
      } else if (mode === 1) {
        const p1 = R.int(2, 6);
        const p2 = R.int(2, 6);
        const half = R.int(5, 20);
        ans = 2 * half;
        points = [
          { label: A, pos: 0 },
          { label: M, pos: p1 },
          { label: C, pos: 2 * p1 },
          { label: N, pos: 2 * p1 + p2 },
          { label: B, pos: 2 * (p1 + p2) }
        ];
        dimensions = [{ from: M, to: N, label: `${half} cm`, side: 'top', bulge: 22 }];
        question = `다음 그림에서 두 점 ${M}, ${N}${H.josa(N, '은는')} 각각 선분 ${A}${C}, 선분 ${C}${B}의 중점입니다. 선분 ${M}${N}의 길이가 $${half}$ cm일 때, 선분 ${A}${B}의 길이를 구하세요. (단, 단위는 cm)`;
        solution = `선분 ${A}${B}의 길이는 선분 ${M}${N}의 길이의 $2$배이므로 $2 \\times ${half} = ${ans}$ cm이다.`;
      } else if (mode === 2) {
        const half = R.int(5, 18);
        ans = 2 * half;
        points = [
          { label: 'A', pos: 0 },
          { label: 'P', pos: 2 },
          { label: 'Q', pos: 4 },
          { label: 'R', pos: 7 },
          { label: 'B', pos: 10 }
        ];
        dimensions = [{ from: 'P', to: 'R', label: `${half} cm`, side: 'top', bulge: 22 }];
        question = `다음 그림과 같이 선분 AB 위의 세 점 P, Q, R에 대하여 (선분 AP) $=$ (선분 PQ), (선분 QR) $=$ (선분 RB)입니다. 선분 PR의 길이가 $${half}$ cm일 때, 선분 AB의 길이를 구하세요. (단, 단위는 cm)`;
        solution = `(선분 AB) $= 2 \\times$ ((선분 PQ) $+$ (선분 QR)) $= 2 \\times$ (선분 PR) $= 2 \\times ${half} = ${ans}$ cm이다.`;
      } else {
        const k = R.pick([2, 3, 4]);
        const u = R.int(2, 6);
        const mn = (k + 1) * u;
        const askCB = R.int(0, 1) === 0;
        ans = askCB ? 2 * k * u : 2 * u;
        const target = askCB ? `${C}${B}` : `${A}${C}`;
        points = [
          { label: A, pos: 0 },
          { label: M, pos: 1 },
          { label: C, pos: 2 },
          { label: N, pos: 2 + k },
          { label: B, pos: 2 + 2 * k }
        ];
        dimensions = [{ from: M, to: N, label: `${mn} cm`, side: 'top', bulge: 22 }];
        question = `다음 그림에서 두 점 ${M}, ${N}${H.josa(N, '은는')} 각각 선분 ${A}${C}${H.josa(C, '과와')} 선분 ${C}${B}의 중점이고, (선분 ${A}${C}) $= \\frac{1}{${k}} \\times$ (선분 ${C}${B}), (선분 ${M}${N}) $= ${mn}$ cm일 때, 선분 ${target}의 길이를 구하세요. (단, 단위는 cm)`;
        solution = `선분 ${A}${B}의 길이는 $2 \\times ${mn} = ${2 * mn}$ cm이고 선분 ${A}${C}${H.josa(C, '과와')} 선분 ${C}${B}의 길이의 비가 $1 : ${k}$이므로 선분 ${target}의 길이는 $${ans}$ cm이다.`;
      }
      return {
        question,
        figure: { tool: 'collinear_segments', input: { kind: 'segment', points, dimensions } },
        answer: ans,
        solution
      };
    }
  });
  T.push({
    id: 'basic09',
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const askKind = R.pick(['예각', '둔각']);
        const acutes = [15, 25, 30, 35, 45, 50, 60, 65, 75, 80, 85];
        const obtuses = [95, 100, 105, 110, 115, 120, 130, 135, 145, 150, 165];
        let correct, wrongs;
        if (askKind === '예각') {
          correct = `$${R.pick(acutes)}^{\\circ}$`;
          wrongs = [`$90^{\\circ}$`, `$180^{\\circ}$`, ...R.sample(obtuses, 3).map(v => `$${v}^{\\circ}$`)];
        } else {
          correct = `$${R.pick(obtuses)}^{\\circ}$`;
          wrongs = [`$90^{\\circ}$`, `$180^{\\circ}$`, ...R.sample(acutes, 3).map(v => `$${v}^{\\circ}$`)];
        }
        const ch = H.choices(R, correct, wrongs);
        const desc = askKind === '예각' ? '$0^{\\circ}$보다 크고 $90^{\\circ}$보다 작은 각' : '$90^{\\circ}$보다 크고 $180^{\\circ}$보다 작은 각';
        return {
          question: `다음 중 ${askKind}인 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${askKind}은 ${desc}이므로 ${correct}이다.`
        };
      } else {
        const degC = R.int(115, 155);
        const pts = R.pick([
          ['A', 'O', 'B', 'C', 'D'],
          ['P', 'O', 'Q', 'R', 'S']
        ]);
        const [A, O, B, C, D] = pts;
        const items = [
          { name: `각 ${A}${O}${C}`, kind: '예각', reason: `$0^{\\circ}$보다 크고 $90^{\\circ}$보다 작으므로` },
          { name: `각 ${C}${O}${D}`, kind: '예각', reason: `$0^{\\circ}$보다 크고 $90^{\\circ}$보다 작으므로` },
          { name: `각 ${D}${O}${B}`, kind: '직각', reason: `크기가 $90^{\\circ}$이므로` },
          { name: `각 ${A}${O}${D}`, kind: '직각', reason: `크기가 $90^{\\circ}$이므로` },
          { name: `각 ${C}${O}${B}`, kind: '둔각', reason: `$90^{\\circ}$보다 크고 $180^{\\circ}$보다 작으므로` },
          { name: `각 ${A}${O}${B}`, kind: '평각', reason: `크기가 $180^{\\circ}$이므로` }
        ];
        const picked = R.pick(items);
        const allKinds = ['예각', '직각', '둔각', '평각', '맞꼭지각'];
        const ch = H.choices(R, picked.kind, allKinds.filter(k => k !== picked.kind));
        return {
          question: `다음 그림에서 ${picked.name}${H.josa(picked.name.slice(-1), '은는')} 어느 각인지 고르세요.`,
          figure: {
            tool: 'rays_on_angle',
            input: {
              baseType: 'straight',
              baseLine: { leftLabel: A, vertexLabel: O, rightLabel: B },
              rays: [{ deg: degC, label: C }, { deg: 90, label: D }],
              sectors: [{ fromDeg: 0, toDeg: 90, rightAngle: true, size: 10 }]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `그림에서 ${picked.name}${H.josa(picked.name.slice(-1), '은는')} ${picked.reason} ${picked.kind}이다.`
        };
      }
    }
  });
  ;
  T.push({
    id: 'basic11',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const known = R.int(15, 75);
        const ans = 90 - known;
        const swap = R.int(0, 1) === 0;
        const rayDeg = swap ? known : ans;
        const s1Label = swap ? `${known}°` : 'x°';
        const s2Label = swap ? 'x°' : `${known}°`;
        return {
          question: `다음 그림에서 $x$의 값을 구하세요.`,
          figure: {
            tool: 'rays_on_angle',
            input: {
              baseType: 'right',
              rays: [{ deg: rayDeg }],
              sectors: [
                { fromDeg: 0, toDeg: 90, rightAngle: true, size: 11 },
                { fromDeg: 0, toDeg: rayDeg, label: s1Label, arcRadius: 19 },
                { fromDeg: rayDeg, toDeg: 90, label: s2Label, arcRadius: 21 }
              ]
            }
          },
          answer: ans,
          solution: `직각의 크기는 $90^{\\circ}$이므로 $${known} + x = 90$에서 $x = ${ans}$이다.`
        };
      } else if (mode === 1) {
        const a = R.pick([1, 2, 3]);
        const b = R.pick([1, 2]);
        const x = R.int(15, Math.floor(80 / (a + b)));
        const c = 90 - (a + b) * x;
        const deg1 = Math.max(22, Math.min(68, b * x));
        const expr1 = b === 1 ? 'x°' : `${b}x°`;
        const expr2 = `${a === 1 ? 'x' : a + 'x'}° ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)}°`;
        const tex1 = b === 1 ? 'x' : `${b}x`;
        const tex2 = H.poly([[a, 'x'], [c, '']]);
        return {
          question: `다음 그림에서 두 각의 크기가 각각 $(${tex1})^{\\circ}$, $(${tex2})^{\\circ}$일 때, $x$의 값을 구하세요.`,
          figure: {
            tool: 'rays_on_angle',
            input: {
              baseType: 'right',
              rays: [{ deg: deg1 }],
              sectors: [
                { fromDeg: 0, toDeg: 90, rightAngle: true, size: 11 },
                { fromDeg: 0, toDeg: deg1, label: expr1, arcRadius: 19 },
                { fromDeg: deg1, toDeg: 90, label: expr2, arcRadius: 22, forceArrow: true }
              ]
            }
          },
          answer: x,
          solution: `직각의 크기는 $90^{\\circ}$이므로 $(${tex1}) + (${tex2}) = 90$에서 $${a + b}x = ${90 - c}$, $x = ${x}$이다.`
        };
      } else {
        const a = R.pick([2, 3, 4]);
        const b = R.pick([1, 2, 3]);
        const x = R.int(12, Math.floor(80 / (a + b)));
        const c = 90 - (a + b) * x;
        const angBOC = b * x;
        const angAOB = 90 - angBOC;
        const askBOC = R.int(0, 1) === 0;
        const ans = askBOC ? angBOC : angAOB;
        const target = askBOC ? 'BOC' : 'AOB';
        const deg1 = Math.max(22, Math.min(68, angBOC));
        const expr1 = b === 1 ? 'x°' : `${b}x°`;
        const expr2 = `${a}x° ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)}°`;
        const tex1 = b === 1 ? 'x' : `${b}x`;
        const tex2 = H.poly([[a, 'x'], [c, '']]);
        return {
          question: `다음 그림에서 각 AOB $= (${tex2})^{\\circ}$, 각 BOC $= (${tex1})^{\\circ}$일 때, 각 ${target}의 크기는 몇 도인지 구하세요.`,
          figure: {
            tool: 'rays_on_angle',
            input: {
              baseType: 'right',
              baseLine: { topLabel: 'A', vertexLabel: 'O', rightLabel: 'C' },
              rays: [{ deg: deg1, label: 'B' }],
              sectors: [
                { fromDeg: 0, toDeg: 90, rightAngle: true, size: 11 },
                { fromDeg: 0, toDeg: deg1, label: expr1, arcRadius: 19 },
                { fromDeg: deg1, toDeg: 90, label: expr2, arcRadius: 22, forceArrow: true }
              ]
            }
          },
          answer: ans,
          solution: `$(${tex2}) + (${tex1}) = 90$에서 $${a + b}x = ${90 - c}$, $x = ${x}$이므로 각 ${target}의 크기는 $${ans}^{\\circ}$이다.`
        };
      }
    }
  });
  T.push({
    id: 'basic12',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const known = R.int(35, 145);
        const ans = 180 - known;
        const swap = R.int(0, 1) === 0;
        const deg = swap ? known : ans;
        const l1 = swap ? `${known}°` : 'x°';
        const l2 = swap ? 'x°' : `${known}°`;
        return {
          question: `다음 그림에서 $x$의 값을 구하세요.`,
          figure: {
            tool: 'rays_on_angle',
            input: {
              baseType: 'straight',
              baseLine: { leftLabel: 'A', vertexLabel: 'O', rightLabel: 'B' },
              rays: [{ deg, label: 'C' }],
              sectors: [
                { fromDeg: 0, toDeg: deg, label: l1, arcRadius: 18 },
                { fromDeg: deg, toDeg: 180, label: l2, arcRadius: 18 }
              ]
            }
          },
          answer: ans,
          solution: `평각의 크기는 $180^{\\circ}$이므로 $${known} + x = 180$에서 $x = ${ans}$이다.`
        };
      } else if (mode === 1) {
        const a1 = R.int(25, 65);
        const ans = 90 - a1;
        const d1 = a1;
        const d2 = a1 + 90;
        return {
          question: `다음 그림에서 $x$의 값을 구하세요.`,
          figure: {
            tool: 'rays_on_angle',
            input: {
              baseType: 'straight',
              rays: [{ deg: d1 }, { deg: d2 }],
              sectors: [
                { fromDeg: 0, toDeg: d1, label: `${a1}°`, arcRadius: 18 },
                { fromDeg: d1, toDeg: d2, rightAngle: true, size: 10 },
                { fromDeg: d2, toDeg: 180, label: 'x°', arcRadius: 18 }
              ]
            }
          },
          answer: ans,
          solution: `평각의 크기는 $180^{\\circ}$이므로 $${a1} + 90 + x = 180$에서 $x = ${ans}$이다.`
        };
      } else if (mode === 2) {
        const a = R.pick([1, 2, 3]);
        const x = R.int(18, 42);
        const k1 = R.int(35, 75);
        const c = 180 - k1 - (a + 1) * x;
        const ang1 = x;
        const ang2 = k1;
        const ang3 = 180 - ang1 - ang2;
        const d1 = Math.max(25, Math.min(75, ang3));
        const d2 = Math.max(d1 + 25, Math.min(155, d1 + ang1));
        const tex3 = H.poly([[a, 'x'], [c, '']]);
        const lbl3 = `${a === 1 ? 'x' : a + 'x'}° ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)}°`;
        return {
          question: `다음 그림에서 세 각의 크기가 각각 $x^{\\circ}$, $${k1}^{\\circ}$, $(${tex3})^{\\circ}$일 때, $x$의 값을 구하세요.`,
          figure: {
            tool: 'rays_on_angle',
            input: {
              baseType: 'straight',
              rays: [{ deg: d1 }, { deg: d2 }],
              sectors: [
                { fromDeg: 0, toDeg: d1, label: lbl3, arcRadius: 20, forceArrow: true },
                { fromDeg: d1, toDeg: d2, label: 'x°', arcRadius: 17 },
                { fromDeg: d2, toDeg: 180, label: `${k1}°`, arcRadius: 18 }
              ]
            }
          },
          answer: x,
          solution: `평각의 크기는 $180^{\\circ}$이므로 $x + ${k1} + (${tex3}) = 180$에서 $${a + 1}x = ${180 - k1 - c}$, $x = ${x}$이다.`
        };
      } else {
        const a = R.pick([2, 3]);
        const b = R.pick([3, 4]);
        const d = R.pick([4, 5, 6]);
        const x = R.int(12, Math.floor(170 / (a + b + d)));
        const c = 180 - (a + b + d) * x;
        const ang1 = a * x;
        const ang2 = b * x;
        const ang3 = d * x + c;
        const d1 = Math.max(30, Math.min(85, ang3));
        const d2 = Math.max(d1 + 30, Math.min(150, d1 + ang2));
        const tex3 = H.poly([[d, 'x'], [c, '']]);
        const lbl3 = `${d}x° ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)}°`;
        return {
          question: `다음 그림에서 각 AOB $= (${a}x)^{\\circ}$, 각 BOC $= (${b}x)^{\\circ}$, 각 COD $= (${tex3})^{\\circ}$일 때, 각 BOC의 크기는 몇 도인지 구하세요.`,
          figure: {
            tool: 'rays_on_angle',
            input: {
              baseType: 'straight',
              baseLine: { leftLabel: 'A', vertexLabel: 'O', rightLabel: 'D' },
              rays: [{ deg: d2, label: 'B' }, { deg: d1, label: 'C' }],
              sectors: [
                { fromDeg: d2, toDeg: 180, label: `${a}x°`, arcRadius: 18 },
                { fromDeg: d1, toDeg: d2, label: `${b}x°`, arcRadius: 18 },
                { fromDeg: 0, toDeg: d1, label: lbl3, arcRadius: 20, forceArrow: true }
              ]
            }
          },
          answer: ang2,
          solution: `평각의 크기는 $180^{\\circ}$이므로 $${a}x + ${b}x + (${tex3}) = 180$에서 $${a + b + d}x = ${180 - c}$, $x = ${x}$이고 각 BOC의 크기는 $${b} \\times ${x} = ${ang2}^{\\circ}$이다.`
        };
      }
    }
  });
  ;
  ;
  ;
  T.push({
    id: 'basic15',
    gen(R) {
      const n = R.pick([3, 4]);
      const pts = R.pick([
        ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
        ['P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W']
      ]);
      const lines = [];
      for (let i = 0; i < n; i++) {
        lines.push({
          deg: Math.round((180 * i) / n + R.int(-8, 8)),
          p1: pts[i],
          p2: pts[i + n]
        });
      }
      const ends = [];
      for (let i = 0; i < n; i++) ends.push(pts[i]);
      for (let i = 0; i < n; i++) ends.push(pts[i + n]);
      const i1 = R.int(0, 2 * n - 1);
      const step = R.int(1, n - 1);
      const i2 = (i1 + step) % (2 * n);
      const o1 = (i1 + n) % (2 * n);
      const o2 = (i2 + n) % (2 * n);
      const qAng = `각 ${ends[i1]}O${ends[i2]}`;
      const correct = `각 ${ends[o1]}O${ends[o2]}`;
      const wrongs = [];
      for (let a = 0; a < 2 * n; a++) {
        for (let b = a + 1; b < 2 * n; b++) {
          if ((b - a) !== n) {
            const cand = `각 ${ends[a]}O${ends[b]}`;
            const isSame = (a === o1 && b === o2) || (a === o2 && b === o1) || (a === i1 && b === i2) || (a === i2 && b === i1);
            if (!isSame) wrongs.push(cand);
          }
        }
      }
      const ch = H.choices(R, correct, wrongs);
      const countKor = n === 3 ? '세' : '네';
      return {
        question: `다음 그림과 같이 ${countKor} 직선이 한 점 O에서 만날 때, ${qAng}의 맞꼭지각을 고르세요.`,
        figure: {
          tool: 'intersecting_lines',
          input: { lines, centerLabel: 'O', centerLabelDeg: -90 }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `점 O를 꼭짓점으로 하고 ${qAng}을 이루는 두 반직선의 반대 방향 반직선이 이루는 맞꼭지각은 ${correct}이다.`
      };
    }
  });
  T.push({
    id: 'basic16',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const a = R.pick([1, 2, 3, 4]);
        const x = R.int(15, 40);
        const deg = R.int(55, 135);
        const b = deg - a * x;
        const tex = H.poly([[a, 'x'], [b, '']]);
        const lbl = `${a === 1 ? 'x' : a + 'x'}° ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}°`;
        const half = Math.round(deg / 2);
        return {
          question: `다음 그림과 같이 두 직선이 한 점에서 만날 때, 맞꼭지각의 크기가 각각 $${deg}^{\\circ}$, $(${tex})^{\\circ}$입니다. $x$의 값을 구하세요.`,
          figure: {
            tool: 'intersecting_lines',
            input: {
              lines: [{ deg: -half }, { deg: half }],
              sectors: [
                { fromDeg: -half, toDeg: half, label: `${deg}°`, arcRadius: 18 },
                { fromDeg: 180 - half, toDeg: 180 + half, label: lbl, arcRadius: 20, forceArrow: true }
              ]
            }
          },
          answer: x,
          solution: `맞꼭지각의 크기는 서로 같으므로 $${tex} = ${deg}$에서 $${a === 1 ? 'x' : a + 'x'} = ${deg - b}$, $x = ${x}$이다.`
        };
      } else if (mode === 1) {
        const a = R.pick([1, 2]);
        const c = R.pick([3, 4]);
        const x = R.int(15, 35);
        const ang = R.int(60, 120);
        const b = ang - a * x;
        const d = ang - c * x;
        const tex1 = H.poly([[a, 'x'], [b, '']]);
        const tex2 = H.poly([[c, 'x'], [d, '']]);
        const lbl1 = `${a === 1 ? 'x' : a + 'x'}° ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}°`;
        const lbl2 = `${c}x° ${d >= 0 ? '+ ' + d : '- ' + Math.abs(d)}°`;
        const half = Math.round(ang / 2);
        return {
          question: `다음 그림에서 두 맞꼭지각의 크기가 각각 $(${tex1})^{\\circ}$, $(${tex2})^{\\circ}$일 때, $x$의 값을 구하세요.`,
          figure: {
            tool: 'intersecting_lines',
            input: {
              lines: [{ deg: -half }, { deg: half }],
              sectors: [
                { fromDeg: -half, toDeg: half, label: lbl1, arcRadius: 20, forceArrow: true },
                { fromDeg: 180 - half, toDeg: 180 + half, label: lbl2, arcRadius: 20, forceArrow: true }
              ]
            }
          },
          answer: x,
          solution: `맞꼭지각의 크기는 서로 같으므로 $${tex1} = ${tex2}$에서 $${c - a}x = ${b - d}$, $x = ${x}$이다.`
        };
      } else {
        const x = R.int(20, 45);
        const z = R.int(65, 95);
        const y = 180 - x - z;
        const askDiff = y > x && R.int(0, 1) === 0;
        const ans = askDiff ? y - x : x + y;
        const expr = askDiff ? 'y - x' : 'x + y';
        return {
          question: `다음 그림과 같이 세 직선이 한 점에서 만날 때, $${expr}$의 값을 구하세요.`,
          figure: {
            tool: 'intersecting_lines',
            input: {
              lines: [{ deg: 0 }, { deg: x }, { deg: x + y }],
              sectors: [
                { fromDeg: 180, toDeg: 180 + x, label: 'x°', arcRadius: 19 },
                { fromDeg: x, toDeg: x + y, label: 'y°', arcRadius: 18 },
                { fromDeg: 0, toDeg: x, label: `${x}°`, arcRadius: 19 },
                { fromDeg: 180 + x + y, toDeg: 360, label: `${z}°`, arcRadius: 17 }
              ]
            }
          },
          answer: ans,
          solution: `맞꼭지각의 성질에 의하여 $x = ${x}$이고, 평각의 크기는 $180^{\\circ}$이므로 $${x} + y + ${z} = 180$에서 $y = ${y}$이다. 따라서 $${expr} = ${ans}$이다.`
        };
      }
    }
  });
  ;
  ;
  T.push({
    id: 'basic19',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const g = R.int(22, 68);
        const ans = 90 - g;
        return {
          question: `다음 그림과 같이 세 직선이 한 점에서 만날 때, $x$의 값을 구하세요.`,
          figure: {
            tool: 'intersecting_lines',
            input: {
              lines: [{ deg: 0 }, { deg: 90 }, { deg: 180 - g }],
              sectors: [
                { fromDeg: 0, toDeg: 90, rightAngle: true, size: 10 },
                { fromDeg: 180 - g, toDeg: 180, label: `${g}°`, arcRadius: 19 },
                { fromDeg: 270, toDeg: 360 - g, label: 'x°', arcRadius: 19 }
              ]
            }
          },
          answer: ans,
          solution: `맞꼭지각의 크기는 같으므로 $90^{\\circ} = ${g}^{\\circ} + x^{\\circ}$에서 $x = ${ans}$이다.`
        };
      } else if (mode === 1) {
        const a1 = R.int(35, 70);
        const a2 = R.int(40, 75);
        const ans = 180 - a1 - a2;
        const d1 = a2;
        const d2 = 180 - a1;
        return {
          question: `다음 그림과 같이 세 직선이 한 점에서 만날 때, $x$의 값을 구하세요.`,
          figure: {
            tool: 'intersecting_lines',
            input: {
              lines: [{ deg: 0 }, { deg: d1 }, { deg: d2 }],
              sectors: [
                { fromDeg: 0, toDeg: d1, label: `${a2}°`, arcRadius: 18 },
                { fromDeg: d2, toDeg: 180, label: `${a1}°`, arcRadius: 18 },
                { fromDeg: 180 + d1, toDeg: 180 + d2, label: 'x°', arcRadius: 18 }
              ]
            }
          },
          answer: ans,
          solution: `맞꼭지각의 성질과 평각의 크기가 $180^{\\circ}$임을 이용하면 $${a1} + x + ${a2} = 180$에서 $x = ${ans}$이다.`
        };
      } else {
        const k1 = R.pick([1, 2]);
        const k2 = R.pick([2, 3]);
        const k3 = R.pick([3, 4]);
        const x = R.int(12, Math.floor(155 / (k1 + k2 + k3)));
        const c1 = R.int(10, 30);
        const c3 = 180 - (k1 + k2 + k3) * x - c1;
        const ang1 = k1 * x + c1;
        const ang2 = k2 * x;
        const d1 = Math.max(30, Math.min(80, ang2));
        const d2 = Math.max(d1 + 35, Math.min(150, 180 - ang1));
        const tex1 = H.poly([[k1, 'x'], [c1, '']]);
        const tex2 = `${k2}x`;
        const tex3 = H.poly([[k3, 'x'], [c3, '']]);
        const lbl1 = `${k1 === 1 ? 'x' : k1 + 'x'}° + ${c1}°`;
        const lbl2 = `${k2}x°`;
        const lbl3 = `${k3}x° ${c3 >= 0 ? '+ ' + c3 : '- ' + Math.abs(c3)}°`;
        return {
          question: `다음 그림과 같이 세 직선이 한 점에서 만날 때, 세 각의 크기가 각각 $(${tex1})^{\\circ}$, $(${tex2})^{\\circ}$, $(${tex3})^{\\circ}$입니다. $x$의 값을 구하세요.`,
          figure: {
            tool: 'intersecting_lines',
            input: {
              lines: [{ deg: 0 }, { deg: d1 }, { deg: d2 }],
              sectors: [
                { fromDeg: d2, toDeg: 180, label: lbl1, arcRadius: 20, forceArrow: true },
                { fromDeg: 180, toDeg: 180 + d1, label: lbl2, arcRadius: 18 },
                { fromDeg: 180 + d1, toDeg: 180 + d2, label: lbl3, arcRadius: 20, forceArrow: true }
              ]
            }
          },
          answer: x,
          solution: `맞꼭지각의 성질과 평각의 크기가 $180^{\\circ}$임을 이용하면 $(${tex1}) + ${tex2} + (${tex3}) = 180$에서 $${k1 + k2 + k3}x = ${180 - c1 - c3}$, $x = ${x}$이다.`
        };
      }
    }
  });
  ;
  return {
    unit: 'm1_basic',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));
})(FIX);
})(REGISTER, H);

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


  T.push({
    id: 'h9basic02',
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const triples = [
          [6, 10, 8], [8, 17, 15], [9, 15, 12], [12, 20, 16],
          [15, 25, 20], [5, 13, 12], [7, 25, 24], [10, 26, 24]
        ];
        const [aLen, s1, h] = R.pick(triples);
        const s2 = s1 + R.int(2, 7);
        const pts = R.pick([
          ['P', 'A', 'H', 'B'],
          ['A', 'B', 'H', 'C'],
          ['Q', 'C', 'H', 'D'],
          ['P', 'B', 'H', 'C']
        ]);
        const [P, A, H_pt, B] = pts;
        const vertices = [
          { x: 165, y: 42, label: P, labelDeg: 90 },
          { x: 58, y: 158, label: A, labelDeg: 180 },
          { x: 165, y: 158, label: H_pt, labelDeg: -50 },
          { x: 272, y: 158, label: B, labelDeg: 0 }
        ];
        const segments = [
          { from: 0, to: 1 },
          { from: 0, to: 2 },
          { from: 0, to: 3 },
          { from: 1, to: 3 }
        ];
        const rightAngles = [{ vx: 165, vy: 158, deg1: 0, deg2: -90 }];
        const dimensions = [
          { from: 0, to: 1, label: `${s1} cm`, side: 'left', bulge: 26 },
          { from: 1, to: 2, label: `${aLen} cm`, side: 'bottom', bulge: 26 },
          { from: 0, to: 3, label: `${s2} cm`, side: 'right', bulge: 26 }
        ];
        const askVar = R.int(0, 1);
        if (askVar === 0) {
          return {
            question: `다음 그림에서 선분 $${P}${H_pt}$의 길이가 $${h}$ cm일 때, 점 ${H.m(P, '과와')} 직선 $${A}${B}$ 사이의 거리는 몇 cm인지 구하세요.`,
            figure: {
              tool: 'point_line_plane',
              input: { mode: 'polygon', vertices, edges: [], segments, rightAngles, dimensions }
            },
            answer: h,
            solution: `점 ${H.m(P, '과와')} 직선 $${A}${B}$ 사이의 거리는 점 $${P}$에서 직선 $${A}${B}$에 내린 수선의 발 $${H_pt}$까지의 선분 $${P}${H_pt}$의 길이이므로 $${h}$ cm이다.`
          };
        }
        return {
          question: `다음 그림에서 점 ${H.m(P, '과와')} 직선 $${A}${B}$ 사이의 거리가 $${h}$ cm일 때, 점 ${H.m(A, '과와')} 직선 $${P}${H_pt}$ 사이의 거리는 몇 cm인지 구하세요.`,
          figure: {
            tool: 'point_line_plane',
            input: { mode: 'polygon', vertices, edges: [], segments, rightAngles, dimensions }
          },
          answer: aLen,
          solution: `점 $${A}$에서 직선 $${P}${H_pt}$에 내린 수선의 발은 점 $${H_pt}$이므로 점 ${H.m(A, '과와')} 직선 $${P}${H_pt}$ 사이의 거리는 선분 $${A}${H_pt}$의 길이인 $${aLen}$ cm이다.`
        };
      } else {
        const triples = [
          [3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]
        ];
        const [d, h, s] = R.pick(triples);
        const topLen = R.int(3, 10);
        const botLen = topLen + d;
        const pts = R.pick([
          ['A', 'B', 'C', 'D'],
          ['P', 'Q', 'R', 'S'],
          ['E', 'F', 'G', 'H']
        ]);
        const [A, B, C, D] = pts;
        const vertices = [
          { x: 96, y: 54, label: A, labelDeg: 135 },
          { x: 96, y: 158, label: B, labelDeg: 225 },
          { x: 242, y: 158, label: C, labelDeg: -35 },
          { x: 186, y: 54, label: D, labelDeg: 45 }
        ];
        const rightAngles = [
          { index: 0, prevIdx: 1, nextIdx: 3 },
          { index: 1, prevIdx: 0, nextIdx: 2 }
        ];
        const dimensions = [
          { from: 0, to: 3, label: `${topLen} cm`, side: 'top', bulge: 22 },
          { from: 0, to: 1, label: `${h} cm`, side: 'left', bulge: 24 },
          { from: 1, to: 2, label: `${botLen} cm`, side: 'bottom', bulge: 24 },
          { from: 3, to: 2, label: `${s} cm`, side: 'right', bulge: 24 }
        ];
        const sub = R.int(0, 2);
        if (sub === 0) {
          return {
            question: `다음 그림과 같은 사다리꼴 $${A}${B}${C}${D}$에서 점 ${H.m(D, '과와')} 직선 $${A}${B}$ 사이의 거리는 몇 cm인지 구하세요.`,
            figure: {
              tool: 'point_line_plane',
              input: { mode: 'polygon', vertices, rightAngles, dimensions }
            },
            answer: topLen,
            solution: `점 $${D}$에서 직선 $${A}${B}$에 내린 수선의 발은 점 $${A}$이므로 구하는 거리는 선분 $${A}${D}$의 길이인 $${topLen}$ cm이다.`
          };
        } else if (sub === 1) {
          return {
            question: `다음 그림과 같은 사다리꼴 $${A}${B}${C}${D}$에서 점 ${H.m(C, '과와')} 직선 $${A}${B}$ 사이의 거리는 몇 cm인지 구하세요.`,
            figure: {
              tool: 'point_line_plane',
              input: { mode: 'polygon', vertices, rightAngles, dimensions }
            },
            answer: botLen,
            solution: `점 $${C}$에서 직선 $${A}${B}$에 내린 수선의 발은 점 $${B}$이므로 구하는 거리는 선분 $${B}${C}$의 길이인 $${botLen}$ cm이다.`
          };
        } else {
          const sumAns = h + topLen;
          return {
            question: `다음 그림과 같은 사다리꼴 $${A}${B}${C}${D}$에서 점 ${H.m(A, '과와')} 직선 $${B}${C}$ 사이의 거리를 $a$ cm, 점 ${H.m(D, '과와')} 직선 $${A}${B}$ 사이의 거리를 $b$ cm라 할 때, $a+b$의 값을 구하세요.`,
            figure: {
              tool: 'point_line_plane',
              input: { mode: 'polygon', vertices, rightAngles, dimensions }
            },
            answer: sumAns,
            solution: `점 ${H.m(A, '과와')} 직선 $${B}${C}$ 사이의 거리는 $\\overline{${A}${B}}=${h}$ cm이므로 $a=${h}$이고, 점 ${H.m(D, '과와')} 직선 $${A}${B}$ 사이의 거리는 $\\overline{${A}${D}}=${topLen}$ cm이므로 $b=${topLen}$이다. 따라서 $a+b=${sumAns}$이다.`
          };
        }
      }
    }
  });


  ;

  return {
    unit: 'm1_basic',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h9basic02"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

