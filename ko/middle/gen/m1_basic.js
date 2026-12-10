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


/*F1_LINKED*/;(function(R0,H){const keep=new Set(["f1_72_01_01_m1_f11a_u4_1_1_004", "f1_72_01_01_m1_f11a_u4_1_1_006", "f1_72_01_01_m1_f11a_u4_1_2_004", "f1_72_01_01_m1_f11a_u4_1_2_005", "f1_72_01_01_m1_f11a_u4_1_2_006", "f1_72_01_01_m1_f11a_u4_1_2_016", "f1_72_01_01_m1_f1b_u4_1_1_004", "f1_72_01_01_m1_f1b_u4_1_1_005", "f1_72_01_01_m1_f1b_u4_1_1_006", "f1_72_01_01_m1_f1b_u4_1_1_013", "f1_72_01_01_m1_f1b_u4_1_1_017", "f1_72_01_01_m1_f1b_u4_1_2_004", "f1_72_01_01_m1_f1b_u4_1_3_004", "f1_72_01_01_m1_f1b_u4_1_3_005", "f1_72_01_01_m1_f1b_u4_1_3_009", "f1_72_01_01_m1_f1c_u5_1_1_012", "f1_72_01_01_m1_f1c_u5_1_2_005", "f1_72_01_01_m1_f1c_u5_1_2_006", "f1_72_01_01_m1_f1c_u5_1_2_016", "f1_72_01_01_m1_f1c_u5_1_3_014", "f1_72_01_01_m1_f1d_u4_1_1_003", "f1_72_01_01_m1_f1d_u4_1_1_004", "f1_72_01_01_m1_f1d_u4_1_1_005", "f1_72_01_01_m1_f1d_u4_1_2_003", "f1_72_01_01_m1_f1d_u4_1_2_004", "f1_72_01_01_m1_f1e_u4_1_1_003", "f1_72_01_01_m1_f1e_u4_1_1_004", "f1_72_01_01_m1_f1e_u4_1_1_007", "f1_72_01_01_m1_f1e_u4_1_1_014", "f1_72_01_01_m1_f1e_u4_1_1_020", "f1_72_01_01_m1_f1e_u4_1_3_004", "f1_72_01_01_m1_f1e_u4_1_3_015", "f1_72_01_01_m1_f1f_u4_1_2_003", "f1_72_01_01_m1_f1f_u4_1_2_005", "f1_72_01_01_m1_f1f_u4_1_2_006", "f1_72_01_01_m1_f1f_u4_1_3_004", "f1_72_01_01_m1_f1f_u4_1_3_005", "f1_72_01_01_m1_f1f_u4_1_3_006", "f1_72_01_01_m1_f1f_u4_1_3_016", "f1_72_01_01_m1_f1g_u4_1_1_004", "f1_72_01_01_m1_f1g_u4_1_1_005", "f1_72_01_01_m1_f1g_u4_1_2_004", "f1_72_01_01_m1_f1g_u4_1_3_015", "f1_72_01_01_m1_f1h_u4_1_1_004", "f1_72_01_01_m1_f1h_u4_1_1_005", "f1_72_01_01_m1_f1h_u4_1_2_005", "f1_72_01_01_m1_f1h_u4_1_2_018", "f1_72_01_01_m1_f1i_u5_1_1_003", "f1_72_01_01_m1_f1i_u5_1_1_006", "f1_72_01_01_m1_f1i_u5_1_1_007", "f1_72_01_01_m1_f1i_u5_1_2_005", "f1_72_01_01_m1_f1i_u5_1_3_004", "f1_72_01_01_m1_f1i_u5_1_3_015", "f1_72_01_01_m1_f1i_u5_1_3_019", "f1_72_01_01_m1_f1j_u4_1_1_004", "f1_72_01_01_m1_f1j_u4_1_2_003", "f1_72_01_01_m1_f1j_u4_1_2_005", "f1_72_01_01_m1_f1j_u4_1_2_006", "f1_72_01_01_m1_f1j_u4_1_3_013", "f1_72_01_01_m1_f1j_u4_1_3_019"]);const R=g=>{g.types=g.types.filter(t=>keep.has(t.id));if(g.types.length)R0(g)};
(function(REGISTER,H){
(function(){
let __F1_R;
const __F1_RESETS=[];
const Math=Object.create(globalThis.Math);Object.defineProperty(Math,"random",{value:()=>__F1_R.next()});

function _ptNumVal(lbl) {
  if (lbl == null) return null;
  const m = String(lbl).match(/(\d+(?:\.\d+)?)/);
  return m ? parseFloat(m[1]) : null;
}
function _ptScale(v, base, lo, hi) {
  if (!v || !base) return 1;
  return Math.max(lo, Math.min(hi, Math.pow(v / base, 0.55)));
}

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
const MARK_STROKE_WIDTH = 1.4;
const HIDDEN_STROKE_WIDTH = 1.5;
const SHADE_GRAY = '#D4D4D8';
const WATER_GRAY = '#CBD5E1';
const SERIF_FONT = "'Times New Roman', Georgia, 'Noto Serif KR', serif";

const COLOR_PALETTE = {
  outline: '#1e3a8a',
  unknown: '#dc2626',
  given: '#2563eb',
  pointText: '#000000',
  shade: '#bfdbfe',
  shadeDeep: '#93c5fd',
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
    shadeWater: isColor ? COLOR_PALETTE.shadeDeep : WATER_GRAY,
    getGroupColor(key) {
      if (!isColor) return DEFAULT_STROKE;
      if (!groupMap[key]) {
        groupMap[key] = COLOR_PALETTE.groups[groupIndex % COLOR_PALETTE.groups.length];
        groupIndex += 1;
      }
      return groupMap[key];
    },
    resolveFill(shade, fill) {
      if (shade === 'water') {
        return isColor ? COLOR_PALETTE.shadeDeep : WATER_GRAY;
      }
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
        .replace(/(?:^|[\d\s.])(cm³|cm²|mm³|mm²|m³|m²|cm|mm|m)(?![A-Za-z])/g, '')
        .replace(/π/g, '');
      return /[A-Za-z]/.test(stripped) ? COLOR_PALETTE.unknown : COLOR_PALETTE.given;
    }
  };
}

function rad(deg) {
  return (deg * Math.PI) / 180;
}

function fmt(n) {
  return Number(Number(n).toFixed(2));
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

function vecAdd(a, b) {
  return { x: a.x + b.x, y: a.y + b.y };
}

function vecScale(v, s) {
  return { x: v.x * s, y: v.y * s };
}

function vecLen(v) {
  return Math.hypot(v.x, v.y);
}

function vecUnit(v) {
  const l = vecLen(v) || 1;
  return { x: v.x / l, y: v.y / l };
}

function createBounds() {
  return { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
}

function expandBounds(b, x, y, pad) {
  const p = pad || 0;
  if (!isFinite(x) || !isFinite(y)) return;
  if (x - p < b.minX) b.minX = x - p;
  if (y - p < b.minY) b.minY = y - p;
  if (x + p > b.maxX) b.maxX = x + p;
  if (y + p > b.maxY) b.maxY = y + p;
}

function wrapSvg(elements, bounds, options) {
  const opts = options || {};
  const pad = opts.padding != null ? opts.padding : 24;
  const minX = isFinite(bounds.minX) ? bounds.minX - pad : 0;
  const minY = isFinite(bounds.minY) ? bounds.minY - pad : 0;
  const maxX = isFinite(bounds.maxX) ? bounds.maxX + pad : 260;
  const maxY = isFinite(bounds.maxY) ? bounds.maxY + pad : 220;
  const vbW = Math.max(80, fmt(maxX - minX));
  const vbH = Math.max(80, fmt(maxY - minY));
  // 입력 데이터의 width/height(도형 치수)를 그림 크기로 오해하지 않도록 항상 viewBox 크기를 쓴다
  const width = vbW;
  const height = vbH;
  const bg = opts.background
    ? `<rect x="${fmt(minX)}" y="${fmt(minY)}" width="${vbW}" height="${vbH}" fill="${opts.background}" />`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(minX)} ${fmt(minY)} ${vbW} ${vbH}" width="${width}" height="${height}">
  ${bg}
  ${elements.filter(Boolean).join('\n  ')}
</svg>`;
}

/**
 * 수학 표기 텍스트 렌더링: 변수·점 이름은 이탤릭 serif, 숫자·단위(cm, cm², cm³, π, °)는 정체 serif
 */
function renderMathText(text, x, y, options) {
  const opts = options || {};
  const fontSize = opts.fontSize || 15;
  const anchor = opts.anchor || 'middle';
  const baseline = opts.baseline || 'central';
  const forceItalic = Boolean(opts.italic);
  const fill = opts.fill || DEFAULT_STROKE;
  const raw = String(text).replace(/ /g, String.fromCharCode(160)); // 띄어쓰기가 사라지지 않게

  let inner = '';
  if (forceItalic) {
    inner = `<tspan font-style="italic">${escapeXml(raw)}</tspan>`;
  } else {
    const tokenRegex = /(cm³|cm²|mm³|mm²|m³|m²|cm|mm|m|[A-Za-z]+|[^A-Za-z]+)/g;
    const tokens = raw.match(tokenRegex) || [raw];
    inner = tokens
      .map((tok) => {
        if (/^(cm³|cm²|mm³|mm²|m³|m²|cm|mm|m)$/.test(tok)) {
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
  const common = `x="${fmt(tx)}" y="${fmt(y)}" font-family="${SERIF_FONT}" font-size="${fontSize}" text-anchor="${ta}" dominant-baseline="${baseline}"`;
  // 선 위에 놓인 글자가 잘 보이도록 흰 테두리 글자를 먼저 깔고 그 위에 진짜 글자를 쓴다
  return `<text ${common} fill="#FFFFFF" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round">${inner}</text><text ${common} fill="${fill}">${inner}</text>`;
}

function renderLine(p1, p2, color, sw, dashed) {
  const dash = dashed ? ' stroke-dasharray="4,4"' : '';
  return `<line x1="${fmt(p1.x)}" y1="${fmt(p1.y)}" x2="${fmt(p2.x)}" y2="${fmt(p2.y)}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${dash} />`;
}

function renderPolygonShape(pts, fill, stroke, sw, dashed) {
  const str = pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ');
  const dash = dashed ? ' stroke-dasharray="4,4"' : '';
  return `<polygon points="${str}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash} />`;
}

function renderTicks(p1, p2, count, color) {
  const n = count || 1;
  const half = 5;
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
    out.push(renderLine(a, b, strokeCol, MARK_STROKE_WIDTH, false));
  }
  return out.join('\n  ');
}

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

/**
 * 직각 표시 (3D 투영에서도 u1, u2 방향 평행사변형으로 자연스럽게 렌더링)
 */
function renderRightAngle(vertex, p1, p2, size, color) {
  const s = size || 9;
  const u1 = vecUnit(vecSub(p1, vertex));
  const u2 = vecUnit(vecSub(p2, vertex));
  const c1 = vecAdd(vertex, vecScale(u1, s));
  const c2 = vecAdd(c1, vecScale(u2, s));
  const c3 = vecAdd(vertex, vecScale(u2, s));
  return `<polyline points="${fmt(c1.x)},${fmt(c1.y)} ${fmt(c2.x)},${fmt(c2.y)} ${fmt(c3.x)},${fmt(c3.y)}" fill="none" stroke="${color}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linejoin="miter" />`;
}

/**
 * 각 호 + 라벨 / 같은 각 표시
 */
function renderAngleArc(vertex, pFrom, pTo, spec, bounds, th) {
  const u1 = vecUnit(vecSub(pFrom, vertex));
  const u2 = vecUnit(vecSub(pTo, vertex));
  let a1 = Math.atan2(u1.y, u1.x);
  let a2 = Math.atan2(u2.y, u2.x);
  const twoPi = Math.PI * 2;
  let diff = (((a2 - a1) % twoPi) + twoPi) % twoPi;
  if (diff > Math.PI) {
    const tmp = a1;
    a1 = a2;
    a2 = tmp;
    diff = (((a2 - a1) % twoPi) + twoPi) % twoPi;
  }
  const r = spec.radius || 18;
  const sx = vertex.x + r * Math.cos(a1);
  const sy = vertex.y + r * Math.sin(a1);
  const ex = vertex.x + r * Math.cos(a1 + diff);
  const ey = vertex.y + r * Math.sin(a1 + diff);
  const large = diff > Math.PI ? 1 : 0;

  const labelCol = spec.label ? th.classifyLabel(spec.label) : null;
  const markCol = spec.mark ? th.getGroupColor(`angle-${spec.mark}`) : null;
  const arcCol = markCol || labelCol || th.outline;
  const out = [
    `<path d="M ${fmt(sx)} ${fmt(sy)} A ${fmt(r)} ${fmt(r)} 0 ${large} 1 ${fmt(ex)} ${fmt(ey)}" fill="none" stroke="${arcCol}" stroke-width="${MARK_STROKE_WIDTH}" />`
  ];

  if (spec.label) {
    const mid = a1 + diff / 2;
    const ld = spec.labelDistance || r + 14;
    const lx = vertex.x + ld * Math.cos(mid) + (spec.dx || 0);
    const ly = vertex.y + ld * Math.sin(mid) + (spec.dy || 0);
    expandBounds(bounds, lx, ly, 16);
    out.push(renderMathText(spec.label, lx, ly, { fontSize: spec.fontSize || 14, fill: labelCol }));
  }
  return out.join('\n  ');
}

/**
 * 곡선 점선 치수 표시 (중1 수학 교과서 스타일)
 */
function renderCurvedDim(p1, p2, label, curveOffset, labelOffset, bounds, th, opts) {
  const o = opts || {};
  const d = vecUnit(vecSub(p2, p1));
  const perp = { x: -d.y, y: d.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const cOff = curveOffset != null ? curveOffset : 16;
  const ctrl = vecAdd(mid, vecScale(perp, cOff));
  const apex = vecAdd(mid, vecScale(perp, cOff * 0.5));
  const lOff = labelOffset != null ? labelOffset : (cOff >= 0 ? 12 : -12);
  const lPos = {
    x: apex.x + perp.x * lOff + (o.dx || 0),
    y: apex.y + perp.y * lOff + (o.dy || 0)
  };
  const col = o.color || th.classifyLabel(label);
  expandBounds(bounds, ctrl.x, ctrl.y, 12);
  expandBounds(bounds, lPos.x, lPos.y, 18);
  const path = `<path d="M ${fmt(p1.x)} ${fmt(p1.y)} Q ${fmt(ctrl.x)} ${fmt(ctrl.y)} ${fmt(p2.x)} ${fmt(p2.y)}" fill="none" stroke="${col}" stroke-width="1.2" stroke-dasharray="3,3" />`;
  return path + '\n  ' + renderMathText(label, lPos.x, lPos.y, { fontSize: o.fontSize || 14, fill: col });
}

/**
 * 회전축 l 및 상단 회전 화살표 렌더링
 */
function renderRotationAxis(x, yTop, yBot, label, bounds, th) {
  expandBounds(bounds, x, yTop - 16, 12);
  expandBounds(bounds, x, yBot + 8, 8);
  const axisLine = renderLine({ x, y: yTop }, { x, y: yBot }, th.outline, DEFAULT_STROKE_WIDTH, false);
  const ay = yTop + 14;
  const loopPath = `<path d="M ${fmt(x - 10)} ${fmt(ay - 2)} C ${fmt(x - 14)} ${fmt(ay + 5)}, ${fmt(x + 14)} ${fmt(ay + 5)}, ${fmt(x + 10)} ${fmt(ay - 2)}" fill="none" stroke="${th.unknown}" stroke-width="1.4" />`;
  const arrowHead = `<polyline points="${fmt(x + 6)},${fmt(ay - 4)} ${fmt(x + 10)},${fmt(ay - 2)} ${fmt(x + 9)},${fmt(ay + 2)}" fill="none" stroke="${th.unknown}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />`;
  const axisTxt = renderMathText(label || 'l', x + 10, yTop - 6, { fontSize: 16, italic: true, fill: th.pointText });
  return [axisLine, loopPath, arrowHead, axisTxt].join('\n  ');
}

/**
 * 3D 원근 투영 타원 경로 헬퍼
 */
function renderEllipseArc(cx, cy, rx, ry, isTopHalf, color, sw, dashed) {
  const sweep = isTopHalf ? 1 : 0;
  const dash = dashed ? ' stroke-dasharray="4,4"' : '';
  return `<path d="M ${fmt(cx - rx)} ${fmt(cy)} A ${fmt(rx)} ${fmt(ry)} 0 0 ${sweep} ${fmt(cx + rx)} ${fmt(cy)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${dash} />`;
}

/**
 * 1. 다면체 도구 (기둥, 뿔, 뿔대, 정육면체, 직육면체)
 */
function drawPolyhedron(data) {
  const _rawSpec = data || {};
  const spec = Object.assign({}, _rawSpec);
  {
    const _d = spec.dimensions || {};
    const _w = _ptNumVal(_d.width || spec.baseLabel);
    const _dp = _ptNumVal(_d.depth);
    const _h = _ptNumVal(_d.height || spec.heightLabel);
    const _tb = _ptNumVal(spec.topBaseLabel);
    if (spec.kind === 'cube' || spec.kind === 'cuboid') {
      if (spec.width == null && _w) spec.width = Math.round((spec.kind === 'cube' ? 88 : 104) * _ptScale(_w, 6, 0.74, 1.30));
      if (spec.height == null && _h) spec.height = Math.round((spec.kind === 'cube' ? 88 : 74) * _ptScale(_h, 6, 0.72, 1.32));
      if (spec.depthX == null && _dp) {
        const s = _ptScale(_dp, 5, 0.72, 1.30);
        spec.depthX = Math.round(34 * s);
        spec.depthY = Math.round(-24 * s);
      }
    } else {
      if (spec.height == null && _h) spec.height = Math.round(92 * _ptScale(_h, 7, 0.74, 1.30));
      if (spec.radius == null && _w) spec.radius = Math.round(52 * _ptScale(_w, 6, 0.76, 1.26));
      if (spec.topRadius == null && _tb && _w) spec.topRadius = Math.round((spec.radius || 52) * Math.max(0.35, Math.min(0.82, _tb / _w)));
    }
  }
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];

  const kind = spec.kind || 'prism'; // 'prism' | 'pyramid' | 'frustum' | 'cube' | 'cuboid'
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);
  const pointMap = {};

  if (kind === 'cube' || kind === 'cuboid') {
    const w = spec.width || (kind === 'cube' ? 88 : 104);
    const h = spec.height || (kind === 'cube' ? 88 : 74);
    const dx = spec.depthX != null ? spec.depthX : 34;
    const dy = spec.depthY != null ? spec.depthY : -24;

    const x0 = cx - w / 2 - dx / 2;
    const y0 = cy - h / 2 - dy / 2;
    const FBL = { x: x0, y: y0 + h };
    const FBR = { x: x0 + w, y: y0 + h };
    const FTR = { x: x0 + w, y: y0 };
    const FTL = { x: x0, y: y0 };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };

    Object.assign(pointMap, { A: BTL, B: FTL, C: FTR, D: BTR, E: BBL, F: FBL, G: FBR, H: BBR });
    [FBL, FBR, FTR, FTL, BBL, BBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 8));

    if (shadeFill !== 'none') {
      els.push(
        renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, 'none', 0, false),
        renderPolygonShape([FTL, BTL, BTR, FTR], shadeFill, 'none', 0, false),
        renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, 'none', 0, false)
      );
    }

    // 뒷면 점선
    els.push(
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true)
    );
    // 앞면/윗면/옆면 실선
    els.push(
      renderPolygonShape([FTL, FTR, FBR, FBL], 'none', th.outline, sw, false),
      renderLine(FTL, BTL, th.outline, sw, false),
      renderLine(FTR, BTR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false),
      renderLine(BTL, BTR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false)
    );
  } else {
    const sides = spec.sides || 4;
    const rx = spec.radiusX || 68;
    const ry = spec.radiusY || 22;
    const h = spec.height || 92;
    const startDeg = spec.startAngle != null ? spec.startAngle : sides === 4 ? 135 : sides === 3 ? 115 : 180 / sides + 90;

    function ringPts(centerX, centerY, rX, rY) {
      if (Array.isArray(spec.baseOffsets) && spec.baseOffsets.length >= 3) {
        return spec.baseOffsets.map((o) => ({ x: centerX + o.x, y: centerY + o.y }));
      }
      const arr = [];
      for (let i = 0; i < sides; i++) {
        const a = rad(startDeg + (360 * i) / sides);
        arr.push({ x: centerX + rX * Math.cos(a), y: centerY + rY * Math.sin(a) });
      }
      return arr;
    }

    const effectiveSides = Array.isArray(spec.baseOffsets) && spec.baseOffsets.length >= 3 ? spec.baseOffsets.length : sides;
    const botY = cy + h / 2;
    const topY = cy - h / 2;
    const bot = ringPts(cx, botY, rx, ry);

    // 가장 앞쪽(y 최대) 절반과 뒤쪽 구분
    const isFrontEdge = (p1, p2, allPts) => {
      const minY = Math.min(...allPts.map((p) => p.y));
      const midY = (p1.y + p2.y) / 2;
      const cY = allPts.reduce((s, p) => s + p.y, 0) / allPts.length;
      return midY >= cY - (cY - minY) * 0.25;
    };

    if (kind === 'pyramid') {
      const apex = { x: cx + (spec.apexDx || 0), y: topY };
      pointMap.O = apex;
      bot.forEach((p, idx) => {
        pointMap[`B${idx + 1}`] = p;
        expandBounds(bounds, p.x, p.y, 8);
      });
      expandBounds(bounds, apex.x, apex.y, 8);

      // 왼쪽~오른쪽 외곽선 인덱스 찾기
      let minIdx = 0;
      let maxIdx = 0;
      bot.forEach((p, i) => {
        if (p.x < bot[minIdx].x) minIdx = i;
        if (p.x > bot[maxIdx].x) maxIdx = i;
      });

      if (shadeFill !== 'none') {
        for (let i = 0; i < effectiveSides; i++) {
          const j = (i + 1) % effectiveSides;
          if (isFrontEdge(bot[i], bot[j], bot)) {
            els.push(renderPolygonShape([apex, bot[i], bot[j]], shadeFill, 'none', 0, false));
          }
        }
      }

      // 밑면 모서리 (앞/뒤)
      for (let i = 0; i < effectiveSides; i++) {
        const j = (i + 1) % effectiveSides;
        const front = isFrontEdge(bot[i], bot[j], bot);
        els.push(renderLine(bot[i], bot[j], th.outline, front ? sw : HIDDEN_STROKE_WIDTH, !front));
      }
      // 옆모서리
      const cY = bot.reduce((s, p) => s + p.y, 0) / effectiveSides;
      for (let i = 0; i < effectiveSides; i++) {
        const visible = i === minIdx || i === maxIdx || bot[i].y >= cY;
        els.push(renderLine(apex, bot[i], th.outline, visible ? sw : HIDDEN_STROKE_WIDTH, !visible));
      }

      if (spec.showHeight) {
        const foot = { x: cx, y: botY };
        pointMap.H = foot;
        els.push(
          renderLine(apex, foot, th.outline, HIDDEN_STROKE_WIDTH, false),
          renderRightAngle(foot, apex, bot[maxIdx], 9, th.rightAngle)
        );
        if (spec.heightLabel) {
          els.push(renderCurvedDim(apex, foot, spec.heightLabel, -16, -14, bounds, th));
        }
      }
      if (spec.slantHeightLabel) {
        const iA = 0;
        const iB = 1 % effectiveSides;
        const foot = { x: (bot[iA].x + bot[iB].x) / 2, y: (bot[iA].y + bot[iB].y) / 2 };
        els.push(
          renderLine(apex, foot, th.outline, HIDDEN_STROKE_WIDTH, false),
          renderRightAngle(foot, apex, bot[iB], 8, th.rightAngle),
          renderCurvedDim(apex, foot, spec.slantHeightLabel, 14, 14, bounds, th)
        );
      }
    } else {
      // prism 또는 frustum
      const topScale = kind === 'frustum' ? (spec.topScale || 0.62) : 1;
      const top = ringPts(cx, topY, rx * topScale, ry * topScale);
      bot.forEach((p, i) => {
        pointMap[`B${i + 1}`] = p;
        pointMap[`T${i + 1}`] = top[i];
        expandBounds(bounds, p.x, p.y, 8);
        expandBounds(bounds, top[i].x, top[i].y, 8);
      });

      let minIdx = 0;
      let maxIdx = 0;
      bot.forEach((p, i) => {
        if (p.x < bot[minIdx].x) minIdx = i;
        if (p.x > bot[maxIdx].x) maxIdx = i;
      });

      if (shadeFill !== 'none') {
        els.push(renderPolygonShape(top, shadeFill, 'none', 0, false));
        for (let i = 0; i < effectiveSides; i++) {
          const j = (i + 1) % effectiveSides;
          if (isFrontEdge(bot[i], bot[j], bot)) {
            els.push(renderPolygonShape([top[i], top[j], bot[j], bot[i]], shadeFill, 'none', 0, false));
          }
        }
      }

      // 밑면(아래)
      for (let i = 0; i < effectiveSides; i++) {
        const j = (i + 1) % effectiveSides;
        const front = isFrontEdge(bot[i], bot[j], bot);
        els.push(renderLine(bot[i], bot[j], th.outline, front ? sw : HIDDEN_STROKE_WIDTH, !front));
      }
      // 옆모서리
      const cY = bot.reduce((s, p) => s + p.y, 0) / effectiveSides;
      for (let i = 0; i < effectiveSides; i++) {
        const visible = i === minIdx || i === maxIdx || bot[i].y >= cY;
        els.push(renderLine(top[i], bot[i], th.outline, visible ? sw : HIDDEN_STROKE_WIDTH, !visible));
      }
      // 윗면(모두 실선)
      els.push(renderPolygonShape(top, 'none', th.outline, sw, false));
    }
  }

  // 추가 직각 표시
  const rAngles = spec.rightAngles || [];
  for (let i = 0; i < rAngles.length; i++) {
    const ra = rAngles[i];
    const v = pointMap[ra.vertex] || ra.vertex;
    const p1 = pointMap[ra.from] || ra.from;
    const p2 = pointMap[ra.to] || ra.to;
    if (v && p1 && p2) {
      els.push(renderRightAngle(v, p1, p2, ra.size || 9, th.rightAngle));
    }
  }

  // 치수 표시
  const dims = spec.dimensions || [];
  for (let i = 0; i < dims.length; i++) {
    const dm = dims[i];
    const p1 = typeof dm.from === 'string' ? pointMap[dm.from] : dm.from;
    const p2 = typeof dm.to === 'string' ? pointMap[dm.to] : dm.to;
    if (p1 && p2) {
      els.push(renderCurvedDim(p1, p2, dm.label, dm.curveOffset, dm.labelOffset, bounds, th, dm));
    }
  }

  // 점 라벨
  const labels = spec.labels || [];
  for (let i = 0; i < labels.length; i++) {
    const lb = labels[i];
    const p = typeof lb.point === 'string' ? pointMap[lb.point] : lb.point;
    if (p) {
      let lx = p.x + (lb.dx || 0);
      let ly = p.y + (lb.dy || 0);
      if (lb.dx == null && lb.dy == null) { // 자리를 안 주면 꼭짓점에서 바깥쪽으로 (11/28 lint)
        const all = Object.keys(pointMap).map((k) => pointMap[k]);
        if (all.length) {
          const c = { x: all.reduce((s, q) => s + q.x, 0) / all.length, y: all.reduce((s, q) => s + q.y, 0) / all.length };
          const o = vecUnit(vecSub(p, c));
          lx += o.x * 13; ly += o.y * 13;
        }
      }
      expandBounds(bounds, lx, ly, 12);
      els.push(renderMathText(lb.text || lb.point, lx, ly, { fontSize: 15, italic: true, fill: th.pointText }));
    }
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 2. 회전체 도구 (원기둥, 원뿔, 원뿔대, 구, 반구, 구의 일부, 복합 회전체, 실 감기)
 */
function drawRevolutionSolid(data) {
  const _rawSpec = data || {};
  const spec = Object.assign({}, _rawSpec);
  {
    const _r = _ptNumVal(spec.radiusLabel || spec.bottomRadiusLabel);
    const _tr = _ptNumVal(spec.topRadiusLabel);
    const _h = _ptNumVal(spec.heightLabel || spec.slantLabel);
    const _sh = spec.shape || 'cylinder';
    if (_sh === 'sphere' || _sh === 'hemisphere') {
      if (spec.radius == null && _r) spec.radius = Math.round(58 * _ptScale(_r, 5, 0.76, 1.24));
    } else {
      if (spec.radius == null && _r) spec.radius = Math.round(52 * _ptScale(_r, 5, 0.72, 1.28));
      if (spec.height == null && _h) spec.height = Math.round(92 * _ptScale(_h, 8, 0.72, 1.32));
      if (spec.bottomRadius == null && _r) spec.bottomRadius = Math.round(54 * _ptScale(_r, 6, 0.74, 1.28));
      if (spec.topRadius == null && _tr && _r) spec.topRadius = Math.round((spec.bottomRadius || spec.radius || 52) * Math.max(0.35, Math.min(0.82, _tr / _r)));
    }
  }
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];
  const shape = spec.shape || 'cylinder';
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);

  if (shape === 'cylinder' || shape === 'obliqueCylinder') {
    const rx = spec.radius || 52;
    const ry = spec.ry || Math.round(rx * 0.3);
    const h = spec.height || 92;
    const skew = shape === 'obliqueCylinder' ? (spec.skew || 24) : 0;
    const topCx = cx - skew / 2;
    const botCx = cx + skew / 2;
    const topY = cy - h / 2;
    const botY = cy + h / 2;
    expandBounds(bounds, Math.min(topCx, botCx) - rx, topY - ry, 10);
    expandBounds(bounds, Math.max(topCx, botCx) + rx, botY + ry, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(topCx - rx)} ${fmt(topY)} A ${fmt(rx)} ${fmt(ry)} 0 1 1 ${fmt(topCx + rx)} ${fmt(topY)} L ${fmt(botCx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(botCx - rx)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      `<ellipse cx="${fmt(topCx)}" cy="${fmt(topY)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="${shadeFill === 'none' ? 'none' : shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(botCx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(botCx, botY, rx, ry, false, th.outline, sw, false),
      renderLine({ x: topCx - rx, y: topY }, { x: botCx - rx, y: botY }, th.outline, sw, false),
      renderLine({ x: topCx + rx, y: topY }, { x: botCx + rx, y: botY }, th.outline, sw, false)
    );

    if (spec.showTopCenter) {
      els.push(`<circle cx="${fmt(topCx)}" cy="${fmt(topY)}" r="2.5" fill="${th.pointText}" />`);
    }
    if (spec.showBotCenter) {
      els.push(`<circle cx="${fmt(botCx)}" cy="${fmt(botY)}" r="2.5" fill="${th.pointText}" />`);
    }
    if (spec.radiusLabel) {
      const pO = spec.radiusOnTop ? { x: topCx, y: topY } : { x: botCx, y: botY };
      const pR = { x: pO.x + rx, y: pO.y };
      els.push(
        `<circle cx="${fmt(pO.x)}" cy="${fmt(pO.y)}" r="2.5" fill="${th.pointText}" />`,
        renderLine(pO, pR, th.outline, 1.5, false),
        renderCurvedDim(pO, pR, spec.radiusLabel, 14, 12, bounds, th)
      );
    }
    if (spec.diameterLabel) {
      const yD = spec.diameterOnTop ? topY : botY;
      const cD = spec.diameterOnTop ? topCx : botCx;
      els.push(
        `<circle cx="${fmt(cD)}" cy="${fmt(yD)}" r="2.5" fill="${th.pointText}" />`,
        renderLine({ x: cD - rx, y: yD }, { x: cD + rx, y: yD }, th.outline, 1.5, false),
        renderCurvedDim({ x: cD - rx, y: yD }, { x: cD + rx, y: yD }, spec.diameterLabel, -14, -12, bounds, th)
      );
    }
    if (spec.heightLabel) {
      els.push(
        renderCurvedDim({ x: topCx + rx, y: topY }, { x: botCx + rx, y: botY }, spec.heightLabel, -16, -14, bounds, th)
      );
    }
    if (spec.stringTurns) {
      const turns = spec.stringTurns;
      const A = { x: botCx - rx, y: botY };
      const B = { x: topCx - rx, y: topY };
      const segH = h / turns;
      for (let t = 0; t < turns; t++) {
        const yS = botY - t * segH;
        const yM = yS - segH * 0.5;
        const yE = yS - segH;
        els.push(
          `<path d="M ${fmt(cx - rx)} ${fmt(yS)} Q ${fmt(cx + rx * 1.15)} ${fmt(yS - segH * 0.12)} ${fmt(cx + rx)} ${fmt(yM)}" fill="none" stroke="${th.unknown}" stroke-width="1.8" />`,
          `<path d="M ${fmt(cx + rx)} ${fmt(yM)} Q ${fmt(cx - rx * 1.15)} ${fmt(yE + segH * 0.12)} ${fmt(cx - rx)} ${fmt(yE)}" fill="none" stroke="${th.unknown}" stroke-width="1.5" stroke-dasharray="4,3" />`
        );
      }
      expandBounds(bounds, A.x - 16, A.y, 12);
      expandBounds(bounds, B.x - 16, B.y, 12);
      els.push(
        renderMathText('A', A.x - 12, A.y, { fontSize: 15, italic: true, fill: th.pointText }),
        renderMathText('B', B.x - 12, B.y, { fontSize: 15, italic: true, fill: th.pointText })
      );
    }
  } else if (shape === 'hollowCylinder') {
    // 윗면 치수 글자 두 개가 겹치지 않게 칸(안쪽 반지름, 두께)이 38px 이상 되도록 키운다
    const r0 = spec.radius || 58, i0 = spec.innerRadius || 28;
    const k = Math.max(1, 42 / i0, 42 / (r0 - i0));
    const rx = r0 * k;
    const rIn = i0 * k;
    const ry = Math.round(rx * 0.3);
    const ryIn = Math.round(rIn * 0.3);
    const h = (spec.height || 92) * Math.min(k, 1.5);
    const topY = cy - h / 2;
    const botY = cy + h / 2;
    expandBounds(bounds, cx - rx, topY - ry, 10);
    expandBounds(bounds, cx + rx, botY + ry, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(cx - rx)} ${fmt(topY)} A ${fmt(rx)} ${fmt(ry)} 0 1 1 ${fmt(cx + rx)} ${fmt(topY)} L ${fmt(cx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx - rx)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rIn)}" ry="${fmt(ryIn)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rx, ry, false, th.outline, sw, false),
      `<ellipse cx="${fmt(cx)}" cy="${fmt(botY)}" rx="${fmt(rIn)}" ry="${fmt(ryIn)}" fill="none" stroke="${th.outline}" stroke-width="${HIDDEN_STROKE_WIDTH}" stroke-dasharray="4,4" />`,
      renderLine({ x: cx - rx, y: topY }, { x: cx - rx, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + rx, y: topY }, { x: cx + rx, y: botY }, th.outline, sw, false),
      renderLine({ x: cx - rIn, y: topY }, { x: cx - rIn, y: botY }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: cx + rIn, y: topY }, { x: cx + rIn, y: botY }, th.outline, HIDDEN_STROKE_WIDTH, true)
    );
    if (spec.innerRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(topY)}" r="2.3" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: topY }, { x: cx + rx, y: topY }, th.outline, 1.3, false),
        renderLine({ x: cx, y: topY }, { x: cx, y: topY - ry - 6 }, th.outline, 1, false),
        renderLine({ x: cx + rIn, y: topY }, { x: cx + rIn, y: topY - ry - 6 }, th.outline, 1, false),
        renderMathText(spec.innerRadiusLabel, cx + rIn / 2, topY - ry - 14, { fontSize: 13, fill: th.classifyLabel(spec.innerRadiusLabel) })
      );
      expandBounds(bounds, cx, topY - ry - 24, 8);
      expandBounds(bounds, cx + rx + 14, topY - ry - 14, 10);
    }
    if (spec.thicknessLabel) {
      els.push(
        renderLine({ x: cx + rx, y: topY }, { x: cx + rx, y: topY - ry - 6 }, th.outline, 1, false),
        renderMathText(spec.thicknessLabel, cx + (rIn + rx) / 2, topY - ry - 14, { fontSize: 13, fill: th.classifyLabel(spec.thicknessLabel) })
      );
    }
    if (spec.heightLabel) {
      els.push(renderCurvedDim({ x: cx + rx, y: topY }, { x: cx + rx, y: botY }, spec.heightLabel, -16, -14, bounds, th));
    }
  } else if (shape === 'halfCylinder') {
    const r = spec.radius || 38;
    const l = spec.length || 92;
    const dx = 48;
    const dy = -34;
    const F1 = { x: cx - r - dx / 2, y: cy + 28 };
    const F2 = { x: F1.x + 2 * r, y: F1.y };
    const B1 = { x: F1.x + dx, y: F1.y + dy };
    const B2 = { x: F2.x + dx, y: F2.y + dy };
    const scale = l / 92;
    void scale;
    [F1, F2, B1, B2, { x: B1.x, y: B1.y - r }].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    // 비스듬한 방향(dx, dy)과 나란한 접점: 옆면의 윤곽선은 두 반원의 이 점을 잇는다
    const ry = r * 0.95;
    const t = Math.PI - Math.atan((dx * ry) / (-dy * r));
    const C1 = { x: (F1.x + F2.x) / 2, y: F1.y };
    const C2 = { x: C1.x + dx, y: C1.y + dy };
    const T1 = { x: C1.x + r * Math.cos(t), y: C1.y - ry * Math.sin(t) };
    const T2 = { x: C2.x + r * Math.cos(t), y: C2.y - ry * Math.sin(t) };
    const arc = (a, b, sweep) => `M ${fmt(a.x)} ${fmt(a.y)} A ${fmt(r)} ${fmt(ry)} 0 0 ${sweep} ${fmt(b.x)} ${fmt(b.y)}`;
    const path = (d, w, dash) => `<path d="${d}" fill="none" stroke="${th.outline}" stroke-width="${w}"${dash ? ' stroke-dasharray="4,4"' : ''} />`;
    if (shadeFill !== 'none') {
      els.push(
        `<path d="${arc(F1, T1, 1)} L ${fmt(T2.x)} ${fmt(T2.y)} A ${fmt(r)} ${fmt(ry)} 0 0 1 ${fmt(B2.x)} ${fmt(B2.y)} L ${fmt(F2.x)} ${fmt(F2.y)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      // 보이지 않는 선: 뒤쪽 반원의 왼쪽, 뒤쪽 지름, 왼쪽 아래 모서리
      path(arc(B1, T2, 1), HIDDEN_STROKE_WIDTH, true),
      renderLine(F1, B1, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(B1, B2, th.outline, HIDDEN_STROKE_WIDTH, true),
      // 보이는 선
      path(arc(F1, F2, 1), sw, false),
      path(arc(T2, B2, 1), sw, false),
      renderLine(T1, T2, th.outline, sw, false),
      renderLine(F1, F2, th.outline, sw, false),
      renderLine(F2, B2, th.outline, sw, false)
    );
    if (spec.diameterLabel) {
      els.push(renderCurvedDim(F1, F2, spec.diameterLabel, 14, 12, bounds, th));
    }
    if (spec.lengthLabel) {
      els.push(renderCurvedDim(F2, B2, spec.lengthLabel, 16, 14, bounds, th));
    }
  } else if (shape === 'cone') {
    const rx = spec.radius || 54;
    const ry = Math.round(rx * 0.28);
    const h = spec.height || 106;
    const apex = { x: cx, y: cy - h / 2 };
    const botY = cy + h / 2;
    expandBounds(bounds, cx - rx, apex.y, 10);
    expandBounds(bounds, cx + rx, botY + ry, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx - rx)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      renderEllipseArc(cx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rx, ry, false, th.outline, sw, false),
      renderLine(apex, { x: cx - rx, y: botY }, th.outline, sw, false),
      renderLine(apex, { x: cx + rx, y: botY }, th.outline, sw, false)
    );
    if (spec.showHeight) {
      const O = { x: cx, y: botY };
      els.push(
        `<circle cx="${fmt(O.x)}" cy="${fmt(O.y)}" r="2.4" fill="${th.pointText}" />`,
        renderLine(apex, O, th.outline, HIDDEN_STROKE_WIDTH, false),
        renderRightAngle(O, apex, { x: cx + rx, y: botY }, 9, th.rightAngle)
      );
      if (spec.heightLabel) {
        els.push(renderCurvedDim(apex, O, spec.heightLabel, 18, 16, bounds, th));
      }
    }
    if (spec.radiusLabel) {
      const O = { x: cx, y: botY };
      const R = { x: cx + rx, y: botY };
      els.push(
        `<circle cx="${fmt(O.x)}" cy="${fmt(O.y)}" r="2.4" fill="${th.pointText}" />`,
        renderLine(O, R, th.outline, 1.5, false),
        renderCurvedDim(O, R, spec.radiusLabel, spec.stringPath ? ry * 2 + 14 : -14, spec.stringPath ? 6 : -12, bounds, th)
      );
    }
    if (spec.diameterLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(botY)}" r="2.4" fill="${th.pointText}" />`,
        renderLine({ x: cx - rx, y: botY }, { x: cx + rx, y: botY }, th.outline, 1.5, false),
        renderCurvedDim({ x: cx - rx, y: botY }, { x: cx + rx, y: botY }, spec.diameterLabel, spec.stringPath ? ry * 2 + 14 : -14, spec.stringPath ? 6 : -12, bounds, th)
      );
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim(apex, { x: cx + rx, y: botY }, spec.slantLabel, -16, -14, bounds, th));
    }
    if (spec.stringPath) {
      // 옆면을 한 바퀴: P 에서 앞면으로 올라가 반대쪽 모선의 점에서 뒷면(점선)을 따라 더 높이 지나 P 로 내려온다
      const P = { x: cx - rx, y: botY };
      const H = botY - apex.y, t = 0.42;
      const Q = { x: cx + rx * (1 - t), y: botY - H * t };
      els.push(
        `<path d="M ${fmt(P.x)} ${fmt(P.y)} Q ${fmt(cx)} ${fmt(botY - H * 0.13)} ${fmt(Q.x)} ${fmt(Q.y)}" fill="none" stroke="${th.unknown}" stroke-width="1.8" />`,
        `<path d="M ${fmt(Q.x)} ${fmt(Q.y)} Q ${fmt(cx - rx * 0.05)} ${fmt(botY - H * 0.55)} ${fmt(P.x)} ${fmt(P.y)}" fill="none" stroke="${th.unknown}" stroke-width="1.5" stroke-dasharray="4,3" />`,
        renderMathText('P', P.x - 10, P.y + 4, { fontSize: 15, italic: true, fill: th.pointText })
      );
    }
  } else if (shape === 'coneFrustum') {
    const rBot = spec.radius || 58;
    const rTop = spec.topRadius || 30;
    const ryBot = Math.round(rBot * 0.28);
    const ryTop = Math.round(rTop * 0.28);
    const h = spec.height || 66;
    const topY = cy - h / 2;
    const botY = cy + h / 2;
    expandBounds(bounds, cx - rBot, topY - ryTop, 10);
    expandBounds(bounds, cx + rBot, botY + ryBot, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(cx - rTop)} ${fmt(topY)} A ${fmt(rTop)} ${fmt(ryTop)} 0 1 1 ${fmt(cx + rTop)} ${fmt(topY)} L ${fmt(cx + rBot)} ${fmt(botY)} A ${fmt(rBot)} ${fmt(ryBot)} 0 0 1 ${fmt(cx - rBot)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rTop)}" ry="${fmt(ryTop)}" fill="${shadeFill === 'none' ? 'none' : shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, rBot, ryBot, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rBot, ryBot, false, th.outline, sw, false),
      renderLine({ x: cx - rTop, y: topY }, { x: cx - rBot, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + rTop, y: topY }, { x: cx + rBot, y: botY }, th.outline, sw, false)
    );
    if (spec.showGhostApex) {
      const ghostH = (h * rTop) / Math.max(4, rBot - rTop);
      const apex = { x: cx, y: topY - ghostH };
      expandBounds(bounds, apex.x, apex.y, 10);
      els.push(
        renderLine(apex, { x: cx - rTop, y: topY }, th.outline, HIDDEN_STROKE_WIDTH, true),
        renderLine(apex, { x: cx + rTop, y: topY }, th.outline, HIDDEN_STROKE_WIDTH, true)
      );
      if (spec.ghostSlantLabel) {
        els.push(renderCurvedDim(apex, { x: cx - rTop, y: topY }, spec.ghostSlantLabel, 14, 14, bounds, th));
      }
      if (spec.showAxis) {
        els.push(
          renderLine(apex, { x: cx, y: botY }, th.outline, 1.4, false),
          renderRightAngle({ x: cx, y: topY }, apex, { x: cx + rTop, y: topY }, 7, th.rightAngle),
          renderRightAngle({ x: cx, y: botY }, apex, { x: cx + rBot, y: botY }, 8, th.rightAngle)
        );
      }
    }
    if (spec.heightLabel) {
      els.push(
        renderLine({ x: cx, y: topY }, { x: cx, y: botY }, th.outline, 1.4, true),
        renderRightAngle({ x: cx, y: botY }, { x: cx, y: topY }, { x: cx + rBot, y: botY }, 8, th.rightAngle),
        renderCurvedDim({ x: cx, y: topY }, { x: cx, y: botY }, spec.heightLabel, -16, -14, bounds, th)
      );
    }
    if (spec.topRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(topY)}" r="2.3" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: topY }, { x: cx + rTop, y: topY }, th.outline, 1.5, false),
        renderCurvedDim({ x: cx, y: topY }, { x: cx + rTop, y: topY }, spec.topRadiusLabel, -10, -(ryTop + 8), bounds, th)
      );
    }
    if (spec.botRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(botY)}" r="2.3" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: botY }, { x: cx + rBot, y: botY }, th.outline, 1.5, false),
        renderCurvedDim({ x: cx, y: botY }, { x: cx + rBot, y: botY }, spec.botRadiusLabel, 10, ryBot + 8, bounds, th)
      );
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim({ x: cx - rTop, y: topY }, { x: cx - rBot, y: botY }, spec.slantLabel, 16, 14, bounds, th));
    }
  } else if (shape === 'sphere' || shape === 'hemisphere') {
    const r = spec.radius || 64;
    const ry = Math.round(r * 0.32);
    expandBounds(bounds, cx - r, cy - r, 10);
    expandBounds(bounds, cx + r, cy + r, 10);

    if (shape === 'sphere') {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
        renderEllipseArc(cx, cy, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
        renderEllipseArc(cx, cy, r, ry, false, th.outline, sw, false)
      );
      if (spec.diameterLabel) {
        els.push(
          renderLine({ x: cx - r, y: cy }, { x: cx + r, y: cy }, th.outline, 1.3, false),
          renderMathText(spec.diameterLabel, cx, cy - 11, { fontSize: 14, fill: th.classifyLabel(spec.diameterLabel) })
        );
      }
      if (spec.radiusLabel) {
        els.push(
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.5" fill="${th.pointText}" />`,
          renderLine({ x: cx, y: cy }, { x: cx + r, y: cy }, th.outline, 1.4, false),
          renderCurvedDim({ x: cx, y: cy }, { x: cx + r, y: cy }, spec.radiusLabel, 13, 12, bounds, th)
        );
      }
    } else {
      const bowl = Boolean(spec.bowl);
      if (bowl) {
        els.push(
          `<path d="M ${fmt(cx - r)} ${fmt(cy)} A ${fmt(r)} ${fmt(r)} 0 0 0 ${fmt(cx + r)} ${fmt(cy)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
          `<ellipse cx="${fmt(cx)}" cy="${fmt(cy)}" rx="${fmt(r)}" ry="${fmt(ry)}" fill="${shadeFill === 'none' ? '#FFFFFF' : shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
        );
      } else {
        els.push(
          `<path d="M ${fmt(cx - r)} ${fmt(cy)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(cx + r)} ${fmt(cy)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
          renderEllipseArc(cx, cy, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
          renderEllipseArc(cx, cy, r, ry, false, th.outline, sw, false)
        );
      }
      if (spec.diameterLabel) {
        els.push(
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.4" fill="${th.pointText}" />`,
          renderLine({ x: cx - r, y: cy }, { x: cx + r, y: cy }, th.outline, 1.4, false),
          renderCurvedDim({ x: cx - r, y: cy }, { x: cx + r, y: cy }, spec.diameterLabel, 14, 12, bounds, th)
        );
      }
      if (spec.radiusLabel) {
        els.push(
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.4" fill="${th.pointText}" />`,
          renderLine({ x: cx, y: cy }, { x: cx + r, y: cy }, th.outline, 1.4, false),
          renderCurvedDim({ x: cx, y: cy }, { x: cx + r, y: cy }, spec.radiusLabel, -14, -12, bounds, th)
        );
      }
    }
  } else if (shape === 'sphereSlice') {
    const r = spec.radius || 66;
    const O = { x: cx - 18, y: cy - 16 };
    const T = { x: O.x, y: O.y - r * 0.0 };
    void T;
    const R = { x: O.x + r, y: O.y };
    const F = { x: O.x + r * 0.42, y: O.y + r * 0.44 };
    const B = { x: O.x, y: O.y + r };
    [O, R, F, B].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      `<path d="M ${fmt(O.x)} ${fmt(O.y)} L ${fmt(R.x)} ${fmt(R.y)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(B.x)} ${fmt(B.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<path d="M ${fmt(O.x)} ${fmt(O.y)} L ${fmt(R.x)} ${fmt(R.y)} A ${fmt(r * 0.85)} ${fmt(r * 0.35)} 0 0 1 ${fmt(F.x)} ${fmt(F.y)} Z" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine(O, F, th.outline, sw, false),
      `<path d="M ${fmt(F.x)} ${fmt(F.y)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(B.x)} ${fmt(B.y)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderRightAngle(O, R, F, 8, th.rightAngle),
      renderRightAngle(O, F, B, 8, th.rightAngle)
    );
    if (spec.radiusLabel || spec.diameterLabel) {
      const lb = spec.diameterLabel || spec.radiusLabel;
      els.push(renderCurvedDim(O, B, lb, -18, -16, bounds, th));
    }
  } else if (shape === 'stackedCylinders') {
    const rBot = spec.botRadius || 60;
    const hBot = spec.botHeight || 56;
    const rTop = spec.topRadius || 34;
    const hTop = spec.topHeight || 42;
    const ryBot = Math.round(rBot * 0.3);
    const ryTop = Math.round(rTop * 0.3);
    const botY = cy + hBot / 2 + 12;
    const midY = botY - hBot;
    const topY = midY - hTop;
    expandBounds(bounds, cx - rBot, topY - ryTop, 10);
    expandBounds(bounds, cx + rBot, botY + ryBot, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(cx - rBot)} ${fmt(midY)} A ${fmt(rBot)} ${fmt(ryBot)} 0 1 1 ${fmt(cx + rBot)} ${fmt(midY)} L ${fmt(cx + rBot)} ${fmt(botY)} A ${fmt(rBot)} ${fmt(ryBot)} 0 0 1 ${fmt(cx - rBot)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`,
        `<path d="M ${fmt(cx - rTop)} ${fmt(topY)} A ${fmt(rTop)} ${fmt(ryTop)} 0 1 1 ${fmt(cx + rTop)} ${fmt(topY)} L ${fmt(cx + rTop)} ${fmt(midY)} A ${fmt(rTop)} ${fmt(ryTop)} 0 0 1 ${fmt(cx - rTop)} ${fmt(midY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      `<ellipse cx="${fmt(cx)}" cy="${fmt(midY)}" rx="${fmt(rBot)}" ry="${fmt(ryBot)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, rBot, ryBot, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rBot, ryBot, false, th.outline, sw, false),
      renderLine({ x: cx - rBot, y: midY }, { x: cx - rBot, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + rBot, y: midY }, { x: cx + rBot, y: botY }, th.outline, sw, false),
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rTop)}" ry="${fmt(ryTop)}" fill="${shadeFill === 'none' ? 'none' : shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, midY, rTop, ryTop, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, midY, rTop, ryTop, false, th.outline, sw, false),
      renderLine({ x: cx - rTop, y: topY }, { x: cx - rTop, y: midY }, th.outline, sw, false),
      renderLine({ x: cx + rTop, y: topY }, { x: cx + rTop, y: midY }, th.outline, sw, false)
    );
    if (spec.topRadiusLabel) {
      els.push(
        renderLine({ x: cx, y: topY }, { x: cx + rTop, y: topY }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: topY }, { x: cx + rTop, y: topY }, spec.topRadiusLabel, 14, 12, bounds, th)
      );
    }
    if (spec.botRadiusLabel) {
      els.push(
        renderLine({ x: cx, y: botY }, { x: cx + rBot, y: botY }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: botY }, { x: cx + rBot, y: botY }, spec.botRadiusLabel, 10, ryBot + 8, bounds, th)
      );
    }
    if (spec.topHeightLabel) {
      els.push(renderCurvedDim({ x: cx + rTop, y: topY }, { x: cx + rTop, y: midY }, spec.topHeightLabel, -14, -12, bounds, th));
    }
    if (spec.botHeightLabel) {
      els.push(renderCurvedDim({ x: cx + rBot, y: midY }, { x: cx + rBot, y: botY }, spec.botHeightLabel, -16, -14, bounds, th));
    }
  } else if (shape === 'cylinderWithCone') {
    const rx = spec.radius || 54;
    const ry = Math.round(rx * 0.28);
    const cylH = spec.cylHeight || 48;
    const coneH = spec.coneHeight || 62;
    const botY = cy + (cylH + coneH) / 2 - 12;
    const midY = botY - cylH;
    const apex = { x: cx, y: midY - coneH };
    expandBounds(bounds, cx - rx, apex.y, 10);
    expandBounds(bounds, cx + rx, botY + ry, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx + rx)} ${fmt(midY)} L ${fmt(cx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx - rx)} ${fmt(botY)} L ${fmt(cx - rx)} ${fmt(midY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      renderEllipseArc(cx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rx, ry, false, th.outline, sw, false),
      renderEllipseArc(cx, midY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, midY, rx, ry, false, th.outline, sw, false),
      renderLine({ x: cx - rx, y: midY }, { x: cx - rx, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + rx, y: midY }, { x: cx + rx, y: botY }, th.outline, sw, false),
      renderLine(apex, { x: cx - rx, y: midY }, th.outline, sw, false),
      renderLine(apex, { x: cx + rx, y: midY }, th.outline, sw, false)
    );
    if (spec.totalHeightLabel) {
      const O = { x: cx, y: botY };
      els.push(
        renderLine(apex, O, th.outline, 1.4, false),
        renderRightAngle(O, apex, { x: cx + rx, y: botY }, 8, th.rightAngle),
        renderCurvedDim(apex, O, spec.totalHeightLabel, 18, 16, bounds, th)
      );
    }
    if (spec.cylHeightLabel) {
      els.push(renderCurvedDim({ x: cx + rx, y: midY }, { x: cx + rx, y: botY }, spec.cylHeightLabel, -16, -14, bounds, th));
    }
    if (spec.radiusLabel) {
      els.push(
        renderLine({ x: cx, y: botY }, { x: cx + rx, y: botY }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: botY }, { x: cx + rx, y: botY }, spec.radiusLabel, -14, -12, bounds, th)
      );
    }
  } else if (shape === 'cylinderWithSphere') {
    const r = spec.radius || 54;
    const ry = Math.round(r * 0.28);
    const h = r * 2;
    const topY = cy - h / 2;
    const botY = cy + h / 2;
    expandBounds(bounds, cx - r, topY - ry, 10);
    expandBounds(bounds, cx + r, botY + ry, 10);
    const sphFill = th.resolveFill(spec.sphereShade !== undefined ? spec.sphereShade : 'gray', null);
    els.push(
      `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${sphFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(r)}" ry="${fmt(ry)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, r, ry, false, th.outline, sw, false),
      renderLine({ x: cx - r, y: topY }, { x: cx - r, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + r, y: topY }, { x: cx + r, y: botY }, th.outline, sw, false)
    );
    if (spec.radiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(botY)}" r="2.4" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: botY }, { x: cx + r, y: botY }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: botY }, { x: cx + r, y: botY }, spec.radiusLabel, -14, -12, bounds, th)
      );
    }
    if (spec.heightLabel) {
      els.push(renderCurvedDim({ x: cx + r, y: topY }, { x: cx + r, y: botY }, spec.heightLabel, -18, -14, bounds, th));
    }
  } else if (shape === 'hemisphereWithCone') {
    const r = spec.radius || 58;
    const ry = Math.round(r * 0.28);
    const botY = cy;
    const apex = { x: cx, y: botY + Math.round(r * 1.45) };
    expandBounds(bounds, cx - r, botY - r, 10);
    expandBounds(bounds, cx + r, apex.y, 10);
    els.push(
      `<path d="M ${fmt(cx - r)} ${fmt(botY)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(cx + r)} ${fmt(botY)} L ${fmt(apex.x)} ${fmt(apex.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, r, ry, false, th.outline, sw, false),
      `<circle cx="${fmt(cx)}" cy="${fmt(botY)}" r="2.4" fill="${th.pointText}" />`,
      renderLine({ x: cx, y: botY }, { x: cx + r, y: botY }, th.outline, 1.3, true),
      renderLine(apex, { x: cx, y: botY }, th.outline, 1.3, true),
      renderRightAngle({ x: cx, y: botY }, apex, { x: cx + r, y: botY }, 8, th.rightAngle)
    );
    if (spec.radiusLabel) {
      els.push(renderCurvedDim({ x: cx, y: botY }, { x: cx + r, y: botY }, spec.radiusLabel, 16, 14, bounds, th));
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim({ x: cx + r, y: botY }, apex, spec.slantLabel, -16, -14, bounds, th));
    }
  } else if (shape === 'doubleCone') {
    const rx = spec.radius || 50;
    const ry = Math.round(rx * 0.26);
    const hTop = spec.topHeight || 62;
    const hBot = spec.botHeight || 62;
    const topApex = { x: cx, y: cy - hTop };
    const botApex = { x: cx, y: cy + hBot };
    expandBounds(bounds, cx - rx, topApex.y, 10);
    expandBounds(bounds, cx + rx, botApex.y, 10);
    if (shadeFill !== 'none') {
      els.push(renderPolygonShape([topApex, { x: cx + rx, y: cy }, botApex, { x: cx - rx, y: cy }], shadeFill, 'none', 0, false));
    }
    els.push(
      renderEllipseArc(cx, cy, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, cy, rx, ry, false, th.outline, sw, false),
      renderLine(topApex, { x: cx - rx, y: cy }, th.outline, sw, false),
      renderLine(topApex, { x: cx + rx, y: cy }, th.outline, sw, false),
      renderLine(botApex, { x: cx - rx, y: cy }, th.outline, sw, false),
      renderLine(botApex, { x: cx + rx, y: cy }, th.outline, sw, false)
    );
    if (spec.showAxis) {
      els.push(
        renderLine(topApex, botApex, th.outline, 1.4, true),
        renderRightAngle({ x: cx, y: cy }, topApex, { x: cx + rx, y: cy }, 8, th.rightAngle)
      );
    }
    if (spec.radiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.2" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: cy }, { x: cx + rx, y: cy }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: cy }, { x: cx + rx, y: cy }, spec.radiusLabel, -12, -12, bounds, th)
      );
    }
    if (spec.topHeightLabel) {
      els.push(renderCurvedDim(topApex, { x: cx, y: cy }, spec.topHeightLabel, 14, 14, bounds, th));
    }
    if (spec.botHeightLabel) {
      els.push(renderCurvedDim({ x: cx, y: cy }, botApex, spec.botHeightLabel, 14, 14, bounds, th));
    }
    if (spec.topSlantLabel) {
      els.push(renderCurvedDim(topApex, { x: cx + rx, y: cy }, spec.topSlantLabel, -14, -14, bounds, th));
    }
    if (spec.botSlantLabel) {
      els.push(renderCurvedDim({ x: cx + rx, y: cy }, botApex, spec.botSlantLabel, -14, -14, bounds, th));
    }
  } else if (shape === 'cutCone') {
    const r = spec.radius || 46;
    const ry = Math.round(r * 0.28);
    const h = spec.height || 106;
    const apex = { x: cx, y: cy - h / 2 };
    const botY = cy + h / 2;
    const O = { x: cx, y: botY };
    const A = { x: cx + 12, y: botY + ry * 0.92 };
    const B = { x: cx + r * 0.85, y: botY - ry * 0.48 };
    expandBounds(bounds, cx - r, apex.y, 10);
    expandBounds(bounds, cx + r, botY + ry, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx - r)} ${fmt(botY)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(A.x)} ${fmt(A.y)} L ${fmt(O.x)} ${fmt(O.y)} L ${fmt(B.x)} ${fmt(B.y)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(cx + r)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      renderEllipseArc(cx, botY, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      `<path d="M ${fmt(cx - r)} ${fmt(botY)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(A.x)} ${fmt(A.y)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<path d="M ${fmt(B.x)} ${fmt(B.y)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(cx + r)} ${fmt(botY)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine(apex, { x: cx - r, y: botY }, th.outline, sw, false),
      renderLine(apex, { x: cx + r, y: botY }, th.outline, sw, false),
      renderLine(apex, O, th.outline, 1.5, false),
      renderLine(apex, A, th.outline, sw, false),
      renderLine(apex, B, th.outline, sw, false),
      renderLine(O, A, th.outline, 1.4, true),
      renderLine(O, B, th.outline, 1.4, true),
      renderRightAngle(O, A, B, 7, th.rightAngle),
      renderMathText('C', apex.x, apex.y - 12, { fontSize: 15, italic: true, fill: th.pointText }),
      renderMathText('O', O.x - 10, O.y + 4, { fontSize: 15, italic: true, fill: th.pointText }),
      renderMathText('A', A.x - 2, A.y + 12, { fontSize: 15, italic: true, fill: th.pointText }),
      renderMathText('B', B.x + 12, B.y + 2, { fontSize: 15, italic: true, fill: th.pointText })
    );
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 3. 회전체 단면 생성 평면도형 + 회전축 l 도구
 */
function drawRotationProfile(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const axisX = spec.axisX != null ? spec.axisX : 165;
  const bounds = createBounds();
  const els = [];
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);
  const profile = spec.profile || 'rightTriangle';

  let minY = 60;
  let maxY = 160;

  if (profile === 'rightTriangle' && !(Array.isArray(spec.vertices) && !spec.profile)) { // vertices 를 주면 그 모양을 그린다 (11/28 lint)
    const w = spec.widthPx || 64;
    const h = spec.heightPx || 96;
    const gap = spec.gap || 0;
    const yTop = 55;
    const yBot = yTop + h;
    minY = yTop;
    maxY = yBot;
    const xRight = axisX - gap;
    const xLeft = xRight - w;
    const T = { x: xRight, y: yTop };
    const B = { x: xRight, y: yBot };
    const L = spec.rightAtTop ? { x: xLeft, y: yTop } : { x: xLeft, y: yBot };
    const R = spec.rightAtTop ? T : B;
    const V = spec.rightAtTop ? B : T;
    [T, B, L].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      renderPolygonShape([T, B, L], shadeFill, th.outline, sw, false),
      renderRightAngle(R, L, V, 9, th.rightAngle)
    );
    if (spec.widthLabel) {
      els.push(renderCurvedDim(L, R, spec.widthLabel, spec.rightAtTop ? -14 : 14, spec.rightAtTop ? -12 : 12, bounds, th));
    }
    if (spec.heightLabel) {
      els.push(renderCurvedDim(T, B, spec.heightLabel, -16, -14, bounds, th));
    }
    if (spec.hypLabel) {
      els.push(renderCurvedDim(L, V, spec.hypLabel, spec.rightAtTop ? 14 : -14, spec.rightAtTop ? 14 : -14, bounds, th));
    }
  } else if (profile === 'rectangle') {
    const w = spec.widthPx || 52;
    const h = spec.heightPx || 92;
    const gap = spec.gap || 0;
    const yTop = 55;
    const yBot = yTop + h;
    minY = yTop;
    maxY = yBot;
    const xRight = axisX - gap;
    const xLeft = xRight - w;
    const TL = { x: xLeft, y: yTop };
    const TR = { x: xRight, y: yTop };
    const BR = { x: xRight, y: yBot };
    const BL = { x: xLeft, y: yBot };
    [TL, TR, BR, BL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      renderPolygonShape([TL, TR, BR, BL], shadeFill, th.outline, sw, false),
      renderRightAngle(TL, TR, BL, 8, th.rightAngle),
      renderRightAngle(TR, TL, BR, 8, th.rightAngle),
      renderRightAngle(BL, TL, BR, 8, th.rightAngle),
      renderRightAngle(BR, TR, BL, 8, th.rightAngle)
    );
    if (spec.widthLabel) {
      els.push(renderCurvedDim(TL, TR, spec.widthLabel, -14, -12, bounds, th));
    }
    if (spec.heightLabel) {
      els.push(renderCurvedDim(TL, BL, spec.heightLabel, 16, 14, bounds, th));
    }
  } else if (profile === 'trapezoid') {
    const topW = spec.topWidthPx || 36;
    const botW = spec.botWidthPx || 68;
    const h = spec.heightPx || 86;
    const gap = spec.gap || 0;
    const yTop = 55;
    const yBot = yTop + h;
    minY = yTop;
    maxY = yBot;
    const xRight = axisX - gap;
    const TL = { x: xRight - topW, y: yTop };
    const TR = { x: xRight, y: yTop };
    const BR = { x: xRight, y: yBot };
    const BL = { x: xRight - botW, y: yBot };
    [TL, TR, BR, BL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      renderPolygonShape([TL, TR, BR, BL], shadeFill, th.outline, sw, false),
      renderRightAngle(TR, TL, BR, 8, th.rightAngle),
      renderRightAngle(BR, TR, BL, 8, th.rightAngle)
    );
    if (spec.topLabel) els.push(renderCurvedDim(TL, TR, spec.topLabel, -14, -12, bounds, th));
    if (spec.botLabel) els.push(renderCurvedDim(BL, BR, spec.botLabel, 14, 12, bounds, th));
    if (spec.heightLabel) els.push(renderCurvedDim(TR, BR, spec.heightLabel, 16, 14, bounds, th));
  } else if (profile === 'quarterCircle' || profile === 'semicircle') {
    const r = spec.radiusPx || 68;
    const yTop = 55;
    const yBot = yTop + (profile === 'semicircle' ? r * 2 : r);
    minY = yTop;
    maxY = yBot;
    const C = { x: axisX, y: profile === 'semicircle' ? yTop + r : yTop };
    const P1 = { x: axisX, y: yTop };
    const P2 = { x: axisX, y: yBot };
    if (profile === 'semicircle') {
      expandBounds(bounds, axisX - r, yTop, 12);
      expandBounds(bounds, axisX, yBot, 12);
      els.push(
        `<path d="M ${fmt(P1.x)} ${fmt(P1.y)} A ${fmt(r)} ${fmt(r)} 0 0 0 ${fmt(P2.x)} ${fmt(P2.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
      );
      if (spec.radiusLabel) {
        els.push(renderCurvedDim(C, { x: axisX - r, y: C.y }, spec.radiusLabel, -14, -12, bounds, th));
      }
    } else {
      const L = { x: axisX - r, y: yTop };
      [C, L, P2].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
      els.push(
        `<path d="M ${fmt(C.x)} ${fmt(C.y)} L ${fmt(L.x)} ${fmt(L.y)} A ${fmt(r)} ${fmt(r)} 0 0 0 ${fmt(P2.x)} ${fmt(P2.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
        renderRightAngle(C, L, P2, 8, th.rightAngle)
      );
      if (spec.radiusLabel) {
        els.push(renderCurvedDim(C, L, spec.radiusLabel, 14, 12, bounds, th));
      }
      if (spec.heightLabel) {
        els.push(renderCurvedDim(C, P2, spec.heightLabel, -16, -14, bounds, th));
      }
    }
  } else if (profile === 'quarterWithRect') {
    const r = spec.radiusPx || 44;
    const h = spec.rectHeightPx || 68;
    const yTop = 50;
    const yMid = yTop + r;
    const yBot = yMid + h;
    minY = yTop;
    maxY = yBot;
    const T = { x: axisX, y: yTop };
    const M = { x: axisX, y: yMid };
    const L = { x: axisX - r, y: yMid };
    const BL = { x: axisX - r, y: yBot };
    const BR = { x: axisX, y: yBot };
    [T, L, BL, BR].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      `<path d="M ${fmt(T.x)} ${fmt(T.y)} A ${fmt(r)} ${fmt(r)} 0 0 0 ${fmt(L.x)} ${fmt(L.y)} L ${fmt(BL.x)} ${fmt(BL.y)} L ${fmt(BR.x)} ${fmt(BR.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      renderLine(L, M, th.outline, 1.5, false),
      renderRightAngle(M, T, L, 7, th.rightAngle),
      renderRightAngle(M, L, BR, 7, th.rightAngle),
      renderRightAngle(BR, M, BL, 7, th.rightAngle)
    );
    if (spec.radiusLabel) {
      els.push(
        renderCurvedDim(T, M, spec.radiusLabel, -14, -12, bounds, th),
        renderCurvedDim(L, M, spec.radiusLabel, -10, -10, bounds, th)
      );
    }
    if (spec.rectHeightLabel) {
      els.push(renderCurvedDim(M, BR, spec.rectHeightLabel, -14, -12, bounds, th));
    }
  } else if (profile === 'twoQuarters') {
    const r1 = spec.topRadiusPx || 34;
    const r2 = spec.botRadiusPx || 58;
    const yTop = 48;
    const yMid = yTop + r1;
    const yBot = yMid + r2;
    minY = yTop;
    maxY = yBot;
    const T = { x: axisX, y: yTop };
    const M = { x: axisX, y: yMid };
    const L1 = { x: axisX - r1, y: yMid };
    const L2 = { x: axisX - r2, y: yMid };
    const B = { x: axisX, y: yBot };
    [T, L2, B].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      `<path d="M ${fmt(T.x)} ${fmt(T.y)} A ${fmt(r1)} ${fmt(r1)} 0 0 0 ${fmt(L1.x)} ${fmt(L1.y)} L ${fmt(L2.x)} ${fmt(L2.y)} A ${fmt(r2)} ${fmt(r2)} 0 0 0 ${fmt(B.x)} ${fmt(B.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      renderLine(L1, M, th.outline, 1.4, false),
      renderRightAngle(M, T, L1, 7, th.rightAngle)
    );
    if (spec.topLabel) els.push(renderCurvedDim(T, M, spec.topLabel, -14, -12, bounds, th));
    if (spec.botLabel) els.push(renderCurvedDim(M, B, spec.botLabel, -14, -12, bounds, th));
    if (spec.diffLabel) els.push(renderCurvedDim(L2, L1, spec.diffLabel, 12, 12, bounds, th));
  } else if (Array.isArray(spec.vertices)) {
    const pts = spec.vertices;
    pts.forEach((p) => {
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
      expandBounds(bounds, p.x, p.y, 12);
    });
    els.push(renderPolygonShape(pts, shadeFill, th.outline, sw, false));
    if (spec.dimensions) {
      spec.dimensions.forEach((d) => {
        els.push(renderCurvedDim(d.from, d.to, d.label, d.curveOffset, d.labelOffset, bounds, th));
      });
    }
    if (spec.rightAngles) {
      spec.rightAngles.forEach((ra) => {
        els.push(renderRightAngle(ra.vertex, ra.from, ra.to, ra.size || 8, th.rightAngle));
      });
    }
    if (spec.labels) {
      spec.labels.forEach((lb) => {
        expandBounds(bounds, lb.x, lb.y, 10);
        els.push(renderMathText(lb.text, lb.x, lb.y, { fontSize: 15, italic: true, fill: th.pointText }));
      });
    }
  }

  els.push(renderRotationAxis(axisX, minY - 22, maxY + 18, spec.axisLabel || 'l', bounds, th));
  return wrapSvg(els, bounds, spec);
}

/**
 * 4. 전개도 도구 (정육면체, 정사면체, 정팔면체, 정십이면체, 삼각기둥, 사각뿔, 원기둥, 원뿔, 원뿔대)
 */
function drawNet(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 150;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];
  const solid = spec.solid || 'cube';
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);

  if (solid === 'cube') {
    const cells = spec.cells || [
      [0, 1],
      [1, 0], [1, 1], [1, 2], [1, 3],
      [2, 3]
    ]; // [col, row]
    const s = spec.cellSize || 34;
    const ox = cx - 2 * s;
    const oy = cy - 1.5 * s;
    const set = new Set(cells.map(([c, r]) => `${c},${r}`));

    cells.forEach(([c, r]) => {
      const x = ox + c * s;
      const y = oy + r * s;
      expandBounds(bounds, x, y, 8);
      expandBounds(bounds, x + s, y + s, 8);
      if (shadeFill !== 'none') {
        els.push(`<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(s)}" height="${fmt(s)}" fill="${shadeFill}" />`);
      }
    });

    // 공유 변은 점선, 외곽 변은 실선
    const drawn = new Set();
    cells.forEach(([c, r]) => {
      const x = ox + c * s;
      const y = oy + r * s;
      const edges = [
        { k: `h:${c},${r}`, p1: { x, y }, p2: { x: x + s, y }, adj: set.has(`${c},${r - 1}`) },
        { k: `h:${c},${r + 1}`, p1: { x, y: y + s }, p2: { x: x + s, y: y + s }, adj: set.has(`${c},${r + 1}`) },
        { k: `v:${c},${r}`, p1: { x, y }, p2: { x, y: y + s }, adj: set.has(`${c - 1},${r}`) },
        { k: `v:${c + 1},${r}`, p1: { x: x + s, y }, p2: { x: x + s, y: y + s }, adj: set.has(`${c + 1},${r}`) }
      ];
      edges.forEach((e) => {
        if (drawn.has(e.k)) return;
        drawn.add(e.k);
        els.push(renderLine(e.p1, e.p2, th.outline, e.adj ? HIDDEN_STROKE_WIDTH : sw, e.adj));
      });
    });

    if (spec.gridLabels) {
      spec.gridLabels.forEach((lb) => {
        // 꼭짓점 둘레 네 칸 중 면이 없는 쪽에 쓴다
        let qx = (lb.dx || 0) < 0 ? -1 : 1, qy = (lb.dy || 0) < 0 ? -1 : 1;
        const used = (x, y) => set.has(`${lb.col + (x < 0 ? -1 : 0)},${lb.row + (y < 0 ? -1 : 0)}`);
        if (used(qx, qy)) {
          const free = [[qx, -qy], [-qx, qy], [-qx, -qy]].find(([x, y]) => !used(x, y));
          if (free) [qx, qy] = free;
        }
        const lx = ox + lb.col * s + qx * 8;
        const ly = oy + lb.row * s + qy * 8;
        expandBounds(bounds, lx, ly, 12);
        els.push(renderMathText(lb.text, lx, ly, { fontSize: 14, italic: true, fill: th.pointText }));
      });
    }
  } else if (solid === 'tetrahedron') {
    const side = spec.side || 62;
    const h = (side * Math.sqrt(3)) / 2;
    const A = { x: cx, y: cy - h };
    const B = { x: cx - side / 2, y: cy };
    const C = { x: cx + side / 2, y: cy };
    const D = { x: cx - side, y: cy + h };
    const E = { x: cx, y: cy + h };
    const F = { x: cx + side, y: cy + h };
    [A, B, C, D, E, F].forEach((p) => expandBounds(bounds, p.x, p.y, 14));
    els.push(
      renderPolygonShape([A, F, D], shadeFill, th.outline, sw, false),
      renderLine(B, C, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(B, E, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(C, E, th.outline, HIDDEN_STROKE_WIDTH, true)
    );
    if (spec.showLabels !== false) {
      const names = spec.vertexNames || ['A', 'B', 'C', 'D', 'E', 'F'];
      const coords = [
        { p: A, dx: 0, dy: -12 },
        { p: B, dx: -12, dy: -2 },
        { p: C, dx: 12, dy: -2 },
        { p: D, dx: -12, dy: 8 },
        { p: E, dx: 0, dy: 14 },
        { p: F, dx: 12, dy: 8 }
      ];
      coords.forEach((c, i) => {
        if (names[i]) {
          els.push(renderMathText(names[i], c.p.x + c.dx, c.p.y + c.dy, { fontSize: 15, italic: true, fill: th.pointText }));
        }
      });
    }
  } else if (solid === 'octahedron') {
    const s = spec.side || 36;
    const h = (s * Math.sqrt(3)) / 2;
    const x0 = cx - s * 1.5;
    const y0 = cy - h * 0.5;
    // 중앙 6개 삼각형 띠 + 위 1개 + 아래 1개
    const row0 = [0, 1, 2, 3].map((i) => ({ x: x0 + i * s + s * 0.5, y: y0 }));
    const row1 = [0, 1, 2, 3].map((i) => ({ x: x0 + i * s, y: y0 + h }));
    const topPeak = { x: row0[3].x - s * 0.5, y: y0 - h };
    const botPeak = { x: row1[0].x + s * 0.5, y: y0 + 2 * h };
    const tris = [
      [row1[0], row0[0], row1[1]],
      [row0[0], row0[1], row1[1]],
      [row1[1], row0[1], row1[2]],
      [row0[1], row0[2], row1[2]],
      [row1[2], row0[2], row1[3]],
      [row0[2], row0[3], row1[3]],
      [row0[2], topPeak, row0[3]],
      [row1[0], row1[1], botPeak]
    ];
    tris.flat().forEach((p) => expandBounds(bounds, p.x, p.y, 10));
    tris.forEach((t) => els.push(renderPolygonShape(t, shadeFill, 'none', 0, false)));
    // 외곽 실선
    const outer = [row1[0], row0[0], row0[2], topPeak, row0[3], row1[3], row1[1], botPeak];
    els.push(renderPolygonShape(outer, 'none', th.outline, sw, false));
    // 내부 접는선
    [
      [row0[0], row1[1]], [row1[1], row0[1]], [row0[1], row1[2]],
      [row1[2], row0[2]], [row0[2], row1[3]], [row0[2], row0[3]], [row1[0], row1[1]]
    ].forEach(([p1, p2]) => els.push(renderLine(p1, p2, th.outline, HIDDEN_STROKE_WIDTH, true)));
  } else if (solid === 'dodecahedron') {
    const r = spec.radius || 24;
    const d2 = 2 * r * Math.cos(rad(36)); // 이웃한 두 면의 중심 거리
    const nums = spec.faceNumbers || [];
    const step = (p, ang) => ({ x: p.x + d2 * Math.cos(rad(ang)), y: p.y + d2 * Math.sin(rad(ang)) });
    const faces = [];
    const cL = { x: cx - 60, y: cy };
    faces.push({ c: cL, rot: -90, num: nums[5] });
    // 왼쪽 꽃: 가운데 면을 각 변에 대해 뒤집은 5개 면 (꼭짓점이 바깥을 향한다)
    for (let i = 0; i < 5; i++) {
      const ang = -54 + i * 72;
      faces.push({ c: step(cL, ang), rot: ang, num: nums[i] });
    }
    // 오른쪽 꽃: 왼쪽 꽃의 오른쪽 면(방향 18°)의 -18° 변에 이어 붙인다
    const q = step(faces[2].c, -18);
    const cR = step(q, 18);
    faces.push({ c: q, rot: 198, num: nums[7] });
    faces.push({ c: cR, rot: 18, num: nums[11] });
    const rest = [6, 8, 9, 10];
    let k = 0;
    for (let i = 0; i < 5; i++) {
      const ang = 54 + i * 72;
      const c = step(cR, ang);
      if (Math.hypot(c.x - q.x, c.y - q.y) < 1) continue;
      faces.push({ c, rot: ang, num: nums[rest[k++]] });
    }
    const edges = new Map();
    faces.forEach((f) => {
      const pts = [0, 1, 2, 3, 4].map((i) => {
        const a = rad(f.rot + i * 72);
        return { x: f.c.x + r * Math.cos(a), y: f.c.y + r * Math.sin(a) };
      });
      pts.forEach((p) => expandBounds(bounds, p.x, p.y, 8));
      els.push(renderPolygonShape(pts, shadeFill, 'none', 0, false));
      pts.forEach((p, i) => {
        const n = pts[(i + 1) % 5];
        const key = `${Math.round((p.x + n.x) / 2)},${Math.round((p.y + n.y) / 2)}`;
        if (edges.has(key)) edges.get(key).shared = true;
        else edges.set(key, { p, n, shared: false });
      });
    });
    // 접는 선은 점선, 바깥 둘레는 실선
    edges.forEach((e) => els.push(renderLine(e.p, e.n, th.outline, e.shared ? HIDDEN_STROKE_WIDTH : sw, e.shared)));
    faces.forEach((f) => {
      if (f.num != null) els.push(renderMathText(String(f.num), f.c.x, f.c.y, { fontSize: 13, fill: th.classifyLabel(String(f.num)) }));
    });
  } else if (solid === 'prism') {
    const w1 = spec.w1 || 36;
    const w2 = spec.w2 || 54;
    const w3 = spec.w3 || 36;
    const h = spec.heightPx || 68;
    const triH = spec.triHeight || 38;
    const x0 = cx - (w1 + w2 + w3) / 2;
    const yTop = cy - h / 2;
    const yBot = cy + h / 2;
    const x1 = x0 + w1;
    const x2 = x1 + w2;
    const x3 = x2 + w3;
    const apexX = x1 + (spec.apexOffset != null ? spec.apexOffset : w2 * 0.35);
    const Ptop = { x: apexX, y: yTop - triH };
    const Pbot = { x: apexX, y: yBot + triH };
    [
      { x: x0, y: yTop }, { x: x3, y: yBot }, Ptop, Pbot
    ].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    if (shadeFill !== 'none') {
      els.push(
        `<rect x="${fmt(x0)}" y="${fmt(yTop)}" width="${fmt(w1 + w2 + w3)}" height="${fmt(h)}" fill="${shadeFill}" />`,
        renderPolygonShape([{ x: x1, y: yTop }, Ptop, { x: x2, y: yTop }], shadeFill, 'none', 0, false),
        renderPolygonShape([{ x: x1, y: yBot }, Pbot, { x: x2, y: yBot }], shadeFill, 'none', 0, false)
      );
    }
    els.push(
      renderLine({ x: x0, y: yTop }, { x: x1, y: yTop }, th.outline, sw, false),
      renderLine({ x: x2, y: yTop }, { x: x3, y: yTop }, th.outline, sw, false),
      renderLine({ x: x0, y: yBot }, { x: x1, y: yBot }, th.outline, sw, false),
      renderLine({ x: x2, y: yBot }, { x: x3, y: yBot }, th.outline, sw, false),
      renderLine({ x: x0, y: yTop }, { x: x0, y: yBot }, th.outline, sw, false),
      renderLine({ x: x3, y: yTop }, { x: x3, y: yBot }, th.outline, sw, false),
      renderLine({ x: x1, y: yTop }, { x: x1, y: yBot }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: x2, y: yTop }, { x: x2, y: yBot }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: x1, y: yTop }, { x: x2, y: yTop }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: x1, y: yBot }, { x: x2, y: yBot }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: x1, y: yTop }, Ptop, th.outline, sw, false),
      renderLine({ x: x2, y: yTop }, Ptop, th.outline, sw, false),
      renderLine({ x: x1, y: yBot }, Pbot, th.outline, sw, false),
      renderLine({ x: x2, y: yBot }, Pbot, th.outline, sw, false)
    );
    if (spec.rightAngleTop) {
      els.push(renderRightAngle(Ptop, { x: x1, y: yTop }, { x: x2, y: yTop }, 8, th.rightAngle));
      els.push(renderRightAngle(Pbot, { x: x1, y: yBot }, { x: x2, y: yBot }, 8, th.rightAngle));
    }
    if (spec.topLeftLabel) els.push(renderCurvedDim({ x: x1, y: yTop }, Ptop, spec.topLeftLabel, -12, -12, bounds, th));
    if (spec.topRightLabel) els.push(renderCurvedDim(Ptop, { x: x2, y: yTop }, spec.topRightLabel, -12, -12, bounds, th));
    if (spec.baseLabel) els.push(renderCurvedDim({ x: x1, y: yTop }, { x: x2, y: yTop }, spec.baseLabel, 12, 12, bounds, th));
    if (spec.sideW1Label) els.push(renderCurvedDim({ x: x0, y: yTop }, { x: x1, y: yTop }, spec.sideW1Label, -12, -12, bounds, th));
    if (spec.sideW3Label) els.push(renderCurvedDim({ x: x2, y: yTop }, { x: x3, y: yTop }, spec.sideW3Label, -12, -12, bounds, th));
    if (spec.heightLabel) els.push(renderCurvedDim({ x: x3, y: yTop }, { x: x3, y: yBot }, spec.heightLabel, -16, -14, bounds, th));
  } else if (solid === 'pyramid') {
    const b = spec.baseSize || 42;
    const h = spec.slantHeight || 62;
    const xL = cx - b / 2;
    const xR = cx + b / 2;
    const yT = cy - b / 2;
    const yB = cy + b / 2;
    const PTop = { x: cx, y: yT - h };
    const PBot = { x: cx, y: yB + h };
    const PLeft = { x: xL - h, y: cy };
    const PRight = { x: xR + h, y: cy };
    [PTop, PBot, PLeft, PRight].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    if (spec.sheetLabel) {
      const sx0 = xL - h;
      const sy0 = yT - h;
      const sLen = b + 2 * h;
      els.push(
        `<rect x="${fmt(sx0)}" y="${fmt(sy0)}" width="${fmt(sLen)}" height="${fmt(sLen)}" fill="none" stroke="${th.outline}" stroke-width="1.3" stroke-dasharray="4,4" />`,
        renderCurvedDim({ x: sx0, y: sy0 + sLen }, { x: sx0 + sLen, y: sy0 + sLen }, spec.sheetLabel, 14, 12, bounds, th)
      );
    }
    const polyPts = [
      { x: xL, y: yT }, PTop, { x: xR, y: yT }, PRight,
      { x: xR, y: yB }, PBot, { x: xL, y: yB }, PLeft
    ];
    els.push(
      renderPolygonShape(polyPts, shadeFill, th.outline, sw, false),
      `<rect x="${fmt(xL)}" y="${fmt(yT)}" width="${fmt(b)}" height="${fmt(b)}" fill="none" stroke="${th.outline}" stroke-width="${HIDDEN_STROKE_WIDTH}" stroke-dasharray="4,4" />`
    );
    if (spec.baseLabel) {
      els.push(renderMathText(spec.baseLabel, cx, yT - 10, { fontSize: 14, fill: th.classifyLabel(spec.baseLabel) }));
    }
    if (spec.slantLabel) {
      const foot = { x: xR, y: cy };
      els.push(
        renderLine(foot, PRight, th.outline, 1.4, true),
        renderRightAngle(foot, { x: xR, y: yT }, PRight, 7, th.rightAngle),
        renderMathText(spec.slantLabel, (xR + PRight.x) / 2, cy + 12, { fontSize: 14, fill: th.classifyLabel(spec.slantLabel) })
      );
    }
    if (spec.ticks) {
      const col = th.getGroupColor(`ticks-${spec.ticks}`);
      els.push(
        renderTicks({ x: xL, y: yT }, PTop, spec.ticks, col),
        renderTicks({ x: xR, y: yT }, PTop, spec.ticks, col),
        renderTicks({ x: xL, y: yB }, PBot, spec.ticks, col),
        renderTicks({ x: xR, y: yB }, PBot, spec.ticks, col)
      );
    }
  } else if (solid === 'cylinder') {
    const rw = spec.rectWidth || 108;
    const rh = spec.rectHeight || 62;
    const cr = spec.circleRadius || 20;
    const xL = cx - rw / 2;
    const xR = cx + rw / 2;
    const yT = cy - rh / 2;
    const yB = cy + rh / 2;
    // 밑면 원은 옆면 가로 안에 둔다(범위 밖 값이면 원이 떨어져 잘림, 11/28)
    const inRect = (x) => Math.min(xR - cr, Math.max(xL + cr, x));
    const topCx = inRect(spec.topCx != null ? cx + spec.topCx : xL + rw * 0.35);
    const botCx = inRect(spec.botCx != null ? cx + spec.botCx : xL + rw * 0.65);
    expandBounds(bounds, xL, yT - 2 * cr, 10);
    expandBounds(bounds, xR, yB + 2 * cr, 10);

    els.push(
      `<rect x="${fmt(xL)}" y="${fmt(yT)}" width="${fmt(rw)}" height="${fmt(rh)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(topCx)}" cy="${fmt(yT - cr)}" r="${fmt(cr)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(botCx)}" cy="${fmt(yB + cr)}" r="${fmt(cr)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.pathType === 'diagonal') {
      els.push(renderLine({ x: xL, y: yB }, { x: xR, y: yT }, th.unknown, sw, false));
    } else if (spec.pathType === 'double') {
      const yM = cy;
      els.push(
        renderLine({ x: xL, y: yB }, { x: xR, y: yM }, th.unknown, sw, false),
        renderLine({ x: xL, y: yM }, { x: xR, y: yT }, th.unknown, sw, false)
      );
    } else if (spec.pathType === 'vshape') {
      els.push(
        renderLine({ x: xL, y: yB }, { x: cx, y: yT }, th.unknown, sw, false),
        renderLine({ x: cx, y: yT }, { x: xR, y: yB }, th.unknown, sw, false)
      );
    }
    if (spec.showCornerLabels) {
      els.push(
        renderMathText('B', xL - 10, yT, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('B', xR + 10, yT, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('A', xL - 10, yB, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('A', xR + 10, yB, { fontSize: 14, italic: true, fill: th.pointText })
      );
    }
    if (spec.widthLabel) { // 치수선은 가로 전체(아래 원 뒤로 지남), 글자는 원이 없는 쪽 가운데 (11/28 Flash 2차)
      const lx = botCx > cx ? (xL + botCx - cr) / 2 : (botCx + cr + xR) / 2, ly = yB + 18;
      expandBounds(bounds, lx, ly, 14);
      els.splice(1, 0, `<path d="M ${fmt(xL)} ${fmt(yB)} Q ${fmt(xL + 6)} ${fmt(ly)} ${fmt(xL + 22)} ${fmt(ly)} L ${fmt(xR - 22)} ${fmt(ly)} Q ${fmt(xR - 6)} ${fmt(ly)} ${fmt(xR)} ${fmt(yB)}" fill="none" stroke="${th.outline}" stroke-width="0.9" stroke-dasharray="4,3" />`);
      els.push(
        `<rect x="${fmt(lx - 24)}" y="${fmt(ly - 8)}" width="48" height="16" fill="#FFFFFF" />`,
        renderMathText(spec.widthLabel, lx, ly, { fontSize: 13, fill: th.pointText }));
    }
    if (spec.heightLabel) els.push(renderCurvedDim({ x: xR, y: yT }, { x: xR, y: yB }, spec.heightLabel, -14, -12, bounds, th));
  } else if (solid === 'cone') {
    const R = spec.slantPx || 82;
    const angleDeg = spec.angle || 120;
    const half = rad(angleDeg / 2);
    const O = { x: cx, y: cy - 30 };
    const A = { x: O.x + R * Math.cos(Math.PI / 2 + half), y: O.y + R * Math.sin(Math.PI / 2 + half) };
    const B = { x: O.x + R * Math.cos(Math.PI / 2 - half), y: O.y + R * Math.sin(Math.PI / 2 - half) };
    const rSmall = spec.baseRadiusPx || 24;
    const C = { x: O.x, y: O.y + R + rSmall };
    [O, A, B, { x: C.x, y: C.y + rSmall }].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    els.push(
      `<path d="M ${fmt(O.x)} ${fmt(O.y)} L ${fmt(A.x)} ${fmt(A.y)} A ${fmt(R)} ${fmt(R)} 0 ${angleDeg > 180 ? 1 : 0} 0 ${fmt(B.x)} ${fmt(B.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      `<circle cx="${fmt(C.x)}" cy="${fmt(C.y)}" r="${fmt(rSmall)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.angleLabel) {
      els.push(renderAngleArc(O, A, B, { label: spec.angleLabel, radius: 18, labelDistance: 30 }, bounds, th));
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim(O, B, spec.slantLabel, -14, -12, bounds, th));
    }
    if (spec.baseRadiusLabel) {
      els.push(
        `<circle cx="${fmt(C.x)}" cy="${fmt(C.y)}" r="2.2" fill="${th.pointText}" />`,
        renderLine(C, { x: C.x + rSmall, y: C.y }, th.outline, 1.3, false),
        renderCurvedDim(C, { x: C.x + rSmall, y: C.y }, spec.baseRadiusLabel, 12, 12, bounds, th)
      );
    }
  } else if (solid === 'frustum') {
    const rIn = spec.innerSlantPx || 66;
    const rOut = spec.outerSlantPx || 114;
    const angleDeg = spec.angle || 135;
    const half = rad(angleDeg / 2);
    const O = { x: cx, y: cy - 35 };
    const aL = Math.PI / 2 + half;
    const aR = Math.PI / 2 - half;
    const A = { x: O.x + rIn * Math.cos(aL), y: O.y + rIn * Math.sin(aL) };
    const D = { x: O.x + rIn * Math.cos(aR), y: O.y + rIn * Math.sin(aR) };
    const B = { x: O.x + rOut * Math.cos(aL), y: O.y + rOut * Math.sin(aL) };
    const C = { x: O.x + rOut * Math.cos(aR), y: O.y + rOut * Math.sin(aR) };
    const rTop = spec.topCirclePx || 19;
    const rBot = spec.botCirclePx || 32;
    const cTop = { x: O.x, y: O.y + rIn - rTop };
    const cBot = { x: O.x, y: O.y + rOut + rBot };
    [O, B, C, { x: cBot.x, y: cBot.y + rBot }].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    els.push(
      `<path d="M ${fmt(A.x)} ${fmt(A.y)} L ${fmt(B.x)} ${fmt(B.y)} A ${fmt(rOut)} ${fmt(rOut)} 0 0 0 ${fmt(C.x)} ${fmt(C.y)} L ${fmt(D.x)} ${fmt(D.y)} A ${fmt(rIn)} ${fmt(rIn)} 0 0 1 ${fmt(A.x)} ${fmt(A.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      `<circle cx="${fmt(cTop.x)}" cy="${fmt(cTop.y)}" r="${fmt(rTop)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(cBot.x)}" cy="${fmt(cBot.y)}" r="${fmt(rBot)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine(O, A, th.outline, 1.3, true),
      renderLine(O, D, th.outline, 1.3, true)
    );
    if (spec.angleLabel) {
      els.push(renderAngleArc(O, A, D, { label: spec.angleLabel, radius: 10, labelDistance: 20 }, bounds, th));
    }
    if (spec.innerSlantLabel) {
      els.push(renderCurvedDim(O, D, spec.innerSlantLabel, -12, -12, bounds, th));
    }
    if (spec.outerSlantLabel) {
      els.push(renderCurvedDim(D, C, spec.outerSlantLabel, -12, -12, bounds, th));
    }
    if (spec.topRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cTop.x)}" cy="${fmt(cTop.y)}" r="2" fill="${th.pointText}" />`,
        renderLine(cTop, { x: cTop.x + rTop, y: cTop.y }, th.outline, 1.3, true),
        renderMathText(spec.topRadiusLabel, cTop.x + rTop * 0.45, cTop.y - 7, { fontSize: 14, fill: th.classifyLabel(spec.topRadiusLabel) })
      );
    }
    if (spec.botRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cBot.x)}" cy="${fmt(cBot.y)}" r="2" fill="${th.pointText}" />`,
        renderLine(cBot, { x: cBot.x + rBot, y: cBot.y }, th.outline, 1.3, false),
        renderMathText(spec.botRadiusLabel, cBot.x + rBot * 0.5, cBot.y + 12, { fontSize: 14, fill: th.classifyLabel(spec.botRadiusLabel) })
      );
    }
    if (spec.showCornerLabels) {
      els.push(
        renderMathText('A', A.x - 10, A.y - 8, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('B', B.x - 10, B.y + 10, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('C', C.x + 10, C.y + 10, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('D', D.x + 10, D.y - 8, { fontSize: 14, italic: true, fill: th.pointText })
      );
    }
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 5. 단면 / 투상도 도구 (원뿔 절단선, 단면 모양, 위/앞에서 본 모양 투상도)
 */
function drawCrossSection(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];
  const mode = spec.mode || 'sectionShape';
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);

  if (mode === 'sectionShape') {
    const shape = spec.shape || 'circle';
    if (shape === 'circle') {
      const r = spec.radius || 46;
      expandBounds(bounds, cx - r, cy - r, 10);
      expandBounds(bounds, cx + r, cy + r, 10);
      els.push(`<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`);
      if (spec.radiusLabel) {
        els.push(
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.4" fill="${th.pointText}" />`,
          renderLine({ x: cx, y: cy }, { x: cx + r, y: cy }, th.outline, 1.5, false),
          renderCurvedDim({ x: cx, y: cy }, { x: cx + r, y: cy }, spec.radiusLabel, 13, 12, bounds, th)
        );
      }
    } else if (shape === 'annulus') {
      const rOut = spec.outerRadius || 48;
      const rIn = spec.innerRadius || 20;
      expandBounds(bounds, cx - rOut, cy - rOut, 10);
      expandBounds(bounds, cx + rOut, cy + rOut, 10);
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(rOut)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(rIn)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`
      );
    } else if (shape === 'ellipse') {
      const rx = spec.rx || 52;
      const ry = spec.ry || 26;
      expandBounds(bounds, cx - rx, cy - ry, 10);
      expandBounds(bounds, cx + rx, cy + ry, 10);
      els.push(`<ellipse cx="${fmt(cx)}" cy="${fmt(cy)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" transform="rotate(${spec.rotate || -22} ${fmt(cx)} ${fmt(cy)})" />`);
    } else if (shape === 'rectangle' || shape === 'square') {
      const w = spec.width || 80;
      const h = spec.height || (shape === 'square' ? 80 : 60);
      const x0 = cx - w / 2;
      const y0 = cy - h / 2;
      const TL = { x: x0, y: y0 };
      const TR = { x: x0 + w, y: y0 };
      const BR = { x: x0 + w, y: y0 + h };
      const BL = { x: x0, y: y0 + h };
      [TL, BR].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
      els.push(
        `<rect x="${fmt(x0)}" y="${fmt(y0)}" width="${fmt(w)}" height="${fmt(h)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
        renderRightAngle(TL, TR, BL, 8, th.rightAngle),
        renderRightAngle(TR, TL, BR, 8, th.rightAngle),
        renderRightAngle(BL, TL, BR, 8, th.rightAngle),
        renderRightAngle(BR, TR, BL, 8, th.rightAngle)
      );
      if (spec.widthLabel) els.push(renderCurvedDim(BL, BR, spec.widthLabel, 14, 12, bounds, th));
      if (spec.heightLabel) els.push(renderCurvedDim(TR, BR, spec.heightLabel, -16, -14, bounds, th));
    } else if (shape === 'trapezoidWithHole') {
      const wTop = 34;
      const wBot = 92;
      const h = 76;
      const g = 14;
      expandBounds(bounds, cx - wBot / 2, cy - h / 2, 10);
      expandBounds(bounds, cx + wBot / 2, cy + h / 2, 10);
      els.push(
        renderPolygonShape([{ x: cx - wTop / 2, y: cy - h / 2 }, { x: cx - g / 2, y: cy - h / 2 }, { x: cx - g / 2, y: cy + h / 2 }, { x: cx - wBot / 2, y: cy + h / 2 }], shadeFill, th.outline, sw, false),
        renderPolygonShape([{ x: cx + g / 2, y: cy - h / 2 }, { x: cx + wTop / 2, y: cy - h / 2 }, { x: cx + wBot / 2, y: cy + h / 2 }, { x: cx + g / 2, y: cy + h / 2 }], shadeFill, th.outline, sw, false),
        renderLine({ x: cx - g / 2, y: cy - h / 2 }, { x: cx + g / 2, y: cy - h / 2 }, th.outline, 1.3, true),
        renderLine({ x: cx - g / 2, y: cy + h / 2 }, { x: cx + g / 2, y: cy + h / 2 }, th.outline, 1.3, true)
      );
    } else if (shape === 'arch') {
      const w = spec.width || 72;
      const h = spec.height || 66;
      expandBounds(bounds, cx - w / 2, cy - h / 2, 10);
      expandBounds(bounds, cx + w / 2, cy + h / 2, 10);
      els.push(
        `<path d="M ${fmt(cx - w / 2)} ${fmt(cy + h / 2)} Q ${fmt(cx)} ${fmt(cy - h * 1.1)} ${fmt(cx + w / 2)} ${fmt(cy + h / 2)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`
      );
    } else if (shape === 'hourglass') {
      const w = 70;
      const h = 84;
      expandBounds(bounds, cx - w / 2, cy - h / 2, 10);
      expandBounds(bounds, cx + w / 2, cy + h / 2, 10);
      els.push(
        renderPolygonShape([
          { x: cx - w / 2, y: cy - h / 2 },
          { x: cx + w / 2, y: cy - h / 2 },
          { x: cx + 10, y: cy },
          { x: cx + w / 2, y: cy + h / 2 },
          { x: cx - w / 2, y: cy + h / 2 },
          { x: cx - 10, y: cy }
        ], shadeFill, th.outline, sw, false)
      );
    } else if (shape === 'triangle') {
      const b = spec.width || 84;
      const h = spec.height || 74;
      const T = { x: cx, y: cy - h / 2 };
      const BL = { x: cx - b / 2, y: cy + h / 2 };
      const BR = { x: cx + b / 2, y: cy + h / 2 };
      [T, BL, BR].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
      els.push(renderPolygonShape([T, BR, BL], shadeFill, th.outline, sw, false));
      if (spec.baseLabel) els.push(renderCurvedDim(BL, BR, spec.baseLabel, 14, 12, bounds, th));
      if (spec.heightLabel) {
        const H = { x: cx, y: cy + h / 2 };
        els.push(
          renderLine(T, H, th.outline, 1.3, true),
          renderRightAngle(H, T, BR, 8, th.rightAngle),
          renderCurvedDim(T, H, spec.heightLabel, -14, -12, bounds, th)
        );
      }
    } else if (shape === 'trapezoid') {
      const wt = spec.topWidth || 48;
      const wb = spec.botWidth || 88;
      const h = spec.height || 64;
      const TL = { x: cx - wt / 2, y: cy - h / 2 };
      const TR = { x: cx + wt / 2, y: cy - h / 2 };
      const BR = { x: cx + wb / 2, y: cy + h / 2 };
      const BL = { x: cx - wb / 2, y: cy + h / 2 };
      [TL, TR, BR, BL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
      els.push(renderPolygonShape([TL, TR, BR, BL], shadeFill, th.outline, sw, false));
      if (spec.topLabel) els.push(renderCurvedDim(TL, TR, spec.topLabel, -12, -12, bounds, th));
      if (spec.botLabel) els.push(renderCurvedDim(BL, BR, spec.botLabel, 14, 12, bounds, th));
      if (spec.heightLabel) {
        const H = { x: TL.x, y: BL.y };
        els.push(
          renderLine(TL, H, th.outline, 1.3, true),
          renderRightAngle(H, TL, BR, 8, th.rightAngle),
          renderCurvedDim(TL, H, spec.heightLabel, -14, -12, bounds, th)
        );
      }
    }
  } else if (mode === 'cutCone') {
    const rx = 56;
    const ry = 16;
    const h = 98;
    const apex = { x: cx, y: cy - h / 2 };
    const botY = cy + h / 2;
    expandBounds(bounds, cx - rx - 22, apex.y - 24, 10);
    expandBounds(bounds, cx + rx + 22, botY + ry + 18, 10);
    els.push(
      `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx - rx)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`,
      renderEllipseArc(cx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rx, ry, false, th.outline, sw, false),
      renderLine(apex, { x: cx - rx, y: botY }, th.outline, sw, false),
      renderLine(apex, { x: cx + rx, y: botY }, th.outline, sw, false),
      // 절단선들
      renderLine({ x: cx, y: apex.y - 16 }, { x: cx, y: botY + 24 }, th.outline, 1.5, false),
      renderLine({ x: cx + 28, y: apex.y - 16 }, { x: cx + 28, y: botY + 24 }, th.outline, 1.5, false),
      renderLine({ x: cx - rx - 16, y: cy - 6 }, { x: cx + rx + 16, y: cy - 6 }, th.outline, 1.5, false),
      renderLine({ x: cx - rx - 12, y: cy + 8 }, { x: cx + rx + 10, y: cy - 34 }, th.outline, 1.5, false),
      renderLine({ x: cx - rx + 6, y: botY + 18 }, { x: cx + rx + 14, y: cy - 18 }, th.outline, 1.5, false)
    );
  } else if (mode === 'orthographic') {
    // 위에서 본 모양 + 앞에서 본 모양 (No. 120)
    const w = spec.widthPx || 100;
    const d = spec.depthPx || 60;
    const h = spec.heightPx || 40;
    const cutR = spec.cutRadiusPx || 30;
    const x1 = cx - w - 18;
    const y1 = cy - d / 2;
    const x2 = cx + 18;
    const y2 = cy - h / 2;
    expandBounds(bounds, x1, y1, 14);
    expandBounds(bounds, x2 + w, y1 + d + 24, 14);

    // 위에서 본 모양 (반원 파인 직사각형)
    const notchL = x1 + (w - 2 * cutR) / 2;
    const notchR = notchL + 2 * cutR;
    els.push(
      `<path d="M ${fmt(x1)} ${fmt(y1)} L ${fmt(x1 + w)} ${fmt(y1)} L ${fmt(x1 + w)} ${fmt(y1 + d)} L ${fmt(notchR)} ${fmt(y1 + d)} A ${fmt(cutR)} ${fmt(cutR)} 0 0 0 ${fmt(notchL)} ${fmt(y1 + d)} L ${fmt(x1)} ${fmt(y1 + d)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      renderLine({ x: notchL, y: y1 + d }, { x: notchR, y: y1 + d }, th.outline, 1.3, true),
      // 앞에서 본 모양
      `<rect x="${fmt(x2)}" y="${fmt(y2)}" width="${fmt(w)}" height="${fmt(h)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.topLabel) els.push(renderCurvedDim({ x: x1, y: y1 }, { x: x1 + w, y: y1 }, spec.topLabel, -12, -12, bounds, th));
    if (spec.depthLabel) els.push(renderCurvedDim({ x: x1, y: y1 }, { x: x1, y: y1 + d }, spec.depthLabel, 14, 12, bounds, th));
    if (spec.shoulderLabel) {
      els.push(
        renderMathText(spec.shoulderLabel, (x1 + notchL) / 2, y1 + d - 10, { fontSize: 13, fill: th.classifyLabel(spec.shoulderLabel) }),
        renderMathText(spec.shoulderLabel, (notchR + x1 + w) / 2, y1 + d - 10, { fontSize: 13, fill: th.classifyLabel(spec.shoulderLabel) })
      );
    }
    if (spec.frontWidthLabel) els.push(renderCurvedDim({ x: x2, y: y2 }, { x: x2 + w, y: y2 }, spec.frontWidthLabel, -12, -12, bounds, th));
    if (spec.heightLabel) els.push(renderCurvedDim({ x: x2, y: y2 }, { x: x2, y: y2 + h }, spec.heightLabel, 14, 12, bounds, th));
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 6. 특수 복합 입체도형 도구
 */
function drawCompositeSolid(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];
  const preset = spec.preset || 'cubeWithHole';
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);

  if (preset === 'cubeWithHole') {
    const w = spec.width || 98;
    const d = spec.depth || 64;
    const h = spec.height || 54;
    const dx = 32;
    const dy = -22;
    const FTL = { x: cx - w / 2 - dx / 2, y: cy - h / 2 - dy / 2 };
    const FTR = { x: FTL.x + w, y: FTL.y };
    const FBR = { x: FTR.x, y: FTR.y + h };
    const FBL = { x: FTL.x, y: FTL.y + h };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    void d;
    [FBL, FBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    if (shadeFill !== 'none') {
      els.push(
        renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, 'none', 0, false),
        renderPolygonShape([FTL, BTL, BTR, FTR], shadeFill, 'none', 0, false),
        renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, 'none', 0, false)
      );
    }
    const topC = { x: (FTL.x + BTR.x) / 2, y: (FTL.y + BTR.y) / 2 };
    const botC = { x: topC.x, y: topC.y + h };
    const rx = spec.holeRadius || 16;
    const ry = Math.round(rx * 0.42);
    els.push(
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderPolygonShape([FTL, FTR, FBR, FBL], 'none', th.outline, sw, false),
      renderLine(FTL, BTL, th.outline, sw, false),
      renderLine(FTR, BTR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false),
      renderLine(BTL, BTR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false),
      `<ellipse cx="${fmt(topC.x)}" cy="${fmt(topC.y)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<ellipse cx="${fmt(botC.x)}" cy="${fmt(botC.y)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="none" stroke="${th.outline}" stroke-width="${HIDDEN_STROKE_WIDTH}" stroke-dasharray="4,4" />`,
      renderLine({ x: topC.x - rx, y: topC.y }, { x: botC.x - rx, y: botC.y }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: topC.x + rx, y: topC.y }, { x: botC.x + rx, y: botC.y }, th.outline, HIDDEN_STROKE_WIDTH, true)
    );
    if (spec.holeRadiusLabel) {
      els.push(
        `<circle cx="${fmt(topC.x)}" cy="${fmt(topC.y)}" r="2" fill="${th.pointText}" />`,
        renderLine(topC, { x: topC.x + rx, y: topC.y }, th.outline, 1.3, false),
        renderCurvedDim(topC, { x: topC.x - 16, y: topC.y - 26 }, spec.holeRadiusLabel, 0, -4, bounds, th)
      );
    }
    if (spec.widthLabel) els.push(renderCurvedDim(BTL, BTR, spec.widthLabel, -14, -12, bounds, th));
    if (spec.depthLabel) els.push(renderCurvedDim(FTL, BTL, spec.depthLabel, 14, 14, bounds, th));
    if (spec.heightLabel) els.push(renderCurvedDim(BTR, BBR, spec.heightLabel, -14, -12, bounds, th));
  } else if (preset === 'cubeWithSquareHoles') {
    const s = 92;
    const dx = 30;
    const dy = -22;
    const FTL = { x: cx - s / 2 - dx / 2, y: cy - s / 2 - dy / 2 };
    const FTR = { x: FTL.x + s, y: FTL.y };
    const FBR = { x: FTR.x, y: FTR.y + s };
    const FBL = { x: FTL.x, y: FTL.y + s };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    [FBL, FBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    els.push(
      renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, th.outline, sw, false),
      renderPolygonShape([FTL, BTL, BTR, FTR], shadeFill, th.outline, sw, false),
      renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, th.outline, sw, false)
    );
    // 앞면, 윗면, 옆면 정사각형 구멍
    const hs = 28;
    const fx = FTL.x + (s - hs) / 2;
    const fy = FTL.y + (s - hs) / 2;
    els.push(
      `<rect x="${fmt(fx)}" y="${fmt(fy)}" width="${fmt(hs)}" height="${fmt(hs)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine({ x: fx + hs * 0.4, y: fy }, { x: fx + hs * 0.4, y: fy + hs * 0.6 }, th.outline, 1.2, false),
      renderLine({ x: fx + hs * 0.4, y: fy + hs * 0.6 }, { x: fx + hs, y: fy + hs * 0.6 }, th.outline, 1.2, false),
      renderLine({ x: fx, y: fy + hs }, { x: fx + hs * 0.4, y: fy + hs * 0.6 }, th.outline, 1.2, false)
    );
    // 윗면 구멍
    const tC = { x: (FTL.x + BTR.x) / 2, y: (FTL.y + BTR.y) / 2 };
    const hw = 14;
    const hdx = 8;
    const hdy = -6;
    const tPts = [
      { x: tC.x - hw - hdx / 2, y: tC.y - hdy / 2 },
      { x: tC.x + hw - hdx / 2, y: tC.y - hdy / 2 },
      { x: tC.x + hw + hdx / 2, y: tC.y + hdy / 2 },
      { x: tC.x - hw + hdx / 2, y: tC.y + hdy / 2 }
    ];
    els.push(renderPolygonShape(tPts, '#FFFFFF', th.outline, sw, false));
    // 옆면 구멍
    const rC = { x: (FTR.x + BBR.x) / 2, y: (FTR.y + BBR.y) / 2 };
    const rPts = [
      { x: rC.x - hdx / 2, y: rC.y - 14 - hdy / 2 },
      { x: rC.x + hdx / 2, y: rC.y - 14 + hdy / 2 },
      { x: rC.x + hdx / 2, y: rC.y + 14 + hdy / 2 },
      { x: rC.x - hdx / 2, y: rC.y + 14 - hdy / 2 }
    ];
    els.push(renderPolygonShape(rPts, '#FFFFFF', th.outline, sw, false));

    if (spec.sideLabel) els.push(renderCurvedDim(BTR, BBR, spec.sideLabel, -16, -14, bounds, th));
    if (spec.holeLabel) {
      els.push(renderCurvedDim({ x: tPts[0].x, y: tPts[0].y }, { x: tPts[0].x - 16, y: tPts[0].y }, spec.holeLabel, -10, -10, bounds, th));
    }
  } else if (preset === 'cubeCornerCut') {
    const s = 92;
    const dx = 32;
    const dy = -24;
    const FTL = { x: cx - s / 2 - dx / 2, y: cy - s / 2 - dy / 2 };
    const FTR = { x: FTL.x + s, y: FTL.y };
    const FBR = { x: FTR.x, y: FTR.y + s };
    const FBL = { x: FTL.x, y: FTL.y + s };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    [FBL, FBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    const P1 = { x: FTL.x, y: FTL.y + 42 };
    const P2 = { x: FTL.x + 36, y: FTL.y };
    const P3 = { x: FTL.x + dx * 0.4, y: FTL.y + dy * 0.4 };

    els.push(
      renderPolygonShape([P1, P2, FTR, FBR, FBL], shadeFill, 'none', 0, false),
      renderPolygonShape([P2, P3, BTL, BTR, FTR], shadeFill, 'none', 0, false),
      renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, 'none', 0, false),
      renderPolygonShape([P1, P2, P3], th.isColor ? '#93c5fd' : '#E2E8F0', th.outline, sw, false),
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(P1, FTL, th.outline, 1.3, true),
      renderLine(P2, FTL, th.outline, 1.3, true),
      renderLine(P3, FTL, th.outline, 1.3, true),
      renderLine(P1, FBL, th.outline, sw, false),
      renderLine(FBL, FBR, th.outline, sw, false),
      renderLine(FBR, FTR, th.outline, sw, false),
      renderLine(FTR, P2, th.outline, sw, false),
      renderLine(P3, BTL, th.outline, sw, false),
      renderLine(BTL, BTR, th.outline, sw, false),
      renderLine(BTR, FTR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false)
    );
    if (spec.sideLabel) els.push(renderCurvedDim(FBL, FBR, spec.sideLabel, 14, 12, bounds, th));
    if (spec.cutXLabel) els.push(renderCurvedDim(FBL, P1, spec.cutXLabel, 14, 14, bounds, th));
    if (spec.cutYLabel) els.push(renderCurvedDim(P2, FTR, spec.cutYLabel, -12, -10, bounds, th));
    if (spec.cutZLabel) els.push(renderCurvedDim(P3, BTL, spec.cutZLabel, -10, -10, bounds, th));
  } else if (preset === 'cubeSectionBGD') {
    const s = 92;
    const dx = 32;
    const dy = -24;
    const B = { x: cx - s / 2 - dx / 2, y: cy - s / 2 - dy / 2 };
    const C = { x: B.x + s, y: B.y };
    const G = { x: C.x, y: C.y + s };
    const F = { x: B.x, y: B.y + s };
    const A = { x: B.x + dx, y: B.y + dy };
    const D = { x: C.x + dx, y: C.y + dy };
    const H = { x: G.x + dx, y: G.y + dy };
    const E = { x: F.x + dx, y: F.y + dy };
    [F, G, D, A].forEach((p) => expandBounds(bounds, p.x, p.y, 16));

    els.push(
      renderPolygonShape([B, G, D], shadeFill, th.outline, sw, false),
      renderLine(A, E, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(E, F, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(E, H, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(B, F, th.outline, sw, false),
      renderLine(F, G, th.outline, sw, false),
      renderLine(G, C, th.outline, sw, false),
      renderLine(B, C, th.outline, sw, false),
      renderLine(A, B, th.outline, sw, false),
      renderLine(A, D, th.outline, sw, false),
      renderLine(C, D, th.outline, sw, false),
      renderLine(D, H, th.outline, sw, false),
      renderLine(G, H, th.outline, sw, false),
      renderMathText('A', A.x - 10, A.y - 6, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('B', B.x - 12, B.y, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('C', C.x - 10, C.y + 12, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('D', D.x + 10, D.y - 6, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('E', E.x - 10, E.y, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('F', F.x - 12, F.y + 6, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('G', G.x + 4, G.y + 14, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('H', H.x + 12, H.y + 4, { fontSize: 14, italic: true, fill: th.pointText })
    );
  } else if (preset === 'cubeInnerPyramid') {
    const s = 92;
    const dx = 32;
    const dy = -24;
    const FTL = { x: cx - s / 2 - dx / 2, y: cy - s / 2 - dy / 2 };
    const FTR = { x: FTL.x + s, y: FTL.y };
    const FBR = { x: FTR.x, y: FTR.y + s };
    const FBL = { x: FTL.x, y: FTL.y + s };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    [FBL, FBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    const M1 = { x: (FTL.x + BTL.x) / 2, y: (FTL.y + BTL.y) / 2 };
    const M2 = { x: (FTL.x + FTR.x) / 2, y: (FTL.y + FTR.y) / 2 };
    const M3 = { x: (FTR.x + BTR.x) / 2, y: (FTR.y + BTR.y) / 2 };
    const M4 = { x: (BTL.x + BTR.x) / 2, y: (BTL.y + BTR.y) / 2 };
    const Apex = { x: (FBL.x + BBR.x) / 2, y: (FBL.y + BBR.y) / 2 };

    els.push(
      renderPolygonShape([M1, M2, M3, M4], shadeFill, th.outline, sw, false),
      renderPolygonShape([M1, M2, Apex], shadeFill, th.outline, sw, false),
      renderPolygonShape([M2, M3, Apex], th.isColor ? '#93c5fd' : '#CBD5E1', th.outline, sw, false),
      renderLine(M4, Apex, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(FBL, BBR, th.outline, 1.2, true),
      renderLine(BBL, FBR, th.outline, 1.2, true),
      renderPolygonShape([FTL, FTR, FBR, FBL], 'none', th.outline, sw, false),
      renderLine(FTL, BTL, th.outline, sw, false),
      renderLine(FTR, BTR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false),
      renderLine(BTL, BTR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false)
    );
    if (spec.sideLabel) els.push(renderCurvedDim(BTL, BTR, spec.sideLabel, -14, -12, bounds, th));
  } else if (preset === 'tiltedCuboidWater') {
    const w = 96;
    const h = 84;
    const dx = 28;
    const dy = -18;
    const O = { x: cx - 35, y: cy + 45 };
    const P1 = { x: O.x + w * 0.94, y: O.y + 18 };
    const P2 = { x: O.x + dx, y: O.y + dy };
    const P3 = { x: P1.x + dx, y: P1.y + dy };
    const T0 = { x: O.x + 22, y: O.y - h };
    const T1 = { x: P1.x + 22, y: P1.y - h };
    const T2 = { x: P2.x + 22, y: P2.y - h };
    const T3 = { x: P3.x + 22, y: P3.y - h };
    const W1 = { x: P1.x + 7, y: P1.y - 26 };
    const W3 = { x: P3.x + 7, y: P3.y - 26 };
    [O, P1, P3, T0, T3].forEach((p) => expandBounds(bounds, p.x, p.y, 14));

    const waterFill = th.resolveFill('water', null);
    els.push(
      renderPolygonShape([O, P1, W1], waterFill, 'none', 0, false),
      renderPolygonShape([O, P1, P3, P2], waterFill, 'none', 0, false),
      renderPolygonShape([O, W1, W3, P2], th.isColor ? '#bfdbfe' : '#E2E8F0', 'none', 0, false),
      renderLine(O, P2, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(P2, T2, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(P2, P3, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(O, P3, th.outline, 1.3, true),
      renderLine(O, P1, th.outline, sw, false),
      renderLine(P1, P3, th.outline, sw, false),
      renderLine(O, T0, th.outline, sw, false),
      renderLine(P1, T1, th.outline, sw, false),
      renderLine(P3, T3, th.outline, sw, false),
      renderPolygonShape([T0, T1, T3, T2], 'none', th.outline, sw, false),
      renderLine(O, W1, th.outline, 1.6, false),
      renderLine(W1, W3, th.outline, 1.6, false),
      renderLine(W3, P2, th.outline, 1.4, true)
    );
    if (spec.lenLabel) els.push(renderCurvedDim(O, P1, spec.lenLabel, 12, 12, bounds, th));
    if (spec.depthLabel) els.push(renderCurvedDim(P1, P3, spec.depthLabel, 12, 12, bounds, th));
    if (spec.waterHeightLabel) els.push(renderCurvedDim(P3, W3, spec.waterHeightLabel, -14, -12, bounds, th));
  } else if (preset === 'houseRoof') {
    const w = 72;
    const h = 76;
    const dx = 28;
    const dy = -18;
    const FBL = { x: cx - w / 2 - dx / 2, y: cy + h / 2 + 12 };
    const FBR = { x: FBL.x + w, y: FBL.y };
    const FTR = { x: FBR.x, y: FBR.y - h };
    const FTL = { x: FBL.x, y: FBL.y - h };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const Apex = { x: (FTL.x + BTR.x) / 2, y: BTL.y - 34 };
    [FBL, FBR, BBR, Apex].forEach((p) => expandBounds(bounds, p.x, p.y, 14));

    els.push(
      renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, 'none', 0, false),
      renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, 'none', 0, false),
      renderPolygonShape([Apex, FTL, FTR], shadeFill, 'none', 0, false),
      renderPolygonShape([Apex, FTR, BTR], shadeFill, 'none', 0, false),
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(Apex, BTL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderPolygonShape([FTL, FTR, FBR, FBL], 'none', th.outline, sw, false),
      renderLine(FTR, BTR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false),
      renderLine(Apex, FTL, th.outline, sw, false),
      renderLine(Apex, FTR, th.outline, sw, false),
      renderLine(Apex, BTR, th.outline, sw, false)
    );
    const foot = { x: (FTR.x + BTR.x) / 2, y: (FTR.y + BTR.y) / 2 };
    els.push(
      renderLine(Apex, foot, th.outline, 1.4, false),
      renderRightAngle(foot, Apex, BTR, 7, th.rightAngle)
    );
    if (spec.baseLabel) {
      els.push(
        renderCurvedDim(FBL, FBR, spec.baseLabel, 14, 12, bounds, th),
        renderCurvedDim(FBR, BBR, spec.baseLabel, 14, 12, bounds, th)
      );
    }
    if (spec.heightLabel) els.push(renderCurvedDim(BTR, BBR, spec.heightLabel, -16, -14, bounds, th));
    if (spec.slantLabel) els.push(renderCurvedDim(Apex, foot, spec.slantLabel, -16, -14, bounds, th));
  } else if (preset === 'boxWithCylinders') {
    const w = 112;
    const d = 44;
    const h = 46;
    const dx = 30;
    const dy = -20;
    const FTL = { x: cx - w / 2 - dx / 2, y: cy - h / 2 - dy / 2 };
    const FTR = { x: FTL.x + w, y: FTL.y };
    const FBR = { x: FTR.x, y: FTR.y + h };
    const FBL = { x: FTL.x, y: FTL.y + h };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    void d;
    [FBL, FBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    const c1Top = { x: FTL.x + w * 0.25 + dx * 0.5, y: FTL.y + dy * 0.5 };
    const c2Top = { x: FTL.x + w * 0.75 + dx * 0.5, y: FTL.y + dy * 0.5 };
    const rx = w * 0.24;
    const ry = 10;
    els.push(
      renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, th.outline, sw, false),
      renderPolygonShape([FTL, BTL, BTR, FTR], shadeFill, th.outline, sw, false),
      renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, th.outline, sw, false),
      `<ellipse cx="${fmt(c1Top.x)}" cy="${fmt(c1Top.y)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<ellipse cx="${fmt(c2Top.x)}" cy="${fmt(c2Top.y)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(c1Top.x, c1Top.y + h, rx, ry, false, th.outline, 1.3, true),
      renderEllipseArc(c2Top.x, c2Top.y + h, rx, ry, false, th.outline, 1.3, true)
    );
  } else if (preset === 'roller') {
    const rx = 18;
    const ry = 26;
    const len = 84;
    const xL = cx - len / 2;
    const xR = cx + len / 2;
    const yC = cy + 28;
    expandBounds(bounds, xL - rx, cy - 60, 14);
    expandBounds(bounds, xR + 28, yC + ry, 14);
    els.push(
      `<rect x="${fmt(xL)}" y="${fmt(cy - 52)}" width="${fmt(len)}" height="72" fill="${shadeFill}" stroke="none" />`,
      `<ellipse cx="${fmt(xL)}" cy="${fmt(yC)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine({ x: xL, y: yC - ry }, { x: xR, y: yC - ry }, th.outline, sw, false),
      renderLine({ x: xL, y: yC + ry }, { x: xR, y: yC + ry }, th.outline, sw, false),
      `<path d="M ${fmt(xR)} ${fmt(yC - ry)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(xR)} ${fmt(yC + ry)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<polyline points="${fmt(xR + rx)},${fmt(yC)} ${fmt(xR + rx + 14)},${fmt(yC)} ${fmt(xR + rx + 14)},${fmt(yC + 38)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.radiusLabel) {
      els.push(
        `<circle cx="${fmt(xL)}" cy="${fmt(yC)}" r="2.2" fill="${th.pointText}" />`,
        renderLine({ x: xL, y: yC }, { x: xL, y: yC - ry }, th.outline, 1.4, false),
        renderCurvedDim({ x: xL, y: yC }, { x: xL, y: yC - ry }, spec.radiusLabel, -14, -12, bounds, th)
      );
    }
    if (spec.lengthLabel) {
      els.push(renderCurvedDim({ x: xL, y: yC + ry }, { x: xR, y: yC + ry }, spec.lengthLabel, 14, 12, bounds, th));
    }
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 7. 범용 입체 씬 렌더러
 */
function drawSolidScene(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const pointMap = Object.assign({}, spec.points || {});
  const bounds = createBounds();
  const els = [];

  Object.keys(pointMap).forEach((k) => {
    expandBounds(bounds, pointMap[k].x, pointMap[k].y, 6);
  });

  const pt = (p) => (typeof p === 'string' ? pointMap[p] : p);

  (spec.polygons || []).forEach((poly) => {
    const pts = poly.points.map(pt);
    pts.forEach((p) => expandBounds(bounds, p.x, p.y, 6));
    els.push(renderPolygonShape(pts, th.resolveFill(poly.shade, poly.fill), poly.noStroke ? 'none' : th.outline, poly.strokeWidth || sw, poly.dashed));
  });

  (spec.paths || []).forEach((pa) => {
    els.push(`<path d="${pa.d}" fill="${th.resolveFill(pa.shade, pa.fill)}" stroke="${pa.noStroke ? 'none' : (pa.stroke || th.outline)}" stroke-width="${pa.strokeWidth || sw}" stroke-linejoin="round"${pa.dashed ? ' stroke-dasharray="4,4"' : ''} />`);
  });

  (spec.circles || []).forEach((ci) => {
    const c = pt(ci.center || { x: ci.cx, y: ci.cy });
    expandBounds(bounds, c.x - ci.r, c.y - ci.r, 6);
    expandBounds(bounds, c.x + ci.r, c.y + ci.r, 6);
    els.push(`<circle cx="${fmt(c.x)}" cy="${fmt(c.y)}" r="${fmt(ci.r)}" fill="${th.resolveFill(ci.shade, ci.fill)}" stroke="${ci.noStroke ? 'none' : th.outline}" stroke-width="${ci.strokeWidth || sw}"${ci.dashed ? ' stroke-dasharray="4,4"' : ''} />`);
  });

  (spec.ellipses || []).forEach((el) => {
    const c = pt(el.center || { x: el.cx, y: el.cy });
    expandBounds(bounds, c.x - el.rx, c.y - el.ry, 6);
    expandBounds(bounds, c.x + el.rx, c.y + el.ry, 6);
    els.push(`<ellipse cx="${fmt(c.x)}" cy="${fmt(c.y)}" rx="${fmt(el.rx)}" ry="${fmt(el.ry)}" fill="${th.resolveFill(el.shade, el.fill)}" stroke="${th.outline}" stroke-width="${el.strokeWidth || sw}"${el.dashed ? ' stroke-dasharray="4,4"' : ''} />`);
  });

  (spec.arcs || []).forEach((ar) => {
    const c = pt(ar.center || { x: ar.cx, y: ar.cy });
    expandBounds(bounds, c.x - ar.rx, c.y - ar.ry, 6);
    expandBounds(bounds, c.x + ar.rx, c.y + ar.ry, 6);
    els.push(renderEllipseArc(c.x, c.y, ar.rx, ar.ry, Boolean(ar.topHalf), th.outline, ar.strokeWidth || (ar.dashed ? HIDDEN_STROKE_WIDTH : sw), Boolean(ar.dashed)));
  });

  (spec.lines || []).forEach((ln) => {
    const p1 = pt(ln.from);
    const p2 = pt(ln.to);
    expandBounds(bounds, p1.x, p1.y, 6);
    expandBounds(bounds, p2.x, p2.y, 6);
    els.push(renderLine(p1, p2, ln.color || th.outline, ln.strokeWidth || (ln.dashed ? HIDDEN_STROKE_WIDTH : sw), ln.dashed));
    if (ln.ticks) els.push(renderTicks(p1, p2, ln.ticks, th.getGroupColor(`ticks-${ln.ticks}`)));
    if (ln.parallel) els.push(renderParallelMarks(p1, p2, ln.parallel, ln.parallelReverse, th.getGroupColor(`parallel-${ln.parallel}`)));
  });

  (spec.angles || []).forEach((ag) => {
    els.push(renderAngleArc(pt(ag.vertex), pt(ag.from), pt(ag.to), ag, bounds, th));
  });

  (spec.rightAngles || []).forEach((ra) => {
    els.push(renderRightAngle(pt(ra.vertex), pt(ra.from), pt(ra.to), ra.size || 8, th.rightAngle));
  });

  (spec.dimensions || []).forEach((dm) => {
    els.push(renderCurvedDim(pt(dm.from), pt(dm.to), dm.label, dm.curveOffset, dm.labelOffset, bounds, th, dm));
  });

  (spec.labels || []).forEach((lb) => {
    const p = pt(lb.point || lb);
    const lx = p.x + (lb.dx || 0);
    const ly = p.y + (lb.dy || 0);
    expandBounds(bounds, lx, ly, 12);
    els.push(renderMathText(lb.text || lb.point, lx, ly, { fontSize: lb.fontSize || 15, italic: true, fill: th.pointText }));
  });

  (spec.texts || []).forEach((t) => {
    expandBounds(bounds, t.x, t.y, 12);
    els.push(renderMathText(t.text, t.x, t.y, { fontSize: t.fontSize || 14, fill: t.fill || th.classifyLabel(t.text) }));
  });

  return wrapSvg(els, bounds, spec);
}

// 그림은 크게, 글자는 작게: 도형을 1.6배로 키우고 글자 크기는 0.65배로 줄인다 (선 굵기는 덜 굵어지게)
function enlargeFigure(svg) {
  const k = 1.6, tk = 0.6, lk = 0.75;
  const n = (v) => String(Math.round(v * 100) / 100);
  return svg
    .replace(/(<svg [^>]*?width=")([\d.]+)(" height=")([\d.]+)"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '"')
    .replace(/font-size="([\d.]+)"/g, (m, v) => `font-size="${n(v * tk)}"`)
    .replace(/stroke-width="([\d.]+)"/g, (m, v) => `stroke-width="${n(v * lk)}"`);
}

function renderFigure(toolName, data) {
  const map = {
    drawPolyhedron,
    drawRevolutionSolid,
    drawRotationProfile,
    drawNet,
    drawCrossSection,
    drawCompositeSolid,
    drawSolidScene
  };
  if (!map[toolName]) {
    throw new Error(`존재하지 않는 입체도형 그림 도구입니다: "${toolName}"`);
  }
  return enlargeFigure(map[toolName](data));
}

if (typeof module !== "undefined") if (typeof module !== "undefined") if (typeof module !== "undefined") if (typeof module !== "undefined") if (typeof module !== "undefined") if (typeof module !== "undefined") module.exports = {
  drawPolyhedron,
  drawRevolutionSolid,
  drawRotationProfile,
  drawNet,
  drawCrossSection,
  drawCompositeSolid,
  drawSolidScene,
  renderFigure
};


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


let drawParallelSceneP22 = function (input) {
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
  };

const _rawDrawP22 = drawParallelSceneP22;
drawParallelSceneP22 = function(input) {
  if (input && Array.isArray(input.angles) && input.angles.length > 1) {
    const byVertex = {};
    const clonedAngles = input.angles.map(a => ({ ...a }));
    clonedAngles.forEach((a) => {
      const key = Array.isArray(a.vertex) ? a.vertex.join(',') : String(a.vertex);
      if (!byVertex[key]) byVertex[key] = [];
      byVertex[key].push(a);
    });
    for (const key of Object.keys(byVertex)) {
      const grp = byVertex[key];
      if (grp.length > 1) {
        const pattern = [18, 27, 21, 30];
        grp.forEach((a, i) => { a.radius = pattern[i % pattern.length]; });
      }
    }
    return _rawDrawP22({ ...input, angles: clonedAngles });
  }
  return _rawDrawP22(input);
};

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
function fmtLin(a, b, v = 'x') {
  let s = '';
  if (a === 1) s = v;
  else if (a === -1) s = '-' + v;
  else if (a !== 0) s = a + v;
  if (b > 0) s += (s ? '+' : '') + b;
  else if (b < 0) s += String(b);
  return s || '0';
}
function fmtSigned(n) {
  return n >= 0 ? '+' + n : String(n);
}
function gcd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) { [a, b] = [b, a % b]; }
  return a || 1;
}
function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}
function fracTex(num, den) {
  if (den < 0) { num = -num; den = -den; }
  const g = gcd(num, den);
  num /= g; den /= g;
  if (den === 1) return String(num);
  const sign = num < 0 ? '-' : '';
  return `${sign}\\dfrac{${Math.abs(num)}}{${den}}`;
}
function rayDeg(P, Q) {
  return (Math.atan2(Q[1] - P[1], Q[0] - P[0]) * 180) / Math.PI;
}
const CIRCLED = ['①', '②', '③', '④', '⑤'];

function figTwoLinesOneTrans(angDeg, labels8, opts = {}) {
  const rad = (angDeg * Math.PI) / 180;
  const cx = 100, cy = 47.5;
  const lLabel = opts.lLabel !== undefined ? opts.lLabel : 'l';
  const mLabel = opts.mLabel !== undefined ? opts.mLabel : 'm';
  const nLabel = opts.nLabel !== undefined ? opts.nLabel : 'n';
  const lAng = opts.lAng || 0;
  const mAng = opts.mAng || 0;
  const angles = [];
  const addAng = (v, r1, r2, lbl) => {
    if (lbl) angles.push({ vertex: v, ray1: r1, ray2: r2, label: lbl, radius: 22 });
  };
  addAng('P', lAng, angDeg, labels8[0]);
  addAng('P', angDeg, 180 + lAng, labels8[1]);
  addAng('P', 180 + lAng, 180 + angDeg, labels8[2]);
  addAng('P', 180 + angDeg, 360 + lAng, labels8[3]);
  addAng('Q', mAng, angDeg, labels8[4]);
  addAng('Q', angDeg, 180 + mAng, labels8[5]);
  addAng('Q', 180 + mAng, 180 + angDeg, labels8[6]);
  addAng('Q', 180 + angDeg, 360 + mAng, labels8[7]);
  return drawParallelSceneP22({
    lines: [
      { id: 'l', p1: [0, 95], angle: lAng, extend: [15, 215], label: lLabel, labelSide: 'right' },
      { id: 'm', p1: [0, 0], angle: mAng, extend: [15, 215], label: mLabel, labelSide: 'right' },
      { id: 't', p1: [cx, cy], angle: angDeg, extend: [82, 82], label: nLabel, labelSide: 'right' }
    ],
    points: { P: { type: 'intersect', l1: 'l', l2: 't' }, Q: { type: 'intersect', l1: 'm', l2: 't' } },
    angles
  });
}

function figZigzag1(aDeg, bDeg, lblA, lblB, lblC, opts = {}) {
  const h1 = 48, h2 = 47;
  const xB = 120;
  const xA = xB - h1 / Math.tan((aDeg * Math.PI) / 180);
  const xC = xB - h2 / Math.tan((bDeg * Math.PI) / 180);
  const A = [xA, 95], B = [xB, 47], C = [xC, 0];
  const angles = [];
  if (lblA) angles.push({ vertex: 'A', ray1: rayDeg(A, B), ray2: 0, label: lblA, radius: 22 });
  if (lblC) angles.push({ vertex: 'C', ray1: 0, ray2: rayDeg(C, B), label: lblC, radius: 22 });
  if (lblB) angles.push({ vertex: 'B', ray1: rayDeg(B, A), ray2: 360 + rayDeg(B, C), label: lblB, radius: 20 });
  return drawParallelSceneP22({
    lines: [
      { id: 'l', p1: [0, 95], angle: 0, extend: [15, 215], label: 'l', labelSide: 'right' },
      { id: 'm', p1: [0, 0], angle: 0, extend: [15, 215], label: 'm', labelSide: 'right' }
    ],
    points: { A, B, C },
    segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }],
    angles
  });
}

function figZigzag2(aTop, aMid, aBot, lblA, lblB, lblC, lblD, opts = {}) {
  const B = [125, 70];
  const A = [B[0] - 35 / Math.tan((aTop * Math.PI) / 180), 105];
  const C = [B[0] - 35 / Math.tan((aMid * Math.PI) / 180), 35];
  const D = [C[0] + 35 / Math.tan((aBot * Math.PI) / 180), 0];
  const angles = [];
  if (lblA) {
    if (opts.aObt) angles.push({ vertex: 'A', ray1: 180, ray2: 360 + rayDeg(A, B), label: lblA, radius: 22 });
    else angles.push({ vertex: 'A', ray1: rayDeg(A, B), ray2: 0, label: lblA, radius: 22 });
  }
  if (lblB) angles.push({ vertex: 'B', ray1: rayDeg(B, A), ray2: 360 + rayDeg(B, C), label: lblB, radius: 20 });
  if (lblC) angles.push({ vertex: 'C', ray1: rayDeg(C, D), ray2: rayDeg(C, B), label: lblC, radius: 20 });
  if (lblD) angles.push({ vertex: 'D', ray1: rayDeg(D, C), ray2: 180, label: lblD, radius: 22 });
  return drawParallelSceneP22({
    lines: [
      { id: 'l', p1: [0, 105], angle: 0, extend: [15, 220], label: 'l', labelSide: 'right' },
      { id: 'm', p1: [0, 0], angle: 0, extend: [15, 220], label: 'm', labelSide: 'right' }
    ],
    points: { A, B, C, D },
    segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'D' }],
    angles
  });
}

function figNumberLine(minV, maxV, pts) {
  const W = 340, H = 74, pad = 28;
  const xOf = v => pad + ((v - minV) / (maxV - minV)) * (W - 2 * pad);
  let ticks = '';
  for (let v = minV; v <= maxV; v++) {
    const x = xOf(v).toFixed(1);
    ticks += `<line x1="${x}" y1="32" x2="${x}" y2="42" stroke="#111" stroke-width="1.3"/>`;
    ticks += `<text x="${x}" y="58" text-anchor="middle" font-family="Times New Roman,serif" font-size="13" fill="#111">${v}</text>`;
  }
  let dots = '';
  (pts || []).forEach(p => {
    const x = xOf(p.val).toFixed(1);
    dots += `<circle cx="${x}" cy="37" r="4" fill="${p.open ? '#fff' : '#111'}" stroke="#111" stroke-width="1.5"/>`;
    if (p.label) dots += `<text x="${x}" y="22" text-anchor="middle" font-family="Times New Roman,serif" font-style="italic" font-size="14" fill="#111">${p.label}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/><line x1="12" y1="37" x2="${W-12}" y2="37" stroke="#111" stroke-width="1.6"/><polygon points="8,37 16,33 16,41" fill="#111"/><polygon points="${W-8},37 ${W-16},33 ${W-16},41" fill="#111"/>${ticks}${dots}</svg>`;
}

function figCoordPlane(range, items) {
  const W = 250, H = 250, pad = 24;
  const mapX = x => pad + ((x + range) / (2 * range)) * (W - 2 * pad);
  const mapY = y => H - pad - ((y + range) / (2 * range)) * (H - 2 * pad);
  let g = '';
  for (let i = -range; i <= range; i++) {
    const px = mapX(i).toFixed(1), py = mapY(i).toFixed(1);
    g += `<line x1="${px}" y1="${pad}" x2="${px}" y2="${H-pad}" stroke="#e2e8f0" stroke-width="1"/>`;
    g += `<line x1="${pad}" y1="${py}" x2="${W-pad}" y2="${py}" stroke="#e2e8f0" stroke-width="1"/>`;
  }
  const ox = mapX(0).toFixed(1), oy = mapY(0).toFixed(1);
  g += `<line x1="${pad-8}" y1="${oy}" x2="${W-pad+8}" y2="${oy}" stroke="#111" stroke-width="1.6"/>`;
  g += `<line x1="${ox}" y1="${H-pad+8}" x2="${ox}" y2="${pad-8}" stroke="#111" stroke-width="1.6"/>`;
  g += `<text x="${W-pad+12}" y="${oy+4}" font-family="Times New Roman,serif" font-style="italic" font-size="13">x</text>`;
  g += `<text x="${ox+4}" y="${pad-10}" font-family="Times New Roman,serif" font-style="italic" font-size="13">y</text>`;
  g += `<text x="${ox-9}" y="${oy+13}" font-family="Times New Roman,serif" font-size="12">O</text>`;
  (items || []).forEach(it => {
    if (it.type === 'point') {
      const px = mapX(it.x).toFixed(1), py = mapY(it.y).toFixed(1);
      g += `<circle cx="${px}" cy="${py}" r="4" fill="#111"/>`;
      if (it.label) g += `<text x="${Number(px)+7}" y="${Number(py)-6}" font-family="Times New Roman,serif" font-style="italic" font-size="13">${it.label}</text>`;
    } else if (it.type === 'line') {
      const x1 = -range, x2 = range;
      g += `<line x1="${mapX(x1).toFixed(1)}" y1="${mapY(it.a * x1).toFixed(1)}" x2="${mapX(x2).toFixed(1)}" y2="${mapY(it.a * x2).toFixed(1)}" stroke="#2563eb" stroke-width="2"/>`;
    } else if (it.type === 'poly') {
      const pts = it.pts.map(p => `${mapX(p[0]).toFixed(1)},${mapY(p[1]).toFixed(1)}`).join(' ');
      g += `<polygon points="${pts}" fill="rgba(37,99,235,0.12)" stroke="#111" stroke-width="1.6"/>`;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${g}</svg>`;
}

function figHistogram(bins, counts, title) {
  const W = 330, H = 200, ox = 44, oy = 165, cw = 42, maxC = Math.max(...counts, 5) + 2;
  const sy = 130 / maxC;
  let s = `<line x1="${ox}" y1="${oy}" x2="${ox + bins.length * cw + 14}" y2="${oy}" stroke="#111" stroke-width="1.6"/>`;
  s += `<line x1="${ox}" y1="${oy}" x2="${ox}" y2="20" stroke="#111" stroke-width="1.6"/>`;
  counts.forEach((c, i) => {
    const x = ox + i * cw, h = c * sy, y = oy - h;
    s += `<rect x="${x}" y="${y.toFixed(1)}" width="${cw}" height="${h.toFixed(1)}" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.4"/>`;
    s += `<text x="${x + cw/2}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" fill="#111">${c}</text>`;
  });
  bins.forEach((b, i) => {
    s += `<text x="${ox + i * cw + cw/2}" y="${oy + 16}" text-anchor="middle" font-size="11" fill="#111">${b}</text>`;
  });
  if (title) s += `<text x="${W/2}" y="14" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">${title}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${s}</svg>`;
}


function svgWrap(W, H, body) { const raw = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${body}</svg>`; return typeof FIGSTYLE !== "undefined" && FIGSTYLE.normalize ? FIGSTYLE.normalize(raw) : raw; }
function svgTxt(x, y, txt, opts = {}) {
  const s = String(txt);
  const it = (opts.italic !== undefined ? opts.italic : /^[a-zA-Z]$/.test(s.trim())) ? ' font-style="italic"' : '';
  const fw = opts.bold ? ' font-weight="bold"' : '';
  const fs = opts.size || 13.5;
  const anc = opts.anchor || 'middle';
  const fill = opts.fill || '#111';
  return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anc}" font-family="Times New Roman, serif"${it}${fw} font-size="${fs}" fill="${fill}">${s}</text>`;
}
function svgArc(cx, cy, r, a1Deg, a2Deg, label, opts = {}) {
  let sweep = ((a2Deg - a1Deg) % 360 + 360) % 360;
  if (sweep === 0) sweep = 360;
  const r1 = (a1Deg * Math.PI) / 180;
  const r2 = ((a1Deg + sweep) * Math.PI) / 180;
  const x1 = cx + r * Math.cos(r1), y1 = cy - r * Math.sin(r1);
  const x2 = cx + r * Math.cos(r2), y2 = cy - r * Math.sin(r2);
  const large = sweep > 180 ? 1 : 0;
  let out = `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${opts.stroke || '#111'}" stroke-width="${opts.sw || 1.2}"/>`;
  if (label) {
    const mid = ((a1Deg + sweep / 2) * Math.PI) / 180;
    const dist = opts.labelDist || (r + 14);
    const lx = cx + dist * Math.cos(mid) + (opts.dx || 0);
    const ly = cy - dist * Math.sin(mid) + 4 + (opts.dy || 0);
    out += svgTxt(lx, ly, label, { size: opts.size || 12.5 });
  }
  return out;
}
function svgRightAngle(vx, vy, a1Deg, a2Deg, sz = 9) {
  const r1 = (a1Deg * Math.PI) / 180;
  const r2 = (a2Deg * Math.PI) / 180;
  const p1 = [vx + sz * Math.cos(r1), vy - sz * Math.sin(r1)];
  const p2 = [vx + sz * Math.cos(r2), vy - sz * Math.sin(r2)];
  const pm = [vx + sz * Math.cos(r1) + sz * Math.cos(r2), vy - sz * Math.sin(r1) - sz * Math.sin(r2)];
  return `<polyline points="${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${pm[0].toFixed(1)},${pm[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="none" stroke="#111" stroke-width="1.2"/>`;
}
function svgTick(x1, y1, x2, y2, count = 1) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len, uy = dy / len;
  const nx = -uy, ny = ux;
  let s = '';
  const gap = 3.5;
  for (let i = 0; i < count; i++) {
    const off = (i - (count - 1) / 2) * gap;
    const cx = mx + ux * off, cy = my + uy * off;
    s += `<line x1="${(cx - nx * 4.5).toFixed(1)}" y1="${(cy - ny * 4.5).toFixed(1)}" x2="${(cx + nx * 4.5).toFixed(1)}" y2="${(cy + ny * 4.5).toFixed(1)}" stroke="#111" stroke-width="1.3"/>`;
  }
  return s;
}
function drawPolyEdges(pts, solidEdges, dashedEdges, labels, labelOffs) {
  let s = '';
  for (const [i, j] of dashedEdges) {
    s += `<line x1="${pts[i][0].toFixed(1)}" y1="${pts[i][1].toFixed(1)}" x2="${pts[j][0].toFixed(1)}" y2="${pts[j][1].toFixed(1)}" stroke="#555" stroke-width="1.3" stroke-dasharray="4,3"/>`;
  }
  for (const [i, j] of solidEdges) {
    s += `<line x1="${pts[i][0].toFixed(1)}" y1="${pts[i][1].toFixed(1)}" x2="${pts[j][0].toFixed(1)}" y2="${pts[j][1].toFixed(1)}" stroke="#111" stroke-width="1.7" stroke-linecap="round"/>`;
  }
  if (labels) {
    pts.forEach((p, idx) => {
      if (!labels[idx]) return;
      const off = (labelOffs && labelOffs[idx]) || [0, -10];
      s += svgTxt(p[0] + off[0], p[1] + off[1], labels[idx], { size: 13 });
    });
  }
  return s;
}

// 3D Prism: n = 3, 4, 5, 6 (or trap: true for trapezoidal prism)
function figPrism(n, topLbls, botLbls, opts = {}) {
  const W = opts.W || 240, H = opts.H || 210;
  let top = [], bot = [], solid = [], dashed = [], offs = [];
  if (n === 3) {
    top = [[75, 45], [165, 35], [120, 72]];
    bot = top.map(([x, y]) => [x, y + 100]);
    solid = [[0,1],[1,2],[2,0],[0,3],[2,5],[1,4],[3,5],[5,4]];
    dashed = [[3,4]];
    offs = [[-12,-6],[12,-6],[10,-8],[-12,14],[12,14],[0,16]];
  } else if (n === 4 && opts.trap) {
    top = [[85, 38], [155, 38], [180, 74], [60, 74]];
    bot = top.map(([x, y]) => [x, y + 98]);
    solid = [[0,1],[1,2],[2,3],[3,0],[3,7],[2,6],[1,5],[7,6],[6,5]];
    dashed = [[0,4],[4,7],[4,5]];
    offs = [[-10,-8],[10,-8],[12,2],[-12,2],[-12,8],[12,8],[12,14],[-12,14]];
  } else if (n === 4) {
    const dx = opts.cube ? 38 : 44, dy = opts.cube ? -24 : -22, h = opts.cube ? 88 : 80, w = opts.cube ? 88 : 106;
    const x0 = 56, y0 = 66;
    top = [[x0+dx, y0+dy], [x0+w+dx, y0+dy], [x0+w, y0], [x0, y0]];
    bot = top.map(([x, y]) => [x, y + h]);
    solid = [[0,1],[1,2],[2,3],[3,0],[3,7],[2,6],[1,5],[7,6],[6,5]];
    dashed = [[0,4],[4,7],[4,5]];
    offs = [[-10,-8],[10,-8],[10,-6],[-12,-4],[-12,6],[12,8],[10,15],[-12,14]];
  } else if (n === 5) {
    const cx = 120, cyTop = 52, rx = 62, ry = 22, h = 102;
    const angs = [160, 100, 35, -30, -110];
    top = angs.map(a => [cx + rx * Math.cos(a*Math.PI/180), cyTop - ry * Math.sin(a*Math.PI/180)]);
    bot = top.map(([x, y]) => [x, y + h]);
    solid = [[0,1],[1,2],[2,3],[3,4],[4,0],[0,5],[4,9],[3,8],[2,7],[5,9],[9,8],[8,7]];
    dashed = [[1,6],[5,6],[6,7]];
    offs = [[-12,-4],[0,-10],[12,-4],[12,6],[-6,10],[-12,10],[-8,-6],[12,10],[12,14],[-6,16]];
  } else {
    const cx = 120, cyTop = 52, rx = 64, ry = 22, h = 102;
    const angs = [165, 115, 65, 15, -45, -125];
    top = angs.map(a => [cx + rx * Math.cos(a*Math.PI/180), cyTop - ry * Math.sin(a*Math.PI/180)]);
    bot = top.map(([x, y]) => [x, y + h]);
    solid = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,6],[5,11],[4,10],[3,9],[6,11],[11,10],[10,9]];
    dashed = [[1,7],[2,8],[6,7],[7,8],[8,9]];
    offs = [[-12,-4],[-6,-10],[6,-10],[12,-4],[12,6],[-6,10],[-12,10],[-8,-6],[8,-6],[12,10],[12,15],[-6,15]];
  }
  const pts = top.concat(bot);
  const lbls = (topLbls || []).concat(botLbls || []);
  let body = drawPolyEdges(pts, solid, dashed, lbls, offs);
  return svgWrap(W, H, body);
}

// 3D Pyramid: n = 3, 4, 6
function figPyramid(n, apexLbl, baseLbls, opts = {}) {
  const W = 230, H = 200;
  let pts = [], solid = [], dashed = [], offs = [];
  if (n === 3) {
    pts = [[115, 28], [55, 152], [175, 152], [130, 115]];
    solid = [[0,1],[0,2],[1,2]];
    dashed = [[0,3],[1,3],[2,3]];
    offs = [[0,-10],[-12,12],[12,12],[10,-6]];
  } else if (n === 4) {
    pts = [[115, 28], [85, 120], [180, 120], [150, 162], [55, 162]];
    solid = [[0,2],[0,3],[0,4],[2,3],[3,4]];
    dashed = [[0,1],[1,2],[1,4]];
    offs = [[0,-10],[-10,-6],[12,2],[12,14],[-12,14]];
  } else {
    const cx = 115, cy = 138, rx = 70, ry = 26;
    const angs = [165, 115, 65, 15, -45, -125];
    pts = [[cx, 26]].concat(angs.map(a => [cx + rx * Math.cos(a*Math.PI/180), cy - ry * Math.sin(a*Math.PI/180)]));
    solid = [[0,1],[0,6],[0,5],[0,4],[1,6],[6,5],[5,4]];
    dashed = [[0,2],[0,3],[1,2],[2,3],[3,4]];
    offs = [[0,-10],[-12,4],[-8,-8],[8,-8],[12,4],[10,14],[-10,14]];
  }
  const lbls = [apexLbl].concat(baseLbls || []);
  return svgWrap(W, H, drawPolyEdges(pts, solid, dashed, lbls, offs));
}

// Cut cuboid/cube helpers
function figCutCube(mode, lbls) {
  const W = 240, HH = 210;
  // Standard cube/cuboid vertices: A(0:back-top-left), B(1:back-top-right), C(2:front-top-right), D(3:front-top-left),
  // E(4:back-bot-left), F(5:back-bot-right), G(6:front-bot-right), H(7:front-bot-left)
  // Wait: in Korean textbooks, top is A(back-left), D(back-right), C(front-right), B(front-left) OR A(top-front-left)...
  // Let's use the exact vertex coordinates matching each problem's naming!
  if (mode === 'AEB') {
    // Cut off corner at F? No, cut along A, E, B: top A(back-left), B(front-left), C(front-right), D(back-right); bot E, F, G, H
    // Actually if A, B, E are connected, A-B-E is a triangle on left face! Let's place A(95,38), D(185,38), C(155,70), B(65,70), E(95,126), H(185,126), G(155,158), F(65,158)
    // Wait: if we cut along A, E, B, wait: A-E-B is already a face if A,B,E,F is left face!
    // In 72-01-02 #10: "직육면체를 세 꼭짓점 A, E, B를 지나는 평면으로 잘라내었다. 모서리 BF와 꼬인 위치..."
    // That means A, B, C, D is top (A=back-left, D=back-right, C=front-right, B=front-left? No, if A, E, B is a cut plane, A, B, E are NOT coplanar on one face, or A-D-C-B: A=top-front-left, B=top-front-right, C=top-back-right, D=top-back-left? Still A-B-E is front face!).
    // If A-B-C-D is top: A(front-left), B(back-left)? No: if A(top-back-left), B(top-front-right), E(bot-front-left) -> A, B, E are 3 vertices of a corner D!
    // Let's draw a clean corner-cut cuboid where the cut triangle is visible at front-top-left or front-top-right!
    const A=[95,40], D=[185,40], C=[155,72], E=[65,160], H=[185,128], G=[155,160], F=[65,160];
    // Standard corner cut: remove front-top-left corner B(65,72) by plane through A(95,40), C(155,72), F(65,160) -> triangle ACF!
    // Or if plane is A-E-B, let's label vertices so that the cut plane IS labeled with the exact 3 letters in the stem!
    const pts = { A:[95,40], D:[185,40], B:[155,72], E:[65,160], H:[185,128], G:[155,160] };
    // Wait: let's just pass custom vertex map!
  }
  const A=[92,38], D=[186,38], C=[154,72], B=[60,72];
  const E=[92,128], H=[186,128], G=[154,162], F=[60,162];
  let s = '';
  if (mode === 'cut_ACF') {
    // Remove front-top-left B: cut face A-C-F
    s += `<polygon points="${A[0]},${A[1]} ${C[0]},${C[1]} ${F[0]},${F[1]}" fill="#eef2ff" stroke="none"/>`;
    s += drawPolyEdges([A,D,C,E,H,G,F], [[0,1],[1,2],[2,5],[5,6],[6,2],[0,2],[0,6],[2,6]], [[0,3],[3,4],[4,1],[3,6]], lbls || ['A','D','C','E','H','G','F'], [[-10,-8],[10,-8],[12,0],[-10,4],[12,4],[12,14],[-12,14]]);
  } else if (mode === 'cut_AEB') {
    // Cut corner D(front-top-left) by plane A-E-B: A(top-back-left), B(top-front-right), E(bot-front-left), C(top-back-right), F(bot-back-left), G(bot-back-right), H(bot-front-right)
    // Wait: if bottom is E(front-left), F(front-right), G(back-right), H(back-left) and top is A(back-left), B(front-right), C(back-right), removed corner is front-top-left!
    s += `<polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${E[0]},${E[1]}" fill="#eef2ff" stroke="none"/>`;
    s += drawPolyEdges([A,D,C,E,H,G,F], [[0,1],[1,2],[2,5],[5,6],[0,2],[0,6],[2,6]], [[0,3],[3,4],[4,1],[3,6]], ['A','D','B','H','G','F','E'], [[-10,-8],[10,-8],[12,0],[-10,4],[12,4],[12,14],[-12,14]]);
  } else if (mode === 'cut_BFC') {
    // Cut corner G? No, cut along B, F, C: remove A or D! Let's place B(top-front-right), C(top-back-right), F(bot-front-right)? No, B-F-C on cube: A(top-back-left), D(top-front-left), C(top-front-right), B(top-back-right)?
    // Easy: top has A(back-left), B(back-right), C(front-right), D(front-left). Wait: if we cut corner C? No, remove corner C(front-top-right) by plane B-D-G, or remove corner A by plane B-D-E.
    // Let's use standard cut_ACF geometry and label the 7 vertices from `lbls`!
    s += `<polygon points="${A[0]},${A[1]} ${C[0]},${C[1]} ${F[0]},${F[1]}" fill="#eef2ff" stroke="none"/>`;
    s += drawPolyEdges([A,D,C,E,H,G,F], [[0,1],[1,2],[2,5],[5,6],[0,2],[0,6],[2,6]], [[0,3],[3,4],[4,1],[3,6]], lbls, [[-10,-8],[10,-8],[12,0],[-10,4],[12,4],[12,14],[-12,14]]);
  } else if (mode === 'mid_rect') {
    // Midpoints P(AD), Q(BC), R(FG), S(EH)
    const P=[(A[0]+D[0])/2, (A[1]+D[1])/2], Q=[(B[0]+C[0])/2, (B[1]+C[1])/2];
    const R=[(F[0]+G[0])/2, (F[1]+G[1])/2], S=[(E[0]+H[0])/2, (E[1]+H[1])/2];
    s += `<polygon points="${P[0]},${P[1]} ${Q[0]},${Q[1]} ${R[0]},${R[1]} ${S[0]},${S[1]}" fill="#dbeafe" fill-opacity="0.65" stroke="#2563eb" stroke-width="1.5"/>`;
    s += drawPolyEdges([A,D,C,B,E,H,G,F], [[0,1],[1,2],[2,3],[3,0],[3,7],[2,6],[1,5],[7,6],[6,5]], [[0,4],[4,5],[4,7]], ['A','D','C','B','E','H','G','F'], [[-10,-8],[10,-8],[12,0],[-12,0],[-12,4],[12,4],[12,14],[-12,14]]);
    s += svgTxt(P[0], P[1]-10, 'P', {size:12.5}) + svgTxt(Q[0], Q[1]-8, 'Q', {size:12.5}) + svgTxt(R[0], R[1]+14, 'R', {size:12.5}) + svgTxt(S[0]-8, S[1]+12, 'S', {size:12.5});
  } else if (mode === 'slice_MN') {
    // Slice top-front edge off: M on AD, N on BC, cut down to E, F? Or wedge!
    const M=[(A[0]+D[0])/2, (A[1]+D[1])/2], N=[(B[0]+C[0])/2, (B[1]+C[1])/2];
    s += `<polygon points="${M[0]},${M[1]} ${N[0]},${N[1]} ${G[0]},${G[1]} ${H[0]},${H[1]}" fill="#eef2ff" stroke="none"/>`;
    s += drawPolyEdges([A,M,N,B,E,H,G,F], [[0,1],[1,2],[2,3],[3,0],[3,7],[2,6],[1,5],[7,6],[6,5]], [[0,4],[4,5],[4,7]], lbls || ['A','M','N','B','E','H','G','F'], [[-10,-8],[6,-10],[6,-8],[-12,0],[-12,4],[12,4],[12,14],[-12,14]]);
  } else if (mode === 'mid3_cut') {
    // Cut corner at midpoints of 3 edges meeting at front-top-left!
    const P=[(A[0]+B[0])/2, (A[1]+B[1])/2], Q=[(B[0]+C[0])/2, (B[1]+C[1])/2], R=[(B[0]+F[0])/2, (B[1]+F[1])/2];
    s += `<polygon points="${P[0]},${P[1]} ${Q[0]},${Q[1]} ${R[0]},${R[1]}" fill="#eef2ff" stroke="none"/>`;
    s += drawPolyEdges([A,D,C,E,H,G,F,P,Q,R], [[0,1],[1,2],[2,5],[5,6],[6,9],[9,7],[7,0],[7,8],[8,9],[8,2]], [[0,3],[3,4],[4,1],[3,6]], lbls || ['A','D','C','E','H','G','F','P','Q','R'], [[-10,-8],[10,-8],[12,0],[-10,4],[12,4],[12,14],[-12,14],[-12,-4],[4,-10],[-12,4]]);
  }
  return svgWrap(W, HH, s);
}

// Cube Net (standard cross net)
function figCubeNet(lbls) {
  const W = 280, H = 200, sz = 44, ox = 60, oy = 32;
  // 4 squares in row 1 (y = oy+sz), 1 above col 1, 1 below col 2
  const rects = [
    [ox + sz, oy],
    [ox, oy + sz], [ox + sz, oy + sz], [ox + 2*sz, oy + sz], [ox + 3*sz, oy + sz],
    [ox + 2*sz, oy + 2*sz]
  ];
  let s = '';
  rects.forEach(([x, y]) => {
    s += `<rect x="${x}" y="${y}" width="${sz}" height="${sz}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
  });
  if (lbls && lbls.verts) {
    lbls.verts.forEach(([x, y, t, dx, dy]) => {
      s += svgTxt(ox + x*sz + (dx||0), oy + y*sz + (dy||0), t, {size:12});
    });
  }
  if (lbls && lbls.faces) {
    rects.forEach(([x, y], i) => {
      if (lbls.faces[i]) s += svgTxt(x + sz/2, y + sz/2 + 5, lbls.faces[i], {size:14, italic:false});
    });
  }
  return svgWrap(W, H, s);
}

// Line with points and optional length arcs
function figLinePts(pts, arcs = [], opts = {}) {
  const W = 330, H = arcs.length ? 96 : 64;
  const y = arcs.length ? 56 : 36;
  const x0 = 28, x1 = W - 28;
  let s = `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#111" stroke-width="1.7"/>`;
  if (!opts.segOnly) {
    s += `<polygon points="${x0-6},${y} ${x0+3},${y-4} ${x0+3},${y+4}" fill="#111"/>`;
    s += `<polygon points="${x1+6},${y} ${x1-3},${y-4} ${x1-3},${y+4}" fill="#111"/>`;
  }
  const posMap = {};
  pts.forEach(p => {
    const px = x0 + 18 + p.t * (x1 - x0 - 36);
    posMap[p.label] = px;
    s += `<circle cx="${px.toFixed(1)}" cy="${y}" r="3.2" fill="#111"/>`;
    s += svgTxt(px, y + 18, p.label, {size:13.5});
  });
  arcs.forEach(a => {
    const ax = posMap[a.from], bx = posMap[a.to];
    if (ax === undefined || bx === undefined) return;
    const mx = (ax + bx) / 2;
    const h = a.h || 18;
    const dir = a.below ? 1 : -1;
    const cy = y + dir * h;
    s += `<path d="M ${ax.toFixed(1)} ${y} Q ${mx.toFixed(1)} ${(y + dir*h*1.6).toFixed(1)} ${bx.toFixed(1)} ${y}" fill="none" stroke="#555" stroke-width="1.1" stroke-dasharray="3,2"/>`;
    if (a.label) s += svgTxt(mx, y + dir * (h + 10) + (dir > 0 ? 4 : 0), a.label, {size:12, italic:false});
  });
  if (opts.lineLabel) s += svgTxt(x1 + 14, y + 4, opts.lineLabel, {size:13.5});
  return svgWrap(W, H, s);
}

// Intersecting rays/lines at O with staggered angle arcs
function figRaysO(rays, arcs, rightPairs = [], opts = {}) {
  const W = opts.W || 270, H = opts.H || 185;
  const ox = opts.ox || W / 2, oy = opts.oy || (opts.flat ? H - 36 : H / 2);
  const R = opts.R || 76;
  let s = '';
  rays.forEach(r => {
    const rad = (r.deg * Math.PI) / 180;
    const x2 = ox + (r.len || R) * Math.cos(rad);
    const y2 = oy - (r.len || R) * Math.sin(rad);
    s += `<line x1="${ox}" y1="${oy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#111" stroke-width="1.7" stroke-linecap="round"/>`;
    if (r.arrow) {
      const a1 = rad + Math.PI * 0.85, a2 = rad - Math.PI * 0.85;
      s += `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${(x2+7*Math.cos(a1)).toFixed(1)},${(y2-7*Math.sin(a1)).toFixed(1)} ${(x2+7*Math.cos(a2)).toFixed(1)},${(y2-7*Math.sin(a2)).toFixed(1)}" fill="#111"/>`;
    }
    if (r.label) {
      const lx = ox + ((r.len || R) + 13) * Math.cos(rad);
      const ly = oy - ((r.len || R) + 13) * Math.sin(rad) + 4;
      s += svgTxt(lx, ly, r.label, {size:13});
    }
  });
  if (opts.oLabel !== false) s += svgTxt(ox + (opts.oDx || 0), oy + (opts.oDy || 16), opts.oLabel || 'O', {size:13});
  rightPairs.forEach(([a1, a2]) => { s += svgRightAngle(ox, oy, a1, a2, 9); });
  const pattern = [20, 29, 23, 33, 26];
  arcs.forEach((a, idx) => {
    const rad = arcs.length > 1 ? pattern[idx % pattern.length] : (a.r || 22);
    s += svgArc(ox, oy, a.r || rad, a.a1, a.a2, a.label, { labelDist: (a.r || rad) + 14, dx: a.dx, dy: a.dy });
  });
  return svgWrap(W, H, s);
}

// Paper strip fold
function figPaperFold(foldDeg, labels, opts = {}) {
  // Horizontal strip y=40..110, folded at bottom-left-ish point F, top point E
  const W = 310, H = 170;
  const yTop = 55, yBot = 115, h = yBot - yTop;
  const xG = 125, xE = xG + h / Math.tan((foldDeg * Math.PI) / 180);
  // Original right edge dashed from E(xE, yTop) to (260, yTop) to (260, yBot) to G(xG, yBot)
  let s = '';
  s += `<line x1="25" y1="${yTop}" x2="${xE.toFixed(1)}" y2="${yTop}" stroke="#111" stroke-width="1.6"/>`;
  s += `<line x1="25" y1="${yBot}" x2="265" y2="${yBot}" stroke="#111" stroke-width="1.6"/>`;
  s += `<line x1="${xE.toFixed(1)}" y1="${yTop}" x2="265" y2="${yTop}" stroke="#666" stroke-width="1.2" stroke-dasharray="4,3"/>`;
  s += `<line x1="265" y1="${yTop}" x2="265" y2="${yBot}" stroke="#666" stroke-width="1.2" stroke-dasharray="4,3"/>`;
  // Folded strip: rotated by 2*foldDeg around E-G
  const rad2 = (2 * foldDeg * Math.PI) / 180;
  const len = 100;
  const xG2 = xG + len * Math.cos(rad2), yG2 = yBot - len * Math.sin(rad2);
  const xE2 = xE + (len - (xE - xG) / Math.cos(rad2)) * Math.cos(rad2);
  // Simpler: reflect point P0=(240, yTop) and Q0=(240, yBot) across line G(xG,yBot) -> E(xE,yTop)
  const vx = xE - xG, vy = yTop - yBot;
  const v2 = vx*vx + vy*vy;
  const refl = (px, py) => {
    const t = ((px - xG)*vx + (py - yBot)*vy) / v2;
    const projx = xG + t*vx, projy = yBot + t*vy;
    return [2*projx - px, 2*projy - py];
  };
  const P1 = refl(265, yTop), Q1 = refl(265, yBot);
  s += `<polygon points="${xG.toFixed(1)},${yBot} ${xE.toFixed(1)},${yTop} ${P1[0].toFixed(1)},${P1[1].toFixed(1)} ${Q1[0].toFixed(1)},${Q1[1].toFixed(1)}" fill="#eef2ff" fill-opacity="0.5" stroke="#111" stroke-width="1.6"/>`;
  // Angle arcs
  const angEG = Math.atan2(yBot - yTop, xE - xG) * 180 / Math.PI;
  if (labels.topLeft) s += svgArc(xE, yTop, 20, angEG + 180, 180 + (180), labels.topLeft);
  if (labels.foldTop) s += svgArc(xE, yTop, 22, 180 + angEG, 180 + 2*angEG, labels.foldTop);
  if (labels.foldBot) s += svgArc(xG, yBot, 22, angEG, 2*angEG, labels.foldBot);
  if (labels.botRight) s += svgArc(xG, yBot, 26, 0, angEG, labels.botRight);
  if (labels.botOpen) s += svgArc(xG, yBot, 18, 2*angEG, 180, labels.botOpen);
  if (labels.pts) {
    s += svgTxt(xE - 6, yTop - 8, labels.pts[0] || 'E', {size:12.5});
    s += svgTxt(xG - 4, yBot + 15, labels.pts[1] || 'G', {size:12.5});
  }
  return svgWrap(W, H, s);
}

// Triangle helper using exact law of cosines / coordinates
function computeTriPts(spec) {
  // spec: { a, b, c } or { a, B, C } or { b, c, A } or { pts: [[x,y],[x,y],[x,y]] }
  let A, B, C;
  if (spec.pts) {
    [A, B, C] = spec.pts;
  } else if (spec.a && spec.b && spec.c) {
    // base BC = a, B at (0,0), C at (a,0)
    const a = spec.a, b = spec.b, c = spec.c;
    const cosB = (a*a + c*c - b*b) / (2*a*c);
    const sinB = Math.sqrt(Math.max(0, 1 - cosB*cosB));
    B = [0, 0]; C = [a, 0]; A = [c * cosB, c * sinB];
  } else if (spec.a && spec.b && spec.C !== undefined) {
    const radC = (spec.C * Math.PI) / 180;
    B = [0, 0]; C = [spec.a, 0]; A = [spec.a - spec.b * Math.cos(radC), spec.b * Math.sin(radC)];
  } else if (spec.a && spec.c && spec.B !== undefined) {
    const radB = (spec.B * Math.PI) / 180;
    B = [0, 0]; C = [spec.a, 0]; A = [spec.c * Math.cos(radB), spec.c * Math.sin(radB)];
  } else if (spec.a && spec.B !== undefined && spec.C !== undefined) {
    const Aang = 180 - spec.B - spec.C;
    const sinA = Math.sin(Aang * Math.PI / 180);
    const c = spec.a * Math.sin(spec.C * Math.PI / 180) / sinA;
    const radB = (spec.B * Math.PI) / 180;
    B = [0, 0]; C = [spec.a, 0]; A = [c * Math.cos(radB), c * Math.sin(radB)];
  } else {
    B = [0, 0]; C = [6, 0]; A = [2, 4];
  }
  return [A, B, C];
}

function drawTriInBox(spec, bx, by, bw, bh) {
  let pts = computeTriPts(spec);
  if (spec.rot) {
    const r = (spec.rot * Math.PI) / 180;
    pts = pts.map(([x, y]) => [x*Math.cos(r) - y*Math.sin(r), x*Math.sin(r) + y*Math.cos(r)]);
  }
  if (spec.flipX) pts = pts.map(([x, y]) => [-x, y]);
  let minX = Math.min(...pts.map(p=>p[0])), maxX = Math.max(...pts.map(p=>p[0]));
  let minY = Math.min(...pts.map(p=>p[1])), maxY = Math.max(...pts.map(p=>p[1]));
  const span = Math.max(maxX - minX, maxY - minY, 1);
  const sc = Math.min((bw - 44) / Math.max(maxX - minX, 0.1), (bh - 44) / Math.max(maxY - minY, 0.1));
  const cx = bx + bw / 2, cy = by + bh / 2;
  const mcx = (minX + maxX) / 2, mcy = (minY + maxY) / 2;
  const sPts = pts.map(([x, y]) => [cx + (x - mcx) * sc, cy - (y - mcy) * sc]);
  let s = `<polygon points="${sPts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" fill="none" stroke="#111" stroke-width="1.7" stroke-linejoin="round"/>`;
  const cent = [(sPts[0][0]+sPts[1][0]+sPts[2][0])/3, (sPts[0][1]+sPts[1][1]+sPts[2][1])/3];
  // Vertex labels
  if (spec.vLabels) {
    sPts.forEach((p, i) => {
      if (!spec.vLabels[i]) return;
      const dx = p[0] - cent[0], dy = p[1] - cent[1], d = Math.hypot(dx, dy) || 1;
      s += svgTxt(p[0] + (dx/d)*14, p[1] + (dy/d)*14 + 4, spec.vLabels[i], {size:13});
    });
  }
  // Side labels (edges: [1,2]=BC(a), [0,2]=AC(b), [0,1]=AB(c))
  const edges = [[1,2],[0,2],[0,1]];
  if (spec.sLabels) {
    edges.forEach(([i, j], ei) => {
      if (!spec.sLabels[ei]) return;
      const mx = (sPts[i][0] + sPts[j][0]) / 2, my = (sPts[i][1] + sPts[j][1]) / 2;
      const dx = mx - cent[0], dy = my - cent[1], d = Math.hypot(dx, dy) || 1;
      s += svgTxt(mx + (dx/d)*14, my + (dy/d)*14 + 4, spec.sLabels[ei], {size:12, italic:false});
    });
  }
  if (spec.ticks) {
    edges.forEach(([i, j], ei) => {
      if (spec.ticks[ei]) s += svgTick(sPts[i][0], sPts[i][1], sPts[j][0], sPts[j][1], spec.ticks[ei]);
    });
  }
  // Angle labels: [A, B, C]
  if (spec.aLabels) {
    sPts.forEach((p, i) => {
      if (!spec.aLabels[i]) return;
      const q1 = sPts[(i+1)%3], q2 = sPts[(i+2)%3];
      let a1 = Math.atan2(p[1] - q1[1], q1[0] - p[0]) * 180 / Math.PI;
      let a2 = Math.atan2(p[1] - q2[1], q2[0] - p[0]) * 180 / Math.PI;
      let sw = ((a2 - a1) % 360 + 360) % 360;
      if (sw > 180) { [a1, a2] = [a2, a1]; }
      if (spec.aLabels[i] === '90°' || spec.rightAt === i) {
        s += svgRightAngle(p[0], p[1], a1, a2, 9);
      } else {
        s += svgArc(p[0], p[1], 16, a1, a2, spec.aLabels[i], {size:11.5, labelDist:28});
      }
    });
  }
  if (spec.title) s += svgTxt(bx + 14, by + 16, spec.title, {size:13, italic:false, bold:true});
  return s;
}

function figTwoTris(t1, t2) {
  return svgWrap(360, 165, drawTriInBox(t1, 5, 10, 168, 145) + drawTriInBox(t2, 185, 10, 168, 145));
}
function figOneTri(t1) {
  return svgWrap(220, 160, drawTriInBox(t1, 10, 8, 200, 144));
}
function figSixTris(baseSpec, cands) {
  const W = 360, H = 140 + Math.ceil(cands.length / 2) * 125;
  let s = drawTriInBox({ ...baseSpec, title: baseSpec.title || '기준' }, 80, 6, 200, 126);
  s += `<line x1="12" y1="136" x2="${W-12}" y2="136" stroke="#cbd5e1" stroke-width="1"/>`;
  cands.forEach((c, idx) => {
    const col = idx % 2, row = Math.floor(idx / 2);
    s += drawTriInBox(c, 8 + col * 176, 142 + row * 124, 168, 118);
  });
  return svgWrap(W, H, s);
}

// Compass-and-straightedge construction figures
function figCompCopyAngle(deg, stepMap, ptLbls) {
  // Left: angle AOB (O at 35,145), Right: ray PQ (P at 195,145)
  const W = 360, H = 180;
  const O = [32, 142], P = [192, 142];
  const rad = (deg * Math.PI) / 180;
  const R1 = 62, R2 = 105;
  const A = [O[0] + R1, O[1]], B = [O[0] + R1 * Math.cos(rad), O[1] - R1 * Math.sin(rad)];
  const D = [P[0] + R1, P[1]], C = [P[0] + R1 * Math.cos(rad), P[1] - R1 * Math.sin(rad)];
  const dAB = Math.hypot(B[0]-A[0], B[1]-A[1]);
  const lbl = ptLbls || {O:'O', A:'A', B:'B', X:'X', Y:'Y', P:'P', C:'C', D:'D', Q:'Q', R:'R'};
  let s = '';
  // Left angle
  s += `<line x1="${O[0]}" y1="${O[1]}" x2="${O[0]+115}" y2="${O[1]}" stroke="#111" stroke-width="1.6"/>`;
  s += `<line x1="${O[0]}" y1="${O[1]}" x2="${(O[0]+110*Math.cos(rad)).toFixed(1)}" y2="${(O[1]-110*Math.sin(rad)).toFixed(1)}" stroke="#111" stroke-width="1.6"/>`;
  // Arc 1 (step 0)
  s += `<path d="M ${(O[0]+R1).toFixed(1)} ${O[1]} A ${R1} ${R1} 0 0 0 ${(O[0]+R1*Math.cos(rad+0.25)).toFixed(1)} ${(O[1]-R1*Math.sin(rad+0.25)).toFixed(1)}" fill="none" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3,2"/>`;
  if (stepMap[0]) s += svgTxt(O[0]+R1*Math.cos(rad*0.5)+10, O[1]-R1*Math.sin(rad*0.5), stepMap[0], {size:12, italic:false, fill:'#2563eb'});
  // Arc 2 at A->B (step 2)
  const abAng = Math.atan2(A[1]-B[1], B[0]-A[0]);
  s += `<path d="M ${(A[0]+dAB*Math.cos(abAng-0.25)).toFixed(1)} ${(A[1]-dAB*Math.sin(abAng-0.25)).toFixed(1)} A ${dAB.toFixed(1)} ${dAB.toFixed(1)} 0 0 0 ${(A[0]+dAB*Math.cos(abAng+0.25)).toFixed(1)} ${(A[1]-dAB*Math.sin(abAng+0.25)).toFixed(1)}" fill="none" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3,2"/>`;
  if (stepMap[2]) s += svgTxt(B[0]-10, B[1]-12, stepMap[2], {size:12, italic:false, fill:'#2563eb'});
  // Right ray
  s += `<line x1="${P[0]}" y1="${P[1]}" x2="${P[0]+125}" y2="${P[1]}" stroke="#111" stroke-width="1.6"/>`;
  // Arc 3 (step 1)
  s += `<path d="M ${(P[0]+R1).toFixed(1)} ${P[1]} A ${R1} ${R1} 0 0 0 ${(P[0]+R1*Math.cos(rad+0.25)).toFixed(1)} ${(P[1]-R1*Math.sin(rad+0.25)).toFixed(1)}" fill="none" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3,2"/>`;
  if (stepMap[1]) s += svgTxt(P[0]+R1*Math.cos(rad*0.4)+11, P[1]-R1*Math.sin(rad*0.4), stepMap[1], {size:12, italic:false, fill:'#2563eb'});
  // Arc 4 at D->C (step 3)
  s += `<path d="M ${(D[0]+dAB*Math.cos(abAng-0.25)).toFixed(1)} ${(D[1]-dAB*Math.sin(abAng-0.25)).toFixed(1)} A ${dAB.toFixed(1)} ${dAB.toFixed(1)} 0 0 0 ${(D[0]+dAB*Math.cos(abAng+0.25)).toFixed(1)} ${(D[1]-dAB*Math.sin(abAng+0.25)).toFixed(1)}" fill="none" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3,2"/>`;
  if (stepMap[3]) s += svgTxt(C[0]-10, C[1]-12, stepMap[3], {size:12, italic:false, fill:'#2563eb'});
  // Ray PC (step 4)
  s += `<line x1="${P[0]}" y1="${P[1]}" x2="${(P[0]+115*Math.cos(rad)).toFixed(1)}" y2="${(P[1]-115*Math.sin(rad)).toFixed(1)}" stroke="#111" stroke-width="1.5"/>`;
  if (stepMap[4]) s += svgTxt(P[0]+95*Math.cos(rad)-12, P[1]-95*Math.sin(rad)-4, stepMap[4], {size:12, italic:false, fill:'#2563eb'});
  // Point labels
  s += svgTxt(O[0]-8, O[1]+14, lbl.O, {size:12.5}) + svgTxt(A[0], A[1]+15, lbl.A, {size:12.5}) + svgTxt(B[0]-10, B[1]-4, lbl.B, {size:12.5});
  s += svgTxt(O[0]+120, O[1]+4, lbl.X, {size:12.5}) + svgTxt(O[0]+115*Math.cos(rad), O[1]-115*Math.sin(rad)-6, lbl.Y, {size:12.5});
  s += svgTxt(P[0]-8, P[1]+14, lbl.P, {size:12.5}) + svgTxt(D[0], D[1]+15, lbl.D, {size:12.5}) + svgTxt(C[0]+8, C[1]-2, lbl.C, {size:12.5});
  s += svgTxt(P[0]+130, P[1]+4, lbl.Q, {size:12.5}) + svgTxt(P[0]+120*Math.cos(rad)+6, P[1]-120*Math.sin(rad)-2, lbl.R, {size:12.5});
  return svgWrap(W, H, s);
}

function figCompParallel(deg, stepMap, ptLbls) {
  const W = 300, H = 195;
  const yL = 148, yM = 58;
  const rad = (deg * Math.PI) / 180;
  const A = [85, yL], P = [A[0] + (yL - yM)/Math.tan(rad), yM];
  const R1 = 44;
  const B = [A[0]+R1, yL], C = [A[0]+R1*Math.cos(rad), yL-R1*Math.sin(rad)];
  const E = [P[0]+R1, yM], D = [P[0]+R1*Math.cos(rad), yM-R1*Math.sin(rad)];
  const dBC = Math.hypot(C[0]-B[0], C[1]-B[1]);
  const lbl = ptLbls || {A:'A', B:'B', C:'C', P:'P', D:'D', E:'E'};
  let s = '';
  // Line l
  s += `<line x1="25" y1="${yL}" x2="270" y2="${yL}" stroke="#111" stroke-width="1.6"/>` + svgTxt(280, yL+4, 'l', {size:13});
  // Transversal (step 0)
  const tx1 = A[0] - 32*Math.cos(rad), ty1 = yL + 32*Math.sin(rad);
  const tx2 = P[0] + 45*Math.cos(rad), ty2 = yM - 45*Math.sin(rad);
  s += `<line x1="${tx1.toFixed(1)}" y1="${ty1.toFixed(1)}" x2="${tx2.toFixed(1)}" y2="${ty2.toFixed(1)}" stroke="#111" stroke-width="1.5"/>`;
  if (stepMap[0]) s += svgTxt(tx2+8, ty2+4, stepMap[0], {size:12, italic:false, fill:'#2563eb'});
  // Arc at A (step 1)
  s += `<path d="M ${(A[0]+R1).toFixed(1)} ${yL} A ${R1} ${R1} 0 0 0 ${(A[0]+R1*Math.cos(rad+0.2)).toFixed(1)} ${(yL-R1*Math.sin(rad+0.2)).toFixed(1)}" fill="none" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3,2"/>`;
  if (stepMap[1]) s += svgTxt(A[0]+R1*Math.cos(rad*0.4)+11, yL-R1*Math.sin(rad*0.4), stepMap[1], {size:12, italic:false, fill:'#2563eb'});
  // Arc at P (step 2)
  s += `<path d="M ${(P[0]+R1).toFixed(1)} ${yM} A ${R1} ${R1} 0 0 0 ${(P[0]+R1*Math.cos(rad+0.2)).toFixed(1)} ${(yM-R1*Math.sin(rad+0.2)).toFixed(1)}" fill="none" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3,2"/>`;
  if (stepMap[2]) s += svgTxt(P[0]+R1*Math.cos(rad*0.4)+11, yM-R1*Math.sin(rad*0.4), stepMap[2], {size:12, italic:false, fill:'#2563eb'});
  // Arc B->C (step 3)
  const bcAng = Math.atan2(B[1]-C[1], C[0]-B[0]);
  s += `<path d="M ${(B[0]+dBC*Math.cos(bcAng-0.25)).toFixed(1)} ${(B[1]-dBC*Math.sin(bcAng-0.25)).toFixed(1)} A ${dBC.toFixed(1)} ${dBC.toFixed(1)} 0 0 0 ${(B[0]+dBC*Math.cos(bcAng+0.25)).toFixed(1)} ${(B[1]-dBC*Math.sin(bcAng+0.25)).toFixed(1)}" fill="none" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3,2"/>`;
  if (stepMap[3]) s += svgTxt(C[0]-12, C[1]-8, stepMap[3], {size:12, italic:false, fill:'#2563eb'});
  // Arc E->D (step 4)
  s += `<path d="M ${(E[0]+dBC*Math.cos(bcAng-0.25)).toFixed(1)} ${(E[1]-dBC*Math.sin(bcAng-0.25)).toFixed(1)} A ${dBC.toFixed(1)} ${dBC.toFixed(1)} 0 0 0 ${(E[0]+dBC*Math.cos(bcAng+0.25)).toFixed(1)} ${(E[1]-dBC*Math.sin(bcAng+0.25)).toFixed(1)}" fill="none" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3,2"/>`;
  if (stepMap[4]) s += svgTxt(D[0]-12, D[1]-8, stepMap[4], {size:12, italic:false, fill:'#2563eb'});
  // Line m through P and D? Wait: line m is horizontal through P, parallel to l! Wait: in compass parallel construction, E is on transversal above P, D is on line m? Wait: if P is vertex, D is on transversal and E is on m! Let's make sure:
  // Actually D is on transversal above P, E is on line m to the right of P! Wait: in our coords, E is at [P[0]+R1, yM] (on m!) and D is at [P[0]+R1*cos, yM-R1*sin] (on transversal!).
  // So line m passes through P and E! And arc is centered at D with radius BC to find E!
  s += `<line x1="40" y1="${yM}" x2="270" y2="${yM}" stroke="#111" stroke-width="1.6"/>` + svgTxt(280, yM+4, 'm', {size:13});
  if (stepMap[5]) s += svgTxt(245, yM-10, stepMap[5], {size:12, italic:false, fill:'#2563eb'});
  s += svgTxt(A[0]-8, yL+15, lbl.A, {size:12.5}) + svgTxt(B[0], yL+15, lbl.B, {size:12.5}) + svgTxt(C[0]-10, C[1]-2, lbl.C, {size:12.5});
  s += svgTxt(P[0]-12, yM-4, lbl.P, {size:12.5}) + svgTxt(D[0]+10, D[1]-4, lbl.D, {size:12.5}) + svgTxt(E[0]+6, yM+15, lbl.E, {size:12.5});
  return svgWrap(W, H, s);
}

function figSquareBE_CF(hasG) {
  const W = 230, H = 220;
  const A=[55,40], B=[55,175], C=[190,175], D=[190,40];
  const E=[105,175], F=[190,125];
  let s = `<polygon points="${A} ${B} ${C} ${D}" fill="none" stroke="#111" stroke-width="1.7"/>`;
  s += `<line x1="${A[0]}" y1="${A[1]}" x2="${E[0]}" y2="${E[1]}" stroke="#111" stroke-width="1.5"/>`;
  s += `<line x1="${B[0]}" y1="${B[1]}" x2="${F[0]}" y2="${F[1]}" stroke="#111" stroke-width="1.5"/>`;
  s += svgRightAngle(B[0], B[1], 0, 90, 8) + svgRightAngle(C[0], C[1], 90, 180, 8);
  s += svgTick(B[0],B[1],E[0],E[1],1) + svgTick(C[0],C[1],F[0],F[1],1);
  s += svgTxt(A[0]-10, A[1]-6, 'A') + svgTxt(B[0]-10, B[1]+14, 'B') + svgTxt(C[0]+10, C[1]+14, 'C') + svgTxt(D[0]+10, D[1]-6, 'D');
  s += svgTxt(E[0], E[1]+15, 'E') + svgTxt(F[0]+12, F[1]+4, 'F');
  if (hasG) {
    // Intersection of AE and BF
    const t = ((A[0]-B[0])*(F[1]-B[1]) - (A[1]-B[1])*(F[0]-B[0])) / ((A[0]-E[0])*(F[1]-B[1]) - (A[1]-E[1])*(F[0]-B[0]));
    const gx = A[0] + t*(E[0]-A[0]), gy = A[1] + t*(E[1]-A[1]);
    s += svgTxt(gx+10, gy-4, 'G');
  }
  return svgWrap(W, H, s);
}

function figIsoTriShared(lbls) {
  const W = 230, H = 210;
  const A=[115,30], B=[45,175], C=[185,175];
  const D=[73,117], E=[157,117]; // AD=AE
  // BE and CD intersect at P
  const t = 0.5;
  const P=[115, 136];
  let s = `<polygon points="${A} ${B} ${C}" fill="none" stroke="#111" stroke-width="1.7"/>`;
  s += `<line x1="${B[0]}" y1="${B[1]}" x2="${E[0]}" y2="${E[1]}" stroke="#111" stroke-width="1.4"/>`;
  s += `<line x1="${C[0]}" y1="${C[1]}" x2="${D[0]}" y2="${D[1]}" stroke="#111" stroke-width="1.4"/>`;
  s += svgTxt(A[0], A[1]-8, 'A') + svgTxt(B[0]-10, B[1]+12, 'B') + svgTxt(C[0]+10, C[1]+12, 'C');
  s += svgTxt(D[0]-12, D[1], 'D') + svgTxt(E[0]+12, E[1], 'E') + svgTxt(P[0], P[1]+16, 'P');
  return svgWrap(W, H, s);
}

function figTwoEqTrisOverlap(angDeg) {
  const W = 250, H = 220;
  const A = [100, 175], L = 115;
  const rad = (angDeg * Math.PI) / 180;
  const B = [A[0] + L, A[1]];
  const C = [A[0] + L*Math.cos(Math.PI/3), A[1] - L*Math.sin(Math.PI/3)];
  const D = [A[0] + L*Math.cos(rad), A[1] - L*Math.sin(rad)];
  const E = [A[0] + L*Math.cos(rad + Math.PI/3), A[1] - L*Math.sin(rad + Math.PI/3)];
  let s = `<polygon points="${A} ${B} ${C}" fill="none" stroke="#111" stroke-width="1.7"/>`;
  s += `<polygon points="${A} ${D} ${E}" fill="none" stroke="#2563eb" stroke-width="1.6"/>`;
  s += `<line x1="${B[0]}" y1="${B[1]}" x2="${D[0].toFixed(1)}" y2="${D[1].toFixed(1)}" stroke="#111" stroke-width="1.3" stroke-dasharray="3,2"/>`;
  s += `<line x1="${C[0].toFixed(1)}" y1="${C[1].toFixed(1)}" x2="${E[0].toFixed(1)}" y2="${E[1].toFixed(1)}" stroke="#111" stroke-width="1.3" stroke-dasharray="3,2"/>`;
  s += svgTxt(A[0]-10, A[1]+12, 'A') + svgTxt(B[0]+10, B[1]+12, 'B') + svgTxt(C[0], C[1]-8, 'C');
  s += svgTxt(D[0]+10, D[1], 'D') + svgTxt(E[0]-10, E[1]-6, 'E');
  return svgWrap(W, H, s);
}

function figSquareEqTri(inside) {
  const W = 230, H = inside ? 210 : 255;
  const oy = inside ? 38 : 95;
  const A=[55, oy], B=[55, oy+130], C=[185, oy+130], D=[185, oy];
  const E = inside ? [120, oy + 130 - 130*Math.sin(Math.PI/3)] : [120, oy - 130*Math.sin(Math.PI/3)];
  let s = `<polygon points="${A} ${B} ${C} ${D}" fill="none" stroke="#111" stroke-width="1.7"/>`;
  if (inside) {
    s += `<polygon points="${E[0].toFixed(1)},${E[1].toFixed(1)} ${B} ${C}" fill="none" stroke="#111" stroke-width="1.6"/>`;
    s += `<line x1="${A[0]}" y1="${A[1]}" x2="${E[0].toFixed(1)}" y2="${E[1].toFixed(1)}" stroke="#111" stroke-width="1.3"/>`;
    s += `<line x1="${D[0]}" y1="${D[1]}" x2="${E[0].toFixed(1)}" y2="${E[1].toFixed(1)}" stroke="#111" stroke-width="1.3"/>`;
    s += svgTxt(E[0], E[1]-8, 'E');
  } else {
    s += `<polygon points="${E[0].toFixed(1)},${E[1].toFixed(1)} ${A} ${D}" fill="none" stroke="#111" stroke-width="1.6"/>`;
    s += `<line x1="${E[0].toFixed(1)}" y1="${E[1].toFixed(1)}" x2="${B[0]}" y2="${B[1]}" stroke="#111" stroke-width="1.3"/>`;
    s += `<line x1="${E[0].toFixed(1)}" y1="${E[1].toFixed(1)}" x2="${C[0]}" y2="${C[1]}" stroke="#111" stroke-width="1.3"/>`;
    s += svgTxt(E[0], E[1]-8, 'P');
  }
  s += svgTxt(A[0]-10, A[1]-6, 'A') + svgTxt(B[0]-10, B[1]+14, 'B') + svgTxt(C[0]+10, C[1]+14, 'C') + svgTxt(D[0]+10, D[1]-6, 'D');
  return svgWrap(W, H, s);
}

function figOverlapSquares(rotDeg) {
  const W = 240, H = 230;
  const cx = 105, cy = 105, sz = 55;
  const A=[cx-sz, cy-sz], B=[cx-sz, cy+sz], C=[cx+sz, cy+sz], D=[cx+sz, cy-sz];
  const r = (rotDeg * Math.PI) / 180;
  const rot = (x, y) => [cx + x*Math.cos(r) - y*Math.sin(r), cy + x*Math.sin(r) + y*Math.cos(r)];
  const p1 = rot(0, sz*1.6), p2 = rot(sz*1.6, sz*1.6), p3 = rot(sz*1.6, 0);
  // Intersections with BC(y=cy+sz) and CD(x=cx+sz)
  const Hpt = [cx + sz * Math.tan(-r), cy + sz];
  const Ipt = [cx + sz, cy + sz * Math.tan(r)];
  let s = `<polygon points="${A} ${B} ${C} ${D}" fill="none" stroke="#111" stroke-width="1.7"/>`;
  s += `<line x1="${A[0]}" y1="${A[1]}" x2="${C[0]}" y2="${C[1]}" stroke="#888" stroke-width="1.1" stroke-dasharray="3,2"/>`;
  s += `<line x1="${B[0]}" y1="${B[1]}" x2="${D[0]}" y2="${D[1]}" stroke="#888" stroke-width="1.1" stroke-dasharray="3,2"/>`;
  s += `<polygon points="${cx},${cy} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)} ${p3[0].toFixed(1)},${p3[1].toFixed(1)}" fill="rgba(37,99,235,0.08)" stroke="#2563eb" stroke-width="1.5"/>`;
  s += svgTxt(A[0]-10, A[1]-4, 'A') + svgTxt(B[0]-10, B[1]+12, 'B') + svgTxt(C[0]+10, C[1]+12, 'C') + svgTxt(D[0]+10, D[1]-4, 'D') + svgTxt(cx-10, cy-4, 'O');
  s += svgTxt(cx + sz*Math.tan(r) + 2, cy + sz + 14, 'H') + svgTxt(cx + sz + 10, cy - sz*Math.tan(r) + 4, 'I');
  return svgWrap(W, H, s);
}

function figLakeWidth(ac, cd, ce, bc) {
  const W = 280, H = 190;
  const O=[140,95], A=[65,45], B=[65,145], D=[215,45], E=[215,145];
  let s = `<ellipse cx="62" cy="95" rx="34" ry="48" fill="#dbeafe" stroke="#93c5fd" stroke-width="1.3"/>`;
  s += `<polygon points="${O} ${A} ${B}" fill="none" stroke="#111" stroke-width="1.6"/>`;
  s += `<polygon points="${O} ${D} ${E}" fill="none" stroke="#111" stroke-width="1.6"/>`;
  s += svgTxt(A[0]-8, A[1]-6, 'A') + svgTxt(B[0]-8, B[1]+14, 'B') + svgTxt(O[0], O[1]-10, 'C');
  s += svgTxt(D[0]+8, D[1]-6, 'E') + svgTxt(E[0]+8, E[1]+14, 'D');
  s += svgTxt(102, 62, `${ac}`, {size:12, italic:false}) + svgTxt(178, 132, `${ce}`, {size:12, italic:false});
  s += svgTxt(102, 132, `${bc}`, {size:12, italic:false}) + svgTxt(178, 62, `${bc}`, {size:12, italic:false});
  s += svgTxt(232, 98, `${cd}`, {size:12, italic:false});
  return svgWrap(W, H, s);
}

function figBowtie(lbls, ticks) {
  const W = 260, H = 170;
  const O=[130,85], A=[55,35], B=[55,135], C=[205,135], D=[205,35];
  let s = `<line x1="${A[0]}" y1="${A[1]}" x2="${C[0]}" y2="${C[1]}" stroke="#111" stroke-width="1.6"/>`;
  s += `<line x1="${B[0]}" y1="${B[1]}" x2="${D[0]}" y2="${D[1]}" stroke="#111" stroke-width="1.6"/>`;
  s += `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#111" stroke-width="1.6"/>`;
  s += `<line x1="${C[0]}" y1="${C[1]}" x2="${D[0]}" y2="${D[1]}" stroke="#111" stroke-width="1.6"/>`;
  if (ticks) {
    s += svgTick(A[0],A[1],O[0],O[1],1) + svgTick(O[0],O[1],C[0],C[1],1);
    s += svgTick(B[0],B[1],O[0],O[1],2) + svgTick(O[0],O[1],D[0],D[1],2);
  }
  const L = lbls || ['A','B','C','D','O'];
  s += svgTxt(A[0]-10, A[1]-4, L[0]) + svgTxt(B[0]-10, B[1]+12, L[1]) + svgTxt(C[0]+10, C[1]+12, L[2]) + svgTxt(D[0]+10, D[1]-4, L[3]) + svgTxt(O[0], O[1]-12, L[4]);
  return svgWrap(W, H, s);
}

function figTwoQuads(vals) {
  const W = 360, H = 175;
  // Left quad ABCD, right quad EFGH
  const q1 = [[35,45],[35,135],[125,135],[145,55]];
  const q2 = [[205,55],[225,135],[315,135],[315,45]];
  let s = `<polygon points="${q1.join(' ')}" fill="none" stroke="#111" stroke-width="1.7"/>`;
  s += `<polygon points="${q2.join(' ')}" fill="none" stroke="#111" stroke-width="1.7"/>`;
  s += svgArc(q1[0][0], q1[0][1], 18, 270, 355, `${vals.b}°`, {size:11.5});
  s += svgArc(q1[1][0], q1[1][1], 16, 0, 90, `${vals.angB}°`, {size:11.5});
  s += svgArc(q2[2][0], q2[2][1], 16, 90, 180, `${vals.angB}°`, {size:11.5});
  s += svgArc(q2[3][0], q2[3][1], 18, 185, 270, `${vals.angD}°`, {size:11.5});
  s += svgTxt(22, 90, `${vals.ab}`, {size:11.5, italic:false}) + svgTxt(80, 152, `${vals.a}`, {size:11.5, italic:false});
  s += svgTxt(146, 98, `${vals.cd}`, {size:11.5, italic:false}) + svgTxt(90, 38, `${vals.ad}`, {size:11.5, italic:false});
  s += svgTxt(202, 98, `${vals.d}`, {size:11.5, italic:false}) + svgTxt(270, 152, `${vals.bc}`, {size:11.5, italic:false});
  s += svgTxt(330, 90, `${vals.c}`, {size:11.5, italic:false});
  return svgWrap(W, H, s);
}


function figMirrorBounce(incDeg, lbl) {
  const W = 280, H = 155;
  const yTop = 32, yBot = 122, h = yBot - yTop;
  const rad = (incDeg * Math.PI) / 180;
  const dx = h * Math.tan(rad);
  const P1 = [140 - dx, yBot], P2 = [140, yTop], P3 = [140 + dx, yBot];
  let s = `<line x1="25" y1="${yTop}" x2="255" y2="${yTop}" stroke="#111" stroke-width="2"/>`;
  s += `<line x1="25" y1="${yBot}" x2="255" y2="${yBot}" stroke="#111" stroke-width="2"/>`;
  s += `<polyline points="${(P1[0]-dx*0.5).toFixed(1)},${(yBot-h*0.5).toFixed(1)} ${P1[0].toFixed(1)},${yBot} ${P2[0].toFixed(1)},${yTop} ${P3[0].toFixed(1)},${yBot} ${(P3[0]+dx*0.4).toFixed(1)},${(yBot-h*0.4).toFixed(1)}" fill="none" stroke="#2563eb" stroke-width="1.6"/>`;
  const gAng = 90 - incDeg;
  s += svgArc(P1[0], yBot, 20, 0, gAng, `${gAng}°`, {size:11.5});
  s += svgArc(P2[0], yTop, 18, 180+gAng, 360-gAng, lbl || 'x', {size:12});
  s += svgTxt(264, yTop+4, 'l', {size:12.5}) + svgTxt(264, yBot+4, 'm', {size:12.5});
  return svgWrap(W, H, s);
}

function figQuadDist(mode, vals) {
  const W = 260, H = 175;
  if (mode === 'trap') {
    const A=[75,40], D=[175,40], C=[215,135], B=[45,135];
    let s = `<polygon points="${A} ${D} ${C} ${B}" fill="none" stroke="#111" stroke-width="1.7"/>`;
    s += `<line x1="${A[0]}" y1="${A[1]}" x2="${A[0]}" y2="${B[1]}" stroke="#555" stroke-width="1.2" stroke-dasharray="3,2"/>`;
    s += svgRightAngle(A[0], B[1], 0, 90, 8);
    if (vals.rightC) s += svgRightAngle(C[0], C[1], 90, 180, 8);
    s += svgTxt(A[0]-8, A[1]-6, 'A') + svgTxt(B[0]-10, B[1]+12, 'B') + svgTxt(C[0]+10, C[1]+12, 'C') + svgTxt(D[0]+8, D[1]-6, 'D');
    if (vals.h) s += svgTxt(A[0]+14, (A[1]+B[1])/2, `${vals.h}`, {size:12, italic:false});
    if (vals.top) s += svgTxt((A[0]+D[0])/2, A[1]-8, `${vals.top}`, {size:12, italic:false});
    if (vals.bot) s += svgTxt((B[0]+C[0])/2, B[1]+15, `${vals.bot}`, {size:12, italic:false});
    if (vals.left) s += svgTxt((A[0]+B[0])/2-16, (A[1]+B[1])/2, `${vals.left}`, {size:12, italic:false});
    if (vals.right) s += svgTxt((C[0]+D[0])/2+16, (C[1]+D[1])/2, `${vals.right}`, {size:12, italic:false});
    return svgWrap(W, H, s);
  } else {
    // parallelogram
    const A=[80,40], D=[205,40], C=[175,135], B=[50,135];
    let s = `<polygon points="${A} ${D} ${C} ${B}" fill="none" stroke="#111" stroke-width="1.7"/>`;
    s += `<line x1="${A[0]}" y1="${A[1]}" x2="${A[0]}" y2="${B[1]}" stroke="#555" stroke-width="1.2" stroke-dasharray="3,2"/>`;
    s += svgRightAngle(A[0], B[1], 0, 90, 8);
    const H2 = [178, 86];
    s += `<line x1="${A[0]}" y1="${A[1]}" x2="${H2[0]}" y2="${H2[1]}" stroke="#555" stroke-width="1.2" stroke-dasharray="3,2"/>`;
    s += svgTxt(A[0]-8, A[1]-6, 'A') + svgTxt(B[0]-10, B[1]+12, 'B') + svgTxt(C[0]+10, C[1]+12, 'C') + svgTxt(D[0]+8, D[1]-6, 'D');
    s += svgTxt(A[0]+14, (A[1]+B[1])/2+4, `${vals.h1} cm`, {size:11.5, italic:false});
    s += svgTxt(135, 72, `${vals.h2} cm`, {size:11.5, italic:false});
    s += svgTxt(115, 152, `${vals.bc} cm`, {size:11.5, italic:false});
    s += svgTxt(205, 92, `${vals.cd} cm`, {size:11.5, italic:false});
    return svgWrap(W, H, s);
  }
}

function figGrid(cols, rows, pts, lineY) {
  const W = 260, H = 190, sz = 26, ox = 28, oy = 22;
  let s = '';
  for (let c = 0; c <= cols; c++) s += `<line x1="${ox+c*sz}" y1="${oy}" x2="${ox+c*sz}" y2="${oy+rows*sz}" stroke="#cbd5e1" stroke-width="1"/>`;
  for (let r = 0; r <= rows; r++) s += `<line x1="${ox}" y1="${oy+r*sz}" x2="${ox+cols*sz}" y2="${oy+r*sz}" stroke="#cbd5e1" stroke-width="1"/>`;
  if (lineY !== undefined) {
    const ly = oy + lineY * sz;
    s += `<line x1="${ox-10}" y1="${ly}" x2="${ox+cols*sz+10}" y2="${ly}" stroke="#111" stroke-width="1.8"/>`;
    s += svgTxt(ox+cols*sz+18, ly+4, 'l', {size:13});
  }
  (pts || []).forEach(p => {
    const px = ox + p.x * sz, py = oy + p.y * sz;
    s += `<circle cx="${px}" cy="${py}" r="3.8" fill="#111"/>`;
    s += svgTxt(px + (p.dx||0), py + (p.dy||-8), p.label, {size:12.5});
  });
  return svgWrap(W, H, s);
}

function figRegPoly(n, lbls) {
  const W = 220, H = 200, cx = 110, cy = 100, R = 68;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (-90 + i * (360 / n)) * Math.PI / 180;
    pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
  }
  let s = `<polygon points="${pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" fill="none" stroke="#111" stroke-width="1.7"/>`;
  if (lbls) {
    pts.forEach((p, i) => {
      if (!lbls[i]) return;
      const dx = p[0] - cx, dy = p[1] - cy, d = Math.hypot(dx, dy) || 1;
      s += svgTxt(p[0] + (dx/d)*14, p[1] + (dy/d)*14 + 4, lbls[i], {size:12.5});
    });
  }
  return svgWrap(W, H, s);
}

function figParallelGrid4(angles, labels, tAng) {
  // 4 lines with given angles intersecting a transversal at tAng
  const W = 290, H = 210;
  const cx = 145, tRad = (tAng * Math.PI) / 180;
  const ys = [40, 80, 120, 160];
  let s = `<line x1="${(cx - 95*Math.cos(tRad)).toFixed(1)}" y1="${(100 + 95*Math.sin(tRad)).toFixed(1)}" x2="${(cx + 95*Math.cos(tRad)).toFixed(1)}" y2="${(100 - 95*Math.sin(tRad)).toFixed(1)}" stroke="#111" stroke-width="1.6"/>`;
  ys.forEach((y, i) => {
    const a = angles[i];
    const rad = ((a - tAng + 90) * 0.0) ; // wait: angle between line and transversal!
    // Line at slope m_i = a - (180 - tAng) or simply line angle = 0 for parallel, slight tilt for non-parallel
    const tilt = (angles[i] - angles[0]) * 0.4;
    const tr = (tilt * Math.PI) / 180;
    const ix = cx + (100 - y) / Math.tan(tRad);
    const x1 = ix - 90 * Math.cos(tr), y1 = y + 90 * Math.sin(tr);
    const x2 = ix + 90 * Math.cos(tr), y2 = y - 90 * Math.sin(tr);
    s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#111" stroke-width="1.5"/>`;
    s += svgTxt(x2 + 12, y2 + 4, labels[i], {size:13});
    s += svgArc(ix, y, 18, tilt, tAng, `${angles[i]}°`, {size:11});
  });
  return svgWrap(W, H, s);
}

function figTriPrismNet(lbls) {
  const W = 280, H = 190;
  const w = 44, h = 76, ox = 74, oy = 56;
  let s = '';
  for (let i = 0; i < 3; i++) {
    s += `<rect x="${ox+i*w}" y="${oy}" width="${w}" height="${h}" fill="none" stroke="#111" stroke-width="1.6"/>`;
  }
  const triH = w * Math.sqrt(3) / 2;
  s += `<polygon points="${ox+w},${oy} ${ox+2*w},${oy} ${ox+1.5*w},${(oy-triH).toFixed(1)}" fill="none" stroke="#111" stroke-width="1.6"/>`;
  s += `<polygon points="${ox+w},${oy+h} ${ox+2*w},${oy+h} ${ox+1.5*w},${(oy+h+triH).toFixed(1)}" fill="none" stroke="#111" stroke-width="1.6"/>`;
  if (lbls) {
    lbls.forEach(([x, y, t]) => { s += svgTxt(x, y, t, {size:12}); });
  }
  return svgWrap(W, H, s);
}


function figDotsPlane(pts) {
  const W = 240, H = 150;
  let s = '';
  pts.forEach(p => {
    s += `<circle cx="${p.x}" cy="${p.y}" r="3.8" fill="#111"/>`;
    s += svgTxt(p.x + (p.dx||0), p.y + (p.dy||-10), p.label, {size:13});
  });
  return svgWrap(W, H, s);
}

function figSemicircleDots(n) {
  const W = 280, H = 155, cx = 140, cy = 122, R = 90;
  let s = `<path d="M ${cx-R} ${cy} A ${R} ${R} 0 0 1 ${cx+R} ${cy} Z" fill="none" stroke="#111" stroke-width="1.6"/>`;
  const lbls = ['A','B','C','D','E','F','G','H'];
  // 4 on diameter, n-4 on arc
  const botCnt = 4, arcCnt = n - 4;
  for (let i = 0; i < botCnt; i++) {
    const x = cx - R + (i / (botCnt - 1)) * 2 * R;
    s += `<circle cx="${x.toFixed(1)}" cy="${cy}" r="3.5" fill="#111"/>`;
    s += svgTxt(x, cy + 16, lbls[i], {size:12.5});
  }
  for (let j = 0; j < arcCnt; j++) {
    const ang = ((j + 1) / (arcCnt + 1)) * Math.PI;
    const x = cx + R * Math.cos(ang), y = cy - R * Math.sin(ang);
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="#111"/>`;
    s += svgTxt(x + 12*Math.cos(ang), y - 12*Math.sin(ang) + 4, lbls[botCnt + j], {size:12.5});
  }
  return svgWrap(W, H, s);
}

function figTwoSquaresAttached(s1, s2, mode) {
  const W = 250, H = 190;
  const sc = 9;
  const xC = 115, yC = 155;
  const A=[xC-s1*sc, yC-s1*sc], B=[xC-s1*sc, yC], C=[xC, yC], D=[xC, yC-s1*sc];
  const E=[xC, yC-s2*sc], F=[xC+s2*sc, yC-s2*sc], G=[xC+s2*sc, yC];
  let s = `<polygon points="${A} ${B} ${C} ${D}" fill="none" stroke="#111" stroke-width="1.7"/>`;
  s += `<polygon points="${C} ${E} ${F} ${G}" fill="none" stroke="#111" stroke-width="1.7"/>`;
  s += `<line x1="${D[0]}" y1="${D[1]}" x2="${F[0]}" y2="${F[1]}" stroke="#2563eb" stroke-width="1.4"/>`;
  s += `<line x1="${B[0]}" y1="${B[1]}" x2="${E[0]}" y2="${E[1]}" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3,2"/>`;
  s += svgTxt(A[0]-10, A[1]-6, 'A') + svgTxt(B[0]-10, B[1]+14, 'B') + svgTxt(C[0], C[1]+15, 'C') + svgTxt(D[0]-10, D[1]-4, 'D');
  s += svgTxt(E[0]+8, E[1]-6, 'E') + svgTxt(F[0]+10, F[1]-6, 'F') + svgTxt(G[0]+10, G[1]+14, 'G');
  return svgWrap(W, H, s);
}

function figEqTriPointsOnSides(mode) {
  const W = 230, H = 200;
  const A=[115,28], B=[40,165], C=[190,165];
  const t = 0.32;
  const D = [A[0]+t*(B[0]-A[0]), A[1]+t*(B[1]-A[1])];
  const E = [B[0]+t*(C[0]-B[0]), B[1]+t*(C[1]-B[1])];
  const F = [C[0]+t*(A[0]-C[0]), C[1]+t*(A[1]-C[1])];
  let s = `<polygon points="${A} ${B} ${C}" fill="none" stroke="#111" stroke-width="1.7"/>`;
  if (mode === 'innerTri') {
    s += `<polygon points="${D[0].toFixed(1)},${D[1].toFixed(1)} ${E[0].toFixed(1)},${E[1].toFixed(1)} ${F[0].toFixed(1)},${F[1].toFixed(1)}" fill="none" stroke="#2563eb" stroke-width="1.4"/>`;
  } else {
    s += `<line x1="${A[0]}" y1="${A[1]}" x2="${E[0].toFixed(1)}" y2="${E[1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>`;
    s += `<line x1="${B[0]}" y1="${B[1]}" x2="${F[0].toFixed(1)}" y2="${F[1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>`;
    s += `<line x1="${C[0]}" y1="${C[1]}" x2="${D[0].toFixed(1)}" y2="${D[1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>`;
  }
  s += svgTxt(A[0], A[1]-8, 'A') + svgTxt(B[0]-10, B[1]+12, 'B') + svgTxt(C[0]+10, C[1]+12, 'C');
  s += svgTxt(D[0]-12, D[1], 'D') + svgTxt(E[0], E[1]+15, 'E') + svgTxt(F[0]+12, F[1], 'F');
  return svgWrap(W, H, s);
}

function figTwoEqOnSegment() {
  const W = 250, H = 180;
  const A=[30,145], C=[115,145], B=[220,145];
  const h1 = (115-30)*Math.sqrt(3)/2, h2 = (220-115)*Math.sqrt(3)/2;
  const D=[(A[0]+C[0])/2, 145-h1], E=[(C[0]+B[0])/2, 145-h2];
  let s = `<polygon points="${A} ${C} ${D[0].toFixed(1)},${D[1].toFixed(1)}" fill="none" stroke="#111" stroke-width="1.6"/>`;
  s += `<polygon points="${C} ${B} ${E[0].toFixed(1)},${E[1].toFixed(1)}" fill="none" stroke="#111" stroke-width="1.6"/>`;
  s += `<line x1="${A[0]}" y1="${A[1]}" x2="${E[0].toFixed(1)}" y2="${E[1].toFixed(1)}" stroke="#2563eb" stroke-width="1.3"/>`;
  s += `<line x1="${B[0]}" y1="${B[1]}" x2="${D[0].toFixed(1)}" y2="${D[1].toFixed(1)}" stroke="#2563eb" stroke-width="1.3"/>`;
  s += svgTxt(A[0]-8, A[1]+14, 'A') + svgTxt(C[0], C[1]+16, 'C') + svgTxt(B[0]+8, B[1]+14, 'B');
  s += svgTxt(D[0], D[1]-8, 'D') + svgTxt(E[0], E[1]-8, 'E');
  return svgWrap(W, H, s);
}

function figIsoRightOnLine(bd, ce) {
  const W = 260, H = 175;
  const D=[55,135], A=[125,135], E=[205,135], B=[55,65], C=[205,75];
  let s = `<line x1="25" y1="135" x2="235" y2="135" stroke="#111" stroke-width="1.6"/>`;
  s += `<polygon points="${A} ${B} ${C}" fill="none" stroke="#111" stroke-width="1.7"/>`;
  s += `<line x1="${B[0]}" y1="${B[1]}" x2="${D[0]}" y2="${D[1]}" stroke="#555" stroke-width="1.3" stroke-dasharray="3,2"/>`;
  s += `<line x1="${C[0]}" y1="${C[1]}" x2="${E[0]}" y2="${E[1]}" stroke="#555" stroke-width="1.3" stroke-dasharray="3,2"/>`;
  s += svgRightAngle(D[0], D[1], 0, 90, 8) + svgRightAngle(E[0], E[1], 90, 180, 8);
  s += svgTxt(A[0], A[1]+15, 'A') + svgTxt(D[0], D[1]+15, 'D') + svgTxt(E[0], E[1]+15, 'E');
  s += svgTxt(B[0]-8, B[1]-6, 'B') + svgTxt(C[0]+8, C[1]-6, 'C');
  s += svgTxt(D[0]-18, 102, `${bd} cm`, {size:11.5, italic:false}) + svgTxt(E[0]+22, 108, `${ce} cm`, {size:11.5, italic:false});
  return svgWrap(W, H, s);
}

function figAngleBisectorDist(pa) {
  const W = 250, H = 170;
  const O=[40,125], P=[175,85];
  const A=[162,125], B=[152,50];
  let s = `<line x1="${O[0]}" y1="${O[1]}" x2="225" y2="${O[1]}" stroke="#111" stroke-width="1.6"/>`;
  s += `<line x1="${O[0]}" y1="${O[1]}" x2="205" y2="22" stroke="#111" stroke-width="1.6"/>`;
  s += `<line x1="${O[0]}" y1="${O[1]}" x2="215" y2="73" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="4,3"/>`;
  s += `<line x1="${P[0]}" y1="${P[1]}" x2="${P[0]}" y2="${O[1]}" stroke="#111" stroke-width="1.3"/>`;
  s += `<line x1="${P[0]}" y1="${P[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#111" stroke-width="1.3"/>`;
  s += svgRightAngle(P[0], O[1], 90, 180, 8);
  s += svgTxt(O[0]-8, O[1]+14, 'O') + svgTxt(P[0]+10, P[1]+2, 'P') + svgTxt(P[0], O[1]+15, 'A') + svgTxt(B[0]-8, B[1]-8, 'B');
  s += svgTxt(P[0]+22, (P[1]+O[1])/2+4, `${pa} cm`, {size:11.5, italic:false});
  return svgWrap(W, H, s);
}

function figRiverWidth(bc, de) {
  const W = 270, H = 175;
  const B=[60,130], C=[135,130], E=[210,130], A=[60,40], D=[210,160];
  let s = `<rect x="20" y="45" width="230" height="45" fill="#dbeafe" opacity="0.6"/>`;
  s += `<line x1="30" y1="130" x2="240" y2="130" stroke="#111" stroke-width="1.6"/>`;
  s += `<polygon points="${A} ${B} ${C}" fill="none" stroke="#111" stroke-width="1.5"/>`;
  s += `<polygon points="${C} ${E} ${D}" fill="none" stroke="#111" stroke-width="1.5"/>`;
  s += svgRightAngle(B[0], B[1], 0, 90, 8) + svgRightAngle(E[0], E[1], 180, 270, 8);
  s += svgTxt(A[0]-8, A[1]-6, 'A') + svgTxt(B[0]-8, B[1]+14, 'B') + svgTxt(C[0], C[1]-10, 'C');
  s += svgTxt(E[0]+10, E[1]-6, 'E') + svgTxt(D[0]+10, D[1]+12, 'D');
  s += svgTxt(98, 145, `${bc} m`, {size:11.5, italic:false}) + svgTxt(172, 120, `${bc} m`, {size:11.5, italic:false});
  s += svgTxt(232, 148, `${de} m`, {size:11.5, italic:false});
  return svgWrap(W, H, s);
}





const PT = (function() {
  const module = { exports: {} };
  const exports = module.exports;
  function require(p) {
    if (p && p.indexOf('figstyle') >= 0 && typeof FIGSTYLE !== 'undefined') return FIGSTYLE;
    if (p && p.indexOf('people') >= 0 && typeof PEOPLE !== 'undefined') return PEOPLE;
    return {};
  }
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


// ===== NEW_TOOLS ===== n_h_poly44.js
;(function(){const box={exports:{}};(function(module,exports){
/**
 * 중학교 평면도형(종이 테이프 접기) 및 닮음 활용(축도·거울 높이 측정) 흑백 SVG 생성기 (P44N)
 *
 * [도구 1] drawFoldedTapeP44N(input)
 * - 폭이 일정한 종이 테이프를 한 직선(접는 선)을 따라 접었을 때의 평행선·각도 장면을 정확한 기하 작도로 그린다.
 * - 양 끝 물결 절단면, 접히기 전 점선 테이프, 옅은 회색 음영, 접힌 부분의 점선 경계선,
 *   그리고 세 각(주어진 외각/동측내각, 접힌 각 x, 내부 꼭지각 y)의 호와 글자를 겹침 없이 배치한다.
 *
 * input JSON 형식 (drawFoldedTapeP44N):
 * {
 *   foldAngleDeg: number,            // 접는 선이 아랫변과 이루는 예각 (도, 20 <= foldAngleDeg <= 75)
 *   givenLabel: string,              // 접는 선과 오른쪽 윗변 점선이 이루는 둔각 글자 (예: "125°")
 *   xLabel?: string,                 // 접는 선과 오른쪽 아랫변 점선이 이루는 예각 글자 (기본 "x")
 *   yLabel?: string,                 // 접힌 테이프와 윗변이 이루는 삼각형 내부 각 글자 (기본 "y")
 *   tapeHeight?: number,             // 테이프 폭 (기본 74)
 *   targetWidth?: number,            // SVG 목표 너비 (기본 380, 범위 340~420)
 *   labelOffsets?: {
 *     given?: { dx?: number, dy?: number },
 *     x?: { dx?: number, dy?: number },
 *     y?: { dx?: number, dy?: number }
 *   }
 * }
 *
 * 입력 예시 (drawFoldedTapeP44N):
 * {
 *   "foldAngleDeg": 55,
 *   "givenLabel": "125°",
 *   "xLabel": "x",
 *   "yLabel": "y"
 * }
 *
 * [도구 2] drawHeightMeasureP44N(input)
 * - 닮음을 이용한 실생활 높이·거리 측정 장면(축도 나무 높이 측정 / 거울 반사 건물·시계탑 높이 측정)을
 *   정확한 닮음비 좌표로 그리는 범용 흑백 SVG 생성기.
 *
 * input JSON 형식 (drawHeightMeasureP44N):
 * 1) mode === "scaleTree":
 * {
 *   mode: "scaleTree",
 *   eyeHeight: number,               // 관측자 눈높이 (> 0)
 *   distance: number,                // 관측자에서 나무까지의 거리 (> 0)
 *   scaleBase: number,               // 축도 직각삼각형 밑변 길이 (> 0)
 *   scaleHeight: number,             // 축도 직각삼각형 높이 (> 0)
 *   eyeHeightLabel: string,          // 눈높이 치수 글자 (예: "1.5 m")
 *   distanceLabel: string,           // 거리 치수 글자 (예: "6 m")
 *   scaleBaseLabel: string,          // 축도 밑변 치수 글자 (예: "3 cm")
 *   scaleHeightLabel: string,        // 축도 높이 치수 글자 (예: "1.2 cm")
 *   labels?: { A?: string, B?: string, C?: string, Ap?: string, Bp?: string, Cp?: string },
 *   targetWidth?: number             // SVG 목표 너비 (기본 400, 범위 340~420)
 * }
 *
 * 2) mode === "mirror":
 * {
 *   mode: "mirror",
 *   objectType: "building" | "clockTower", // 측정 대상 물체 종류
 *   personSide: "left" | "right",          // 관측자 위치 ("left" 또는 "right")
 *   eyeHeight: number,                     // 관측자 눈높이 (> 0)
 *   personDist: number,                    // 관측자와 거울 사이 거리 (> 0)
 *   objectDist: number,                    // 물체와 거울 사이 거리 (> 0)
 *   eyeHeightLabel?: string,               // 눈높이 치수 글자 (선택)
 *   personDistLabel?: string,              // 관측자-거울 거리 치수 글자 (선택)
 *   objectDistLabel?: string,              // 물체-거울 거리 치수 글자 (선택)
 *   objectHeightLabel?: string,            // 물체 높이 치수 글자 (선택)
 *   mirrorLabel?: string,                  // 거울 이름표 (기본 "거울")
 *   vertexLabels?: { objTop?: string, objBase?: string, mirror?: string, eye?: string, feet?: string },
 *   showRightAngles?: boolean,             // 직각 표시 여부 (기본 true)
 *   targetWidth?: number                   // SVG 목표 너비 (기본 390, 범위 340~420)
 * }
 *
 * 입력 예시 (drawHeightMeasureP44N):
 * {
 *   "mode": "mirror",
 *   "objectType": "clockTower",
 *   "personSide": "right",
 *   "eyeHeight": 1.5,
 *   "personDist": 2.4,
 *   "objectDist": 12,
 *   "eyeHeightLabel": "1.5 m",
 *   "personDistLabel": "2.4 m",
 *   "objectHeightLabel": "7.5 m",
 *   "mirrorLabel": "거울",
 *   "vertexLabels": { "objTop": "A", "objBase": "B", "mirror": "C", "eye": "D", "feet": "E" },
 *   "showRightAngles": true
 * }
 */

function escXmlP44N(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtP44N(n) {
  return Number(n.toFixed(2));
}

function createBBoxTrackerP44N() {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  return {
    addPoint(x, y) {
      if (!Number.isFinite(x) || !Number.isFinite(y)) return;
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    },
    addRect(x, y, w, h) {
      this.addPoint(x, y);
      this.addPoint(x + w, y + h);
    },
    getBox(pad) {
      const p = pad == null ? 14 : pad;
      return {
        x: minX - p,
        y: minY - p,
        w: Math.max(10, maxX - minX + 2 * p),
        h: Math.max(10, maxY - minY + 2 * p)
      };
    }
  };
}

function estimateTextSizeP44N(text, fontSize) {
  const s = String(text || '');
  let w = 0;
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i);
    if (code >= 0xAC00 && code <= 0xD7A3) w += fontSize * 0.95;
    else if (s[i] === ' ') w += fontSize * 0.35;
    else if (s[i] === "'" || s[i] === '°' || s[i] === '.') w += fontSize * 0.38;
    else w += fontSize * 0.62;
  }
  return { w: Math.max(fontSize * 0.6, w), h: fontSize * 1.05 };
}

function segIntersectsRectP44N(x1, y1, x2, y2, rx, ry, rw, rh) {
  const xMin = rx, xMax = rx + rw, yMin = ry, yMax = ry + rh;
  if (Math.max(x1, x2) < xMin || Math.min(x1, x2) > xMax ||
      Math.max(y1, y2) < yMin || Math.min(y1, y2) > yMax) {
    return false;
  }
  if (x1 >= xMin && x1 <= xMax && y1 >= yMin && y1 <= yMax) return true;
  if (x2 >= xMin && x2 <= xMax && y2 >= yMin && y2 <= yMax) return true;
  const edges = [
    [xMin, yMin, xMax, yMin],
    [xMax, yMin, xMax, yMax],
    [xMax, yMax, xMin, yMax],
    [xMin, yMax, xMin, yMin]
  ];
  function ccw(ax, ay, bx, by, cx, cy) {
    return (cy - ay) * (bx - ax) > (by - ay) * (cx - ax);
  }
  function inter(ax, ay, bx, by, cx, cy, dx, dy) {
    return (ccw(ax, ay, cx, cy, dx, dy) !== ccw(bx, by, cx, cy, dx, dy)) &&
           (ccw(ax, ay, bx, by, cx, cy) !== ccw(ax, ay, bx, by, dx, dy));
  }
  for (let i = 0; i < edges.length; i++) {
    const e = edges[i];
    if (inter(x1, y1, x2, y2, e[0], e[1], e[2], e[3])) return true;
  }
  return false;
}

function rectIntersectsRectP44N(a, b) {
  return !(a.x + a.w < b.x || b.x + b.w < a.x || a.y + a.h < b.y || b.y + b.h < a.y);
}

function placeLabelSafeP44N(candidates, text, fontSize, segments, placedBoxes) {
  const sz = estimateTextSizeP44N(text, fontSize);
  let best = candidates[0];
  let bestScore = Infinity;
  for (let i = 0; i < candidates.length; i++) {
    const c = candidates[i];
    const box = { x: c.x - sz.w / 2 - 2, y: c.y - sz.h / 2 - 2, w: sz.w + 4, h: sz.h + 4 };
    let score = i * 0.25;
    for (let j = 0; j < segments.length; j++) {
      const s = segments[j];
      if (segIntersectsRectP44N(s[0], s[1], s[2], s[3], box.x, box.y, box.w, box.h)) {
        score += 100;
      }
    }
    for (let j = 0; j < placedBoxes.length; j++) {
      if (rectIntersectsRectP44N(box, placedBoxes[j])) {
        score += 120;
      }
    }
    if (score < bestScore) {
      bestScore = score;
      best = c;
      if (score < 1) break;
    }
  }
  const finalBox = { x: best.x - sz.w / 2 - 2, y: best.y - sz.h / 2 - 2, w: sz.w + 4, h: sz.h + 4 };
  placedBoxes.push(finalBox);
  return { x: best.x, y: best.y, box: finalBox };
}

function renderTextP44N(x, y, text, opts) {
  const o = opts || {};
  const fontSize = o.fontSize || 13.5;
  const italic = !!o.italic;
  const family = o.family || (italic ? 'Georgia, "Times New Roman", serif' : 'Georgia, "Noto Serif KR", serif');
  const styleAttr = italic ? ' font-style="italic"' : '';
  const anchor = o.anchor || 'middle';
  return `<text x="${fmtP44N(x)}" y="${fmtP44N(y)}" font-family='${family}' font-size="${fontSize}"${styleAttr} fill="#111" text-anchor="${anchor}" dominant-baseline="central">${escXmlP44N(text)}</text>`;
}

function makeWavyPathP44N(x1, y1, x2, y2, amp, waves) {
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const nx = -dy / len, ny = dx / len;
  const n = waves || 3;
  let d = `M ${fmtP44N(x1)} ${fmtP44N(y1)}`;
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 0.5) / n, t2 = (i + 1) / n;
    const sign = (i % 2 === 0) ? 1 : -1;
    const cx = x1 + dx * t1 + nx * amp * sign;
    const cy = y1 + dy * t1 + ny * amp * sign;
    const ex = x1 + dx * t2;
    const ey = y1 + dy * t2;
    d += ` Q ${fmtP44N(cx)} ${fmtP44N(cy)} ${fmtP44N(ex)} ${fmtP44N(ey)}`;
  }
  return d;
}

function drawDashedDimArcP44N(x1, y1, x2, y2, bulge, label, fontSize, tracker, placedBoxes, segments, labelOffset) {
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1e-3) return '';
  const nx = -dy / len, ny = dx / len;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const cx = mx + nx * bulge * 2;
  const cy = my + ny * bulge * 2;
  const apexX = mx + nx * bulge;
  const apexY = my + ny * bulge;

  tracker.addPoint(x1, y1);
  tracker.addPoint(x2, y2);
  tracker.addPoint(apexX, apexY);

  let out = `<path d="M ${fmtP44N(x1)} ${fmtP44N(y1)} Q ${fmtP44N(cx)} ${fmtP44N(cy)} ${fmtP44N(x2)} ${fmtP44N(y2)}" fill="none" stroke="#222" stroke-width="1.15" stroke-dasharray="4,3"/>`;
  if (label) {
    const sz = estimateTextSizeP44N(label, fontSize);
    const offX = (labelOffset && labelOffset.dx) || 0;
    const offY = (labelOffset && labelOffset.dy) || 0;
    const lx = apexX + offX;
    const ly = apexY + offY;
    const padX = 4, padY = 2;
    out += `<rect x="${fmtP44N(lx - sz.w / 2 - padX)}" y="${fmtP44N(ly - sz.h / 2 - padY)}" width="${fmtP44N(sz.w + 2 * padX)}" height="${fmtP44N(sz.h + 2 * padY)}" fill="#fff"/>`;
    out += renderTextP44N(lx, ly, label, { fontSize, italic: /^[a-zA-Z]$/.test(label.trim()) });
    tracker.addRect(lx - sz.w / 2 - padX, ly - sz.h / 2 - padY, sz.w + 2 * padX, sz.h + 2 * padY);
    placedBoxes.push({ x: lx - sz.w / 2 - padX, y: ly - sz.h / 2 - padY, w: sz.w + 2 * padX, h: sz.h + 2 * padY });
  }
  return out;
}

function drawPersonIconP44N(feetX, groundY, eyeY, facingRight) {
  const totalH = groundY - eyeY;
  const headR = Math.max(4.5, Math.min(9.5, totalH * 0.105));
  const headCy = eyeY + headR * 0.15;
  const dir = facingRight ? 1 : -1;
  const bodyX = feetX - dir * headR * 0.55;
  const neckY = headCy + headR;
  const shoulderY = neckY + totalH * 0.04;
  const hipY = groundY - totalH * 0.42;
  const parts = [];
  // Head
  parts.push(`<circle cx="${fmtP44N(bodyX)}" cy="${fmtP44N(headCy)}" r="${fmtP44N(headR)}" fill="#f2f2f2" stroke="#111" stroke-width="1.2"/>`);
  // Hair cap
  parts.push(`<path d="M ${fmtP44N(bodyX - headR * 0.9)} ${fmtP44N(headCy - headR * 0.2)} A ${fmtP44N(headR)} ${fmtP44N(headR)} 0 0 1 ${fmtP44N(bodyX + headR * 0.85)} ${fmtP44N(headCy - headR * 0.35)}" fill="none" stroke="#111" stroke-width="1.8"/>`);
  // Eye dot
  parts.push(`<circle cx="${fmtP44N(bodyX + dir * headR * 0.52)}" cy="${fmtP44N(eyeY)}" r="1.1" fill="#111"/>`);
  // Torso
  const torsoW = headR * 1.15;
  parts.push(`<rect x="${fmtP44N(bodyX - torsoW / 2)}" y="${fmtP44N(shoulderY)}" width="${fmtP44N(torsoW)}" height="${fmtP44N(hipY - shoulderY)}" rx="3" fill="#e6e6e6" stroke="#111" stroke-width="1.2"/>`);
  // Legs
  parts.push(`<line x1="${fmtP44N(bodyX - torsoW * 0.22)}" y1="${fmtP44N(hipY)}" x2="${fmtP44N(bodyX - torsoW * 0.26)}" y2="${fmtP44N(groundY)}" stroke="#111" stroke-width="1.5"/>`);
  parts.push(`<line x1="${fmtP44N(bodyX + torsoW * 0.22)}" y1="${fmtP44N(hipY)}" x2="${fmtP44N(bodyX + torsoW * 0.26)}" y2="${fmtP44N(groundY)}" stroke="#111" stroke-width="1.5"/>`);
  return {
    svg: parts.join(''),
    minX: bodyX - headR - 4,
    maxX: bodyX + headR + 4,
    minY: headCy - headR - 2
  };
}

function drawRightAngleMarkP44N(vx, vy, p1x, p1y, p2x, p2y, size) {
  const s = size || 8;
  const l1 = Math.hypot(p1x - vx, p1y - vy);
  const l2 = Math.hypot(p2x - vx, p2y - vy);
  if (l1 < 1e-3 || l2 < 1e-3) return '';
  const u1x = (p1x - vx) / l1, u1y = (p1y - vy) / l1;
  const u2x = (p2x - vx) / l2, u2y = (p2y - vy) / l2;
  const a1x = vx + u1x * s, a1y = vy + u1y * s;
  const a2x = vx + u2x * s, a2y = vy + u2y * s;
  const cx = a1x + u2x * s, cy = a1y + u2y * s;
  return `<polyline points="${fmtP44N(a1x)},${fmtP44N(a1y)} ${fmtP44N(cx)},${fmtP44N(cy)} ${fmtP44N(a2x)},${fmtP44N(a2y)}" fill="none" stroke="#111" stroke-width="1.15"/>`;
}

const NEW_TOOLS = {
  drawFoldedTapeP44N: function (input) {
    if (!input || typeof input !== 'object') {
      throw new Error('drawFoldedTapeP44N: input object is required');
    }
    const thetaDeg = Number(input.foldAngleDeg);
    if (!Number.isFinite(thetaDeg) || thetaDeg < 20 || thetaDeg > 75) {
      throw new Error('drawFoldedTapeP44N: foldAngleDeg must be between 20 and 75');
    }
    const givenLabel = input.givenLabel != null ? String(input.givenLabel) : `${180 - thetaDeg}°`;
    const xLabel = input.xLabel != null ? String(input.xLabel) : 'x';
    const yLabel = input.yLabel != null ? String(input.yLabel) : 'y';
    const h = Number(input.tapeHeight) || 74;
    const targetWidth = Math.max(340, Math.min(420, Number(input.targetWidth) || 380));
    const offsets = input.labelOffsets || {};

    const rad = (thetaDeg * Math.PI) / 180;
    const rad2 = 2 * rad;

    // Math coordinates (y up), then convert to SVG (y down)
    const P = { x: 0, y: 0 };
    const Q = { x: h / Math.tan(rad), y: h };
    const ux = Math.cos(rad2), uy = Math.sin(rad2);
    const Rx = Math.abs(Math.cos(rad2)) < 1e-6 ? 0 : h / Math.tan(rad2);
    const R = { x: Rx, y: h };

    const xLeft = Math.min(P.x, R.x) - 96;
    const xRight = Math.max(P.x, Q.x) + 108;

    const qProj = (Q.x - P.x) * ux + (Q.y - P.y) * uy;
    const rDist = h / Math.sin(rad2);
    const Ltop = Math.max(rDist, qProj) + 74;

    const F1 = { x: P.x + Ltop * ux, y: P.y + Ltop * uy };
    const F2 = { x: Q.x + (Ltop - qProj) * ux, y: Q.y + (Ltop - qProj) * uy };

    function toSvg(pt) {
      return { x: pt.x, y: -pt.y };
    }
    const sP = toSvg(P), sQ = toSvg(Q), sR = toSvg(R);
    const sF1 = toSvg(F1), sF2 = toSvg(F2);
    const sLT = { x: xLeft, y: -h }, sLB = { x: xLeft, y: 0 };
    const sRT = { x: xRight, y: -h }, sRB = { x: xRight, y: 0 };

    const tracker = createBBoxTrackerP44N();
    [sP, sQ, sR, sF1, sF2, sLT, sLB, sRT, sRB].forEach(p => tracker.addPoint(p.x, p.y));

    const segments = [
      [sLT.x, sLT.y, sR.x, sR.y],
      [sLB.x, sLB.y, sP.x, sP.y],
      [sP.x, sP.y, sQ.x, sQ.y],
      [sP.x, sP.y, sF1.x, sF1.y],
      [sQ.x, sQ.y, sF2.x, sF2.y],
      [sQ.x, sQ.y, sRT.x, sRT.y],
      [sP.x, sP.y, sRB.x, sRB.y],
      [sR.x, sR.y, sQ.x, sQ.y]
    ];
    const placedBoxes = [];

    const leftWave = makeWavyPathP44N(sLT.x, sLT.y, sLB.x, sLB.y, 6, 3);
    const rightWave = makeWavyPathP44N(sRT.x, sRT.y, sRB.x, sRB.y, 6, 3);
    const topWave = makeWavyPathP44N(sF1.x, sF1.y, sF2.x, sF2.y, 6, 3);

    const els = [];
    // Left horizontal tape (shaded light gray)
    const leftTapePath = `${leftWave} L ${fmtP44N(sP.x)} ${fmtP44N(sP.y)} L ${fmtP44N(sR.x)} ${fmtP44N(sR.y)} Z`;
    els.push(`<path d="${leftTapePath}" fill="#eeeeee" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/>`);

    // Unfolded dashed continuation on right
    els.push(`<line x1="${fmtP44N(sQ.x)}" y1="${fmtP44N(sQ.y)}" x2="${fmtP44N(sRT.x)}" y2="${fmtP44N(sRT.y)}" stroke="#222" stroke-width="1.3" stroke-dasharray="5,3"/>`);
    els.push(`<line x1="${fmtP44N(sP.x)}" y1="${fmtP44N(sP.y)}" x2="${fmtP44N(sRB.x)}" y2="${fmtP44N(sRB.y)}" stroke="#222" stroke-width="1.3" stroke-dasharray="5,3"/>`);
    els.push(`<path d="${rightWave}" fill="none" stroke="#222" stroke-width="1.3" stroke-dasharray="5,3"/>`);

    // Folded strip (slightly darker light gray)
    const foldedPath = `M ${fmtP44N(sP.x)} ${fmtP44N(sP.y)} L ${fmtP44N(sQ.x)} ${fmtP44N(sQ.y)} L ${fmtP44N(sF2.x)} ${fmtP44N(sF2.y)} ${topWave.replace(/^M [^ ]+ [^ ]+/, '')} L ${fmtP44N(sP.x)} ${fmtP44N(sP.y)} Z`;
    // Build folded strip cleanly from F1 -> wavy -> F2 -> Q -> P -> F1
    const foldedStripPath = `${topWave} L ${fmtP44N(sQ.x)} ${fmtP44N(sQ.y)} L ${fmtP44N(sP.x)} ${fmtP44N(sP.y)} Z`;
    els.push(`<path d="${foldedStripPath}" fill="#e6e6e6" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/>`);

    // Dotted hidden top edge R -> Q inside folded strip
    els.push(`<line x1="${fmtP44N(sR.x)}" y1="${fmtP44N(sR.y)}" x2="${fmtP44N(sQ.x)}" y2="${fmtP44N(sQ.y)}" stroke="#333" stroke-width="1.15" stroke-dasharray="2.5,2.5"/>`);

    // Helper for SVG angle arc (math angles in deg, CCW from +x)
    function drawAngleArc(centerSvg, r, startDegMath, endDegMath) {
      let sweep = endDegMath - startDegMath;
      while (sweep < 0) sweep += 360;
      const a1 = (startDegMath * Math.PI) / 180;
      const a2 = ((startDegMath + sweep) * Math.PI) / 180;
      const x1 = centerSvg.x + r * Math.cos(a1);
      const y1 = centerSvg.y - r * Math.sin(a1);
      const x2 = centerSvg.x + r * Math.cos(a2);
      const y2 = centerSvg.y - r * Math.sin(a2);
      const largeArc = sweep > 180 ? 1 : 0;
      return `<path d="M ${fmtP44N(x1)} ${fmtP44N(y1)} A ${r} ${r} 0 ${largeArc} 0 ${fmtP44N(x2)} ${fmtP44N(y2)}" fill="none" stroke="#111" stroke-width="1.15"/>`;
    }

    const fontSize = 14;

    // 1. Angle x at P: from 0 deg to thetaDeg
    const rx = 24;
    els.push(drawAngleArc(sP, rx, 0, thetaDeg));
    const bisX = (thetaDeg / 2) * Math.PI / 180;
    const ox = offsets.x || {};
    const candX = [36, 40, 32, 44].map(d => ({
      x: sP.x + d * Math.cos(bisX) + (ox.dx || 0),
      y: sP.y - d * Math.sin(bisX) + (ox.dy || 0)
    }));
    const posX = placeLabelSafeP44N(candX, xLabel, fontSize, segments, placedBoxes);
    els.push(renderTextP44N(posX.x, posX.y, xLabel, { fontSize, italic: /^[a-zA-Z]$/.test(xLabel) }));
    tracker.addRect(posX.box.x, posX.box.y, posX.box.w, posX.box.h);

    // 2. Given angle at Q: from (180 + thetaDeg) to 360 deg (measure 180 - thetaDeg)
    const rg = 18;
    els.push(drawAngleArc(sQ, rg, 180 + thetaDeg, 360));
    const bisG = (270 + thetaDeg / 2) * Math.PI / 180;
    const og = offsets.given || {};
    const candG = [34, 38, 42, 30].map(d => ({
      x: sQ.x + d * Math.cos(bisG) + (og.dx || 0),
      y: sQ.y - d * Math.sin(bisG) + (og.dy || 0)
    }));
    const posG = placeLabelSafeP44N(candG, givenLabel, fontSize, segments, placedBoxes);
    els.push(renderTextP44N(posG.x, posG.y, givenLabel, { fontSize, italic: false }));
    tracker.addRect(posG.box.x, posG.box.y, posG.box.w, posG.box.h);

    // 3. Angle y at R: between ray R->P (2*thetaDeg - 180) and ray R->Q (0 deg)
    const ry = 20;
    const startY = rad2 * 180 / Math.PI - 180; // negative angle
    els.push(drawAngleArc(sR, ry, startY, 0));
    const bisY = ((startY) / 2) * Math.PI / 180;
    const oy = offsets.y || {};
    const candY = [32, 36, 28, 40].map(d => ({
      x: sR.x + d * Math.cos(bisY) + (oy.dx || 0),
      y: sR.y - d * Math.sin(bisY) + (oy.dy || 0)
    }));
    const posY = placeLabelSafeP44N(candY, yLabel, fontSize, segments, placedBoxes);
    els.push(renderTextP44N(posY.x, posY.y, yLabel, { fontSize, italic: /^[a-zA-Z]$/.test(yLabel) }));
    tracker.addRect(posY.box.x, posY.box.y, posY.box.w, posY.box.h);

    const vb = tracker.getBox(14);
    const scale = targetWidth / vb.w;
    const svgW = Math.round(targetWidth);
    const svgH = Math.round(vb.h * scale);

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${svgW}" height="${svgH}" viewBox="${fmtP44N(vb.x)} ${fmtP44N(vb.y)} ${fmtP44N(vb.w)} ${fmtP44N(vb.h)}">` +
      `<rect x="${fmtP44N(vb.x)}" y="${fmtP44N(vb.y)}" width="${fmtP44N(vb.w)}" height="${fmtP44N(vb.h)}" fill="#fff"/>` +
      els.join('') + `</svg>`;
  },

  drawHeightMeasureP44N: function (input) {
    if (!input || typeof input !== 'object') {
      throw new Error('drawHeightMeasureP44N: input object is required');
    }
    const mode = input.mode;
    const tracker = createBBoxTrackerP44N();
    const placedBoxes = [];
    const segments = [];
    const els = [];
    const fontSize = 13.5;

    if (mode === 'scaleTree') {
      const eyeH = Number(input.eyeHeight);
      const dist = Number(input.distance);
      const sBase = Number(input.scaleBase);
      const sHeight = Number(input.scaleHeight);
      if (!(eyeH > 0 && dist > 0 && sBase > 0 && sHeight > 0)) {
        throw new Error('drawHeightMeasureP44N(scaleTree): positive dimensions required');
      }
      const labels = Object.assign({ A: 'A', B: 'B', C: 'C', Ap: "A'", Bp: "B'", Cp: "C'" }, input.labels || {});
      const targetWidth = Math.max(340, Math.min(420, Number(input.targetWidth) || 400));

      const treeAbove = dist * (sHeight / sBase);
      const totalH = eyeH + treeAbove;

      // Left scene scale
      const pxPerUnit = Math.min(130 / dist, 125 / totalH);
      const groundY = 140;
      const xB = 34;
      const xC = xB + dist * pxPerUnit;
      const yB = groundY - eyeH * pxPerUnit;
      const yA = yB - treeAbove * pxPerUnit;

      // Ground line
      const gLeft = xB - 20, gRight = xC + 34;
      els.push(`<line x1="${fmtP44N(gLeft)}" y1="${groundY}" x2="${fmtP44N(gRight)}" y2="${groundY}" stroke="#111" stroke-width="1.4"/>`);
      tracker.addPoint(gLeft, groundY);
      tracker.addPoint(gRight, groundY);

      // Stylized light-gray tree silhouette behind trunk
      const crownCy = yA + (groundY - yA) * 0.42;
      const crownRx = Math.max(20, (groundY - yA) * 0.24);
      const crownRy = (groundY - yA) * 0.40;
      els.push(`<ellipse cx="${fmtP44N(xC)}" cy="${fmtP44N(crownCy)}" rx="${fmtP44N(crownRx)}" ry="${fmtP44N(crownRy)}" fill="#e9e9e9" stroke="#999" stroke-width="1"/>`);
      els.push(`<ellipse cx="${fmtP44N(xC - crownRx * 0.45)}" cy="${fmtP44N(crownCy + crownRy * 0.2)}" rx="${fmtP44N(crownRx * 0.55)}" ry="${fmtP44N(crownRy * 0.45)}" fill="#e9e9e9" stroke="none"/>`);
      els.push(`<ellipse cx="${fmtP44N(xC + crownRx * 0.45)}" cy="${fmtP44N(crownCy + crownRy * 0.15)}" rx="${fmtP44N(crownRx * 0.55)}" ry="${fmtP44N(crownRy * 0.45)}" fill="#e9e9e9" stroke="none"/>`);
      tracker.addPoint(xC + crownRx, yA);

      // Tree trunk & triangle ABC
      els.push(`<line x1="${fmtP44N(xC)}" y1="${fmtP44N(yA)}" x2="${fmtP44N(xC)}" y2="${groundY}" stroke="#111" stroke-width="1.8"/>`);
      els.push(`<line x1="${fmtP44N(xB)}" y1="${fmtP44N(yB)}" x2="${fmtP44N(xC)}" y2="${fmtP44N(yB)}" stroke="#111" stroke-width="1.4"/>`);
      els.push(`<line x1="${fmtP44N(xB)}" y1="${fmtP44N(yB)}" x2="${fmtP44N(xC)}" y2="${fmtP44N(yA)}" stroke="#111" stroke-width="1.5"/>`);
      segments.push([xC, yA, xC, groundY], [xB, yB, xC, yB], [xB, yB, xC, yA], [gLeft, groundY, gRight, groundY]);

      // Right angle at C
      els.push(drawRightAngleMarkP44N(xC, yB, xC, yA, xB, yB, 8));

      // Person silhouette at xB
      const pIcon = drawPersonIconP44N(xB, groundY, yB, true);
      els.push(pIcon.svg);
      tracker.addPoint(pIcon.minX, pIcon.minY);

      // Eye height vertical double-arrow just right of person
      const arrX = xB - 14;
      els.push(`<line x1="${fmtP44N(arrX)}" y1="${fmtP44N(yB + 2)}" x2="${fmtP44N(arrX)}" y2="${fmtP44N(groundY - 2)}" stroke="#111" stroke-width="1.15"/>`);
      els.push(`<polygon points="${fmtP44N(arrX)},${fmtP44N(yB + 1)} ${fmtP44N(arrX - 3)},${fmtP44N(yB + 7)} ${fmtP44N(arrX + 3)},${fmtP44N(yB + 7)}" fill="#111"/>`);
      els.push(`<polygon points="${fmtP44N(arrX)},${fmtP44N(groundY - 1)} ${fmtP44N(arrX - 3)},${fmtP44N(groundY - 7)} ${fmtP44N(arrX + 3)},${fmtP44N(groundY - 7)}" fill="#111"/>`);
      segments.push([arrX, yB, arrX, groundY]);
      const eyeLblX = arrX - 24, eyeLblY = (yB + groundY) / 2; tracker.addPoint(eyeLblX - 26, eyeLblY);
      els.push(renderTextP44N(eyeLblX, eyeLblY, input.eyeHeightLabel || `${eyeH} m`, { fontSize: 13 }));
      const eyeSz = estimateTextSizeP44N(input.eyeHeightLabel || `${eyeH} m`, 13);
      placedBoxes.push({ x: eyeLblX - eyeSz.w / 2, y: eyeLblY - eyeSz.h / 2, w: eyeSz.w, h: eyeSz.h });

      // Distance dashed arc below ground
      els.push(drawDashedDimArcP44N(xB, groundY, xC, groundY, -18, input.distanceLabel || `${dist} m`, 13, tracker, placedBoxes, segments));

      // Vertex labels A, B, C
      const posA = placeLabelSafeP44N([{ x: xC, y: yA - 12 }, { x: xC + 12, y: yA - 10 }], labels.A, fontSize, segments, placedBoxes);
      els.push(renderTextP44N(posA.x, posA.y, labels.A, { fontSize, italic: true }));
      tracker.addRect(posA.box.x, posA.box.y, posA.box.w, posA.box.h);

      const posB = placeLabelSafeP44N([{ x: xB - 4, y: yB - 14 }, { x: xB + 6, y: yB - 14 }], labels.B, fontSize, segments, placedBoxes);
      els.push(renderTextP44N(posB.x, posB.y, labels.B, { fontSize, italic: true }));
      tracker.addRect(posB.box.x, posB.box.y, posB.box.w, posB.box.h);

      const posC = placeLabelSafeP44N([{ x: xC + 11, y: yB + 4 }, { x: xC + 12, y: yB - 8 }], labels.C, fontSize, segments, placedBoxes);
      els.push(renderTextP44N(posC.x, posC.y, labels.C, { fontSize, italic: true }));
      tracker.addRect(posC.box.x, posC.box.y, posC.box.w, posC.box.h);

      // Right scene: similar scale triangle A'B'C'
      const sScale = 86 / sBase;
      const sxB = gRight + 26;
      const sxC = sxB + sBase * sScale;
      const syC = groundY - 22;
      const syA = syC - sHeight * sScale;

      els.push(`<polygon points="${fmtP44N(sxB)},${fmtP44N(syC)} ${fmtP44N(sxC)},${fmtP44N(syC)} ${fmtP44N(sxC)},${fmtP44N(syA)}" fill="none" stroke="#111" stroke-width="1.5" stroke-linejoin="round"/>`);
      els.push(drawRightAngleMarkP44N(sxC, syC, sxC, syA, sxB, syC, 8));
      segments.push([sxB, syC, sxC, syC], [sxC, syC, sxC, syA], [sxB, syC, sxC, syA]);
      tracker.addPoint(sxB, syC);
      tracker.addPoint(sxC, syA);

      els.push(drawDashedDimArcP44N(sxB, syC, sxC, syC, -16, input.scaleBaseLabel || `${sBase} cm`, 13, tracker, placedBoxes, segments));
      els.push(drawDashedDimArcP44N(sxC, syA, sxC, syC, 16, input.scaleHeightLabel || `${sHeight} cm`, 13, tracker, placedBoxes, segments, { dx: 14, dy: 0 }));

      const posAp = placeLabelSafeP44N([{ x: sxC + 4, y: syA - 12 }, { x: sxC - 6, y: syA - 12 }], labels.Ap, fontSize, segments, placedBoxes);
      els.push(renderTextP44N(posAp.x, posAp.y, labels.Ap, { fontSize, italic: true }));
      tracker.addRect(posAp.box.x, posAp.box.y, posAp.box.w, posAp.box.h);

      const posBp = placeLabelSafeP44N([{ x: sxB - 12, y: syC + 2 }, { x: sxB - 10, y: syC - 10 }], labels.Bp, fontSize, segments, placedBoxes);
      els.push(renderTextP44N(posBp.x, posBp.y, labels.Bp, { fontSize, italic: true }));
      tracker.addRect(posBp.box.x, posBp.box.y, posBp.box.w, posBp.box.h);

      const posCp = placeLabelSafeP44N([{ x: sxC + 10, y: syC + 11 }, { x: sxC + 12, y: syC + 4 }], labels.Cp, fontSize, segments, placedBoxes);
      els.push(renderTextP44N(posCp.x, posCp.y, labels.Cp, { fontSize, italic: true }));
      tracker.addRect(posCp.box.x, posCp.box.y, posCp.box.w, posCp.box.h);

      const vb = tracker.getBox(12);
      const sc = targetWidth / vb.w;
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(targetWidth)}" height="${Math.round(vb.h * sc)}" viewBox="${fmtP44N(vb.x)} ${fmtP44N(vb.y)} ${fmtP44N(vb.w)} ${fmtP44N(vb.h)}">` +
        `<rect x="${fmtP44N(vb.x)}" y="${fmtP44N(vb.y)}" width="${fmtP44N(vb.w)}" height="${fmtP44N(vb.h)}" fill="#fff"/>` +
        els.join('') + `</svg>`;
    }

    if (mode === 'mirror') {
      const eyeH = Number(input.eyeHeight);
      const pDist = Number(input.personDist);
      const oDist = Number(input.objectDist);
      if (!(eyeH > 0 && pDist > 0 && oDist > 0)) {
        throw new Error('drawHeightMeasureP44N(mirror): positive eyeHeight, personDist, objectDist required');
      }
      const objH = eyeH * (oDist / pDist);
      const personSide = input.personSide === 'right' ? 'right' : 'left';
      const objType = input.objectType === 'clockTower' ? 'clockTower' : 'building';
      const mirrorLabel = input.mirrorLabel != null ? String(input.mirrorLabel) : '거울';
      const vLabels = input.vertexLabels || {};
      const showRA = input.showRightAngles !== false;
      const targetWidth = Math.max(340, Math.min(420, Number(input.targetWidth) || 390));

      const totalDist = pDist + oDist;
      // Preserve exact similarity (equal horizontal & vertical scale so incidence = reflection angle)
      const scaleX = 240 / totalDist;
      const scaleY = Math.min(scaleX, 155 / objH);
      // Adjust scaleX slightly if height is too tall, keeping scaleX === scaleY for exact angle equality
      const scUnit = Math.min(240 / totalDist, 155 / objH);
      // Ensure person height is at least visually readable (>= 28px) by scaling horizontally & vertically together
      const pxPerUnit = Math.max(scUnit, 28 / eyeH);
      // Cap total width if needed
      const finalScale = Math.min(pxPerUnit, 265 / totalDist, 165 / objH);

      const groundY = 180;
      const pDistPx = pDist * finalScale;
      const oDistPx = oDist * finalScale;
      const eyeHPx = eyeH * finalScale;
      const objHPx = objH * finalScale;

      let xPerson, xMirror, xObj;
      if (personSide === 'left') {
        xPerson = 48;
        xMirror = xPerson + pDistPx;
        xObj = xMirror + oDistPx;
      } else {
        xObj = 58;
        xMirror = xObj + oDistPx;
        xPerson = xMirror + pDistPx;
      }
      const yEye = groundY - eyeHPx;
      const yObjTop = groundY - objHPx;

      // Ground line
      const gLeft = Math.min(xPerson, xObj) - (objType === 'clockTower' && personSide === 'right' ? 28 : 26);
      const gRight = Math.max(xPerson, xObj) + (objType === 'building' && personSide === 'left' ? 74 : 44);
      els.push(`<line x1="${fmtP44N(gLeft)}" y1="${groundY}" x2="${fmtP44N(gRight)}" y2="${groundY}" stroke="#111" stroke-width="1.5"/>`);
      tracker.addPoint(gLeft, groundY);
      tracker.addPoint(gRight, groundY);
      segments.push([gLeft, groundY, gRight, groundY]);

      // Draw object (building or clockTower)
      if (objType === 'building') {
        const bW = 64;
        const bx = personSide === 'left' ? xObj : xObj - bW;
        els.push(`<rect x="${fmtP44N(bx)}" y="${fmtP44N(yObjTop)}" width="${bW}" height="${fmtP44N(objHPx)}" fill="#e5e5e5" stroke="#111" stroke-width="1.4"/>`);
        // Roof band
        els.push(`<rect x="${fmtP44N(bx)}" y="${fmtP44N(yObjTop)}" width="${bW}" height="${fmtP44N(Math.min(12, objHPx * 0.1))}" fill="#cccccc" stroke="#111" stroke-width="1.1"/>`);
        // Windows
        const floors = Math.max(3, Math.min(5, Math.floor(objHPx / 26)));
        const winStartY = yObjTop + Math.min(18, objHPx * 0.16);
        const winAreaH = objHPx * 0.56;
        const stepY = winAreaH / floors;
        for (let r = 0; r < floors; r++) {
          const wy = winStartY + r * stepY;
          els.push(`<rect x="${fmtP44N(bx + 7)}" y="${fmtP44N(wy)}" width="${bW - 14}" height="${fmtP44N(stepY * 0.58)}" fill="#fff" stroke="#444" stroke-width="0.9"/>`);
        }
        // Door
        const doorH = Math.min(28, objHPx * 0.22);
        els.push(`<rect x="${fmtP44N(bx + bW * 0.36)}" y="${fmtP44N(groundY - doorH)}" width="${fmtP44N(bW * 0.28)}" height="${fmtP44N(doorH)}" fill="#c8c8c8" stroke="#222" stroke-width="1"/>`);
        tracker.addPoint(bx, yObjTop);
        tracker.addPoint(bx + bW, groundY);
      } else {
        // Clock tower centered at xObj
        const tw = 24;
        const roofH = Math.min(22, objHPx * 0.18);
        const bodyTop = yObjTop + roofH;
        els.push(`<rect x="${fmtP44N(xObj - tw / 2)}" y="${fmtP44N(bodyTop)}" width="${tw}" height="${fmtP44N(groundY - bodyTop)}" fill="#e6e6e6" stroke="#111" stroke-width="1.3"/>`);
        els.push(`<polygon points="${fmtP44N(xObj)},${fmtP44N(yObjTop)} ${fmtP44N(xObj - tw * 0.62)},${fmtP44N(bodyTop)} ${fmtP44N(xObj + tw * 0.62)},${fmtP44N(bodyTop)}" fill="#cfcfcf" stroke="#111" stroke-width="1.3"/>`);
        // Clock face
        const clkY = bodyTop + Math.min(18, (groundY - bodyTop) * 0.24);
        const clkR = 7;
        els.push(`<circle cx="${fmtP44N(xObj)}" cy="${fmtP44N(clkY)}" r="${clkR}" fill="#fff" stroke="#111" stroke-width="1.1"/>`);
        els.push(`<line x1="${fmtP44N(xObj)}" y1="${fmtP44N(clkY)}" x2="${fmtP44N(xObj)}" y2="${fmtP44N(clkY - 4.5)}" stroke="#111" stroke-width="1.1"/>`);
        els.push(`<line x1="${fmtP44N(xObj)}" y1="${fmtP44N(clkY)}" x2="${fmtP44N(xObj + 3.5)}" y2="${fmtP44N(clkY)}" stroke="#111" stroke-width="1.1"/>`);
        // Vertical axis line A-B
        els.push(`<line x1="${fmtP44N(xObj)}" y1="${fmtP44N(yObjTop)}" x2="${fmtP44N(xObj)}" y2="${groundY}" stroke="#111" stroke-width="1.4"/>`);
        tracker.addPoint(xObj - tw * 0.7, yObjTop);
        tracker.addPoint(xObj + tw * 0.7, groundY);
      }

      // Person silhouette
      const pIcon = drawPersonIconP44N(xPerson, groundY, yEye, personSide === 'left');
      els.push(pIcon.svg);
      tracker.addPoint(pIcon.minX, pIcon.minY);
      tracker.addPoint(pIcon.maxX, groundY);

      // Vertical eye line
      els.push(`<line x1="${fmtP44N(xPerson)}" y1="${fmtP44N(yEye)}" x2="${fmtP44N(xPerson)}" y2="${groundY}" stroke="#111" stroke-width="1.3"/>`);

      // Mirror box on ground
      const mW = 16, mH = 5;
      els.push(`<rect x="${fmtP44N(xMirror - mW / 2)}" y="${fmtP44N(groundY - mH)}" width="${mW}" height="${mH}" fill="#d9d9d9" stroke="#111" stroke-width="1.2"/>`);

      // Light rays
      els.push(`<line x1="${fmtP44N(xPerson)}" y1="${fmtP44N(yEye)}" x2="${fmtP44N(xMirror)}" y2="${groundY}" stroke="#111" stroke-width="1.6"/>`);
      els.push(`<line x1="${fmtP44N(xObj)}" y1="${fmtP44N(yObjTop)}" x2="${fmtP44N(xMirror)}" y2="${groundY}" stroke="#111" stroke-width="1.6"/>`);
      segments.push([xPerson, yEye, xMirror, groundY], [xObj, yObjTop, xMirror, groundY], [xPerson, yEye, xPerson, groundY], [xObj, yObjTop, xObj, groundY]);

      // Right angle marks
      if (showRA) {
        const dirObj = xMirror > xObj ? 1 : -1;
        const dirPer = xMirror > xPerson ? 1 : -1;
        els.push(drawRightAngleMarkP44N(xObj, groundY, xObj, yObjTop, xObj + dirObj * 10, groundY, 8));
        els.push(drawRightAngleMarkP44N(xPerson, groundY, xPerson, yEye, xPerson + dirPer * 10, groundY, 7));
      }

      // Mirror label with downward arrow above mirror
      const mLblY = groundY - 34;
      els.push(renderTextP44N(xMirror, mLblY, mirrorLabel, { fontSize: 13 }));
      els.push(`<line x1="${fmtP44N(xMirror)}" y1="${fmtP44N(mLblY + 9)}" x2="${fmtP44N(xMirror)}" y2="${fmtP44N(groundY - mH - 2)}" stroke="#111" stroke-width="1.1"/>`);
      els.push(`<polygon points="${fmtP44N(xMirror)},${fmtP44N(groundY - mH - 1)} ${fmtP44N(xMirror - 2.8)},${fmtP44N(groundY - mH - 6.5)} ${fmtP44N(xMirror + 2.8)},${fmtP44N(groundY - mH - 6.5)}" fill="#111"/>`);
      const mSz = estimateTextSizeP44N(mirrorLabel, 13);
      placedBoxes.push({ x: xMirror - mSz.w / 2, y: mLblY - mSz.h / 2, w: mSz.w, h: mSz.h });
      tracker.addRect(xMirror - mSz.w / 2, mLblY - mSz.h / 2, mSz.w, mSz.h);

      // Ground distance dashed arcs (below ground, bulge = -20 if x1 < x2)
      const leftDistX1 = Math.min(xPerson, xMirror), leftDistX2 = Math.max(xPerson, xMirror);
      const rightDistX1 = Math.min(xObj, xMirror), rightDistX2 = Math.max(xObj, xMirror);

      if (input.personDistLabel) {
        els.push(drawDashedDimArcP44N(leftDistX1, groundY, leftDistX2, groundY, -20, input.personDistLabel, 13, tracker, placedBoxes, segments));
      }
      if (input.objectDistLabel) {
        els.push(drawDashedDimArcP44N(rightDistX1, groundY, rightDistX2, groundY, -20, input.objectDistLabel, 13, tracker, placedBoxes, segments));
      }

      // Eye height label
      if (input.eyeHeightLabel) {
        const sideSign = personSide === 'left' ? -1 : 1;
        const dimX = xPerson + sideSign * 16;
        // Double-headed vertical arrow on the outer side of person
        els.push(`<line x1="${fmtP44N(xPerson)}" y1="${fmtP44N(yEye)}" x2="${fmtP44N(dimX + sideSign * 6)}" y2="${fmtP44N(yEye)}" stroke="#555" stroke-width="0.9"/>`);
        els.push(`<line x1="${fmtP44N(dimX)}" y1="${fmtP44N(yEye + 1)}" x2="${fmtP44N(dimX)}" y2="${fmtP44N(groundY - 1)}" stroke="#111" stroke-width="1.1"/>`);
        els.push(`<polygon points="${fmtP44N(dimX)},${fmtP44N(yEye + 0.5)} ${fmtP44N(dimX - 2.6)},${fmtP44N(yEye + 6)} ${fmtP44N(dimX + 2.6)},${fmtP44N(yEye + 6)}" fill="#111"/>`);
        els.push(`<polygon points="${fmtP44N(dimX)},${fmtP44N(groundY - 0.5)} ${fmtP44N(dimX - 2.6)},${fmtP44N(groundY - 6)} ${fmtP44N(dimX + 2.6)},${fmtP44N(groundY - 6)}" fill="#111"/>`);
        const lblSz = estimateTextSizeP44N(input.eyeHeightLabel, 13);
        const lx = dimX + sideSign * (lblSz.w / 2 + 6);
        const ly = (yEye + groundY) / 2;
        els.push(renderTextP44N(lx, ly, input.eyeHeightLabel, { fontSize: 13 }));
        tracker.addRect(lx - lblSz.w / 2, ly - lblSz.h / 2, lblSz.w, lblSz.h);
        placedBoxes.push({ x: lx - lblSz.w / 2, y: ly - lblSz.h / 2, w: lblSz.w, h: lblSz.h });
      }

      // Object height label (if given)
      if (input.objectHeightLabel) {
        const sideSign = personSide === 'left' ? 1 : -1;
        const dimX = objType === 'clockTower' ? xObj + sideSign * 22 : (personSide === 'left' ? xObj + 74 : xObj - 74);
        els.push(`<line x1="${fmtP44N(xObj)}" y1="${fmtP44N(yObjTop)}" x2="${fmtP44N(dimX + sideSign * 4)}" y2="${fmtP44N(yObjTop)}" stroke="#555" stroke-width="0.9" stroke-dasharray="3,2"/>`);
        els.push(`<line x1="${fmtP44N(dimX)}" y1="${fmtP44N(yObjTop + 1)}" x2="${fmtP44N(dimX)}" y2="${fmtP44N(groundY - 1)}" stroke="#111" stroke-width="1.1"/>`);
        els.push(`<polygon points="${fmtP44N(dimX)},${fmtP44N(yObjTop + 0.5)} ${fmtP44N(dimX - 2.6)},${fmtP44N(yObjTop + 6)} ${fmtP44N(dimX + 2.6)},${fmtP44N(yObjTop + 6)}" fill="#111"/>`);
        els.push(`<polygon points="${fmtP44N(dimX)},${fmtP44N(groundY - 0.5)} ${fmtP44N(dimX - 2.6)},${fmtP44N(groundY - 6)} ${fmtP44N(dimX + 2.6)},${fmtP44N(groundY - 6)}" fill="#111"/>`);
        const lblSz = estimateTextSizeP44N(input.objectHeightLabel, 13);
        const lx = dimX + sideSign * (lblSz.w / 2 + 6);
        const ly = (yObjTop + groundY) / 2;
        els.push(renderTextP44N(lx, ly, input.objectHeightLabel, { fontSize: 13 }));
        tracker.addRect(lx - lblSz.w / 2, ly - lblSz.h / 2, lblSz.w, lblSz.h);
        placedBoxes.push({ x: lx - lblSz.w / 2, y: ly - lblSz.h / 2, w: lblSz.w, h: lblSz.h });
      }

      // Optional vertex labels (A, B, C, D, E)
      function addVLabel(text, cands) {
        if (!text) return;
        const pos = placeLabelSafeP44N(cands, text, fontSize, segments, placedBoxes);
        els.push(renderTextP44N(pos.x, pos.y, text, { fontSize, italic: true }));
        tracker.addRect(pos.box.x, pos.box.y, pos.box.w, pos.box.h);
      }
      addVLabel(vLabels.objTop, [{ x: xObj, y: yObjTop - 13 }, { x: xObj - 12, y: yObjTop - 10 }]);
      addVLabel(vLabels.objBase, [{ x: xObj, y: groundY + 14 }, { x: xObj - 10, y: groundY + 14 }]);
      addVLabel(vLabels.mirror, [{ x: xMirror, y: groundY + 16 }, { x: xMirror - 10, y: groundY + 18 }]);
      addVLabel(vLabels.eye, [{ x: xPerson, y: yEye - 14 }, { x: xPerson + 10, y: yEye - 12 }]);
      addVLabel(vLabels.feet, [{ x: xPerson + 4, y: groundY + 14 }, { x: xPerson, y: groundY + 16 }]);

      const vb = tracker.getBox(12);
      const sc = targetWidth / vb.w;
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(targetWidth)}" height="${Math.round(vb.h * sc)}" viewBox="${fmtP44N(vb.x)} ${fmtP44N(vb.y)} ${fmtP44N(vb.w)} ${fmtP44N(vb.h)}">` +
        `<rect x="${fmtP44N(vb.x)}" y="${fmtP44N(vb.y)}" width="${fmtP44N(vb.w)}" height="${fmtP44N(vb.h)}" fill="#fff"/>` +
        els.join('') + `</svg>`;
    }

    throw new Error('drawHeightMeasureP44N: unsupported mode "' + mode + '"');
  }
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


  return module.exports;
})();

const PT_SOLID = (function() {
  const module = { exports: {} };
  const exports = module.exports;
  function require(p) {
    if (p && p.indexOf('figstyle') >= 0 && typeof FIGSTYLE !== 'undefined') return FIGSTYLE;
    return {};
  }
/**
 * figure_tools.js
 * 중학교 1학년 수학 입체도형 SVG 도형 생성 도구 (의존성 없음, Node.js CommonJS 지원)
 * 지원 도구: drawPolyhedron, drawRevolutionSolid, drawRotationProfile,
 *           drawNet, drawCrossSection, drawCompositeSolid, drawSolidScene, renderFigure
 * 테마 지원: theme = 'bw' (기본 흑백) | 'color' (컬러 규칙 적용)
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
const MARK_STROKE_WIDTH = 1.4;
const HIDDEN_STROKE_WIDTH = 1.5;
const SHADE_GRAY = '#D4D4D8';
const WATER_GRAY = '#CBD5E1';
const SERIF_FONT = "'Times New Roman', Georgia, 'Noto Serif KR', serif";

const COLOR_PALETTE = {
  outline: '#1e3a8a',
  unknown: '#dc2626',
  given: '#2563eb',
  pointText: '#000000',
  shade: '#bfdbfe',
  shadeDeep: '#93c5fd',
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
    shadeWater: isColor ? COLOR_PALETTE.shadeDeep : WATER_GRAY,
    getGroupColor(key) {
      if (!isColor) return DEFAULT_STROKE;
      if (!groupMap[key]) {
        groupMap[key] = COLOR_PALETTE.groups[groupIndex % COLOR_PALETTE.groups.length];
        groupIndex += 1;
      }
      return groupMap[key];
    },
    resolveFill(shade, fill) {
      if (shade === 'water') {
        return isColor ? COLOR_PALETTE.shadeDeep : WATER_GRAY;
      }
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
        .replace(/(?:^|[\d\s.])(cm³|cm²|mm³|mm²|m³|m²|cm|mm|m)(?![A-Za-z])/g, '')
        .replace(/π/g, '');
      return /[A-Za-z]/.test(stripped) ? COLOR_PALETTE.unknown : COLOR_PALETTE.given;
    }
  };
}

function rad(deg) {
  return (deg * Math.PI) / 180;
}

function fmt(n) {
  return Number(Number(n).toFixed(2));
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

function vecAdd(a, b) {
  return { x: a.x + b.x, y: a.y + b.y };
}

function vecScale(v, s) {
  return { x: v.x * s, y: v.y * s };
}

function vecLen(v) {
  return Math.hypot(v.x, v.y);
}

function vecUnit(v) {
  const l = vecLen(v) || 1;
  return { x: v.x / l, y: v.y / l };
}

function createBounds() {
  return { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
}

function expandBounds(b, x, y, pad) {
  const p = pad || 0;
  if (!isFinite(x) || !isFinite(y)) return;
  if (x - p < b.minX) b.minX = x - p;
  if (y - p < b.minY) b.minY = y - p;
  if (x + p > b.maxX) b.maxX = x + p;
  if (y + p > b.maxY) b.maxY = y + p;
}

function wrapSvg(elements, bounds, options) {
  const opts = options || {};
  const pad = opts.padding != null ? opts.padding : 24;
  const minX = isFinite(bounds.minX) ? bounds.minX - pad : 0;
  const minY = isFinite(bounds.minY) ? bounds.minY - pad : 0;
  const maxX = isFinite(bounds.maxX) ? bounds.maxX + pad : 260;
  const maxY = isFinite(bounds.maxY) ? bounds.maxY + pad : 220;
  const vbW = Math.max(80, fmt(maxX - minX));
  const vbH = Math.max(80, fmt(maxY - minY));
  // 입력 데이터의 width/height(도형 치수)를 그림 크기로 오해하지 않도록 항상 viewBox 크기를 쓴다
  const width = vbW;
  const height = vbH;
  const bg = opts.background
    ? `<rect x="${fmt(minX)}" y="${fmt(minY)}" width="${vbW}" height="${vbH}" fill="${opts.background}" />`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(minX)} ${fmt(minY)} ${vbW} ${vbH}" width="${width}" height="${height}">
  ${bg}
  ${elements.filter(Boolean).join('\n  ')}
</svg>`;
}

/**
 * 수학 표기 텍스트 렌더링: 변수·점 이름은 이탤릭 serif, 숫자·단위(cm, cm², cm³, π, °)는 정체 serif
 */
function renderMathText(text, x, y, options) {
  const opts = options || {};
  const fontSize = opts.fontSize || 15;
  const anchor = opts.anchor || 'middle';
  const baseline = opts.baseline || 'central';
  const forceItalic = Boolean(opts.italic);
  const fill = opts.fill || DEFAULT_STROKE;
  const raw = String(text).replace(/ /g, String.fromCharCode(160)); // 띄어쓰기가 사라지지 않게

  let inner = '';
  if (forceItalic) {
    inner = `<tspan font-style="italic">${escapeXml(raw)}</tspan>`;
  } else {
    const tokenRegex = /(cm³|cm²|mm³|mm²|m³|m²|cm|mm|m|[A-Za-z]+|[^A-Za-z]+)/g;
    const tokens = raw.match(tokenRegex) || [raw];
    inner = tokens
      .map((tok) => {
        if (/^(cm³|cm²|mm³|mm²|m³|m²|cm|mm|m)$/.test(tok)) {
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
  const common = `x="${fmt(tx)}" y="${fmt(y)}" font-family="${SERIF_FONT}" font-size="${fontSize}" text-anchor="${ta}" dominant-baseline="${baseline}"`;
  // 선 위에 놓인 글자가 잘 보이도록 흰 테두리 글자를 먼저 깔고 그 위에 진짜 글자를 쓴다
  return `<text ${common} fill="#FFFFFF" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round">${inner}</text><text ${common} fill="${fill}">${inner}</text>`;
}

function renderLine(p1, p2, color, sw, dashed) {
  const dash = dashed ? ' stroke-dasharray="4,4"' : '';
  return `<line x1="${fmt(p1.x)}" y1="${fmt(p1.y)}" x2="${fmt(p2.x)}" y2="${fmt(p2.y)}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${dash} />`;
}

function renderPolygonShape(pts, fill, stroke, sw, dashed) {
  const str = pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ');
  const dash = dashed ? ' stroke-dasharray="4,4"' : '';
  return `<polygon points="${str}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash} />`;
}

function renderTicks(p1, p2, count, color) {
  const n = count || 1;
  const half = 5;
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
    out.push(renderLine(a, b, strokeCol, MARK_STROKE_WIDTH, false));
  }
  return out.join('\n  ');
}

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

/**
 * 직각 표시 (3D 투영에서도 u1, u2 방향 평행사변형으로 자연스럽게 렌더링)
 */
function renderRightAngle(vertex, p1, p2, size, color) {
  const s = size || 9;
  const u1 = vecUnit(vecSub(p1, vertex));
  const u2 = vecUnit(vecSub(p2, vertex));
  const c1 = vecAdd(vertex, vecScale(u1, s));
  const c2 = vecAdd(c1, vecScale(u2, s));
  const c3 = vecAdd(vertex, vecScale(u2, s));
  return `<polyline points="${fmt(c1.x)},${fmt(c1.y)} ${fmt(c2.x)},${fmt(c2.y)} ${fmt(c3.x)},${fmt(c3.y)}" fill="none" stroke="${color}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linejoin="miter" />`;
}

/**
 * 각 호 + 라벨 / 같은 각 표시
 */
function renderAngleArc(vertex, pFrom, pTo, spec, bounds, th) {
  const u1 = vecUnit(vecSub(pFrom, vertex));
  const u2 = vecUnit(vecSub(pTo, vertex));
  let a1 = Math.atan2(u1.y, u1.x);
  let a2 = Math.atan2(u2.y, u2.x);
  const twoPi = Math.PI * 2;
  let diff = (((a2 - a1) % twoPi) + twoPi) % twoPi;
  if (diff > Math.PI) {
    const tmp = a1;
    a1 = a2;
    a2 = tmp;
    diff = (((a2 - a1) % twoPi) + twoPi) % twoPi;
  }
  const r = spec.radius || 18;
  const sx = vertex.x + r * Math.cos(a1);
  const sy = vertex.y + r * Math.sin(a1);
  const ex = vertex.x + r * Math.cos(a1 + diff);
  const ey = vertex.y + r * Math.sin(a1 + diff);
  const large = diff > Math.PI ? 1 : 0;

  const labelCol = spec.label ? th.classifyLabel(spec.label) : null;
  const markCol = spec.mark ? th.getGroupColor(`angle-${spec.mark}`) : null;
  const arcCol = markCol || labelCol || th.outline;
  const out = [
    `<path d="M ${fmt(sx)} ${fmt(sy)} A ${fmt(r)} ${fmt(r)} 0 ${large} 1 ${fmt(ex)} ${fmt(ey)}" fill="none" stroke="${arcCol}" stroke-width="${MARK_STROKE_WIDTH}" />`
  ];

  if (spec.label) {
    const mid = a1 + diff / 2;
    const ld = spec.labelDistance || r + 14;
    const lx = vertex.x + ld * Math.cos(mid) + (spec.dx || 0);
    const ly = vertex.y + ld * Math.sin(mid) + (spec.dy || 0);
    expandBounds(bounds, lx, ly, 16);
    out.push(renderMathText(spec.label, lx, ly, { fontSize: spec.fontSize || 14, fill: labelCol }));
  }
  return out.join('\n  ');
}

/**
 * 곡선 점선 치수 표시 (중1 수학 교과서 스타일)
 */
function renderCurvedDim(p1, p2, label, curveOffset, labelOffset, bounds, th, opts) {
  const o = opts || {};
  const d = vecUnit(vecSub(p2, p1));
  const perp = { x: -d.y, y: d.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const cOff = curveOffset != null ? curveOffset : 16;
  const ctrl = vecAdd(mid, vecScale(perp, cOff));
  const apex = vecAdd(mid, vecScale(perp, cOff * 0.5));
  const lOff = labelOffset != null ? labelOffset : (cOff >= 0 ? 12 : -12);
  const lPos = {
    x: apex.x + perp.x * lOff + (o.dx || 0),
    y: apex.y + perp.y * lOff + (o.dy || 0)
  };
  const col = o.color || th.classifyLabel(label);
  expandBounds(bounds, ctrl.x, ctrl.y, 12);
  expandBounds(bounds, lPos.x, lPos.y, 18);
  const path = `<path d="M ${fmt(p1.x)} ${fmt(p1.y)} Q ${fmt(ctrl.x)} ${fmt(ctrl.y)} ${fmt(p2.x)} ${fmt(p2.y)}" fill="none" stroke="${col}" stroke-width="1.2" stroke-dasharray="3,3" />`;
  return path + '\n  ' + renderMathText(label, lPos.x, lPos.y, { fontSize: o.fontSize || 14, fill: col });
}

/**
 * 회전축 l 및 상단 회전 화살표 렌더링
 */
function renderRotationAxis(x, yTop, yBot, label, bounds, th) {
  expandBounds(bounds, x, yTop - 16, 12);
  expandBounds(bounds, x, yBot + 8, 8);
  const axisLine = renderLine({ x, y: yTop }, { x, y: yBot }, th.outline, DEFAULT_STROKE_WIDTH, false);
  const ay = yTop + 14;
  const loopPath = `<path d="M ${fmt(x - 10)} ${fmt(ay - 2)} C ${fmt(x - 14)} ${fmt(ay + 5)}, ${fmt(x + 14)} ${fmt(ay + 5)}, ${fmt(x + 10)} ${fmt(ay - 2)}" fill="none" stroke="${th.unknown}" stroke-width="1.4" />`;
  const arrowHead = `<polyline points="${fmt(x + 6)},${fmt(ay - 4)} ${fmt(x + 10)},${fmt(ay - 2)} ${fmt(x + 9)},${fmt(ay + 2)}" fill="none" stroke="${th.unknown}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />`;
  const axisTxt = renderMathText(label || 'l', x + 10, yTop - 6, { fontSize: 16, italic: true, fill: th.pointText });
  return [axisLine, loopPath, arrowHead, axisTxt].join('\n  ');
}

/**
 * 3D 원근 투영 타원 경로 헬퍼
 */
function renderEllipseArc(cx, cy, rx, ry, isTopHalf, color, sw, dashed) {
  const sweep = isTopHalf ? 1 : 0;
  const dash = dashed ? ' stroke-dasharray="4,4"' : '';
  return `<path d="M ${fmt(cx - rx)} ${fmt(cy)} A ${fmt(rx)} ${fmt(ry)} 0 0 ${sweep} ${fmt(cx + rx)} ${fmt(cy)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${dash} />`;
}

/**
 * 1. 다면체 도구 (기둥, 뿔, 뿔대, 정육면체, 직육면체)
 */
function drawPolyhedron(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];

  const kind = spec.kind || 'prism'; // 'prism' | 'pyramid' | 'frustum' | 'cube' | 'cuboid'
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);
  const pointMap = {};

  if (kind === 'cube' || kind === 'cuboid') {
    const w = spec.width || (kind === 'cube' ? 88 : 104);
    const h = spec.height || (kind === 'cube' ? 88 : 74);
    const dx = spec.depthX != null ? spec.depthX : 34;
    const dy = spec.depthY != null ? spec.depthY : -24;

    const x0 = cx - w / 2 - dx / 2;
    const y0 = cy - h / 2 - dy / 2;
    const FBL = { x: x0, y: y0 + h };
    const FBR = { x: x0 + w, y: y0 + h };
    const FTR = { x: x0 + w, y: y0 };
    const FTL = { x: x0, y: y0 };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };

    Object.assign(pointMap, { A: BTL, B: FTL, C: FTR, D: BTR, E: BBL, F: FBL, G: FBR, H: BBR });
    [FBL, FBR, FTR, FTL, BBL, BBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 8));

    if (shadeFill !== 'none') {
      els.push(
        renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, 'none', 0, false),
        renderPolygonShape([FTL, BTL, BTR, FTR], shadeFill, 'none', 0, false),
        renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, 'none', 0, false)
      );
    }

    // 뒷면 점선
    els.push(
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true)
    );
    // 앞면/윗면/옆면 실선
    els.push(
      renderPolygonShape([FTL, FTR, FBR, FBL], 'none', th.outline, sw, false),
      renderLine(FTL, BTL, th.outline, sw, false),
      renderLine(FTR, BTR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false),
      renderLine(BTL, BTR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false)
    );
  } else {
    const sides = spec.sides || 4;
    const rx = spec.radiusX || 68;
    const ry = spec.radiusY || 22;
    const h = spec.height || 92;
    const startDeg = spec.startAngle != null ? spec.startAngle : sides === 4 ? 135 : sides === 3 ? 115 : 180 / sides + 90;

    function ringPts(centerX, centerY, rX, rY) {
      if (Array.isArray(spec.baseOffsets) && spec.baseOffsets.length >= 3) {
        return spec.baseOffsets.map((o) => ({ x: centerX + o.x, y: centerY + o.y }));
      }
      const arr = [];
      for (let i = 0; i < sides; i++) {
        const a = rad(startDeg + (360 * i) / sides);
        arr.push({ x: centerX + rX * Math.cos(a), y: centerY + rY * Math.sin(a) });
      }
      return arr;
    }

    const effectiveSides = Array.isArray(spec.baseOffsets) && spec.baseOffsets.length >= 3 ? spec.baseOffsets.length : sides;
    const botY = cy + h / 2;
    const topY = cy - h / 2;
    const bot = ringPts(cx, botY, rx, ry);

    // 가장 앞쪽(y 최대) 절반과 뒤쪽 구분
    const isFrontEdge = (p1, p2, allPts) => {
      const minY = Math.min(...allPts.map((p) => p.y));
      const midY = (p1.y + p2.y) / 2;
      const cY = allPts.reduce((s, p) => s + p.y, 0) / allPts.length;
      return midY >= cY - (cY - minY) * 0.25;
    };

    if (kind === 'pyramid') {
      const apex = { x: cx + (spec.apexDx || 0), y: topY };
      pointMap.O = apex;
      bot.forEach((p, idx) => {
        pointMap[`B${idx + 1}`] = p;
        expandBounds(bounds, p.x, p.y, 8);
      });
      expandBounds(bounds, apex.x, apex.y, 8);

      // 왼쪽~오른쪽 외곽선 인덱스 찾기
      let minIdx = 0;
      let maxIdx = 0;
      bot.forEach((p, i) => {
        if (p.x < bot[minIdx].x) minIdx = i;
        if (p.x > bot[maxIdx].x) maxIdx = i;
      });

      if (shadeFill !== 'none') {
        for (let i = 0; i < effectiveSides; i++) {
          const j = (i + 1) % effectiveSides;
          if (isFrontEdge(bot[i], bot[j], bot)) {
            els.push(renderPolygonShape([apex, bot[i], bot[j]], shadeFill, 'none', 0, false));
          }
        }
      }

      // 밑면 모서리 (앞/뒤)
      for (let i = 0; i < effectiveSides; i++) {
        const j = (i + 1) % effectiveSides;
        const front = isFrontEdge(bot[i], bot[j], bot);
        els.push(renderLine(bot[i], bot[j], th.outline, front ? sw : HIDDEN_STROKE_WIDTH, !front));
      }
      // 옆모서리
      const cY = bot.reduce((s, p) => s + p.y, 0) / effectiveSides;
      for (let i = 0; i < effectiveSides; i++) {
        const visible = i === minIdx || i === maxIdx || bot[i].y >= cY;
        els.push(renderLine(apex, bot[i], th.outline, visible ? sw : HIDDEN_STROKE_WIDTH, !visible));
      }

      if (spec.showHeight) {
        const foot = { x: cx, y: botY };
        pointMap.H = foot;
        els.push(
          renderLine(apex, foot, th.outline, HIDDEN_STROKE_WIDTH, false),
          renderRightAngle(foot, apex, bot[maxIdx], 9, th.rightAngle)
        );
        if (spec.heightLabel) {
          els.push(renderCurvedDim(apex, foot, spec.heightLabel, -16, -14, bounds, th));
        }
      }
      if (spec.slantHeightLabel) {
        const iA = 0;
        const iB = 1 % effectiveSides;
        const foot = { x: (bot[iA].x + bot[iB].x) / 2, y: (bot[iA].y + bot[iB].y) / 2 };
        els.push(
          renderLine(apex, foot, th.outline, HIDDEN_STROKE_WIDTH, false),
          renderRightAngle(foot, apex, bot[iB], 8, th.rightAngle),
          renderCurvedDim(apex, foot, spec.slantHeightLabel, 14, 14, bounds, th)
        );
      }
    } else {
      // prism 또는 frustum
      const topScale = kind === 'frustum' ? (spec.topScale || 0.62) : 1;
      const top = ringPts(cx, topY, rx * topScale, ry * topScale);
      bot.forEach((p, i) => {
        pointMap[`B${i + 1}`] = p;
        pointMap[`T${i + 1}`] = top[i];
        expandBounds(bounds, p.x, p.y, 8);
        expandBounds(bounds, top[i].x, top[i].y, 8);
      });

      let minIdx = 0;
      let maxIdx = 0;
      bot.forEach((p, i) => {
        if (p.x < bot[minIdx].x) minIdx = i;
        if (p.x > bot[maxIdx].x) maxIdx = i;
      });

      if (shadeFill !== 'none') {
        els.push(renderPolygonShape(top, shadeFill, 'none', 0, false));
        for (let i = 0; i < effectiveSides; i++) {
          const j = (i + 1) % effectiveSides;
          if (isFrontEdge(bot[i], bot[j], bot)) {
            els.push(renderPolygonShape([top[i], top[j], bot[j], bot[i]], shadeFill, 'none', 0, false));
          }
        }
      }

      // 밑면(아래)
      for (let i = 0; i < effectiveSides; i++) {
        const j = (i + 1) % effectiveSides;
        const front = isFrontEdge(bot[i], bot[j], bot);
        els.push(renderLine(bot[i], bot[j], th.outline, front ? sw : HIDDEN_STROKE_WIDTH, !front));
      }
      // 옆모서리
      const cY = bot.reduce((s, p) => s + p.y, 0) / effectiveSides;
      for (let i = 0; i < effectiveSides; i++) {
        const visible = i === minIdx || i === maxIdx || bot[i].y >= cY;
        els.push(renderLine(top[i], bot[i], th.outline, visible ? sw : HIDDEN_STROKE_WIDTH, !visible));
      }
      // 윗면(모두 실선)
      els.push(renderPolygonShape(top, 'none', th.outline, sw, false));
    }
  }

  // 추가 직각 표시
  const rAngles = spec.rightAngles || [];
  for (let i = 0; i < rAngles.length; i++) {
    const ra = rAngles[i];
    const v = pointMap[ra.vertex] || ra.vertex;
    const p1 = pointMap[ra.from] || ra.from;
    const p2 = pointMap[ra.to] || ra.to;
    if (v && p1 && p2) {
      els.push(renderRightAngle(v, p1, p2, ra.size || 9, th.rightAngle));
    }
  }

  // 치수 표시
  const dims = spec.dimensions || [];
  for (let i = 0; i < dims.length; i++) {
    const dm = dims[i];
    const p1 = typeof dm.from === 'string' ? pointMap[dm.from] : dm.from;
    const p2 = typeof dm.to === 'string' ? pointMap[dm.to] : dm.to;
    if (p1 && p2) {
      els.push(renderCurvedDim(p1, p2, dm.label, dm.curveOffset, dm.labelOffset, bounds, th, dm));
    }
  }

  // 점 라벨
  const labels = spec.labels || [];
  for (let i = 0; i < labels.length; i++) {
    const lb = labels[i];
    const p = typeof lb.point === 'string' ? pointMap[lb.point] : lb.point;
    if (p) {
      let lx = p.x + (lb.dx || 0);
      let ly = p.y + (lb.dy || 0);
      if (lb.dx == null && lb.dy == null) { // 자리를 안 주면 꼭짓점에서 바깥쪽으로 (11/28 lint)
        const all = Object.keys(pointMap).map((k) => pointMap[k]);
        if (all.length) {
          const c = { x: all.reduce((s, q) => s + q.x, 0) / all.length, y: all.reduce((s, q) => s + q.y, 0) / all.length };
          const o = vecUnit(vecSub(p, c));
          lx += o.x * 13; ly += o.y * 13;
        }
      }
      expandBounds(bounds, lx, ly, 12);
      els.push(renderMathText(lb.text || lb.point, lx, ly, { fontSize: 15, italic: true, fill: th.pointText }));
    }
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 2. 회전체 도구 (원기둥, 원뿔, 원뿔대, 구, 반구, 구의 일부, 복합 회전체, 실 감기)
 */
function drawRevolutionSolid(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];
  const shape = spec.shape || 'cylinder';
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);

  if (shape === 'cylinder' || shape === 'obliqueCylinder') {
    const rx = spec.radius || 52;
    const ry = spec.ry || Math.round(rx * 0.3);
    const h = spec.height || 92;
    const skew = shape === 'obliqueCylinder' ? (spec.skew || 24) : 0;
    const topCx = cx - skew / 2;
    const botCx = cx + skew / 2;
    const topY = cy - h / 2;
    const botY = cy + h / 2;
    expandBounds(bounds, Math.min(topCx, botCx) - rx, topY - ry, 10);
    expandBounds(bounds, Math.max(topCx, botCx) + rx, botY + ry, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(topCx - rx)} ${fmt(topY)} A ${fmt(rx)} ${fmt(ry)} 0 1 1 ${fmt(topCx + rx)} ${fmt(topY)} L ${fmt(botCx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(botCx - rx)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      `<ellipse cx="${fmt(topCx)}" cy="${fmt(topY)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="${shadeFill === 'none' ? 'none' : shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(botCx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(botCx, botY, rx, ry, false, th.outline, sw, false),
      renderLine({ x: topCx - rx, y: topY }, { x: botCx - rx, y: botY }, th.outline, sw, false),
      renderLine({ x: topCx + rx, y: topY }, { x: botCx + rx, y: botY }, th.outline, sw, false)
    );

    if (spec.showTopCenter) {
      els.push(`<circle cx="${fmt(topCx)}" cy="${fmt(topY)}" r="2.5" fill="${th.pointText}" />`);
    }
    if (spec.showBotCenter) {
      els.push(`<circle cx="${fmt(botCx)}" cy="${fmt(botY)}" r="2.5" fill="${th.pointText}" />`);
    }
    if (spec.radiusLabel) {
      const pO = spec.radiusOnTop ? { x: topCx, y: topY } : { x: botCx, y: botY };
      const pR = { x: pO.x + rx, y: pO.y };
      els.push(
        `<circle cx="${fmt(pO.x)}" cy="${fmt(pO.y)}" r="2.5" fill="${th.pointText}" />`,
        renderLine(pO, pR, th.outline, 1.5, false),
        renderCurvedDim(pO, pR, spec.radiusLabel, 14, 12, bounds, th)
      );
    }
    if (spec.diameterLabel) {
      const yD = spec.diameterOnTop ? topY : botY;
      const cD = spec.diameterOnTop ? topCx : botCx;
      els.push(
        `<circle cx="${fmt(cD)}" cy="${fmt(yD)}" r="2.5" fill="${th.pointText}" />`,
        renderLine({ x: cD - rx, y: yD }, { x: cD + rx, y: yD }, th.outline, 1.5, false),
        renderCurvedDim({ x: cD - rx, y: yD }, { x: cD + rx, y: yD }, spec.diameterLabel, -14, -12, bounds, th)
      );
    }
    if (spec.heightLabel) {
      els.push(
        renderCurvedDim({ x: topCx + rx, y: topY }, { x: botCx + rx, y: botY }, spec.heightLabel, -16, -14, bounds, th)
      );
    }
    if (spec.stringTurns) {
      const turns = spec.stringTurns;
      const A = { x: botCx - rx, y: botY };
      const B = { x: topCx - rx, y: topY };
      const segH = h / turns;
      for (let t = 0; t < turns; t++) {
        const yS = botY - t * segH;
        const yM = yS - segH * 0.5;
        const yE = yS - segH;
        els.push(
          `<path d="M ${fmt(cx - rx)} ${fmt(yS)} Q ${fmt(cx + rx * 1.15)} ${fmt(yS - segH * 0.12)} ${fmt(cx + rx)} ${fmt(yM)}" fill="none" stroke="${th.unknown}" stroke-width="1.8" />`,
          `<path d="M ${fmt(cx + rx)} ${fmt(yM)} Q ${fmt(cx - rx * 1.15)} ${fmt(yE + segH * 0.12)} ${fmt(cx - rx)} ${fmt(yE)}" fill="none" stroke="${th.unknown}" stroke-width="1.5" stroke-dasharray="4,3" />`
        );
      }
      expandBounds(bounds, A.x - 16, A.y, 12);
      expandBounds(bounds, B.x - 16, B.y, 12);
      els.push(
        renderMathText('A', A.x - 12, A.y, { fontSize: 15, italic: true, fill: th.pointText }),
        renderMathText('B', B.x - 12, B.y, { fontSize: 15, italic: true, fill: th.pointText })
      );
    }
  } else if (shape === 'hollowCylinder') {
    // 윗면 치수 글자 두 개가 겹치지 않게 칸(안쪽 반지름, 두께)이 38px 이상 되도록 키운다
    const r0 = spec.radius || 58, i0 = spec.innerRadius || 28;
    const k = Math.max(1, 42 / i0, 42 / (r0 - i0));
    const rx = r0 * k;
    const rIn = i0 * k;
    const ry = Math.round(rx * 0.3);
    const ryIn = Math.round(rIn * 0.3);
    const h = (spec.height || 92) * Math.min(k, 1.5);
    const topY = cy - h / 2;
    const botY = cy + h / 2;
    expandBounds(bounds, cx - rx, topY - ry, 10);
    expandBounds(bounds, cx + rx, botY + ry, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(cx - rx)} ${fmt(topY)} A ${fmt(rx)} ${fmt(ry)} 0 1 1 ${fmt(cx + rx)} ${fmt(topY)} L ${fmt(cx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx - rx)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rIn)}" ry="${fmt(ryIn)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rx, ry, false, th.outline, sw, false),
      `<ellipse cx="${fmt(cx)}" cy="${fmt(botY)}" rx="${fmt(rIn)}" ry="${fmt(ryIn)}" fill="none" stroke="${th.outline}" stroke-width="${HIDDEN_STROKE_WIDTH}" stroke-dasharray="4,4" />`,
      renderLine({ x: cx - rx, y: topY }, { x: cx - rx, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + rx, y: topY }, { x: cx + rx, y: botY }, th.outline, sw, false),
      renderLine({ x: cx - rIn, y: topY }, { x: cx - rIn, y: botY }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: cx + rIn, y: topY }, { x: cx + rIn, y: botY }, th.outline, HIDDEN_STROKE_WIDTH, true)
    );
    if (spec.innerRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(topY)}" r="2.3" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: topY }, { x: cx + rx, y: topY }, th.outline, 1.3, false),
        renderLine({ x: cx, y: topY }, { x: cx, y: topY - ry - 6 }, th.outline, 1, false),
        renderLine({ x: cx + rIn, y: topY }, { x: cx + rIn, y: topY - ry - 6 }, th.outline, 1, false),
        renderMathText(spec.innerRadiusLabel, cx + rIn / 2, topY - ry - 14, { fontSize: 13, fill: th.classifyLabel(spec.innerRadiusLabel) })
      );
      expandBounds(bounds, cx, topY - ry - 24, 8);
      expandBounds(bounds, cx + rx + 14, topY - ry - 14, 10);
    }
    if (spec.thicknessLabel) {
      els.push(
        renderLine({ x: cx + rx, y: topY }, { x: cx + rx, y: topY - ry - 6 }, th.outline, 1, false),
        renderMathText(spec.thicknessLabel, cx + (rIn + rx) / 2, topY - ry - 14, { fontSize: 13, fill: th.classifyLabel(spec.thicknessLabel) })
      );
    }
    if (spec.heightLabel) {
      els.push(renderCurvedDim({ x: cx + rx, y: topY }, { x: cx + rx, y: botY }, spec.heightLabel, -16, -14, bounds, th));
    }
  } else if (shape === 'halfCylinder') {
    const r = spec.radius || 38;
    const l = spec.length || 92;
    const dx = 48;
    const dy = -34;
    const F1 = { x: cx - r - dx / 2, y: cy + 28 };
    const F2 = { x: F1.x + 2 * r, y: F1.y };
    const B1 = { x: F1.x + dx, y: F1.y + dy };
    const B2 = { x: F2.x + dx, y: F2.y + dy };
    const scale = l / 92;
    void scale;
    [F1, F2, B1, B2, { x: B1.x, y: B1.y - r }].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    // 비스듬한 방향(dx, dy)과 나란한 접점: 옆면의 윤곽선은 두 반원의 이 점을 잇는다
    const ry = r * 0.95;
    const t = Math.PI - Math.atan((dx * ry) / (-dy * r));
    const C1 = { x: (F1.x + F2.x) / 2, y: F1.y };
    const C2 = { x: C1.x + dx, y: C1.y + dy };
    const T1 = { x: C1.x + r * Math.cos(t), y: C1.y - ry * Math.sin(t) };
    const T2 = { x: C2.x + r * Math.cos(t), y: C2.y - ry * Math.sin(t) };
    const arc = (a, b, sweep) => `M ${fmt(a.x)} ${fmt(a.y)} A ${fmt(r)} ${fmt(ry)} 0 0 ${sweep} ${fmt(b.x)} ${fmt(b.y)}`;
    const path = (d, w, dash) => `<path d="${d}" fill="none" stroke="${th.outline}" stroke-width="${w}"${dash ? ' stroke-dasharray="4,4"' : ''} />`;
    if (shadeFill !== 'none') {
      els.push(
        `<path d="${arc(F1, T1, 1)} L ${fmt(T2.x)} ${fmt(T2.y)} A ${fmt(r)} ${fmt(ry)} 0 0 1 ${fmt(B2.x)} ${fmt(B2.y)} L ${fmt(F2.x)} ${fmt(F2.y)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      // 보이지 않는 선: 뒤쪽 반원의 왼쪽, 뒤쪽 지름, 왼쪽 아래 모서리
      path(arc(B1, T2, 1), HIDDEN_STROKE_WIDTH, true),
      renderLine(F1, B1, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(B1, B2, th.outline, HIDDEN_STROKE_WIDTH, true),
      // 보이는 선
      path(arc(F1, F2, 1), sw, false),
      path(arc(T2, B2, 1), sw, false),
      renderLine(T1, T2, th.outline, sw, false),
      renderLine(F1, F2, th.outline, sw, false),
      renderLine(F2, B2, th.outline, sw, false)
    );
    if (spec.diameterLabel) {
      els.push(renderCurvedDim(F1, F2, spec.diameterLabel, 14, 12, bounds, th));
    }
    if (spec.lengthLabel) {
      els.push(renderCurvedDim(F2, B2, spec.lengthLabel, 16, 14, bounds, th));
    }
  } else if (shape === 'cone') {
    const rx = spec.radius || 54;
    const ry = Math.round(rx * 0.28);
    const h = spec.height || 106;
    const apex = { x: cx, y: cy - h / 2 };
    const botY = cy + h / 2;
    expandBounds(bounds, cx - rx, apex.y, 10);
    expandBounds(bounds, cx + rx, botY + ry, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx - rx)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      renderEllipseArc(cx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rx, ry, false, th.outline, sw, false),
      renderLine(apex, { x: cx - rx, y: botY }, th.outline, sw, false),
      renderLine(apex, { x: cx + rx, y: botY }, th.outline, sw, false)
    );
    if (spec.showHeight) {
      const O = { x: cx, y: botY };
      els.push(
        `<circle cx="${fmt(O.x)}" cy="${fmt(O.y)}" r="2.4" fill="${th.pointText}" />`,
        renderLine(apex, O, th.outline, HIDDEN_STROKE_WIDTH, false),
        renderRightAngle(O, apex, { x: cx + rx, y: botY }, 9, th.rightAngle)
      );
      if (spec.heightLabel) {
        els.push(renderCurvedDim(apex, O, spec.heightLabel, 18, 16, bounds, th));
      }
    }
    if (spec.radiusLabel) {
      const O = { x: cx, y: botY };
      const R = { x: cx + rx, y: botY };
      els.push(
        `<circle cx="${fmt(O.x)}" cy="${fmt(O.y)}" r="2.4" fill="${th.pointText}" />`,
        renderLine(O, R, th.outline, 1.5, false),
        renderCurvedDim(O, R, spec.radiusLabel, spec.stringPath ? ry * 2 + 14 : -14, spec.stringPath ? 6 : -12, bounds, th)
      );
    }
    if (spec.diameterLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(botY)}" r="2.4" fill="${th.pointText}" />`,
        renderLine({ x: cx - rx, y: botY }, { x: cx + rx, y: botY }, th.outline, 1.5, false),
        renderCurvedDim({ x: cx - rx, y: botY }, { x: cx + rx, y: botY }, spec.diameterLabel, spec.stringPath ? ry * 2 + 14 : -14, spec.stringPath ? 6 : -12, bounds, th)
      );
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim(apex, { x: cx + rx, y: botY }, spec.slantLabel, -16, -14, bounds, th));
    }
    if (spec.stringPath) {
      // 옆면을 한 바퀴: P 에서 앞면으로 올라가 반대쪽 모선의 점에서 뒷면(점선)을 따라 더 높이 지나 P 로 내려온다
      const P = { x: cx - rx, y: botY };
      const H = botY - apex.y, t = 0.42;
      const Q = { x: cx + rx * (1 - t), y: botY - H * t };
      els.push(
        `<path d="M ${fmt(P.x)} ${fmt(P.y)} Q ${fmt(cx)} ${fmt(botY - H * 0.13)} ${fmt(Q.x)} ${fmt(Q.y)}" fill="none" stroke="${th.unknown}" stroke-width="1.8" />`,
        `<path d="M ${fmt(Q.x)} ${fmt(Q.y)} Q ${fmt(cx - rx * 0.05)} ${fmt(botY - H * 0.55)} ${fmt(P.x)} ${fmt(P.y)}" fill="none" stroke="${th.unknown}" stroke-width="1.5" stroke-dasharray="4,3" />`,
        renderMathText('P', P.x - 10, P.y + 4, { fontSize: 15, italic: true, fill: th.pointText })
      );
    }
  } else if (shape === 'coneFrustum') {
    const rBot = spec.radius || 58;
    const rTop = spec.topRadius || 30;
    const ryBot = Math.round(rBot * 0.28);
    const ryTop = Math.round(rTop * 0.28);
    const h = spec.height || 66;
    const topY = cy - h / 2;
    const botY = cy + h / 2;
    expandBounds(bounds, cx - rBot, topY - ryTop, 10);
    expandBounds(bounds, cx + rBot, botY + ryBot, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(cx - rTop)} ${fmt(topY)} A ${fmt(rTop)} ${fmt(ryTop)} 0 1 1 ${fmt(cx + rTop)} ${fmt(topY)} L ${fmt(cx + rBot)} ${fmt(botY)} A ${fmt(rBot)} ${fmt(ryBot)} 0 0 1 ${fmt(cx - rBot)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rTop)}" ry="${fmt(ryTop)}" fill="${shadeFill === 'none' ? 'none' : shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, rBot, ryBot, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rBot, ryBot, false, th.outline, sw, false),
      renderLine({ x: cx - rTop, y: topY }, { x: cx - rBot, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + rTop, y: topY }, { x: cx + rBot, y: botY }, th.outline, sw, false)
    );
    if (spec.showGhostApex) {
      const ghostH = (h * rTop) / Math.max(4, rBot - rTop);
      const apex = { x: cx, y: topY - ghostH };
      expandBounds(bounds, apex.x, apex.y, 10);
      els.push(
        renderLine(apex, { x: cx - rTop, y: topY }, th.outline, HIDDEN_STROKE_WIDTH, true),
        renderLine(apex, { x: cx + rTop, y: topY }, th.outline, HIDDEN_STROKE_WIDTH, true)
      );
      if (spec.ghostSlantLabel) {
        els.push(renderCurvedDim(apex, { x: cx - rTop, y: topY }, spec.ghostSlantLabel, 14, 14, bounds, th));
      }
      if (spec.showAxis) {
        els.push(
          renderLine(apex, { x: cx, y: botY }, th.outline, 1.4, false),
          renderRightAngle({ x: cx, y: topY }, apex, { x: cx + rTop, y: topY }, 7, th.rightAngle),
          renderRightAngle({ x: cx, y: botY }, apex, { x: cx + rBot, y: botY }, 8, th.rightAngle)
        );
      }
    }
    if (spec.heightLabel) {
      els.push(
        renderLine({ x: cx, y: topY }, { x: cx, y: botY }, th.outline, 1.4, true),
        renderRightAngle({ x: cx, y: botY }, { x: cx, y: topY }, { x: cx + rBot, y: botY }, 8, th.rightAngle),
        renderCurvedDim({ x: cx, y: topY }, { x: cx, y: botY }, spec.heightLabel, -16, -14, bounds, th)
      );
    }
    if (spec.topRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(topY)}" r="2.3" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: topY }, { x: cx + rTop, y: topY }, th.outline, 1.5, false),
        renderCurvedDim({ x: cx, y: topY }, { x: cx + rTop, y: topY }, spec.topRadiusLabel, -10, -(ryTop + 8), bounds, th)
      );
    }
    if (spec.botRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(botY)}" r="2.3" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: botY }, { x: cx + rBot, y: botY }, th.outline, 1.5, false),
        renderCurvedDim({ x: cx, y: botY }, { x: cx + rBot, y: botY }, spec.botRadiusLabel, 10, ryBot + 8, bounds, th)
      );
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim({ x: cx - rTop, y: topY }, { x: cx - rBot, y: botY }, spec.slantLabel, 16, 14, bounds, th));
    }
  } else if (shape === 'sphere' || shape === 'hemisphere') {
    const r = spec.radius || 64;
    const ry = Math.round(r * 0.32);
    expandBounds(bounds, cx - r, cy - r, 10);
    expandBounds(bounds, cx + r, cy + r, 10);

    if (shape === 'sphere') {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
        renderEllipseArc(cx, cy, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
        renderEllipseArc(cx, cy, r, ry, false, th.outline, sw, false)
      );
      if (spec.diameterLabel) {
        els.push(
          renderLine({ x: cx - r, y: cy }, { x: cx + r, y: cy }, th.outline, 1.3, false),
          renderMathText(spec.diameterLabel, cx, cy - 11, { fontSize: 14, fill: th.classifyLabel(spec.diameterLabel) })
        );
      }
      if (spec.radiusLabel) {
        els.push(
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.5" fill="${th.pointText}" />`,
          renderLine({ x: cx, y: cy }, { x: cx + r, y: cy }, th.outline, 1.4, false),
          renderCurvedDim({ x: cx, y: cy }, { x: cx + r, y: cy }, spec.radiusLabel, 13, 12, bounds, th)
        );
      }
    } else {
      const bowl = Boolean(spec.bowl);
      if (bowl) {
        els.push(
          `<path d="M ${fmt(cx - r)} ${fmt(cy)} A ${fmt(r)} ${fmt(r)} 0 0 0 ${fmt(cx + r)} ${fmt(cy)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
          `<ellipse cx="${fmt(cx)}" cy="${fmt(cy)}" rx="${fmt(r)}" ry="${fmt(ry)}" fill="${shadeFill === 'none' ? '#FFFFFF' : shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
        );
      } else {
        els.push(
          `<path d="M ${fmt(cx - r)} ${fmt(cy)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(cx + r)} ${fmt(cy)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
          renderEllipseArc(cx, cy, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
          renderEllipseArc(cx, cy, r, ry, false, th.outline, sw, false)
        );
      }
      if (spec.diameterLabel) {
        els.push(
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.4" fill="${th.pointText}" />`,
          renderLine({ x: cx - r, y: cy }, { x: cx + r, y: cy }, th.outline, 1.4, false),
          renderCurvedDim({ x: cx - r, y: cy }, { x: cx + r, y: cy }, spec.diameterLabel, 14, 12, bounds, th)
        );
      }
      if (spec.radiusLabel) {
        els.push(
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.4" fill="${th.pointText}" />`,
          renderLine({ x: cx, y: cy }, { x: cx + r, y: cy }, th.outline, 1.4, false),
          renderCurvedDim({ x: cx, y: cy }, { x: cx + r, y: cy }, spec.radiusLabel, -14, -12, bounds, th)
        );
      }
    }
  } else if (shape === 'sphereSlice') {
    const r = spec.radius || 66;
    const O = { x: cx - 18, y: cy - 16 };
    const T = { x: O.x, y: O.y - r * 0.0 };
    void T;
    const R = { x: O.x + r, y: O.y };
    const F = { x: O.x + r * 0.42, y: O.y + r * 0.44 };
    const B = { x: O.x, y: O.y + r };
    [O, R, F, B].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      `<path d="M ${fmt(O.x)} ${fmt(O.y)} L ${fmt(R.x)} ${fmt(R.y)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(B.x)} ${fmt(B.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<path d="M ${fmt(O.x)} ${fmt(O.y)} L ${fmt(R.x)} ${fmt(R.y)} A ${fmt(r * 0.85)} ${fmt(r * 0.35)} 0 0 1 ${fmt(F.x)} ${fmt(F.y)} Z" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine(O, F, th.outline, sw, false),
      `<path d="M ${fmt(F.x)} ${fmt(F.y)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(B.x)} ${fmt(B.y)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderRightAngle(O, R, F, 8, th.rightAngle),
      renderRightAngle(O, F, B, 8, th.rightAngle)
    );
    if (spec.radiusLabel || spec.diameterLabel) {
      const lb = spec.diameterLabel || spec.radiusLabel;
      els.push(renderCurvedDim(O, B, lb, -18, -16, bounds, th));
    }
  } else if (shape === 'stackedCylinders') {
    const rBot = spec.botRadius || 60;
    const hBot = spec.botHeight || 56;
    const rTop = spec.topRadius || 34;
    const hTop = spec.topHeight || 42;
    const ryBot = Math.round(rBot * 0.3);
    const ryTop = Math.round(rTop * 0.3);
    const botY = cy + hBot / 2 + 12;
    const midY = botY - hBot;
    const topY = midY - hTop;
    expandBounds(bounds, cx - rBot, topY - ryTop, 10);
    expandBounds(bounds, cx + rBot, botY + ryBot, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(cx - rBot)} ${fmt(midY)} A ${fmt(rBot)} ${fmt(ryBot)} 0 1 1 ${fmt(cx + rBot)} ${fmt(midY)} L ${fmt(cx + rBot)} ${fmt(botY)} A ${fmt(rBot)} ${fmt(ryBot)} 0 0 1 ${fmt(cx - rBot)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`,
        `<path d="M ${fmt(cx - rTop)} ${fmt(topY)} A ${fmt(rTop)} ${fmt(ryTop)} 0 1 1 ${fmt(cx + rTop)} ${fmt(topY)} L ${fmt(cx + rTop)} ${fmt(midY)} A ${fmt(rTop)} ${fmt(ryTop)} 0 0 1 ${fmt(cx - rTop)} ${fmt(midY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      `<ellipse cx="${fmt(cx)}" cy="${fmt(midY)}" rx="${fmt(rBot)}" ry="${fmt(ryBot)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, rBot, ryBot, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rBot, ryBot, false, th.outline, sw, false),
      renderLine({ x: cx - rBot, y: midY }, { x: cx - rBot, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + rBot, y: midY }, { x: cx + rBot, y: botY }, th.outline, sw, false),
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rTop)}" ry="${fmt(ryTop)}" fill="${shadeFill === 'none' ? 'none' : shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, midY, rTop, ryTop, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, midY, rTop, ryTop, false, th.outline, sw, false),
      renderLine({ x: cx - rTop, y: topY }, { x: cx - rTop, y: midY }, th.outline, sw, false),
      renderLine({ x: cx + rTop, y: topY }, { x: cx + rTop, y: midY }, th.outline, sw, false)
    );
    if (spec.topRadiusLabel) {
      els.push(
        renderLine({ x: cx, y: topY }, { x: cx + rTop, y: topY }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: topY }, { x: cx + rTop, y: topY }, spec.topRadiusLabel, 14, 12, bounds, th)
      );
    }
    if (spec.botRadiusLabel) {
      els.push(
        renderLine({ x: cx, y: botY }, { x: cx + rBot, y: botY }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: botY }, { x: cx + rBot, y: botY }, spec.botRadiusLabel, 10, ryBot + 8, bounds, th)
      );
    }
    if (spec.topHeightLabel) {
      els.push(renderCurvedDim({ x: cx + rTop, y: topY }, { x: cx + rTop, y: midY }, spec.topHeightLabel, -14, -12, bounds, th));
    }
    if (spec.botHeightLabel) {
      els.push(renderCurvedDim({ x: cx + rBot, y: midY }, { x: cx + rBot, y: botY }, spec.botHeightLabel, -16, -14, bounds, th));
    }
  } else if (shape === 'cylinderWithCone') {
    const rx = spec.radius || 54;
    const ry = Math.round(rx * 0.28);
    const cylH = spec.cylHeight || 48;
    const coneH = spec.coneHeight || 62;
    const botY = cy + (cylH + coneH) / 2 - 12;
    const midY = botY - cylH;
    const apex = { x: cx, y: midY - coneH };
    expandBounds(bounds, cx - rx, apex.y, 10);
    expandBounds(bounds, cx + rx, botY + ry, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx + rx)} ${fmt(midY)} L ${fmt(cx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx - rx)} ${fmt(botY)} L ${fmt(cx - rx)} ${fmt(midY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      renderEllipseArc(cx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rx, ry, false, th.outline, sw, false),
      renderEllipseArc(cx, midY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, midY, rx, ry, false, th.outline, sw, false),
      renderLine({ x: cx - rx, y: midY }, { x: cx - rx, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + rx, y: midY }, { x: cx + rx, y: botY }, th.outline, sw, false),
      renderLine(apex, { x: cx - rx, y: midY }, th.outline, sw, false),
      renderLine(apex, { x: cx + rx, y: midY }, th.outline, sw, false)
    );
    if (spec.totalHeightLabel) {
      const O = { x: cx, y: botY };
      els.push(
        renderLine(apex, O, th.outline, 1.4, false),
        renderRightAngle(O, apex, { x: cx + rx, y: botY }, 8, th.rightAngle),
        renderCurvedDim(apex, O, spec.totalHeightLabel, 18, 16, bounds, th)
      );
    }
    if (spec.cylHeightLabel) {
      els.push(renderCurvedDim({ x: cx + rx, y: midY }, { x: cx + rx, y: botY }, spec.cylHeightLabel, -16, -14, bounds, th));
    }
    if (spec.radiusLabel) {
      els.push(
        renderLine({ x: cx, y: botY }, { x: cx + rx, y: botY }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: botY }, { x: cx + rx, y: botY }, spec.radiusLabel, -14, -12, bounds, th)
      );
    }
  } else if (shape === 'cylinderWithSphere') {
    const r = spec.radius || 54;
    const ry = Math.round(r * 0.28);
    const h = r * 2;
    const topY = cy - h / 2;
    const botY = cy + h / 2;
    expandBounds(bounds, cx - r, topY - ry, 10);
    expandBounds(bounds, cx + r, botY + ry, 10);
    const sphFill = th.resolveFill(spec.sphereShade !== undefined ? spec.sphereShade : 'gray', null);
    els.push(
      `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${sphFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(r)}" ry="${fmt(ry)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, r, ry, false, th.outline, sw, false),
      renderLine({ x: cx - r, y: topY }, { x: cx - r, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + r, y: topY }, { x: cx + r, y: botY }, th.outline, sw, false)
    );
    if (spec.radiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(botY)}" r="2.4" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: botY }, { x: cx + r, y: botY }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: botY }, { x: cx + r, y: botY }, spec.radiusLabel, -14, -12, bounds, th)
      );
    }
    if (spec.heightLabel) {
      els.push(renderCurvedDim({ x: cx + r, y: topY }, { x: cx + r, y: botY }, spec.heightLabel, -18, -14, bounds, th));
    }
  } else if (shape === 'hemisphereWithCone') {
    const r = spec.radius || 58;
    const ry = Math.round(r * 0.28);
    const botY = cy;
    const apex = { x: cx, y: botY + Math.round(r * 1.45) };
    expandBounds(bounds, cx - r, botY - r, 10);
    expandBounds(bounds, cx + r, apex.y, 10);
    els.push(
      `<path d="M ${fmt(cx - r)} ${fmt(botY)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(cx + r)} ${fmt(botY)} L ${fmt(apex.x)} ${fmt(apex.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, r, ry, false, th.outline, sw, false),
      `<circle cx="${fmt(cx)}" cy="${fmt(botY)}" r="2.4" fill="${th.pointText}" />`,
      renderLine({ x: cx, y: botY }, { x: cx + r, y: botY }, th.outline, 1.3, true),
      renderLine(apex, { x: cx, y: botY }, th.outline, 1.3, true),
      renderRightAngle({ x: cx, y: botY }, apex, { x: cx + r, y: botY }, 8, th.rightAngle)
    );
    if (spec.radiusLabel) {
      els.push(renderCurvedDim({ x: cx, y: botY }, { x: cx + r, y: botY }, spec.radiusLabel, 16, 14, bounds, th));
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim({ x: cx + r, y: botY }, apex, spec.slantLabel, -16, -14, bounds, th));
    }
  } else if (shape === 'doubleCone') {
    const rx = spec.radius || 50;
    const ry = Math.round(rx * 0.26);
    const hTop = spec.topHeight || 62;
    const hBot = spec.botHeight || 62;
    const topApex = { x: cx, y: cy - hTop };
    const botApex = { x: cx, y: cy + hBot };
    expandBounds(bounds, cx - rx, topApex.y, 10);
    expandBounds(bounds, cx + rx, botApex.y, 10);
    if (shadeFill !== 'none') {
      els.push(renderPolygonShape([topApex, { x: cx + rx, y: cy }, botApex, { x: cx - rx, y: cy }], shadeFill, 'none', 0, false));
    }
    els.push(
      renderEllipseArc(cx, cy, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, cy, rx, ry, false, th.outline, sw, false),
      renderLine(topApex, { x: cx - rx, y: cy }, th.outline, sw, false),
      renderLine(topApex, { x: cx + rx, y: cy }, th.outline, sw, false),
      renderLine(botApex, { x: cx - rx, y: cy }, th.outline, sw, false),
      renderLine(botApex, { x: cx + rx, y: cy }, th.outline, sw, false)
    );
    if (spec.showAxis) {
      els.push(
        renderLine(topApex, botApex, th.outline, 1.4, true),
        renderRightAngle({ x: cx, y: cy }, topApex, { x: cx + rx, y: cy }, 8, th.rightAngle)
      );
    }
    if (spec.radiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.2" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: cy }, { x: cx + rx, y: cy }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: cy }, { x: cx + rx, y: cy }, spec.radiusLabel, -12, -12, bounds, th)
      );
    }
    if (spec.topHeightLabel) {
      els.push(renderCurvedDim(topApex, { x: cx, y: cy }, spec.topHeightLabel, 14, 14, bounds, th));
    }
    if (spec.botHeightLabel) {
      els.push(renderCurvedDim({ x: cx, y: cy }, botApex, spec.botHeightLabel, 14, 14, bounds, th));
    }
    if (spec.topSlantLabel) {
      els.push(renderCurvedDim(topApex, { x: cx + rx, y: cy }, spec.topSlantLabel, -14, -14, bounds, th));
    }
    if (spec.botSlantLabel) {
      els.push(renderCurvedDim({ x: cx + rx, y: cy }, botApex, spec.botSlantLabel, -14, -14, bounds, th));
    }
  } else if (shape === 'cutCone') {
    const r = spec.radius || 46;
    const ry = Math.round(r * 0.28);
    const h = spec.height || 106;
    const apex = { x: cx, y: cy - h / 2 };
    const botY = cy + h / 2;
    const O = { x: cx, y: botY };
    const A = { x: cx + 12, y: botY + ry * 0.92 };
    const B = { x: cx + r * 0.85, y: botY - ry * 0.48 };
    expandBounds(bounds, cx - r, apex.y, 10);
    expandBounds(bounds, cx + r, botY + ry, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx - r)} ${fmt(botY)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(A.x)} ${fmt(A.y)} L ${fmt(O.x)} ${fmt(O.y)} L ${fmt(B.x)} ${fmt(B.y)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(cx + r)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      renderEllipseArc(cx, botY, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      `<path d="M ${fmt(cx - r)} ${fmt(botY)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(A.x)} ${fmt(A.y)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<path d="M ${fmt(B.x)} ${fmt(B.y)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(cx + r)} ${fmt(botY)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine(apex, { x: cx - r, y: botY }, th.outline, sw, false),
      renderLine(apex, { x: cx + r, y: botY }, th.outline, sw, false),
      renderLine(apex, O, th.outline, 1.5, false),
      renderLine(apex, A, th.outline, sw, false),
      renderLine(apex, B, th.outline, sw, false),
      renderLine(O, A, th.outline, 1.4, true),
      renderLine(O, B, th.outline, 1.4, true),
      renderRightAngle(O, A, B, 7, th.rightAngle),
      renderMathText('C', apex.x, apex.y - 12, { fontSize: 15, italic: true, fill: th.pointText }),
      renderMathText('O', O.x - 10, O.y + 4, { fontSize: 15, italic: true, fill: th.pointText }),
      renderMathText('A', A.x - 2, A.y + 12, { fontSize: 15, italic: true, fill: th.pointText }),
      renderMathText('B', B.x + 12, B.y + 2, { fontSize: 15, italic: true, fill: th.pointText })
    );
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 3. 회전체 단면 생성 평면도형 + 회전축 l 도구
 */
function drawRotationProfile(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const axisX = spec.axisX != null ? spec.axisX : 165;
  const bounds = createBounds();
  const els = [];
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);
  const profile = spec.profile || 'rightTriangle';

  let minY = 60;
  let maxY = 160;

  if (profile === 'rightTriangle' && !(Array.isArray(spec.vertices) && !spec.profile)) { // vertices 를 주면 그 모양을 그린다 (11/28 lint)
    const w = spec.widthPx || 64;
    const h = spec.heightPx || 96;
    const gap = spec.gap || 0;
    const yTop = 55;
    const yBot = yTop + h;
    minY = yTop;
    maxY = yBot;
    const xRight = axisX - gap;
    const xLeft = xRight - w;
    const T = { x: xRight, y: yTop };
    const B = { x: xRight, y: yBot };
    const L = spec.rightAtTop ? { x: xLeft, y: yTop } : { x: xLeft, y: yBot };
    const R = spec.rightAtTop ? T : B;
    const V = spec.rightAtTop ? B : T;
    [T, B, L].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      renderPolygonShape([T, B, L], shadeFill, th.outline, sw, false),
      renderRightAngle(R, L, V, 9, th.rightAngle)
    );
    if (spec.widthLabel) {
      els.push(renderCurvedDim(L, R, spec.widthLabel, spec.rightAtTop ? -14 : 14, spec.rightAtTop ? -12 : 12, bounds, th));
    }
    if (spec.heightLabel) {
      els.push(renderCurvedDim(T, B, spec.heightLabel, -16, -14, bounds, th));
    }
    if (spec.hypLabel) {
      els.push(renderCurvedDim(L, V, spec.hypLabel, spec.rightAtTop ? 14 : -14, spec.rightAtTop ? 14 : -14, bounds, th));
    }
  } else if (profile === 'rectangle') {
    const w = spec.widthPx || 52;
    const h = spec.heightPx || 92;
    const gap = spec.gap || 0;
    const yTop = 55;
    const yBot = yTop + h;
    minY = yTop;
    maxY = yBot;
    const xRight = axisX - gap;
    const xLeft = xRight - w;
    const TL = { x: xLeft, y: yTop };
    const TR = { x: xRight, y: yTop };
    const BR = { x: xRight, y: yBot };
    const BL = { x: xLeft, y: yBot };
    [TL, TR, BR, BL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      renderPolygonShape([TL, TR, BR, BL], shadeFill, th.outline, sw, false),
      renderRightAngle(TL, TR, BL, 8, th.rightAngle),
      renderRightAngle(TR, TL, BR, 8, th.rightAngle),
      renderRightAngle(BL, TL, BR, 8, th.rightAngle),
      renderRightAngle(BR, TR, BL, 8, th.rightAngle)
    );
    if (spec.widthLabel) {
      els.push(renderCurvedDim(TL, TR, spec.widthLabel, -14, -12, bounds, th));
    }
    if (spec.heightLabel) {
      els.push(renderCurvedDim(TL, BL, spec.heightLabel, 16, 14, bounds, th));
    }
  } else if (profile === 'trapezoid') {
    const topW = spec.topWidthPx || 36;
    const botW = spec.botWidthPx || 68;
    const h = spec.heightPx || 86;
    const gap = spec.gap || 0;
    const yTop = 55;
    const yBot = yTop + h;
    minY = yTop;
    maxY = yBot;
    const xRight = axisX - gap;
    const TL = { x: xRight - topW, y: yTop };
    const TR = { x: xRight, y: yTop };
    const BR = { x: xRight, y: yBot };
    const BL = { x: xRight - botW, y: yBot };
    [TL, TR, BR, BL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      renderPolygonShape([TL, TR, BR, BL], shadeFill, th.outline, sw, false),
      renderRightAngle(TR, TL, BR, 8, th.rightAngle),
      renderRightAngle(BR, TR, BL, 8, th.rightAngle)
    );
    if (spec.topLabel) els.push(renderCurvedDim(TL, TR, spec.topLabel, -14, -12, bounds, th));
    if (spec.botLabel) els.push(renderCurvedDim(BL, BR, spec.botLabel, 14, 12, bounds, th));
    if (spec.heightLabel) els.push(renderCurvedDim(TR, BR, spec.heightLabel, 16, 14, bounds, th));
  } else if (profile === 'quarterCircle' || profile === 'semicircle') {
    const r = spec.radiusPx || 68;
    const yTop = 55;
    const yBot = yTop + (profile === 'semicircle' ? r * 2 : r);
    minY = yTop;
    maxY = yBot;
    const C = { x: axisX, y: profile === 'semicircle' ? yTop + r : yTop };
    const P1 = { x: axisX, y: yTop };
    const P2 = { x: axisX, y: yBot };
    if (profile === 'semicircle') {
      expandBounds(bounds, axisX - r, yTop, 12);
      expandBounds(bounds, axisX, yBot, 12);
      els.push(
        `<path d="M ${fmt(P1.x)} ${fmt(P1.y)} A ${fmt(r)} ${fmt(r)} 0 0 0 ${fmt(P2.x)} ${fmt(P2.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
      );
      if (spec.radiusLabel) {
        els.push(renderCurvedDim(C, { x: axisX - r, y: C.y }, spec.radiusLabel, -14, -12, bounds, th));
      }
    } else {
      const L = { x: axisX - r, y: yTop };
      [C, L, P2].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
      els.push(
        `<path d="M ${fmt(C.x)} ${fmt(C.y)} L ${fmt(L.x)} ${fmt(L.y)} A ${fmt(r)} ${fmt(r)} 0 0 0 ${fmt(P2.x)} ${fmt(P2.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
        renderRightAngle(C, L, P2, 8, th.rightAngle)
      );
      if (spec.radiusLabel) {
        els.push(renderCurvedDim(C, L, spec.radiusLabel, 14, 12, bounds, th));
      }
      if (spec.heightLabel) {
        els.push(renderCurvedDim(C, P2, spec.heightLabel, -16, -14, bounds, th));
      }
    }
  } else if (profile === 'quarterWithRect') {
    const r = spec.radiusPx || 44;
    const h = spec.rectHeightPx || 68;
    const yTop = 50;
    const yMid = yTop + r;
    const yBot = yMid + h;
    minY = yTop;
    maxY = yBot;
    const T = { x: axisX, y: yTop };
    const M = { x: axisX, y: yMid };
    const L = { x: axisX - r, y: yMid };
    const BL = { x: axisX - r, y: yBot };
    const BR = { x: axisX, y: yBot };
    [T, L, BL, BR].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      `<path d="M ${fmt(T.x)} ${fmt(T.y)} A ${fmt(r)} ${fmt(r)} 0 0 0 ${fmt(L.x)} ${fmt(L.y)} L ${fmt(BL.x)} ${fmt(BL.y)} L ${fmt(BR.x)} ${fmt(BR.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      renderLine(L, M, th.outline, 1.5, false),
      renderRightAngle(M, T, L, 7, th.rightAngle),
      renderRightAngle(M, L, BR, 7, th.rightAngle),
      renderRightAngle(BR, M, BL, 7, th.rightAngle)
    );
    if (spec.radiusLabel) {
      els.push(
        renderCurvedDim(T, M, spec.radiusLabel, -14, -12, bounds, th),
        renderCurvedDim(L, M, spec.radiusLabel, -10, -10, bounds, th)
      );
    }
    if (spec.rectHeightLabel) {
      els.push(renderCurvedDim(M, BR, spec.rectHeightLabel, -14, -12, bounds, th));
    }
  } else if (profile === 'twoQuarters') {
    const r1 = spec.topRadiusPx || 34;
    const r2 = spec.botRadiusPx || 58;
    const yTop = 48;
    const yMid = yTop + r1;
    const yBot = yMid + r2;
    minY = yTop;
    maxY = yBot;
    const T = { x: axisX, y: yTop };
    const M = { x: axisX, y: yMid };
    const L1 = { x: axisX - r1, y: yMid };
    const L2 = { x: axisX - r2, y: yMid };
    const B = { x: axisX, y: yBot };
    [T, L2, B].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      `<path d="M ${fmt(T.x)} ${fmt(T.y)} A ${fmt(r1)} ${fmt(r1)} 0 0 0 ${fmt(L1.x)} ${fmt(L1.y)} L ${fmt(L2.x)} ${fmt(L2.y)} A ${fmt(r2)} ${fmt(r2)} 0 0 0 ${fmt(B.x)} ${fmt(B.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      renderLine(L1, M, th.outline, 1.4, false),
      renderRightAngle(M, T, L1, 7, th.rightAngle)
    );
    if (spec.topLabel) els.push(renderCurvedDim(T, M, spec.topLabel, -14, -12, bounds, th));
    if (spec.botLabel) els.push(renderCurvedDim(M, B, spec.botLabel, -14, -12, bounds, th));
    if (spec.diffLabel) els.push(renderCurvedDim(L2, L1, spec.diffLabel, 12, 12, bounds, th));
  } else if (Array.isArray(spec.vertices)) {
    const pts = spec.vertices;
    pts.forEach((p) => {
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
      expandBounds(bounds, p.x, p.y, 12);
    });
    els.push(renderPolygonShape(pts, shadeFill, th.outline, sw, false));
    if (spec.dimensions) {
      spec.dimensions.forEach((d) => {
        els.push(renderCurvedDim(d.from, d.to, d.label, d.curveOffset, d.labelOffset, bounds, th));
      });
    }
    if (spec.rightAngles) {
      spec.rightAngles.forEach((ra) => {
        els.push(renderRightAngle(ra.vertex, ra.from, ra.to, ra.size || 8, th.rightAngle));
      });
    }
    if (spec.labels) {
      spec.labels.forEach((lb) => {
        expandBounds(bounds, lb.x, lb.y, 10);
        els.push(renderMathText(lb.text, lb.x, lb.y, { fontSize: 15, italic: true, fill: th.pointText }));
      });
    }
  }

  els.push(renderRotationAxis(axisX, minY - 22, maxY + 18, spec.axisLabel || 'l', bounds, th));
  return wrapSvg(els, bounds, spec);
}

/**
 * 4. 전개도 도구 (정육면체, 정사면체, 정팔면체, 정십이면체, 삼각기둥, 사각뿔, 원기둥, 원뿔, 원뿔대)
 */
function drawNet(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 150;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];
  const solid = spec.solid || 'cube';
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);

  if (solid === 'cube') {
    const cells = spec.cells || [
      [0, 1],
      [1, 0], [1, 1], [1, 2], [1, 3],
      [2, 3]
    ]; // [col, row]
    const s = spec.cellSize || 34;
    const ox = cx - 2 * s;
    const oy = cy - 1.5 * s;
    const set = new Set(cells.map(([c, r]) => `${c},${r}`));

    cells.forEach(([c, r]) => {
      const x = ox + c * s;
      const y = oy + r * s;
      expandBounds(bounds, x, y, 8);
      expandBounds(bounds, x + s, y + s, 8);
      if (shadeFill !== 'none') {
        els.push(`<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(s)}" height="${fmt(s)}" fill="${shadeFill}" />`);
      }
    });

    // 공유 변은 점선, 외곽 변은 실선
    const drawn = new Set();
    cells.forEach(([c, r]) => {
      const x = ox + c * s;
      const y = oy + r * s;
      const edges = [
        { k: `h:${c},${r}`, p1: { x, y }, p2: { x: x + s, y }, adj: set.has(`${c},${r - 1}`) },
        { k: `h:${c},${r + 1}`, p1: { x, y: y + s }, p2: { x: x + s, y: y + s }, adj: set.has(`${c},${r + 1}`) },
        { k: `v:${c},${r}`, p1: { x, y }, p2: { x, y: y + s }, adj: set.has(`${c - 1},${r}`) },
        { k: `v:${c + 1},${r}`, p1: { x: x + s, y }, p2: { x: x + s, y: y + s }, adj: set.has(`${c + 1},${r}`) }
      ];
      edges.forEach((e) => {
        if (drawn.has(e.k)) return;
        drawn.add(e.k);
        els.push(renderLine(e.p1, e.p2, th.outline, e.adj ? HIDDEN_STROKE_WIDTH : sw, e.adj));
      });
    });

    if (spec.gridLabels) {
      spec.gridLabels.forEach((lb) => {
        // 꼭짓점 둘레 네 칸 중 면이 없는 쪽에 쓴다
        let qx = (lb.dx || 0) < 0 ? -1 : 1, qy = (lb.dy || 0) < 0 ? -1 : 1;
        const used = (x, y) => set.has(`${lb.col + (x < 0 ? -1 : 0)},${lb.row + (y < 0 ? -1 : 0)}`);
        if (used(qx, qy)) {
          const free = [[qx, -qy], [-qx, qy], [-qx, -qy]].find(([x, y]) => !used(x, y));
          if (free) [qx, qy] = free;
        }
        const lx = ox + lb.col * s + qx * 8;
        const ly = oy + lb.row * s + qy * 8;
        expandBounds(bounds, lx, ly, 12);
        els.push(renderMathText(lb.text, lx, ly, { fontSize: 14, italic: true, fill: th.pointText }));
      });
    }
  } else if (solid === 'tetrahedron') {
    const side = spec.side || 62;
    const h = (side * Math.sqrt(3)) / 2;
    const A = { x: cx, y: cy - h };
    const B = { x: cx - side / 2, y: cy };
    const C = { x: cx + side / 2, y: cy };
    const D = { x: cx - side, y: cy + h };
    const E = { x: cx, y: cy + h };
    const F = { x: cx + side, y: cy + h };
    [A, B, C, D, E, F].forEach((p) => expandBounds(bounds, p.x, p.y, 14));
    els.push(
      renderPolygonShape([A, F, D], shadeFill, th.outline, sw, false),
      renderLine(B, C, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(B, E, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(C, E, th.outline, HIDDEN_STROKE_WIDTH, true)
    );
    if (spec.showLabels !== false) {
      const names = spec.vertexNames || ['A', 'B', 'C', 'D', 'E', 'F'];
      const coords = [
        { p: A, dx: 0, dy: -12 },
        { p: B, dx: -12, dy: -2 },
        { p: C, dx: 12, dy: -2 },
        { p: D, dx: -12, dy: 8 },
        { p: E, dx: 0, dy: 14 },
        { p: F, dx: 12, dy: 8 }
      ];
      coords.forEach((c, i) => {
        if (names[i]) {
          els.push(renderMathText(names[i], c.p.x + c.dx, c.p.y + c.dy, { fontSize: 15, italic: true, fill: th.pointText }));
        }
      });
    }
  } else if (solid === 'octahedron') {
    const s = spec.side || 36;
    const h = (s * Math.sqrt(3)) / 2;
    const x0 = cx - s * 1.5;
    const y0 = cy - h * 0.5;
    // 중앙 6개 삼각형 띠 + 위 1개 + 아래 1개
    const row0 = [0, 1, 2, 3].map((i) => ({ x: x0 + i * s + s * 0.5, y: y0 }));
    const row1 = [0, 1, 2, 3].map((i) => ({ x: x0 + i * s, y: y0 + h }));
    const topPeak = { x: row0[3].x - s * 0.5, y: y0 - h };
    const botPeak = { x: row1[0].x + s * 0.5, y: y0 + 2 * h };
    const tris = [
      [row1[0], row0[0], row1[1]],
      [row0[0], row0[1], row1[1]],
      [row1[1], row0[1], row1[2]],
      [row0[1], row0[2], row1[2]],
      [row1[2], row0[2], row1[3]],
      [row0[2], row0[3], row1[3]],
      [row0[2], topPeak, row0[3]],
      [row1[0], row1[1], botPeak]
    ];
    tris.flat().forEach((p) => expandBounds(bounds, p.x, p.y, 10));
    tris.forEach((t) => els.push(renderPolygonShape(t, shadeFill, 'none', 0, false)));
    // 외곽 실선
    const outer = [row1[0], row0[0], row0[2], topPeak, row0[3], row1[3], row1[1], botPeak];
    els.push(renderPolygonShape(outer, 'none', th.outline, sw, false));
    // 내부 접는선
    [
      [row0[0], row1[1]], [row1[1], row0[1]], [row0[1], row1[2]],
      [row1[2], row0[2]], [row0[2], row1[3]], [row0[2], row0[3]], [row1[0], row1[1]]
    ].forEach(([p1, p2]) => els.push(renderLine(p1, p2, th.outline, HIDDEN_STROKE_WIDTH, true)));
  } else if (solid === 'dodecahedron') {
    const r = spec.radius || 24;
    const d2 = 2 * r * Math.cos(rad(36)); // 이웃한 두 면의 중심 거리
    const nums = spec.faceNumbers || [];
    const step = (p, ang) => ({ x: p.x + d2 * Math.cos(rad(ang)), y: p.y + d2 * Math.sin(rad(ang)) });
    const faces = [];
    const cL = { x: cx - 60, y: cy };
    faces.push({ c: cL, rot: -90, num: nums[5] });
    // 왼쪽 꽃: 가운데 면을 각 변에 대해 뒤집은 5개 면 (꼭짓점이 바깥을 향한다)
    for (let i = 0; i < 5; i++) {
      const ang = -54 + i * 72;
      faces.push({ c: step(cL, ang), rot: ang, num: nums[i] });
    }
    // 오른쪽 꽃: 왼쪽 꽃의 오른쪽 면(방향 18°)의 -18° 변에 이어 붙인다
    const q = step(faces[2].c, -18);
    const cR = step(q, 18);
    faces.push({ c: q, rot: 198, num: nums[7] });
    faces.push({ c: cR, rot: 18, num: nums[11] });
    const rest = [6, 8, 9, 10];
    let k = 0;
    for (let i = 0; i < 5; i++) {
      const ang = 54 + i * 72;
      const c = step(cR, ang);
      if (Math.hypot(c.x - q.x, c.y - q.y) < 1) continue;
      faces.push({ c, rot: ang, num: nums[rest[k++]] });
    }
    const edges = new Map();
    faces.forEach((f) => {
      const pts = [0, 1, 2, 3, 4].map((i) => {
        const a = rad(f.rot + i * 72);
        return { x: f.c.x + r * Math.cos(a), y: f.c.y + r * Math.sin(a) };
      });
      pts.forEach((p) => expandBounds(bounds, p.x, p.y, 8));
      els.push(renderPolygonShape(pts, shadeFill, 'none', 0, false));
      pts.forEach((p, i) => {
        const n = pts[(i + 1) % 5];
        const key = `${Math.round((p.x + n.x) / 2)},${Math.round((p.y + n.y) / 2)}`;
        if (edges.has(key)) edges.get(key).shared = true;
        else edges.set(key, { p, n, shared: false });
      });
    });
    // 접는 선은 점선, 바깥 둘레는 실선
    edges.forEach((e) => els.push(renderLine(e.p, e.n, th.outline, e.shared ? HIDDEN_STROKE_WIDTH : sw, e.shared)));
    faces.forEach((f) => {
      if (f.num != null) els.push(renderMathText(String(f.num), f.c.x, f.c.y, { fontSize: 13, fill: th.classifyLabel(String(f.num)) }));
    });
  } else if (solid === 'prism') {
    const w1 = spec.w1 || 36;
    const w2 = spec.w2 || 54;
    const w3 = spec.w3 || 36;
    const h = spec.heightPx || 68;
    const triH = spec.triHeight || 38;
    const x0 = cx - (w1 + w2 + w3) / 2;
    const yTop = cy - h / 2;
    const yBot = cy + h / 2;
    const x1 = x0 + w1;
    const x2 = x1 + w2;
    const x3 = x2 + w3;
    const apexX = x1 + (spec.apexOffset != null ? spec.apexOffset : w2 * 0.35);
    const Ptop = { x: apexX, y: yTop - triH };
    const Pbot = { x: apexX, y: yBot + triH };
    [
      { x: x0, y: yTop }, { x: x3, y: yBot }, Ptop, Pbot
    ].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    if (shadeFill !== 'none') {
      els.push(
        `<rect x="${fmt(x0)}" y="${fmt(yTop)}" width="${fmt(w1 + w2 + w3)}" height="${fmt(h)}" fill="${shadeFill}" />`,
        renderPolygonShape([{ x: x1, y: yTop }, Ptop, { x: x2, y: yTop }], shadeFill, 'none', 0, false),
        renderPolygonShape([{ x: x1, y: yBot }, Pbot, { x: x2, y: yBot }], shadeFill, 'none', 0, false)
      );
    }
    els.push(
      renderLine({ x: x0, y: yTop }, { x: x1, y: yTop }, th.outline, sw, false),
      renderLine({ x: x2, y: yTop }, { x: x3, y: yTop }, th.outline, sw, false),
      renderLine({ x: x0, y: yBot }, { x: x1, y: yBot }, th.outline, sw, false),
      renderLine({ x: x2, y: yBot }, { x: x3, y: yBot }, th.outline, sw, false),
      renderLine({ x: x0, y: yTop }, { x: x0, y: yBot }, th.outline, sw, false),
      renderLine({ x: x3, y: yTop }, { x: x3, y: yBot }, th.outline, sw, false),
      renderLine({ x: x1, y: yTop }, { x: x1, y: yBot }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: x2, y: yTop }, { x: x2, y: yBot }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: x1, y: yTop }, { x: x2, y: yTop }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: x1, y: yBot }, { x: x2, y: yBot }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: x1, y: yTop }, Ptop, th.outline, sw, false),
      renderLine({ x: x2, y: yTop }, Ptop, th.outline, sw, false),
      renderLine({ x: x1, y: yBot }, Pbot, th.outline, sw, false),
      renderLine({ x: x2, y: yBot }, Pbot, th.outline, sw, false)
    );
    if (spec.rightAngleTop) {
      els.push(renderRightAngle(Ptop, { x: x1, y: yTop }, { x: x2, y: yTop }, 8, th.rightAngle));
      els.push(renderRightAngle(Pbot, { x: x1, y: yBot }, { x: x2, y: yBot }, 8, th.rightAngle));
    }
    if (spec.topLeftLabel) els.push(renderCurvedDim({ x: x1, y: yTop }, Ptop, spec.topLeftLabel, -12, -12, bounds, th));
    if (spec.topRightLabel) els.push(renderCurvedDim(Ptop, { x: x2, y: yTop }, spec.topRightLabel, -12, -12, bounds, th));
    if (spec.baseLabel) els.push(renderCurvedDim({ x: x1, y: yTop }, { x: x2, y: yTop }, spec.baseLabel, 12, 12, bounds, th));
    if (spec.sideW1Label) els.push(renderCurvedDim({ x: x0, y: yTop }, { x: x1, y: yTop }, spec.sideW1Label, -12, -12, bounds, th));
    if (spec.sideW3Label) els.push(renderCurvedDim({ x: x2, y: yTop }, { x: x3, y: yTop }, spec.sideW3Label, -12, -12, bounds, th));
    if (spec.heightLabel) els.push(renderCurvedDim({ x: x3, y: yTop }, { x: x3, y: yBot }, spec.heightLabel, -16, -14, bounds, th));
  } else if (solid === 'pyramid') {
    const b = spec.baseSize || 42;
    const h = spec.slantHeight || 62;
    const xL = cx - b / 2;
    const xR = cx + b / 2;
    const yT = cy - b / 2;
    const yB = cy + b / 2;
    const PTop = { x: cx, y: yT - h };
    const PBot = { x: cx, y: yB + h };
    const PLeft = { x: xL - h, y: cy };
    const PRight = { x: xR + h, y: cy };
    [PTop, PBot, PLeft, PRight].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    if (spec.sheetLabel) {
      const sx0 = xL - h;
      const sy0 = yT - h;
      const sLen = b + 2 * h;
      els.push(
        `<rect x="${fmt(sx0)}" y="${fmt(sy0)}" width="${fmt(sLen)}" height="${fmt(sLen)}" fill="none" stroke="${th.outline}" stroke-width="1.3" stroke-dasharray="4,4" />`,
        renderCurvedDim({ x: sx0, y: sy0 + sLen }, { x: sx0 + sLen, y: sy0 + sLen }, spec.sheetLabel, 14, 12, bounds, th)
      );
    }
    const polyPts = [
      { x: xL, y: yT }, PTop, { x: xR, y: yT }, PRight,
      { x: xR, y: yB }, PBot, { x: xL, y: yB }, PLeft
    ];
    els.push(
      renderPolygonShape(polyPts, shadeFill, th.outline, sw, false),
      `<rect x="${fmt(xL)}" y="${fmt(yT)}" width="${fmt(b)}" height="${fmt(b)}" fill="none" stroke="${th.outline}" stroke-width="${HIDDEN_STROKE_WIDTH}" stroke-dasharray="4,4" />`
    );
    if (spec.baseLabel) {
      els.push(renderMathText(spec.baseLabel, cx, yT - 10, { fontSize: 14, fill: th.classifyLabel(spec.baseLabel) }));
    }
    if (spec.slantLabel) {
      const foot = { x: xR, y: cy };
      els.push(
        renderLine(foot, PRight, th.outline, 1.4, true),
        renderRightAngle(foot, { x: xR, y: yT }, PRight, 7, th.rightAngle),
        renderMathText(spec.slantLabel, (xR + PRight.x) / 2, cy + 12, { fontSize: 14, fill: th.classifyLabel(spec.slantLabel) })
      );
    }
    if (spec.ticks) {
      const col = th.getGroupColor(`ticks-${spec.ticks}`);
      els.push(
        renderTicks({ x: xL, y: yT }, PTop, spec.ticks, col),
        renderTicks({ x: xR, y: yT }, PTop, spec.ticks, col),
        renderTicks({ x: xL, y: yB }, PBot, spec.ticks, col),
        renderTicks({ x: xR, y: yB }, PBot, spec.ticks, col)
      );
    }
  } else if (solid === 'cylinder') {
    const rw = spec.rectWidth || 108;
    const rh = spec.rectHeight || 62;
    const cr = spec.circleRadius || 20;
    const xL = cx - rw / 2;
    const xR = cx + rw / 2;
    const yT = cy - rh / 2;
    const yB = cy + rh / 2;
    // 밑면 원은 옆면 가로 안에 둔다(범위 밖 값이면 원이 떨어져 잘림, 11/28)
    const inRect = (x) => Math.min(xR - cr, Math.max(xL + cr, x));
    const topCx = inRect(spec.topCx != null ? cx + spec.topCx : xL + rw * 0.35);
    const botCx = inRect(spec.botCx != null ? cx + spec.botCx : xL + rw * 0.65);
    expandBounds(bounds, xL, yT - 2 * cr, 10);
    expandBounds(bounds, xR, yB + 2 * cr, 10);

    els.push(
      `<rect x="${fmt(xL)}" y="${fmt(yT)}" width="${fmt(rw)}" height="${fmt(rh)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(topCx)}" cy="${fmt(yT - cr)}" r="${fmt(cr)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(botCx)}" cy="${fmt(yB + cr)}" r="${fmt(cr)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.pathType === 'diagonal') {
      els.push(renderLine({ x: xL, y: yB }, { x: xR, y: yT }, th.unknown, sw, false));
    } else if (spec.pathType === 'double') {
      const yM = cy;
      els.push(
        renderLine({ x: xL, y: yB }, { x: xR, y: yM }, th.unknown, sw, false),
        renderLine({ x: xL, y: yM }, { x: xR, y: yT }, th.unknown, sw, false)
      );
    } else if (spec.pathType === 'vshape') {
      els.push(
        renderLine({ x: xL, y: yB }, { x: cx, y: yT }, th.unknown, sw, false),
        renderLine({ x: cx, y: yT }, { x: xR, y: yB }, th.unknown, sw, false)
      );
    }
    if (spec.showCornerLabels) {
      els.push(
        renderMathText('B', xL - 10, yT, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('B', xR + 10, yT, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('A', xL - 10, yB, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('A', xR + 10, yB, { fontSize: 14, italic: true, fill: th.pointText })
      );
    }
    if (spec.widthLabel) { // 치수선은 가로 전체(아래 원 뒤로 지남), 글자는 원이 없는 쪽 가운데 (11/28 Flash 2차)
      const lx = botCx > cx ? (xL + botCx - cr) / 2 : (botCx + cr + xR) / 2, ly = yB + 18;
      expandBounds(bounds, lx, ly, 14);
      els.splice(1, 0, `<path d="M ${fmt(xL)} ${fmt(yB)} Q ${fmt(xL + 6)} ${fmt(ly)} ${fmt(xL + 22)} ${fmt(ly)} L ${fmt(xR - 22)} ${fmt(ly)} Q ${fmt(xR - 6)} ${fmt(ly)} ${fmt(xR)} ${fmt(yB)}" fill="none" stroke="${th.outline}" stroke-width="0.9" stroke-dasharray="4,3" />`);
      els.push(
        `<rect x="${fmt(lx - 24)}" y="${fmt(ly - 8)}" width="48" height="16" fill="#FFFFFF" />`,
        renderMathText(spec.widthLabel, lx, ly, { fontSize: 13, fill: th.pointText }));
    }
    if (spec.heightLabel) els.push(renderCurvedDim({ x: xR, y: yT }, { x: xR, y: yB }, spec.heightLabel, -14, -12, bounds, th));
  } else if (solid === 'cone') {
    const R = spec.slantPx || 82;
    const angleDeg = spec.angle || 120;
    const half = rad(angleDeg / 2);
    const O = { x: cx, y: cy - 30 };
    const A = { x: O.x + R * Math.cos(Math.PI / 2 + half), y: O.y + R * Math.sin(Math.PI / 2 + half) };
    const B = { x: O.x + R * Math.cos(Math.PI / 2 - half), y: O.y + R * Math.sin(Math.PI / 2 - half) };
    const rSmall = spec.baseRadiusPx || 24;
    const C = { x: O.x, y: O.y + R + rSmall };
    [O, A, B, { x: C.x, y: C.y + rSmall }].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    els.push(
      `<path d="M ${fmt(O.x)} ${fmt(O.y)} L ${fmt(A.x)} ${fmt(A.y)} A ${fmt(R)} ${fmt(R)} 0 ${angleDeg > 180 ? 1 : 0} 0 ${fmt(B.x)} ${fmt(B.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      `<circle cx="${fmt(C.x)}" cy="${fmt(C.y)}" r="${fmt(rSmall)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.angleLabel) {
      els.push(renderAngleArc(O, A, B, { label: spec.angleLabel, radius: 18, labelDistance: 30 }, bounds, th));
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim(O, B, spec.slantLabel, -14, -12, bounds, th));
    }
    if (spec.baseRadiusLabel) {
      els.push(
        `<circle cx="${fmt(C.x)}" cy="${fmt(C.y)}" r="2.2" fill="${th.pointText}" />`,
        renderLine(C, { x: C.x + rSmall, y: C.y }, th.outline, 1.3, false),
        renderCurvedDim(C, { x: C.x + rSmall, y: C.y }, spec.baseRadiusLabel, 12, 12, bounds, th)
      );
    }
  } else if (solid === 'frustum') {
    const rIn = spec.innerSlantPx || 66;
    const rOut = spec.outerSlantPx || 114;
    const angleDeg = spec.angle || 135;
    const half = rad(angleDeg / 2);
    const O = { x: cx, y: cy - 35 };
    const aL = Math.PI / 2 + half;
    const aR = Math.PI / 2 - half;
    const A = { x: O.x + rIn * Math.cos(aL), y: O.y + rIn * Math.sin(aL) };
    const D = { x: O.x + rIn * Math.cos(aR), y: O.y + rIn * Math.sin(aR) };
    const B = { x: O.x + rOut * Math.cos(aL), y: O.y + rOut * Math.sin(aL) };
    const C = { x: O.x + rOut * Math.cos(aR), y: O.y + rOut * Math.sin(aR) };
    const rTop = spec.topCirclePx || 19;
    const rBot = spec.botCirclePx || 32;
    const cTop = { x: O.x, y: O.y + rIn - rTop };
    const cBot = { x: O.x, y: O.y + rOut + rBot };
    [O, B, C, { x: cBot.x, y: cBot.y + rBot }].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    els.push(
      `<path d="M ${fmt(A.x)} ${fmt(A.y)} L ${fmt(B.x)} ${fmt(B.y)} A ${fmt(rOut)} ${fmt(rOut)} 0 0 0 ${fmt(C.x)} ${fmt(C.y)} L ${fmt(D.x)} ${fmt(D.y)} A ${fmt(rIn)} ${fmt(rIn)} 0 0 1 ${fmt(A.x)} ${fmt(A.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      `<circle cx="${fmt(cTop.x)}" cy="${fmt(cTop.y)}" r="${fmt(rTop)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(cBot.x)}" cy="${fmt(cBot.y)}" r="${fmt(rBot)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine(O, A, th.outline, 1.3, true),
      renderLine(O, D, th.outline, 1.3, true)
    );
    if (spec.angleLabel) {
      els.push(renderAngleArc(O, A, D, { label: spec.angleLabel, radius: 10, labelDistance: 20 }, bounds, th));
    }
    if (spec.innerSlantLabel) {
      els.push(renderCurvedDim(O, D, spec.innerSlantLabel, -12, -12, bounds, th));
    }
    if (spec.outerSlantLabel) {
      els.push(renderCurvedDim(D, C, spec.outerSlantLabel, -12, -12, bounds, th));
    }
    if (spec.topRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cTop.x)}" cy="${fmt(cTop.y)}" r="2" fill="${th.pointText}" />`,
        renderLine(cTop, { x: cTop.x + rTop, y: cTop.y }, th.outline, 1.3, true),
        renderMathText(spec.topRadiusLabel, cTop.x + rTop * 0.45, cTop.y - 7, { fontSize: 14, fill: th.classifyLabel(spec.topRadiusLabel) })
      );
    }
    if (spec.botRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cBot.x)}" cy="${fmt(cBot.y)}" r="2" fill="${th.pointText}" />`,
        renderLine(cBot, { x: cBot.x + rBot, y: cBot.y }, th.outline, 1.3, false),
        renderMathText(spec.botRadiusLabel, cBot.x + rBot * 0.5, cBot.y + 12, { fontSize: 14, fill: th.classifyLabel(spec.botRadiusLabel) })
      );
    }
    if (spec.showCornerLabels) {
      els.push(
        renderMathText('A', A.x - 10, A.y - 8, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('B', B.x - 10, B.y + 10, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('C', C.x + 10, C.y + 10, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('D', D.x + 10, D.y - 8, { fontSize: 14, italic: true, fill: th.pointText })
      );
    }
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 5. 단면 / 투상도 도구 (원뿔 절단선, 단면 모양, 위/앞에서 본 모양 투상도)
 */
function drawCrossSection(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];
  const mode = spec.mode || 'sectionShape';
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);

  if (mode === 'sectionShape') {
    const shape = spec.shape || 'circle';
    if (shape === 'circle') {
      const r = spec.radius || 46;
      expandBounds(bounds, cx - r, cy - r, 10);
      expandBounds(bounds, cx + r, cy + r, 10);
      els.push(`<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`);
      if (spec.radiusLabel) {
        els.push(
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.4" fill="${th.pointText}" />`,
          renderLine({ x: cx, y: cy }, { x: cx + r, y: cy }, th.outline, 1.5, false),
          renderCurvedDim({ x: cx, y: cy }, { x: cx + r, y: cy }, spec.radiusLabel, 13, 12, bounds, th)
        );
      }
    } else if (shape === 'annulus') {
      const rOut = spec.outerRadius || 48;
      const rIn = spec.innerRadius || 20;
      expandBounds(bounds, cx - rOut, cy - rOut, 10);
      expandBounds(bounds, cx + rOut, cy + rOut, 10);
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(rOut)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(rIn)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`
      );
    } else if (shape === 'ellipse') {
      const rx = spec.rx || 52;
      const ry = spec.ry || 26;
      expandBounds(bounds, cx - rx, cy - ry, 10);
      expandBounds(bounds, cx + rx, cy + ry, 10);
      els.push(`<ellipse cx="${fmt(cx)}" cy="${fmt(cy)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" transform="rotate(${spec.rotate || -22} ${fmt(cx)} ${fmt(cy)})" />`);
    } else if (shape === 'rectangle' || shape === 'square') {
      const w = spec.width || 80;
      const h = spec.height || (shape === 'square' ? 80 : 60);
      const x0 = cx - w / 2;
      const y0 = cy - h / 2;
      const TL = { x: x0, y: y0 };
      const TR = { x: x0 + w, y: y0 };
      const BR = { x: x0 + w, y: y0 + h };
      const BL = { x: x0, y: y0 + h };
      [TL, BR].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
      els.push(
        `<rect x="${fmt(x0)}" y="${fmt(y0)}" width="${fmt(w)}" height="${fmt(h)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
        renderRightAngle(TL, TR, BL, 8, th.rightAngle),
        renderRightAngle(TR, TL, BR, 8, th.rightAngle),
        renderRightAngle(BL, TL, BR, 8, th.rightAngle),
        renderRightAngle(BR, TR, BL, 8, th.rightAngle)
      );
      if (spec.widthLabel) els.push(renderCurvedDim(BL, BR, spec.widthLabel, 14, 12, bounds, th));
      if (spec.heightLabel) els.push(renderCurvedDim(TR, BR, spec.heightLabel, -16, -14, bounds, th));
    } else if (shape === 'trapezoidWithHole') {
      const wTop = 34;
      const wBot = 92;
      const h = 76;
      const g = 14;
      expandBounds(bounds, cx - wBot / 2, cy - h / 2, 10);
      expandBounds(bounds, cx + wBot / 2, cy + h / 2, 10);
      els.push(
        renderPolygonShape([{ x: cx - wTop / 2, y: cy - h / 2 }, { x: cx - g / 2, y: cy - h / 2 }, { x: cx - g / 2, y: cy + h / 2 }, { x: cx - wBot / 2, y: cy + h / 2 }], shadeFill, th.outline, sw, false),
        renderPolygonShape([{ x: cx + g / 2, y: cy - h / 2 }, { x: cx + wTop / 2, y: cy - h / 2 }, { x: cx + wBot / 2, y: cy + h / 2 }, { x: cx + g / 2, y: cy + h / 2 }], shadeFill, th.outline, sw, false),
        renderLine({ x: cx - g / 2, y: cy - h / 2 }, { x: cx + g / 2, y: cy - h / 2 }, th.outline, 1.3, true),
        renderLine({ x: cx - g / 2, y: cy + h / 2 }, { x: cx + g / 2, y: cy + h / 2 }, th.outline, 1.3, true)
      );
    } else if (shape === 'arch') {
      const w = spec.width || 72;
      const h = spec.height || 66;
      expandBounds(bounds, cx - w / 2, cy - h / 2, 10);
      expandBounds(bounds, cx + w / 2, cy + h / 2, 10);
      els.push(
        `<path d="M ${fmt(cx - w / 2)} ${fmt(cy + h / 2)} Q ${fmt(cx)} ${fmt(cy - h * 1.1)} ${fmt(cx + w / 2)} ${fmt(cy + h / 2)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`
      );
    } else if (shape === 'hourglass') {
      const w = 70;
      const h = 84;
      expandBounds(bounds, cx - w / 2, cy - h / 2, 10);
      expandBounds(bounds, cx + w / 2, cy + h / 2, 10);
      els.push(
        renderPolygonShape([
          { x: cx - w / 2, y: cy - h / 2 },
          { x: cx + w / 2, y: cy - h / 2 },
          { x: cx + 10, y: cy },
          { x: cx + w / 2, y: cy + h / 2 },
          { x: cx - w / 2, y: cy + h / 2 },
          { x: cx - 10, y: cy }
        ], shadeFill, th.outline, sw, false)
      );
    } else if (shape === 'triangle') {
      const b = spec.width || 84;
      const h = spec.height || 74;
      const T = { x: cx, y: cy - h / 2 };
      const BL = { x: cx - b / 2, y: cy + h / 2 };
      const BR = { x: cx + b / 2, y: cy + h / 2 };
      [T, BL, BR].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
      els.push(renderPolygonShape([T, BR, BL], shadeFill, th.outline, sw, false));
      if (spec.baseLabel) els.push(renderCurvedDim(BL, BR, spec.baseLabel, 14, 12, bounds, th));
      if (spec.heightLabel) {
        const H = { x: cx, y: cy + h / 2 };
        els.push(
          renderLine(T, H, th.outline, 1.3, true),
          renderRightAngle(H, T, BR, 8, th.rightAngle),
          renderCurvedDim(T, H, spec.heightLabel, -14, -12, bounds, th)
        );
      }
    } else if (shape === 'trapezoid') {
      const wt = spec.topWidth || 48;
      const wb = spec.botWidth || 88;
      const h = spec.height || 64;
      const TL = { x: cx - wt / 2, y: cy - h / 2 };
      const TR = { x: cx + wt / 2, y: cy - h / 2 };
      const BR = { x: cx + wb / 2, y: cy + h / 2 };
      const BL = { x: cx - wb / 2, y: cy + h / 2 };
      [TL, TR, BR, BL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
      els.push(renderPolygonShape([TL, TR, BR, BL], shadeFill, th.outline, sw, false));
      if (spec.topLabel) els.push(renderCurvedDim(TL, TR, spec.topLabel, -12, -12, bounds, th));
      if (spec.botLabel) els.push(renderCurvedDim(BL, BR, spec.botLabel, 14, 12, bounds, th));
      if (spec.heightLabel) {
        const H = { x: TL.x, y: BL.y };
        els.push(
          renderLine(TL, H, th.outline, 1.3, true),
          renderRightAngle(H, TL, BR, 8, th.rightAngle),
          renderCurvedDim(TL, H, spec.heightLabel, -14, -12, bounds, th)
        );
      }
    }
  } else if (mode === 'cutCone') {
    const rx = 56;
    const ry = 16;
    const h = 98;
    const apex = { x: cx, y: cy - h / 2 };
    const botY = cy + h / 2;
    expandBounds(bounds, cx - rx - 22, apex.y - 24, 10);
    expandBounds(bounds, cx + rx + 22, botY + ry + 18, 10);
    els.push(
      `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx - rx)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`,
      renderEllipseArc(cx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rx, ry, false, th.outline, sw, false),
      renderLine(apex, { x: cx - rx, y: botY }, th.outline, sw, false),
      renderLine(apex, { x: cx + rx, y: botY }, th.outline, sw, false),
      // 절단선들
      renderLine({ x: cx, y: apex.y - 16 }, { x: cx, y: botY + 24 }, th.outline, 1.5, false),
      renderLine({ x: cx + 28, y: apex.y - 16 }, { x: cx + 28, y: botY + 24 }, th.outline, 1.5, false),
      renderLine({ x: cx - rx - 16, y: cy - 6 }, { x: cx + rx + 16, y: cy - 6 }, th.outline, 1.5, false),
      renderLine({ x: cx - rx - 12, y: cy + 8 }, { x: cx + rx + 10, y: cy - 34 }, th.outline, 1.5, false),
      renderLine({ x: cx - rx + 6, y: botY + 18 }, { x: cx + rx + 14, y: cy - 18 }, th.outline, 1.5, false)
    );
  } else if (mode === 'orthographic') {
    // 위에서 본 모양 + 앞에서 본 모양 (No. 120)
    const w = spec.widthPx || 100;
    const d = spec.depthPx || 60;
    const h = spec.heightPx || 40;
    const cutR = spec.cutRadiusPx || 30;
    const x1 = cx - w - 18;
    const y1 = cy - d / 2;
    const x2 = cx + 18;
    const y2 = cy - h / 2;
    expandBounds(bounds, x1, y1, 14);
    expandBounds(bounds, x2 + w, y1 + d + 24, 14);

    // 위에서 본 모양 (반원 파인 직사각형)
    const notchL = x1 + (w - 2 * cutR) / 2;
    const notchR = notchL + 2 * cutR;
    els.push(
      `<path d="M ${fmt(x1)} ${fmt(y1)} L ${fmt(x1 + w)} ${fmt(y1)} L ${fmt(x1 + w)} ${fmt(y1 + d)} L ${fmt(notchR)} ${fmt(y1 + d)} A ${fmt(cutR)} ${fmt(cutR)} 0 0 0 ${fmt(notchL)} ${fmt(y1 + d)} L ${fmt(x1)} ${fmt(y1 + d)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      renderLine({ x: notchL, y: y1 + d }, { x: notchR, y: y1 + d }, th.outline, 1.3, true),
      // 앞에서 본 모양
      `<rect x="${fmt(x2)}" y="${fmt(y2)}" width="${fmt(w)}" height="${fmt(h)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.topLabel) els.push(renderCurvedDim({ x: x1, y: y1 }, { x: x1 + w, y: y1 }, spec.topLabel, -12, -12, bounds, th));
    if (spec.depthLabel) els.push(renderCurvedDim({ x: x1, y: y1 }, { x: x1, y: y1 + d }, spec.depthLabel, 14, 12, bounds, th));
    if (spec.shoulderLabel) {
      els.push(
        renderMathText(spec.shoulderLabel, (x1 + notchL) / 2, y1 + d - 10, { fontSize: 13, fill: th.classifyLabel(spec.shoulderLabel) }),
        renderMathText(spec.shoulderLabel, (notchR + x1 + w) / 2, y1 + d - 10, { fontSize: 13, fill: th.classifyLabel(spec.shoulderLabel) })
      );
    }
    if (spec.frontWidthLabel) els.push(renderCurvedDim({ x: x2, y: y2 }, { x: x2 + w, y: y2 }, spec.frontWidthLabel, -12, -12, bounds, th));
    if (spec.heightLabel) els.push(renderCurvedDim({ x: x2, y: y2 }, { x: x2, y: y2 + h }, spec.heightLabel, 14, 12, bounds, th));
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 6. 특수 복합 입체도형 도구
 */
function drawCompositeSolid(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];
  const preset = spec.preset || 'cubeWithHole';
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);

  if (preset === 'cubeWithHole') {
    const w = spec.width || 98;
    const d = spec.depth || 64;
    const h = spec.height || 54;
    const dx = 32;
    const dy = -22;
    const FTL = { x: cx - w / 2 - dx / 2, y: cy - h / 2 - dy / 2 };
    const FTR = { x: FTL.x + w, y: FTL.y };
    const FBR = { x: FTR.x, y: FTR.y + h };
    const FBL = { x: FTL.x, y: FTL.y + h };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    void d;
    [FBL, FBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    if (shadeFill !== 'none') {
      els.push(
        renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, 'none', 0, false),
        renderPolygonShape([FTL, BTL, BTR, FTR], shadeFill, 'none', 0, false),
        renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, 'none', 0, false)
      );
    }
    const topC = { x: (FTL.x + BTR.x) / 2, y: (FTL.y + BTR.y) / 2 };
    const botC = { x: topC.x, y: topC.y + h };
    const rx = spec.holeRadius || 16;
    const ry = Math.round(rx * 0.42);
    els.push(
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderPolygonShape([FTL, FTR, FBR, FBL], 'none', th.outline, sw, false),
      renderLine(FTL, BTL, th.outline, sw, false),
      renderLine(FTR, BTR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false),
      renderLine(BTL, BTR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false),
      `<ellipse cx="${fmt(topC.x)}" cy="${fmt(topC.y)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<ellipse cx="${fmt(botC.x)}" cy="${fmt(botC.y)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="none" stroke="${th.outline}" stroke-width="${HIDDEN_STROKE_WIDTH}" stroke-dasharray="4,4" />`,
      renderLine({ x: topC.x - rx, y: topC.y }, { x: botC.x - rx, y: botC.y }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: topC.x + rx, y: topC.y }, { x: botC.x + rx, y: botC.y }, th.outline, HIDDEN_STROKE_WIDTH, true)
    );
    if (spec.holeRadiusLabel) {
      els.push(
        `<circle cx="${fmt(topC.x)}" cy="${fmt(topC.y)}" r="2" fill="${th.pointText}" />`,
        renderLine(topC, { x: topC.x + rx, y: topC.y }, th.outline, 1.3, false),
        renderCurvedDim(topC, { x: topC.x - 16, y: topC.y - 26 }, spec.holeRadiusLabel, 0, -4, bounds, th)
      );
    }
    if (spec.widthLabel) els.push(renderCurvedDim(BTL, BTR, spec.widthLabel, -14, -12, bounds, th));
    if (spec.depthLabel) els.push(renderCurvedDim(FTL, BTL, spec.depthLabel, 14, 14, bounds, th));
    if (spec.heightLabel) els.push(renderCurvedDim(BTR, BBR, spec.heightLabel, -14, -12, bounds, th));
  } else if (preset === 'cubeWithSquareHoles') {
    const s = 92;
    const dx = 30;
    const dy = -22;
    const FTL = { x: cx - s / 2 - dx / 2, y: cy - s / 2 - dy / 2 };
    const FTR = { x: FTL.x + s, y: FTL.y };
    const FBR = { x: FTR.x, y: FTR.y + s };
    const FBL = { x: FTL.x, y: FTL.y + s };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    [FBL, FBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    els.push(
      renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, th.outline, sw, false),
      renderPolygonShape([FTL, BTL, BTR, FTR], shadeFill, th.outline, sw, false),
      renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, th.outline, sw, false)
    );
    // 앞면, 윗면, 옆면 정사각형 구멍
    const hs = 28;
    const fx = FTL.x + (s - hs) / 2;
    const fy = FTL.y + (s - hs) / 2;
    els.push(
      `<rect x="${fmt(fx)}" y="${fmt(fy)}" width="${fmt(hs)}" height="${fmt(hs)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine({ x: fx + hs * 0.4, y: fy }, { x: fx + hs * 0.4, y: fy + hs * 0.6 }, th.outline, 1.2, false),
      renderLine({ x: fx + hs * 0.4, y: fy + hs * 0.6 }, { x: fx + hs, y: fy + hs * 0.6 }, th.outline, 1.2, false),
      renderLine({ x: fx, y: fy + hs }, { x: fx + hs * 0.4, y: fy + hs * 0.6 }, th.outline, 1.2, false)
    );
    // 윗면 구멍
    const tC = { x: (FTL.x + BTR.x) / 2, y: (FTL.y + BTR.y) / 2 };
    const hw = 14;
    const hdx = 8;
    const hdy = -6;
    const tPts = [
      { x: tC.x - hw - hdx / 2, y: tC.y - hdy / 2 },
      { x: tC.x + hw - hdx / 2, y: tC.y - hdy / 2 },
      { x: tC.x + hw + hdx / 2, y: tC.y + hdy / 2 },
      { x: tC.x - hw + hdx / 2, y: tC.y + hdy / 2 }
    ];
    els.push(renderPolygonShape(tPts, '#FFFFFF', th.outline, sw, false));
    // 옆면 구멍
    const rC = { x: (FTR.x + BBR.x) / 2, y: (FTR.y + BBR.y) / 2 };
    const rPts = [
      { x: rC.x - hdx / 2, y: rC.y - 14 - hdy / 2 },
      { x: rC.x + hdx / 2, y: rC.y - 14 + hdy / 2 },
      { x: rC.x + hdx / 2, y: rC.y + 14 + hdy / 2 },
      { x: rC.x - hdx / 2, y: rC.y + 14 - hdy / 2 }
    ];
    els.push(renderPolygonShape(rPts, '#FFFFFF', th.outline, sw, false));

    if (spec.sideLabel) els.push(renderCurvedDim(BTR, BBR, spec.sideLabel, -16, -14, bounds, th));
    if (spec.holeLabel) {
      els.push(renderCurvedDim({ x: tPts[0].x, y: tPts[0].y }, { x: tPts[0].x - 16, y: tPts[0].y }, spec.holeLabel, -10, -10, bounds, th));
    }
  } else if (preset === 'cubeCornerCut') {
    const s = 92;
    const dx = 32;
    const dy = -24;
    const FTL = { x: cx - s / 2 - dx / 2, y: cy - s / 2 - dy / 2 };
    const FTR = { x: FTL.x + s, y: FTL.y };
    const FBR = { x: FTR.x, y: FTR.y + s };
    const FBL = { x: FTL.x, y: FTL.y + s };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    [FBL, FBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    const P1 = { x: FTL.x, y: FTL.y + 42 };
    const P2 = { x: FTL.x + 36, y: FTL.y };
    const P3 = { x: FTL.x + dx * 0.4, y: FTL.y + dy * 0.4 };

    els.push(
      renderPolygonShape([P1, P2, FTR, FBR, FBL], shadeFill, 'none', 0, false),
      renderPolygonShape([P2, P3, BTL, BTR, FTR], shadeFill, 'none', 0, false),
      renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, 'none', 0, false),
      renderPolygonShape([P1, P2, P3], th.isColor ? '#93c5fd' : '#E2E8F0', th.outline, sw, false),
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(P1, FTL, th.outline, 1.3, true),
      renderLine(P2, FTL, th.outline, 1.3, true),
      renderLine(P3, FTL, th.outline, 1.3, true),
      renderLine(P1, FBL, th.outline, sw, false),
      renderLine(FBL, FBR, th.outline, sw, false),
      renderLine(FBR, FTR, th.outline, sw, false),
      renderLine(FTR, P2, th.outline, sw, false),
      renderLine(P3, BTL, th.outline, sw, false),
      renderLine(BTL, BTR, th.outline, sw, false),
      renderLine(BTR, FTR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false)
    );
    if (spec.sideLabel) els.push(renderCurvedDim(FBL, FBR, spec.sideLabel, 14, 12, bounds, th));
    if (spec.cutXLabel) els.push(renderCurvedDim(FBL, P1, spec.cutXLabel, 14, 14, bounds, th));
    if (spec.cutYLabel) els.push(renderCurvedDim(P2, FTR, spec.cutYLabel, -12, -10, bounds, th));
    if (spec.cutZLabel) els.push(renderCurvedDim(P3, BTL, spec.cutZLabel, -10, -10, bounds, th));
  } else if (preset === 'cubeSectionBGD') {
    const s = 92;
    const dx = 32;
    const dy = -24;
    const B = { x: cx - s / 2 - dx / 2, y: cy - s / 2 - dy / 2 };
    const C = { x: B.x + s, y: B.y };
    const G = { x: C.x, y: C.y + s };
    const F = { x: B.x, y: B.y + s };
    const A = { x: B.x + dx, y: B.y + dy };
    const D = { x: C.x + dx, y: C.y + dy };
    const H = { x: G.x + dx, y: G.y + dy };
    const E = { x: F.x + dx, y: F.y + dy };
    [F, G, D, A].forEach((p) => expandBounds(bounds, p.x, p.y, 16));

    els.push(
      renderPolygonShape([B, G, D], shadeFill, th.outline, sw, false),
      renderLine(A, E, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(E, F, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(E, H, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(B, F, th.outline, sw, false),
      renderLine(F, G, th.outline, sw, false),
      renderLine(G, C, th.outline, sw, false),
      renderLine(B, C, th.outline, sw, false),
      renderLine(A, B, th.outline, sw, false),
      renderLine(A, D, th.outline, sw, false),
      renderLine(C, D, th.outline, sw, false),
      renderLine(D, H, th.outline, sw, false),
      renderLine(G, H, th.outline, sw, false),
      renderMathText('A', A.x - 10, A.y - 6, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('B', B.x - 12, B.y, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('C', C.x - 10, C.y + 12, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('D', D.x + 10, D.y - 6, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('E', E.x - 10, E.y, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('F', F.x - 12, F.y + 6, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('G', G.x + 4, G.y + 14, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('H', H.x + 12, H.y + 4, { fontSize: 14, italic: true, fill: th.pointText })
    );
  } else if (preset === 'cubeInnerPyramid') {
    const s = 92;
    const dx = 32;
    const dy = -24;
    const FTL = { x: cx - s / 2 - dx / 2, y: cy - s / 2 - dy / 2 };
    const FTR = { x: FTL.x + s, y: FTL.y };
    const FBR = { x: FTR.x, y: FTR.y + s };
    const FBL = { x: FTL.x, y: FTL.y + s };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    [FBL, FBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    const M1 = { x: (FTL.x + BTL.x) / 2, y: (FTL.y + BTL.y) / 2 };
    const M2 = { x: (FTL.x + FTR.x) / 2, y: (FTL.y + FTR.y) / 2 };
    const M3 = { x: (FTR.x + BTR.x) / 2, y: (FTR.y + BTR.y) / 2 };
    const M4 = { x: (BTL.x + BTR.x) / 2, y: (BTL.y + BTR.y) / 2 };
    const Apex = { x: (FBL.x + BBR.x) / 2, y: (FBL.y + BBR.y) / 2 };

    els.push(
      renderPolygonShape([M1, M2, M3, M4], shadeFill, th.outline, sw, false),
      renderPolygonShape([M1, M2, Apex], shadeFill, th.outline, sw, false),
      renderPolygonShape([M2, M3, Apex], th.isColor ? '#93c5fd' : '#CBD5E1', th.outline, sw, false),
      renderLine(M4, Apex, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(FBL, BBR, th.outline, 1.2, true),
      renderLine(BBL, FBR, th.outline, 1.2, true),
      renderPolygonShape([FTL, FTR, FBR, FBL], 'none', th.outline, sw, false),
      renderLine(FTL, BTL, th.outline, sw, false),
      renderLine(FTR, BTR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false),
      renderLine(BTL, BTR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false)
    );
    if (spec.sideLabel) els.push(renderCurvedDim(BTL, BTR, spec.sideLabel, -14, -12, bounds, th));
  } else if (preset === 'tiltedCuboidWater') {
    const w = 96;
    const h = 84;
    const dx = 28;
    const dy = -18;
    const O = { x: cx - 35, y: cy + 45 };
    const P1 = { x: O.x + w * 0.94, y: O.y + 18 };
    const P2 = { x: O.x + dx, y: O.y + dy };
    const P3 = { x: P1.x + dx, y: P1.y + dy };
    const T0 = { x: O.x + 22, y: O.y - h };
    const T1 = { x: P1.x + 22, y: P1.y - h };
    const T2 = { x: P2.x + 22, y: P2.y - h };
    const T3 = { x: P3.x + 22, y: P3.y - h };
    const W1 = { x: P1.x + 7, y: P1.y - 26 };
    const W3 = { x: P3.x + 7, y: P3.y - 26 };
    [O, P1, P3, T0, T3].forEach((p) => expandBounds(bounds, p.x, p.y, 14));

    const waterFill = th.resolveFill('water', null);
    els.push(
      renderPolygonShape([O, P1, W1], waterFill, 'none', 0, false),
      renderPolygonShape([O, P1, P3, P2], waterFill, 'none', 0, false),
      renderPolygonShape([O, W1, W3, P2], th.isColor ? '#bfdbfe' : '#E2E8F0', 'none', 0, false),
      renderLine(O, P2, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(P2, T2, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(P2, P3, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(O, P3, th.outline, 1.3, true),
      renderLine(O, P1, th.outline, sw, false),
      renderLine(P1, P3, th.outline, sw, false),
      renderLine(O, T0, th.outline, sw, false),
      renderLine(P1, T1, th.outline, sw, false),
      renderLine(P3, T3, th.outline, sw, false),
      renderPolygonShape([T0, T1, T3, T2], 'none', th.outline, sw, false),
      renderLine(O, W1, th.outline, 1.6, false),
      renderLine(W1, W3, th.outline, 1.6, false),
      renderLine(W3, P2, th.outline, 1.4, true)
    );
    if (spec.lenLabel) els.push(renderCurvedDim(O, P1, spec.lenLabel, 12, 12, bounds, th));
    if (spec.depthLabel) els.push(renderCurvedDim(P1, P3, spec.depthLabel, 12, 12, bounds, th));
    if (spec.waterHeightLabel) els.push(renderCurvedDim(P3, W3, spec.waterHeightLabel, -14, -12, bounds, th));
  } else if (preset === 'houseRoof') {
    const w = 72;
    const h = 76;
    const dx = 28;
    const dy = -18;
    const FBL = { x: cx - w / 2 - dx / 2, y: cy + h / 2 + 12 };
    const FBR = { x: FBL.x + w, y: FBL.y };
    const FTR = { x: FBR.x, y: FBR.y - h };
    const FTL = { x: FBL.x, y: FBL.y - h };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const Apex = { x: (FTL.x + BTR.x) / 2, y: BTL.y - 34 };
    [FBL, FBR, BBR, Apex].forEach((p) => expandBounds(bounds, p.x, p.y, 14));

    els.push(
      renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, 'none', 0, false),
      renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, 'none', 0, false),
      renderPolygonShape([Apex, FTL, FTR], shadeFill, 'none', 0, false),
      renderPolygonShape([Apex, FTR, BTR], shadeFill, 'none', 0, false),
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(Apex, BTL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderPolygonShape([FTL, FTR, FBR, FBL], 'none', th.outline, sw, false),
      renderLine(FTR, BTR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false),
      renderLine(Apex, FTL, th.outline, sw, false),
      renderLine(Apex, FTR, th.outline, sw, false),
      renderLine(Apex, BTR, th.outline, sw, false)
    );
    const foot = { x: (FTR.x + BTR.x) / 2, y: (FTR.y + BTR.y) / 2 };
    els.push(
      renderLine(Apex, foot, th.outline, 1.4, false),
      renderRightAngle(foot, Apex, BTR, 7, th.rightAngle)
    );
    if (spec.baseLabel) {
      els.push(
        renderCurvedDim(FBL, FBR, spec.baseLabel, 14, 12, bounds, th),
        renderCurvedDim(FBR, BBR, spec.baseLabel, 14, 12, bounds, th)
      );
    }
    if (spec.heightLabel) els.push(renderCurvedDim(BTR, BBR, spec.heightLabel, -16, -14, bounds, th));
    if (spec.slantLabel) els.push(renderCurvedDim(Apex, foot, spec.slantLabel, -16, -14, bounds, th));
  } else if (preset === 'boxWithCylinders') {
    const w = 112;
    const d = 44;
    const h = 46;
    const dx = 30;
    const dy = -20;
    const FTL = { x: cx - w / 2 - dx / 2, y: cy - h / 2 - dy / 2 };
    const FTR = { x: FTL.x + w, y: FTL.y };
    const FBR = { x: FTR.x, y: FTR.y + h };
    const FBL = { x: FTL.x, y: FTL.y + h };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    void d;
    [FBL, FBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    const c1Top = { x: FTL.x + w * 0.25 + dx * 0.5, y: FTL.y + dy * 0.5 };
    const c2Top = { x: FTL.x + w * 0.75 + dx * 0.5, y: FTL.y + dy * 0.5 };
    const rx = w * 0.24;
    const ry = 10;
    els.push(
      renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, th.outline, sw, false),
      renderPolygonShape([FTL, BTL, BTR, FTR], shadeFill, th.outline, sw, false),
      renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, th.outline, sw, false),
      `<ellipse cx="${fmt(c1Top.x)}" cy="${fmt(c1Top.y)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<ellipse cx="${fmt(c2Top.x)}" cy="${fmt(c2Top.y)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(c1Top.x, c1Top.y + h, rx, ry, false, th.outline, 1.3, true),
      renderEllipseArc(c2Top.x, c2Top.y + h, rx, ry, false, th.outline, 1.3, true)
    );
  } else if (preset === 'roller') {
    const rx = 18;
    const ry = 26;
    const len = 84;
    const xL = cx - len / 2;
    const xR = cx + len / 2;
    const yC = cy + 28;
    expandBounds(bounds, xL - rx, cy - 60, 14);
    expandBounds(bounds, xR + 28, yC + ry, 14);
    els.push(
      `<rect x="${fmt(xL)}" y="${fmt(cy - 52)}" width="${fmt(len)}" height="72" fill="${shadeFill}" stroke="none" />`,
      `<ellipse cx="${fmt(xL)}" cy="${fmt(yC)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine({ x: xL, y: yC - ry }, { x: xR, y: yC - ry }, th.outline, sw, false),
      renderLine({ x: xL, y: yC + ry }, { x: xR, y: yC + ry }, th.outline, sw, false),
      `<path d="M ${fmt(xR)} ${fmt(yC - ry)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(xR)} ${fmt(yC + ry)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<polyline points="${fmt(xR + rx)},${fmt(yC)} ${fmt(xR + rx + 14)},${fmt(yC)} ${fmt(xR + rx + 14)},${fmt(yC + 38)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.radiusLabel) {
      els.push(
        `<circle cx="${fmt(xL)}" cy="${fmt(yC)}" r="2.2" fill="${th.pointText}" />`,
        renderLine({ x: xL, y: yC }, { x: xL, y: yC - ry }, th.outline, 1.4, false),
        renderCurvedDim({ x: xL, y: yC }, { x: xL, y: yC - ry }, spec.radiusLabel, -14, -12, bounds, th)
      );
    }
    if (spec.lengthLabel) {
      els.push(renderCurvedDim({ x: xL, y: yC + ry }, { x: xR, y: yC + ry }, spec.lengthLabel, 14, 12, bounds, th));
    }
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 7. 범용 입체 씬 렌더러
 */
function drawSolidScene(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const pointMap = Object.assign({}, spec.points || {});
  const bounds = createBounds();
  const els = [];

  Object.keys(pointMap).forEach((k) => {
    expandBounds(bounds, pointMap[k].x, pointMap[k].y, 6);
  });

  const pt = (p) => (typeof p === 'string' ? pointMap[p] : p);

  (spec.polygons || []).forEach((poly) => {
    const pts = poly.points.map(pt);
    pts.forEach((p) => expandBounds(bounds, p.x, p.y, 6));
    els.push(renderPolygonShape(pts, th.resolveFill(poly.shade, poly.fill), poly.noStroke ? 'none' : th.outline, poly.strokeWidth || sw, poly.dashed));
  });

  (spec.paths || []).forEach((pa) => {
    els.push(`<path d="${pa.d}" fill="${th.resolveFill(pa.shade, pa.fill)}" stroke="${pa.noStroke ? 'none' : (pa.stroke || th.outline)}" stroke-width="${pa.strokeWidth || sw}" stroke-linejoin="round"${pa.dashed ? ' stroke-dasharray="4,4"' : ''} />`);
  });

  (spec.circles || []).forEach((ci) => {
    const c = pt(ci.center || { x: ci.cx, y: ci.cy });
    expandBounds(bounds, c.x - ci.r, c.y - ci.r, 6);
    expandBounds(bounds, c.x + ci.r, c.y + ci.r, 6);
    els.push(`<circle cx="${fmt(c.x)}" cy="${fmt(c.y)}" r="${fmt(ci.r)}" fill="${th.resolveFill(ci.shade, ci.fill)}" stroke="${ci.noStroke ? 'none' : th.outline}" stroke-width="${ci.strokeWidth || sw}"${ci.dashed ? ' stroke-dasharray="4,4"' : ''} />`);
  });

  (spec.ellipses || []).forEach((el) => {
    const c = pt(el.center || { x: el.cx, y: el.cy });
    expandBounds(bounds, c.x - el.rx, c.y - el.ry, 6);
    expandBounds(bounds, c.x + el.rx, c.y + el.ry, 6);
    els.push(`<ellipse cx="${fmt(c.x)}" cy="${fmt(c.y)}" rx="${fmt(el.rx)}" ry="${fmt(el.ry)}" fill="${th.resolveFill(el.shade, el.fill)}" stroke="${th.outline}" stroke-width="${el.strokeWidth || sw}"${el.dashed ? ' stroke-dasharray="4,4"' : ''} />`);
  });

  (spec.arcs || []).forEach((ar) => {
    const c = pt(ar.center || { x: ar.cx, y: ar.cy });
    expandBounds(bounds, c.x - ar.rx, c.y - ar.ry, 6);
    expandBounds(bounds, c.x + ar.rx, c.y + ar.ry, 6);
    els.push(renderEllipseArc(c.x, c.y, ar.rx, ar.ry, Boolean(ar.topHalf), th.outline, ar.strokeWidth || (ar.dashed ? HIDDEN_STROKE_WIDTH : sw), Boolean(ar.dashed)));
  });

  (spec.lines || []).forEach((ln) => {
    const p1 = pt(ln.from);
    const p2 = pt(ln.to);
    expandBounds(bounds, p1.x, p1.y, 6);
    expandBounds(bounds, p2.x, p2.y, 6);
    els.push(renderLine(p1, p2, ln.color || th.outline, ln.strokeWidth || (ln.dashed ? HIDDEN_STROKE_WIDTH : sw), ln.dashed));
    if (ln.ticks) els.push(renderTicks(p1, p2, ln.ticks, th.getGroupColor(`ticks-${ln.ticks}`)));
    if (ln.parallel) els.push(renderParallelMarks(p1, p2, ln.parallel, ln.parallelReverse, th.getGroupColor(`parallel-${ln.parallel}`)));
  });

  (spec.angles || []).forEach((ag) => {
    els.push(renderAngleArc(pt(ag.vertex), pt(ag.from), pt(ag.to), ag, bounds, th));
  });

  (spec.rightAngles || []).forEach((ra) => {
    els.push(renderRightAngle(pt(ra.vertex), pt(ra.from), pt(ra.to), ra.size || 8, th.rightAngle));
  });

  (spec.dimensions || []).forEach((dm) => {
    els.push(renderCurvedDim(pt(dm.from), pt(dm.to), dm.label, dm.curveOffset, dm.labelOffset, bounds, th, dm));
  });

  (spec.labels || []).forEach((lb) => {
    const p = pt(lb.point || lb);
    const lx = p.x + (lb.dx || 0);
    const ly = p.y + (lb.dy || 0);
    expandBounds(bounds, lx, ly, 12);
    els.push(renderMathText(lb.text || lb.point, lx, ly, { fontSize: lb.fontSize || 15, italic: true, fill: th.pointText }));
  });

  (spec.texts || []).forEach((t) => {
    expandBounds(bounds, t.x, t.y, 12);
    els.push(renderMathText(t.text, t.x, t.y, { fontSize: t.fontSize || 14, fill: t.fill || th.classifyLabel(t.text) }));
  });

  return wrapSvg(els, bounds, spec);
}

// 그림은 크게, 글자는 작게: 도형을 1.6배로 키우고 글자 크기는 0.65배로 줄인다 (선 굵기는 덜 굵어지게)
function enlargeFigure(svg) {
  const k = 1.6, tk = 0.6, lk = 0.75;
  const n = (v) => String(Math.round(v * 100) / 100);
  return svg
    .replace(/(<svg [^>]*?width=")([\d.]+)(" height=")([\d.]+)"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '"')
    .replace(/font-size="([\d.]+)"/g, (m, v) => `font-size="${n(v * tk)}"`)
    .replace(/stroke-width="([\d.]+)"/g, (m, v) => `stroke-width="${n(v * lk)}"`);
}

function renderFigure(toolName, data) {
  const map = {
    drawPolyhedron,
    drawRevolutionSolid,
    drawRotationProfile,
    drawNet,
    drawCrossSection,
    drawCompositeSolid,
    drawSolidScene
  };
  if (!map[toolName]) {
    throw new Error(`존재하지 않는 입체도형 그림 도구입니다: "${toolName}"`);
  }
  return enlargeFigure(map[toolName](data));
}

module.exports = {
  drawPolyhedron,
  drawRevolutionSolid,
  drawRotationProfile,
  drawNet,
  drawCrossSection,
  drawCompositeSolid,
  drawSolidScene,
  renderFigure
};


// ===== NEW_TOOLS ===== n_h_num05.js
;(function(){const box={exports:{}};(function(module,exports){
/**
 * 중학교 수와 식·도형 규칙 단원 범용 흑백 SVG 생성기 (Q05N)
 *
 * [도구 1] drawAlgebraDiagramQ05N(input)
 * - 정사각형 타일링(squareTiling), 겹쳐 이어 붙인 종이(overlapStrips),
 *   4개의 합동 직사각형과 중앙 정사각형(pinwheelRects), 부채꼴 띠/부채(fanSector)를 흑백 SVG로 그린다.
 * - input JSON 형식:
 *   1) mode === "squareTiling":
 *      {
 *        mode: "squareTiling",
 *        width: number,              // 전체 가로 길이 (> 0)
 *        height: number,             // 전체 세로 길이 (> 0)
 *        squares: [{ x: number, y: number, s: number, label?: string, shade?: boolean }],
 *        dims?: [{ x1: number, y1: number, x2: number, y2: number, label: string, side?: "left"|"right"|"top"|"bottom", bulge?: number, dx?: number, dy?: number }],
 *        targetSize?: number         // SVG 긴 변 목표 크기 (기본 360, 340~420)
 *      }
 *   2) mode === "overlapStrips":
 *      {
 *        mode: "overlapStrips",
 *        side: number,               // 정사각형 한 변 길이 (> 0)
 *        overlap: number,            // 겹치는 길이 (0 < overlap < side)
 *        count?: number,             // 표시할 종이 장수 (기본 5)
 *        sideLabel: string,          // 한 변 치수 문자열 (예: "15 cm")
 *        overlapLabel: string,       // 겹치는 길이 치수 문자열 (예: "4 cm")
 *        ellipsis?: boolean,         // 오른쪽 '...' 표시 여부 (기본 true)
 *        targetSize?: number         // SVG 너비 (기본 390)
 *      }
 *   3) mode === "pinwheelRects":
 *      {
 *        mode: "pinwheelRects",
 *        a: number,                  // 직사각형 긴 변 길이 (> b)
 *        b: number,                  // 직사각형 짧은 변 길이 (> 0)
 *        aLabel: string,             // 긴 변 치수 문자열 (예: "a m")
 *        bLabel: string,             // 짧은 변 치수 문자열 (예: "b m")
 *        centerLabel?: string,       // 중앙 정사각형 이름 (기본 "중앙 홀")
 *        hallLabels?: [string, string, string, string], // [상, 우, 하, 좌] 직사각형 이름
 *        shadeCenter?: boolean,      // 중앙 정사각형 옅은 회색 채움 여부 (기본 true)
 *        targetSize?: number         // SVG 긴 변 목표 크기 (기본 360)
 *      }
 *   4) mode === "fanSector":
 *      {
 *        mode: "fanSector",
 *        angleDeg: number,           // 중심각 크기 (도, 30 <= angleDeg <= 175)
 *        outerR: number,             // 큰 부채꼴 반지름 (> innerR)
 *        innerR: number,             // 작은 부채꼴 반지름 (> 0)
 *        outerLabel: string,         // 큰 반지름 치수 문자열 (예: "21.5 cm")
 *        innerLabel: string,         // 작은 반지름 치수 문자열 (예: "9.5 cm")
 *        angleLabel: string,         // 중심각 문자열 (예: "150°")
 *        ribs?: number,              // 부챗살 개수 (기본 15)
 *        shadeBand?: boolean,        // 바깥 띠 영역 옅은 회색 채움 여부 (기본 true)
 *        targetSize?: number         // SVG 너비 (기본 380)
 *      }
 *
 * 입력 예시 (drawAlgebraDiagramQ05N):
 * {
 *   "mode": "overlapStrips",
 *   "side": 15, "overlap": 4, "count": 5,
 *   "sideLabel": "15 cm", "overlapLabel": "4 cm", "ellipsis": true
 * }
 *
 * [도구 2] drawSolidPatternQ05N(input)
 * - 정육면체 평행 절단 도식(slicedCube)과 쌓기나무/상자 3방향 투영도(blockViews)를 흑백 SVG로 그린다.
 * - input JSON 형식:
 *   1) mode === "slicedCube":
 *      {
 *        mode: "slicedCube",
 *        edgeLabel: string,          // 정육면체 한 모서리 길이 문자열 (예: "6")
 *        leftSlabs?: number,         // '...' 왼쪽 판 개수 (기본 3)
 *        rightSlabs?: number,        // '...' 오른쪽 판 개수 (기본 1)
 *        shade?: boolean,            // 옅은 회색 채움 여부 (기본 true)
 *        targetSize?: number         // SVG 너비 (기본 400)
 *      }
 *   2) mode === "blockViews":
 *      {
 *        mode: "blockViews",
 *        front: number[],            // 앞면 각 열의 높이 배열 (양의 정수)
 *        right: number[],            // 오른쪽 옆면 각 열의 높이 배열 (양의 정수)
 *        topRows: number,            // 윗면 행 수 (>= 1)
 *        topCols: number,            // 윗면 열 수 (>= 1)
 *        labels?: [string, string, string], // 기본 ["[앞]", "[오른쪽 옆]", "[위]"]
 *        shade?: boolean,            // 칸 옅은 회색 채움 여부 (기본 true)
 *        targetSize?: number         // SVG 너비 (기본 400)
 *      }
 *
 * 입력 예시 (drawSolidPatternQ05N):
 * {
 *   "mode": "blockViews",
 *   "front": [1, 1, 4, 1], "right": [3, 1, 4, 2],
 *   "topRows": 4, "topCols": 4, "shade": true
 * }
 */

function escXmlQ05N(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function makeBoundsQ05N() {
  return { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
}

function addPtQ05N(b, x, y) {
  if (!Number.isFinite(x) || !Number.isFinite(y)) return;
  if (x < b.minX) b.minX = x;
  if (x > b.maxX) b.maxX = x;
  if (y < b.minY) b.minY = y;
  if (y > b.maxY) b.maxY = y;
}

function addRectQ05N(b, x1, y1, x2, y2) {
  addPtQ05N(b, x1, y1);
  addPtQ05N(b, x2, y2);
}

function estTextWidthQ05N(str, fontSize) {
  let w = 0;
  for (const ch of String(str)) {
    if (/[가-힣]/.test(ch)) w += fontSize * 0.98;
    else if (/[A-Z]/.test(ch)) w += fontSize * 0.7;
    else if (/[a-z0-9]/.test(ch)) w += fontSize * 0.56;
    else if (ch === " ") w += fontSize * 0.3;
    else w += fontSize * 0.55;
  }
  return Math.max(w, fontSize * 0.6);
}

function formatMathTspansQ05N(str) {
  const s = String(str);
  const parts = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/[a-zA-Z]/.test(ch)) {
      let j = i;
      while (j < s.length && /[a-zA-Z]/.test(s[j])) j++;
      const word = s.slice(i, j);
      if (word === "cm" || word === "mm" || word === "km" || word === "m") {
        parts.push(`<tspan font-style="normal" font-family="Times New Roman, Georgia, serif">${escXmlQ05N(word)}</tspan>`);
      } else {
        parts.push(`<tspan font-style="italic" font-family="Times New Roman, Georgia, serif">${escXmlQ05N(word)}</tspan>`);
      }
      i = j;
    } else {
      let j = i;
      while (j < s.length && !/[a-zA-Z]/.test(s[j])) j++;
      const chunk = s.slice(i, j);
      parts.push(`<tspan font-style="normal">${escXmlQ05N(chunk)}</tspan>`);
      i = j;
    }
  }
  return parts.join("");
}

function renderTextQ05N(b, x, y, text, opts) {
  const o = opts || {};
  const size = o.size || 14;
  const anchor = o.anchor || "middle";
  const font = o.font || "Times New Roman, Noto Serif KR, Georgia, serif";
  const fill = o.fill || "#000000";
  const w = estTextWidthQ05N(text, size);
  const h = size * 1.15;
  let x1 = x - w / 2;
  let x2 = x + w / 2;
  if (anchor === "start") { x1 = x; x2 = x + w; }
  else if (anchor === "end") { x1 = x - w; x2 = x; }
  addRectQ05N(b, x1 - 2, y - h * 0.6, x2 + 2, y + h * 0.5);
  let bg = "";
  if (o.bg) {
    bg = `<rect x="${(x1 - 3).toFixed(1)}" y="${(y - h * 0.56).toFixed(1)}" width="${(w + 6).toFixed(1)}" height="${(h * 1.08).toFixed(1)}" rx="2" fill="#ffffff"/>`;
  }
  const inner = o.raw ? escXmlQ05N(text) : formatMathTspansQ05N(text);
  const styleAttr = o.italic ? ' font-style="italic"' : "";
  return `${bg}<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${size}" font-family="${font}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="central"${styleAttr}>${inner}</text>`;
}

function drawDimArcQ05N(b, x1, y1, x2, y2, label, opts) {
  const o = opts || {};
  const bulge = o.bulge !== undefined ? o.bulge : 18;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return "";
  let nx = -dy / len;
  let ny = dx / len;
  if (o.side === "top" && ny > 0) { nx = -nx; ny = -ny; }
  else if (o.side === "bottom" && ny < 0) { nx = -nx; ny = -ny; }
  else if (o.side === "left" && nx > 0) { nx = -nx; ny = -ny; }
  else if (o.side === "right" && nx < 0) { nx = -nx; ny = -ny; }
  else if (typeof o.side === "number" && o.side < 0) { nx = -nx; ny = -ny; }

  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const cx = mx + nx * bulge;
  const cy = my + ny * bulge;
  const peakX = 0.25 * x1 + 0.5 * cx + 0.25 * x2;
  const peakY = 0.25 * y1 + 0.5 * cy + 0.25 * y2;

  addPtQ05N(b, x1, y1);
  addPtQ05N(b, x2, y2);
  addPtQ05N(b, peakX, peakY);

  const labelOffset = o.labelOffset !== undefined ? o.labelOffset : 12;
  const lx = peakX + nx * labelOffset + (o.dx || 0);
  const ly = peakY + ny * labelOffset + (o.dy || 0);
  const path = `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="#000000" stroke-width="1.1" stroke-dasharray="4,3"/>`;
  const txt = renderTextQ05N(b, lx, ly, label, { size: o.size || 14 });
  return path + txt;
}

function finalizeSvgQ05N(b, body, targetSize, pad) {
  const p = pad !== undefined ? pad : 14;
  const vx = b.minX - p;
  const vy = b.minY - p;
  const vw = Math.max(10, b.maxX - b.minX + 2 * p);
  const vh = Math.max(10, b.maxY - b.minY + 2 * p);
  const longSide = Math.max(vw, vh);
  const target = Math.min(420, Math.max(340, targetSize || 380));
  const scale = target / longSide;
  const outW = Math.round(vw * scale);
  const outH = Math.round(vh * scale);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${outW}" height="${outH}" viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}"><rect x="${vx.toFixed(1)}" y="${vy.toFixed(1)}" width="${vw.toFixed(1)}" height="${vh.toFixed(1)}" fill="#ffffff"/>${body}</svg>`;
}

function drawSquareTilingQ05N(input) {
  if (!(input.width > 0) || !(input.height > 0) || !Array.isArray(input.squares) || input.squares.length === 0) {
    throw new Error("squareTiling requires positive width, height, and non-empty squares array");
  }
  const b = makeBoundsQ05N();
  const scale = 270 / Math.max(input.width, input.height);
  const toX = (x) => x * scale;
  const toY = (y) => (input.height - y) * scale;
  let out = "";

  for (const sq of input.squares) {
    if (!(sq.s > 0)) throw new Error("square size s must be positive");
    const rx = toX(sq.x);
    const ry = toY(sq.y + sq.s);
    const rs = sq.s * scale;
    const fill = sq.shade ? "#e5e5e5" : "#ffffff";
    addRectQ05N(b, rx, ry, rx + rs, ry + rs);
    out += `<rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${rs.toFixed(1)}" height="${rs.toFixed(1)}" fill="${fill}" stroke="#000000" stroke-width="1.3"/>`;
    if (sq.label) {
      out += renderTextQ05N(b, rx + rs / 2, ry + rs / 2, sq.label, { size: 15, raw: true });
    }
  }

  out += `<rect x="0" y="0" width="${(input.width * scale).toFixed(1)}" height="${(input.height * scale).toFixed(1)}" fill="none" stroke="#000000" stroke-width="1.7"/>`;
  addRectQ05N(b, 0, 0, input.width * scale, input.height * scale);

  if (Array.isArray(input.dims)) {
    for (const d of input.dims) {
      out += drawDimArcQ05N(
        b, toX(d.x1), toY(d.y1), toX(d.x2), toY(d.y2), d.label,
        { side: d.side || "left", bulge: d.bulge || 16, dx: d.dx || 0, dy: d.dy || 0, labelOffset: d.labelOffset !== undefined ? d.labelOffset : 12 }
      );
    }
  }
  return finalizeSvgQ05N(b, out, input.targetSize || 360, 14);
}

function drawOverlapStripsQ05N(input) {
  const side = Number(input.side);
  const overlap = Number(input.overlap);
  const count = input.count || 5;
  if (!(side > 0) || !(overlap > 0) || !(overlap < side) || count < 2) {
    throw new Error("overlapStrips requires 0 < overlap < side and count >= 2");
  }
  const b = makeBoundsQ05N();
  const totalLen = count * side - (count - 1) * overlap;
  const scale = 310 / totalLen;
  const h = side * scale;
  const sw = side * scale;
  const ow = overlap * scale;
  const step = (side - overlap) * scale;
  const totalW = totalLen * scale;

  let out = "";
  out += `<rect x="0" y="0" width="${totalW.toFixed(1)}" height="${h.toFixed(1)}" fill="#ffffff" stroke="none"/>`;
  for (let i = 1; i < count; i++) {
    const ox = i * step;
    out += `<rect x="${ox.toFixed(1)}" y="0" width="${ow.toFixed(1)}" height="${h.toFixed(1)}" fill="#dcdcdc" stroke="none"/>`;
  }
  for (let i = 1; i < count; i++) {
    const lx = i * step;
    const rx = (i - 1) * step + sw;
    out += `<line x1="${lx.toFixed(1)}" y1="0" x2="${lx.toFixed(1)}" y2="${h.toFixed(1)}" stroke="#000000" stroke-width="1.3"/>`;
    out += `<line x1="${rx.toFixed(1)}" y1="0" x2="${rx.toFixed(1)}" y2="${h.toFixed(1)}" stroke="#000000" stroke-width="1.2" stroke-dasharray="4,3"/>`;
  }
  out += `<rect x="0" y="0" width="${totalW.toFixed(1)}" height="${h.toFixed(1)}" fill="none" stroke="#000000" stroke-width="1.6"/>`;
  addRectQ05N(b, 0, 0, totalW, h);

  out += drawDimArcQ05N(b, step, 0, sw, 0, input.overlapLabel || String(overlap), { side: "top", bulge: 14, labelOffset: 11 });
  out += drawDimArcQ05N(b, 0, h, sw, h, input.sideLabel || String(side), { side: "bottom", bulge: 16, labelOffset: 12 });

  if (input.ellipsis !== false) {
    const ex = totalW + 18;
    const ey = h / 2;
    out += `<circle cx="${(ex - 6).toFixed(1)}" cy="${ey.toFixed(1)}" r="1.5" fill="#000000"/>`;
    out += `<circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="1.5" fill="#000000"/>`;
    out += `<circle cx="${(ex + 6).toFixed(1)}" cy="${ey.toFixed(1)}" r="1.5" fill="#000000"/>`;
    addPtQ05N(b, ex + 10, ey);
  }
  return finalizeSvgQ05N(b, out, input.targetSize || 390, 14);
}

function drawPinwheelRectsQ05N(input) {
  const a = Number(input.a);
  const bb = Number(input.b);
  if (!(a > bb) || !(bb > 0)) {
    throw new Error("pinwheelRects requires a > b > 0");
  }
  const b = makeBoundsQ05N();
  const S = a + bb;
  const scale = 250 / S;
  const A = a * scale;
  const B = bb * scale;
  const C = (a - bb) * scale;
  const halls = input.hallLabels || ["제1전시실", "제2전시실", "제3전시실", "제4전시실"];
  const centerLabel = input.centerLabel || "중앙 홀";
  const shadeCenter = input.shadeCenter !== false;

  let out = "";
  out += `<rect x="0" y="0" width="${(A + B).toFixed(1)}" height="${(A + B).toFixed(1)}" fill="#ffffff" stroke="none"/>`;
  out += `<rect x="${B.toFixed(1)}" y="${B.toFixed(1)}" width="${C.toFixed(1)}" height="${C.toFixed(1)}" fill="${shadeCenter ? "#e5e5e5" : "#ffffff"}" stroke="#000000" stroke-width="1.3"/>`;

  out += `<line x1="0" y1="${B.toFixed(1)}" x2="${A.toFixed(1)}" y2="${B.toFixed(1)}" stroke="#000000" stroke-width="1.3"/>`;
  out += `<line x1="${A.toFixed(1)}" y1="0" x2="${A.toFixed(1)}" y2="${A.toFixed(1)}" stroke="#000000" stroke-width="1.3"/>`;
  out += `<line x1="${B.toFixed(1)}" y1="${A.toFixed(1)}" x2="${(A + B).toFixed(1)}" y2="${A.toFixed(1)}" stroke="#000000" stroke-width="1.3"/>`;
  out += `<line x1="${B.toFixed(1)}" y1="${B.toFixed(1)}" x2="${B.toFixed(1)}" y2="${(A + B).toFixed(1)}" stroke="#000000" stroke-width="1.3"/>`;
  out += `<rect x="0" y="0" width="${(A + B).toFixed(1)}" height="${(A + B).toFixed(1)}" fill="none" stroke="#000000" stroke-width="1.7"/>`;
  addRectQ05N(b, 0, 0, A + B, A + B);

  out += renderTextQ05N(b, A / 2, B / 2, halls[0], { size: 14, raw: true, font: "Noto Sans KR, Malgun Gothic, sans-serif" });
  out += renderTextQ05N(b, B + A / 2, A + B / 2, halls[2], { size: 14, raw: true, font: "Noto Sans KR, Malgun Gothic, sans-serif" });
  out += renderTextQ05N(b, B + C / 2, B + C / 2, centerLabel, { size: 14, raw: true, font: "Noto Sans KR, Malgun Gothic, sans-serif" });

  function drawVerticalKorean(cx, cy, str, maxH) {
    const chars = Array.from(str);
    const step = Math.min(20, (maxH - 16) / Math.max(1, chars.length));
    const startY = cy - ((chars.length - 1) * step) / 2;
    let res = "";
    for (let i = 0; i < chars.length; i++) {
      res += renderTextQ05N(b, cx, startY + i * step, chars[i], { size: 13.5, raw: true, font: "Noto Sans KR, Malgun Gothic, sans-serif" });
    }
    return res;
  }
  out += drawVerticalKorean(A + B / 2, A / 2, halls[1], A);
  out += drawVerticalKorean(B / 2, B + A / 2, halls[3], A);

  out += drawDimArcQ05N(b, 0, 0, A, 0, input.aLabel || "a m", { side: "top", bulge: 20, labelOffset: 12 });
  out += drawDimArcQ05N(b, 0, 0, 0, B, input.bLabel || "b m", { side: "left", bulge: 18, labelOffset: 18 });

  return finalizeSvgQ05N(b, out, input.targetSize || 360, 14);
}

function drawFanSectorQ05N(input) {
  const deg = Number(input.angleDeg);
  const outerR = Number(input.outerR);
  const innerR = Number(input.innerR);
  if (!(deg >= 30 && deg <= 175) || !(outerR > innerR) || !(innerR > 0)) {
    throw new Error("fanSector requires 30 <= angleDeg <= 175 and outerR > innerR > 0");
  }
  const b = makeBoundsQ05N();
  const R = 155;
  const r = R * (innerR / outerR);
  const halfRad = (deg * Math.PI) / 360;
  const leftAng = Math.PI / 2 + halfRad;
  const rightAng = Math.PI / 2 - halfRad;

  const pt = (rad, ang) => [rad * Math.cos(ang), -rad * Math.sin(ang)];
  const [olx, oly] = pt(R, leftAng);
  const [orx, ory] = pt(R, rightAng);
  const [ilx, ily] = pt(r, leftAng);
  const [irx, iry] = pt(r, rightAng);

  let out = "";
  const largeArc = deg > 180 ? 1 : 0;
  const bandPath = `M ${olx.toFixed(1)} ${oly.toFixed(1)} A ${R.toFixed(1)} ${R.toFixed(1)} 0 ${largeArc} 1 ${orx.toFixed(1)} ${ory.toFixed(1)} L ${irx.toFixed(1)} ${iry.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${largeArc} 0 ${ilx.toFixed(1)} ${ily.toFixed(1)} Z`;
  out += `<path d="${bandPath}" fill="${input.shadeBand === false ? "#ffffff" : "#e5e5e5"}" stroke="none"/>`;

  const ribs = input.ribs || 15;
  for (let i = 1; i < ribs; i++) {
    const ang = rightAng + (i / ribs) * (leftAng - rightAng);
    const [x1, y1] = pt(r * 0.22, ang);
    const [x2, y2] = pt(r, ang);
    const [x3, y3] = pt(R, ang);
    out += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#888888" stroke-width="0.7"/>`;
    out += `<line x1="${x2.toFixed(1)}" y1="${y2.toFixed(1)}" x2="${x3.toFixed(1)}" y2="${y3.toFixed(1)}" stroke="#999999" stroke-width="0.75"/>`;
  }

  out += `<path d="M ${olx.toFixed(1)} ${oly.toFixed(1)} A ${R.toFixed(1)} ${R.toFixed(1)} 0 ${largeArc} 1 ${orx.toFixed(1)} ${ory.toFixed(1)}" fill="none" stroke="#000000" stroke-width="1.6"/>`;
  out += `<path d="M ${ilx.toFixed(1)} ${ily.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${largeArc} 1 ${irx.toFixed(1)} ${iry.toFixed(1)}" fill="none" stroke="#000000" stroke-width="1.5"/>`;
  out += `<line x1="0" y1="0" x2="${olx.toFixed(1)}" y2="${oly.toFixed(1)}" stroke="#000000" stroke-width="1.6"/>`;
  out += `<line x1="0" y1="0" x2="${orx.toFixed(1)}" y2="${ory.toFixed(1)}" stroke="#000000" stroke-width="1.6"/>`;
  out += `<circle cx="0" cy="0" r="2.5" fill="#000000"/>`;

  addPtQ05N(b, 0, 0);
  addPtQ05N(b, 0, -R);
  addPtQ05N(b, olx, oly);
  addPtQ05N(b, orx, ory);

  const angY = -Math.max(22, r * 0.52);
  out += renderTextQ05N(b, 0, angY, input.angleLabel || `${deg}°`, { size: 14, bg: true });

  out += drawDimArcQ05N(b, ilx, ily, 0, 0, input.innerLabel || String(innerR), { side: "bottom", bulge: 16, labelOffset: 14, dx: -10 });
  out += drawDimArcQ05N(b, 0, 0, orx, ory, input.outerLabel || String(outerR), { side: "bottom", bulge: 24, labelOffset: 14, dx: 14 });

  return finalizeSvgQ05N(b, out, input.targetSize || 380, 14);
}

function drawSlicedCubeQ05N(input) {
  const b = makeBoundsQ05N();
  const s = 92;
  const ox = 34;
  const oy = -34;
  const fill = input.shade === false ? "#ffffff" : "#ebebeb";
  const sideFill = input.shade === false ? "#ffffff" : "#dcdcdc";

  function drawPrism(x0, y0, w, h) {
    const p = [
      [x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h],
      [x0 + ox, y0 + oy], [x0 + w + ox, y0 + oy], [x0 + w + ox, y0 + h + oy], [x0 + ox, y0 + h + oy]
    ];
    for (const [px, py] of p) addPtQ05N(b, px, py);
    let res = "";
    res += `<polygon points="${p[0]} ${p[1]} ${p[5]} ${p[4]}" fill="${fill}" stroke="none"/>`;
    res += `<polygon points="${p[1]} ${p[2]} ${p[6]} ${p[5]}" fill="${sideFill}" stroke="none"/>`;
    res += `<polygon points="${p[0]} ${p[1]} ${p[2]} ${p[3]}" fill="${fill}" stroke="none"/>`;
    const dashed = [[4, 7], [7, 3], [7, 6]];
    for (const [i, j] of dashed) {
      res += `<line x1="${p[i][0].toFixed(1)}" y1="${p[i][1].toFixed(1)}" x2="${p[j][0].toFixed(1)}" y2="${p[j][1].toFixed(1)}" stroke="#000000" stroke-width="1.1" stroke-dasharray="4,3"/>`;
    }
    const solid = [[0,1],[1,2],[2,3],[3,0],[0,4],[1,5],[2,6],[4,5],[5,6]];
    for (const [i, j] of solid) {
      res += `<line x1="${p[i][0].toFixed(1)}" y1="${p[i][1].toFixed(1)}" x2="${p[j][0].toFixed(1)}" y2="${p[j][1].toFixed(1)}" stroke="#000000" stroke-width="1.4"/>`;
    }
    return res;
  }

  let out = "";
  out += drawPrism(0, 0, s, s);
  out += drawDimArcQ05N(b, 0, 0, 0, s, input.edgeLabel || "5", { side: "left", bulge: 20, labelOffset: 12 });

  const ax1 = s + ox + 14;
  const ax2 = ax1 + 22;
  const ay = s / 2 + oy / 2;
  out += `<polygon points="${ax1},${ay - 4} ${ax2 - 8},${ay - 4} ${ax2 - 8},${ay - 8} ${ax2},${ay} ${ax2 - 8},${ay + 8} ${ax2 - 8},${ay + 4} ${ax1},${ay + 4}" fill="#777777" stroke="none"/>`;

  const slabW = 14;
  const slabGap = 11;
  const leftSlabs = input.leftSlabs || 3;
  const rightSlabs = input.rightSlabs || 1;
  let curX = ax2 + 16;
  for (let i = 0; i < leftSlabs; i++) {
    out += drawPrism(curX, 0, slabW, s);
    curX += slabW + slabGap;
  }

  const dotX = curX + ox * 0.55;
  const dotY = s * 0.45;
  out += `<circle cx="${(dotX - 7).toFixed(1)}" cy="${dotY.toFixed(1)}" r="1.8" fill="#000000"/>`;
  out += `<circle cx="${dotX.toFixed(1)}" cy="${dotY.toFixed(1)}" r="1.8" fill="#000000"/>`;
  out += `<circle cx="${(dotX + 7).toFixed(1)}" cy="${dotY.toFixed(1)}" r="1.8" fill="#000000"/>`;

  curX = curX + ox + 18;
  for (let i = 0; i < rightSlabs; i++) {
    out += drawPrism(curX, 0, slabW, s);
    curX += slabW + slabGap;
  }

  return finalizeSvgQ05N(b, out, input.targetSize || 400, 14);
}

function drawBlockViewsQ05N(input) {
  if (!Array.isArray(input.front) || !Array.isArray(input.right) || !(input.topRows >= 1) || !(input.topCols >= 1)) {
    throw new Error("blockViews requires front[], right[], topRows >= 1, topCols >= 1");
  }
  const b = makeBoundsQ05N();
  const labels = input.labels || ["[앞]", "[오른쪽 옆]", "[위]"];
  const fill = input.shade === false ? "#ffffff" : "#e5e5e5";

  const w1 = input.front.length;
  const w2 = input.right.length;
  const w3 = input.topCols;
  const maxH = Math.max(...input.front, ...input.right, input.topRows);
  const totalCols = w1 + w2 + w3;
  const cell = Math.min(26, Math.max(16, Math.floor(310 / totalCols)));
  const gap = 26;
  const baseY = maxH * cell;

  let out = "";

  function drawGridCols(x0, heights, labelText) {
    for (let c = 0; c < heights.length; c++) {
      const h = heights[c];
      for (let r = 0; r < h; r++) {
        const rx = x0 + c * cell;
        const ry = baseY - (r + 1) * cell;
        addRectQ05N(b, rx, ry, rx + cell, ry + cell);
        out += `<rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${cell}" height="${cell}" fill="${fill}" stroke="#000000" stroke-width="1.3"/>`;
      }
    }
    const cx = x0 + (heights.length * cell) / 2;
    out += renderTextQ05N(b, cx, baseY + 18, labelText, { size: 13.5, raw: true, font: "Noto Sans KR, Malgun Gothic, sans-serif" });
  }

  const x1 = 0;
  drawGridCols(x1, input.front, labels[0]);

  const x2 = x1 + w1 * cell + gap;
  drawGridCols(x2, input.right, labels[1]);

  const x3 = x2 + w2 * cell + gap;
  const topHeights = Array(w3).fill(input.topRows);
  drawGridCols(x3, topHeights, labels[2]);

  return finalizeSvgQ05N(b, out, input.targetSize || 400, 14);
}

const NEW_TOOLS = {
  drawAlgebraDiagramQ05N: function (input) {
    if (!input || typeof input !== "object") throw new Error("drawAlgebraDiagramQ05N requires input object");
    if (input.mode === "squareTiling") return drawSquareTilingQ05N(input);
    if (input.mode === "overlapStrips") return drawOverlapStripsQ05N(input);
    if (input.mode === "pinwheelRects") return drawPinwheelRectsQ05N(input);
    if (input.mode === "fanSector") return drawFanSectorQ05N(input);
    throw new Error("Unknown mode for drawAlgebraDiagramQ05N: " + input.mode);
  },
  drawSolidPatternQ05N: function (input) {
    if (!input || typeof input !== "object") throw new Error("drawSolidPatternQ05N requires input object");
    if (input.mode === "slicedCube") return drawSlicedCubeQ05N(input);
    if (input.mode === "blockViews") return drawBlockViewsQ05N(input);
    throw new Error("Unknown mode for drawSolidPatternQ05N: " + input.mode);
  }
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


// ===== NEW_TOOLS ===== n_h_poly44.js
;(function(){const box={exports:{}};(function(module,exports){
/**
 * 중학교 평면도형(종이 테이프 접기) 및 닮음 활용(축도·거울 높이 측정) 흑백 SVG 생성기 (P44N)
 *
 * [도구 1] drawFoldedTapeP44N(input)
 * - 폭이 일정한 종이 테이프를 한 직선(접는 선)을 따라 접었을 때의 평행선·각도 장면을 정확한 기하 작도로 그린다.
 * - 양 끝 물결 절단면, 접히기 전 점선 테이프, 옅은 회색 음영, 접힌 부분의 점선 경계선,
 *   그리고 세 각(주어진 외각/동측내각, 접힌 각 x, 내부 꼭지각 y)의 호와 글자를 겹침 없이 배치한다.
 *
 * input JSON 형식 (drawFoldedTapeP44N):
 * {
 *   foldAngleDeg: number,            // 접는 선이 아랫변과 이루는 예각 (도, 20 <= foldAngleDeg <= 75)
 *   givenLabel: string,              // 접는 선과 오른쪽 윗변 점선이 이루는 둔각 글자 (예: "125°")
 *   xLabel?: string,                 // 접는 선과 오른쪽 아랫변 점선이 이루는 예각 글자 (기본 "x")
 *   yLabel?: string,                 // 접힌 테이프와 윗변이 이루는 삼각형 내부 각 글자 (기본 "y")
 *   tapeHeight?: number,             // 테이프 폭 (기본 74)
 *   targetWidth?: number,            // SVG 목표 너비 (기본 380, 범위 340~420)
 *   labelOffsets?: {
 *     given?: { dx?: number, dy?: number },
 *     x?: { dx?: number, dy?: number },
 *     y?: { dx?: number, dy?: number }
 *   }
 * }
 *
 * 입력 예시 (drawFoldedTapeP44N):
 * {
 *   "foldAngleDeg": 55,
 *   "givenLabel": "125°",
 *   "xLabel": "x",
 *   "yLabel": "y"
 * }
 *
 * [도구 2] drawHeightMeasureP44N(input)
 * - 닮음을 이용한 실생활 높이·거리 측정 장면(축도 나무 높이 측정 / 거울 반사 건물·시계탑 높이 측정)을
 *   정확한 닮음비 좌표로 그리는 범용 흑백 SVG 생성기.
 *
 * input JSON 형식 (drawHeightMeasureP44N):
 * 1) mode === "scaleTree":
 * {
 *   mode: "scaleTree",
 *   eyeHeight: number,               // 관측자 눈높이 (> 0)
 *   distance: number,                // 관측자에서 나무까지의 거리 (> 0)
 *   scaleBase: number,               // 축도 직각삼각형 밑변 길이 (> 0)
 *   scaleHeight: number,             // 축도 직각삼각형 높이 (> 0)
 *   eyeHeightLabel: string,          // 눈높이 치수 글자 (예: "1.5 m")
 *   distanceLabel: string,           // 거리 치수 글자 (예: "6 m")
 *   scaleBaseLabel: string,          // 축도 밑변 치수 글자 (예: "3 cm")
 *   scaleHeightLabel: string,        // 축도 높이 치수 글자 (예: "1.2 cm")
 *   labels?: { A?: string, B?: string, C?: string, Ap?: string, Bp?: string, Cp?: string },
 *   targetWidth?: number             // SVG 목표 너비 (기본 400, 범위 340~420)
 * }
 *
 * 2) mode === "mirror":
 * {
 *   mode: "mirror",
 *   objectType: "building" | "clockTower", // 측정 대상 물체 종류
 *   personSide: "left" | "right",          // 관측자 위치 ("left" 또는 "right")
 *   eyeHeight: number,                     // 관측자 눈높이 (> 0)
 *   personDist: number,                    // 관측자와 거울 사이 거리 (> 0)
 *   objectDist: number,                    // 물체와 거울 사이 거리 (> 0)
 *   eyeHeightLabel?: string,               // 눈높이 치수 글자 (선택)
 *   personDistLabel?: string,              // 관측자-거울 거리 치수 글자 (선택)
 *   objectDistLabel?: string,              // 물체-거울 거리 치수 글자 (선택)
 *   objectHeightLabel?: string,            // 물체 높이 치수 글자 (선택)
 *   mirrorLabel?: string,                  // 거울 이름표 (기본 "거울")
 *   vertexLabels?: { objTop?: string, objBase?: string, mirror?: string, eye?: string, feet?: string },
 *   showRightAngles?: boolean,             // 직각 표시 여부 (기본 true)
 *   targetWidth?: number                   // SVG 목표 너비 (기본 390, 범위 340~420)
 * }
 *
 * 입력 예시 (drawHeightMeasureP44N):
 * {
 *   "mode": "mirror",
 *   "objectType": "clockTower",
 *   "personSide": "right",
 *   "eyeHeight": 1.5,
 *   "personDist": 2.4,
 *   "objectDist": 12,
 *   "eyeHeightLabel": "1.5 m",
 *   "personDistLabel": "2.4 m",
 *   "objectHeightLabel": "7.5 m",
 *   "mirrorLabel": "거울",
 *   "vertexLabels": { "objTop": "A", "objBase": "B", "mirror": "C", "eye": "D", "feet": "E" },
 *   "showRightAngles": true
 * }
 */

function escXmlP44N(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtP44N(n) {
  return Number(n.toFixed(2));
}

function createBBoxTrackerP44N() {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  return {
    addPoint(x, y) {
      if (!Number.isFinite(x) || !Number.isFinite(y)) return;
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    },
    addRect(x, y, w, h) {
      this.addPoint(x, y);
      this.addPoint(x + w, y + h);
    },
    getBox(pad) {
      const p = pad == null ? 14 : pad;
      return {
        x: minX - p,
        y: minY - p,
        w: Math.max(10, maxX - minX + 2 * p),
        h: Math.max(10, maxY - minY + 2 * p)
      };
    }
  };
}

function estimateTextSizeP44N(text, fontSize) {
  const s = String(text || '');
  let w = 0;
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i);
    if (code >= 0xAC00 && code <= 0xD7A3) w += fontSize * 0.95;
    else if (s[i] === ' ') w += fontSize * 0.35;
    else if (s[i] === "'" || s[i] === '°' || s[i] === '.') w += fontSize * 0.38;
    else w += fontSize * 0.62;
  }
  return { w: Math.max(fontSize * 0.6, w), h: fontSize * 1.05 };
}

function segIntersectsRectP44N(x1, y1, x2, y2, rx, ry, rw, rh) {
  const xMin = rx, xMax = rx + rw, yMin = ry, yMax = ry + rh;
  if (Math.max(x1, x2) < xMin || Math.min(x1, x2) > xMax ||
      Math.max(y1, y2) < yMin || Math.min(y1, y2) > yMax) {
    return false;
  }
  if (x1 >= xMin && x1 <= xMax && y1 >= yMin && y1 <= yMax) return true;
  if (x2 >= xMin && x2 <= xMax && y2 >= yMin && y2 <= yMax) return true;
  const edges = [
    [xMin, yMin, xMax, yMin],
    [xMax, yMin, xMax, yMax],
    [xMax, yMax, xMin, yMax],
    [xMin, yMax, xMin, yMin]
  ];
  function ccw(ax, ay, bx, by, cx, cy) {
    return (cy - ay) * (bx - ax) > (by - ay) * (cx - ax);
  }
  function inter(ax, ay, bx, by, cx, cy, dx, dy) {
    return (ccw(ax, ay, cx, cy, dx, dy) !== ccw(bx, by, cx, cy, dx, dy)) &&
           (ccw(ax, ay, bx, by, cx, cy) !== ccw(ax, ay, bx, by, dx, dy));
  }
  for (let i = 0; i < edges.length; i++) {
    const e = edges[i];
    if (inter(x1, y1, x2, y2, e[0], e[1], e[2], e[3])) return true;
  }
  return false;
}

function rectIntersectsRectP44N(a, b) {
  return !(a.x + a.w < b.x || b.x + b.w < a.x || a.y + a.h < b.y || b.y + b.h < a.y);
}

function placeLabelSafeP44N(candidates, text, fontSize, segments, placedBoxes) {
  const sz = estimateTextSizeP44N(text, fontSize);
  let best = candidates[0];
  let bestScore = Infinity;
  for (let i = 0; i < candidates.length; i++) {
    const c = candidates[i];
    const box = { x: c.x - sz.w / 2 - 2, y: c.y - sz.h / 2 - 2, w: sz.w + 4, h: sz.h + 4 };
    let score = i * 0.25;
    for (let j = 0; j < segments.length; j++) {
      const s = segments[j];
      if (segIntersectsRectP44N(s[0], s[1], s[2], s[3], box.x, box.y, box.w, box.h)) {
        score += 100;
      }
    }
    for (let j = 0; j < placedBoxes.length; j++) {
      if (rectIntersectsRectP44N(box, placedBoxes[j])) {
        score += 120;
      }
    }
    if (score < bestScore) {
      bestScore = score;
      best = c;
      if (score < 1) break;
    }
  }
  const finalBox = { x: best.x - sz.w / 2 - 2, y: best.y - sz.h / 2 - 2, w: sz.w + 4, h: sz.h + 4 };
  placedBoxes.push(finalBox);
  return { x: best.x, y: best.y, box: finalBox };
}

function renderTextP44N(x, y, text, opts) {
  const o = opts || {};
  const fontSize = o.fontSize || 13.5;
  const italic = !!o.italic;
  const family = o.family || (italic ? 'Georgia, "Times New Roman", serif' : 'Georgia, "Noto Serif KR", serif');
  const styleAttr = italic ? ' font-style="italic"' : '';
  const anchor = o.anchor || 'middle';
  return `<text x="${fmtP44N(x)}" y="${fmtP44N(y)}" font-family='${family}' font-size="${fontSize}"${styleAttr} fill="#111" text-anchor="${anchor}" dominant-baseline="central">${escXmlP44N(text)}</text>`;
}

function makeWavyPathP44N(x1, y1, x2, y2, amp, waves) {
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const nx = -dy / len, ny = dx / len;
  const n = waves || 3;
  let d = `M ${fmtP44N(x1)} ${fmtP44N(y1)}`;
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 0.5) / n, t2 = (i + 1) / n;
    const sign = (i % 2 === 0) ? 1 : -1;
    const cx = x1 + dx * t1 + nx * amp * sign;
    const cy = y1 + dy * t1 + ny * amp * sign;
    const ex = x1 + dx * t2;
    const ey = y1 + dy * t2;
    d += ` Q ${fmtP44N(cx)} ${fmtP44N(cy)} ${fmtP44N(ex)} ${fmtP44N(ey)}`;
  }
  return d;
}

function drawDashedDimArcP44N(x1, y1, x2, y2, bulge, label, fontSize, tracker, placedBoxes, segments, labelOffset) {
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1e-3) return '';
  const nx = -dy / len, ny = dx / len;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const cx = mx + nx * bulge * 2;
  const cy = my + ny * bulge * 2;
  const apexX = mx + nx * bulge;
  const apexY = my + ny * bulge;

  tracker.addPoint(x1, y1);
  tracker.addPoint(x2, y2);
  tracker.addPoint(apexX, apexY);

  let out = `<path d="M ${fmtP44N(x1)} ${fmtP44N(y1)} Q ${fmtP44N(cx)} ${fmtP44N(cy)} ${fmtP44N(x2)} ${fmtP44N(y2)}" fill="none" stroke="#222" stroke-width="1.15" stroke-dasharray="4,3"/>`;
  if (label) {
    const sz = estimateTextSizeP44N(label, fontSize);
    const offX = (labelOffset && labelOffset.dx) || 0;
    const offY = (labelOffset && labelOffset.dy) || 0;
    const lx = apexX + offX;
    const ly = apexY + offY;
    const padX = 4, padY = 2;
    out += `<rect x="${fmtP44N(lx - sz.w / 2 - padX)}" y="${fmtP44N(ly - sz.h / 2 - padY)}" width="${fmtP44N(sz.w + 2 * padX)}" height="${fmtP44N(sz.h + 2 * padY)}" fill="#fff"/>`;
    out += renderTextP44N(lx, ly, label, { fontSize, italic: /^[a-zA-Z]$/.test(label.trim()) });
    tracker.addRect(lx - sz.w / 2 - padX, ly - sz.h / 2 - padY, sz.w + 2 * padX, sz.h + 2 * padY);
    placedBoxes.push({ x: lx - sz.w / 2 - padX, y: ly - sz.h / 2 - padY, w: sz.w + 2 * padX, h: sz.h + 2 * padY });
  }
  return out;
}

function drawPersonIconP44N(feetX, groundY, eyeY, facingRight) {
  const totalH = groundY - eyeY;
  const headR = Math.max(4.5, Math.min(9.5, totalH * 0.105));
  const headCy = eyeY + headR * 0.15;
  const dir = facingRight ? 1 : -1;
  const bodyX = feetX - dir * headR * 0.55;
  const neckY = headCy + headR;
  const shoulderY = neckY + totalH * 0.04;
  const hipY = groundY - totalH * 0.42;
  const parts = [];
  // Head
  parts.push(`<circle cx="${fmtP44N(bodyX)}" cy="${fmtP44N(headCy)}" r="${fmtP44N(headR)}" fill="#f2f2f2" stroke="#111" stroke-width="1.2"/>`);
  // Hair cap
  parts.push(`<path d="M ${fmtP44N(bodyX - headR * 0.9)} ${fmtP44N(headCy - headR * 0.2)} A ${fmtP44N(headR)} ${fmtP44N(headR)} 0 0 1 ${fmtP44N(bodyX + headR * 0.85)} ${fmtP44N(headCy - headR * 0.35)}" fill="none" stroke="#111" stroke-width="1.8"/>`);
  // Eye dot
  parts.push(`<circle cx="${fmtP44N(bodyX + dir * headR * 0.52)}" cy="${fmtP44N(eyeY)}" r="1.1" fill="#111"/>`);
  // Torso
  const torsoW = headR * 1.15;
  parts.push(`<rect x="${fmtP44N(bodyX - torsoW / 2)}" y="${fmtP44N(shoulderY)}" width="${fmtP44N(torsoW)}" height="${fmtP44N(hipY - shoulderY)}" rx="3" fill="#e6e6e6" stroke="#111" stroke-width="1.2"/>`);
  // Legs
  parts.push(`<line x1="${fmtP44N(bodyX - torsoW * 0.22)}" y1="${fmtP44N(hipY)}" x2="${fmtP44N(bodyX - torsoW * 0.26)}" y2="${fmtP44N(groundY)}" stroke="#111" stroke-width="1.5"/>`);
  parts.push(`<line x1="${fmtP44N(bodyX + torsoW * 0.22)}" y1="${fmtP44N(hipY)}" x2="${fmtP44N(bodyX + torsoW * 0.26)}" y2="${fmtP44N(groundY)}" stroke="#111" stroke-width="1.5"/>`);
  return {
    svg: parts.join(''),
    minX: bodyX - headR - 4,
    maxX: bodyX + headR + 4,
    minY: headCy - headR - 2
  };
}

function drawRightAngleMarkP44N(vx, vy, p1x, p1y, p2x, p2y, size) {
  const s = size || 8;
  const l1 = Math.hypot(p1x - vx, p1y - vy);
  const l2 = Math.hypot(p2x - vx, p2y - vy);
  if (l1 < 1e-3 || l2 < 1e-3) return '';
  const u1x = (p1x - vx) / l1, u1y = (p1y - vy) / l1;
  const u2x = (p2x - vx) / l2, u2y = (p2y - vy) / l2;
  const a1x = vx + u1x * s, a1y = vy + u1y * s;
  const a2x = vx + u2x * s, a2y = vy + u2y * s;
  const cx = a1x + u2x * s, cy = a1y + u2y * s;
  return `<polyline points="${fmtP44N(a1x)},${fmtP44N(a1y)} ${fmtP44N(cx)},${fmtP44N(cy)} ${fmtP44N(a2x)},${fmtP44N(a2y)}" fill="none" stroke="#111" stroke-width="1.15"/>`;
}

const NEW_TOOLS = {
  drawFoldedTapeP44N: function (input) {
    if (!input || typeof input !== 'object') {
      throw new Error('drawFoldedTapeP44N: input object is required');
    }
    const thetaDeg = Number(input.foldAngleDeg);
    if (!Number.isFinite(thetaDeg) || thetaDeg < 20 || thetaDeg > 75) {
      throw new Error('drawFoldedTapeP44N: foldAngleDeg must be between 20 and 75');
    }
    const givenLabel = input.givenLabel != null ? String(input.givenLabel) : `${180 - thetaDeg}°`;
    const xLabel = input.xLabel != null ? String(input.xLabel) : 'x';
    const yLabel = input.yLabel != null ? String(input.yLabel) : 'y';
    const h = Number(input.tapeHeight) || 74;
    const targetWidth = Math.max(340, Math.min(420, Number(input.targetWidth) || 380));
    const offsets = input.labelOffsets || {};

    const rad = (thetaDeg * Math.PI) / 180;
    const rad2 = 2 * rad;

    // Math coordinates (y up), then convert to SVG (y down)
    const P = { x: 0, y: 0 };
    const Q = { x: h / Math.tan(rad), y: h };
    const ux = Math.cos(rad2), uy = Math.sin(rad2);
    const Rx = Math.abs(Math.cos(rad2)) < 1e-6 ? 0 : h / Math.tan(rad2);
    const R = { x: Rx, y: h };

    const xLeft = Math.min(P.x, R.x) - 96;
    const xRight = Math.max(P.x, Q.x) + 108;

    const qProj = (Q.x - P.x) * ux + (Q.y - P.y) * uy;
    const rDist = h / Math.sin(rad2);
    const Ltop = Math.max(rDist, qProj) + 74;

    const F1 = { x: P.x + Ltop * ux, y: P.y + Ltop * uy };
    const F2 = { x: Q.x + (Ltop - qProj) * ux, y: Q.y + (Ltop - qProj) * uy };

    function toSvg(pt) {
      return { x: pt.x, y: -pt.y };
    }
    const sP = toSvg(P), sQ = toSvg(Q), sR = toSvg(R);
    const sF1 = toSvg(F1), sF2 = toSvg(F2);
    const sLT = { x: xLeft, y: -h }, sLB = { x: xLeft, y: 0 };
    const sRT = { x: xRight, y: -h }, sRB = { x: xRight, y: 0 };

    const tracker = createBBoxTrackerP44N();
    [sP, sQ, sR, sF1, sF2, sLT, sLB, sRT, sRB].forEach(p => tracker.addPoint(p.x, p.y));

    const segments = [
      [sLT.x, sLT.y, sR.x, sR.y],
      [sLB.x, sLB.y, sP.x, sP.y],
      [sP.x, sP.y, sQ.x, sQ.y],
      [sP.x, sP.y, sF1.x, sF1.y],
      [sQ.x, sQ.y, sF2.x, sF2.y],
      [sQ.x, sQ.y, sRT.x, sRT.y],
      [sP.x, sP.y, sRB.x, sRB.y],
      [sR.x, sR.y, sQ.x, sQ.y]
    ];
    const placedBoxes = [];

    const leftWave = makeWavyPathP44N(sLT.x, sLT.y, sLB.x, sLB.y, 6, 3);
    const rightWave = makeWavyPathP44N(sRT.x, sRT.y, sRB.x, sRB.y, 6, 3);
    const topWave = makeWavyPathP44N(sF1.x, sF1.y, sF2.x, sF2.y, 6, 3);

    const els = [];
    // Left horizontal tape (shaded light gray)
    const leftTapePath = `${leftWave} L ${fmtP44N(sP.x)} ${fmtP44N(sP.y)} L ${fmtP44N(sR.x)} ${fmtP44N(sR.y)} Z`;
    els.push(`<path d="${leftTapePath}" fill="#eeeeee" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/>`);

    // Unfolded dashed continuation on right
    els.push(`<line x1="${fmtP44N(sQ.x)}" y1="${fmtP44N(sQ.y)}" x2="${fmtP44N(sRT.x)}" y2="${fmtP44N(sRT.y)}" stroke="#222" stroke-width="1.3" stroke-dasharray="5,3"/>`);
    els.push(`<line x1="${fmtP44N(sP.x)}" y1="${fmtP44N(sP.y)}" x2="${fmtP44N(sRB.x)}" y2="${fmtP44N(sRB.y)}" stroke="#222" stroke-width="1.3" stroke-dasharray="5,3"/>`);
    els.push(`<path d="${rightWave}" fill="none" stroke="#222" stroke-width="1.3" stroke-dasharray="5,3"/>`);

    // Folded strip (slightly darker light gray)
    const foldedPath = `M ${fmtP44N(sP.x)} ${fmtP44N(sP.y)} L ${fmtP44N(sQ.x)} ${fmtP44N(sQ.y)} L ${fmtP44N(sF2.x)} ${fmtP44N(sF2.y)} ${topWave.replace(/^M [^ ]+ [^ ]+/, '')} L ${fmtP44N(sP.x)} ${fmtP44N(sP.y)} Z`;
    // Build folded strip cleanly from F1 -> wavy -> F2 -> Q -> P -> F1
    const foldedStripPath = `${topWave} L ${fmtP44N(sQ.x)} ${fmtP44N(sQ.y)} L ${fmtP44N(sP.x)} ${fmtP44N(sP.y)} Z`;
    els.push(`<path d="${foldedStripPath}" fill="#e6e6e6" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/>`);

    // Dotted hidden top edge R -> Q inside folded strip
    els.push(`<line x1="${fmtP44N(sR.x)}" y1="${fmtP44N(sR.y)}" x2="${fmtP44N(sQ.x)}" y2="${fmtP44N(sQ.y)}" stroke="#333" stroke-width="1.15" stroke-dasharray="2.5,2.5"/>`);

    // Helper for SVG angle arc (math angles in deg, CCW from +x)
    function drawAngleArc(centerSvg, r, startDegMath, endDegMath) {
      let sweep = endDegMath - startDegMath;
      while (sweep < 0) sweep += 360;
      const a1 = (startDegMath * Math.PI) / 180;
      const a2 = ((startDegMath + sweep) * Math.PI) / 180;
      const x1 = centerSvg.x + r * Math.cos(a1);
      const y1 = centerSvg.y - r * Math.sin(a1);
      const x2 = centerSvg.x + r * Math.cos(a2);
      const y2 = centerSvg.y - r * Math.sin(a2);
      const largeArc = sweep > 180 ? 1 : 0;
      return `<path d="M ${fmtP44N(x1)} ${fmtP44N(y1)} A ${r} ${r} 0 ${largeArc} 0 ${fmtP44N(x2)} ${fmtP44N(y2)}" fill="none" stroke="#111" stroke-width="1.15"/>`;
    }

    const fontSize = 14;

    // 1. Angle x at P: from 0 deg to thetaDeg
    const rx = 24;
    els.push(drawAngleArc(sP, rx, 0, thetaDeg));
    const bisX = (thetaDeg / 2) * Math.PI / 180;
    const ox = offsets.x || {};
    const candX = [36, 40, 32, 44].map(d => ({
      x: sP.x + d * Math.cos(bisX) + (ox.dx || 0),
      y: sP.y - d * Math.sin(bisX) + (ox.dy || 0)
    }));
    const posX = placeLabelSafeP44N(candX, xLabel, fontSize, segments, placedBoxes);
    els.push(renderTextP44N(posX.x, posX.y, xLabel, { fontSize, italic: /^[a-zA-Z]$/.test(xLabel) }));
    tracker.addRect(posX.box.x, posX.box.y, posX.box.w, posX.box.h);

    // 2. Given angle at Q: from (180 + thetaDeg) to 360 deg (measure 180 - thetaDeg)
    const rg = 18;
    els.push(drawAngleArc(sQ, rg, 180 + thetaDeg, 360));
    const bisG = (270 + thetaDeg / 2) * Math.PI / 180;
    const og = offsets.given || {};
    const candG = [34, 38, 42, 30].map(d => ({
      x: sQ.x + d * Math.cos(bisG) + (og.dx || 0),
      y: sQ.y - d * Math.sin(bisG) + (og.dy || 0)
    }));
    const posG = placeLabelSafeP44N(candG, givenLabel, fontSize, segments, placedBoxes);
    els.push(renderTextP44N(posG.x, posG.y, givenLabel, { fontSize, italic: false }));
    tracker.addRect(posG.box.x, posG.box.y, posG.box.w, posG.box.h);

    // 3. Angle y at R: between ray R->P (2*thetaDeg - 180) and ray R->Q (0 deg)
    const ry = 20;
    const startY = rad2 * 180 / Math.PI - 180; // negative angle
    els.push(drawAngleArc(sR, ry, startY, 0));
    const bisY = ((startY) / 2) * Math.PI / 180;
    const oy = offsets.y || {};
    const candY = [32, 36, 28, 40].map(d => ({
      x: sR.x + d * Math.cos(bisY) + (oy.dx || 0),
      y: sR.y - d * Math.sin(bisY) + (oy.dy || 0)
    }));
    const posY = placeLabelSafeP44N(candY, yLabel, fontSize, segments, placedBoxes);
    els.push(renderTextP44N(posY.x, posY.y, yLabel, { fontSize, italic: /^[a-zA-Z]$/.test(yLabel) }));
    tracker.addRect(posY.box.x, posY.box.y, posY.box.w, posY.box.h);

    const vb = tracker.getBox(14);
    const scale = targetWidth / vb.w;
    const svgW = Math.round(targetWidth);
    const svgH = Math.round(vb.h * scale);

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${svgW}" height="${svgH}" viewBox="${fmtP44N(vb.x)} ${fmtP44N(vb.y)} ${fmtP44N(vb.w)} ${fmtP44N(vb.h)}">` +
      `<rect x="${fmtP44N(vb.x)}" y="${fmtP44N(vb.y)}" width="${fmtP44N(vb.w)}" height="${fmtP44N(vb.h)}" fill="#fff"/>` +
      els.join('') + `</svg>`;
  },

  drawHeightMeasureP44N: function (input) {
    if (!input || typeof input !== 'object') {
      throw new Error('drawHeightMeasureP44N: input object is required');
    }
    const mode = input.mode;
    const tracker = createBBoxTrackerP44N();
    const placedBoxes = [];
    const segments = [];
    const els = [];
    const fontSize = 13.5;

    if (mode === 'scaleTree') {
      const eyeH = Number(input.eyeHeight);
      const dist = Number(input.distance);
      const sBase = Number(input.scaleBase);
      const sHeight = Number(input.scaleHeight);
      if (!(eyeH > 0 && dist > 0 && sBase > 0 && sHeight > 0)) {
        throw new Error('drawHeightMeasureP44N(scaleTree): positive dimensions required');
      }
      const labels = Object.assign({ A: 'A', B: 'B', C: 'C', Ap: "A'", Bp: "B'", Cp: "C'" }, input.labels || {});
      const targetWidth = Math.max(340, Math.min(420, Number(input.targetWidth) || 400));

      const treeAbove = dist * (sHeight / sBase);
      const totalH = eyeH + treeAbove;

      // Left scene scale
      const pxPerUnit = Math.min(130 / dist, 125 / totalH);
      const groundY = 140;
      const xB = 34;
      const xC = xB + dist * pxPerUnit;
      const yB = groundY - eyeH * pxPerUnit;
      const yA = yB - treeAbove * pxPerUnit;

      // Ground line
      const gLeft = xB - 20, gRight = xC + 34;
      els.push(`<line x1="${fmtP44N(gLeft)}" y1="${groundY}" x2="${fmtP44N(gRight)}" y2="${groundY}" stroke="#111" stroke-width="1.4"/>`);
      tracker.addPoint(gLeft, groundY);
      tracker.addPoint(gRight, groundY);

      // Stylized light-gray tree silhouette behind trunk
      const crownCy = yA + (groundY - yA) * 0.42;
      const crownRx = Math.max(20, (groundY - yA) * 0.24);
      const crownRy = (groundY - yA) * 0.40;
      els.push(`<ellipse cx="${fmtP44N(xC)}" cy="${fmtP44N(crownCy)}" rx="${fmtP44N(crownRx)}" ry="${fmtP44N(crownRy)}" fill="#e9e9e9" stroke="#999" stroke-width="1"/>`);
      els.push(`<ellipse cx="${fmtP44N(xC - crownRx * 0.45)}" cy="${fmtP44N(crownCy + crownRy * 0.2)}" rx="${fmtP44N(crownRx * 0.55)}" ry="${fmtP44N(crownRy * 0.45)}" fill="#e9e9e9" stroke="none"/>`);
      els.push(`<ellipse cx="${fmtP44N(xC + crownRx * 0.45)}" cy="${fmtP44N(crownCy + crownRy * 0.15)}" rx="${fmtP44N(crownRx * 0.55)}" ry="${fmtP44N(crownRy * 0.45)}" fill="#e9e9e9" stroke="none"/>`);
      tracker.addPoint(xC + crownRx, yA);

      // Tree trunk & triangle ABC
      els.push(`<line x1="${fmtP44N(xC)}" y1="${fmtP44N(yA)}" x2="${fmtP44N(xC)}" y2="${groundY}" stroke="#111" stroke-width="1.8"/>`);
      els.push(`<line x1="${fmtP44N(xB)}" y1="${fmtP44N(yB)}" x2="${fmtP44N(xC)}" y2="${fmtP44N(yB)}" stroke="#111" stroke-width="1.4"/>`);
      els.push(`<line x1="${fmtP44N(xB)}" y1="${fmtP44N(yB)}" x2="${fmtP44N(xC)}" y2="${fmtP44N(yA)}" stroke="#111" stroke-width="1.5"/>`);
      segments.push([xC, yA, xC, groundY], [xB, yB, xC, yB], [xB, yB, xC, yA], [gLeft, groundY, gRight, groundY]);

      // Right angle at C
      els.push(drawRightAngleMarkP44N(xC, yB, xC, yA, xB, yB, 8));

      // Person silhouette at xB
      const pIcon = drawPersonIconP44N(xB, groundY, yB, true);
      els.push(pIcon.svg);
      tracker.addPoint(pIcon.minX, pIcon.minY);

      // Eye height vertical double-arrow just right of person
      const arrX = xB - 14;
      els.push(`<line x1="${fmtP44N(arrX)}" y1="${fmtP44N(yB + 2)}" x2="${fmtP44N(arrX)}" y2="${fmtP44N(groundY - 2)}" stroke="#111" stroke-width="1.15"/>`);
      els.push(`<polygon points="${fmtP44N(arrX)},${fmtP44N(yB + 1)} ${fmtP44N(arrX - 3)},${fmtP44N(yB + 7)} ${fmtP44N(arrX + 3)},${fmtP44N(yB + 7)}" fill="#111"/>`);
      els.push(`<polygon points="${fmtP44N(arrX)},${fmtP44N(groundY - 1)} ${fmtP44N(arrX - 3)},${fmtP44N(groundY - 7)} ${fmtP44N(arrX + 3)},${fmtP44N(groundY - 7)}" fill="#111"/>`);
      segments.push([arrX, yB, arrX, groundY]);
      const eyeLblX = arrX - 24, eyeLblY = (yB + groundY) / 2; tracker.addPoint(eyeLblX - 26, eyeLblY);
      els.push(renderTextP44N(eyeLblX, eyeLblY, input.eyeHeightLabel || `${eyeH} m`, { fontSize: 13 }));
      const eyeSz = estimateTextSizeP44N(input.eyeHeightLabel || `${eyeH} m`, 13);
      placedBoxes.push({ x: eyeLblX - eyeSz.w / 2, y: eyeLblY - eyeSz.h / 2, w: eyeSz.w, h: eyeSz.h });

      // Distance dashed arc below ground
      els.push(drawDashedDimArcP44N(xB, groundY, xC, groundY, -18, input.distanceLabel || `${dist} m`, 13, tracker, placedBoxes, segments));

      // Vertex labels A, B, C
      const posA = placeLabelSafeP44N([{ x: xC, y: yA - 12 }, { x: xC + 12, y: yA - 10 }], labels.A, fontSize, segments, placedBoxes);
      els.push(renderTextP44N(posA.x, posA.y, labels.A, { fontSize, italic: true }));
      tracker.addRect(posA.box.x, posA.box.y, posA.box.w, posA.box.h);

      const posB = placeLabelSafeP44N([{ x: xB - 4, y: yB - 14 }, { x: xB + 6, y: yB - 14 }], labels.B, fontSize, segments, placedBoxes);
      els.push(renderTextP44N(posB.x, posB.y, labels.B, { fontSize, italic: true }));
      tracker.addRect(posB.box.x, posB.box.y, posB.box.w, posB.box.h);

      const posC = placeLabelSafeP44N([{ x: xC + 11, y: yB + 4 }, { x: xC + 12, y: yB - 8 }], labels.C, fontSize, segments, placedBoxes);
      els.push(renderTextP44N(posC.x, posC.y, labels.C, { fontSize, italic: true }));
      tracker.addRect(posC.box.x, posC.box.y, posC.box.w, posC.box.h);

      // Right scene: similar scale triangle A'B'C'
      const sScale = 86 / sBase;
      const sxB = gRight + 26;
      const sxC = sxB + sBase * sScale;
      const syC = groundY - 22;
      const syA = syC - sHeight * sScale;

      els.push(`<polygon points="${fmtP44N(sxB)},${fmtP44N(syC)} ${fmtP44N(sxC)},${fmtP44N(syC)} ${fmtP44N(sxC)},${fmtP44N(syA)}" fill="none" stroke="#111" stroke-width="1.5" stroke-linejoin="round"/>`);
      els.push(drawRightAngleMarkP44N(sxC, syC, sxC, syA, sxB, syC, 8));
      segments.push([sxB, syC, sxC, syC], [sxC, syC, sxC, syA], [sxB, syC, sxC, syA]);
      tracker.addPoint(sxB, syC);
      tracker.addPoint(sxC, syA);

      els.push(drawDashedDimArcP44N(sxB, syC, sxC, syC, -16, input.scaleBaseLabel || `${sBase} cm`, 13, tracker, placedBoxes, segments));
      els.push(drawDashedDimArcP44N(sxC, syA, sxC, syC, 16, input.scaleHeightLabel || `${sHeight} cm`, 13, tracker, placedBoxes, segments, { dx: 14, dy: 0 }));

      const posAp = placeLabelSafeP44N([{ x: sxC + 4, y: syA - 12 }, { x: sxC - 6, y: syA - 12 }], labels.Ap, fontSize, segments, placedBoxes);
      els.push(renderTextP44N(posAp.x, posAp.y, labels.Ap, { fontSize, italic: true }));
      tracker.addRect(posAp.box.x, posAp.box.y, posAp.box.w, posAp.box.h);

      const posBp = placeLabelSafeP44N([{ x: sxB - 12, y: syC + 2 }, { x: sxB - 10, y: syC - 10 }], labels.Bp, fontSize, segments, placedBoxes);
      els.push(renderTextP44N(posBp.x, posBp.y, labels.Bp, { fontSize, italic: true }));
      tracker.addRect(posBp.box.x, posBp.box.y, posBp.box.w, posBp.box.h);

      const posCp = placeLabelSafeP44N([{ x: sxC + 10, y: syC + 11 }, { x: sxC + 12, y: syC + 4 }], labels.Cp, fontSize, segments, placedBoxes);
      els.push(renderTextP44N(posCp.x, posCp.y, labels.Cp, { fontSize, italic: true }));
      tracker.addRect(posCp.box.x, posCp.box.y, posCp.box.w, posCp.box.h);

      const vb = tracker.getBox(12);
      const sc = targetWidth / vb.w;
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(targetWidth)}" height="${Math.round(vb.h * sc)}" viewBox="${fmtP44N(vb.x)} ${fmtP44N(vb.y)} ${fmtP44N(vb.w)} ${fmtP44N(vb.h)}">` +
        `<rect x="${fmtP44N(vb.x)}" y="${fmtP44N(vb.y)}" width="${fmtP44N(vb.w)}" height="${fmtP44N(vb.h)}" fill="#fff"/>` +
        els.join('') + `</svg>`;
    }

    if (mode === 'mirror') {
      const eyeH = Number(input.eyeHeight);
      const pDist = Number(input.personDist);
      const oDist = Number(input.objectDist);
      if (!(eyeH > 0 && pDist > 0 && oDist > 0)) {
        throw new Error('drawHeightMeasureP44N(mirror): positive eyeHeight, personDist, objectDist required');
      }
      const objH = eyeH * (oDist / pDist);
      const personSide = input.personSide === 'right' ? 'right' : 'left';
      const objType = input.objectType === 'clockTower' ? 'clockTower' : 'building';
      const mirrorLabel = input.mirrorLabel != null ? String(input.mirrorLabel) : '거울';
      const vLabels = input.vertexLabels || {};
      const showRA = input.showRightAngles !== false;
      const targetWidth = Math.max(340, Math.min(420, Number(input.targetWidth) || 390));

      const totalDist = pDist + oDist;
      // Preserve exact similarity (equal horizontal & vertical scale so incidence = reflection angle)
      const scaleX = 240 / totalDist;
      const scaleY = Math.min(scaleX, 155 / objH);
      // Adjust scaleX slightly if height is too tall, keeping scaleX === scaleY for exact angle equality
      const scUnit = Math.min(240 / totalDist, 155 / objH);
      // Ensure person height is at least visually readable (>= 28px) by scaling horizontally & vertically together
      const pxPerUnit = Math.max(scUnit, 28 / eyeH);
      // Cap total width if needed
      const finalScale = Math.min(pxPerUnit, 265 / totalDist, 165 / objH);

      const groundY = 180;
      const pDistPx = pDist * finalScale;
      const oDistPx = oDist * finalScale;
      const eyeHPx = eyeH * finalScale;
      const objHPx = objH * finalScale;

      let xPerson, xMirror, xObj;
      if (personSide === 'left') {
        xPerson = 48;
        xMirror = xPerson + pDistPx;
        xObj = xMirror + oDistPx;
      } else {
        xObj = 58;
        xMirror = xObj + oDistPx;
        xPerson = xMirror + pDistPx;
      }
      const yEye = groundY - eyeHPx;
      const yObjTop = groundY - objHPx;

      // Ground line
      const gLeft = Math.min(xPerson, xObj) - (objType === 'clockTower' && personSide === 'right' ? 28 : 26);
      const gRight = Math.max(xPerson, xObj) + (objType === 'building' && personSide === 'left' ? 74 : 44);
      els.push(`<line x1="${fmtP44N(gLeft)}" y1="${groundY}" x2="${fmtP44N(gRight)}" y2="${groundY}" stroke="#111" stroke-width="1.5"/>`);
      tracker.addPoint(gLeft, groundY);
      tracker.addPoint(gRight, groundY);
      segments.push([gLeft, groundY, gRight, groundY]);

      // Draw object (building or clockTower)
      if (objType === 'building') {
        const bW = 64;
        const bx = personSide === 'left' ? xObj : xObj - bW;
        els.push(`<rect x="${fmtP44N(bx)}" y="${fmtP44N(yObjTop)}" width="${bW}" height="${fmtP44N(objHPx)}" fill="#e5e5e5" stroke="#111" stroke-width="1.4"/>`);
        // Roof band
        els.push(`<rect x="${fmtP44N(bx)}" y="${fmtP44N(yObjTop)}" width="${bW}" height="${fmtP44N(Math.min(12, objHPx * 0.1))}" fill="#cccccc" stroke="#111" stroke-width="1.1"/>`);
        // Windows
        const floors = Math.max(3, Math.min(5, Math.floor(objHPx / 26)));
        const winStartY = yObjTop + Math.min(18, objHPx * 0.16);
        const winAreaH = objHPx * 0.56;
        const stepY = winAreaH / floors;
        for (let r = 0; r < floors; r++) {
          const wy = winStartY + r * stepY;
          els.push(`<rect x="${fmtP44N(bx + 7)}" y="${fmtP44N(wy)}" width="${bW - 14}" height="${fmtP44N(stepY * 0.58)}" fill="#fff" stroke="#444" stroke-width="0.9"/>`);
        }
        // Door
        const doorH = Math.min(28, objHPx * 0.22);
        els.push(`<rect x="${fmtP44N(bx + bW * 0.36)}" y="${fmtP44N(groundY - doorH)}" width="${fmtP44N(bW * 0.28)}" height="${fmtP44N(doorH)}" fill="#c8c8c8" stroke="#222" stroke-width="1"/>`);
        tracker.addPoint(bx, yObjTop);
        tracker.addPoint(bx + bW, groundY);
      } else {
        // Clock tower centered at xObj
        const tw = 24;
        const roofH = Math.min(22, objHPx * 0.18);
        const bodyTop = yObjTop + roofH;
        els.push(`<rect x="${fmtP44N(xObj - tw / 2)}" y="${fmtP44N(bodyTop)}" width="${tw}" height="${fmtP44N(groundY - bodyTop)}" fill="#e6e6e6" stroke="#111" stroke-width="1.3"/>`);
        els.push(`<polygon points="${fmtP44N(xObj)},${fmtP44N(yObjTop)} ${fmtP44N(xObj - tw * 0.62)},${fmtP44N(bodyTop)} ${fmtP44N(xObj + tw * 0.62)},${fmtP44N(bodyTop)}" fill="#cfcfcf" stroke="#111" stroke-width="1.3"/>`);
        // Clock face
        const clkY = bodyTop + Math.min(18, (groundY - bodyTop) * 0.24);
        const clkR = 7;
        els.push(`<circle cx="${fmtP44N(xObj)}" cy="${fmtP44N(clkY)}" r="${clkR}" fill="#fff" stroke="#111" stroke-width="1.1"/>`);
        els.push(`<line x1="${fmtP44N(xObj)}" y1="${fmtP44N(clkY)}" x2="${fmtP44N(xObj)}" y2="${fmtP44N(clkY - 4.5)}" stroke="#111" stroke-width="1.1"/>`);
        els.push(`<line x1="${fmtP44N(xObj)}" y1="${fmtP44N(clkY)}" x2="${fmtP44N(xObj + 3.5)}" y2="${fmtP44N(clkY)}" stroke="#111" stroke-width="1.1"/>`);
        // Vertical axis line A-B
        els.push(`<line x1="${fmtP44N(xObj)}" y1="${fmtP44N(yObjTop)}" x2="${fmtP44N(xObj)}" y2="${groundY}" stroke="#111" stroke-width="1.4"/>`);
        tracker.addPoint(xObj - tw * 0.7, yObjTop);
        tracker.addPoint(xObj + tw * 0.7, groundY);
      }

      // Person silhouette
      const pIcon = drawPersonIconP44N(xPerson, groundY, yEye, personSide === 'left');
      els.push(pIcon.svg);
      tracker.addPoint(pIcon.minX, pIcon.minY);
      tracker.addPoint(pIcon.maxX, groundY);

      // Vertical eye line
      els.push(`<line x1="${fmtP44N(xPerson)}" y1="${fmtP44N(yEye)}" x2="${fmtP44N(xPerson)}" y2="${groundY}" stroke="#111" stroke-width="1.3"/>`);

      // Mirror box on ground
      const mW = 16, mH = 5;
      els.push(`<rect x="${fmtP44N(xMirror - mW / 2)}" y="${fmtP44N(groundY - mH)}" width="${mW}" height="${mH}" fill="#d9d9d9" stroke="#111" stroke-width="1.2"/>`);

      // Light rays
      els.push(`<line x1="${fmtP44N(xPerson)}" y1="${fmtP44N(yEye)}" x2="${fmtP44N(xMirror)}" y2="${groundY}" stroke="#111" stroke-width="1.6"/>`);
      els.push(`<line x1="${fmtP44N(xObj)}" y1="${fmtP44N(yObjTop)}" x2="${fmtP44N(xMirror)}" y2="${groundY}" stroke="#111" stroke-width="1.6"/>`);
      segments.push([xPerson, yEye, xMirror, groundY], [xObj, yObjTop, xMirror, groundY], [xPerson, yEye, xPerson, groundY], [xObj, yObjTop, xObj, groundY]);

      // Right angle marks
      if (showRA) {
        const dirObj = xMirror > xObj ? 1 : -1;
        const dirPer = xMirror > xPerson ? 1 : -1;
        els.push(drawRightAngleMarkP44N(xObj, groundY, xObj, yObjTop, xObj + dirObj * 10, groundY, 8));
        els.push(drawRightAngleMarkP44N(xPerson, groundY, xPerson, yEye, xPerson + dirPer * 10, groundY, 7));
      }

      // Mirror label with downward arrow above mirror
      const mLblY = groundY - 34;
      els.push(renderTextP44N(xMirror, mLblY, mirrorLabel, { fontSize: 13 }));
      els.push(`<line x1="${fmtP44N(xMirror)}" y1="${fmtP44N(mLblY + 9)}" x2="${fmtP44N(xMirror)}" y2="${fmtP44N(groundY - mH - 2)}" stroke="#111" stroke-width="1.1"/>`);
      els.push(`<polygon points="${fmtP44N(xMirror)},${fmtP44N(groundY - mH - 1)} ${fmtP44N(xMirror - 2.8)},${fmtP44N(groundY - mH - 6.5)} ${fmtP44N(xMirror + 2.8)},${fmtP44N(groundY - mH - 6.5)}" fill="#111"/>`);
      const mSz = estimateTextSizeP44N(mirrorLabel, 13);
      placedBoxes.push({ x: xMirror - mSz.w / 2, y: mLblY - mSz.h / 2, w: mSz.w, h: mSz.h });
      tracker.addRect(xMirror - mSz.w / 2, mLblY - mSz.h / 2, mSz.w, mSz.h);

      // Ground distance dashed arcs (below ground, bulge = -20 if x1 < x2)
      const leftDistX1 = Math.min(xPerson, xMirror), leftDistX2 = Math.max(xPerson, xMirror);
      const rightDistX1 = Math.min(xObj, xMirror), rightDistX2 = Math.max(xObj, xMirror);

      if (input.personDistLabel) {
        els.push(drawDashedDimArcP44N(leftDistX1, groundY, leftDistX2, groundY, -20, input.personDistLabel, 13, tracker, placedBoxes, segments));
      }
      if (input.objectDistLabel) {
        els.push(drawDashedDimArcP44N(rightDistX1, groundY, rightDistX2, groundY, -20, input.objectDistLabel, 13, tracker, placedBoxes, segments));
      }

      // Eye height label
      if (input.eyeHeightLabel) {
        const sideSign = personSide === 'left' ? -1 : 1;
        const dimX = xPerson + sideSign * 16;
        // Double-headed vertical arrow on the outer side of person
        els.push(`<line x1="${fmtP44N(xPerson)}" y1="${fmtP44N(yEye)}" x2="${fmtP44N(dimX + sideSign * 6)}" y2="${fmtP44N(yEye)}" stroke="#555" stroke-width="0.9"/>`);
        els.push(`<line x1="${fmtP44N(dimX)}" y1="${fmtP44N(yEye + 1)}" x2="${fmtP44N(dimX)}" y2="${fmtP44N(groundY - 1)}" stroke="#111" stroke-width="1.1"/>`);
        els.push(`<polygon points="${fmtP44N(dimX)},${fmtP44N(yEye + 0.5)} ${fmtP44N(dimX - 2.6)},${fmtP44N(yEye + 6)} ${fmtP44N(dimX + 2.6)},${fmtP44N(yEye + 6)}" fill="#111"/>`);
        els.push(`<polygon points="${fmtP44N(dimX)},${fmtP44N(groundY - 0.5)} ${fmtP44N(dimX - 2.6)},${fmtP44N(groundY - 6)} ${fmtP44N(dimX + 2.6)},${fmtP44N(groundY - 6)}" fill="#111"/>`);
        const lblSz = estimateTextSizeP44N(input.eyeHeightLabel, 13);
        const lx = dimX + sideSign * (lblSz.w / 2 + 6);
        const ly = (yEye + groundY) / 2;
        els.push(renderTextP44N(lx, ly, input.eyeHeightLabel, { fontSize: 13 }));
        tracker.addRect(lx - lblSz.w / 2, ly - lblSz.h / 2, lblSz.w, lblSz.h);
        placedBoxes.push({ x: lx - lblSz.w / 2, y: ly - lblSz.h / 2, w: lblSz.w, h: lblSz.h });
      }

      // Object height label (if given)
      if (input.objectHeightLabel) {
        const sideSign = personSide === 'left' ? 1 : -1;
        const dimX = objType === 'clockTower' ? xObj + sideSign * 22 : (personSide === 'left' ? xObj + 74 : xObj - 74);
        els.push(`<line x1="${fmtP44N(xObj)}" y1="${fmtP44N(yObjTop)}" x2="${fmtP44N(dimX + sideSign * 4)}" y2="${fmtP44N(yObjTop)}" stroke="#555" stroke-width="0.9" stroke-dasharray="3,2"/>`);
        els.push(`<line x1="${fmtP44N(dimX)}" y1="${fmtP44N(yObjTop + 1)}" x2="${fmtP44N(dimX)}" y2="${fmtP44N(groundY - 1)}" stroke="#111" stroke-width="1.1"/>`);
        els.push(`<polygon points="${fmtP44N(dimX)},${fmtP44N(yObjTop + 0.5)} ${fmtP44N(dimX - 2.6)},${fmtP44N(yObjTop + 6)} ${fmtP44N(dimX + 2.6)},${fmtP44N(yObjTop + 6)}" fill="#111"/>`);
        els.push(`<polygon points="${fmtP44N(dimX)},${fmtP44N(groundY - 0.5)} ${fmtP44N(dimX - 2.6)},${fmtP44N(groundY - 6)} ${fmtP44N(dimX + 2.6)},${fmtP44N(groundY - 6)}" fill="#111"/>`);
        const lblSz = estimateTextSizeP44N(input.objectHeightLabel, 13);
        const lx = dimX + sideSign * (lblSz.w / 2 + 6);
        const ly = (yObjTop + groundY) / 2;
        els.push(renderTextP44N(lx, ly, input.objectHeightLabel, { fontSize: 13 }));
        tracker.addRect(lx - lblSz.w / 2, ly - lblSz.h / 2, lblSz.w, lblSz.h);
        placedBoxes.push({ x: lx - lblSz.w / 2, y: ly - lblSz.h / 2, w: lblSz.w, h: lblSz.h });
      }

      // Optional vertex labels (A, B, C, D, E)
      function addVLabel(text, cands) {
        if (!text) return;
        const pos = placeLabelSafeP44N(cands, text, fontSize, segments, placedBoxes);
        els.push(renderTextP44N(pos.x, pos.y, text, { fontSize, italic: true }));
        tracker.addRect(pos.box.x, pos.box.y, pos.box.w, pos.box.h);
      }
      addVLabel(vLabels.objTop, [{ x: xObj, y: yObjTop - 13 }, { x: xObj - 12, y: yObjTop - 10 }]);
      addVLabel(vLabels.objBase, [{ x: xObj, y: groundY + 14 }, { x: xObj - 10, y: groundY + 14 }]);
      addVLabel(vLabels.mirror, [{ x: xMirror, y: groundY + 16 }, { x: xMirror - 10, y: groundY + 18 }]);
      addVLabel(vLabels.eye, [{ x: xPerson, y: yEye - 14 }, { x: xPerson + 10, y: yEye - 12 }]);
      addVLabel(vLabels.feet, [{ x: xPerson + 4, y: groundY + 14 }, { x: xPerson, y: groundY + 16 }]);

      const vb = tracker.getBox(12);
      const sc = targetWidth / vb.w;
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(targetWidth)}" height="${Math.round(vb.h * sc)}" viewBox="${fmtP44N(vb.x)} ${fmtP44N(vb.y)} ${fmtP44N(vb.w)} ${fmtP44N(vb.h)}">` +
        `<rect x="${fmtP44N(vb.x)}" y="${fmtP44N(vb.y)}" width="${fmtP44N(vb.w)}" height="${fmtP44N(vb.h)}" fill="#fff"/>` +
        els.join('') + `</svg>`;
    }

    throw new Error('drawHeightMeasureP44N: unsupported mode "' + mode + '"');
  }
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


  return module.exports;
})();


function _ptInnerG5(svg) {
  if (!svg) return { w: 180, h: 140, body: '' };
  const wm = svg.match(/width="([0-9.]+)"/);
  const hm = svg.match(/height="([0-9.]+)"/);
  const w = wm ? parseFloat(wm[1]) : 180;
  const h = hm ? parseFloat(hm[1]) : 140;
  const body = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  return { w, h, body };
}

function _ptRowG5(svgs, labels) {
  const parsed = svgs.map(_ptInnerG5);
  const maxW = Math.max(110, ...parsed.map(p => p.w + 14));
  const maxH = Math.max(100, ...parsed.map(p => p.h + (labels ? 24 : 10)));
  const cols = svgs.length;
  const pad = 8;
  const W = cols * maxW + pad * 2;
  const H = maxH + pad * 2;
  let body = '';
  parsed.forEach((p, i) => {
    const x0 = pad + i * maxW + (maxW - p.w) / 2;
    const y0 = pad + 4;
    body += `<g transform="translate(${x0.toFixed(1)},${y0.toFixed(1)})">${p.body}</g>`;
    if (labels && labels[i]) {
      body += `<text x="${(pad + i * maxW + maxW / 2).toFixed(1)}" y="${(H - 8).toFixed(1)}" text-anchor="middle" font-size="13" font-family="'Times New Roman', Georgia, 'Noto Serif KR', serif" fill="#000">${escapeXml(String(labels[i]))}</text>`;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(W)}" height="${Math.round(H)}" viewBox="0 0 ${Math.round(W)} ${Math.round(H)}" style="max-width:100%;height:auto;">${body}</svg>`;
}

function figPrism(n, topLbls, botLbls, opts = {}) {
  const lbls = [];
  if (Array.isArray(topLbls)) topLbls.forEach(t => t && lbls.push(t));
  if (Array.isArray(botLbls)) botLbls.forEach(t => t && lbls.push(t));
  if (n === 4 && !opts.trap) {
    return PT_SOLID.drawPolyhedron({ kind: 'cuboid', labels: lbls.length ? lbls : undefined, shade: 'gray' });
  }
  return PT_SOLID.drawPolyhedron({ kind: 'prism', sides: n, labels: lbls.length ? lbls : undefined, shade: 'gray' });
}

function figPyramid(n, apexLbl, baseLbls, opts = {}) {
  const lbls = [apexLbl || ''].concat(baseLbls || []).filter(Boolean);
  return PT_SOLID.drawPolyhedron({ kind: 'pyramid', sides: n, labels: lbls.length ? lbls : undefined, shade: 'gray' });
}

function figCutCube(mode, lbls) {
  return PT_SOLID.drawCompositeSolid({ preset: 'cubeCornerCut', shade: 'gray' });
}

function figCubeNet(kind) {
  const cells = [[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]];
  return PT_SOLID.drawNet({ solid: 'cube', cells, cellSize: 24, shade: 'gray' });
}

function figTriPrismNet(lbls) {
  return PT_SOLID.drawNet({ solid: 'prism', shade: 'gray' });
}

function figLinePts(pts, arcs = [], opts = {}) {
  const ptMap = {};
  const dots = [];
  const labels = [];
  pts.forEach((p, i) => {
    const k = 'P' + i;
    const x = 40 + (p.x !== undefined ? p.x * 260 : i * 60);
    const y = 70;
    ptMap[k] = { x, y };
    dots.push(k);
    if (p.label) labels.push({ point: k, text: p.label, pos: 'bottom' });
  });
  const lines = [{ from: { x: 24, y: 70 }, to: { x: 316, y: 70 } }];
  return PT.drawGeometryScene({ points: ptMap, lines, dots, labels });
}

function figRaysO(rays, arcs, rightPairs = [], opts = {}) {
  const ox = 150, oy = opts.flat ? 145 : 100, R = 75;
  const ptMap = { O: { x: ox, y: oy } };
  const lines = [];
  const labels = opts.oLabel === false ? [] : [{ point: 'O', text: typeof opts.oLabel === 'string' ? opts.oLabel : 'O', pos: 'bottom' }];
  const dots = ['O'];
  (rays || []).forEach((r, i) => {
    const rad = ((r.deg || 0) * Math.PI) / 180;
    const len = r.len || R;
    const k = 'R' + i;
    ptMap[k] = { x: ox + len * Math.cos(rad), y: oy - len * Math.sin(rad) };
    lines.push({ from: 'O', to: k, dashed: !!r.dashed });
    if (r.label) labels.push({ point: k, text: r.label, pos: 'top' });
  });
  const angles = (arcs || []).map(a => {
    const d1 = a.a1 !== undefined ? a.a1 : (a.fromDeg !== undefined ? a.fromDeg : 0);
    const d2 = a.a2 !== undefined ? a.a2 : (a.toDeg !== undefined ? a.toDeg : 0);
    const r1 = (d1 * Math.PI) / 180;
    const r2 = (d2 * Math.PI) / 180;
    return {
      vertex: 'O',
      from: { x: ox + R * Math.cos(r1), y: oy - R * Math.sin(r1) },
      to: { x: ox + R * Math.cos(r2), y: oy - R * Math.sin(r2) },
      label: a.label || ''
    };
  });
  (rightPairs || []).forEach(rp => {
    const d1 = Array.isArray(rp) ? rp[0] : (rp.a1 !== undefined ? rp.a1 : 0);
    const d2 = Array.isArray(rp) ? rp[1] : (rp.a2 !== undefined ? rp.a2 : 90);
    const r1 = (d1 * Math.PI) / 180;
    const r2 = (d2 * Math.PI) / 180;
    angles.push({
      vertex: 'O',
      from: { x: ox + R * Math.cos(r1), y: oy - R * Math.sin(r1) },
      to: { x: ox + R * Math.cos(r2), y: oy - R * Math.sin(r2) },
      rightAngle: true
    });
  });
  return PT.drawGeometryScene({ points: ptMap, lines, dots, labels, angles });
}

function figPaperFold(foldDeg, labels, opts = {}) {
  return PT.drawFoldedTapeP44N({ foldAngleDeg: Math.max(20, Math.min(75, foldDeg || 60)), labels: labels || {} });
}

function drawTriInBox(spec, bx, by, bw, bh) {
  return PT.drawTriangle({ preset: 'scalene', vertexNames: spec.vertexNames || ['A', 'B', 'C'] });
}

function figTwoTris(t1, t2) {
  return _ptRowG5([drawTriInBox(t1), drawTriInBox(t2)], ['(가)', '(나)']);
}

function figOneTri(t) {
  return drawTriInBox(t);
}

function figSixTris(...args) {
  const specs = Array.isArray(args[0]) ? args[0] : args;
  const svgs = specs.map(s => drawTriInBox(s));
  const labels = svgs.map((_, i) => CIRCLED[i] || String(i + 1));
  return _ptRowG5(svgs, labels);
}

function figCompCopyAngle(deg, stepMap, ptLbls) {
  const rad = ((deg || 50) * Math.PI) / 180;
  const Ox = 50, Oy = 140, Px = 210, Py = 140, R = 85;
  return PT.drawGeometryScene({
    points: {
      O: { x: Ox, y: Oy }, A: { x: Ox + R, y: Oy }, B: { x: Ox + R * Math.cos(rad), y: Oy - R * Math.sin(rad) },
      P: { x: Px, y: Py }, Q: { x: Px + R, y: Py }, C: { x: Px + R * Math.cos(rad), y: Py - R * Math.sin(rad) }
    },
    lines: [
      { from: 'O', to: 'A' }, { from: 'O', to: 'B' },
      { from: 'P', to: 'Q' }, { from: 'P', to: 'C', dashed: true }
    ],
    angles: [{ vertex: 'O', from: 'A', to: 'B' }, { vertex: 'P', from: 'Q', to: 'C' }],
    labels: [
      { point: 'O', text: 'O', pos: 'bl' }, { point: 'A', text: 'A', pos: 'bottom' }, { point: 'B', text: 'B', pos: 'top' },
      { point: 'P', text: 'P', pos: 'bl' }, { point: 'Q', text: 'Q', pos: 'bottom' }, { point: 'C', text: 'C', pos: 'top' }
    ]
  });
}

function figCompParallel(deg, stepMap, ptLbls) {
  const rad = ((deg || 55) * Math.PI) / 180;
  const Ax = 70, Ay = 145, Px = 115, Py = 65;
  return PT.drawGeometryScene({
    points: {
      L1: { x: 30, y: Ay }, L2: { x: 250, y: Ay },
      M1: { x: 50, y: Py }, M2: { x: 270, y: Py },
      A: { x: Ax, y: Ay }, P: { x: Px, y: Py },
      T1: { x: Ax - 20 * Math.cos(rad), y: Ay + 20 * Math.sin(rad) },
      T2: { x: Px + 30 * Math.cos(rad), y: Py - 30 * Math.sin(rad) }
    },
    lines: [
      { from: 'L1', to: 'L2' }, { from: 'M1', to: 'M2', dashed: true }, { from: 'T1', to: 'T2' }
    ],
    angles: [{ vertex: 'A', from: 'L2', to: 'P' }, { vertex: 'P', from: 'M2', to: 'T2' }],
    labels: [{ point: 'A', text: 'A', pos: 'bl' }, { point: 'P', text: 'P', pos: 'tl' }]
  });
}

function figSquareBE_CF(lbls) {
  return PT.drawGeometryScene({
    points: {
      A: { x: 60, y: 40 }, B: { x: 60, y: 150 }, C: { x: 170, y: 150 }, D: { x: 170, y: 40 },
      E: { x: 170, y: 80 }, F: { x: 100, y: 150 }
    },
    polygons: [{ points: ['A', 'B', 'C', 'D'], shade: 'none' }],
    lines: [{ from: 'B', to: 'E' }, { from: 'C', to: 'F' }],
    labels: [
      { point: 'A', text: 'A', pos: 'tl' }, { point: 'B', text: 'B', pos: 'bl' },
      { point: 'C', text: 'C', pos: 'br' }, { point: 'D', text: 'D', pos: 'tr' },
      { point: 'E', text: 'E', pos: 'right' }, { point: 'F', text: 'F', pos: 'bottom' }
    ]
  });
}

function figIsoTriShared(lbls) {
  return PT.drawGeometryScene({
    points: { A: { x: 130, y: 35 }, B: { x: 65, y: 150 }, C: { x: 195, y: 150 }, D: { x: 95, y: 150 }, E: { x: 165, y: 150 } },
    polygons: [{ points: ['A', 'B', 'C'], shade: 'none' }],
    lines: [{ from: 'A', to: 'D' }, { from: 'A', to: 'E' }],
    labels: [
      { point: 'A', text: 'A', pos: 'top' }, { point: 'B', text: 'B', pos: 'bl' },
      { point: 'C', text: 'C', pos: 'br' }, { point: 'D', text: 'D', pos: 'bottom' }, { point: 'E', text: 'E', pos: 'bottom' }
    ]
  });
}

function figTwoEqTrisOverlap(lbls) {
  return PT.drawGeometryScene({
    points: { A: { x: 90, y: 50 }, B: { x: 45, y: 145 }, C: { x: 135, y: 145 }, D: { x: 135, y: 50 }, E: { x: 180, y: 145 } },
    polygons: [{ points: ['A', 'B', 'C'], shade: 'none' }, { points: ['D', 'C', 'E'], shade: 'none' }],
    lines: [{ from: 'A', to: 'E' }, { from: 'B', to: 'D' }],
    labels: [
      { point: 'A', text: 'A', pos: 'top' }, { point: 'B', text: 'B', pos: 'bl' },
      { point: 'C', text: 'C', pos: 'bottom' }, { point: 'D', text: 'D', pos: 'top' }, { point: 'E', text: 'E', pos: 'br' }
    ]
  });
}

function figSquareEqTri(lbls) {
  return PT.drawGeometryScene({
    points: { A: { x: 70, y: 50 }, B: { x: 70, y: 150 }, C: { x: 170, y: 150 }, D: { x: 170, y: 50 }, P: { x: 120, y: 80 } },
    polygons: [{ points: ['A', 'B', 'C', 'D'], shade: 'none' }, { points: ['P', 'B', 'C'], shade: 'gray' }],
    lines: [{ from: 'P', to: 'A' }, { from: 'P', to: 'D' }],
    labels: [
      { point: 'A', text: 'A', pos: 'tl' }, { point: 'B', text: 'B', pos: 'bl' },
      { point: 'C', text: 'C', pos: 'br' }, { point: 'D', text: 'D', pos: 'tr' }, { point: 'P', text: 'P', pos: 'top' }
    ]
  });
}

function figOverlapSquares(lbls) {
  return PT.drawGeometryScene({
    points: { A: { x: 55, y: 55 }, B: { x: 55, y: 135 }, C: { x: 135, y: 135 }, D: { x: 135, y: 55 }, O: { x: 95, y: 95 }, E: { x: 165, y: 95 }, F: { x: 95, y: 165 } },
    polygons: [{ points: ['A', 'B', 'C', 'D'], shade: 'none' }, { points: ['O', 'F', 'E', { x: 165, y: 65 }], shade: 'gray' }],
    labels: [
      { point: 'A', text: 'A', pos: 'tl' }, { point: 'B', text: 'B', pos: 'bl' },
      { point: 'C', text: 'C', pos: 'br' }, { point: 'D', text: 'D', pos: 'tr' }, { point: 'O', text: 'O', pos: 'tl' }
    ]
  });
}

function figLakeWidth(lbls) {
  return PT.drawGeometryScene({
    points: { A: { x: 60, y: 50 }, B: { x: 200, y: 50 }, O: { x: 130, y: 100 }, C: { x: 200, y: 150 }, D: { x: 60, y: 150 } },
    polygons: [{ points: ['A', 'B', 'O'], shade: 'none' }, { points: ['C', 'D', 'O'], shade: 'none' }],
    circles: [{ cx: 130, cy: 50, r: 28, shade: 'gray' }],
    labels: [
      { point: 'A', text: 'A', pos: 'tl' }, { point: 'B', text: 'B', pos: 'tr' },
      { point: 'O', text: 'O', pos: 'right' }, { point: 'C', text: 'C', pos: 'br' }, { point: 'D', text: 'D', pos: 'bl' }
    ]
  });
}

function figBowtie(lbls) {
  return PT.drawGeometryScene({
    points: { A: { x: 60, y: 50 }, B: { x: 60, y: 145 }, O: { x: 130, y: 97 }, C: { x: 200, y: 50 }, D: { x: 200, y: 145 } },
    polygons: [{ points: ['A', 'B', 'O'], shade: 'none' }, { points: ['C', 'D', 'O'], shade: 'none' }],
    labels: [
      { point: 'A', text: 'A', pos: 'tl' }, { point: 'B', text: 'B', pos: 'bl' },
      { point: 'O', text: 'O', pos: 'top' }, { point: 'C', text: 'C', pos: 'tr' }, { point: 'D', text: 'D', pos: 'br' }
    ]
  });
}

function figTwoQuads(q1, q2) {
  const p1 = PT.drawPolygon({ sides: 4, vertexNames: ['A', 'B', 'C', 'D'] });
  const p2 = PT.drawPolygon({ sides: 4, vertexNames: ['E', 'F', 'G', 'H'] });
  return _ptRowG5([p1, p2], ['(가)', '(나)']);
}

function figMirrorBounce(lbls) {
  return PT.drawGeometryScene({
    points: { A: { x: 50, y: 50 }, P: { x: 130, y: 140 }, B: { x: 210, y: 50 }, L: { x: 30, y: 140 }, R: { x: 230, y: 140 } },
    lines: [{ from: 'L', to: 'R' }, { from: 'A', to: 'P' }, { from: 'P', to: 'B' }],
    angles: [{ vertex: 'P', from: 'L', to: 'A' }, { vertex: 'P', from: 'B', to: 'R' }],
    labels: [{ point: 'A', text: 'A', pos: 'top' }, { point: 'P', text: 'P', pos: 'bottom' }, { point: 'B', text: 'B', pos: 'top' }]
  });
}

function figQuadDist(mode, lbls) {
  return PT.drawGeometryScene({
    points: { A: { x: 70, y: 50 }, B: { x: 55, y: 145 }, C: { x: 185, y: 145 }, D: { x: 160, y: 50 }, H: { x: 70, y: 145 } },
    polygons: [{ points: ['A', 'B', 'C', 'D'], shade: 'none' }],
    lines: [{ from: 'A', to: 'H', dashed: true }],
    angles: [{ vertex: 'H', from: 'A', to: 'C', rightAngle: true }],
    labels: [
      { point: 'A', text: 'A', pos: 'tl' }, { point: 'B', text: 'B', pos: 'bl' },
      { point: 'C', text: 'C', pos: 'br' }, { point: 'D', text: 'D', pos: 'tr' }, { point: 'H', text: 'H', pos: 'bottom' }
    ]
  });
}

function figGrid(cols, rows, pts, lineY) {
  const ptMap = {};
  const lines = [];
  const sz = 24, ox = 30, oy = 25;
  for (let c = 0; c <= cols; c++) lines.push({ from: { x: ox + c * sz, y: oy }, to: { x: ox + c * sz, y: oy + rows * sz }, strokeWidth: 0.8 });
  for (let r = 0; r <= rows; r++) lines.push({ from: { x: ox, y: oy + r * sz }, to: { x: ox + cols * sz, y: oy + r * sz }, strokeWidth: 0.8 });
  if (lineY !== undefined) lines.push({ from: { x: ox - 10, y: oy + lineY * sz }, to: { x: ox + cols * sz + 10, y: oy + lineY * sz }, strokeWidth: 2 });
  const dots = [], labels = [];
  (pts || []).forEach((p, i) => {
    const k = 'G' + i;
    ptMap[k] = { x: ox + p.x * sz, y: oy + p.y * sz };
    dots.push(k);
    if (p.label) labels.push({ point: k, text: p.label, pos: 'tr' });
  });
  return PT.drawGeometryScene({ points: ptMap, lines, dots, labels });
}

function figRegPoly(n, lbls) {
  return PT.drawPolygon({ sides: n || 5, vertexNames: lbls });
}

function figParallelGrid4(lbls) {
  return PT.drawGeometryScene({
    points: {
      A: { x: 40, y: 50 }, B: { x: 220, y: 50 },
      C: { x: 40, y: 120 }, D: { x: 220, y: 120 },
      E: { x: 80, y: 25 }, F: { x: 80, y: 145 },
      G: { x: 170, y: 25 }, H: { x: 170, y: 145 }
    },
    lines: [
      { from: 'A', to: 'B', parallel: 1 }, { from: 'C', to: 'D', parallel: 1 },
      { from: 'E', to: 'F', parallel: 2 }, { from: 'G', to: 'H', parallel: 2 }
    ]
  });
}

function figDotsPlane(pts) {
  const ptMap = {}, dots = [], labels = [];
  (pts || []).forEach((p, i) => {
    const k = 'D' + i;
    ptMap[k] = { x: 50 + (p.x || i * 35), y: 40 + (p.y || (i % 2) * 40) };
    dots.push(k);
    if (p.label) labels.push({ point: k, text: p.label, pos: 'top' });
  });
  return PT.drawGeometryScene({ points: ptMap, dots, labels });
}

function figSemicircleDots(n, lbls) {
  const cnt = n || 4;
  const pts = Array.from({ length: cnt }, (_, i) => ({ angle: (180 * (i + 1)) / (cnt + 1), label: (lbls && lbls[i]) || '' }));
  return PT.drawCircleFigure({ semicircle: true, pointsOnCircle: pts });
}

function figTwoSquaresAttached(lbls) {
  return PT.drawGeometryScene({
    points: { A: { x: 50, y: 60 }, B: { x: 50, y: 140 }, C: { x: 130, y: 140 }, D: { x: 130, y: 60 }, E: { x: 190, y: 140 }, F: { x: 190, y: 80 }, G: { x: 130, y: 80 } },
    polygons: [{ points: ['A', 'B', 'C', 'D'], shade: 'none' }, { points: ['G', 'C', 'E', 'F'], shade: 'none' }],
    lines: [{ from: 'A', to: 'E' }, { from: 'B', to: 'F' }],
    labels: [
      { point: 'A', text: 'A', pos: 'tl' }, { point: 'B', text: 'B', pos: 'bl' },
      { point: 'C', text: 'C', pos: 'bottom' }, { point: 'D', text: 'D', pos: 'top' },
      { point: 'E', text: 'E', pos: 'br' }, { point: 'F', text: 'F', pos: 'tr' }
    ]
  });
}

function figEqTriPointsOnSides(lbls) {
  return PT.drawGeometryScene({
    points: { A: { x: 130, y: 35 }, B: { x: 65, y: 148 }, C: { x: 195, y: 148 }, D: { x: 108, y: 72 }, E: { x: 108, y: 148 }, F: { x: 174, y: 112 } },
    polygons: [{ points: ['A', 'B', 'C'], shade: 'none' }, { points: ['D', 'E', 'F'], shade: 'gray' }],
    labels: [
      { point: 'A', text: 'A', pos: 'top' }, { point: 'B', text: 'B', pos: 'bl' }, { point: 'C', text: 'C', pos: 'br' },
      { point: 'D', text: 'D', pos: 'tl' }, { point: 'E', text: 'E', pos: 'bottom' }, { point: 'F', text: 'F', pos: 'tr' }
    ]
  });
}

function figTwoEqOnSegment(lbls) {
  return PT.drawGeometryScene({
    points: { A: { x: 45, y: 140 }, C: { x: 120, y: 140 }, B: { x: 195, y: 140 }, D: { x: 82, y: 75 }, E: { x: 158, y: 75 } },
    polygons: [{ points: ['A', 'C', 'D'], shade: 'none' }, { points: ['C', 'B', 'E'], shade: 'none' }],
    lines: [{ from: 'A', to: 'E' }, { from: 'B', to: 'D' }],
    labels: [
      { point: 'A', text: 'A', pos: 'bl' }, { point: 'C', text: 'C', pos: 'bottom' }, { point: 'B', text: 'B', pos: 'br' },
      { point: 'D', text: 'D', pos: 'top' }, { point: 'E', text: 'E', pos: 'top' }
    ]
  });
}

function figIsoRightOnLine(lbls) {
  return PT.drawGeometryScene({
    points: { L: { x: 30, y: 145 }, D: { x: 65, y: 145 }, C: { x: 125, y: 145 }, E: { x: 195, y: 145 }, R: { x: 230, y: 145 }, A: { x: 65, y: 85 }, B: { x: 195, y: 75 } },
    lines: [
      { from: 'L', to: 'R' }, { from: 'A', to: 'D' }, { from: 'A', to: 'C' },
      { from: 'C', to: 'B' }, { from: 'B', to: 'E' }, { from: 'A', to: 'B' }
    ],
    angles: [{ vertex: 'C', from: 'A', to: 'B', rightAngle: true }],
    labels: [
      { point: 'A', text: 'A', pos: 'top' }, { point: 'B', text: 'B', pos: 'top' },
      { point: 'C', text: 'C', pos: 'bottom' }, { point: 'D', text: 'D', pos: 'bottom' }, { point: 'E', text: 'E', pos: 'bottom' }
    ]
  });
}

function figAngleBisectorDist(lbls) {
  return PT.drawGeometryScene({
    points: { O: { x: 45, y: 110 }, A: { x: 190, y: 55 }, B: { x: 190, y: 165 }, P: { x: 155, y: 110 }, H: { x: 142, y: 73 }, K: { x: 142, y: 147 } },
    lines: [
      { from: 'O', to: 'A' }, { from: 'O', to: 'B' }, { from: 'O', to: 'P', dashed: true },
      { from: 'P', to: 'H' }, { from: 'P', to: 'K' }
    ],
    angles: [{ vertex: 'H', from: 'O', to: 'P', rightAngle: true }, { vertex: 'K', from: 'P', to: 'O', rightAngle: true }],
    labels: [{ point: 'O', text: 'O', pos: 'left' }, { point: 'P', text: 'P', pos: 'right' }, { point: 'H', text: 'H', pos: 'top' }, { point: 'K', text: 'K', pos: 'bottom' }]
  });
}

function figRiverWidth(lbls) {
  return PT.drawGeometryScene({
    points: { A: { x: 70, y: 45 }, B: { x: 70, y: 140 }, C: { x: 130, y: 140 }, D: { x: 190, y: 140 }, E: { x: 190, y: 195 } },
    lines: [{ from: 'A', to: 'B' }, { from: 'B', to: 'D' }, { from: 'D', to: 'E' }, { from: 'A', to: 'E' }],
    angles: [{ vertex: 'B', from: 'A', to: 'C', rightAngle: true }, { vertex: 'D', from: 'C', to: 'E', rightAngle: true }],
    labels: [
      { point: 'A', text: 'A', pos: 'top' }, { point: 'B', text: 'B', pos: 'left' },
      { point: 'C', text: 'C', pos: 'top' }, { point: 'D', text: 'D', pos: 'right' }, { point: 'E', text: 'E', pos: 'bottom' }
    ]
  });
}













// === _paraphraseStem ===

function _paraphraseStem(stem) {
  if (!stem || typeof stem !== 'string') return stem;
  const tokens = [];
  let s = stem.replace(/(\$[^$]*\$|<[^>]*>)/g, (m) => {
    tokens.push(m);
    return `\uE000${tokens.length - 1}\uE001`;
  });
  const rules = [["모든 변의 길이가 같고 모든 내각의 크기가 같은 ", "변의 길이가 전부 같고 내각의 크기가 모두 동일한 "], ["이 다각형의 이름을 ", "이 정다각형의 명칭을 "], ["중 어느 것으로 나누어도 ", "가운데 어느 수로 나누더라도 "], ["에 가장 가까운 수를 ", "과 제일 가까운 자연수를 "], ["다음 네 일차방정식 ㄱ~ㄹ 중 ", "아래에 제시된 네 개의 일차방정식 ㄱ~ㄹ 가운데 "], ["해가 같은 두 방정식의 짝을 ", "해가 서로 일치하는 두 방정식을 짝지은 것을 "], ["서로 맞물려 도는 두 톱니바퀴 ", "맞물려서 함께 회전하는 두 톱니바퀴 "], ["이와 맞물려 도는 ", "함께 맞물려 회전하는 "], ["회전한다고 한다.", "회전한다."], ["아버지와 삼촌의 나이의 합은 ", "두 사람의 나이를 더한 값은 "], ["아버지의 나이를 구하시오.", "아버지가 몇 세인지 구하여라."], ["더 많고, ", "많으며, "], ["을 간단히 하여 ", "을 정리하여 "], ["로 나타낼 때, ", " 꼴로 고칠 때, "], ["를 간단히 하였을 때, ", "을 정리하여 간단히 한 식에서 "], ["의 계수와 상수항의 합을 ", "의 계수와 상수항을 더한 값을 "], ["진열장 선반 위에 줄을 맞추어 ", "진열대 선반에 나란히 줄지어 "], ["같게 하려고 할 때, ", "동일하게 맞추고자 할 때, "], ["최대 몇 개의 선반이 필요한지 ", "필요한 선반은 최대 몇 개인지 "], ["서로 맞물려 돌아간다.", "서로 맞물려서 회전한다."], ["회전하기 시작하여 ", "돌아가기 시작한 뒤 "], ["몇 바퀴 회전하는지 ", "총 몇 바퀴를 도는지 "], ["배가 되는 때는 몇 년 후인지 ", "배가 되는 시점은 몇 년 뒤인지 "], ["올해 ", "현재 "], ["어머니의 나이는 ", "어머니 나이는 "], ["소수이다.)", "소수로 정한다.)"], ["다음 식 ", "아래에 제시된 식 "], ["홀수일 때의 식을 ", "홀수인 경우의 식을 "], ["짝수일 때의 식을 ", "짝수인 경우의 식을 "], ["라 하자. ", "라고 할 때, "], ["세 변의 길이가 각각 ", "세 변 길이가 차례대로 "], ["삼각형을 그리려고 한다.", "삼각형을 만들고자 한다."], ["가능한 자연수 ", "조건을 만족하는 자연수 "], ["의 약수는 ", "의 모든 약수는 "], ["그중 ", "이 가운데 "], ["의 소인수의 합을 구하시오.", "의 소인수를 모두 더한 값을 계산하여라."], ["최소공배수를 고르시오.", "최소공배수가 무엇인지 선택하시오."], ["최대공약수를 고르시오.", "최대공약수가 무엇인지 선택하시오."], ["다음 계산식 중 옳은 식의 개수를 구하시오.", "아래에 제시된 계산식 가운데 계산 결과가 바른 식이 모두 몇 개인지 답하여라."], ["다음 중 좌표평면에 대한 옳은 설명의 개수를 구하시오.", "아래에서 좌표평면에 관한 바른 설명이 모두 몇 개인지 답하여라."], ["어느 사분면에도 속하지 않는다.", "어떤 사분면에도 포함되지 않는다."], ["어떤 다면체는 밑면이 하나이고 옆면의 모양이 모두 삼각형이며,", "어느 다면체는 밑면이 1개뿐이고 옆면이 전부 삼각형 모양이며,"], ["이 다면체의 이름을 ", "이 입체도형의 명칭을 "], ["탁구 동호회와 사진 동호회에 ", "탁구 동아리와 사진 동아리에 "], ["탁구 동호회는 ", "탁구 동아리는 "], ["사진 동호회는 ", "사진 동아리는 "], ["정기 모임을 한다.", "정기 모임을 가진다."], ["정기 모임을 하는 것은 며칠 후인지 ", "모임을 함께 여는 날은 며칠 뒤인지 "], ["한 꼭짓점에서 대각선을 그어 나눈 삼각형이 ", "하나의 꼭짓점에서 대각선을 그어 분할한 삼각형이 "], ["다각형이 있다. 이 다각형의 대각선은 ", "다각형에서 전체 대각선은 "], ["직육면체 모양의 그릇에 물을 가득 채운 후, 그릇을 기울여 물을 흘려 보냈더니 ", "직육면체 형태의 용기에 물을 끝까지 채운 뒤 기울여서 물을 쏟아내었더니 "], ["흘려 보낸 물의 양을 ", "쏟아낸 물의 부피를 "], ["왼쪽에 있는 수와 오른쪽에 있는 수의 합이 가운데 수가 되도록 계속해서 수를 적었다.", "양옆에 놓인 두 수의 합이 가운데 수가 되는 규칙으로 수를 차례대로 나열했다."], ["첫 번째의 수 ", "첫 번째 수 "], ["두 번째의 수 ", "두 번째 수 "], ["세 번째의 수 ", "세 번째 수 "], ["번째에 나오는 수를 ", "번째 위치에 오는 수를 "], ["다음 설명 중에서 ", "아래에 제시된 설명 가운데 "], ["다음 설명 중 ", "제시된 내용 가운데 "], ["다음 그림에서 ", "아래에 제시된 그림에서 "], ["다음 그림과 같이 ", "아래 그림에 나타난 것처럼 "], ["다음 그림과 같은 ", "아래 그림에 주어진 것과 같은 "], ["다음 그림은 ", "아래에 제시된 그림은 "], ["다음 바둑판에서 ", "아래 바둑판 모양에서 "], ["다음 표는 ", "아래에 정리된 표는 "], ["다음 표에서 ", "아래의 표를 보고 "], ["다음 표의 ", "아래에 제시된 표에서 "], ["다음 수 중에서 ", "제시된 수들 가운데 "], ["다음 수 중 ", "주어진 수 가운데 "], ["다음 수를 ", "아래에 주어진 수들을 "], ["다음 중에서 ", "아래의 항목 가운데 "], ["다음 중 ", "아래에서 "], ["다음 식을 ", "주어진 식을 "], ["다음 식의 값을 ", "주어진 식을 계산한 값을 "], ["다음 식의 계산 결과를 ", "아래 식을 계산한 결과를 "], ["다음 식의 그래프 중 ", "아래 식들의 그래프 가운데 "], ["다음 식 중 ", "아래에 제시된 식 가운데 "], ["다음 관계식 중에서 ", "아래에 주어진 관계식 가운데 "], ["그 그래프가 ", "그래프가 "], ["사분면을 지나는 것의 개수를 구하시오.", "사분면을 통과하는 식이 몇 개인지 답하여라."], ["사이의 관계를 나타내는 식의 그래프가 ", "간의 관계식을 그린 그래프가 "], ["여러 주머니에 나누어 담으려고 한다.", "여러 개의 주머니에 나누어 담고자 한다."], ["마지막 주머니를 제외한 모든 주머니에는 ", "맨 마지막 주머니를 뺀 나머지 주머니에는 "], ["구슬을 남기지 않고 담을 수 있는 주머니의 개수의 최댓값을 ", "구슬이 남지 않도록 담을 때 주머니 수의 최댓값을 "], ["어떤 구의 반지름의 길이를 ", "한 구에서 반지름 길이를 "], ["배 늘이면 겉넓이는 몇 배가 되는지 구하시오.", "배로 늘릴 경우 겉넓이는 몇 배로 커지는지 구하여라."], ["다음 관계식 중 ", "아래의 관계식 가운데 "], ["다음 문장 중 ", "아래의 문장 가운데 "], ["다음 ㄱ~ㅁ 중 ", "아래의 ㄱ~ㅁ 가운데 "], ["다음은 ", "아래에 제시된 내용은 "], ["다음 계산 과정에서 ", "아래의 계산 과정을 보고 "], ["다음 계산 과정의 ", "아래에 제시된 계산 과정의 "], ["다음 계산 결과를 ", "아래 식을 계산한 결과를 "], ["다음 일차방정식의 해를 ", "주어진 일차방정식을 만족하는 해를 "], ["다음 일차방정식 ", "주어진 일차방정식 "], ["다음 일차방정식을 ", "주어진 일차방정식을 "], ["다음 부등식을 ", "주어진 부등식을 "], ["다음 그래프는 ", "아래의 그래프는 "], ["다음 자료는 ", "아래에 주어진 자료는 "], ["다음 전개도를 ", "제시된 전개도를 "], ["다음 입체도형 중 ", "아래의 입체도형 가운데 "], ["다음 다각형에 대한 ", "주어진 다각형의 "], ["다음 조건을 ", "아래의 조건을 "], ["오른쪽 그림과 같이 ", "제시된 그림과 같이 "], ["오른쪽 그림에서 ", "제시된 그림에서 "], ["옳지 않은 것을 고르시오.", "바르지 않은 것을 선택하시오."], ["옳지 않은 설명을 고르시오.", "틀린 설명을 선택하시오."], ["틀린 것을 고르시오.", "올바르지 않은 것을 선택하시오."], ["옳은 것을 고르시오.", "올바른 것을 선택하시오."], ["옳은 설명을 고르시오.", "바른 설명을 선택하시오."], ["옳은 설명을 모두 고르시오.", "바른 설명을 전부 선택하시오."], ["옳은 설명 두 개를 짝지은 것을 고르시오.", "올바른 설명 2가지를 묶은 것을 선택하시오."], ["옳은 문장만으로 짝지은 것을 고르시오.", "바른 문장끼리 짝을 지은 것을 선택하시오."], ["바르게 나타낸 것을 고르시오.", "알맞게 표현한 것을 선택하시오."], ["바르게 짝 지은 것을 고르시오.", "올바르게 연결한 것을 선택하시오."], ["바르게 짝지어진 것을 고르시오.", "올바르게 연결된 것을 선택하시오."], ["바르게 묶은 것을 고르시오.", "올바르게 묶어 놓은 것을 선택하시오."], ["모두 묶은 것을 고르시오.", "전부 묶어 놓은 것을 선택하시오."], ["짝지은 것 중 옳지 않은 것을 고르시오.", "연결한 것 가운데 틀린 것을 선택하시오."], ["작은 것부터 차례대로 나열한 것을 고르시오.", "크기가 작은 순서대로 나열한 것을 선택하시오."], ["작은 수부터 차례대로 나열한 것을 고르시오.", "크기가 작은 순서대로 배열한 것을 선택하시오."], ["큰 수부터 차례대로 나열할 때 ", "크기가 큰 순서대로 배열할 때 "], ["작은 것부터 차례로 나열하면 ", "크기가 작은 순서대로 배열할 때 "], ["작은 수부터 차례대로 나열할 때의 ", "크기가 작은 순서대로 배열할 때의 "], ["가장 큰 것을 고르시오.", "제일 큰 것을 선택하시오."], ["가장 작은 것을 고르시오.", "제일 작은 것을 선택하시오."], ["모두 몇 개인지 구하시오.", "전체 몇 개인지 답하시오."], ["몇 개인지 구하시오.", "총 몇 개가 있는지 구하여라."], ["의 개수를 구하시오.", "의 총 개수를 구하여라."], ["개수를 구하시오.", "개수가 몇 개인지 구하여라."], ["크기를 구하시오.", "크기가 얼마인지 구하여라."], ["길이를 구하시오.", "길이가 얼마인지 구하여라."], ["넓이를 구하시오.", "넓이가 얼마인지 구하여라."], ["부피를 구하시오.", "부피가 얼마인지 구하여라."], ["겉넓이를 구하시오.", "겉넓이가 얼마인지 구하여라."], ["좌표를 고르시오.", "좌표를 바르게 선택하시오."], ["값을 구하시오.", "값을 계산하여라."], ["값을 고르시오.", "값을 선택하여라."], [" 구하시오.", " 구하여라."], [" 고르시오.", " 선택하시오."], [" 나타내시오.", " 표현하시오."], [" 찾으시오.", " 찾아 쓰시오."], ["색칠한 부분의 ", "어둡게 칠한 영역의 "], ["어두운 부분의 ", "색칠된 영역의 "], ["빗금 친 부분의 ", "어둡게 표시된 영역의 "], ["남는 부분 없이 ", "자투리가 남지 않게 "], ["빈틈없이 ", "빈 공간 없이 "], ["정기 점검을 한다.", "정기적인 점검을 진행한다."], ["정기 점검을 ", "시설 점검을 "], ["함께 열렸다면", "동시에 개최되었다면"], ["처음으로 다시 ", "최초로 다시 "], ["나타낸 것이다.", "그려 놓은 것이다."], ["조사하여 나타낸 ", "조사해 정리한 "], ["소인수분해하여 ", "소인수분해한 결과 "], ["소인수분해한 결과가 ", "소인수분해하였을 때 "], ["어떤 자연수의 제곱이 되도록", "자연수의 제곱수가 되게"], ["어떤 자연수의 제곱이 되게", "자연수의 제곱수가 되도록"], ["가장 작은 자연수", "제일 작은 자연수"], ["가장 큰 자연수", "제일 큰 자연수"], ["가장 작은 수", "제일 작은 수"], ["가장 큰 수", "제일 큰 수"], ["가장 높은 ", "제일 높은 "], ["가장 낮은 ", "제일 낮은 "], ["가장 많은 ", "제일 많은 "], ["가장 적은 ", "제일 적은 "], ["회전축을 포함하는 평면으로 자른 단면", "회전축을 지나도록 평면으로 자른 단면"], ["회전축에 수직인 평면으로 자른 단면", "회전축과 수직을 이루는 평면으로 자른 단면"], ["서로 평행할 때", "평행한 상태일 때"], ["서로 합동일 때", "합동인 관계일 때"], ["전개도를 접어 ", "주어진 전개도를 접어서 "], ["계산 결과가 ", "계산한 값이 "], ["알맞은 수를 ", "들어갈 수를 "], ["알맞은 것은?", "적절한 것은?"], ["알맞은 것을 ", "적절한 것을 "], ["알맞은 그래프를 ", "가장 적절한 그래프를 "], ["에 대한 설명으로 ", "에 관한 설명 가운데 "], ["에 대한 설명 중 ", "에 관한 내용 가운데 "], ["에 대한 설명이다.", "을 설명한 것이다."], ["에 대한 ", "에 관한 "], ["의 개수를 ", "의 수를 "], ["둘레의 ", "테두리 전체의 "], ["차례로 나타낸 것을 ", "순서대로 짝지은 것을 "], ["단, 단위 ", "단위는 제외하며 "], [" 하려고 한다.", " 하고자 한다."], [" 만들려고 한다.", " 만들고자 한다."], [" 놓으려고 한다.", " 배치하고자 한다."], [" 나누어 주려고 한다.", " 배분하고자 한다."], ["남김없이 ", "하나도 남기지 않고 "], ["남는 사람 없이 ", "빠지는 인원 없이 "], ["똑같이 나누어 주", "동일한 수로 배분해 주"], ["나누어 담", "분배해 담"], ["나누어 주", "배분해 주"], ["구성된 ", "이루어진 "], [" 중에서 ", " 가운데 "], ["보다 크고 ", "초과이며 "], ["보다 작은 ", "미만인 "], ["이 중 ", "이 가운데 "], ["그 뒤 ", "그 이후 "], ["이때 ", "이 경우 "], ["가능한 한 ", "최대한 "], ["되도록 많은 ", "가장 많은 "], ["되도록 하는 ", "만족시키는 "], ["걸린다고 한다.", "소요된다."], ["동시에 ", "한꺼번에 "], ["함께 ", "같이 "], ["같은 크기의 ", "동일한 크기의 "], ["일정한 간격으로 ", "정해진 간격마다 "], ["반복된다.", "되풀이된다."], ["조건을 만족하는 ", "주어진 조건에 맞는 "], ["어떤 자연수", "어느 자연수"], [" 가 되었다.", " 가 나왔다."], ["몇 명에게 ", "몇 사람에게 "], ["수들의 합을 ", "수들을 모두 더한 값을 "], ["합은 얼마인지 ", "합이 몇인지 "], ["하였다.", "했다."], ["되었다.", "됐다."], [" 사이에 있는 ", " 사이의 "], [" 사이의 거리가 ", " 간 거리가 "], [" 절댓값이 같을 때,", " 절댓값이 동일할 때,"], [" 마주 보는 면에 ", " 서로 마주 보는 면에 "], [" 두 수의 곱은 ", " 두 수의 곱이 "], [" 두 수의 합은 ", " 두 수의 합이 "], [" 두 수의 곱을 ", " 두 수를 곱한 값을 "], ["세 수 ", "주어진 세 개의 수 "], ["두 자연수 중 ", "두 개의 자연수 가운데 "], ["두 일차방정식 ", "주어진 두 일차방정식 "], ["두 정수 ", "두 개의 정수 "], ["두 유리수 ", "두 개의 유리수 "], ["원에 샀다.", "원에 구입했다."], ["할인을 받았을 때", "할인을 적용받았을 때"], ["비기는 경우 없이 ", "무승부 없이 "], ["올라가고 ", "올라가며 "], ["내려가고 ", "내려가며 "], ["온도를 나타낼 때 ", "기온을 표기할 때 "], ["사용하고 ", "쓰며 "], ["사용한다.", "쓴다."], ["기구를 탔다.", "놀이기구에 탑승했다."], ["놀이공원에 가서 ", "테마파크에 방문해 "], ["의 해가 같을 때,", "의 해가 서로 일치할 때,"], ["가득 찬다.", "완전히 채워진다."], ["할인하여 판매한다.", "할인해 판매 중이다."], ["거스름돈을 나타내는 식을 ", "거스름돈을 표현한 식을 "], ["나타내는 식을 ", "표현한 식을 "], ["표준 체중은 ", "적정 몸무게는 "], ["작다고 할 때,", "작은 수라고 하면,"], ["크다고 할 때,", "큰 수라고 하면,"], ["이동한다.", "움직인다."], ["기약분수로 나타내면 ", "기약분수 꼴로 고치면 "], ["최대공약수가 ", "최대공약수의 값이 "], ["최소공배수가 ", "최소공배수의 값이 "], ["최대공약수와 최소공배수", "두 수의 최대공약수 및 최소공배수"], ["기록 내용을 ", "측정 기록을 "], ["양의 부호 ", "플러스 부호 "], ["음의 부호 ", "마이너스 부호 "], ["사용하여 수로 ", "이용해 숫자로 "], ["사용하여 나타낼 ", "이용해 표현할 "], ["걸린 시간과 ", "소요된 시간과 "], ["하나의 숫자를 생각하여 ", "임의의 수 하나를 정한 뒤 "], ["처음 생각한 수를 ", "맨 처음 정한 수를 "], ["가로, 세로, 대각선에 놓인 ", "가로와 세로 및 대각선 방향의 "], ["빈칸을 채울 때,", "빈칸에 수를 채워 넣을 때,"], ["다음 순서에 따라 ", "아래의 절차대로 "], ["계산했을 때 나오는 결과를 ", "연산한 뒤 얻어지는 값을 "], ["정비례 관계 ", "정비례하는 관계식 "], ["반비례 관계 ", "반비례하는 관계식 "], ["사이의 관계식을 ", "간의 관계식을 "], ["지나는 식의 개수를 구하시오.", "통과하는 식이 모두 몇 개인지 구하여라."], ["지나는 식은 ", "통과하는 식은 "], ["지나는 것을 ", "통과하는 것을 "], ["지날 때,", "통과할 때,"], ["위에 있고 ", "위에 놓여 있으며 "], ["위에 있는 ", "위에 놓인 "], ["몇 사분면 위의 점인지 ", "어느 사분면에 속하는 점인지 "], ["이야기가 실려 있다.", "문제가 수록되어 있다."], ["작년에 비하여 ", "전년도와 비교해 "], ["증가하여 ", "늘어나서 "], ["감소하고 ", "줄어들고 "], ["유리수 중 ", "유리수 가운데 "], ["기구", "놀이기구"], ["자전거 운동을 한 후 ", "자전거를 탄 직후 "], ["맥박 수는 ", "심박수는 "], ["섭씨온도로 나타내면 ", "섭씨온도로 환산하면 "], ["산업용 로봇 ", "자동화 로봇 "], ["자동차를 완성한다.", "차량 한 대를 조립한다."], ["완성한다.", "마친다."], ["한동안 급격히 오르다가 ", "일정 시간 가파르게 상승하다가 "], ["잠시 변화가 없었고, ", "잠깐 유지된 뒤 "], ["다시 올랐다.", "재차 상승했다."], ["다음 그림의 ", "아래에 제시된 그림의 "], ["다음 계산식 중 옳은 식의 개수를 구하시오.", "아래에 제시된 계산식 가운데 계산 결과가 바른 식이 모두 몇 개인지 답하여라."], ["다음 계산식 중 ", "아래 계산식 가운데 "], ["다음 조건 중 ", "아래의 조건 가운데 "], ["다음 조건이 ", "아래의 조건이 "], ["반지름의 길이가 ", "반지름이 "], ["모든 면이 합동인 ", "각 면이 모두 합동인 "], ["한 꼭짓점에 모인 면의 개수가 ", "한 꼭짓점에 모이는 면의 수가 "], ["내부의 한 점에서 ", "안쪽에 위치한 한 점으로부터 "], ["각 꼭짓점을 잇는 선분을 그었더니 ", "모든 꼭짓점을 선분으로 연결했더니 "], ["한 꼭짓점에서 그을 수 있는 대각선의 개수와 ", "한 꼭짓점에서 그은 대각선의 수와 "], ["생기는 삼각형의 개수의 합이 ", "만들어지는 삼각형의 수의 합이 "], ["세 음의 정수의 곱이 ", "세 개의 음의 정수를 곱한 값이 "], ["두 변수 ", "두 개의 변수 "], ["정비례하고 ", "정비례 관계이고 "], ["같은 방향으로 ", "동일한 방향으로 "], ["주사위를 던져 짝수의 눈이 나오면 ", "주사위 한 개를 굴려 짝수가 나오면 "], ["홀수의 눈이 나오면 ", "홀수가 나오면 "], ["매일 문을 여는 도서관에 ", "연중무휴로 운영하는 도서관에 "], ["서로 만났다고 한다.", "마주쳤다고 한다."], ["둥근 탁자에 둘러앉았다.", "원형 탁자에 둘러앉아 있다."], ["악수하는 총횟수를 ", "악수가 이루어지는 전체 횟수를 "], ["회전축과 직각으로 만나는 평면으로 잘랐을 때,", "회전축에 수직인 평면으로 자를 경우,"], ["자르는 위치가 달라도 ", "자르는 위치에 상관없이 "], ["한 바퀴 회전시켜 만든 것이다.", "일회전하여 얻은 도형이다."], ["각 보기에 표시된 직선을 회전축으로 할 때,", "보기에 나타낸 직선을 축으로 하여 회전시킬 때,"], ["삼각형을 하나로 작도할 수 있는 조건을 ", "단 하나의 삼각형으로 정해지는 조건을 "], ["합동인 삼각형을 작도하기에 필요한 조건이 아닌 것을 ", "합동인 삼각형을 그릴 때 불필요한 조건을 "], ["반드시 합동이라고 할 수 없는 것을 ", "항상 합동이 되지는 않는 것을 "], ["문자를 사용한 식으로 ", "문자가 포함된 식으로 "], ["할인해서 구입한 가격을 ", "할인받아 구매한 금액을 "], ["적립해 준다.", "적립해 주고 있다."], ["몇 잔 사야 하는지 ", "최소 몇 잔을 구매해야 하는지 "], ["만큼 큰 수와 ", "만큼 더 큰 수와 "], ["만큼 큰 수의 곱을 ", "만큼 더 큰 수를 곱한 값을 "], ["길이가 $", "각 변의 길이가 $"], ["정다면체의 이름을 ", "정다면체가 무엇인지 "], ["나누어졌다.", "분할되었다."], ["주어진 ", "제시된 "], ["두 분수 ", "두 개의 분수 "], ["어느 것에 곱해도 그 결과가 자연수가 되는 ", "어느 쪽에 곱하더라도 자연수가 되도록 하는 "], ["의 어느 것에 곱하여도 자연수가 되는 ", " 가운데 어느 수에 곱해도 자연수가 되게 하는 "], ["모두 자연수가 되게 하는 ", "전부 자연수가 되도록 만드는 "], ["값이 아닌 것을 ", "값이 될 수 없는 것을 "], ["소인수분해 할 때,", "소인수분해를 할 때,"], ["소인수분해할 때,", "소인수분해를 할 때,"], ["지수를 ", "지수 값을 "], ["가장 가까운 정수를 ", "제일 가까이 위치한 정수를 "], ["의 역수와 ", "의 역수에 대하여 "], ["의 역수의 곱을 ", "의 역수를 곱한 결과를 "], ["두 자리 자연수가 있다.", "두 자리로 이루어진 자연수가 존재한다."], ["십의 자리 숫자와 일의 자리 숫자를 바꾸면 ", "십의 자리와 일의 자리 숫자를 서로 맞바꾸면 "], ["처음 수보다 ", "원래의 수보다 "], ["좌표평면 위의 ", "좌표평면상에 위치한 "], ["꼭짓점으로 하는 ", "꼭짓점으로 삼는 "], ["올리기로 했다.", "게시하기로 약속했다."], ["구하였더니 ", "계산하였더니 "], ["이었다.", "으로 나왔다."], ["의 총수를 구하여라.", "의 총 개수를 구하여라."], ["로 가는 데 소요된 시간과 ", "로 이동할 때 걸리는 시간과 "], ["는 각각 ", "가 차례대로 "], [" 위의 점이다.", " 위에 놓인 점이다."], [" 중 한 수에 ", " 가운데 한 개의 수에 "], ["을 모두 자연수가 ", "이 모두 자연수가 "], ["자연수 $n$의 ", "자연수 $n$이 가질 수 있는 "], ["양수를 ", "양의 유리수를 "], ["분수를 ", "기약분수를 "], ["다음 도수분포표는 ", "아래에 정리된 도수분포표는 "], ["다음을 모두 만족시키는 ", "아래의 세 조건을 전부 만족하는 "], ["입체도형의 이름을 ", "입체도형이 무엇인지 "], ["수학 점수를 조사하였더니 ", "수학 성적을 집계한 결과 "], ["상대도수의 비를 ", "상대도수의 비율을 "], ["어느 중학교의 ", "한 중학교의 "], ["남학생과 여학생은 각각 ", "남학생 수와 여학생 수가 차례대로 "], ["항상 옳은 등식을 ", "언제나 성립하는 등식을 "], ["면의 개수가 ", "전체 면의 수가 "], ["모서리의 개수와 꼭짓점의 개수의 합을 ", "모서리 수와 꼭짓점 수를 합한 값을 "], ["도수분포다각형을 보고, ", "도수분포다각형에서 "], ["다음 보기에서 ", "제시된 보기 가운데 "], ["상대도수다각형으로 나타내었다.", "상대도수다각형 형태로 그렸다."], ["상대도수 분포를 나타내었다.", "상대도수 분포 그래프를 그렸다."], ["하루 평균 동영상 시청 시간 분포를 ", "일일 평균 영상 시청 시간의 분포를 "], ["전체 학생 수가 서로 다른 두 학급 ", "전체 인원이 각기 다른 두 반 "], ["전체 도수의 비는 ", "총 도수의 비율이 "], ["같은 계급에서 도수의 비는 ", "동일한 계급에 속한 도수의 비율이 "], ["가장 간단한 자연수의 비로 ", "가장 작은 자연수의 비율로 "], ["몸무게를 조사한 결과,", "체중을 조사해 보니"], ["계급의 학생 수가 ", "계급에 속하는 학생이 "], ["회원 수는 모두 ", "전체 회원이 총 "], ["더 많다. 남자 회원 수를 ", "많을 때, 남자 회원이 몇 명인지 "], ["환경 정화 활동을 하면 ", "봉사 활동을 진행하면 "], ["걸리는 날수를 ", "소요되는 일수를 "], ["압력 $x$기압에 반비례한다.", "압력 $x$기압과 반비례 관계를 이룬다."], ["두 반 ", "두 개의 반 "], ["에 관한 상대도수 분포표이다.", "을 정리한 상대도수 분포표이다."], ["조사한 것이다.", "조사해 정리한 표이다."], ["도수분포다각형의 일부가 찢어져 보이지 않는다.", "도수분포다각형 가운데 일부 구간이 훼손되어 가려져 있다."], ["컴퓨터 한글 타수를 ", "한글 타자 속도를 "], ["선분의 길이가 $", "주어진 선분 중 길이가 $"], ["모두 짝 지은 것을 ", "전부 짝지은 것을 "], ["으로 나타낸 것을 ", " 꼴로 표현한 것을 "], ["을 소인수분해하여 ", "을 소인수들의 곱으로 분해하여 "], ["다음 일차방정식의 해 ", "아래에 주어진 일차방정식을 푸는 해 "], ["다음 방정식 ㄱ~ㅁ 중 ", "아래에 제시된 방정식 ㄱ~ㅁ 가운데 "], ["어느 교회에서 ", "한 교회에서 "], ["주민들에게 선물을 전달하는데 ", "이웃들에게 선물 상자를 나누어 줄 때 "], ["다항식 ", "주어진 다항식 "], ["상수항을 ", "상수항의 값을 "], ["정가가 $x$만 원인 전자제품의 ", "정가가 $x$만 원으로 책정된 전자제품의 "], ["판매 가격을 선택하시오.", "실제 판매 금액이 얼마인지 선택하시오."], ["밑면의 반지름이 ", "밑면 반지름의 길이가 "], ["원뿔 모양의 그릇에 ", "원뿔 형태로 된 용기에 "], ["일주일 동안 운동 시간을 ", "주간 운동 시간을 "], ["상대도수의 분포를 나타낸 그래프를 보고,", "상대도수 분포 그래프를 바탕으로"], ["상대도수 그래프를 보고,", "상대도수 분포 그래프를 바탕으로"], ["길이가 $", "네 선분의 길이가 각각 $"], ["인 네 선분 중 ", "인 네 개의 선분 가운데 "], ["서로 다른 세 선분으로 만들 수 있는 삼각형은 ", "서로 다른 세 개의 선분을 골라 만들 수 있는 삼각형이 "], ["같은 온도에서 기체의 부피 ", "일정한 온도에서 기체의 부피 "], ["기압에 반비례한다.", "기압과 반비례 관계를 이룬다."], ["어떤 기체의 부피가 ", "어느 기체의 부피가 "], ["일 때 압력은 ", "인 경우 압력은 "], ["일 때 압력을 ", "인 경우의 압력을 "], ["어떤 정다면체는 ", "어느 정다면체는 "], ["모든 면이 서로 합동인 정삼각형이고,", "각 면이 전부 합동인 정삼각형으로 이루어져 있으며,"], ["각 꼭짓점에 ", "한 꼭짓점마다 "], ["이 정다면체를 ", "이 입체도형을 "], ["한 꼭짓점에서 그을 수 있는 대각선의 개수가 ", "하나의 꼭짓점에서 그을 수 있는 대각선 수가 "], ["다각형의 전체 대각선 수를 ", "다각형에서 대각선의 총 개수를 "], ["다음 계산식 중 옳은 식의 ", "아래에 제시된 계산식 가운데 계산 결과가 바른 식의 "], ["어느 다각형의 꼭짓점 수를 ", "어떤 다각형에서 꼭짓점의 개수를 "], ["한 꼭짓점에서 그을 수 있는 대각선 수를 ", "한 꼭짓점에서 그은 대각선의 개수를 "], ["생기는 삼각형 수를 ", "만들어지는 삼각형의 개수를 "], ["만족하는 다각형을 ", "만족시키는 다각형이 무엇인지 "], ["사흘 동안 학습지 한 묶음의 문제를 모두 풀었다.", "3일 동안 문제집 한 권의 문항을 전부 풀었다."], ["첫째 날에는 전체 문제의 ", "첫날에는 전체 문항의 "], ["둘째 날에는 전체 문제의 ", "둘째 날에는 전체 문항의 "], ["이 학습지의 전체 문제 수를 ", "이 문제집의 전체 문항 수를 "]];
  for (let i = 0; i < rules.length; i++) {
    const [a, b] = rules[i];
    if (s.includes(a)) s = s.split(a).join(b);
  }
  s = s.replace(/일 때,/g, '인 경우,');
  s = s.replace(/이라 할 때,/g, '이라고 하면,');
  s = s.replace(/라고 할 때,/g, '라 하면,');
  s = s.replace(/에 대하여 /g, '에 관하여 ');
  s = s.replace(/에 대해 /g, '에 관해 ');
  s = s.replace(/으로 나눈 나머지/g, '로 나누었을 때의 나머지');
  s = s.replace(/\uE000(\d+)\uE001/g, (_, idx) => tokens[Number(idx)]);
  return s;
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
"f1_72_01_01_m1_f11a_u4_1_1_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const mode = pick([[3,'삼각기둥',6,9],[4,'사각기둥',8,12],[5,'오각기둥',10,15],[4,'사각뿔',5,8],[6,'육각뿔',7,12]]);
const fig = mode[1].includes('뿔') ? figPyramid(mode[0], 'P', ['A','B','C','D','E','F'].slice(0,mode[0])) : figPrism(mode[0], ['A','B','C','D','E','F'].slice(0,mode[0]), ['G','H','I','J','K','L'].slice(0,mode[0]));
return {
  stem: `다음 그림의 ${mode[1]}에서 교점의 개수와 교선의 개수의 합을 구하시오.`,
  figure: fig,
  answer: String(mode[2] + mode[3]),
  solution: `${mode[1]}에서 교점(꼭짓점)은 $${mode[2]}$개, 교선(모서리)은 $${mode[3]}$개이므로 합은 $${mode[2]}+${mode[3]}=${mode[2]+mode[3]}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f11a_u4_1_1_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.15,label:'A'},{t:0.5,label:'B'},{t:0.85,label:'C'}], [], {lineLabel:'l'});
const ansTxt = '$\\overrightarrow{AB}$와 $\\overrightarrow{AC}$';
const opts = shuffle(['$\\overrightarrow{AB}$와 $\\overrightarrow{BA}$', ansTxt, '$\\overrightarrow{BC}$와 $\\overrightarrow{CB}$', '$\\overrightarrow{CA}$와 $\\overrightarrow{BA}$', '$\\overrightarrow{BA}$와 $\\overrightarrow{BC}$']);
return {
  stem: `다음 그림에서 직선 $l$ 위에 점 $A$, $B$, $C$가 차례로 놓여 있다. 같은 반직선을 나타내는 것을 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(ansTxt)],
  solution: `시작점이 $A$로 같고 방향이 오른쪽으로 같은 반직선은 $\\overrightarrow{AB}$와 $\\overrightarrow{AC}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f11a_u4_1_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(3, 8);
const ad = 4 * k, ac = 3 * k;
const fig = figLinePts([{t:0.1,label:'A'},{t:0.5,label:'B'},{t:0.7,label:'C'},{t:0.9,label:'D'}], [{from:'A',to:'D',label:`${ad} cm`}], {segOnly:true});
return {
  stem: `다음 그림에서 선분 $AD$의 길이는 $${ad}\\,\\mathrm{cm}$이고, 점 $B$는 선분 $AD$의 중점이다. 점 $C$는 선분 $BD$의 중점일 때, 선분 $AC$의 길이를 구하시오.`,
  figure: fig,
  answer: String(ac),
  solution: `$\\overline{AB}=\\overline{BD}=${2*k}\\,\\mathrm{cm}$이고 $\\overline{BC}=\\dfrac{1}{2}\\overline{BD}=${k}\\,\\mathrm{cm}$이므로 $\\overline{AC}=${2*k}+${k}=${ac}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f11a_u4_1_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const angs = [randInt(20, 85), 90, randInt(95, 165), 180];
const sh = shuffle(angs);
return {
  stem: `$${sh[0]}°$, $${sh[1]}°$, $${sh[2]}°$, $${sh[3]}°$ 중 둔각은 몇 개인지 구하시오.`,
  answer: '1',
  solution: `둔각은 $90°$보다 크고 $180°$보다 작은 각이므로 $${angs[2]}°$의 $1$개이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f11a_u4_1_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(35, 58), y = randInt(25, 45);
const a = 180 - x - y, b = x;
const fig = figRaysO(
  [{deg:0},{deg:180},{deg:x},{deg:180+x},{deg:x+a},{deg:180+x+a}],
  [{a1:0,a2:x,label:`${x}°`},{a1:x,a2:x+a,label:'a'},{a1:x+a,a2:180,label:`${y}°`},{a1:180,a2:180+x,label:'b'}],
  [], {oLabel:false}
);
const ansTxt = `$${a}°$, $${b}°$`;
const opts = shuffle([ansTxt, `$${a+10}°$, $${b}°$`, `$${a}°$, $${b+10}°$`, `$${a-10}°$, $${b}°$`, `$${b}°$, $${a}°$`]);
return {
  stem: `다음 그림에서 세 직선이 한 점에서 만나고 표시된 두 각의 크기가 $${x}°$, $${y}°$일 때, $\\angle a$와 $\\angle b$의 크기를 차례로 나타낸 것을 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(ansTxt)],
  solution: `평각 $180°$에서 $\\angle a=180°-(${x}°+${y}°)=${a}°$이고, 맞꼭지각 성질로 $\\angle b=${b}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f11a_u4_1_1_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(32, 46);
const out = 180 - 2 * x;
return {
  stem: `다음 그림에서 직사각형 모양의 종이띠를 접었다. 표시된 바깥쪽 각이 $${out}^\\circ$일 때, $\\angle x$의 크기를 구하시오.`,
  figure: figPaperFold(x, {botRight: 'x', botOpen: `${out}°`}),
  answer: String(x),
  solution: `접힌 두 각의 크기가 $\\angle x$로 같으므로 $2x+${out}=180$에서 $x=${x}^\\circ$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f11a_u4_1_1_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(5, 8), b = randInt(6, 9);
const fig = figOneTri({ a: 7, b: 6, c: 5.5, vLabels:['A','B','C'] });
return {
  stem: `다음 그림에서 삼각형의 모양과 크기를 하나로 정하는 조건은 ㉠~㉣ 중 모두 몇 개인지 구하시오.\n㉠ $\\overline{AB}=${a}$, $\\overline{BC}=${b}$, $\\overline{CA}=${a+b-2}$\n㉡ $\\overline{AB}=${a}$, $\\overline{AC}=${b}$, $\\angle B=50°$\n㉢ $\\overline{BC}=${b}$, $\\angle B=45°$, $\\angle C=70°$\n㉣ $\\angle A=60°$, $\\angle B=55°$, $\\angle C=65°$`,
  figure: fig,
  answer: '2',
  solution: `㉠(SSS)과 ㉢(ASA)만 삼각형을 하나로 정하므로 $2$개이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f11a_u4_1_2_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([3, 4, 5]);
const names = {3:'삼각기둥', 4:'사각기둥', 5:'오각기둥'};
const a = 2 * n, b = 3 * n;
return {
  stem: `다음 그림에서 ${names[n]}의 교점 수를 $a$개, 교선 수를 $b$개라 할 때, $a+b$를 구하시오.`,
  figure: figPrism(n, ['A','B','C','D','E'].slice(0,n), ['F','G','H','I','J'].slice(0,n)),
  answer: String(a + b),
  solution: `${names[n]}의 교점은 $a=${a}$개, 교선은 $b=${b}$개이므로 $a+b=${a+b}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f11a_u4_1_2_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.15,label:'P'},{t:0.5,label:'Q'},{t:0.85,label:'R'}], [], {lineLabel:'l'});
const ansTxt = '$\\overrightarrow{RP}$';
const opts = shuffle([ansTxt, '$\\overrightarrow{QR}$', '$\\overrightarrow{PQ}$', '$\\overrightarrow{PR}$', '$\\overrightarrow{QP}$']);
return {
  stem: `다음 그림에서 $\\overrightarrow{RQ}$와 같은 반직선을 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(ansTxt)],
  solution: `시작점이 $R$이고 왼쪽으로 향하는 반직선은 $\\overrightarrow{RP}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f11a_u4_1_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(4, 9), y = randInt(6, 12);
return {
  stem: `다음 그림에서 사다리꼴 $ABCD$의 점 $A$와 변 $BC$ 사이의 거리를 $x\\,\\mathrm{cm}$, 점 $B$와 변 $DC$ 사이의 거리를 $y\\,\\mathrm{cm}$라고 할 때, $x+y$의 값을 구하시오.`,
  figure: figQuadDist('trap', {h: `${x} cm`, bot: `${y} cm`, rightC: true}),
  answer: String(x + y),
  solution: `점 $A$와 변 $BC$ 사이의 거리는 $x=${x}$, 점 $B$와 변 $DC$ 사이의 거리는 $y=${y}$이므로 $x+y=${x}+${y}=${x+y}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f11a_u4_1_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const mn = randInt(5, 13);
const ac = 2 * mn;
const fig = figLinePts([{t:0.1,label:'A'},{t:0.3,label:'M'},{t:0.5,label:'B'},{t:0.7,label:'N'},{t:0.9,label:'C'}], [{from:'M',to:'N',label:`${mn} cm`}], {segOnly:true});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(ac + pick([-4,-2,2,4,6]));
const opts = shuffle([ac, ...wrongs]).map(v => `$${v}\\,\\mathrm{cm}$`);
return {
  stem: `다음 그림에서 $M$, $N$은 각각 선분 $AB$, $BC$의 중점이다. $\\overline{MN}=${mn}\\,\\mathrm{cm}$일 때 $\\overline{AC}$의 길이를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${ac}\\,\\mathrm{cm}$`)],
  solution: `$\\overline{AC}=2(\\overline{MB}+\\overline{BN})=2\\overline{MN}=2\\times${mn}=${ac}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f11a_u4_1_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a1 = randInt(25, 88), a2 = randInt(25, 88), o1 = randInt(92, 130), o2 = randInt(92, 130), o3 = randInt(92, 170);
const arr = shuffle([a1, a2, o1, o2, o3]);
return {
  stem: `다음 각의 크기 중 예각인 것의 개수를 구하시오. $${arr.join('°$, $')}°$`,
  answer: '2',
  solution: `$0°$보다 크고 $90°$보다 작은 예각은 $${a1}°$, $${a2}°$의 $2$개이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f11a_u4_1_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(25, 55), a = randInt(10, 25);
const right = 2 * x - a;
const fig = figRaysO([{deg:0},{deg:180},{deg:x},{deg:180+x}], [{a1:0,a2:x,label:`x+${right-x}`},{a1:180,a2:180+x,label:`2x-${a}`}], [], {oLabel:false});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(x + pick([-10,-5,5,10,15]));
const opts = shuffle([x, ...wrongs]).map(v => `$${v}°$`);
return {
  stem: `다음 그림에서 맞꼭지각의 성질을 이용하여 $\\angle x$의 크기를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${x}°$`)],
  solution: `맞꼭지각의 크기는 같으므로 $x+${right-x}=2x-${a}$에서 $x=${x}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f11a_u4_1_2_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(5, 9), b = randInt(a + 2, a + 6);
const cands = [b - a, b - a + 1, a + 2, b + 1, a + b - 2, a + b];
return {
  stem: `두 변의 길이가 $${a}\\,\\mathrm{cm}$, $${b}\\,\\mathrm{cm}$인 삼각형에서 다음 후보 중 세 번째 변의 길이 $x\\,\\mathrm{cm}$로 가능한 값의 개수를 구하시오. $${cands.join('$, $')}$`,
  answer: '4',
  solution: `$${b-a}<x<${a+b}$를 만족하는 값은 $${cands[1]}, ${cands[2]}, ${cands[3]}, ${cands[4]}$의 $4$개이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_1_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([3, 4, 5]);
const names = {3:'삼각기둥', 4:'사각기둥', 5:'오각기둥'};
const ans = 3 * n - 2 * n;
return {
  stem: `다음 그림에서 ${names[n]}의 교선의 개수에서 교점의 개수를 뺀 값을 구하시오.`,
  figure: figPrism(n, ['A','B','C','D','E'].slice(0,n), ['F','G','H','I','J'].slice(0,n)),
  answer: String(ans),
  solution: `교선 $${3*n}$개에서 교점 $${2*n}$개를 빼면 $${3*n}-${2*n}=${ans}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_1_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.15,label:'A'},{t:0.5,label:'B'},{t:0.85,label:'C'}], [], {lineLabel:'l'});
const bad = '$\\overrightarrow{AB}=\\overrightarrow{BA}$';
const opts = shuffle([bad, '$\\overleftrightarrow{AB}=\\overleftrightarrow{BC}$', '$\\overline{AB}=\\overline{BA}$', '$\\overrightarrow{AB}=\\overrightarrow{AC}$', '$\\overline{AC}=\\overline{CA}$']);
return {
  stem: `다음 그림에서 직선 $l$ 위에 세 점 $A$, $B$, $C$가 있을 때, 다음 중 옳지 않은 것을 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(bad)],
  solution: `반직선은 시작점과 방향이 모두 같아야 같으므로 ${bad}는 옳지 않다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const an = pick([8, 10, 12, 14, 16]);
const ab = an * 1.5;
const fig = figLinePts([{t:0.1,label:'A'},{t:0.37,label:'M'},{t:0.63,label:'N'},{t:0.9,label:'B'}], [{from:'A',to:'N',label:`${an} cm`}], {segOnly:true});
return {
  stem: `다음 그림에서 점 $M$은 선분 $AN$의 중점이고 점 $N$은 선분 $MB$의 중점이다. $\\overline{AN}=${an}\\,\\mathrm{cm}$일 때, 선분 $AB$의 길이를 구하시오.`,
  figure: fig,
  answer: String(ab),
  solution: `$\\overline{AM}=\\overline{MN}=\\overline{NB}=\\dfrac{1}{2}\\overline{AN}=${an/2}\\,\\mathrm{cm}$이므로 $\\overline{AB}=3\\times${an/2}=${ab}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(25, 65);
const ans = 90 - a;
const fig = figRaysO([{deg:180,label:'A'},{deg:0,label:'B'},{deg:180-a,label:'C'},{deg:90-a,label:'D'}], [{a1:180-a,a2:180,label:`${a}°`},{a1:0,a2:90-a,label:'?'}], [[90-a,180-a]], {flat:true});
return {
  stem: `다음 그림에서 $\\angle AOB$가 평각, $\\angle COD=90^\\circ$이고 $\\angle AOC=${a}^\\circ$일 때, $\\angle DOB$의 크기를 구하시오.`,
  figure: fig,
  answer: String(ans),
  solution: `$\\angle DOB=180°-90°-${a}°=${ans}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(35, 65), b = randInt(30, 55);
const x = 180 - a - b;
const fig = figRaysO([{deg:0},{deg:180},{deg:a},{deg:180+a},{deg:a+x},{deg:180+a+x}], [{a1:0,a2:a,label:`${a}°`},{a1:a,a2:a+x,label:'x'},{a1:a+x,a2:180,label:`${b}°`}], [], {oLabel:false});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(x + pick([-12,-6,6,12,18]));
const opts = shuffle([x, ...wrongs]).map(v => `$${v}^\\circ$`);
return {
  stem: `다음 그림에서 세 직선이 한 점에서 만날 때, $\\angle x$의 크기를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${x}^\\circ$`)],
  solution: `평각 $180°$에서 $\\angle x=180°-(${a}°+${b}°)=${x}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const step = randInt(2, 4);
const da = randInt(2, 4), db = randInt(1, 3);
const ans = (da + db) * step;
const fig = figGrid(7, 6, [{x:2, y:3-da, label:'A'}, {x:5, y:3+db, label:'B', dy:14}], 3);
return {
  stem: `다음 그림에서 한 눈금의 길이가 $${step}$인 모눈종이 위에 두 점 $A$, $B$와 직선 $l$이 있다. 점 $A$와 직선 $l$ 사이의 거리를 $a$, 점 $B$와 직선 $l$ 사이의 거리를 $b$라 할 때, $a+b$의 값을 구하시오.`,
  figure: fig,
  answer: String(ans),
  solution: `$a=${da}\\times${step}=${da*step}$, $b=${db}\\times${step}=${db*step}$이므로 $a+b=${ans}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_1_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(42, 68);
const a = 180 - 2 * x;
return {
  stem: `다음 그림에서 직사각형 모양의 종이를 접었을 때, 표시된 각의 크기가 $${a}°$이면 $\\angle x$의 크기를 구하시오.`,
  figure: figPaperFold(x, {botRight: 'x', botOpen: `${a}°`}),
  answer: String(x),
  solution: `접힌 두 각의 크기가 $\\angle x$로 같으므로 $2\\angle x+${a}°=180°$에서 $\\angle x=${x}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_1_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(5, 11), ang1 = randInt(40, 60), ang2 = randInt(50, 75), y = 180 - ang1 - ang2;
const fig = figOneTri({ a: 7, b: 6, c: 5.5, vLabels:['A','B','C'], sLabels:[`${x} cm`,`${x+2} cm`,`${x+1} cm`], aLabels:[`${ang1}°`,`${ang2}°`,''] });
const tot = x + y;
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(tot + pick([-6,-3,3,6,9]));
const opts = shuffle([tot, ...wrongs]).map(v => `$${v}$`);
return {
  stem: `다음 그림에서 삼각형 $ABC$의 $\\angle A$의 대변의 길이를 $x\\,\\mathrm{cm}$, 선분 $AB$의 대각의 크기를 $y^\\circ$라 할 때, $x+y$의 값을 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${tot}$`)],
  solution: `$\\angle A$의 대변은 $\\overline{BC}=${x}\\,\\mathrm{cm}$이고 $\\overline{AB}$의 대각은 $\\angle C=180°-(${ang1}°+${ang2}°)=${y}°$이므로 $x+y=${tot}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_1_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(5, 10), y = randInt(35, 65);
const t1 = { a: 7, b: 6, c: 5, vLabels:['A','B','C'], sLabels:[`x`,'',''], aLabels:['',`${y}°`,''] };
const t2 = { a: 7, b: 6, c: 5, vLabels:['D','E','F'], sLabels:[`${x}`,'',''], aLabels:['',`y°`,''] };
return {
  stem: `다음 그림에서 $\\triangle ABC\\cong\\triangle DEF$일 때, $x+y$의 값을 구하시오.`,
  figure: figTwoTris(t1, t2),
  answer: String(x + y),
  solution: `대응변과 대응각이 같으므로 $x=${x}$, $y=${y}$이고 $x+y=${x+y}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_2_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([4, 5, 6]);
const names = {4:'사각뿔', 5:'오각뿔', 6:'육각뿔'};
const v = n + 1, e = 2 * n;
return {
  stem: `다음 그림에서 밑면이 정${n===4?'사':n===5?'오':'육'}각형인 ${names[n]}의 교점 개수와 교선 개수의 합을 구하시오.`,
  figure: figPyramid(n === 5 ? 4 : n, 'P', ['A','B','C','D','E','F'].slice(0, n===5?4:n)),
  answer: String(v + e),
  solution: `교점은 $${v}$개, 교선은 $${e}$개이므로 합은 $${v}+${e}=${v+e}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_2_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([3, 4, 5]);
const ans = (n * (n - 1)) / 2;
const pts = [];
for (let i = 0; i < n; i++) {
  const ang = (i * 2 * Math.PI) / n;
  pts.push({x: 120 + 60*Math.cos(ang), y: 75 + 45*Math.sin(ang), label: String.fromCharCode(65+i)});
}
return {
  stem: `다음 그림에서 어느 세 점도 한 직선 위에 있지 않은 $${n}$개의 점 중 두 점을 이어 만들 수 있는 서로 다른 직선의 개수를 구하시오.`,
  figure: figDotsPlane(pts),
  answer: String(ans),
  solution: `서로 다른 직선의 개수는 $\\dfrac{${n}\\times(${n}-1)}{2}=${ans}$개이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const mn = randInt(2, 7);
const ab = 4 * mn;
const fig = figLinePts([{t:0.1,label:'A'},{t:0.5,label:'M'},{t:0.7,label:'N'},{t:0.9,label:'B'}], [{from:'M',to:'N',label:`${mn} cm`}], {segOnly:true});
return {
  stem: `다음 그림에서 점 $M$은 선분 $AB$의 중점이고, 점 $N$은 선분 $MB$의 중점이다. $\\overline{MN}=${mn}\\,\\mathrm{cm}$일 때, 선분 $AB$의 길이를 구하시오.`,
  figure: fig,
  answer: String(ab),
  solution: `$\\overline{MB}=2\\overline{MN}=${2*mn}\\,\\mathrm{cm}$이므로 $\\overline{AB}=2\\overline{MB}=${ab}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(30, 50), b = randInt(20, 40), x = 180 - a - b;
const fig = figRaysO([{deg:0},{deg:180},{deg:a},{deg:180+a},{deg:a+x},{deg:180+a+x}], [{a1:0,a2:a,label:`${a}°`},{a1:a,a2:a+x,label:'x'},{a1:a+x,a2:180,label:`${b}°`}], [], {oLabel:false});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(x + pick([-10,-5,5,10,15]));
const opts = shuffle([x, ...wrongs]).map(v => `$${v}^\\circ$`);
return {
  stem: `다음 그림에서 $\\angle x$의 크기를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${x}^\\circ$`)],
  solution: `평각의 크기는 $180°$이므로 $\\angle x=180°-${a}°-${b}°=${x}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(15, 25);
const a1 = 2 * x, a2 = 3 * x, a3 = 180 - 5 * x;
const fig = figRaysO([{deg:180},{deg:0},{deg:a1},{deg:a1+a2}], [{a1:0,a2:a1,label:`2x`},{a1:a1,a2:a1+a2,label:`3x`},{a1:a1+a2,a2:180,label:`${a3}°`}], [], {flat:true, oLabel:false});
return {
  stem: `다음 그림에서 $x$의 값을 구하시오.`,
  figure: fig,
  answer: String(x),
  solution: `평각의 크기는 $180°$이므로 $2x+3x+${a3}=180$, $5x=${180-a3}$에서 $x=${x}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.15,label:'A'},{t:0.5,label:'C'},{t:0.85,label:'B'}], [], {lineLabel:'l'});
const good = '$\\overleftrightarrow{AB}=\\overleftrightarrow{BC}$';
const opts = shuffle(['$\\overrightarrow{AC}=\\overrightarrow{CA}$', good, '$\\overrightarrow{AB}=\\overrightarrow{CB}$', '$\\overline{AC}=\\overline{AB}$', '$\\overrightarrow{BC}=\\overrightarrow{BA}$']);
return {
  stem: `다음 그림에서 직선 $l$ 위에 세 점 $A$, $C$, $B$가 있을 때, 옳은 것을 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(good)],
  solution: `한 직선 위의 어느 두 점을 잡아도 같은 직선을 나타내므로 $\\overleftrightarrow{AB}=\\overleftrightarrow{BC}$가 옳다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_3_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(22, 42);
const fig = figRaysO([{deg:180,label:'A'},{deg:0,label:'D'},{deg:90,label:'C'},{deg:180-a,label:'B'}], [{a1:90-a,a2:90,label:`${a}°`}], [[0,90]], {flat:true});
return {
  stem: `다음 그림에서 $\\angle AOC=90^\\circ$, $\\angle BOD=90^\\circ$이고 $\\angle COD=${a}^\\circ$일 때, $\\angle AOB$의 크기를 구하시오.`,
  figure: fig,
  answer: String(a),
  solution: `$\\angle AOB=90°-\\angle BOC=\\angle COD=${a}^\\circ$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_3_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(35, 55);
const a1 = x - 10, a2 = 2 * x - 10, a3 = 180 - a1 - a2;
const fig = figRaysO([{deg:0},{deg:180},{deg:a1},{deg:180+a1},{deg:a1+a2},{deg:180+a1+a2}], [{a1:0,a2:a1,label:`x-10°`},{a1:a1,a2:a1+a2,label:`2x-10°`},{a1:a1+a2,a2:180,label:`3x-${3*x-a3}°`}], [], {oLabel:false});
return {
  stem: `다음 그림에서 세 직선이 한 점에서 만날 때, 각의 크기가 $x-10^\\circ$, $2x-10^\\circ$, $3x-${3*x-a3}^\\circ$이면 $x$의 값을 구하시오.`,
  figure: fig,
  answer: String(x),
  solution: `세 각의 합이 $180°$이므로 $(x-10)+(2x-10)+(3x-${3*x-a3})=180$, $6x=${180+20+3*x-a3}$에서 $x=${x}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const h = randInt(3, 7);
const bad = '점 $B$와 직선 $AD$ 사이의 거리는 $\\overline{AB}$이다.';
const opts = shuffle([
  '$\\overline{AH}\\perp\\overline{BC}$이다.',
  `점 $A$와 직선 $BC$ 사이의 거리는 $${h}\\,\\mathrm{cm}$이다.`,
  '$\\overline{AD}\\parallel\\overline{BC}$이다.',
  '선분 $AH$는 변 $BC$의 수선이다.',
  bad
]);
return {
  stem: `다음 그림의 사다리꼴 $ABCD$에서 옳지 않은 설명을 고르시오.`,
  figure: figQuadDist('trap', {h: `${h} cm`}),
  choices: opts,
  answer: CIRCLED[opts.indexOf(bad)],
  solution: `선분 $AB$는 직선 $AD$와 수직이 아니므로 점 $B$와 직선 $AD$ 사이의 거리가 아니다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_3_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(105, 130), b = 180 - a, c = randInt(25, 45);
const ans = 180 - c;
const fig = figTwoLinesOneTrans(b, ['','','',`${a}°`,'','','',`${b}°`]);
return {
  stem: `다음 그림에서 두 직선 $l$, $m$이 동위각과 엇각에 의해 평행하고 표시된 각이 $${c}°$일 때, 평각에서 뺀 $\\angle x$의 크기를 구하시오.`,
  figure: fig,
  answer: String(ans),
  solution: `동위각이 같으므로 두 직선은 평행하고 $\\angle x=180°-${c}°=${ans}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_3_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(22, 38);
const x = 180 - 2 * a;
return {
  stem: `다음 그림에서 직사각형 모양의 종이를 접었다. 표시된 접힌 각이 $${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오.`,
  figure: figPaperFold(a, {foldBot: `${a}°`, botOpen: 'x'}),
  answer: String(x),
  solution: `접힌 두 각의 크기가 모두 $${a}^\\circ$이므로 $x=180-2\\times${a}=${x}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_3_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(3, 6), b = randInt(a + 2, a + 5);
const cands = [b - a, b - a + 1, a + b - 1, a + b + 1];
return {
  stem: `삼각형의 두 변의 길이는 $${a}\\,\\mathrm{cm}$, $${b}\\,\\mathrm{cm}$이다. 나머지 한 변의 길이가 될 수 있는 것을 $${cands.join('\\,\\mathrm{cm}$, $')}\\,\\mathrm{cm}$ 중에서 찾을 때, 그 개수를 구하시오.`,
  answer: '2',
  solution: `$${b-a}<x<${a+b}$이므로 가능한 길이는 $${cands[1]}\\,\\mathrm{cm}$, $${cands[2]}\\,\\mathrm{cm}$의 $2$개이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1b_u4_1_3_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(6, 12), a = randInt(40, 75);
const t1 = { a: 7, b: 6, c: 5, vLabels:['A','B','C'], sLabels:[`x`,'',''], aLabels:['',`${a}°`,''] };
const t2 = { a: 7, b: 6, c: 5, vLabels:['D','E','F'], sLabels:[`${x}`,'',''], aLabels:['',`a°`,''] };
return {
  stem: `다음 그림에서 $\\triangle ABC\\cong \\triangle DEF$일 때, $x+a$의 값을 구하시오.`,
  figure: figTwoTris(t1, t2),
  answer: String(x + a),
  solution: `대응변과 대응각이 같으므로 $x=${x}$, $a=${a}$이고 $x+a=${x+a}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1c_u5_1_1_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ang = randInt(48, 72);
const fig = figTwoLinesOneTrans(ang, ['','','',`x+y`,'','','',`${ang}°`]);
return {
  stem: `다음 그림에서 두 직선 $l$, $m$이 평행하고 동위각의 크기가 $${ang}^\\circ$일 때, $\\angle x+\\angle y$의 값을 구하시오.`,
  figure: fig,
  answer: String(ang),
  solution: `평행선에서 동위각의 크기가 같으므로 $x+y=${ang}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1c_u5_1_2_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.12,label:'A'},{t:0.37,label:'B'},{t:0.63,label:'C'},{t:0.88,label:'D'}], [], {lineLabel:'l'});
const bad = '$\\overrightarrow{AB}$와 $\\overrightarrow{BC}$';
const opts = shuffle(['$\\overleftrightarrow{AB}$와 $\\overleftrightarrow{CD}$', '$\\overline{BC}$와 $\\overline{CB}$', '$\\overrightarrow{AB}$와 $\\overrightarrow{AD}$', bad, '$\\overrightarrow{DC}$와 $\\overrightarrow{DA}$']);
return {
  stem: `다음 그림에서 네 점 $A$, $B$, $C$, $D$가 한 직선 위에 차례로 놓여 있다. 서로 다른 도형을 나타내는 기호끼리 짝 지은 것을 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(bad)],
  solution: `$\\overrightarrow{AB}$와 $\\overrightarrow{BC}$는 시작점이 다르므로 서로 다른 반직선이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1c_u5_1_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ab = 4 * randInt(3, 8);
const an = (3 * ab) / 4;
const fig = figLinePts([{t:0.1,label:'A'},{t:0.5,label:'M'},{t:0.7,label:'N'},{t:0.9,label:'B'}], [{from:'A',to:'B',label:`${ab} cm`}], {segOnly:true});
return {
  stem: `다음 그림에서 점 $M$은 $\\overline{AB}$의 중점이고, 점 $N$은 $\\overline{MB}$의 중점이다. $\\overline{AB}=${ab}\\,\\mathrm{cm}$일 때, $\\overline{AN}$의 길이를 구하시오.`,
  figure: fig,
  answer: String(an),
  solution: `$\\overline{AM}=${ab/2}\\,\\mathrm{cm}$, $\\overline{MN}=${ab/4}\\,\\mathrm{cm}$이므로 $\\overline{AN}=${ab/2}+${ab/4}=${an}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1c_u5_1_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(4, 9);
const ab = 10 * k, nb = 3 * k;
const fig = figLinePts([{t:0.1,label:'A'},{t:0.5,label:'M'},{t:0.7,label:'N'},{t:0.9,label:'B'}], [{from:'A',to:'B',label:`${ab} cm`}], {segOnly:true});
return {
  stem: `다음 그림에서 점 $M$은 $\\overline{AB}$의 중점이고, $\\overline{AB}=5\\overline{MN}$이다. $\\overline{AB}=${ab}\\,\\mathrm{cm}$일 때, $\\overline{NB}$의 길이를 구하시오.`,
  figure: fig,
  answer: String(nb),
  solution: `$\\overline{MB}=${5*k}\\,\\mathrm{cm}$, $\\overline{MN}=${2*k}\\,\\mathrm{cm}$이므로 $\\overline{NB}=${5*k}-${2*k}=${nb}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1c_u5_1_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(25, 45);
const ans = 180 - a;
const fig = figRaysO([{deg:0},{deg:180},{deg:a},{deg:180+a},{deg:90+a},{deg:270+a}], [{a1:0,a2:a,label:`${a}°`},{a1:a,a2:90+a,label:'x'},{a1:90+a,a2:180,label:'y'}], [], {oLabel:false});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(ans + pick([-15,-10,10,15,20]));
const opts = shuffle([ans, ...wrongs]).map(v => `$${v}^{\\circ}$`);
return {
  stem: `다음 그림에서 $\\angle x+\\angle y$의 크기를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${ans}^{\\circ}$`)],
  solution: `평각 $180°$에서 $\\angle x+\\angle y=180°-${a}°=${ans}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1c_u5_1_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(40, 75), b = randInt(35, 65), ans = 180 - a - b;
const fig = figRaysO([{deg:180,label:'A'},{deg:0,label:'D'},{deg:180-a,label:'B'},{deg:b,label:'C'}], [{a1:180-a,a2:180,label:`${a}°`},{a1:0,a2:b,label:`${b}°`},{a1:b,a2:180-a,label:'?'}], [], {flat:true});
return {
  stem: `다음 그림에서 $\\angle AOD$는 평각이고 $\\angle AOB=${a}^\\circ$, $\\angle COD=${b}^\\circ$일 때, $\\angle BOC$의 크기를 구하시오.`,
  figure: fig,
  answer: String(ans),
  solution: `$\\angle BOC=180°-(${a}°+${b}°)=${ans}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1c_u5_1_2_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pts = [{x:2,y:1,label:'A'},{x:-3,y:4,label:'B'},{x:4,y:-2,label:'C'},{x:-1,y:-3,label:'D'}];
const fig = figCoordPlane(5, pts.map(p=>({type:'point',...p})));
const ansTxt = '점 $A$, 점 $C$';
const opts = shuffle(['점 $A$, 점 $B$', ansTxt, '점 $B$, 점 $C$', '점 $C$, 점 $D$', '점 $D$, 점 $A$']);
return {
  stem: `다음 그림에서 $x$축에 가장 가까운 점과 $y$축에서 가장 먼 점을 차례로 짝 지은 것을 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(ansTxt)],
  solution: `$y$좌표의 절댓값이 가장 작은 점은 $A(2,1)$, $x$좌표의 절댓값이 가장 큰 점은 $C(4,-2)$이므로 ${ansTxt}이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1c_u5_1_2_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fold = randInt(52, 68);
const x = fold, y = 180 - 2 * fold, ans = x - y;
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(ans + pick([-12,-6,6,12,18]));
const opts = shuffle([ans, ...wrongs]).map(v => `$${v}^{\\circ}$`);
return {
  stem: `다음 그림에서 직사각형 모양의 종이 띠를 $\\overline{FG}$를 접는 선으로 하여 접었다. $\\angle EFG=${fold}^\\circ$일 때, $\\angle x-\\angle y$의 크기를 고르시오.`,
  figure: figPaperFold(fold, {foldBot:'x', botOpen:'y', pts:['F','G']}),
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${ans}^{\\circ}$`)],
  solution: `$\\angle x=${fold}°$, $\\angle y=180°-2\\times${fold}°=${y}°$이므로 $\\angle x-\\angle y=${ans}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1c_u5_1_3_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const prb = randInt(48, 76);
const ans = prb / 2;
const prbEven = prb % 2 === 0 ? prb : prb + 1;
const qpr = prbEven / 2;
return {
  stem: `다음 그림에서 직사각형 모양의 색종이를 점 $D$가 점 $R$에 오도록 선분 $PQ$를 접는 선으로 하여 접었다. $\\angle PRB=${prbEven}^{\\circ}$일 때, $\\angle QPR$의 크기를 구하시오.`,
  figure: figPaperFold(qpr, {foldTop:'?', botRight:`${prbEven}°`, pts:['P','Q']}),
  answer: String(qpr),
  solution: `접힌 각과 평행선의 엇각 성질에 의해 $2\\angle QPR=${prbEven}°$이므로 $\\angle QPR=${qpr}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1c_u5_1_3_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
  stem: `다음 다섯 조합 중 삼각형을 만들 수 있는 조합은 몇 개인지 구하시오.\nㄱ. $3\\,\\mathrm{cm}$, $4\\,\\mathrm{cm}$, $7\\,\\mathrm{cm}$\nㄴ. $4\\,\\mathrm{cm}$, $5\\,\\mathrm{cm}$, $6\\,\\mathrm{cm}$\nㄷ. $2\\,\\mathrm{cm}$, $5\\,\\mathrm{cm}$, $8\\,\\mathrm{cm}$\nㄹ. $5\\,\\mathrm{cm}$, $7\\,\\mathrm{cm}$, $10\\,\\mathrm{cm}$\nㅁ. $6\\,\\mathrm{cm}$, $6\\,\\mathrm{cm}$, $13\\,\\mathrm{cm}$`,
  answer: '2',
  solution: `가장 긴 변이 나머지 두 변의 합보다 작은 것은 ㄴ($4+5>6$)과 ㄹ($5+7>10$)의 $2$개이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1d_u4_1_1_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pts = [{x:70,y:45,label:'A'},{x:170,y:45,label:'B'},{x:120,y:115,label:'C'}];
return {
  stem: `다음 그림에서 한 직선 위에 있지 않은 세 점 중 두 점을 지나는 서로 다른 직선의 개수를 구하시오.`,
  figure: figDotsPlane(pts),
  answer: '3',
  solution: `직선 $AB$, $BC$, $CA$의 $3$개이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1d_u4_1_1_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.1,label:'A'},{t:0.5,label:'M'},{t:0.7,label:'N'},{t:0.9,label:'B'}], [], {segOnly:true});
return {
  stem: `다음 그림에서 점 $M$은 선분 $AB$의 중점이고 점 $N$은 선분 $MB$의 중점이다. 선분 $MN$은 선분 $AB$의 몇 배인지 소수로 구하시오.`,
  figure: fig,
  answer: '0.25',
  solution: `$\\overline{MN}=\\dfrac{1}{2}\\overline{MB}=\\dfrac{1}{4}\\overline{AB}=0.25\\overline{AB}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1d_u4_1_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ab = randInt(14, 24), bc = randInt(4, 8);
const ac = ab - bc;
if (ac % 2 !== 0) return null;
const mc = ac / 2;
const fig = figLinePts([{t:0.1,label:'A'},{t:0.35,label:'M'},{t:0.6,label:'C'},{t:0.9,label:'B'}], [{from:'A',to:'B',label:`${ab} cm`}], {segOnly:true});
return {
  stem: `다음 그림에서 점 $M$은 선분 $AC$의 중점이다. $\\overline{AB}=${ab}\\,\\mathrm{cm}$, $\\overline{BC}=${bc}\\,\\mathrm{cm}$일 때, 선분 $MC$의 길이를 구하시오.`,
  figure: fig,
  answer: String(mc),
  solution: `$\\overline{AC}=\\overline{AB}-\\overline{BC}=${ab}-${bc}=${ac}\\,\\mathrm{cm}$이므로 $\\overline{MC}=\\dfrac{1}{2}\\overline{AC}=${mc}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1d_u4_1_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(15, 25);
const aob = 3 * x;
const fig = figRaysO([{deg:180,label:'A'},{deg:0,label:'C'},{deg:180-aob,label:'B'}], [{a1:180-aob,a2:180,label:'3x'},{a1:0,a2:180-aob,label:`${180-aob}°`}], [], {flat:true});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(aob + pick([-15,-10,10,15,20]));
const opts = shuffle([aob, ...wrongs]).map(v => `$${v}°$`);
return {
  stem: `다음 그림에서 $\\angle AOC$가 평각이고 $\\angle BOC=${180-aob}°$일 때, $\\angle AOB$의 크기를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${aob}°$`)],
  solution: `$\\angle AOB=180°-${180-aob}°=${aob}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1d_u4_1_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const c = randInt(25, 50);
const ans = 180 - c;
const fig = figRaysO([{deg:0},{deg:180},{deg:c},{deg:180+c},{deg:90+c},{deg:270+c}], [{a1:0,a2:c,label:`${c}°`},{a1:c,a2:90+c,label:'a'},{a1:90+c,a2:180,label:'b'}], [], {oLabel:false});
return {
  stem: `다음 그림에서 세 직선이 한 점에서 만나고 표시된 각이 $${c}°$일 때, $\\angle a$와 $\\angle b$의 크기의 합을 구하시오.`,
  figure: fig,
  answer: String(ans),
  solution: `$\\angle a+\\angle b=180°-${c}°=${ans}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1d_u4_1_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const h = randInt(3, 9);
return {
  stem: `다음 그림에서 사다리꼴 $ABCD$의 꼭짓점 $A$와 변 $BC$ 사이의 거리를 구하시오.`,
  figure: figQuadDist('trap', {h: `${h} cm`}),
  answer: String(h),
  solution: `점 $A$에서 변 $BC$에 내린 수선의 길이가 $${h}\\,\\mathrm{cm}$이므로 거리는 $${h}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1d_u4_1_1_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
  stem: `다음 길이를 세 변으로 하는 삼각형을 만들 수 없는 경우의 개수를 구하시오.\n① $2\\,\\mathrm{cm}$, $4\\,\\mathrm{cm}$, $5\\,\\mathrm{cm}$　② $4\\,\\mathrm{cm}$, $5\\,\\mathrm{cm}$, $9\\,\\mathrm{cm}$　③ $4\\,\\mathrm{cm}$, $6\\,\\mathrm{cm}$, $8\\,\\mathrm{cm}$　④ $3\\,\\mathrm{cm}$, $5\\,\\mathrm{cm}$, $9\\,\\mathrm{cm}$　⑤ $5\\,\\mathrm{cm}$, $7\\,\\mathrm{cm}$, $10\\,\\mathrm{cm}$`,
  answer: '2',
  solution: `②($4+5=9$)와 ④($3+5<9$)는 삼각형을 만들 수 없으므로 $2$개이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1d_u4_1_1_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ab = randInt(5, 12);
const t1 = { a: 7, b: 6, c: 5, vLabels:['A','B','C'], sLabels:['','',`${ab} cm`] };
const t2 = { a: 7, b: 6, c: 5, vLabels:['D','E','F'], sLabels:['','',''] };
return {
  stem: `다음 그림에서 $\\triangle ABC\\equiv\\triangle DEF$이고 $\\overline{AB}=${ab}\\,\\mathrm{cm}$일 때, 변 $DE$의 길이를 구하시오.`,
  figure: figTwoTris(t1, t2),
  answer: String(ab),
  solution: `대응변의 길이가 같으므로 $\\overline{DE}=\\overline{AB}=${ab}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1d_u4_1_2_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
  stem: `다음 그림의 사각뿔에서 교점의 개수와 교선의 개수의 합을 구하시오.`,
  figure: figPyramid(4, 'P', ['A','B','C','D']),
  answer: '13',
  solution: `사각뿔의 교점은 $5$개, 교선은 $8$개이므로 합은 $5+8=13$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1d_u4_1_2_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.15,label:'A'},{t:0.5,label:'B'},{t:0.85,label:'C'}], [], {lineLabel:'l'});
const ansTxt = 'ㄱ, ㄷ';
const opts = shuffle(['ㄱ', 'ㄴ', ansTxt, 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ']);
return {
  stem: `다음 그림과 같이 한 직선 위에 점 $A$, $B$, $C$가 있다. 다음 문장 중 옳은 것만 묶은 것을 고르시오.\nㄱ. $\\overleftrightarrow{AB}$와 $\\overleftrightarrow{BC}$는 같다.\nㄴ. $\\overrightarrow{AB}$와 $\\overrightarrow{BA}$는 같다.\nㄷ. $\\overline{AC}$와 $\\overline{CA}$는 같다.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(ansTxt)],
  solution: `직선(ㄱ)과 선분(ㄷ)은 양 끝점을 바꾸어도 같지만, 반직선(ㄴ)은 시작점이 다르면 다르다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1d_u4_1_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ab = 4 * randInt(3, 7);
const nb = (3 * ab) / 4;
const fig = figLinePts([{t:0.1,label:'A'},{t:0.3,label:'N'},{t:0.5,label:'M'},{t:0.9,label:'B'}], [{from:'A',to:'B',label:`${ab} cm`}], {segOnly:true});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(nb + pick([-4,-2,2,4,6]));
const opts = shuffle([nb, ...wrongs]).map(v => `$${v}\\,\\mathrm{cm}$`);
return {
  stem: `다음 그림에서 점 $M$은 선분 $AB$의 중점이고, 점 $N$은 선분 $AM$의 중점이다. $\\overline{AB}=${ab}\\,\\mathrm{cm}$일 때, $\\overline{NB}$의 길이를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${nb}\\,\\mathrm{cm}$`)],
  solution: `$\\overline{NB}=\\overline{NM}+\\overline{MB}=${ab/4}+${ab/2}=${nb}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1d_u4_1_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(25, 45);
const aob = 3 * a;
const fig = figRaysO([{deg:180,label:'A'},{deg:0,label:'C'},{deg:180-aob,label:'B'}], [{a1:180-aob,a2:180,label:'?'},{a1:0,a2:180-aob,label:`${180-aob}°`}], [], {flat:true});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(aob + pick([-15,-10,10,15,20]));
const opts = shuffle([aob, ...wrongs]).map(v => `$${v}^\\circ$`);
return {
  stem: `다음 그림에서 $\\angle AOC$는 평각이고 $\\angle BOC=${180-aob}^\\circ$일 때, $\\angle AOB$의 크기를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${aob}^\\circ$`)],
  solution: `$\\angle AOB=180°-${180-aob}°=${aob}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1d_u4_1_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const step = randInt(2, 4), db = randInt(2, 5);
const fig = figGrid(7, 6, [{x:1,y:2,label:'A'},{x:3,y:3+db>6?3-db:3+db,label:'B'},{x:5,y:1,label:'C'}], 3);
return {
  stem: `다음 그림은 모눈 한 칸의 한 변의 길이가 $${step}$인 모눈종이 위에 직선 $l$과 세 점 $A$, $B$, $C$를 나타낸 것이다. 점 $B$와 직선 $l$ 사이의 거리를 구하시오.`,
  figure: fig,
  answer: String(db * step),
  solution: `점 $B$에서 직선 $l$까지의 수직 거리는 $${db}$칸이므로 $${db}\\times${step}=${db*step}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1d_u4_1_2_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(4, 7), b = randInt(5, 8), c = a + b - 2;
const fig = figOneTri({ a, b, c, vLabels:['A','B','C'], sLabels:[`${a} cm`,`${b} cm`,`${c} cm`] });
const bad = `$\\angle A$의 대변의 길이는 $${b}\\,\\mathrm{cm}$이다.`;
const opts = shuffle([
  `변 $BC$의 대각은 $\\angle A$이다.`,
  `$\\angle B$의 대변은 변 $AC$이다.`,
  `변 $AB$의 길이는 $${c}\\,\\mathrm{cm}$이다.`,
  bad,
  `세 변의 길이의 합은 $${a+b+c}\\,\\mathrm{cm}$이다.`
]);
return {
  stem: `다음 그림에서 삼각형 $ABC$에 대한 설명 중 옳지 않은 것을 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(bad)],
  solution: `$\\angle A$의 대변은 변 $BC$이므로 길이는 $${a}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1d_u4_1_2_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(4, 7), b = randInt(a + 2, a + 5);
// a < b, x < b -> b - a < x < b -> count = a - 1
return {
  stem: `세 변의 길이가 각각 $${a}\\,\\mathrm{cm}$, $${b}\\,\\mathrm{cm}$, $x\\,\\mathrm{cm}$인 삼각형을 그리려고 한다. $x<${b}$일 때, 가능한 자연수 $x$의 개수를 구하시오.`,
  answer: String(a - 1),
  solution: `삼각형 조건에서 $${b-a}<x<${b}$이므로 가능한 자연수 $x$는 $${b-a+1}$부터 $${b-1}$까지 $${a-1}$개이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1e_u4_1_1_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ansTxt = '$20$';
const opts = shuffle(['$16$', '$18$', ansTxt, '$22$', '$24$']);
return {
  stem: `다음 그림과 같은 사각기둥에서 교선의 개수를 $a$, 교점의 개수를 $b$라고 할 때, $a+b$의 값을 고르시오.`,
  figure: figPrism(4, ['A','D','C','B'], ['E','H','G','F']),
  choices: opts,
  answer: CIRCLED[opts.indexOf(ansTxt)],
  solution: `사각기둥의 교선은 $a=12$개, 교점은 $b=8$개이므로 $a+b=20$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1e_u4_1_1_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.15,label:'A'},{t:0.5,label:'B'},{t:0.85,label:'C'}], [], {lineLabel:'l'});
return {
  stem: `다음 그림과 같이 세 점 $A$, $B$, $C$가 한 직선 위에 있을 때, 다음 기호 중 서로 같은 도형을 나타내는 쌍의 개수를 구하시오.\nㄱ. $\\overleftrightarrow{AB}$와 $\\overleftrightarrow{BC}$　ㄴ. $\\overrightarrow{AB}$와 $\\overrightarrow{AC}$　ㄷ. $\\overrightarrow{BA}$와 $\\overrightarrow{BC}$　ㄹ. $\\overline{AB}$와 $\\overline{AC}$`,
  figure: fig,
  answer: '2',
  solution: `ㄱ(같은 직선)과 ㄴ(같은 반직선)의 $2$쌍이 서로 같은 도형이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1e_u4_1_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const mn = randInt(5, 12), ab = 2 * mn;
const fig = figLinePts([{t:0.1,label:'A'},{t:0.3,label:'M'},{t:0.5,label:'C'},{t:0.7,label:'N'},{t:0.9,label:'B'}], [{from:'M',to:'N',label:`${mn} cm`}], {segOnly:true});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(ab + pick([-4,-2,2,4,6]));
const opts = shuffle([ab, ...wrongs]).map(v => `$${v}\\,\\mathrm{cm}$`);
return {
  stem: `다음 그림과 같이 선분 $AB$ 위에 점 $C$가 있고, 두 점 $M$, $N$은 각각 선분 $AC$, $CB$의 중점이다. $\\overline{MN}=${mn}\\,\\mathrm{cm}$일 때, $\\overline{AB}$의 길이를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${ab}\\,\\mathrm{cm}$`)],
  solution: `$\\overline{AB}=2\\overline{MN}=2\\times${mn}=${ab}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1e_u4_1_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const c = randInt(20, 45);
const ans = 180 - c;
const fig = figRaysO([{deg:0},{deg:180},{deg:c},{deg:180+c},{deg:90+c},{deg:270+c}], [{a1:0,a2:c,label:`${c}°`},{a1:c,a2:90+c,label:'x'},{a1:90+c,a2:180,label:'y'}], [], {oLabel:false});
return {
  stem: `다음 그림에서 세 직선이 한 점에서 만날 때, $x+y$의 값을 구하시오.`,
  figure: fig,
  answer: String(ans),
  solution: `평각 $180°$에서 $x+y=180-${c}=${ans}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1e_u4_1_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(4, 8), b = randInt(5, 10);
const tot = a + b;
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(tot + pick([-4,-2,2,4,6]));
const opts = shuffle([tot, ...wrongs]).map(v => `$${v}$`);
return {
  stem: `다음 그림과 같은 사다리꼴 $ABCD$($\\angle B=\\angle C$ 아님, $\\overline{AB}\\perp\\overline{BC}$)에서 점 $D$와 선분 $BC$ 사이의 거리를 $a\\,\\mathrm{cm}$, 점 $C$와 선분 $AB$ 사이의 거리를 $b\\,\\mathrm{cm}$라고 할 때, $a+b$의 값을 고르시오.`,
  figure: figQuadDist('trap', {h: `${a} cm`, bot: `${b} cm`, rightC: false}),
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${tot}$`)],
  solution: `$a=${a}$, $b=${b}$이므로 $a+b=${tot}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1e_u4_1_1_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(4, 7), b = randInt(a + 2, a + 6);
const bad = a + b;
const opts = shuffle([b - a + 1, b - a + 2, b, a + b - 1, bad]).map(v => `$${v}\\,\\mathrm{cm}$`);
return {
  stem: `삼각형의 두 변의 길이가 각각 $${a}\\,\\mathrm{cm}$, $${b}\\,\\mathrm{cm}$일 때, 나머지 한 변의 길이가 될 수 없는 것을 고르시오.`,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${bad}\\,\\mathrm{cm}$`)],
  solution: `나머지 한 변의 길이는 $${a}+${b}=${bad}\\,\\mathrm{cm}$보다 작아야 하므로 $${bad}\\,\\mathrm{cm}$는 될 수 없다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1e_u4_1_1_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const t1 = { a: 7, b: 6, c: 5, vLabels:['A','B','C'], ticks:[0,0,1], aLabels:['●','',''] };
const t2 = { a: 7, b: 6, c: 5, vLabels:['D','E','F'], ticks:[0,0,1], aLabels:['●','',''] };
return {
  stem: `다음 그림과 같은 $\\triangle ABC$와 $\\triangle DEF$에서 $AB=DE$, $\\angle A=\\angle D$이다. 다음 조건 중 $\\triangle ABC\\equiv\\triangle DEF$가 되기에 충분한 조건의 개수를 구하시오.\nㄱ. $AC=DF$　ㄴ. $BC=EF$　ㄷ. $\\angle B=\\angle E$　ㄹ. $\\angle C=\\angle F$`,
  figure: figTwoTris(t1, t2),
  answer: '3',
  solution: `ㄱ(SAS), ㄷ(ASA), ㄹ(ASA)의 $3$개이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1e_u4_1_1_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const h = randInt(6, 12), base = randInt(5, 11);
const area = (base * h) / 2;
const t1 = { pts:[[0,0],[4,0],[0,3]], vLabels:['B','A','C'], sLabels:[`?`,'',`${h} cm`], rightAt:1 };
const t2 = { pts:[[0,0],[4,0],[0,3]], vLabels:['E','D','F'], rightAt:1 };
return {
  stem: `다음 그림에서 $\\triangle ABC\\equiv\\triangle DEF$($\\angle A=90°$)이고 $\\overline{AB}=${h}\\,\\mathrm{cm}$, $\\triangle DEF$의 넓이가 $${area}\\,\\mathrm{cm}^2$일 때, $\\overline{AC}$의 길이를 구하시오.`,
  figure: figTwoTris(t1, t2),
  answer: String(base),
  solution: `$\\dfrac{1}{2}\\times${h}\\times\\overline{AC}=${area}$이므로 $\\overline{AC}=${base}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1e_u4_1_3_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.12,label:'A'},{t:0.35,label:'B'},{t:0.65,label:'C'},{t:0.88,label:'E'}], [], {lineLabel:'l'});
return {
  stem: `다음 그림에서 상자 안의 반직선($\\overrightarrow{BC}$, $\\overrightarrow{BA}$, $\\overrightarrow{BE}$, $\\overrightarrow{CE}$) 중 반직선 $BE$와 같은 반직선의 개수를 구하시오.`,
  figure: fig,
  answer: '2',
  solution: `시작점이 $B$이고 방향이 같은 반직선은 $\\overrightarrow{BC}$, $\\overrightarrow{BE}$의 $2$개이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1e_u4_1_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.1,label:'A'},{t:0.23,label:'P'},{t:0.37,label:'M'},{t:0.63,label:'N'},{t:0.9,label:'B'}], [], {segOnly:true});
const good = '$\\overline{AB}=6\\overline{AP}$';
const opts = shuffle(['$\\overline{AB}=3\\overline{AP}$', '$\\overline{PM}=\\dfrac{1}{3}\\overline{AB}$', good, '$\\overline{PN}=2\\overline{MB}$', '$\\overline{PB}=4\\overline{AP}$']);
return {
  stem: `다음 그림에서 두 점 $M$, $N$은 선분 $AB$의 삼등분 점이고 점 $P$는 선분 $AM$의 중점일 때, 다음 중 옳은 것을 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(good)],
  solution: `$\\overline{AP}=\\dfrac{1}{2}\\overline{AM}=\\dfrac{1}{6}\\overline{AB}$이므로 $\\overline{AB}=6\\overline{AP}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1e_u4_1_3_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(25, 45), y = randInt(30, 50);
const fig = figRaysO([{deg:0},{deg:180},{deg:x},{deg:180+x},{deg:x+y},{deg:180+x+y}], [{a1:0,a2:x,label:`x`},{a1:x,a2:x+y,label:`y`},{a1:x+y,a2:180,label:`${180-x-y}°`}], [], {oLabel:false});
return {
  stem: `다음 그림에서 세 직선이 한 점에서 만날 때, $x+y$의 값을 구하시오.`,
  figure: fig,
  answer: String(x + y),
  solution: `평각 $180°$에서 $x+y=180-${180-x-y}=${x+y}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1e_u4_1_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([2, 3, 4]);
const ans = 180 / (k + 1);
const fig = figRaysO([{deg:180,label:'A'},{deg:0,label:'B'},{deg:180-k*20,label:'C'},{deg:90,label:'D'},{deg:k*20,label:'E'}], [], [], {flat:true});
return {
  stem: `다음 그림에서 $\\angle AOB$는 평각이고 $\\angle AOC=${k}\\angle COD$, $\\angle BOE=${k}\\angle DOE$일 때, $\\angle COE$의 크기를 구하시오.`,
  figure: fig,
  answer: String(ans),
  solution: `$(${k}+1)(\\angle COD+\\angle DOE)=180°$이므로 $\\angle COE=\\dfrac{180°}{${k+1}}=${ans}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1e_u4_1_3_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const egf = randInt(96, 124);
const x = (180 - egf) / 2;
const egfEven = egf % 2 === 0 ? egf : egf + 1;
const xVal = (180 - egfEven) / 2;
return {
  stem: `다음 그림과 같이 직사각형 모양의 종이를 $\\angle EGF=${egfEven}^\\circ$가 되도록 접었을 때, $\\angle x$의 크기를 구하시오.`,
  figure: figPaperFold(xVal, {foldBot:'x', botOpen:`${egfEven}°`, pts:['E','G']}),
  answer: String(xVal),
  solution: `$2\\angle x+${egfEven}°=180°$이므로 $\\angle x=${xVal}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1e_u4_1_3_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(3, 6), b = randInt(a + 2, a + 6);
const ansTxt = `$${b-a}<x<${a+b}$`;
const opts = shuffle([`$${b-a}\\le x\\le ${a+b}$`, ansTxt, `$${a}<x<${b}$`, `$${b-a-1}<x<${a+b}$`, `$x<${a+b}$`]);
return {
  stem: `삼각형의 세 변의 길이가 각각 $${a}\\,\\mathrm{cm}$, $${b}\\,\\mathrm{cm}$, $x\\,\\mathrm{cm}$일 때, $x$의 값의 범위를 고르시오.`,
  choices: opts,
  answer: CIRCLED[opts.indexOf(ansTxt)],
  solution: `삼각형의 두 변의 차보다 크고 합보다 작아야 하므로 $${b-a}<x<${a+b}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1f_u4_1_1_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([5, 6]);
const name = n === 5 ? '오각기둥' : '육각뿔';
const a = n === 5 ? 10 : 7, b = n === 5 ? 15 : 12;
return {
  stem: `다음 그림의 ${name}에서 교점의 개수를 $a$, 교선의 개수를 $b$라 할 때, $a+b$의 값을 구하시오.`,
  figure: n === 5 ? figPrism(5, ['A','B','C','D','E'], ['F','G','H','I','J']) : figPyramid(6, 'P', ['A','B','C','D','E','F']),
  answer: String(a + b),
  solution: `교점 $a=${a}$개, 교선 $b=${b}$개이므로 $a+b=${a+b}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1f_u4_1_1_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.15,label:'A'},{t:0.5,label:'B'},{t:0.85,label:'C'}], [], {lineLabel:'l'});
const ansTxt = '$\\overrightarrow{CA}$';
const opts = shuffle(['$\\overrightarrow{AB}$', '$\\overrightarrow{BC}$', '$\\overrightarrow{BA}$', '$\\overrightarrow{AC}$', ansTxt]);
return {
  stem: `다음 그림에서 직선 $l$ 위에 세 점 $A$, $B$, $C$가 있을 때, 반직선 $CB$와 같은 것을 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(ansTxt)],
  solution: `시작점이 $C$이고 방향이 왼쪽인 반직선은 $\\overrightarrow{CA}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1f_u4_1_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(20, 35);
const fig = figRaysO([{deg:0},{deg:180},{deg:2*x},{deg:180+2*x}], [{a1:0,a2:2*x,label:`2x`},{a1:2*x,a2:180,label:`${180-2*x}°`}], [], {oLabel:false});
return {
  stem: `다음 그림에서 두 직선이 만날 때, $\\angle x$의 크기를 구하시오.`,
  figure: fig,
  answer: String(x),
  solution: `$2x+${180-2*x}=180$이므로 $x=${x}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1f_u4_1_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(15, 30);
const fig = figRaysO([{deg:180},{deg:0},{deg:3*x},{deg:90+3*x}], [{a1:0,a2:3*x,label:'3x'},{a1:90+3*x,a2:180,label:`${90-3*x}°`}], [[3*x,90+3*x]], {flat:true, oLabel:false});
return {
  stem: `다음 그림에서 $\\angle x$의 크기를 구하시오.`,
  figure: fig,
  answer: String(x),
  solution: `평각 $180°$에서 $3x+90+${90-3*x}=180$이므로 $3x=${3*x}$, $x=${x}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1f_u4_1_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(22, 42);
const fig = figRaysO([{deg:180,label:'A'},{deg:0,label:'C'},{deg:180-x,label:'B'}], [{a1:180-x,a2:180,label:'?'},{a1:0,a2:180-x,label:`${180-x}°`}], [], {flat:true});
return {
  stem: `다음 그림에서 $\\angle AOC$가 평각이고 $\\angle BOC=${180-x}^\\circ$일 때, $\\angle AOB$의 크기를 구하시오.`,
  figure: fig,
  answer: String(x),
  solution: `$\\angle AOB=180°-${180-x}°=${x}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1f_u4_1_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(25, 50);
const a1 = x, a2 = 2 * x, a3 = 180 - 3 * x;
const fig = figRaysO([{deg:0},{deg:180},{deg:a1},{deg:180+a1},{deg:a1+a2},{deg:180+a1+a2}], [{a1:0,a2:a1,label:'x'},{a1:a1,a2:a1+a2,label:'2x'},{a1:a1+a2,a2:180,label:`${a3}°`}], [], {oLabel:false});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(x + pick([-8,-4,4,8,12]));
const opts = shuffle([x, ...wrongs]).map(v => `$${v}°$`);
return {
  stem: `다음 그림과 같이 세 직선이 한 점에서 만날 때, $\\angle x$의 크기를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${x}°$`)],
  solution: `$x+2x+${a3}=180$이므로 $3x=${180-a3}$, $\\angle x=${x}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1f_u4_1_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ap = randInt(4, 8), bq = randInt(5, 9);
const fig = figGrid(7, 5, [{x:2,y:1,label:'A'},{x:5,y:1,label:'B'}], 4);
return {
  stem: `멀리뛰기 기록은 발뒤꿈치에서 구름판에 내린 수선의 발까지의 거리로 정한다. 다음 그림에서 점 $A$에서 직선 $l$에 내린 수선의 발을 $P$, 점 $B$에서 내린 수선의 발을 $Q$라 하고 $\\overline{AP}=${ap}\\,\\mathrm{m}$, $\\overline{BQ}=${bq}\\,\\mathrm{m}$일 때, 두 기록의 합을 구하시오.`,
  figure: fig,
  answer: String(ap + bq),
  solution: `두 기록의 합은 $${ap}+${bq}=${ap+bq}\\,\\mathrm{m}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1f_u4_1_2_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(5, 9);
const bad = 2 * a;
const opts = shuffle([2, a - 1, a, 2 * a - 1, bad]).map(v => `$${v}\\,\\mathrm{cm}$`);
return {
  stem: `삼각형의 두 변의 길이가 각각 $${a}\\,\\mathrm{cm}$, $${a}\\,\\mathrm{cm}$일 때, 다음 중 나머지 한 변의 길이가 될 수 없는 것을 고르시오.`,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${bad}\\,\\mathrm{cm}$`)],
  solution: `나머지 한 변의 길이는 $${a}+${a}=${bad}\\,\\mathrm{cm}$보다 작아야 하므로 $${bad}\\,\\mathrm{cm}$는 될 수 없다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1f_u4_1_3_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.1,label:'A'},{t:0.3,label:'N'},{t:0.5,label:'M'},{t:0.9,label:'B'}], [], {segOnly:true});
const good = '$\\overline{AN}=\\dfrac{1}{4}\\overline{AB}$';
const opts = shuffle(['$\\overline{AM}=\\dfrac{1}{4}\\overline{AB}$', '$\\overline{NB}=\\dfrac{1}{2}\\overline{AB}$', good, '$\\overline{MN}=\\dfrac{1}{2}\\overline{AB}$', '$\\overline{MB}=\\dfrac{1}{4}\\overline{AB}$']);
return {
  stem: `다음 그림에서 점 $M$은 선분 $AB$의 중점이고 점 $N$은 선분 $AM$의 중점일 때, 옳은 것을 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(good)],
  solution: `$\\overline{AN}=\\dfrac{1}{2}\\overline{AM}=\\dfrac{1}{4}\\overline{AB}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1f_u4_1_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ab = 2 * randInt(6, 12);
const mn = ab / 2;
const fig = figLinePts([{t:0.1,label:'A'},{t:0.25,label:'M'},{t:0.4,label:'C'},{t:0.65,label:'N'},{t:0.9,label:'B'}], [{from:'A',to:'B',label:`${ab} cm`}], {segOnly:true});
return {
  stem: `다음 그림과 같이 길이가 $${ab}\\,\\mathrm{cm}$인 선분 $AB$ 위에 점 $C$가 있다. 선분 $AC$의 중점을 $M$, 선분 $CB$의 중점을 $N$이라고 할 때, 선분 $MN$의 길이를 구하시오.`,
  figure: fig,
  answer: String(mn),
  solution: `$\\overline{MN}=\\dfrac{1}{2}(\\overline{AC}+\\overline{CB})=\\dfrac{1}{2}\\overline{AB}=${mn}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1f_u4_1_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = 4;
const pts = [{x:70,y:40,label:'A'},{x:170,y:40,label:'B'},{x:170,y:115,label:'C'},{x:70,y:115,label:'D'}];
const ansTxt = '$18$';
const opts = shuffle(['$12$', '$14$', '$16$', ansTxt, '$20$']);
return {
  stem: `다음 그림과 같이 어느 세 점도 한 직선 위에 있지 않은 네 점 $A$, $B$, $C$, $D$가 있다. 두 점을 지나는 직선의 개수를 $a$, 반직선의 개수를 $b$라고 할 때, $a+b$의 값을 고르시오.`,
  figure: figDotsPlane(pts),
  choices: opts,
  answer: CIRCLED[opts.indexOf(ansTxt)],
  solution: `직선은 $a=\\dfrac{4\\times 3}{2}=6$개, 반직선은 $b=4\\times 3=12$개이므로 $a+b=18$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1f_u4_1_3_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(25, 45), y = randInt(55, 85);
const ans = y - x;
const fig = figRaysO([{deg:0},{deg:180},{deg:x},{deg:180+x},{deg:x+y},{deg:180+x+y}], [{a1:0,a2:x,label:'x'},{a1:x,a2:x+y,label:'y'},{a1:x+y,a2:180,label:`${180-x-y}°`}], [], {oLabel:false});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(ans + pick([-10,-5,5,10,15]));
const opts = shuffle([ans, ...wrongs]).map(v => `$${v}°$`);
return {
  stem: `다음 그림에서 세 직선이 한 점에서 만날 때, $\\angle x=${x}°$, $\\angle y=${y}°$에 대하여 $\\angle y-\\angle x$의 크기를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${ans}°$`)],
  solution: `$\\angle y-\\angle x=${y}°-${x}°=${ans}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1f_u4_1_3_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(35, 65), y = randInt(95, 135);
const fig = figRaysO([{deg:180,label:'A'},{deg:0,label:'B'},{deg:180-x,label:'C'}], [{a1:180-x,a2:180,label:'x'},{a1:0,a2:180-x,label:`y`}], [], {flat:true});
return {
  stem: `다음 그림에서 $\\angle AOB$는 평각이고 $\\angle AOC=${x}°$, $\\angle BOC=${180-x}°$일 때, $x+y$의 값을 구하시오. (단, $y$는 $\\angle BOC$에 $25°$를 더한 값이다.)`,
  figure: fig,
  answer: String(180 + 25),
  solution: `평각 $180°$에서 $x+(180-x)=180$이므로 $x+y=180+25=205$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1f_u4_1_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(22, 38);
const a1 = x, a2 = 2 * x, a3 = 180 - 3 * x;
const fig = figRaysO([{deg:0},{deg:180},{deg:a1},{deg:180+a1},{deg:a1+a2},{deg:180+a1+a2}], [{a1:0,a2:a1,label:'x'},{a1:a1,a2:a1+a2,label:'2x'},{a1:a1+a2,a2:180,label:`${a3}°`}], [], {oLabel:false});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(x + pick([-8,-4,4,8,12]));
const opts = shuffle([x, ...wrongs]).map(v => `$${v}°$`);
return {
  stem: `다음 그림과 같이 세 직선이 한 점에서 만날 때, $\\angle x$의 크기를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${x}°$`)],
  solution: `$x+2x+${a3}=180$에서 $3x=${180-a3}$, $\\angle x=${x}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1f_u4_1_3_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick([20, 22, 24]);
// p = 2a + b (a != b, 2a > b -> b < p/2, b even)
let cnt = 0;
for (let b = 2; b < p / 2; b += 2) {
  const a = (p - b) / 2;
  if (a !== b) cnt++;
}
return {
  stem: `세 변의 길이가 자연수이고 둘레의 길이가 $${p}\\,\\mathrm{cm}$이며 두 변의 길이는 같고 나머지 한 변의 길이는 다른 삼각형은 모두 몇 개인지 구하시오.`,
  answer: String(cnt),
  solution: `두 같은 변을 $a$, 다른 변을 $b$라 하면 $2a+b=${p}$, $b<${p/2}$, $a\\ne b$를 만족하는 자연수 쌍은 $${cnt}$개이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1f_u4_1_3_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(5, 8), b = randInt(a + 2, a + 5);
const bad = b - a;
const opts = shuffle([bad, b - a + 1, b, a + b - 2, a + b - 1]).map(v => `$${v}\\,\\mathrm{km}$`);
return {
  stem: `민찬이, 재훈이, 민주네 집을 선분으로 연결하면 삼각형이 된다. 민찬이와 재훈이 집 사이가 $${a}\\,\\mathrm{km}$이고 재훈이와 민주네 집 사이가 $${b}\\,\\mathrm{km}$일 때, 민찬이와 민주네 집 사이의 거리가 될 수 없는 것을 고르시오.`,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${bad}\\,\\mathrm{km}$`)],
  solution: `삼각형 조건에서 거리는 $${b-a}\\,\\mathrm{km}$보다 크고 $${a+b}\\,\\mathrm{km}$보다 작아야 하므로 $${bad}\\,\\mathrm{km}$는 될 수 없다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1f_u4_1_3_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const df = randInt(12, 22);
return {
  stem: `다음 그림에서 사각형 $ABCD$와 $ECFG$가 정사각형이고 $\\overline{BE}=${df}\\,\\mathrm{cm}$일 때, 선분 $DF$의 길이를 구하시오.`,
  figure: figTwoSquaresAttached(7, 5),
  answer: String(df),
  solution: `$\\triangle BCE\\equiv\\triangle DCF$($SAS$ 합동)이므로 $\\overline{DF}=\\overline{BE}=${df}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1g_u4_1_1_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([4, 5, 6]);
const name = n === 4 ? '사각뿔' : n === 5 ? '오각뿔' : '육각뿔';
const ans = 2 * n - (n + 1);
return {
  stem: `다음 그림에서 ${name}의 교점의 개수를 $a$, 교선의 개수를 $b$라고 할 때, $b-a$의 값을 구하시오.`,
  figure: figPyramid(n===5?4:n, 'P', ['A','B','C','D','E','F'].slice(0,n===5?4:n)),
  answer: String(ans),
  solution: `교점은 $a=${n+1}$개, 교선은 $b=${2*n}$개이므로 $b-a=${ans}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1g_u4_1_1_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.15,label:'A'},{t:0.5,label:'B'},{t:0.85,label:'C'}], [], {lineLabel:'l'});
return {
  stem: `다음 그림에서 세 점 $A$, $B$, $C$는 한 직선 위에 있다. 다음 표현 중 서로 같은 도형끼리 묶어 만들 수 있는 쌍의 개수를 구하시오.\nㄱ. $\\overrightarrow{AB}$　ㄴ. $\\overrightarrow{AC}$　ㄷ. $\\overleftrightarrow{AB}$　ㄹ. $\\overleftrightarrow{BC}$　ㅁ. $\\overline{AC}$　ㅂ. $\\overline{CA}$`,
  figure: fig,
  answer: '3',
  solution: `(ㄱ, ㄴ), (ㄷ, ㄹ), (ㅁ, ㅂ)의 $3$쌍이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1g_u4_1_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ab = pick([12, 14, 16, 18, 20]);
const nb = (3 * ab) / 4;
const fig = figLinePts([{t:0.1,label:'A'},{t:0.3,label:'N'},{t:0.5,label:'M'},{t:0.9,label:'B'}], [{from:'A',to:'B',label:`${ab} cm`}], {segOnly:true});
return {
  stem: `다음 그림에서 점 $M$은 선분 $AB$의 중점이고, 점 $N$은 선분 $AM$의 중점이다. $AB=${ab}\\,\\mathrm{cm}$일 때, $NB$의 길이를 구하시오.`,
  figure: fig,
  answer: String(nb),
  solution: `$\\overline{NB}=\\dfrac{3}{4}\\overline{AB}=\\dfrac{3}{4}\\times${ab}=${nb}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1g_u4_1_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(75, 105), b = randInt(35, 65), ans = a - b;
const fig = figRaysO([{deg:0},{deg:180},{deg:b},{deg:180+b},{deg:b+a},{deg:180+b+a}], [{a1:0,a2:b,label:'b'},{a1:b,a2:b+a,label:'a'},{a1:b+a,a2:180,label:`${180-a-b}°`}], [], {oLabel:false});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(ans + pick([-10,-5,5,10,15]));
const opts = shuffle([ans, ...wrongs]).map(v => `$${v}^\\circ$`);
return {
  stem: `다음 그림에서 $\\angle a=${a}^\\circ$, $\\angle b=${b}^\\circ$일 때, $\\angle a-\\angle b$의 크기를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${ans}^\\circ$`)],
  solution: `$\\angle a-\\angle b=${a}°-${b}°=${ans}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1g_u4_1_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(35, 65);
const fig = figRaysO([{deg:180},{deg:0},{deg:x},{deg:90+x}], [{a1:0,a2:x,label:'x'},{a1:90+x,a2:180,label:`${90-x}°`}], [[x,90+x]], {flat:true, oLabel:false});
return {
  stem: `다음 그림에서 $\\angle x$의 크기를 구하시오.`,
  figure: fig,
  answer: String(x),
  solution: `직각 $90°$를 제외한 두 각의 합이 $90°$이므로 $\\angle x=90°-${90-x}°=${x}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1g_u4_1_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([2, 3, 4]);
const x = 180 / (k + 1);
const fig = figRaysO([{deg:180},{deg:0},{deg:x}], [{a1:0,a2:x,label:'x'},{a1:x,a2:180,label:'y'}], [], {flat:true, oLabel:false});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(x + pick([-15,-10,10,15,20]));
const opts = shuffle([x, ...wrongs]).map(v => `$${v}^\\circ$`);
return {
  stem: `다음 그림에서 $\\angle x:\\angle y=1:${k}$일 때, $\\angle x$의 크기를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${x}^\\circ$`)],
  solution: `$\\angle x=180°\\times\\dfrac{1}{1+${k}}=${x}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1g_u4_1_2_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
  stem: `다음 그림의 육각뿔에서 교점의 개수를 $a$, 교선의 개수를 $b$라고 할 때, $a+b$의 값을 구하시오.`,
  figure: figPyramid(6, 'P', ['A','B','C','D','E','F']),
  answer: '19',
  solution: `교점은 $a=7$개, 교선은 $b=12$개이므로 $a+b=19$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1g_u4_1_2_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.1,label:'A'},{t:0.3,label:'B'},{t:0.5,label:'E'},{t:0.7,label:'C'},{t:0.9,label:'D'}], [], {lineLabel:'l'});
const bad = '$\\overrightarrow{BE}=\\overrightarrow{EB}$';
const opts = shuffle(['$\\overline{BE}=\\overline{EC}$', '$\\overleftrightarrow{AB}=\\overleftrightarrow{CD}$', '$\\overrightarrow{BC}=\\overrightarrow{BD}$', bad, '$\\overline{AC}=\\overline{CA}$']);
return {
  stem: `다음 그림에서 직선 $l$ 위의 다섯 점 $A$, $B$, $E$, $C$, $D$가 이 순서로 놓여 있고 $E$는 선분 $BC$의 중점이다. 옳지 않은 것을 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(bad)],
  solution: `반직선 $BE$와 반직선 $EB$는 시작점과 방향이 다르므로 같지 않다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1g_u4_1_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(25, 45), b = randInt(70, 105);
const ans = b - a;
const fig = figRaysO([{deg:0},{deg:180},{deg:a},{deg:180+a},{deg:a+b},{deg:180+a+b}], [{a1:0,a2:a,label:'a'},{a1:a,a2:a+b,label:'b'},{a1:a+b,a2:180,label:`${180-a-b}°`}], [], {oLabel:false});
return {
  stem: `다음 그림에서 $\\angle a=${a}°$, $\\angle b=${b}°$일 때, $\\angle b-\\angle a$의 크기를 구하시오.`,
  figure: fig,
  answer: String(ans),
  solution: `$\\angle b-\\angle a=${b}°-${a}°=${ans}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1g_u4_1_2_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ansTxt = '$3$개';
const opts = shuffle(['$1$개', '$2$개', ansTxt, '$4$개', '$5$개']);
return {
  stem: `길이가 $3\\,\\mathrm{cm}$, $5\\,\\mathrm{cm}$, $6\\,\\mathrm{cm}$, $8\\,\\mathrm{cm}$인 막대기 $4$개 중에서 $3$개를 골라 만들 수 있는 삼각형의 개수를 고르시오.`,
  choices: opts,
  answer: CIRCLED[opts.indexOf(ansTxt)],
  solution: `$(3,5,6)$, $(3,6,8)$, $(5,6,8)$의 $3$가지가 삼각형 조건을 만족한다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1g_u4_1_3_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.12,label:'A'},{t:0.37,label:'B'},{t:0.63,label:'C'},{t:0.88,label:'D'}], [], {lineLabel:'l'});
return {
  stem: `다음 그림에서 한 직선 위에 같은 간격으로 놓인 네 점에 대한 설명 중 옳지 않은 설명의 개수를 구하시오.\n① $\\overleftrightarrow{BC}=\\overleftrightarrow{AD}$　② $\\overrightarrow{AB}=\\overrightarrow{BC}$　③ $\\overline{AC}=\\overline{CA}$　④ $\\overrightarrow{BD}=\\overrightarrow{DC}$　⑤ $\\overline{AB}=\\overleftrightarrow{AB}$`,
  figure: fig,
  answer: '3',
  solution: `②, ④, ⑤의 $3$개가 옳지 않다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1g_u4_1_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([4, 5, 6]);
const a = (n * (n - 1)) / 2, b = n * (n - 1);
const pts = [];
for (let i = 0; i < n; i++) {
  const ang = (i * 2 * Math.PI) / n;
  pts.push({x: 120 + 55*Math.cos(ang), y: 75 + 45*Math.sin(ang), label: String.fromCharCode(65+i)});
}
return {
  stem: `다음 그림에서 원 위의 $${n}$개의 점 중에서 두 점을 지나는 서로 다른 선분을 $a$개, 반직선을 $b$개라고 할 때, $b-a$의 값을 구하시오.`,
  figure: figDotsPlane(pts),
  answer: String(b - a),
  solution: `$a=${a}$, $b=${b}$이므로 $b-a=${b-a}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1g_u4_1_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ab = 8 * randInt(2, 5);
const mq = ab / 8;
const fig = figLinePts([{t:0.1,label:'A'},{t:0.3,label:'P'},{t:0.5,label:'M'},{t:0.6,label:'Q'},{t:0.9,label:'B'}], [{from:'A',to:'B',label:`${ab} cm`}], {segOnly:true});
return {
  stem: `다음 그림에서 점 $M$은 선분 $AB$의 중점이고, 점 $P$와 점 $Q$는 각각 선분 $AM$과 선분 $PB$의 중점이다. $AB=${ab}\\,\\mathrm{cm}$일 때, 선분 $MQ$의 길이를 구하시오.`,
  figure: fig,
  answer: String(mq),
  solution: `$\\overline{PB}=\\dfrac{3}{4}\\overline{AB}$, $\\overline{PQ}=\\dfrac{3}{8}\\overline{AB}$이므로 $\\overline{MQ}=\\overline{PM}-\\overline{PQ}=\\dfrac{1}{8}\\overline{AB}=${mq}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1g_u4_1_3_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = 1, b = 2, c = 3;
const y = (180 * b) / (a + b + c);
const fig = figRaysO([{deg:180},{deg:0},{deg:30},{deg:90}], [{a1:0,a2:30,label:'x'},{a1:30,a2:90,label:'y'},{a1:90,a2:180,label:'z'}], [], {flat:true, oLabel:false});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(y + pick([-20,-10,10,20,30]));
const opts = shuffle([y, ...wrongs]).map(v => `$${v}°$`);
return {
  stem: `다음 그림에서 $\\angle x:\\angle y:\\angle z=1:2:3$일 때, $\\angle y$의 크기를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${y}°$`)],
  solution: `$\\angle y=180°\\times\\dfrac{2}{1+2+3}=${y}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1g_u4_1_3_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fold = randInt(50, 68);
const x = fold, y = 180 - 2 * fold, z = fold;
const ans = x + y + z; // 180
return {
  stem: `다음 그림에서 직사각형 모양의 종이를 접었을 때, 접힌 부분의 각이 $\\angle x=${fold}^\\circ$이다. $\\angle y+\\angle z$의 크기를 구하시오.`,
  figure: figPaperFold(fold, {foldBot:`${fold}°`, botOpen:'y', topLeft:'z'}),
  answer: String(y + z),
  solution: `$\\angle y=180^\\circ-2\\times${fold}^\\circ=${y}^\\circ$, 엇각에 의해 $\\angle z=${fold}^\\circ$이므로 $\\angle y+\\angle z=${y+z}^\\circ$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1g_u4_1_3_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
  stem: `찬솔이가 길이 $2\\,\\mathrm{cm}$ 막대 $2$개, $3\\,\\mathrm{cm}$ 막대 $2$개, $4\\,\\mathrm{cm}$ 막대 $2$개, $5\\,\\mathrm{cm}$ 막대 $2$개를 갖고 있다. 세 개의 막대를 이용하여 만들 수 있는 서로 다른 삼각형의 개수를 구하시오.`,
  answer: '9',
  solution: `세 변의 길이 조건을 만족하는 서로 다른 조합은 $(2,2,3),(2,3,3),(2,3,4),(2,4,4),(2,4,5),(2,5,5),(3,3,4),(3,3,5),(3,4,4)$ 등 총 $9$개이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1g_u4_1_3_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const de = randInt(8, 16);
return {
  stem: `다음 그림에서 두 사각형 $ABCD$와 $GCEF$가 정사각형이고 $\\overline{BG}=${de}\\,\\mathrm{cm}$일 때, 선분 $DE$의 길이를 구하시오.`,
  figure: figTwoSquaresAttached(7, 5),
  answer: String(de),
  solution: `$\\triangle BCG\\equiv\\triangle DCE$($SAS$ 합동)이므로 $\\overline{DE}=\\overline{BG}=${de}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1g_u4_1_3_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
  stem: `다음 그림에서 정사각형 $ABCD$ 위에 선분 $BE=$선분 $CF$가 되도록 점 $E$, $F$를 잡았을 때, $\\overline{AE}$와 $\\overline{BF}$가 이루는 각 $\\angle x$의 크기를 구하시오.`,
  figure: figSquareBE_CF(true),
  answer: '90',
  solution: `$\\triangle ABE\\equiv\\triangle BCF$($SAS$ 합동)이므로 $\\angle x=90°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1h_u4_1_1_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const good = '두 점을 지나는 직선은 오직 하나뿐이다.';
const opts = shuffle([
  '한 점을 지나는 직선은 $2$개이다.',
  '두 점을 잇는 선 중 가장 긴 것은 선분이다.',
  good,
  '시작점이 같으면 두 반직선은 항상 같다.',
  '선분 $AB$와 직선 $AB$는 같다.'
]);
return {
  stem: `다음 설명 중 옳은 것을 고르시오.`,
  choices: opts,
  answer: CIRCLED[opts.indexOf(good)],
  solution: `서로 다른 두 점을 지나는 직선은 오직 하나뿐이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1h_u4_1_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.1,label:'A'},{t:0.5,label:'C'},{t:0.7,label:'D'},{t:0.9,label:'B'}], [], {segOnly:true});
const bad = '$\\overline{AB}=3\\overline{CD}$';
const opts = shuffle(['$\\overline{AC}=\\overline{CB}$', bad, '$\\overline{CD}=\\overline{DB}$', '$\\overline{AD}=\\dfrac{3}{4}\\overline{AB}$', '$\\overline{CD}=\\dfrac{1}{4}\\overline{AB}$']);
return {
  stem: `다음 그림에서 점 $C$는 선분 $AB$의 중점이고 점 $D$는 선분 $BC$의 중점이다. 옳지 않은 식을 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(bad)],
  solution: `$\\overline{AB}=4\\overline{CD}$이므로 ${bad}는 옳지 않다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1h_u4_1_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const dob = randInt(35, 75);
const aod = 180 - dob;
const fig = figRaysO([{deg:180,label:'A'},{deg:0,label:'B'},{deg:dob,label:'D'}], [{a1:0,a2:dob,label:`${dob}°`},{a1:dob,a2:180,label:'?'}], [], {flat:true});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(aod + pick([-15,-10,10,15,20]));
const opts = shuffle([aod, ...wrongs]).map(v => `$${v}^\\circ$`);
return {
  stem: `다음 그림에서 $\\angle AOB$는 평각이고 $\\angle DOB=${dob}^\\circ$일 때, $\\angle AOD$의 크기를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${aod}^\\circ$`)],
  solution: `$\\angle AOD=180°-${dob}°=${aod}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1h_u4_1_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(25, 45), y = x + randInt(5, 20);
const fig = figRaysO([{deg:0},{deg:180},{deg:x},{deg:180+x},{deg:x+y},{deg:180+x+y}], [{a1:0,a2:x,label:'x'},{a1:x,a2:x+y,label:'y'},{a1:x+y,a2:180,label:`${180-x-y}°`}], [], {oLabel:false});
return {
  stem: `다음 그림에서 $\\angle x=${x}°$, $\\angle y=${y}°$일 때, $\\angle y-\\angle x$의 값을 구하시오.`,
  figure: fig,
  answer: String(y - x),
  solution: `$\\angle y-\\angle x=${y}-${x}=${y-x}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1h_u4_1_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const h = randInt(3, 9);
return {
  stem: `다음 그림과 같은 사다리꼴 $ABCD$에서 점 $D$와 직선 $BC$ 사이의 거리를 구하시오.`,
  figure: figQuadDist('trap', {h: `${h} cm`}),
  answer: String(h),
  solution: `평행한 두 변 사이의 수직 거리가 $${h}\\,\\mathrm{cm}$이므로 거리는 $${h}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1h_u4_1_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figGrid(6, 5, [{x:1,y:4,label:'A'},{x:3,y:2,label:'C'},{x:5,y:1,label:'B'},{x:5,y:4,label:'D'}]);
const ansTxt = '직선 $AB$와 직선 $CD$';
const opts = shuffle(['직선 $AD$와 직선 $BC$', ansTxt, '직선 $AC$와 직선 $BD$', '직선 $AB$와 직선 $AD$', '직선 $BC$와 직선 $CD$']);
return {
  stem: `다음 모눈종이에서 점 $C$가 선분 $AB$ 위에 있을 때, 교점이 $C$인 두 직선을 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(ansTxt)],
  solution: `두 직선 모두 점 $C$를 지나므로 교점이 $C$인 두 직선은 ${ansTxt}이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1h_u4_1_1_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ansTxt = '$90°$';
const opts = shuffle(['$45°$', '$60°$', ansTxt, '$105°$', '$120°$']);
return {
  stem: `다음 그림의 정사각형 $ABCD$에서 $\\overline{BE}=\\overline{CF}$이고, $\\overline{AE}$와 $\\overline{BF}$의 교점을 $G$라고 할 때, $\\angle AGF$의 크기를 고르시오.`,
  figure: figSquareBE_CF(true),
  choices: opts,
  answer: CIRCLED[opts.indexOf(ansTxt)],
  solution: `$\\triangle ABE\\equiv\\triangle BCF$($SAS$ 합동)이므로 $\\angle AGF=90°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1h_u4_1_2_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
  stem: `다음 그림에서 오각기둥의 교점의 개수를 $a$, 교선의 개수를 $b$라 할 때, $a+b$의 값을 구하시오.`,
  figure: figPrism(5, ['A','B','C','D','E'], ['F','G','H','I','J']),
  answer: '25',
  solution: `오각기둥의 교점은 $a=10$개, 교선은 $b=15$개이므로 $a+b=25$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1h_u4_1_2_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = 4;
const pts = [{x:70,y:40,label:'A'},{x:170,y:40,label:'B'},{x:170,y:115,label:'C'},{x:70,y:115,label:'D'}];
const ansTxt = '$12$개';
const opts = shuffle(['$6$개', '$8$개', ansTxt, '$16$개', '$24$개']);
return {
  stem: `다음 그림에서 어느 세 점도 한 직선 위에 있지 않은 네 점 중에서 두 점을 지나는 반직선의 개수를 고르시오.`,
  figure: figDotsPlane(pts),
  choices: opts,
  answer: CIRCLED[opts.indexOf(ansTxt)],
  solution: `서로 다른 반직선의 개수는 $4\\times 3=12$개이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1h_u4_1_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(2, 6);
const mn = 3 * k, ab = 4 * k;
const fig = figLinePts([{t:0.1,label:'A'},{t:0.37,label:'M'},{t:0.63,label:'B'},{t:0.77,label:'N'},{t:0.9,label:'C'}], [{from:'M',to:'N',label:`${mn} cm`}], {segOnly:true});
return {
  stem: `다음 그림에서 $\\overline{AB}=2\\times\\overline{BC}$이고, 두 점 $M$, $N$은 각각 $\\overline{AB}$, $\\overline{BC}$의 중점이다. $\\overline{MN}=${mn}\\,\\mathrm{cm}$일 때, $\\overline{AB}$의 길이를 구하시오.`,
  figure: fig,
  answer: String(ab),
  solution: `$\\overline{MN}=\\dfrac{3}{4}\\overline{AB}=${mn}$이므로 $\\overline{AB}=${ab}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1h_u4_1_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(25, 45);
const fig = figRaysO([{deg:0},{deg:180},{deg:2*x},{deg:180+2*x}], [{a1:0,a2:2*x,label:'2x'},{a1:2*x,a2:180,label:`${180-2*x}°`}], [], {oLabel:false});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(x + pick([-8,-4,4,8,12]));
const opts = shuffle([x, ...wrongs]).map(v => `$${v}$`);
return {
  stem: `다음 그림에서 $x$의 값을 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${x}$`)],
  solution: `$2x+${180-2*x}=180$이므로 $x=${x}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1h_u4_1_2_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bd = randInt(5, 10), ce = randInt(4, 9);
return {
  stem: `다음 그림에서 삼각형 $ABC$는 $\\overline{AC}=\\overline{AB}$, $\\angle CAB=90°$인 직각이등변삼각형이다. $\\overline{BD}=${bd}\\,\\mathrm{cm}$, $\\overline{CE}=${ce}\\,\\mathrm{cm}$일 때, $\\overline{DE}$의 길이를 구하시오.`,
  figure: figIsoRightOnLine(bd, ce),
  answer: String(bd + ce),
  solution: `$\\triangle ABD\\equiv\\triangle CAE$($ASA$ 또는 $RHA$ 합동)이므로 $\\overline{DE}=\\overline{DA}+\\overline{AE}=\\overline{CE}+\\overline{BD}=${bd+ce}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1h_u4_1_2_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ab = randInt(5, 12), bc = randInt(4, 9);
return {
  stem: `다음 그림에서 맞꼭지각과 변의 길이 조건으로 $\\triangle ABC\\equiv\\triangle EDC$일 때, $\\overline{ED}=${ab}$이면 $\\overline{AB}$의 길이를 구하시오.`,
  figure: figLakeWidth(`${bc}`, `${ab}`, `${bc}`, `${bc+2}`),
  answer: String(ab),
  solution: `대응변의 길이가 같으므로 $\\overline{AB}=\\overline{ED}=${ab}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1h_u4_1_3_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
  stem: `다음 그림에서 사각뿔의 교점의 개수를 $a$개, 교선의 개수를 $b$개라고 할 때, $a+b$의 값을 구하시오.`,
  figure: figPyramid(4, 'P', ['A','B','C','D']),
  answer: '13',
  solution: `교점은 $a=5$개, 교선은 $b=8$개이므로 $a+b=13$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1h_u4_1_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.15,label:'A'},{t:0.5,label:'B'},{t:0.85,label:'C'}], [], {lineLabel:'l'});
const ansTxt = '$\\overrightarrow{BA}$와 방향이 반대인 반직선';
const opts = shuffle(['$\\overrightarrow{BC}$', '$\\overrightarrow{AB}$', '$\\overrightarrow{CB}$', '$\\overrightarrow{AC}$', '$\\overrightarrow{CA}$']);
// wait: same as BC -> ray BD! Let's add D!
const fig2 = figLinePts([{t:0.12,label:'A'},{t:0.37,label:'B'},{t:0.63,label:'C'},{t:0.88,label:'D'}], [], {lineLabel:'l'});
const opts2 = shuffle(['$\\overrightarrow{BD}$', '$\\overrightarrow{AB}$', '$\\overrightarrow{CB}$', '$\\overrightarrow{AC}$', '$\\overrightarrow{CA}$']);
return {
  stem: `다음 그림에서 반직선 $BC$와 같은 것을 고르시오.`,
  figure: fig2,
  choices: opts2,
  answer: CIRCLED[opts2.indexOf('$\\overrightarrow{BD}$')],
  solution: `시작점이 $B$이고 방향이 같은 반직선은 $\\overrightarrow{BD}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1h_u4_1_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ab = 4 * randInt(4, 9);
const mb = (3 * ab) / 4;
const fig = figLinePts([{t:0.1,label:'A'},{t:0.3,label:'M'},{t:0.5,label:'L'},{t:0.7,label:'N'},{t:0.9,label:'B'}], [{from:'A',to:'B',label:`${ab} cm`}], {segOnly:true});
return {
  stem: `다음 그림에서 세 점 $L$, $M$, $N$은 순서대로 선분 $AB$, 선분 $AL$, 선분 $LB$의 중점이다. 선분 $AB=${ab}\\,\\mathrm{cm}$일 때, 선분 $MB$의 길이를 구하시오.`,
  figure: fig,
  answer: String(mb),
  solution: `$\\overline{AM}=${ab/4}\\,\\mathrm{cm}$이므로 $\\overline{MB}=${ab}-${ab/4}=${mb}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1h_u4_1_3_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([2, 3, 4]);
const boc = 180 * k / (k + 2);
const bod = boc + 180 / (k + 2);
const fig = figRaysO([{deg:180,label:'A'},{deg:0,label:'D'},{deg:180-36,label:'B'},{deg:36,label:'C'}], [], [], {flat:true});
return {
  stem: `다음 그림에서 $\\angle AOD$가 평각이고 $\\angle AOB=\\dfrac{1}{${k}}\\angle BOC$, $\\angle COD=\\dfrac{1}{${k}}\\angle BOC$일 때, $\\angle BOD$의 크기를 구하시오.`,
  figure: fig,
  answer: String(bod),
  solution: `$\\angle BOC=180°\\times\\dfrac{${k}}{${k+2}}=${boc}°$, $\\angle COD=${180/(k+2)}°$이므로 $\\angle BOD=${bod}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1h_u4_1_3_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(20, 35);
const a1 = x, a2 = 2 * x + 10, a3 = 180 - a1 - a2;
const fig = figRaysO([{deg:0},{deg:180},{deg:a1},{deg:180+a1},{deg:a1+a2},{deg:180+a1+a2}], [{a1:0,a2:a1,label:'x'},{a1:a1,a2:a1+a2,label:'2x+10°'},{a1:a1+a2,a2:180,label:`${a3}°`}], [], {oLabel:false});
return {
  stem: `다음 그림에서 세 직선이 한 점에서 만날 때, $\\angle x$의 크기를 구하시오.`,
  figure: fig,
  answer: String(x),
  solution: `$x+(2x+10)+${a3}=180$에서 $3x=${170-a3}$, $\\angle x=${x}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1h_u4_1_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const h = randInt(4, 8);
const bad = '점 $C$와 직선 $AB$ 사이의 거리는 $\\overline{BC}$이다.';
const opts = shuffle([
  '$\\overline{AD}\\parallel\\overline{BC}$이다.',
  `점 $A$와 직선 $BC$ 사이의 거리는 $${h}\\,\\mathrm{cm}$이다.`,
  '$\\overline{AH}\\perp\\overline{BC}$이다.',
  '선분 $AH$는 변 $BC$의 수선이다.',
  bad
]);
return {
  stem: `다음 그림에서 사다리꼴 $ABCD$($\\angle B$는 예각)에 대한 설명 중 옳지 않은 것을 고르시오.`,
  figure: figQuadDist('trap', {h: `${h} cm`}),
  choices: opts,
  answer: CIRCLED[opts.indexOf(bad)],
  solution: `$\\angle B$가 직각이 아니므로 선분 $BC$는 점 $C$와 직선 $AB$ 사이의 거리가 아니다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1h_u4_1_3_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bo = randInt(4, 11);
return {
  stem: `다음 그림에서 $\\overline{AO}=\\overline{DO}$, $\\overline{BO}=${bo}$, $\\overline{AB}=\\overline{DC}$이고 두 선분 $AD$, $BC$의 교점이 $O$일 때, 선분 $CO$의 길이를 구하시오.`,
  figure: figBowtie(['A','B','D','C','O'], true),
  answer: String(bo),
  solution: `$\\triangle AOB\\equiv\\triangle DOC$이므로 $\\overline{CO}=\\overline{BO}=${bo}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1i_u5_1_1_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
  stem: `다음 그림과 같은 사각뿔에서 교점의 개수와 교선의 개수의 합을 구하시오.`,
  figure: figPyramid(4, 'P', ['A','B','C','D']),
  answer: '13',
  solution: `교점 $5$개와 교선 $8$개의 합은 $5+8=13$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1i_u5_1_1_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.12,label:'A'},{t:0.37,label:'B'},{t:0.63,label:'C'},{t:0.88,label:'D'}], [], {lineLabel:'l'});
return {
  stem: `다음 그림과 같이 한 직선 위에 네 점 $A$, $B$, $C$, $D$가 차례로 있을 때, 반직선 $AB$, $AC$, $AD$, $BC$, $CA$ 중 반직선 $AC$와 같은 것의 개수를 구하시오.`,
  figure: fig,
  answer: '3',
  solution: `시작점이 $A$이고 오른쪽으로 향하는 반직선은 $\\overrightarrow{AB}$, $\\overrightarrow{AC}$, $\\overrightarrow{AD}$의 $3$개이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1i_u5_1_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const o1 = randInt(92, 115), o2 = randInt(120, 145), o3 = randInt(150, 179);
const arr = shuffle([0, randInt(40, 89), o1, o2, o3]);
return {
  stem: `다음 각 중 둔각의 개수를 구하시오. $${arr.join('^\\circ$, $')}^\\circ$`,
  answer: '3',
  solution: `$90°$보다 크고 $180°$보다 작은 둔각은 $${o1}°$, $${o2}°$, $${o3}°$의 $3$개이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1i_u5_1_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(2, 6);
const ab = 20 * k / 2; // multiple of 20? 20, 40
const ac = ab / 4, bc = ab - ac, cd = bc / 5;
const fig = figLinePts([{t:0.1,label:'A'},{t:0.3,label:'C'},{t:0.45,label:'D'},{t:0.9,label:'B'}], [{from:'A',to:'B',label:`${ab} cm`}], {segOnly:true});
return {
  stem: `다음 그림에서 $AC=\\dfrac{1}{4}AB$, $CD=\\dfrac{1}{5}BC$, $AB=${ab}\\,\\mathrm{cm}$일 때, $CD$의 길이를 구하시오.`,
  figure: fig,
  answer: String(cd),
  solution: `$AC=${ac}\\,\\mathrm{cm}$, $BC=${bc}\\,\\mathrm{cm}$이므로 $CD=\\dfrac{1}{5}\\times${bc}=${cd}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1i_u5_1_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(40, 80);
const fig = figRaysO([{deg:180},{deg:0},{deg:a}], [{a1:0,a2:a,label:'x'},{a1:a,a2:180,label:'y'}], [], {flat:true, oLabel:false});
return {
  stem: `다음 그림에서 일직선 위의 두 각 $\\angle x$와 $\\angle y$의 합을 구하시오.`,
  figure: fig,
  answer: '180',
  solution: `평각의 크기는 $180°$이므로 $\\angle x+\\angle y=180°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1i_u5_1_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(25, 45);
const fig = figRaysO([{deg:0},{deg:180},{deg:x},{deg:180+x}], [{a1:0,a2:x,label:'x'},{a1:x,a2:180,label:`${180-x}°`}], [], {oLabel:false});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(x + pick([-10,-5,5,10,15]));
const opts = shuffle([x, ...wrongs]).map(v => `$${v}°$`);
return {
  stem: `다음 그림에서 $\\angle x$의 크기를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${x}°$`)],
  solution: `$\\angle x=180°-${180-x}°=${x}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1i_u5_1_1_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const y = (180 * 5) / 12; // 75
const fig = figRaysO([{deg:180},{deg:0},{deg:30},{deg:105}], [{a1:0,a2:30,label:'x'},{a1:30,a2:105,label:'y'},{a1:105,a2:180,label:'z'}], [], {flat:true, oLabel:false});
const opts = shuffle([60, 70, 75, 80, 90]).map(v => `$${v}°$`);
return {
  stem: `다음 그림에서 $\\angle x:\\angle y:\\angle z=2:5:5$일 때, $\\angle y$의 크기를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf('$75°$')],
  solution: `$\\angle y=180°\\times\\dfrac{5}{2+5+5}=75°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1i_u5_1_2_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ansTxt = '$15$';
const opts = shuffle(['$12$', '$14$', ansTxt, '$16$', '$18$']);
return {
  stem: `다음 그림에서 삼각기둥의 교점의 개수와 교선의 개수의 합이 얼마인지 고르시오.`,
  figure: figPrism(3, ['A','B','C'], ['D','E','F']),
  choices: opts,
  answer: CIRCLED[opts.indexOf(ansTxt)],
  solution: `삼각기둥의 교점은 $6$개, 교선은 $9$개이므로 합은 $15$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1i_u5_1_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(16, 26);
const fig = figRaysO([{deg:0},{deg:180},{deg:2*x},{deg:180+2*x},{deg:5*x},{deg:180+5*x}], [{a1:0,a2:2*x,label:'2x'},{a1:2*x,a2:5*x,label:'3x'},{a1:5*x,a2:180,label:`${180-5*x}°`}], [], {oLabel:false});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(x + pick([-6,-3,3,6,9]));
const opts = shuffle([x, ...wrongs]).map(v => `$${v}°$`);
return {
  stem: `다음 그림에서 $\\angle x$의 크기를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${x}°$`)],
  solution: `$2x+3x+${180-5*x}=180$에서 $5x=${5*x}$, $\\angle x=${x}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1i_u5_1_3_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ansTxt = '$96$';
const opts = shuffle(['$72$', '$84$', '$90$', ansTxt, '$108$']);
return {
  stem: `다음 그림과 같은 직육면체에서 교점의 개수를 $a$, 교선의 개수를 $b$라고 할 때, $a\\times b$의 값을 고르시오.`,
  figure: figPrism(4, ['A','D','C','B'], ['E','H','G','F']),
  choices: opts,
  answer: CIRCLED[opts.indexOf(ansTxt)],
  solution: `교점 $a=8$개, 교선 $b=12$개이므로 $a\\times b=8\\times 12=96$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1i_u5_1_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = 4;
const pts = [{x:70,y:40,label:'A'},{x:170,y:40,label:'B'},{x:170,y:115,label:'C'},{x:70,y:115,label:'D'}];
return {
  stem: `다음 그림과 같이 어느 세 점도 한 직선 위에 있지 않은 네 점 $A$, $B$, $C$, $D$가 있다. 두 점을 이어 만들 수 있는 직선의 개수를 $a$, 반직선의 개수를 $b$라 할 때, $a+b$의 값을 구하시오.`,
  figure: figDotsPlane(pts),
  answer: '18',
  solution: `$a=6$, $b=12$이므로 $a+b=18$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1i_u5_1_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.12,label:'A'},{t:0.37,label:'B'},{t:0.63,label:'C'},{t:0.88,label:'D'}], [], {lineLabel:'l'});
return {
  stem: `다음 그림과 같이 한 직선 위에 있는 네 점 $A$, $B$, $C$, $D$ 중 두 점을 골라 만들 수 있는 서로 다른 직선의 개수를 $a$, 반직선의 개수를 $b$, 선분의 개수를 $c$라 할 때, $a+b+c$의 값을 구하시오.`,
  figure: fig,
  answer: '13',
  solution: `$a=1$, $b=6$, $c=6$이므로 $a+b+c=1+6+6=13$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1i_u5_1_3_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(3, 6);
const ad = 4 * k, bc = k;
const fig = figLinePts([{t:0.1,label:'A'},{t:0.5,label:'B'},{t:0.7,label:'C'},{t:0.9,label:'D'}], [{from:'A',to:'D',label:`${ad} cm`}], {segOnly:true});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(bc + pick([-2,-1,1,2,3]));
const opts = shuffle([bc, ...wrongs]).map(v => `$${v}\\,\\mathrm{cm}$`);
return {
  stem: `다음 그림에서 $AD=${ad}\\,\\mathrm{cm}$이고 $AB=2BC$, $AC=3CD$일 때, $BC$의 길이를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${bc}\\,\\mathrm{cm}$`)],
  solution: `$BC=x$라 하면 $AB=2x$, $AC=3x$, $CD=x$이므로 $4x=${ad}$, $BC=${bc}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1i_u5_1_3_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(8, 13), b = randInt(4, 7);
const bad = a - b;
const sSet = new Set([bad]);
while (sSet.size < 5) sSet.add(randInt(a - b + 1, a + b - 1));
const opts = shuffle([...sSet]).map(v => `$${v}$`);
return {
  stem: `삼각형의 세 변의 길이가 $${a}$, $${b}$, $x$일 때, $x$의 값이 될 수 없는 것을 고르시오.`,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${bad}$`)],
  solution: `$${a-b}<x<${a+b}$이어야 하므로 $${bad}$는 될 수 없다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1i_u5_1_3_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const be = randInt(10, 18);
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(be + pick([-4,-2,2,4,6]));
const opts = shuffle([be, ...wrongs]).map(v => `$${v}\\,\\mathrm{cm}$`);
return {
  stem: `다음 그림에서 사각형 $ABCD$와 사각형 $ECFG$가 정사각형이고 $\\overline{BE}=${be}\\,\\mathrm{cm}$일 때, $\\overline{DF}$의 길이를 고르시오.`,
  figure: figTwoSquaresAttached(7, 5),
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${be}\\,\\mathrm{cm}$`)],
  solution: `$\\triangle BCE\\equiv\\triangle DCF$($SAS$ 합동)이므로 $\\overline{DF}=\\overline{BE}=${be}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1j_u4_1_1_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
  stem: `다음 그림과 같은 육각기둥에서 교점의 개수를 $a$개, 교선의 개수를 $b$개라고 할 때, $b-a$의 값을 구하시오.`,
  figure: figPrism(6, ['A','B','C','D','E','F'], ['G','H','I','J','K','L']),
  answer: '6',
  solution: `교점은 $a=12$개, 교선은 $b=18$개이므로 $b-a=18-12=6$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1j_u4_1_1_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
  stem: `다음 문장 중 옳은 것의 개수를 구하시오.\n㉠ 한 점을 지나는 직선은 $2$개뿐이다.\n㉡ 두 점을 잇는 선 중 가장 짧은 것은 두 점을 잇는 선분이다.\n㉢ 시작점과 방향이 같은 두 반직선은 서로 같다.\n㉣ 선분 $AB$와 직선 $AB$는 같은 도형이다.`,
  answer: '2',
  solution: `㉡과 ㉢의 $2$개가 옳다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1j_u4_1_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(20, 35);
const fig = figRaysO([{deg:0},{deg:180},{deg:3*x},{deg:180+3*x}], [{a1:0,a2:3*x,label:'3x'},{a1:3*x,a2:180,label:`${180-3*x}°`}], [], {oLabel:false});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(x + pick([-8,-4,4,8,12]));
const opts = shuffle([x, ...wrongs]).map(v => `$${v}°$`);
return {
  stem: `다음 그림에서 $\\angle x$의 크기를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${x}°$`)],
  solution: `$3x+${180-3*x}=180$이므로 $\\angle x=${x}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1j_u4_1_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = '점 $C$는 직선 $l$ 위에 있다.';
const opts = shuffle([
  '점 $A$는 직선 $l$ 위에 있다.',
  bad,
  '점 $B$는 직선 $l$ 위에 있다.',
  '직선 $l$은 두 점 $A$, $B$를 지난다.',
  '점 $D$는 직선 $l$ 위에 있지 않다.'
]);
return {
  stem: `다음 그림에서 점과 직선에 대한 설명 중 옳지 않은 것을 고르시오.`,
  figure: svgWrap(260, 100, `<line x1="25" y1="50" x2="235" y2="50" stroke="#111" stroke-width="1.7"/><circle cx="70" cy="50" r="3.5" fill="#111"/><circle cx="170" cy="50" r="3.5" fill="#111"/><circle cx="120" cy="22" r="3.5" fill="#111"/><circle cx="195" cy="78" r="3.5" fill="#111"/>` + svgTxt(70,68,'A') + svgTxt(170,68,'B') + svgTxt(120,14,'C') + svgTxt(195,94,'D') + svgTxt(245,54,'l')),
  choices: opts,
  answer: CIRCLED[opts.indexOf(bad)],
  solution: `점 $C$는 직선 $l$ 밖에 있으므로 ${bad}는 옳지 않다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1j_u4_1_2_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.12,label:'A'},{t:0.37,label:'B'},{t:0.63,label:'C'},{t:0.88,label:'D'}], [], {lineLabel:'l'});
const bad = '$\\overrightarrow{AB}=\\overrightarrow{BC}$';
const opts = shuffle(['$\\overleftrightarrow{AB}=\\overleftrightarrow{CD}$', '$\\overline{BC}=\\overline{CB}$', bad, '$\\overrightarrow{AB}=\\overrightarrow{AD}$', '$\\overrightarrow{DC}=\\overrightarrow{DA}$']);
return {
  stem: `다음 그림에서 네 점 $A$, $B$, $C$, $D$가 직선 $l$ 위에 차례로 놓여 있다. 다음 중 옳지 않은 것을 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(bad)],
  solution: `시작점이 다르므로 $\\overrightarrow{AB}\\ne\\overrightarrow{BC}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1j_u4_1_2_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pts = [{x:70,y:45,label:'A'},{x:170,y:45,label:'B'},{x:120,y:115,label:'C'}];
return {
  stem: `다음 그림에서 한 직선 위에 있지 않은 세 점 $A$, $B$, $C$ 중 두 점을 지나는 직선의 개수를 구하시오.`,
  figure: figDotsPlane(pts),
  answer: '3',
  solution: `직선 $AB$, $BC$, $CA$의 $3$개이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1j_u4_1_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const w = randInt(8, 15), diag = randInt(12, 20);
return {
  stem: `다음 그림의 직사각형 $ABCD$에서 $\\overline{AB}=${w}\\,\\mathrm{cm}$, $\\overline{BD}=${diag}\\,\\mathrm{cm}$일 때, 두 점 $A$, $B$ 사이의 거리를 $x\\,\\mathrm{cm}$, 두 점 $B$, $D$ 사이의 거리를 $y\\,\\mathrm{cm}$라고 하면 $x+y$의 값을 구하시오.`,
  figure: figQuadDist('trap', {left:`${w} cm`, bot:`${diag-2} cm`, rightC:true}),
  answer: String(w + diag),
  solution: `$x=${w}$, $y=${diag}$이므로 $x+y=${w+diag}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1j_u4_1_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(22, 36);
const fig = figRaysO([{deg:0},{deg:180},{deg:2*x},{deg:180+2*x}], [{a1:0,a2:2*x,label:'2x'},{a1:2*x,a2:180,label:`${180-2*x}°`}], [], {oLabel:false});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(x + pick([-8,-4,4,8,12]));
const opts = shuffle([x, ...wrongs]).map(v => `$${v}^\\circ$`);
return {
  stem: `다음 그림에서 $\\angle x$의 크기를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${x}^\\circ$`)],
  solution: `$2x+${180-2*x}=180$이므로 $\\angle x=${x}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1j_u4_1_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(25, 45);
const fig = figRaysO([{deg:0},{deg:180},{deg:x},{deg:180+x},{deg:90+x},{deg:270+x}], [{a1:0,a2:x,label:'x'},{a1:x,a2:90+x,label:'90°'},{a1:90+x,a2:180,label:`${90-x}°`}], [[x,90+x]], {oLabel:false});
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(x + pick([-10,-5,5,10,15]));
const opts = shuffle([x, ...wrongs]).map(v => `$${v}^\\circ$`);
return {
  stem: `다음 그림에서 $\\angle x$의 크기를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${x}^\\circ$`)],
  solution: `$\\angle x=90°-${90-x}°=${x}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1j_u4_1_2_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pa = randInt(6, 15);
return {
  stem: `다음 그림에서 $\\angle POA=\\angle POB$이다. 점 $A$와 $B$는 점 $P$에서 반직선 $OX$와 $OY$에 내린 수선의 발이다. 선분 $PA$의 길이가 $${pa}\\,\\mathrm{cm}$일 때, 선분 $PB$의 길이를 구하시오.`,
  figure: figAngleBisectorDist(pa),
  answer: String(pa),
  solution: `$\\triangle POA\\equiv\\triangle POB$($RHA$ 또는 $ASA$ 합동)이므로 $\\overline{PB}=\\overline{PA}=${pa}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1j_u4_1_3_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figLinePts([{t:0.12,label:'A'},{t:0.37,label:'B'},{t:0.63,label:'C'},{t:0.88,label:'D'}], [], {lineLabel:'l'});
return {
  stem: `다음 그림에서 같은 것끼리 짝 지어진 것은 모두 몇 개인지 구하시오.\n① $\\overleftrightarrow{AB}$와 $\\overleftrightarrow{CD}$　② $\\overrightarrow{AB}$와 $\\overrightarrow{AC}$　③ $\\overline{BC}$와 $\\overline{CB}$　④ $\\overrightarrow{BC}$와 $\\overrightarrow{CB}$`,
  figure: fig,
  answer: '3',
  solution: `①, ②, ③의 $3$개가 서로 같은 도형이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1j_u4_1_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(3, 8);
const ad = 9 * k, bc = 2 * k;
const fig = figLinePts([{t:0.1,label:'A'},{t:0.55,label:'B'},{t:0.75,label:'C'},{t:0.9,label:'D'}], [{from:'A',to:'D',label:`${ad} cm`}], {segOnly:true});
return {
  stem: `다음 그림에서 $\\overline{AB}=2\\overline{BC}$, $\\overline{AC}=2\\overline{CD}$이고, $\\overline{AD}=${ad}\\,\\mathrm{cm}$일 때, $\\overline{BC}$의 길이를 구하시오.`,
  figure: fig,
  answer: String(bc),
  solution: `$\\overline{BC}=2k$, $\\overline{AB}=4k$, $\\overline{AC}=6k$, $\\overline{CD}=3k$이므로 $9k=${ad}$, $\\overline{BC}=${bc}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1j_u4_1_3_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = 72;
const fig = figRaysO([{deg:180},{deg:0},{deg:72},{deg:126}], [{a1:0,a2:72,label:'x'},{a1:72,a2:126,label:'y'},{a1:126,a2:180,label:'z'}], [], {flat:true, oLabel:false});
const opts = shuffle([54, 60, 72, 80, 90]).map(v => `$${v}°$`);
return {
  stem: `다음 그림에서 $\\angle x:\\angle y:\\angle z=4:3:3$일 때, $\\angle x$의 크기를 고르시오.`,
  figure: fig,
  choices: opts,
  answer: CIRCLED[opts.indexOf('$72°$')],
  solution: `$\\angle x=180°\\times\\dfrac{4}{4+3+3}=72°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1j_u4_1_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([2, 3]);
const cod = (90 * k) / (k + 1);
const fig = figRaysO([{deg:180,label:'A'},{deg:0,label:'D'},{deg:180-30,label:'B'},{deg:60,label:'C'}], [], [[60,150]], {flat:true});
return {
  stem: `다음 그림에서 $\\angle AOD$는 평각이고, $\\angle BOC$는 직각이다. $\\angle COD=${k}\\angle AOB$일 때, $\\angle COD$의 크기를 구하시오.`,
  figure: fig,
  answer: String(cod),
  solution: `$\\angle AOB+\\angle COD=90°$이므로 $\\angle COD=90°\\times\\dfrac{${k}}{${k+1}}=${cod}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1j_u4_1_3_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fold = randInt(52, 68);
const x = 180 - 2 * fold;
const wrongs = new Set();
while (wrongs.size < 4) wrongs.add(x + pick([-12,-6,6,12,18]));
const opts = shuffle([x, ...wrongs]).map(v => `$${v}°$`);
return {
  stem: `다음 그림에서 직사각형 모양의 종이를 접었다. 접힌 각이 $${fold}°$일 때, $\\angle x$의 크기를 고르시오.`,
  figure: figPaperFold(fold, {foldBot:`${fold}°`, botOpen:'x'}),
  choices: opts,
  answer: CIRCLED[opts.indexOf(`$${x}°$`)],
  solution: `$\\angle x=180°-2\\times${fold}°=${x}°$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1j_u4_1_3_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bc = randInt(18, 30), de = randInt(40, 70);
return {
  stem: `다음 그림에서 강의 폭 $\\overline{AB}$를 측정하였다. $\\overline{BC}=\\overline{EC}=${bc}\\,\\mathrm{m}$이고 $\\overline{DE}=${de}\\,\\mathrm{m}$일 때, 강의 폭을 구하시오.`,
  figure: figRiverWidth(bc, de),
  answer: String(de),
  solution: `$\\triangle ABC\\equiv\\triangle DEC$($ASA$ 합동)이므로 강의 폭 $\\overline{AB}=\\overline{DE}=${de}\\,\\mathrm{m}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_01_01_m1_f1j_u4_1_3_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const s1 = randInt(6, 10), s2 = s1 + 3;
return {
  stem: `다음 그림에서 사각형 $ABCD$와 사각형 $EFCG$는 한 변의 길이가 각각 $${s1}\\,\\mathrm{cm}$, $${s2}\\,\\mathrm{cm}$인 정사각형이다. 정사각형 $ABCD$의 둘레의 길이를 구하시오.`,
  figure: figTwoSquaresAttached(s1, s2),
  answer: String(4 * s1),
  solution: `정사각형 $ABCD$의 한 변의 길이가 $${s1}\\,\\mathrm{cm}$이므로 둘레의 길이는 $4\\times${s1}=${4*s1}\\,\\mathrm{cm}$이다.`
};
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
};
const __F1_LEVEL={"f1_72_01_01_m1_f11a_u4_1_1_001": 4, "f1_72_01_01_m1_f11a_u4_1_1_002": 2, "f1_72_01_01_m1_f11a_u4_1_1_003": 3, "f1_72_01_01_m1_f11a_u4_1_1_004": 2, "f1_72_01_01_m1_f11a_u4_1_1_006": 3, "f1_72_01_01_m1_f11a_u4_1_1_008": 4, "f1_72_01_01_m1_f11a_u4_1_1_016": 4, "f1_72_01_01_m1_f11a_u4_1_2_001": 3, "f1_72_01_01_m1_f11a_u4_1_2_002": 2, "f1_72_01_01_m1_f11a_u4_1_2_003": 3, "f1_72_01_01_m1_f11a_u4_1_2_004": 3, "f1_72_01_01_m1_f11a_u4_1_2_005": 2, "f1_72_01_01_m1_f11a_u4_1_2_006": 3, "f1_72_01_01_m1_f11a_u4_1_2_016": 3, "f1_72_01_01_m1_f1b_u4_1_1_001": 2, "f1_72_01_01_m1_f1b_u4_1_1_002": 3, "f1_72_01_01_m1_f1b_u4_1_1_003": 3, "f1_72_01_01_m1_f1b_u4_1_1_004": 3, "f1_72_01_01_m1_f1b_u4_1_1_005": 3, "f1_72_01_01_m1_f1b_u4_1_1_006": 3, "f1_72_01_01_m1_f1b_u4_1_1_013": 4, "f1_72_01_01_m1_f1b_u4_1_1_017": 4, "f1_72_01_01_m1_f1b_u4_1_1_018": 3, "f1_72_01_01_m1_f1b_u4_1_2_001": 3, "f1_72_01_01_m1_f1b_u4_1_2_002": 3, "f1_72_01_01_m1_f1b_u4_1_2_003": 3, "f1_72_01_01_m1_f1b_u4_1_2_004": 4, "f1_72_01_01_m1_f1b_u4_1_2_005": 3, "f1_72_01_01_m1_f1b_u4_1_3_002": 2, "f1_72_01_01_m1_f1b_u4_1_3_004": 4, "f1_72_01_01_m1_f1b_u4_1_3_005": 4, "f1_72_01_01_m1_f1b_u4_1_3_006": 3, "f1_72_01_01_m1_f1b_u4_1_3_009": 4, "f1_72_01_01_m1_f1b_u4_1_3_011": 3, "f1_72_01_01_m1_f1b_u4_1_3_013": 4, "f1_72_01_01_m1_f1b_u4_1_3_016": 4, "f1_72_01_01_m1_f1c_u5_1_1_012": 4, "f1_72_01_01_m1_f1c_u5_1_2_002": 3, "f1_72_01_01_m1_f1c_u5_1_2_003": 3, "f1_72_01_01_m1_f1c_u5_1_2_004": 3, "f1_72_01_01_m1_f1c_u5_1_2_005": 3, "f1_72_01_01_m1_f1c_u5_1_2_006": 3, "f1_72_01_01_m1_f1c_u5_1_2_008": 3, "f1_72_01_01_m1_f1c_u5_1_2_016": 4, "f1_72_01_01_m1_f1c_u5_1_3_014": 4, "f1_72_01_01_m1_f1c_u5_1_3_015": 4, "f1_72_01_01_m1_f1d_u4_1_1_001": 2, "f1_72_01_01_m1_f1d_u4_1_1_002": 3, "f1_72_01_01_m1_f1d_u4_1_1_003": 3, "f1_72_01_01_m1_f1d_u4_1_1_004": 3, "f1_72_01_01_m1_f1d_u4_1_1_005": 3, "f1_72_01_01_m1_f1d_u4_1_1_006": 2, "f1_72_01_01_m1_f1d_u4_1_1_013": 3, "f1_72_01_01_m1_f1d_u4_1_1_017": 3, "f1_72_01_01_m1_f1d_u4_1_2_001": 2, "f1_72_01_01_m1_f1d_u4_1_2_002": 3, "f1_72_01_01_m1_f1d_u4_1_2_003": 3, "f1_72_01_01_m1_f1d_u4_1_2_004": 3, "f1_72_01_01_m1_f1d_u4_1_2_006": 2, "f1_72_01_01_m1_f1d_u4_1_2_015": 2, "f1_72_01_01_m1_f1d_u4_1_2_016": 4, "f1_72_01_01_m1_f1e_u4_1_1_001": 3, "f1_72_01_01_m1_f1e_u4_1_1_002": 3, "f1_72_01_01_m1_f1e_u4_1_1_003": 3, "f1_72_01_01_m1_f1e_u4_1_1_004": 3, "f1_72_01_01_m1_f1e_u4_1_1_007": 4, "f1_72_01_01_m1_f1e_u4_1_1_014": 3, "f1_72_01_01_m1_f1e_u4_1_1_017": 4, "f1_72_01_01_m1_f1e_u4_1_1_020": 4, "f1_72_01_01_m1_f1e_u4_1_3_001": 2, "f1_72_01_01_m1_f1e_u4_1_3_002": 3, "f1_72_01_01_m1_f1e_u4_1_3_004": 4, "f1_72_01_01_m1_f1e_u4_1_3_006": 4, "f1_72_01_01_m1_f1e_u4_1_3_014": 4, "f1_72_01_01_m1_f1e_u4_1_3_015": 3, "f1_72_01_01_m1_f1f_u4_1_1_001": 4, "f1_72_01_01_m1_f1f_u4_1_1_002": 2, "f1_72_01_01_m1_f1f_u4_1_1_006": 4, "f1_72_01_01_m1_f1f_u4_1_1_007": 4, "f1_72_01_01_m1_f1f_u4_1_2_003": 3, "f1_72_01_01_m1_f1f_u4_1_2_005": 4, "f1_72_01_01_m1_f1f_u4_1_2_006": 4, "f1_72_01_01_m1_f1f_u4_1_2_014": 3, "f1_72_01_01_m1_f1f_u4_1_3_001": 3, "f1_72_01_01_m1_f1f_u4_1_3_002": 3, "f1_72_01_01_m1_f1f_u4_1_3_003": 3, "f1_72_01_01_m1_f1f_u4_1_3_004": 3, "f1_72_01_01_m1_f1f_u4_1_3_005": 4, "f1_72_01_01_m1_f1f_u4_1_3_006": 4, "f1_72_01_01_m1_f1f_u4_1_3_014": 4, "f1_72_01_01_m1_f1f_u4_1_3_016": 4, "f1_72_01_01_m1_f1f_u4_1_3_019": 4, "f1_72_01_01_m1_f1g_u4_1_1_001": 3, "f1_72_01_01_m1_f1g_u4_1_1_002": 4, "f1_72_01_01_m1_f1g_u4_1_1_003": 3, "f1_72_01_01_m1_f1g_u4_1_1_004": 3, "f1_72_01_01_m1_f1g_u4_1_1_005": 3, "f1_72_01_01_m1_f1g_u4_1_1_006": 3, "f1_72_01_01_m1_f1g_u4_1_2_001": 3, "f1_72_01_01_m1_f1g_u4_1_2_002": 3, "f1_72_01_01_m1_f1g_u4_1_2_004": 3, "f1_72_01_01_m1_f1g_u4_1_2_016": 4, "f1_72_01_01_m1_f1g_u4_1_3_001": 4, "f1_72_01_01_m1_f1g_u4_1_3_002": 3, "f1_72_01_01_m1_f1g_u4_1_3_003": 3, "f1_72_01_01_m1_f1g_u4_1_3_005": 3, "f1_72_01_01_m1_f1g_u4_1_3_013": 4, "f1_72_01_01_m1_f1g_u4_1_3_015": 4, "f1_72_01_01_m1_f1g_u4_1_3_016": 4, "f1_72_01_01_m1_f1g_u4_1_3_019": 4, "f1_72_01_01_m1_f1h_u4_1_1_002": 2, "f1_72_01_01_m1_f1h_u4_1_1_003": 3, "f1_72_01_01_m1_f1h_u4_1_1_004": 3, "f1_72_01_01_m1_f1h_u4_1_1_005": 4, "f1_72_01_01_m1_f1h_u4_1_1_006": 3, "f1_72_01_01_m1_f1h_u4_1_1_007": 3, "f1_72_01_01_m1_f1h_u4_1_1_020": 4, "f1_72_01_01_m1_f1h_u4_1_2_001": 3, "f1_72_01_01_m1_f1h_u4_1_2_002": 3, "f1_72_01_01_m1_f1h_u4_1_2_003": 3, "f1_72_01_01_m1_f1h_u4_1_2_005": 3, "f1_72_01_01_m1_f1h_u4_1_2_018": 4, "f1_72_01_01_m1_f1h_u4_1_2_019": 4, "f1_72_01_01_m1_f1h_u4_1_3_001": 2, "f1_72_01_01_m1_f1h_u4_1_3_002": 2, "f1_72_01_01_m1_f1h_u4_1_3_003": 3, "f1_72_01_01_m1_f1h_u4_1_3_004": 4, "f1_72_01_01_m1_f1h_u4_1_3_005": 4, "f1_72_01_01_m1_f1h_u4_1_3_006": 4, "f1_72_01_01_m1_f1h_u4_1_3_018": 4, "f1_72_01_01_m1_f1i_u5_1_1_001": 4, "f1_72_01_01_m1_f1i_u5_1_1_002": 3, "f1_72_01_01_m1_f1i_u5_1_1_003": 2, "f1_72_01_01_m1_f1i_u5_1_1_005": 3, "f1_72_01_01_m1_f1i_u5_1_1_006": 2, "f1_72_01_01_m1_f1i_u5_1_1_007": 3, "f1_72_01_01_m1_f1i_u5_1_1_008": 3, "f1_72_01_01_m1_f1i_u5_1_2_001": 3, "f1_72_01_01_m1_f1i_u5_1_2_005": 4, "f1_72_01_01_m1_f1i_u5_1_3_001": 3, "f1_72_01_01_m1_f1i_u5_1_3_002": 3, "f1_72_01_01_m1_f1i_u5_1_3_003": 3, "f1_72_01_01_m1_f1i_u5_1_3_004": 4, "f1_72_01_01_m1_f1i_u5_1_3_015": 3, "f1_72_01_01_m1_f1i_u5_1_3_019": 4, "f1_72_01_01_m1_f1j_u4_1_1_001": 3, "f1_72_01_01_m1_f1j_u4_1_1_002": 2, "f1_72_01_01_m1_f1j_u4_1_1_004": 4, "f1_72_01_01_m1_f1j_u4_1_1_006": 2, "f1_72_01_01_m1_f1j_u4_1_2_001": 2, "f1_72_01_01_m1_f1j_u4_1_2_002": 2, "f1_72_01_01_m1_f1j_u4_1_2_003": 2, "f1_72_01_01_m1_f1j_u4_1_2_005": 4, "f1_72_01_01_m1_f1j_u4_1_2_006": 4, "f1_72_01_01_m1_f1j_u4_1_2_018": 2, "f1_72_01_01_m1_f1j_u4_1_3_001": 3, "f1_72_01_01_m1_f1j_u4_1_3_003": 3, "f1_72_01_01_m1_f1j_u4_1_3_005": 3, "f1_72_01_01_m1_f1j_u4_1_3_006": 3, "f1_72_01_01_m1_f1j_u4_1_3_013": 4, "f1_72_01_01_m1_f1j_u4_1_3_019": 4, "f1_72_01_01_m1_f1j_u4_1_3_020": 4};
const __F1_NAMES={"f1_72_01_01_m1_f11a_u4_1_1_001": "추가 변형 f1_72_01_01_m1_f11a_u4_1_1_001", "f1_72_01_01_m1_f11a_u4_1_1_002": "추가 변형 f1_72_01_01_m1_f11a_u4_1_1_002", "f1_72_01_01_m1_f11a_u4_1_1_003": "추가 변형 f1_72_01_01_m1_f11a_u4_1_1_003", "f1_72_01_01_m1_f11a_u4_1_1_004": "추가 변형 f1_72_01_01_m1_f11a_u4_1_1_004", "f1_72_01_01_m1_f11a_u4_1_1_006": "추가 변형 f1_72_01_01_m1_f11a_u4_1_1_006", "f1_72_01_01_m1_f11a_u4_1_1_008": "추가 변형 f1_72_01_01_m1_f11a_u4_1_1_008", "f1_72_01_01_m1_f11a_u4_1_1_016": "추가 변형 f1_72_01_01_m1_f11a_u4_1_1_016", "f1_72_01_01_m1_f11a_u4_1_2_001": "추가 변형 f1_72_01_01_m1_f11a_u4_1_2_001", "f1_72_01_01_m1_f11a_u4_1_2_002": "추가 변형 f1_72_01_01_m1_f11a_u4_1_2_002", "f1_72_01_01_m1_f11a_u4_1_2_003": "추가 변형 f1_72_01_01_m1_f11a_u4_1_2_003", "f1_72_01_01_m1_f11a_u4_1_2_004": "추가 변형 f1_72_01_01_m1_f11a_u4_1_2_004", "f1_72_01_01_m1_f11a_u4_1_2_005": "추가 변형 f1_72_01_01_m1_f11a_u4_1_2_005", "f1_72_01_01_m1_f11a_u4_1_2_006": "추가 변형 f1_72_01_01_m1_f11a_u4_1_2_006", "f1_72_01_01_m1_f11a_u4_1_2_016": "추가 변형 f1_72_01_01_m1_f11a_u4_1_2_016", "f1_72_01_01_m1_f1b_u4_1_1_001": "추가 변형 f1_72_01_01_m1_f1b_u4_1_1_001", "f1_72_01_01_m1_f1b_u4_1_1_002": "추가 변형 f1_72_01_01_m1_f1b_u4_1_1_002", "f1_72_01_01_m1_f1b_u4_1_1_003": "추가 변형 f1_72_01_01_m1_f1b_u4_1_1_003", "f1_72_01_01_m1_f1b_u4_1_1_004": "추가 변형 f1_72_01_01_m1_f1b_u4_1_1_004", "f1_72_01_01_m1_f1b_u4_1_1_005": "추가 변형 f1_72_01_01_m1_f1b_u4_1_1_005", "f1_72_01_01_m1_f1b_u4_1_1_006": "추가 변형 f1_72_01_01_m1_f1b_u4_1_1_006", "f1_72_01_01_m1_f1b_u4_1_1_013": "추가 변형 f1_72_01_01_m1_f1b_u4_1_1_013", "f1_72_01_01_m1_f1b_u4_1_1_017": "추가 변형 f1_72_01_01_m1_f1b_u4_1_1_017", "f1_72_01_01_m1_f1b_u4_1_1_018": "추가 변형 f1_72_01_01_m1_f1b_u4_1_1_018", "f1_72_01_01_m1_f1b_u4_1_2_001": "추가 변형 f1_72_01_01_m1_f1b_u4_1_2_001", "f1_72_01_01_m1_f1b_u4_1_2_002": "추가 변형 f1_72_01_01_m1_f1b_u4_1_2_002", "f1_72_01_01_m1_f1b_u4_1_2_003": "추가 변형 f1_72_01_01_m1_f1b_u4_1_2_003", "f1_72_01_01_m1_f1b_u4_1_2_004": "추가 변형 f1_72_01_01_m1_f1b_u4_1_2_004", "f1_72_01_01_m1_f1b_u4_1_2_005": "추가 변형 f1_72_01_01_m1_f1b_u4_1_2_005", "f1_72_01_01_m1_f1b_u4_1_3_002": "추가 변형 f1_72_01_01_m1_f1b_u4_1_3_002", "f1_72_01_01_m1_f1b_u4_1_3_004": "추가 변형 f1_72_01_01_m1_f1b_u4_1_3_004", "f1_72_01_01_m1_f1b_u4_1_3_005": "추가 변형 f1_72_01_01_m1_f1b_u4_1_3_005", "f1_72_01_01_m1_f1b_u4_1_3_006": "추가 변형 f1_72_01_01_m1_f1b_u4_1_3_006", "f1_72_01_01_m1_f1b_u4_1_3_009": "추가 변형 f1_72_01_01_m1_f1b_u4_1_3_009", "f1_72_01_01_m1_f1b_u4_1_3_011": "추가 변형 f1_72_01_01_m1_f1b_u4_1_3_011", "f1_72_01_01_m1_f1b_u4_1_3_013": "추가 변형 f1_72_01_01_m1_f1b_u4_1_3_013", "f1_72_01_01_m1_f1b_u4_1_3_016": "추가 변형 f1_72_01_01_m1_f1b_u4_1_3_016", "f1_72_01_01_m1_f1c_u5_1_1_012": "추가 변형 f1_72_01_01_m1_f1c_u5_1_1_012", "f1_72_01_01_m1_f1c_u5_1_2_002": "추가 변형 f1_72_01_01_m1_f1c_u5_1_2_002", "f1_72_01_01_m1_f1c_u5_1_2_003": "추가 변형 f1_72_01_01_m1_f1c_u5_1_2_003", "f1_72_01_01_m1_f1c_u5_1_2_004": "추가 변형 f1_72_01_01_m1_f1c_u5_1_2_004", "f1_72_01_01_m1_f1c_u5_1_2_005": "추가 변형 f1_72_01_01_m1_f1c_u5_1_2_005", "f1_72_01_01_m1_f1c_u5_1_2_006": "추가 변형 f1_72_01_01_m1_f1c_u5_1_2_006", "f1_72_01_01_m1_f1c_u5_1_2_008": "추가 변형 f1_72_01_01_m1_f1c_u5_1_2_008", "f1_72_01_01_m1_f1c_u5_1_2_016": "추가 변형 f1_72_01_01_m1_f1c_u5_1_2_016", "f1_72_01_01_m1_f1c_u5_1_3_014": "추가 변형 f1_72_01_01_m1_f1c_u5_1_3_014", "f1_72_01_01_m1_f1c_u5_1_3_015": "추가 변형 f1_72_01_01_m1_f1c_u5_1_3_015", "f1_72_01_01_m1_f1d_u4_1_1_001": "추가 변형 f1_72_01_01_m1_f1d_u4_1_1_001", "f1_72_01_01_m1_f1d_u4_1_1_002": "추가 변형 f1_72_01_01_m1_f1d_u4_1_1_002", "f1_72_01_01_m1_f1d_u4_1_1_003": "추가 변형 f1_72_01_01_m1_f1d_u4_1_1_003", "f1_72_01_01_m1_f1d_u4_1_1_004": "추가 변형 f1_72_01_01_m1_f1d_u4_1_1_004", "f1_72_01_01_m1_f1d_u4_1_1_005": "추가 변형 f1_72_01_01_m1_f1d_u4_1_1_005", "f1_72_01_01_m1_f1d_u4_1_1_006": "추가 변형 f1_72_01_01_m1_f1d_u4_1_1_006", "f1_72_01_01_m1_f1d_u4_1_1_013": "추가 변형 f1_72_01_01_m1_f1d_u4_1_1_013", "f1_72_01_01_m1_f1d_u4_1_1_017": "추가 변형 f1_72_01_01_m1_f1d_u4_1_1_017", "f1_72_01_01_m1_f1d_u4_1_2_001": "추가 변형 f1_72_01_01_m1_f1d_u4_1_2_001", "f1_72_01_01_m1_f1d_u4_1_2_002": "추가 변형 f1_72_01_01_m1_f1d_u4_1_2_002", "f1_72_01_01_m1_f1d_u4_1_2_003": "추가 변형 f1_72_01_01_m1_f1d_u4_1_2_003", "f1_72_01_01_m1_f1d_u4_1_2_004": "추가 변형 f1_72_01_01_m1_f1d_u4_1_2_004", "f1_72_01_01_m1_f1d_u4_1_2_006": "추가 변형 f1_72_01_01_m1_f1d_u4_1_2_006", "f1_72_01_01_m1_f1d_u4_1_2_015": "추가 변형 f1_72_01_01_m1_f1d_u4_1_2_015", "f1_72_01_01_m1_f1d_u4_1_2_016": "추가 변형 f1_72_01_01_m1_f1d_u4_1_2_016", "f1_72_01_01_m1_f1e_u4_1_1_001": "추가 변형 f1_72_01_01_m1_f1e_u4_1_1_001", "f1_72_01_01_m1_f1e_u4_1_1_002": "추가 변형 f1_72_01_01_m1_f1e_u4_1_1_002", "f1_72_01_01_m1_f1e_u4_1_1_003": "추가 변형 f1_72_01_01_m1_f1e_u4_1_1_003", "f1_72_01_01_m1_f1e_u4_1_1_004": "추가 변형 f1_72_01_01_m1_f1e_u4_1_1_004", "f1_72_01_01_m1_f1e_u4_1_1_007": "추가 변형 f1_72_01_01_m1_f1e_u4_1_1_007", "f1_72_01_01_m1_f1e_u4_1_1_014": "추가 변형 f1_72_01_01_m1_f1e_u4_1_1_014", "f1_72_01_01_m1_f1e_u4_1_1_017": "추가 변형 f1_72_01_01_m1_f1e_u4_1_1_017", "f1_72_01_01_m1_f1e_u4_1_1_020": "추가 변형 f1_72_01_01_m1_f1e_u4_1_1_020", "f1_72_01_01_m1_f1e_u4_1_3_001": "추가 변형 f1_72_01_01_m1_f1e_u4_1_3_001", "f1_72_01_01_m1_f1e_u4_1_3_002": "추가 변형 f1_72_01_01_m1_f1e_u4_1_3_002", "f1_72_01_01_m1_f1e_u4_1_3_004": "추가 변형 f1_72_01_01_m1_f1e_u4_1_3_004", "f1_72_01_01_m1_f1e_u4_1_3_006": "추가 변형 f1_72_01_01_m1_f1e_u4_1_3_006", "f1_72_01_01_m1_f1e_u4_1_3_014": "추가 변형 f1_72_01_01_m1_f1e_u4_1_3_014", "f1_72_01_01_m1_f1e_u4_1_3_015": "추가 변형 f1_72_01_01_m1_f1e_u4_1_3_015", "f1_72_01_01_m1_f1f_u4_1_1_001": "추가 변형 f1_72_01_01_m1_f1f_u4_1_1_001", "f1_72_01_01_m1_f1f_u4_1_1_002": "추가 변형 f1_72_01_01_m1_f1f_u4_1_1_002", "f1_72_01_01_m1_f1f_u4_1_1_006": "추가 변형 f1_72_01_01_m1_f1f_u4_1_1_006", "f1_72_01_01_m1_f1f_u4_1_1_007": "추가 변형 f1_72_01_01_m1_f1f_u4_1_1_007", "f1_72_01_01_m1_f1f_u4_1_2_003": "추가 변형 f1_72_01_01_m1_f1f_u4_1_2_003", "f1_72_01_01_m1_f1f_u4_1_2_005": "추가 변형 f1_72_01_01_m1_f1f_u4_1_2_005", "f1_72_01_01_m1_f1f_u4_1_2_006": "추가 변형 f1_72_01_01_m1_f1f_u4_1_2_006", "f1_72_01_01_m1_f1f_u4_1_2_014": "추가 변형 f1_72_01_01_m1_f1f_u4_1_2_014", "f1_72_01_01_m1_f1f_u4_1_3_001": "추가 변형 f1_72_01_01_m1_f1f_u4_1_3_001", "f1_72_01_01_m1_f1f_u4_1_3_002": "추가 변형 f1_72_01_01_m1_f1f_u4_1_3_002", "f1_72_01_01_m1_f1f_u4_1_3_003": "추가 변형 f1_72_01_01_m1_f1f_u4_1_3_003", "f1_72_01_01_m1_f1f_u4_1_3_004": "추가 변형 f1_72_01_01_m1_f1f_u4_1_3_004", "f1_72_01_01_m1_f1f_u4_1_3_005": "추가 변형 f1_72_01_01_m1_f1f_u4_1_3_005", "f1_72_01_01_m1_f1f_u4_1_3_006": "추가 변형 f1_72_01_01_m1_f1f_u4_1_3_006", "f1_72_01_01_m1_f1f_u4_1_3_014": "추가 변형 f1_72_01_01_m1_f1f_u4_1_3_014", "f1_72_01_01_m1_f1f_u4_1_3_016": "추가 변형 f1_72_01_01_m1_f1f_u4_1_3_016", "f1_72_01_01_m1_f1f_u4_1_3_019": "추가 변형 f1_72_01_01_m1_f1f_u4_1_3_019", "f1_72_01_01_m1_f1g_u4_1_1_001": "추가 변형 f1_72_01_01_m1_f1g_u4_1_1_001", "f1_72_01_01_m1_f1g_u4_1_1_002": "추가 변형 f1_72_01_01_m1_f1g_u4_1_1_002", "f1_72_01_01_m1_f1g_u4_1_1_003": "추가 변형 f1_72_01_01_m1_f1g_u4_1_1_003", "f1_72_01_01_m1_f1g_u4_1_1_004": "추가 변형 f1_72_01_01_m1_f1g_u4_1_1_004", "f1_72_01_01_m1_f1g_u4_1_1_005": "추가 변형 f1_72_01_01_m1_f1g_u4_1_1_005", "f1_72_01_01_m1_f1g_u4_1_1_006": "추가 변형 f1_72_01_01_m1_f1g_u4_1_1_006", "f1_72_01_01_m1_f1g_u4_1_2_001": "추가 변형 f1_72_01_01_m1_f1g_u4_1_2_001", "f1_72_01_01_m1_f1g_u4_1_2_002": "추가 변형 f1_72_01_01_m1_f1g_u4_1_2_002", "f1_72_01_01_m1_f1g_u4_1_2_004": "추가 변형 f1_72_01_01_m1_f1g_u4_1_2_004", "f1_72_01_01_m1_f1g_u4_1_2_016": "추가 변형 f1_72_01_01_m1_f1g_u4_1_2_016", "f1_72_01_01_m1_f1g_u4_1_3_001": "추가 변형 f1_72_01_01_m1_f1g_u4_1_3_001", "f1_72_01_01_m1_f1g_u4_1_3_002": "추가 변형 f1_72_01_01_m1_f1g_u4_1_3_002", "f1_72_01_01_m1_f1g_u4_1_3_003": "추가 변형 f1_72_01_01_m1_f1g_u4_1_3_003", "f1_72_01_01_m1_f1g_u4_1_3_005": "추가 변형 f1_72_01_01_m1_f1g_u4_1_3_005", "f1_72_01_01_m1_f1g_u4_1_3_013": "추가 변형 f1_72_01_01_m1_f1g_u4_1_3_013", "f1_72_01_01_m1_f1g_u4_1_3_015": "추가 변형 f1_72_01_01_m1_f1g_u4_1_3_015", "f1_72_01_01_m1_f1g_u4_1_3_016": "추가 변형 f1_72_01_01_m1_f1g_u4_1_3_016", "f1_72_01_01_m1_f1g_u4_1_3_019": "추가 변형 f1_72_01_01_m1_f1g_u4_1_3_019", "f1_72_01_01_m1_f1h_u4_1_1_002": "추가 변형 f1_72_01_01_m1_f1h_u4_1_1_002", "f1_72_01_01_m1_f1h_u4_1_1_003": "추가 변형 f1_72_01_01_m1_f1h_u4_1_1_003", "f1_72_01_01_m1_f1h_u4_1_1_004": "추가 변형 f1_72_01_01_m1_f1h_u4_1_1_004", "f1_72_01_01_m1_f1h_u4_1_1_005": "추가 변형 f1_72_01_01_m1_f1h_u4_1_1_005", "f1_72_01_01_m1_f1h_u4_1_1_006": "추가 변형 f1_72_01_01_m1_f1h_u4_1_1_006", "f1_72_01_01_m1_f1h_u4_1_1_007": "추가 변형 f1_72_01_01_m1_f1h_u4_1_1_007", "f1_72_01_01_m1_f1h_u4_1_1_020": "추가 변형 f1_72_01_01_m1_f1h_u4_1_1_020", "f1_72_01_01_m1_f1h_u4_1_2_001": "추가 변형 f1_72_01_01_m1_f1h_u4_1_2_001", "f1_72_01_01_m1_f1h_u4_1_2_002": "추가 변형 f1_72_01_01_m1_f1h_u4_1_2_002", "f1_72_01_01_m1_f1h_u4_1_2_003": "추가 변형 f1_72_01_01_m1_f1h_u4_1_2_003", "f1_72_01_01_m1_f1h_u4_1_2_005": "추가 변형 f1_72_01_01_m1_f1h_u4_1_2_005", "f1_72_01_01_m1_f1h_u4_1_2_018": "추가 변형 f1_72_01_01_m1_f1h_u4_1_2_018", "f1_72_01_01_m1_f1h_u4_1_2_019": "추가 변형 f1_72_01_01_m1_f1h_u4_1_2_019", "f1_72_01_01_m1_f1h_u4_1_3_001": "추가 변형 f1_72_01_01_m1_f1h_u4_1_3_001", "f1_72_01_01_m1_f1h_u4_1_3_002": "추가 변형 f1_72_01_01_m1_f1h_u4_1_3_002", "f1_72_01_01_m1_f1h_u4_1_3_003": "추가 변형 f1_72_01_01_m1_f1h_u4_1_3_003", "f1_72_01_01_m1_f1h_u4_1_3_004": "추가 변형 f1_72_01_01_m1_f1h_u4_1_3_004", "f1_72_01_01_m1_f1h_u4_1_3_005": "추가 변형 f1_72_01_01_m1_f1h_u4_1_3_005", "f1_72_01_01_m1_f1h_u4_1_3_006": "추가 변형 f1_72_01_01_m1_f1h_u4_1_3_006", "f1_72_01_01_m1_f1h_u4_1_3_018": "추가 변형 f1_72_01_01_m1_f1h_u4_1_3_018", "f1_72_01_01_m1_f1i_u5_1_1_001": "추가 변형 f1_72_01_01_m1_f1i_u5_1_1_001", "f1_72_01_01_m1_f1i_u5_1_1_002": "추가 변형 f1_72_01_01_m1_f1i_u5_1_1_002", "f1_72_01_01_m1_f1i_u5_1_1_003": "추가 변형 f1_72_01_01_m1_f1i_u5_1_1_003", "f1_72_01_01_m1_f1i_u5_1_1_005": "추가 변형 f1_72_01_01_m1_f1i_u5_1_1_005", "f1_72_01_01_m1_f1i_u5_1_1_006": "추가 변형 f1_72_01_01_m1_f1i_u5_1_1_006", "f1_72_01_01_m1_f1i_u5_1_1_007": "추가 변형 f1_72_01_01_m1_f1i_u5_1_1_007", "f1_72_01_01_m1_f1i_u5_1_1_008": "추가 변형 f1_72_01_01_m1_f1i_u5_1_1_008", "f1_72_01_01_m1_f1i_u5_1_2_001": "추가 변형 f1_72_01_01_m1_f1i_u5_1_2_001", "f1_72_01_01_m1_f1i_u5_1_2_005": "추가 변형 f1_72_01_01_m1_f1i_u5_1_2_005", "f1_72_01_01_m1_f1i_u5_1_3_001": "추가 변형 f1_72_01_01_m1_f1i_u5_1_3_001", "f1_72_01_01_m1_f1i_u5_1_3_002": "추가 변형 f1_72_01_01_m1_f1i_u5_1_3_002", "f1_72_01_01_m1_f1i_u5_1_3_003": "추가 변형 f1_72_01_01_m1_f1i_u5_1_3_003", "f1_72_01_01_m1_f1i_u5_1_3_004": "추가 변형 f1_72_01_01_m1_f1i_u5_1_3_004", "f1_72_01_01_m1_f1i_u5_1_3_015": "추가 변형 f1_72_01_01_m1_f1i_u5_1_3_015", "f1_72_01_01_m1_f1i_u5_1_3_019": "추가 변형 f1_72_01_01_m1_f1i_u5_1_3_019", "f1_72_01_01_m1_f1j_u4_1_1_001": "추가 변형 f1_72_01_01_m1_f1j_u4_1_1_001", "f1_72_01_01_m1_f1j_u4_1_1_002": "추가 변형 f1_72_01_01_m1_f1j_u4_1_1_002", "f1_72_01_01_m1_f1j_u4_1_1_004": "추가 변형 f1_72_01_01_m1_f1j_u4_1_1_004", "f1_72_01_01_m1_f1j_u4_1_1_006": "추가 변형 f1_72_01_01_m1_f1j_u4_1_1_006", "f1_72_01_01_m1_f1j_u4_1_2_001": "추가 변형 f1_72_01_01_m1_f1j_u4_1_2_001", "f1_72_01_01_m1_f1j_u4_1_2_002": "추가 변형 f1_72_01_01_m1_f1j_u4_1_2_002", "f1_72_01_01_m1_f1j_u4_1_2_003": "추가 변형 f1_72_01_01_m1_f1j_u4_1_2_003", "f1_72_01_01_m1_f1j_u4_1_2_005": "추가 변형 f1_72_01_01_m1_f1j_u4_1_2_005", "f1_72_01_01_m1_f1j_u4_1_2_006": "추가 변형 f1_72_01_01_m1_f1j_u4_1_2_006", "f1_72_01_01_m1_f1j_u4_1_2_018": "추가 변형 f1_72_01_01_m1_f1j_u4_1_2_018", "f1_72_01_01_m1_f1j_u4_1_3_001": "추가 변형 f1_72_01_01_m1_f1j_u4_1_3_001", "f1_72_01_01_m1_f1j_u4_1_3_003": "추가 변형 f1_72_01_01_m1_f1j_u4_1_3_003", "f1_72_01_01_m1_f1j_u4_1_3_005": "추가 변형 f1_72_01_01_m1_f1j_u4_1_3_005", "f1_72_01_01_m1_f1j_u4_1_3_006": "추가 변형 f1_72_01_01_m1_f1j_u4_1_3_006", "f1_72_01_01_m1_f1j_u4_1_3_013": "추가 변형 f1_72_01_01_m1_f1j_u4_1_3_013", "f1_72_01_01_m1_f1j_u4_1_3_019": "추가 변형 f1_72_01_01_m1_f1j_u4_1_3_019", "f1_72_01_01_m1_f1j_u4_1_3_020": "추가 변형 f1_72_01_01_m1_f1j_u4_1_3_020"};
const __F1_IDS=["f1_72_01_01_m1_f11a_u4_1_1_001", "f1_72_01_01_m1_f11a_u4_1_1_002", "f1_72_01_01_m1_f11a_u4_1_1_003", "f1_72_01_01_m1_f11a_u4_1_1_004", "f1_72_01_01_m1_f11a_u4_1_1_006", "f1_72_01_01_m1_f11a_u4_1_1_008", "f1_72_01_01_m1_f11a_u4_1_1_016", "f1_72_01_01_m1_f11a_u4_1_2_001", "f1_72_01_01_m1_f11a_u4_1_2_002", "f1_72_01_01_m1_f11a_u4_1_2_003", "f1_72_01_01_m1_f11a_u4_1_2_004", "f1_72_01_01_m1_f11a_u4_1_2_005", "f1_72_01_01_m1_f11a_u4_1_2_006", "f1_72_01_01_m1_f11a_u4_1_2_016", "f1_72_01_01_m1_f1b_u4_1_1_001", "f1_72_01_01_m1_f1b_u4_1_1_002", "f1_72_01_01_m1_f1b_u4_1_1_003", "f1_72_01_01_m1_f1b_u4_1_1_004", "f1_72_01_01_m1_f1b_u4_1_1_005", "f1_72_01_01_m1_f1b_u4_1_1_006", "f1_72_01_01_m1_f1b_u4_1_1_013", "f1_72_01_01_m1_f1b_u4_1_1_017", "f1_72_01_01_m1_f1b_u4_1_1_018", "f1_72_01_01_m1_f1b_u4_1_2_001", "f1_72_01_01_m1_f1b_u4_1_2_002", "f1_72_01_01_m1_f1b_u4_1_2_003", "f1_72_01_01_m1_f1b_u4_1_2_004", "f1_72_01_01_m1_f1b_u4_1_2_005", "f1_72_01_01_m1_f1b_u4_1_3_002", "f1_72_01_01_m1_f1b_u4_1_3_004", "f1_72_01_01_m1_f1b_u4_1_3_005", "f1_72_01_01_m1_f1b_u4_1_3_006", "f1_72_01_01_m1_f1b_u4_1_3_009", "f1_72_01_01_m1_f1b_u4_1_3_011", "f1_72_01_01_m1_f1b_u4_1_3_013", "f1_72_01_01_m1_f1b_u4_1_3_016", "f1_72_01_01_m1_f1c_u5_1_1_012", "f1_72_01_01_m1_f1c_u5_1_2_002", "f1_72_01_01_m1_f1c_u5_1_2_003", "f1_72_01_01_m1_f1c_u5_1_2_004", "f1_72_01_01_m1_f1c_u5_1_2_005", "f1_72_01_01_m1_f1c_u5_1_2_006", "f1_72_01_01_m1_f1c_u5_1_2_008", "f1_72_01_01_m1_f1c_u5_1_2_016", "f1_72_01_01_m1_f1c_u5_1_3_014", "f1_72_01_01_m1_f1c_u5_1_3_015", "f1_72_01_01_m1_f1d_u4_1_1_001", "f1_72_01_01_m1_f1d_u4_1_1_002", "f1_72_01_01_m1_f1d_u4_1_1_003", "f1_72_01_01_m1_f1d_u4_1_1_004", "f1_72_01_01_m1_f1d_u4_1_1_005", "f1_72_01_01_m1_f1d_u4_1_1_006", "f1_72_01_01_m1_f1d_u4_1_1_013", "f1_72_01_01_m1_f1d_u4_1_1_017", "f1_72_01_01_m1_f1d_u4_1_2_001", "f1_72_01_01_m1_f1d_u4_1_2_002", "f1_72_01_01_m1_f1d_u4_1_2_003", "f1_72_01_01_m1_f1d_u4_1_2_004", "f1_72_01_01_m1_f1d_u4_1_2_006", "f1_72_01_01_m1_f1d_u4_1_2_015", "f1_72_01_01_m1_f1d_u4_1_2_016", "f1_72_01_01_m1_f1e_u4_1_1_001", "f1_72_01_01_m1_f1e_u4_1_1_002", "f1_72_01_01_m1_f1e_u4_1_1_003", "f1_72_01_01_m1_f1e_u4_1_1_004", "f1_72_01_01_m1_f1e_u4_1_1_007", "f1_72_01_01_m1_f1e_u4_1_1_014", "f1_72_01_01_m1_f1e_u4_1_1_017", "f1_72_01_01_m1_f1e_u4_1_1_020", "f1_72_01_01_m1_f1e_u4_1_3_001", "f1_72_01_01_m1_f1e_u4_1_3_002", "f1_72_01_01_m1_f1e_u4_1_3_004", "f1_72_01_01_m1_f1e_u4_1_3_006", "f1_72_01_01_m1_f1e_u4_1_3_014", "f1_72_01_01_m1_f1e_u4_1_3_015", "f1_72_01_01_m1_f1f_u4_1_1_001", "f1_72_01_01_m1_f1f_u4_1_1_002", "f1_72_01_01_m1_f1f_u4_1_1_006", "f1_72_01_01_m1_f1f_u4_1_1_007", "f1_72_01_01_m1_f1f_u4_1_2_003", "f1_72_01_01_m1_f1f_u4_1_2_005", "f1_72_01_01_m1_f1f_u4_1_2_006", "f1_72_01_01_m1_f1f_u4_1_2_014", "f1_72_01_01_m1_f1f_u4_1_3_001", "f1_72_01_01_m1_f1f_u4_1_3_002", "f1_72_01_01_m1_f1f_u4_1_3_003", "f1_72_01_01_m1_f1f_u4_1_3_004", "f1_72_01_01_m1_f1f_u4_1_3_005", "f1_72_01_01_m1_f1f_u4_1_3_006", "f1_72_01_01_m1_f1f_u4_1_3_014", "f1_72_01_01_m1_f1f_u4_1_3_016", "f1_72_01_01_m1_f1f_u4_1_3_019", "f1_72_01_01_m1_f1g_u4_1_1_001", "f1_72_01_01_m1_f1g_u4_1_1_002", "f1_72_01_01_m1_f1g_u4_1_1_003", "f1_72_01_01_m1_f1g_u4_1_1_004", "f1_72_01_01_m1_f1g_u4_1_1_005", "f1_72_01_01_m1_f1g_u4_1_1_006", "f1_72_01_01_m1_f1g_u4_1_2_001", "f1_72_01_01_m1_f1g_u4_1_2_002", "f1_72_01_01_m1_f1g_u4_1_2_004", "f1_72_01_01_m1_f1g_u4_1_2_016", "f1_72_01_01_m1_f1g_u4_1_3_001", "f1_72_01_01_m1_f1g_u4_1_3_002", "f1_72_01_01_m1_f1g_u4_1_3_003", "f1_72_01_01_m1_f1g_u4_1_3_005", "f1_72_01_01_m1_f1g_u4_1_3_013", "f1_72_01_01_m1_f1g_u4_1_3_015", "f1_72_01_01_m1_f1g_u4_1_3_016", "f1_72_01_01_m1_f1g_u4_1_3_019", "f1_72_01_01_m1_f1h_u4_1_1_002", "f1_72_01_01_m1_f1h_u4_1_1_003", "f1_72_01_01_m1_f1h_u4_1_1_004", "f1_72_01_01_m1_f1h_u4_1_1_005", "f1_72_01_01_m1_f1h_u4_1_1_006", "f1_72_01_01_m1_f1h_u4_1_1_007", "f1_72_01_01_m1_f1h_u4_1_1_020", "f1_72_01_01_m1_f1h_u4_1_2_001", "f1_72_01_01_m1_f1h_u4_1_2_002", "f1_72_01_01_m1_f1h_u4_1_2_003", "f1_72_01_01_m1_f1h_u4_1_2_005", "f1_72_01_01_m1_f1h_u4_1_2_018", "f1_72_01_01_m1_f1h_u4_1_2_019", "f1_72_01_01_m1_f1h_u4_1_3_001", "f1_72_01_01_m1_f1h_u4_1_3_002", "f1_72_01_01_m1_f1h_u4_1_3_003", "f1_72_01_01_m1_f1h_u4_1_3_004", "f1_72_01_01_m1_f1h_u4_1_3_005", "f1_72_01_01_m1_f1h_u4_1_3_006", "f1_72_01_01_m1_f1h_u4_1_3_018", "f1_72_01_01_m1_f1i_u5_1_1_001", "f1_72_01_01_m1_f1i_u5_1_1_002", "f1_72_01_01_m1_f1i_u5_1_1_003", "f1_72_01_01_m1_f1i_u5_1_1_005", "f1_72_01_01_m1_f1i_u5_1_1_006", "f1_72_01_01_m1_f1i_u5_1_1_007", "f1_72_01_01_m1_f1i_u5_1_1_008", "f1_72_01_01_m1_f1i_u5_1_2_001", "f1_72_01_01_m1_f1i_u5_1_2_005", "f1_72_01_01_m1_f1i_u5_1_3_001", "f1_72_01_01_m1_f1i_u5_1_3_002", "f1_72_01_01_m1_f1i_u5_1_3_003", "f1_72_01_01_m1_f1i_u5_1_3_004", "f1_72_01_01_m1_f1i_u5_1_3_015", "f1_72_01_01_m1_f1i_u5_1_3_019", "f1_72_01_01_m1_f1j_u4_1_1_001", "f1_72_01_01_m1_f1j_u4_1_1_002", "f1_72_01_01_m1_f1j_u4_1_1_004", "f1_72_01_01_m1_f1j_u4_1_1_006", "f1_72_01_01_m1_f1j_u4_1_2_001", "f1_72_01_01_m1_f1j_u4_1_2_002", "f1_72_01_01_m1_f1j_u4_1_2_003", "f1_72_01_01_m1_f1j_u4_1_2_005", "f1_72_01_01_m1_f1j_u4_1_2_006", "f1_72_01_01_m1_f1j_u4_1_2_018", "f1_72_01_01_m1_f1j_u4_1_3_001", "f1_72_01_01_m1_f1j_u4_1_3_003", "f1_72_01_01_m1_f1j_u4_1_3_005", "f1_72_01_01_m1_f1j_u4_1_3_006", "f1_72_01_01_m1_f1j_u4_1_3_013", "f1_72_01_01_m1_f1j_u4_1_3_019", "f1_72_01_01_m1_f1j_u4_1_3_020"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m1_basic",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();

})(R,H);
})(REGISTER,H);
