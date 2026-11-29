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
  const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  function rotLabels(R, n, startPool) {
    const starts = startPool || [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
    const s = R.pick(starts);
    const out = [];
    for (let i = 0; i < n; i++) out.push(ALPHA[(s + i) % 26]);
    return out;
  }
  function regPolyVerts(n, cx, cy, r, startDeg) {
    const V = [];
    for (let i = 0; i < n; i++) {
      const deg = startDeg - i * (360 / n);
      const rad = deg * Math.PI / 180;
      V.push({ x: Math.round((cx + r * Math.cos(rad)) * 10) / 10, y: Math.round((cy - r * Math.sin(rad)) * 10) / 10, labelDeg: ((deg % 360) + 360) % 360 });
    }
    return V;
  }
  function cuboidFaces(L) {
    return [
      { idx: [0, 1, 2, 3], out: [4, 5, 6, 7] },
      { idx: [4, 5, 6, 7], out: [0, 1, 2, 3] },
      { idx: [0, 1, 5, 4], out: [2, 3, 7, 6] },
      { idx: [1, 2, 6, 5], out: [0, 3, 7, 4] },
      { idx: [2, 3, 7, 6], out: [0, 1, 5, 4] },
      { idx: [0, 4, 7, 3], out: [1, 2, 6, 5] }
    ].map(f => ({
      name: f.idx.map(i => L[i]).join(''),
      inPts: f.idx.map(i => L[i]),
      outPts: f.out.map(i => L[i]),
      idx: f.idx,
      out: f.out
    }));
  }
  function prismData(n, L) {
    const edges = [];
    for (let i = 0; i < n; i++) edges.push([i, (i + 1) % n, 'top']);
    for (let i = 0; i < n; i++) edges.push([n + i, n + (i + 1) % n, 'bot']);
    for (let i = 0; i < n; i++) edges.push([i, n + i, 'lat']);
    const faces = [
      { idx: Array.from({ length: n }, (_, i) => i), kind: 'top' },
      { idx: Array.from({ length: n }, (_, i) => n + i), kind: 'bot' }
    ];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      faces.push({ idx: [i, n + i, n + j, j], kind: 'side', sideIdx: i });
    }
    return {
      edges: edges.map(([u, v, k]) => ({ u, v, k, name: L[u] + L[v] })),
      faces: faces.map(f => ({ ...f, name: f.idx.map(i => L[i]).join('') }))
    };
  }
  function pyramidData(n, L) {
    const edges = [];
    for (let i = 1; i <= n; i++) edges.push([0, i, 'lat']);
    for (let i = 1; i <= n; i++) edges.push([i, i < n ? i + 1 : 1, 'base']);
    const faces = [{ idx: Array.from({ length: n }, (_, i) => i + 1), kind: 'base' }];
    for (let i = 1; i <= n; i++) {
      const j = i < n ? i + 1 : 1;
      faces.push({ idx: [0, i, j], kind: 'side' });
    }
    return {
      edges: edges.map(([u, v, k]) => ({ u, v, k, name: L[u] + L[v] })),
      faces: faces.map(f => ({ ...f, name: f.idx.map(i => L[i]).join('') }))
    };
  }
  T.push({
    id: 'pos01',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const isPrism = R.int(0, 1) === 0;
        const sides = isPrism ? R.pick([3, 4, 5, 6]) : R.pick([3, 4, 5]);
        const nVerts = isPrism ? sides * 2 : sides + 1;
        const L = rotLabels(R, nVerts);
        const D = isPrism ? prismData(sides, L) : pyramidData(sides, L);
        const e = R.pick(D.edges);
        const korName = isPrism
          ? ({ 3: '삼각기둥', 4: '사각기둥', 5: '오각기둥', 6: '육각기둥' }[sides])
          : ({ 3: '삼각뿔', 4: '사각뿔', 5: '오각뿔' }[sides]);
        const askIn = R.int(0, 2) !== 0;
        const inPts = [L[e.u], L[e.v]];
        const outPts = L.filter(p => !inPts.includes(p));
        let correct, wrongs, qTail, sol;
        if (askIn) {
          correct = '점 $' + R.pick(inPts) + '$';
          wrongs = R.shuffle(outPts).slice(0, 4).map(p => '점 $' + p + '$');
          qTail = '모서리 $' + e.name + '$' + H.josa(e.name, '이가') + ' 지나는 꼭짓점을 고르세요.';
          sol = '모서리 $' + e.name + '$' + H.josa(e.name, '이가') + ' 지나는 꼭짓점은 점 $' + inPts[0] + '$, 점 $' + inPts[1] + '$이므로 정답은 ' + correct + '이다.';
        } else {
          const allPairs = [];
          for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
            if (!(L[i] === inPts[0] && L[j] === inPts[1]) && !(L[i] === inPts[1] && L[j] === inPts[0])) {
              allPairs.push('점 $' + L[i] + '$, 점 $' + L[j] + '$');
            }
          }
          correct = '점 $' + inPts[0] + '$, 점 $' + inPts[1] + '$';
          wrongs = R.shuffle(allPairs).slice(0, 4);
          qTail = '모서리 $' + e.name + '$ 위에 있는 꼭짓점을 모두 고르세요.';
          sol = '모서리 $' + e.name + '$의 양 끝 점은 점 $' + inPts[0] + '$, 점 $' + inPts[1] + '$이다.';
        }
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '다음 그림과 같은 ' + korName + '에서 ' + qTail,
          figure: { tool: 'solid_3d', input: { kind: isPrism ? (sides === 4 ? 'cuboid' : 'prism') : 'pyramid', sides, labels: L } },
          choices: ch.choices,
          answer: ch.answer,
          solution: sol
        };
      } else if (mode === 1) {
        const sides = R.pick([3, 4, 5]);
        const L = rotLabels(R, sides + 1);
        const D = pyramidData(sides, L);
        const korName = { 3: '삼각뿔', 4: '사각뿔', 5: '오각뿔' }[sides];
        const f = R.pick(D.faces);
        const inPts = f.idx.map(i => L[i]);
        const outPts = L.filter(p => !inPts.includes(p));
        const askOut = outPts.length === 1 || R.int(0, 1) === 0;
        let correct, wrongs, qTail, sol;
        if (askOut && outPts.length === 1) {
          correct = '점 $' + outPts[0] + '$';
          wrongs = R.shuffle(inPts).concat(['점 $' + L[0] + '$, 점 $' + L[1] + '$']).map(p => p.startsWith('점') ? p : '점 $' + p + '$');
          qTail = '면 $' + f.name + '$ 위에 있지 않은 꼭짓점을 고르세요.';
          sol = '면 $' + f.name + '$ 위에 있는 꼭짓점은 ' + inPts.map(p => '점 $' + p + '$').join(', ') + '이므로 면 위에 있지 않은 꼭짓점은 ' + correct + '이다.';
        } else if (askOut) {
          correct = outPts.map(p => '점 $' + p + '$').join(', ');
          const pool = [];
          for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
            const s = '점 $' + L[i] + '$, 점 $' + L[j] + '$';
            if (s !== correct) pool.push(s);
          }
          wrongs = R.shuffle(pool).slice(0, 4);
          qTail = '면 $' + f.name + '$ 위에 있지 않은 꼭짓점을 모두 고르세요.';
          sol = '면 $' + f.name + '$ 위에 있지 않은 꼭짓점은 ' + correct + '이다.';
        } else {
          correct = inPts.map(p => '점 $' + p + '$').join(', ');
          const pool = [];
          for (let i = 0; i < L.length; i++) {
            const sub = L.filter((_, idx) => idx !== i).slice(0, inPts.length);
            const s = sub.map(p => '점 $' + p + '$').join(', ');
            if (s !== correct) pool.push(s);
          }
          for (const p of outPts) pool.push('점 $' + p + '$');
          for (const p of inPts) pool.push('점 $' + p + '$, 점 $' + outPts[0] + '$');
          wrongs = R.shuffle(pool);
          qTail = '면 $' + f.name + '$ 위에 있는 꼭짓점을 모두 고르세요.';
          sol = '면 $' + f.name + '$ 위에 있는 꼭짓점은 ' + correct + '이다.';
        }
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '다음 그림과 같은 ' + korName + '에서 ' + qTail,
          figure: { tool: 'solid_3d', input: { kind: 'pyramid', sides, labels: L } },
          choices: ch.choices,
          answer: ch.answer,
          solution: sol
        };
      } else {
        const L = rotLabels(R, 8);
        const faces = cuboidFaces(L);
        const f = R.pick(faces);
        const askIn = mode === 2;
        const target = askIn ? f.inPts : f.outPts;
        const correct = target.map(p => '점 $' + p + '$').join(', ');
        const otherFaces = faces.filter(x => x.name !== f.name);
        const wrongs = otherFaces.map(x => (askIn ? x.inPts : x.outPts).map(p => '점 $' + p + '$').join(', '));
        const ch = H.choices(R, correct, wrongs);
        const qTail = askIn
          ? '면 $' + f.name + '$ 위에 있는 꼭짓점을 모두 고르세요.'
          : '면 $' + f.name + '$ 위에 있지 않은 꼭짓점을 모두 고르세요.';
        const sol = askIn
          ? '직육면체에서 면 $' + f.name + '$ 위에 있는 꼭짓점은 ' + correct + '이다.'
          : '면 $' + f.name + '$ 위에 있는 꼭짓점은 ' + f.inPts.map(p => '점 $' + p + '$').join(', ') + '이므로 위에 있지 않은 꼭짓점은 ' + correct + '이다.';
        return {
          question: '다음 그림과 같은 직육면체에서 ' + qTail,
          figure: { tool: 'solid_3d', input: { kind: 'cuboid', labels: L } },
          choices: ch.choices,
          answer: ch.answer,
          solution: sol
        };
      }
    }
  });
  T.push({
    id: 'pos02',
    gen(R) {
      const n = R.pick([4, 5, 6, 8]);
      const L = rotLabels(R, n);
      const polyName = { 4: '정사각형', 5: '정오각형', 6: '정육각형', 8: '정팔각형' }[n];
      const V = n === 4
        ? [{ x: 110, y: 55, labelDeg: 135 }, { x: 110, y: 165, labelDeg: 225 }, { x: 220, y: 165, labelDeg: -45 }, { x: 220, y: 55, labelDeg: 45 }]
        : regPolyVerts(n, 168, 112, 62, n === 8 ? 112.5 : 90);
      const vertices = V.map((v, i) => ({ ...v, label: L[i] }));
      const edges = Array.from({ length: n }, (_, i) => [i, (i + 1) % n]);
      const sideNames = edges.map(([u, v]) => L[u] + L[v]);
      const idx = R.int(0, n - 1);
      const baseSide = sideNames[idx];
      const fig = {
        tool: 'point_line_plane',
        input: {
          mode: 'polygon',
          vertices,
          edges,
          rightAngles: n === 4 ? [0, 1, 2, 3].map(i => ({ index: i, prevIdx: (i + 3) % 4, nextIdx: (i + 1) % 4 })) : []
        }
      };
      const sub = n % 2 === 0 ? R.int(0, 2) : 0;
      if (sub === 0) {
        const prevSide = sideNames[(idx + n - 1) % n];
        const nextSide = sideNames[(idx + 1) % n];
        const correct = '변 $' + prevSide + '$, 변 $' + nextSide + '$';
        const pool = [];
        for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
          if (i === idx || j === idx) continue;
          const s1 = '변 $' + sideNames[i] + '$, 변 $' + sideNames[j] + '$';
          const s2 = '변 $' + sideNames[j] + '$, 변 $' + sideNames[i] + '$';
          if (s1 !== correct && s2 !== correct) pool.push(s1);
        }
        for (let i = 0; i < n; i++) if (i !== idx) pool.push('변 $' + sideNames[i] + '$');
        const ch = H.choices(R, correct, R.shuffle(pool));
        return {
          question: '다음 그림과 같은 ' + polyName + ' $' + L.join('') + '$에서 변 $' + baseSide + '$' + H.josa(baseSide, '과와') + ' 한 점에서 만나는 변을 모두 고르세요.',
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: '변 $' + baseSide + '$의 양 끝 점인 점 $' + L[idx] + '$, 점 $' + L[(idx + 1) % n] + '$에서 만나는 변은 ' + correct + '이다.'
        };
      } else if (sub === 1) {
        const oppIdx = (idx + n / 2) % n;
        const oppSide = sideNames[oppIdx];
        const correct = '변 $' + oppSide + '$';
        const wrongs = sideNames.filter((_, i) => i !== idx && i !== oppIdx).map(s => '변 $' + s + '$');
        wrongs.push('변 $' + sideNames[(idx + 1) % n] + '$, 변 $' + sideNames[(idx + n - 1) % n] + '$');
        wrongs.push('변 $' + oppSide + '$, 변 $' + sideNames[(idx + 1) % n] + '$');
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '다음 그림과 같은 ' + polyName + ' $' + L.join('') + '$에서 변 $' + baseSide + '$' + H.josa(baseSide, '과와') + ' 평행한 변을 고르세요.',
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: polyName + '에서 마주 보는 변은 서로 평행하므로 변 $' + baseSide + '$' + H.josa(baseSide, '과와') + ' 평행한 변은 ' + correct + '이다.'
        };
      } else {
        const oppIdx = (idx + n / 2) % n;
        const askCount = R.int(0, 1) === 0;
        if (askCount) {
          return {
            question: '다음 그림과 같은 ' + polyName + ' $' + L.join('') + '$의 각 변을 연장한 직선 중에서 직선 $' + baseSide + '$' + H.josa(baseSide, '과와') + ' 한 점에서 만나는 직선은 모두 몇 개인지 구하세요.',
            figure: fig,
            answer: n - 2,
            solution: polyName + '의 $' + n + '$개의 변을 연장한 직선 중 직선 $' + baseSide + '$ 자신과 평행한 직선 $' + sideNames[oppIdx] + '$' + H.josa(sideNames[oppIdx], '을를') + ' 제외한 나머지 $' + (n - 2) + '$개의 직선이 직선 $' + baseSide + '$' + H.josa(baseSide, '과와') + ' 한 점에서 만난다.'
          };
        } else {
          const oppSide = sideNames[oppIdx];
          const correct = '직선 $' + oppSide + '$';
          const wrongs = sideNames.filter((_, i) => i !== idx && i !== oppIdx).map(s => '직선 $' + s + '$');
          wrongs.push('직선 $' + sideNames[(idx + 1) % n] + '$, 직선 $' + sideNames[(idx + n - 1) % n] + '$');
          const ch = H.choices(R, correct, wrongs);
          return {
            question: '다음 그림과 같은 ' + polyName + ' $' + L.join('') + '$의 각 변을 연장한 직선 중에서 직선 $' + baseSide + '$' + H.josa(baseSide, '과와') + ' 만나지 않는 직선을 고르세요.',
            figure: fig,
            choices: ch.choices,
            answer: ch.answer,
            solution: '평면에서 직선 $' + baseSide + '$' + H.josa(baseSide, '과와') + ' 만나지 않는 직선은 평행한 직선이므로 ' + correct + '이다.'
          };
        }
      }
    }
  });
  T.push({
    id: 'pos03',
    gen(R) {
      const shape = R.pick(['parallelogram', 'trapezoid', 'rectangle']);
      const L = rotLabels(R, 4);
      const [A, B, C, D] = L;
      const askTrue = R.int(0, 1) === 0;
      let vertices, rightAngles = [], shapeKor, trueStmts, falseStmts;
      if (shape === 'parallelogram') {
        shapeKor = '평행사변형';
        const dx = R.pick([22, 28, 34]);
        vertices = [
          { x: 110 + dx, y: 58, label: A, labelDeg: 135 },
          { x: 110, y: 162, label: B, labelDeg: 225 },
          { x: 220, y: 162, label: C, labelDeg: -45 },
          { x: 220 + dx, y: 58, label: D, labelDeg: 45 }
        ];
        trueStmts = [
          '선분 $' + A + D + '$' + H.josa(D, '과와') + ' 선분 $' + B + C + '$' + H.josa(C, '은는') + ' 서로 평행하다.',
          '선분 $' + A + B + '$' + H.josa(B, '과와') + ' 선분 $' + D + C + '$' + H.josa(C, '은는') + ' 서로 평행하다.',
          '직선 $' + A + B + '$' + H.josa(B, '과와') + ' 직선 $' + B + C + '$' + H.josa(C, '은는') + ' 점 $' + B + '$에서 만난다.',
          '직선 $' + A + D + '$' + H.josa(D, '과와') + ' 직선 $' + C + D + '$' + H.josa(D, '은는') + ' 한 점에서 만난다.',
          '직선 $' + A + D + '$' + H.josa(D, '과와') + ' 직선 $' + B + C + '$' + H.josa(C, '은는') + ' 만나지 않는다.'
        ];
        falseStmts = [
          '선분 $' + A + B + '$' + H.josa(B, '과와') + ' 선분 $' + B + C + '$' + H.josa(C, '은는') + ' 서로 평행하다.',
          '선분 $' + A + D + '$' + H.josa(D, '과와') + ' 선분 $' + C + D + '$' + H.josa(D, '은는') + ' 서로 평행하다.',
          '직선 $' + A + D + '$' + H.josa(D, '과와') + ' 직선 $' + B + C + '$' + H.josa(C, '은는') + ' 한 점에서 만난다.',
          '직선 $' + A + B + '$' + H.josa(B, '과와') + ' 직선 $' + D + C + '$' + H.josa(C, '은는') + ' 한 점에서 만난다.',
          '직선 $' + B + C + '$' + H.josa(C, '과와') + ' 직선 $' + C + D + '$' + H.josa(D, '은는') + ' 만나지 않는다.'
        ];
      } else if (shape === 'rectangle') {
        shapeKor = '직사각형';
        vertices = [
          { x: 105, y: 65, label: A, labelDeg: 135 },
          { x: 105, y: 158, label: B, labelDeg: 225 },
          { x: 235, y: 158, label: C, labelDeg: -45 },
          { x: 235, y: 65, label: D, labelDeg: 45 }
        ];
        rightAngles = [0, 1, 2, 3].map(i => ({ index: i, prevIdx: (i + 3) % 4, nextIdx: (i + 1) % 4 }));
        trueStmts = [
          '선분 $' + A + B + '$' + H.josa(B, '과와') + ' 선분 $' + D + C + '$' + H.josa(C, '은는') + ' 서로 평행하다.',
          '선분 $' + A + D + '$' + H.josa(D, '과와') + ' 선분 $' + B + C + '$' + H.josa(C, '은는') + ' 서로 평행하다.',
          '선분 $' + A + B + '$' + H.josa(B, '과와') + ' 선분 $' + B + C + '$' + H.josa(C, '은는') + ' 서로 수직이다.',
          '직선 $' + A + D + '$' + H.josa(D, '과와') + ' 직선 $' + C + D + '$' + H.josa(D, '은는') + ' 점 $' + D + '$에서 수직으로 만난다.',
          '직선 $' + A + B + '$' + H.josa(B, '과와') + ' 직선 $' + C + D + '$' + H.josa(D, '은는') + ' 만나지 않는다.'
        ];
        falseStmts = [
          '선분 $' + A + B + '$' + H.josa(B, '과와') + ' 선분 $' + B + C + '$' + H.josa(C, '은는') + ' 서로 평행하다.',
          '선분 $' + A + D + '$' + H.josa(D, '과와') + ' 선분 $' + B + C + '$' + H.josa(C, '은는') + ' 서로 수직이다.',
          '직선 $' + A + B + '$' + H.josa(B, '과와') + ' 직선 $' + D + C + '$' + H.josa(C, '은는') + ' 한 점에서 만난다.',
          '직선 $' + A + D + '$' + H.josa(D, '과와') + ' 직선 $' + B + C + '$' + H.josa(C, '은는') + ' 한 점에서 만난다.',
          '선분 $' + A + B + '$' + H.josa(B, '과와') + ' 선분 $' + C + D + '$' + H.josa(D, '은는') + ' 서로 수직이다.'
        ];
      } else {
        shapeKor = '사다리꼴';
        const leftTall = R.int(0, 1) === 0;
        const yTopL = leftTall ? 50 : 88;
        const yTopR = leftTall ? 88 : 50;
        vertices = [
          { x: 118, y: yTopL, label: A, labelDeg: 135 },
          { x: 118, y: 165, label: B, labelDeg: 225 },
          { x: 218, y: 165, label: C, labelDeg: -45 },
          { x: 218, y: yTopR, label: D, labelDeg: 45 }
        ];
        rightAngles = [
          { index: 1, prevIdx: 0, nextIdx: 2 },
          { index: 2, prevIdx: 1, nextIdx: 3 }
        ];
        trueStmts = [
          '직선 $' + A + B + '$' + H.josa(B, '과와') + ' 직선 $' + D + C + '$' + H.josa(C, '은는') + ' 서로 평행하다.',
          '직선 $' + A + D + '$' + H.josa(D, '과와') + ' 직선 $' + B + C + '$' + H.josa(C, '은는') + ' 한 점에서 만난다.',
          '직선 $' + A + B + '$' + H.josa(B, '과와') + ' 직선 $' + B + C + '$' + H.josa(C, '은는') + ' 한 점에서 만난다.',
          '직선 $' + A + D + '$' + H.josa(D, '과와') + ' 직선 $' + D + C + '$' + H.josa(C, '은는') + ' 한 점에서 만난다.',
          '선분 $' + A + B + '$' + H.josa(B, '과와') + ' 선분 $' + B + C + '$' + H.josa(C, '은는') + ' 서로 수직이다.'
        ];
        falseStmts = [
          '직선 $' + A + D + '$' + H.josa(D, '과와') + ' 직선 $' + B + C + '$' + H.josa(C, '은는') + ' 서로 평행하다.',
          '직선 $' + A + B + '$' + H.josa(B, '과와') + ' 직선 $' + D + C + '$' + H.josa(C, '은는') + ' 한 점에서 만난다.',
          '직선 $' + A + D + '$' + H.josa(D, '과와') + ' 직선 $' + B + C + '$' + H.josa(C, '은는') + ' 만나지 않는다.',
          '직선 $' + A + B + '$' + H.josa(B, '과와') + ' 직선 $' + B + C + '$' + H.josa(C, '은는') + ' 서로 평행하다.',
          '선분 $' + A + D + '$' + H.josa(D, '과와') + ' 선분 $' + D + C + '$' + H.josa(C, '은는') + ' 서로 수직이다.'
        ];
      }
      const correct = askTrue ? R.pick(trueStmts) : R.pick(falseStmts);
      const wrongs = askTrue ? R.shuffle(falseStmts).slice(0, 4) : R.shuffle(trueStmts).slice(0, 4);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 그림의 ' + shapeKor + ' $' + L.join('') + '$에 대한 설명으로 ' + (askTrue ? '옳은' : '옳지 않은') + ' 것을 고르세요.',
        figure: {
          tool: 'point_line_plane',
          input: { mode: 'polygon', vertices, edges: [[0, 1], [1, 2], [2, 3], [3, 0]], rightAngles }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: (askTrue ? '옳은' : '옳지 않은') + ' 설명은 「' + correct + '」이다.'
      };
    }
  });
  ;
  T.push({
    id: 'pos05',
    gen(R) {
      const sides = R.pick([3, 4, 5, 6]);
      const L = rotLabels(R, sides * 2);
      const D = prismData(sides, L);
      const korName = { 3: '삼각기둥', 4: '직육면체', 5: '정오각기둥', 6: '정육각기둥' }[sides];
      const eIdx = R.int(0, D.edges.length - 1);
      const e = D.edges[eIdx];
      const meet = D.edges.filter((ed, i) => i !== eIdx && (ed.u === e.u || ed.u === e.v || ed.v === e.u || ed.v === e.v)).map(ed => ed.name);
      const par = [];
      for (let i = 0; i < D.edges.length; i++) {
        if (i === eIdx) continue;
        const ed = D.edges[i];
        if (e.k === 'lat' && ed.k === 'lat') par.push(ed.name);
        else if (e.k !== 'lat' && ed.k !== 'lat') {
          const p1 = eIdx % sides, p2 = i % sides;
          if (p1 === p2 || (sides % 2 === 0 && Math.abs(p1 - p2) === sides / 2)) par.push(ed.name);
        }
      }
      const mode = R.int(0, 2);
      const fig = { tool: 'solid_3d', input: { kind: sides === 4 ? 'cuboid' : 'prism', sides, labels: L } };
      if (mode === 0) {
        const askCount = R.int(0, 1) === 0;
        const notMeetCount = D.edges.length - 1 - meet.length;
        if (askCount) {
          const askNotMeet = R.int(0, 1) === 0;
          const ans = askNotMeet ? notMeetCount : meet.length;
          return {
            question: '다음 그림과 같은 ' + korName + '에서 모서리 $' + e.name + '$' + H.josa(e.name, '과와') + ' ' + (askNotMeet ? '만나지 않는' : '한 점에서 만나는') + ' 모서리의 개수를 구하세요.',
            figure: fig,
            answer: ans,
            solution: '전체 모서리 $' + D.edges.length + '$개 중에서 모서리 $' + e.name + '$' + H.josa(e.name, '과와') + ' 한 점에서 만나는 모서리는 ' + meet.map(s => '모서리 $' + s + '$').join(', ') + '의 $' + meet.length + '$개이다.' + (askNotMeet ? ' 따라서 만나지 않는 모서리는 $' + D.edges.length + '-1-' + meet.length + '=' + notMeetCount + '$(개)이다.' : '')
          };
        } else {
          const correct = meet.map(s => '모서리 $' + s + '$').join(', ');
          const others = D.edges.filter(ed => ed.name !== e.name && !meet.includes(ed.name)).map(ed => ed.name);
          const wrongs = [];
          for (let k = 0; k < 6; k++) {
            const pick = R.sample(D.edges.filter(ed => ed.name !== e.name).map(ed => ed.name), meet.length);
            const s = pick.map(x => '모서리 $' + x + '$').join(', ');
            if (s !== correct) wrongs.push(s);
          }
          wrongs.push(meet.slice(0, meet.length - 1).concat([others[0]]).map(x => '모서리 $' + x + '$').join(', '));
          wrongs.push(meet.slice(1).concat([others[1]]).map(x => '모서리 $' + x + '$').join(', '));
          const ch = H.choices(R, correct, wrongs);
          return {
            question: '다음 그림과 같은 ' + korName + '에서 모서리 $' + e.name + '$' + H.josa(e.name, '과와') + ' 한 점에서 만나는 모서리를 모두 고르세요.',
            figure: fig,
            choices: ch.choices,
            answer: ch.answer,
            solution: '모서리 $' + e.name + '$의 양 끝 점에서 만나는 모서리는 ' + correct + '이다.'
          };
        }
      } else if (mode === 1) {
        const correct = par.map(s => '모서리 $' + s + '$').join(', ');
        const others = D.edges.filter(ed => ed.name !== e.name && !par.includes(ed.name)).map(ed => ed.name);
        const wrongs = [];
        if (par.length === 1) {
          for (const o of R.shuffle(others).slice(0, 4)) wrongs.push('모서리 $' + o + '$');
        } else {
          for (let k = 0; k < 6; k++) {
            const pick = R.sample(D.edges.filter(ed => ed.name !== e.name).map(ed => ed.name), par.length);
            const s = pick.map(x => '모서리 $' + x + '$').join(', ');
            if (s !== correct) wrongs.push(s);
          }
          wrongs.push(par.slice(0, par.length - 1).concat([others[0]]).map(x => '모서리 $' + x + '$').join(', '));
          wrongs.push(par.slice(1).concat([others[1]]).map(x => '모서리 $' + x + '$').join(', '));
        }
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '다음 그림과 같은 ' + korName + '에서 모서리 $' + e.name + '$' + H.josa(e.name, '과와') + ' 평행한 모서리를 모두 고르세요.',
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: korName + '에서 모서리 $' + e.name + '$' + H.josa(e.name, '과와') + ' 평행한 모서리는 ' + correct + '이다.'
        };
      } else {
        return {
          question: '다음 그림과 같은 ' + korName + '에서 모서리 $' + e.name + '$' + H.josa(e.name, '과와') + ' 평행한 모서리의 개수를 구하세요.',
          figure: fig,
          answer: par.length,
          solution: '모서리 $' + e.name + '$' + H.josa(e.name, '과와') + ' 평행한 모서리는 ' + par.map(s => '모서리 $' + s + '$').join(', ') + '이므로 $' + par.length + '$개이다.'
        };
      }
    }
  });
  ;
  T.push({
    id: 'pos07',
    gen(R) {
      const useCuboid = R.int(0, 3) === 0;
      if (useCuboid) {
        const L = rotLabels(R, 8);
        const w = R.int(4, 15);
        let d = R.int(3, 14); if (d === w) d++;
        let h = R.int(5, 18); while (h === w || h === d) h++;
        const D = prismData(4, L);
        const cases = [
          { pt: L[0], face: D.faces[1].name, dist: h, edge: L[0] + L[4] },
          { pt: L[1], face: D.faces[1].name, dist: h, edge: L[1] + L[5] },
          { pt: L[0], face: D.faces[3].name, dist: d, edge: L[0] + L[1] },
          { pt: L[3], face: D.faces[3].name, dist: d, edge: L[3] + L[2] },
          { pt: L[0], face: D.faces[4].name, dist: w, edge: L[0] + L[3] },
          { pt: L[5], face: D.faces[5].name, dist: w, edge: L[5] + L[4] }
        ];
        const c = R.pick(cases);
        return {
          question: '다음 그림의 직육면체에서 점 $' + c.pt + '$' + H.josa(c.pt, '과와') + ' 면 $' + c.face + '$ 사이의 거리는 몇 cm인지 구하세요.',
          figure: {
            tool: 'solid_3d',
            input: {
              kind: 'cuboid',
              labels: L,
              dimensions: [
                { from: 5, to: 6, label: w + ' cm', side: 'bottom', bulge: 16 },
                { from: 4, to: 5, label: d + ' cm', side: 'left', bulge: 16 },
                { from: 2, to: 6, label: h + ' cm', side: 'right', bulge: 16 }
              ]
            }
          },
          answer: c.dist,
          solution: '점 $' + c.pt + '$에서 면 $' + c.face + '$에 내린 수선의 길이는 선분 $' + c.edge + '$의 길이와 같으므로 $' + c.dist + '$ cm이다.'
        };
      } else {
        const L = rotLabels(R, 6);
        const triples = [
          [3, 4, 5], [6, 8, 10], [9, 12, 15], [12, 16, 20],
          [5, 12, 13], [10, 24, 26], [8, 15, 17], [7, 24, 25], [9, 12, 15]
        ];
        const [a, b, c] = R.pick(triples);
        let h = R.int(4, 22);
        while (h === a || h === b || h === c) h++;
        const cases = [
          { pt: L[0], face: L[3] + L[4] + L[5], dist: h, edge: L[0] + L[3] },
          { pt: L[1], face: L[3] + L[4] + L[5], dist: h, edge: L[1] + L[4] },
          { pt: L[2], face: L[3] + L[4] + L[5], dist: h, edge: L[2] + L[5] },
          { pt: L[3], face: L[0] + L[1] + L[2], dist: h, edge: L[3] + L[0] },
          { pt: L[4], face: L[0] + L[1] + L[2], dist: h, edge: L[4] + L[1] },
          { pt: L[5], face: L[0] + L[1] + L[2], dist: h, edge: L[5] + L[2] },
          { pt: L[0], face: L[1] + L[4] + L[5] + L[2], dist: a, edge: L[0] + L[1] },
          { pt: L[3], face: L[1] + L[4] + L[5] + L[2], dist: a, edge: L[3] + L[4] },
          { pt: L[2], face: L[0] + L[3] + L[4] + L[1], dist: b, edge: L[2] + L[1] },
          { pt: L[5], face: L[0] + L[3] + L[4] + L[1], dist: b, edge: L[5] + L[4] }
        ];
        const pick = R.pick(cases);
        return {
          question: '다음 그림과 같이 밑면이 직각삼각형($\\angle ' + L[0] + L[1] + L[2] + '=90^{o}$)인 삼각기둥에서 점 $' + pick.pt + '$' + H.josa(pick.pt, '과와') + ' 면 $' + pick.face + '$ 사이의 거리는 몇 cm인지 구하세요.',
          figure: {
            tool: 'solid_3d',
            input: {
              kind: 'prism',
              sides: 3,
              labels: L,
              rightAngles: [{ v: 1, p1: 0, p2: 2 }, { v: 4, p1: 3, p2: 5 }],
              dimensions: [
                { from: 0, to: 1, label: a + ' cm', side: 'left', bulge: 16 },
                { from: 4, to: 5, label: b + ' cm', side: 'bottom', bulge: 16 },
                { from: 0, to: 2, label: c + ' cm', side: 'top', bulge: 16 },
                { from: 2, to: 5, label: h + ' cm', side: 'right', bulge: 16 }
              ]
            }
          },
          answer: pick.dist,
          solution: '점 $' + pick.pt + '$에서 면 $' + pick.face + '$에 내린 수선의 길이는 선분 $' + pick.edge + '$의 길이와 같으므로 $' + pick.dist + '$ cm이다.'
        };
      }
    }
  });
  ;
  ;
  ;
  ;
  ;
  ;
  T.push({
    id: 'pos14',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const sub = R.int(0, 2);
        const deg = R.int(35, 80);
        if (sub === 0) {
          return {
            question: '다음 그림에서 두 직선 $l$과 $m$이 서로 평행하기 위한 $\\angle x$의 크기는 몇 도인지 구하세요.',
            figure: {
              tool: 'parallel_transversal',
              input: {
                lLabel: 'l', mLabel: 'm', transversalDeg: deg,
                angles: [
                  { at: 'top', fromDeg: 180, toDeg: 180 + deg, label: deg + '°', arcRadius: 18 },
                  { at: 'bot', fromDeg: 0, toDeg: deg, label: 'x', arcRadius: 18, accent: true }
                ]
              }
            },
            answer: deg,
            solution: '엇각의 크기가 같으면 두 직선은 평행하므로 $\\angle x=' + deg + '^{o}$이다.'
          };
        } else if (sub === 1) {
          return {
            question: '다음 그림에서 두 직선 $l$과 $m$이 서로 평행하기 위한 $\\angle x$의 크기는 몇 도인지 구하세요.',
            figure: {
              tool: 'parallel_transversal',
              input: {
                lLabel: 'l', mLabel: 'm', transversalDeg: deg,
                angles: [
                  { at: 'top', fromDeg: 0, toDeg: deg, label: deg + '°', arcRadius: 18 },
                  { at: 'bot', fromDeg: 180, toDeg: 180 + deg, label: 'x', arcRadius: 18, accent: true }
                ]
              }
            },
            answer: deg,
            solution: '맞꼭지각과 동위각의 크기가 같으면 두 직선은 평행하므로 $\\angle x=' + deg + '^{o}$이다.'
          };
        } else {
          const ans = 180 - deg;
          return {
            question: '다음 그림에서 두 직선 $l$과 $m$이 서로 평행하기 위한 $\\angle x$의 크기는 몇 도인지 구하세요.',
            figure: {
              tool: 'parallel_transversal',
              input: {
                lLabel: 'l', mLabel: 'm', transversalDeg: 180 - deg,
                angles: [
                  { at: 'top', fromDeg: 360 - deg, toDeg: 360, label: deg + '°', arcRadius: 18 },
                  { at: 'bot', fromDeg: 0, toDeg: 180 - deg, label: 'x', arcRadius: 16, accent: true }
                ]
              }
            },
            answer: ans,
            solution: '동측내각의 크기의 합이 $180^{o}$이면 두 직선은 평행하므로 $\\angle x=180^{o}-' + deg + '^{o}=' + ans + '^{o}$이다.'
          };
        }
      } else if (mode === 1) {
        const parIsHoriz = R.int(0, 1) === 0;
        const a = R.int(48, 78);
        let b = a + R.pick([-10, -8, 8, 10]);
        if (parIsHoriz) {
          const correct = '$l // m$';
          const wrongs = ['$p // q$', '$l // p$', '$m // q$', '$l // q$'];
          const ch = H.choices(R, correct, wrongs);
          return {
            question: '다음 그림에서 서로 평행한 두 직선을 찾아 기호로 나타낸 것을 고르세요.',
            figure: {
              tool: 'parallel_transversal',
              input: {
                lLabel: 'l', mLabel: 'm', yTop: 72, yBot: 148,
                transversals: [{ deg: 65, offsetX: -28, label: 'p' }, { deg: 73, offsetX: 28, label: 'q' }],
                angles: [
                  { at: 'top', tIndex: 0, fromDeg: 180, toDeg: 245, label: a + '°', arcRadius: 17 },
                  { at: 'bot', tIndex: 0, fromDeg: 180, toDeg: 245, label: a + '°', arcRadius: 17 },
                  { at: 'top', tIndex: 1, fromDeg: 180, toDeg: 253, label: b + '°', arcRadius: 17 }
                ]
              }
            },
            choices: ch.choices,
            answer: ch.answer,
            solution: '직선 $p$와 두 직선 $l$, $m$이 이루는 동위각의 크기가 $' + a + '^{o}$로 같으므로 $l // m$이다.'
          };
        } else {
          const correct = '$p // q$';
          const wrongs = ['$l // m$', '$l // p$', '$m // q$', '$l // q$'];
          const ch = H.choices(R, correct, wrongs);
          return {
            question: '다음 그림에서 서로 평행한 두 직선을 찾아 기호로 나타낸 것을 고르세요.',
            figure: {
              tool: 'parallel_transversal',
              input: {
                lLabel: 'l', mLabel: 'm', yTop: 72, yBot: 148, tiltBot: -8,
                transversals: [{ deg: 65, offsetX: -28, label: 'p' }, { deg: 65, offsetX: 28, label: 'q' }],
                angles: [
                  { at: 'top', tIndex: 0, fromDeg: 180, toDeg: 245, label: a + '°', arcRadius: 17 },
                  { at: 'top', tIndex: 1, fromDeg: 180, toDeg: 245, label: a + '°', arcRadius: 17 },
                  { at: 'bot', tIndex: 0, fromDeg: 172, toDeg: 245, label: b + '°', arcRadius: 17 }
                ]
              }
            },
            choices: ch.choices,
            answer: ch.answer,
            solution: '직선 $l$과 두 직선 $p$, $q$가 이루는 동위각의 크기가 $' + a + '^{o}$로 같으므로 $p // q$이다.'
          };
        }
      } else {
        const a = R.int(52, 84), sup = 180 - a;
        const askPar = R.int(0, 1) === 0;
        const parList = [
          '$\\angle a = ' + sup + '^{o}$, $\\angle e = ' + sup + '^{o}$',
          '$\\angle b = ' + a + '^{o}$, $\\angle h = ' + a + '^{o}$',
          '$\\angle c = ' + sup + '^{o}$, $\\angle e = ' + sup + '^{o}$',
          '$\\angle c = ' + sup + '^{o}$, $\\angle h = ' + a + '^{o}$',
          '$\\angle b = ' + a + '^{o}$, $\\angle e = ' + sup + '^{o}$'
        ];
        const nonParList = [
          '$\\angle a = ' + sup + '^{o}$, $\\angle g = ' + a + '^{o}$',
          '$\\angle b = ' + a + '^{o}$, $\\angle e = ' + a + '^{o}$',
          '$\\angle c = ' + sup + '^{o}$, $\\angle h = ' + (a + 10) + '^{o}$',
          '$\\angle d = ' + a + '^{o}$, $\\angle f = ' + sup + '^{o}$',
          '$\\angle a = ' + sup + '^{o}$, $\\angle h = ' + sup + '^{o}$'
        ];
        const correct = askPar ? R.pick(parList) : R.pick(nonParList);
        const wrongs = askPar ? R.shuffle(nonParList).slice(0, 4) : R.shuffle(parList).slice(0, 4);
        const ch = H.choices(R, correct, wrongs);
        const lbs = 'abcdefgh'.split('');
        const tDeg = 70;
        const angles = [
          { at: 'top', fromDeg: tDeg, toDeg: 180, label: lbs[0], arcRadius: 15 },
          { at: 'top', fromDeg: 180, toDeg: tDeg + 180, label: lbs[1], arcRadius: 17 },
          { at: 'top', fromDeg: tDeg + 180, toDeg: 360, label: lbs[2], arcRadius: 15 },
          { at: 'top', fromDeg: 0, toDeg: tDeg, label: lbs[3], arcRadius: 17 },
          { at: 'bot', fromDeg: tDeg, toDeg: 180, label: lbs[4], arcRadius: 15 },
          { at: 'bot', fromDeg: 180, toDeg: tDeg + 180, label: lbs[5], arcRadius: 17 },
          { at: 'bot', fromDeg: tDeg + 180, toDeg: 360, label: lbs[6], arcRadius: 15 },
          { at: 'bot', fromDeg: 0, toDeg: tDeg, label: lbs[7], arcRadius: 17 }
        ];
        return {
          question: '다음 그림에서 두 직선 $l$과 $m$이 ' + (askPar ? '서로 평행한' : '평행하지 않은') + ' 경우를 고르세요.',
          figure: { tool: 'parallel_transversal', input: { lLabel: 'l', mLabel: 'm', transversalDeg: tDeg, angles } },
          choices: ch.choices,
          answer: ch.answer,
          solution: '동위각 또는 엇각의 크기가 같거나 동측내각의 합이 $180^{o}$일 때 두 직선은 평행하므로 정답은 ' + ch.answer + '번이다.'
        };
      }
    }
  });
  ;
  T.push({
    id: 'pos16',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const sub = R.int(0, 2);
        const a = R.int(30, 55), b = R.int(30, 55);
        if (sub === 0) {
          const ans = a + b;
          return {
            question: '다음 그림에서 $l // m$일 때, $\\angle x$의 크기는 몇 도인지 구하세요.',
            figure: {
              tool: 'parallel_zigzag',
              input: {
                lLabel: 'l', mLabel: 'm', yTop: 52, yBot: 172,
                vertices: [{ x: 145, y: 52 }, { x: 205, y: 112 }, { x: 145, y: 172 }],
                angles: [
                  { vertexIndex: 0, fromDeg: -45, toDeg: 0, label: a + '°', arcRadius: 18 },
                  { vertexIndex: 1, fromDeg: 135, toDeg: 225, label: 'x', arcRadius: 16, accent: true },
                  { vertexIndex: 2, fromDeg: 0, toDeg: 45, label: b + '°', arcRadius: 18 }
                ]
              }
            },
            answer: ans,
            solution: '꺾인 점을 지나고 두 직선 $l$, $m$에 평행한 직선을 그으면 엇각의 크기가 같으므로 $\\angle x=' + a + '^{o}+' + b + '^{o}=' + ans + '^{o}$이다.'
          };
        } else if (sub === 1) {
          const a1 = R.int(32, 58), ans = 90 - a1;
          return {
            question: '다음 그림에서 $l // m$일 때, $\\angle x$의 크기는 몇 도인지 구하세요.',
            figure: {
              tool: 'parallel_zigzag',
              input: {
                lLabel: 'l', mLabel: 'm', yTop: 52, yBot: 172,
                vertices: [{ x: 185, y: 52 }, { x: 125, y: 112 }, { x: 185, y: 172 }],
                angles: [
                  { vertexIndex: 0, fromDeg: 180, toDeg: 225, label: a1 + '°', arcRadius: 18 },
                  { vertexIndex: 1, fromDeg: -45, toDeg: 45, rightAngle: true, size: 10 },
                  { vertexIndex: 2, fromDeg: 135, toDeg: 180, label: 'x', arcRadius: 18, accent: true }
                ]
              }
            },
            answer: ans,
            solution: '꺾인 점을 지나고 $l$, $m$에 평행한 직선을 그으면 $' + a1 + '^{o}+\\angle x=90^{o}$이므로 $\\angle x=' + ans + '^{o}$이다.'
          };
        } else {
          const mAng = a + b;
          return {
            question: '다음 그림에서 $l // m$일 때, $\\angle x$의 크기는 몇 도인지 구하세요.',
            figure: {
              tool: 'parallel_zigzag',
              input: {
                lLabel: 'l', mLabel: 'm', yTop: 52, yBot: 172,
                vertices: [{ x: 185, y: 52 }, { x: 125, y: 112 }, { x: 185, y: 172 }],
                extendStart: 25, extendEnd: 25,
                angles: [
                  { vertexIndex: 0, fromDeg: 180, toDeg: 225, label: 'x', arcRadius: 18, accent: true },
                  { vertexIndex: 1, fromDeg: -45, toDeg: 45, label: mAng + '°', arcRadius: 16 },
                  { vertexIndex: 2, fromDeg: 135, toDeg: 180, label: b + '°', arcRadius: 18 }
                ]
              }
            },
            answer: a,
            solution: '꺾인 점을 지나고 $l$, $m$에 평행한 직선을 그으면 $\\angle x + ' + b + '^{o} = ' + mAng + '^{o}$이므로 $\\angle x=' + a + '^{o}$이다.'
          };
        }
      } else if (mode === 1) {
        const a = R.int(35, 65), b = R.int(25, 50);
        const obt = 180 - a, ans = a + b;
        return {
          question: '다음 그림에서 $l // m$일 때, $\\angle x$의 크기는 몇 도인지 구하세요.',
          figure: {
            tool: 'parallel_zigzag',
            input: {
              lLabel: 'l', mLabel: 'm', yTop: 54, yBot: 170,
              vertices: [{ x: 140, y: 54 }, { x: 196, y: 112 }, { x: 140, y: 170 }],
              extendStart: 28, extendEnd: 28,
              angles: [
                { vertexIndex: 0, fromDeg: 180, toDeg: 315, label: obt + '°', arcRadius: 15 },
                { vertexIndex: 1, fromDeg: 135, toDeg: 225, label: 'x', arcRadius: 16, accent: true },
                { vertexIndex: 2, fromDeg: 0, toDeg: 45, label: b + '°', arcRadius: 18 }
              ]
            }
          },
          answer: ans,
          solution: '위쪽 평행선과 이루는 예각의 크기는 $180^{o}-' + obt + '^{o}=' + a + '^{o}$이므로 $\\angle x=' + a + '^{o}+' + b + '^{o}=' + ans + '^{o}$이다.'
        };
      } else if (mode === 2) {
        const x = R.int(15, 25);
        const c1 = R.int(10, 20), c2 = R.int(10, 20);
        const mid = 3 * x + c1 + c2;
        return {
          question: '다음 그림에서 $l // m$일 때, $x$의 값을 구하세요.',
          figure: {
            tool: 'parallel_zigzag',
            input: {
              lLabel: 'l', mLabel: 'm', yTop: 52, yBot: 172,
              vertices: [{ x: 185, y: 52 }, { x: 125, y: 112 }, { x: 185, y: 172 }],
              angles: [
                { vertexIndex: 0, fromDeg: 180, toDeg: 225, label: 'x°+' + c1 + '°', arcRadius: 18, forceArrow: true },
                { vertexIndex: 1, fromDeg: -45, toDeg: 45, label: mid + '°', arcRadius: 16 },
                { vertexIndex: 2, fromDeg: 135, toDeg: 180, label: '2x°+' + c2 + '°', arcRadius: 18, forceArrow: true }
              ]
            }
          },
          answer: x,
          solution: '꺾인 점을 지나고 $l$, $m$에 평행한 직선을 그으면 $(x^{o}+' + c1 + '^{o})+(2x^{o}+' + c2 + '^{o})=' + mid + '^{o}$이다. 따라서 $3x=' + (3 * x) + '$에서 $x=' + x + '$이다.'
        };
      } else {
        const a = R.int(40, 75), b = R.int(40, 75);
        const ans = 360 - (a + b);
        return {
          question: '다음 그림에서 두 직선 $l$, $m$이 평행할 때, 둔각보다 큰 쪽의 $\\angle x$의 크기는 몇 도인지 구하세요.',
          figure: {
            tool: 'parallel_zigzag',
            input: {
              lLabel: 'l', mLabel: 'm', yTop: 52, yBot: 172,
              vertices: [{ x: 185, y: 52 }, { x: 130, y: 112 }, { x: 185, y: 172 }],
              extendStart: 25, extendEnd: 25,
              angles: [
                { vertexIndex: 0, fromDeg: 0, toDeg: 45, label: a + '°', arcRadius: 17 },
                { vertexIndex: 1, fromDeg: 45, toDeg: 315, label: 'x', arcRadius: 15, allowReflex: true, accent: true },
                { vertexIndex: 2, fromDeg: 135, toDeg: 180, label: b + '°', arcRadius: 17 }
              ]
            }
          },
          answer: ans,
          solution: '꺾인 점의 안쪽 각의 크기는 $' + a + '^{o}+' + b + '^{o}=' + (a + b) + '^{o}$이므로 $\\angle x = 360^{o}-' + (a + b) + '^{o}=' + ans + '^{o}$이다.'
        };
      }
    }
  });
  ;
  ;
  ;
  return {
    unit: 'm1_pos',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));
})(FIX);
})(REGISTER, H);

