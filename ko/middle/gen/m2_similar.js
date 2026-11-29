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

  const QSETS = [
    [['A','B','C','D'],['E','F','G','H']], [['A','B','C','D'],['P','Q','R','S']],
    [['E','F','G','H'],['I','J','K','L']], [['P','Q','R','S'],['T','U','V','W']],
    [['K','L','M','N'],['P','Q','R','S']], [['D','E','F','G'],['H','I','J','K']]
  ];
  const TSETS = [
    [['A','B','C'],['D','E','F']], [['A','B','C'],['P','Q','R']],
    [['D','E','F'],['G','H','I']], [['P','Q','R'],['S','T','U']],
    [['K','L','M'],['N','O','P']], [['E','F','G'],['H','I','J']]
  ];

  function quadPairPts(s1, s2, kind) {
    const base = kind === 'para'
      ? [[1.8, 3.2], [0, 0], [4.5, 0], [6.3, 3.2]]
      : kind === 'rect'
      ? [[0, 4.5], [0, 0], [3.2, 0], [3.2, 4.5]]
      : [[0.8, 3.0], [0, 0], [4.6, 0], [4.0, 3.8]];
    const p1 = base.map(([x, y]) => [x * s1, y * s1]);
    const xOff = 5.5 * s1 + 2.5;
    const p2 = base.map(([x, y]) => [xOff + x * s2, y * s2]);
    return [p1, p2];
  }

  function quadScene(L1, L2, p1, p2, angles, dims) {
    const pts = {};
    for (let i = 0; i < 4; i++) {
      pts[L1[i]] = P(p1[i][0], p1[i][1]);
      pts[L2[i]] = P(p2[i][0], p2[i][1]);
    }
    const segs = [
      [L1[0],L1[1]],[L1[1],L1[2]],[L1[2],L1[3]],[L1[3],L1[0]],
      [L2[0],L2[1]],[L2[1],L2[2]],[L2[2],L2[3]],[L2[3],L2[0]]
    ];
    return {
      tool: 'drawGeometryP36A',
      input: {
        points: pts,
        segments: segs,
        angles: angles || [],
        dims: dims || [],
        pointLabels: [...L1, ...L2],
        shade: false
      }
    };
  }


  T.push({
    id: 'm2similara101',
    gen(R) {
      const [L1, L2] = R.pick(QSETS);
      const kind = R.pick(['trap', 'para']);
      const [s1, s2] = R.pick([[0.8, 1.15], [0.75, 1.2], [1.1, 0.8]]);
      const [p1, p2] = quadPairPts(s1, s2, kind);
      const fig = quadScene(L1, L2, p1, p2, [], []);
      const mode = R.int(0, 2);
      const dir = R.int(0, 1);
      const S = dir === 0 ? L1 : L2;
      const Tgt = dir === 0 ? L2 : L1;
      const idx = R.int(0, 3);
      const q1 = `\\square ${L1.join('')}`, q2 = `\\square ${L2.join('')}`;

      if (mode === 0) {
        const pt = S[idx], ansPt = Tgt[idx];
        const correct = `점 $${ansPt}$`;
        const wrongs = [
          ...Tgt.filter((_, i) => i !== idx).map(v => `점 $${v}$`),
          ...S.filter((_, i) => i !== idx).map(v => `점 $${v}$`)
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 그림에서 $${q1}$${H.josa(L1[3], '과와')} $${q2}$${H.josa(L2[3], '이가')} 서로 닮은 도형일 때, 점 ${H.m(pt, '의')} 대응점을 고르세요.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${q1}$${H.josa(L1[3], '과와')} $${q2}$${H.josa(L2[3], '이가')} 서로 닮은 도형이므로 대응하는 순서대로 꼭짓점을 찾으면 점 $${pt}$의 대응점은 점 $${ansPt}$이다.`
        };
      } else if (mode === 1) {
        const nxt = (idx + 1) % 4;
        const rev = R.int(0, 1);
        const sA = rev ? S[nxt] : S[idx], sB = rev ? S[idx] : S[nxt];
        const tA = rev ? Tgt[nxt] : Tgt[idx], tB = rev ? Tgt[idx] : Tgt[nxt];
        const correct = `$\\overline{${tA}${tB}}$`;
        const wrongs = [];
        for (let i = 0; i < 4; i++) {
          if (i !== idx) {
            const j = (i + 1) % 4;
            wrongs.push(`$\\overline{${Tgt[rev ? j : i]}${Tgt[rev ? i : j]}}$`);
          }
        }
        wrongs.push(`$\\overline{${Tgt[0]}${Tgt[2]}}$`, `$\\overline{${Tgt[1]}${Tgt[3]}}$`, `$\\overline{${S[(idx + 2) % 4]}${S[(idx + 3) % 4]}}$`);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 그림에서 $${q1}$${H.josa(L1[3], '과와')} $${q2}$${H.josa(L2[3], '이가')} 서로 닮은 도형일 때, $\\overline{${sA}${sB}}$의 대응변을 고르세요.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `점 $${sA}$, $${sB}$의 대응점이 각각 점 $${tA}$, $${tB}$이므로 $\\overline{${sA}${sB}}$의 대응변은 $\\overline{${tA}${tB}}$이다.`
        };
      } else {
        const pt = S[idx], ansPt = Tgt[idx];
        const correct = `$\\angle ${ansPt}$`;
        const wrongs = [
          ...Tgt.filter((_, i) => i !== idx).map(v => `$\\angle ${v}$`),
          ...S.filter((_, i) => i !== idx).map(v => `$\\angle ${v}$`)
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 그림에서 $${q1}$${H.josa(L1[3], '과와')} $${q2}$${H.josa(L2[3], '이가')} 서로 닮은 도형일 때, $\\angle ${pt}$의 대응각을 고르세요.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `꼭짓점 $${pt}$에 대응하는 꼭짓점이 $${ansPt}$이므로 $\\angle ${pt}$의 대응각은 $\\angle ${ansPt}$이다.`
        };
      }
    }
  });


  const TRUE_STMTS = [
    ['두 정삼각형은 항상 서로 닮은 도형이다.', '정다각형은 변의 개수가 같으면 항상 서로 닮은 도형이다.'],
    ['두 정사각형은 항상 서로 닮은 도형이다.', '모든 정사각형은 네 내각이 모두 $90^\\circ$이고 네 변의 길이의 비가 일정하므로 항상 닮은 도형이다.'],
    ['두 정오각형은 항상 서로 닮은 도형이다.', '두 정오각형은 일정한 비율로 확대하거나 축소하면 완전히 포개어지므로 항상 닮은 도형이다.'],
    ['두 정육각형은 항상 서로 닮은 도형이다.', '변의 개수가 같은 두 정다각형은 항상 서로 닮은 도형이다.'],
    ['두 정팔각형은 항상 서로 닮은 도형이다.', '두 정팔각형은 대응하는 변의 길이의 비가 일정하고 대응각의 크기가 모두 같으므로 항상 닮은 도형이다.'],
    ['두 원은 항상 서로 닮은 도형이다.', '모든 원은 반지름의 길이의 비만큼 확대하거나 축소하면 완전히 포개어지므로 항상 닮은 도형이다.'],
    ['두 정사면체는 항상 서로 닮은 도형이다.', '모든 면이 합동인 정삼각형으로 이루어진 두 정사면체는 항상 닮은 도형이다.'],
    ['두 정육면체는 항상 서로 닮은 도형이다.', '두 정육면체는 모든 모서리의 길이의 비가 일정하므로 항상 닮은 도형이다.'],
    ['두 구는 항상 서로 닮은 도형이다.', '모든 구는 반지름의 길이의 비만큼 확대하거나 축소하면 포개어지므로 항상 닮은 도형이다.'],
    ['중심각의 크기가 같은 두 부채꼴은 항상 서로 닮은 도형이다.', '중심각의 크기가 같은 두 부채꼴은 반지름의 길이의 비만큼 확대 또는 축소하면 완전히 포개어진다.'],
    ['꼭지각의 크기가 같은 두 이등변삼각형은 항상 서로 닮은 도형이다.', '꼭지각의 크기가 같으면 밑각의 크기도 각각 같으므로 항상 닮은 도형이다.'],
    ['한 예각의 크기가 같은 두 직각삼각형은 항상 서로 닮은 도형이다.', '직각과 한 예각의 크기가 각각 같으므로 세 내각의 크기가 모두 같아 항상 닮은 도형이다.'],
    ['두 직각이등변삼각형은 항상 서로 닮은 도형이다.', '직각이등변삼각형의 세 내각의 크기는 항상 $90^\\circ$, $45^\\circ$, $45^\\circ$이고 대응변의 길이의 비가 일정하므로 항상 닮은 도형이다.'],
    ['넓이가 같은 두 원은 서로 닮은 도형이다.', '두 원은 넓이에 관계없이 항상 서로 닮은 도형이다.'],
    ['모양과 크기가 같은 두 도형은 서로 닮은 도형이다.', '합동인 두 도형은 닮음비가 $1:1$인 닮은 도형이다.'],
    ['모양과 크기가 같은 두 직사각형은 서로 닮은 도형이다.', '합동인 두 직사각형은 닮음비가 $1:1$인 닮은 도형이다.'],
    ['서로 합동인 두 삼각형은 닮음비가 $1:1$인 닮은 도형이다.', '합동인 두 도형은 닮음비가 $1:1$인 닮은 도형이다.'],
    ['평면도형에서 서로 닮은 두 도형의 대응하는 각의 크기는 각각 같다.', '서로 닮은 두 평면도형에서 대응각의 크기는 각각 같다.'],
    ['평면도형에서 서로 닮은 두 도형의 대응하는 변의 길이의 비는 일정하다.', '서로 닮은 두 평면도형에서 대응변의 길이의 비는 일정하다.'],
    ['입체도형에서 서로 닮은 두 도형의 대응하는 면은 서로 닮은 도형이다.', '서로 닮은 두 입체도형에서 대응하는 면은 각각 서로 닮은 평면도형이다.']
  ];
  const FALSE_STMTS = [
    ['두 직사각형은 항상 서로 닮은 도형이다.', '직사각형은 가로와 세로의 길이의 비가 다를 수 있으므로 항상 닮은 도형은 아니다.'],
    ['두 마름모는 항상 서로 닮은 도형이다.', '마름모는 내각의 크기가 다를 수 있으므로 항상 닮은 도형은 아니다.'],
    ['두 평행사변형은 항상 서로 닮은 도형이다.', '평행사변형은 변의 길이의 비와 내각의 크기가 다를 수 있으므로 항상 닮은 도형은 아니다.'],
    ['두 이등변삼각형은 항상 서로 닮은 도형이다.', '이등변삼각형은 꼭지각의 크기가 다를 수 있으므로 항상 닮은 도형은 아니다.'],
    ['두 직각삼각형은 항상 서로 닮은 도형이다.', '직각삼각형은 두 예각의 크기가 다를 수 있으므로 항상 닮은 도형은 아니다.'],
    ['두 사다리꼴은 항상 서로 닮은 도형이다.', '사다리꼴은 모양이 서로 다를 수 있으므로 항상 닮은 도형은 아니다.'],
    ['두 등변사다리꼴은 항상 서로 닮은 도형이다.', '등변사다리꼴은 내각의 크기와 변의 길이의 비가 다를 수 있으므로 항상 닮은 도형은 아니다.'],
    ['두 부채꼴은 항상 서로 닮은 도형이다.', '부채꼴은 중심각의 크기가 같아야 서로 닮은 도형이다.'],
    ['두 원기둥은 항상 서로 닮은 도형이다.', '원기둥은 밑면의 반지름의 길이와 높이의 비가 같아야 서로 닮은 도형이다.'],
    ['두 원뿔은 항상 서로 닮은 도형이다.', '원뿔은 밑면의 반지름의 길이와 높이의 비가 같아야 서로 닮은 도형이다.'],
    ['두 삼각뿔은 항상 서로 닮은 도형이다.', '삼각뿔은 모서리의 길이의 비가 다를 수 있으므로 항상 닮은 도형은 아니다.'],
    ['두 사각기둥은 항상 서로 닮은 도형이다.', '사각기둥은 가로, 세로, 높이의 비가 다를 수 있으므로 항상 닮은 도형은 아니다.'],
    ['두 직육면체는 항상 서로 닮은 도형이다.', '직육면체는 가로, 세로, 높이의 비가 다를 수 있으므로 항상 닮은 도형은 아니다.'],
    ['서로 닮은 두 평면도형의 넓이는 항상 같다.', '닮음비가 $1:1$이 아니면 서로 닮은 두 평면도형의 넓이는 다르다.'],
    ['넓이가 같은 두 마름모는 항상 합동인 도형이다.', '넓이가 같아도 내각의 크기가 다르면 합동이 아니다.'],
    ['넓이가 같은 두 사각형은 항상 서로 닮은 도형이다.', '넓이가 같아도 모양이 다르면 닮은 도형이 아니다.'],
    ['넓이가 같은 두 평행사변형은 항상 서로 닮은 도형이다.', '넓이가 같아도 변의 길이의 비와 각의 크기가 다르면 닮은 도형이 아니다.'],
    ['넓이가 같은 두 삼각형은 항상 서로 닮은 도형이다.', '밑변의 길이와 높이가 같아 넓이가 같더라도 모양이 다르면 닮은 도형이 아니다.'],
    ['둘레의 길이가 같은 두 직사각형은 항상 서로 닮은 도형이다.', '둘레의 길이가 같아도 가로와 세로의 길이의 비가 다르면 닮은 도형이 아니다.'],
    ['서로 닮은 두 평면도형에서 대응각의 크기의 비는 닮음비와 같다.', '서로 닮은 두 도형에서 대응각의 크기는 닮음비에 관계없이 항상 서로 같다.'],
    ['닮음비가 $1:2$인 두 삼각형에서 대응각의 크기의 비도 $1:2$이다.', '닮음비가 $1:2$이어도 대응각의 크기는 각각 같으므로 대응각의 크기의 비는 $1:1$이다.']
  ];

  T.push({
    id: 'm2similara102',
    gen(R) {
      const askTrue = R.int(0, 1) === 0;
      if (askTrue) {
        const [cStmt, cExp] = R.pick(TRUE_STMTS);
        const wPool = R.sample(FALSE_STMTS, 4);
        const ch = H.choices(R, cStmt, wPool.map(x => x[0]));
        return {
          question: `도형의 닮음에 대한 다음 설명 중 옳은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${cExp} 따라서 옳은 설명은 '${cStmt}'이다.`
        };
      } else {
        const [fStmt, fExp] = R.pick(FALSE_STMTS);
        const wPool = R.sample(TRUE_STMTS, 4);
        const ch = H.choices(R, fStmt, wPool.map(x => x[0]));
        return {
          question: `도형의 닮음에 대한 다음 설명 중 옳지 않은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${fExp} 따라서 옳지 않은 설명은 '${fStmt}'이다.`
        };
      }
    }
  });


  ;


  function ratioChoices(R, a, b, rawA, rawB) {
    const g = H.gcd(a, b);
    const m = a / g, n = b / g;
    const correct = `$${m}:${n}$`;
    const cands = [
      [n, m], [m * m, n * n], [n * n, m * m],
      [m + 1, n + 1], [Math.max(1, m - 1), n + 1],
      [m + 1, Math.max(1, n - 1)], [m + 2, n + 1],
      [m + 1, n + 2], [m * 2, n + 1], [m + 1, n * 2]
    ];
    if (rawA && rawB && (rawA !== m || rawB !== n)) cands.unshift([rawA, rawB]);
    const wrongs = [];
    for (const [x, y] of cands) {
      const gx = H.gcd(x, y);
      const sx = x / gx, sy = y / gx;
      if (sx !== m || sy !== n) wrongs.push(`$${sx}:${sy}$`);
    }
    return H.choices(R, correct, wrongs);
  }

  T.push({
    id: 'm2similara104',
    gen(R) {
      const ratios = [[1,2],[1,3],[2,3],[3,2],[2,5],[3,4],[4,3],[3,5],[5,3],[4,5],[5,4],[3,7],[2,7]];
      const [m, n] = R.pick(ratios);
      const mode = R.int(0, 4);

      if (mode === 0) {

        const [L1, L2] = R.pick(TSETS);
        const useDec = R.int(0, 1) === 0;
        const k = useDec ? R.pick([1.5, 2.5, 3.5]) : R.int(2, 5);
        const len1 = +(m * k).toFixed(1), len2 = +(n * k).toFixed(1);
        const ch = ratioChoices(R, m, n);
        const fig = {
          tool: 'drawSimilar2DH3',
          input: {
            items: [
              { kind: 'triangle', ab: 3 * m, bc: 4 * m, ca: 3.5 * m, labels: L1, dims: [{ from: 1, to: 2, label: len1 + ' cm' }] },
              { kind: 'triangle', ab: 3 * n, bc: 4 * n, ca: 3.5 * n, labels: L2, dims: [{ from: 1, to: 2, label: len2 + ' cm' }] }
            ],
            cols: 2
          }
        };
        return {
          question: `다음 그림에서 $\\triangle ${L1.join('')}$${H.josa(L1[2], '과와')} $\\triangle ${L2.join('')}$${H.josa(L2[2], '이가')} 서로 닮은 도형이고 $\\overline{${L1[1]}${L1[2]}} = ${len1}$ cm, $\\overline{${L2[1]}${L2[2]}} = ${len2}$ cm일 때, $\\triangle ${L1.join('')}$${H.josa(L1[2], '과와')} $\\triangle ${L2.join('')}$의 닮음비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\overline{${L1[1]}${L1[2]}}$에 대응하는 변은 $\\overline{${L2[1]}${L2[2]}}$이므로 두 삼각형의 닮음비는 $\\overline{${L1[1]}${L1[2]}} : \\overline{${L2[1]}${L2[2]}} = ${len1} : ${len2} = ${m} : ${n}$이다.`
        };
      } else if (mode === 1) {

        const [L1, L2] = R.pick(QSETS);
        const k = R.int(2, 5);
        const side1 = m * k, side2 = n * k;
        const extra1 = (m + 1) * k;
        const [p1, p2] = quadPairPts(0.95, 0.75, 'trap');
        const hasExtra = R.int(0, 1) === 1;
        const dims = hasExtra
          ? [
              { from: L1[0], to: L1[1], label: extra1 + ' cm', side: 'left', bulge: 14 },
              { from: L1[3], to: L1[2], label: side1 + ' cm', side: 'right', bulge: 14 },
              { from: L2[0], to: L2[1], label: side2 + ' cm', side: 'left', bulge: 14 }
            ]
          : [
              { from: L1[1], to: L1[2], label: side1 + ' cm', side: 'bottom', bulge: 14 },
              { from: L2[1], to: L2[2], label: side2 + ' cm', side: 'bottom', bulge: 14 }
            ];
        const ch = ratioChoices(R, m, n);
        const fig = quadScene(L1, L2, p1, p2, [], dims);
        const corPair = hasExtra ? `\\overline{${L1[3]}${L1[2]}} : \\overline{${L2[3]}${L2[2]}}` : `\\overline{${L1[1]}${L1[2]}} : \\overline{${L2[1]}${L2[2]}}`;
        if (hasExtra) {
          dims[1] = { from: L1[0], to: L1[3], label: side1 + ' cm', side: 'top', bulge: 14 };
          dims[2] = { from: L2[0], to: L2[3], label: side2 + ' cm', side: 'top', bulge: 14 };
        }
        return {
          question: `다음 그림에서 $\\square ${L1.join('')}$${H.josa(L1[3], '과와')} $\\square ${L2.join('')}$${H.josa(L2[3], '이가')} 서로 닮은 도형일 때, $\\square ${L1.join('')}$${H.josa(L1[3], '과와')} $\\square ${L2.join('')}$의 닮음비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `서로 대응하는 변의 길이의 비는 $${side1} : ${side2} = ${m} : ${n}$이므로 두 사각형의 닮음비는 $${m} : ${n}$이다.`
        };
      } else if (mode === 2) {

        const [L1, L2] = R.pick(QSETS);
        const k = R.int(2, 5);
        const h1 = m * k, h2 = n * k;
        const [p1, p2] = quadPairPts(0.85, 1.05, 'rect');
        const fig = quadScene(L1, L2, p1, p2, [], [
          { from: L1[3], to: L1[2], label: h1 + ' cm', side: 'right', bulge: 14 },
          { from: L2[3], to: L2[2], label: h2 + ' cm', side: 'right', bulge: 14 }
        ]);
        const ch = ratioChoices(R, m, n);
        return {
          question: `다음 그림의 두 직사각형 $${L1.join('')}$, $${L2.join('')}$에 대하여 $\\square ${L1.join('')}$${H.josa(L1[3], '과와')} $\\square ${L2.join('')}$${H.josa(L2[3], '이가')} 서로 닮은 도형일 때, $\\square ${L1.join('')}$${H.josa(L1[3], '과와')} $\\square ${L2.join('')}$의 둘레의 길이의 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `서로 닮은 두 평면도형의 둘레의 길이의 비는 닮음비와 같다. $\\overline{${L1[2]}${L1[3]}} : \\overline{${L2[2]}${L2[3]}} = ${h1} : ${h2} = ${m} : ${n}$이므로 둘레의 길이의 비도 $${m} : ${n}$이다.`
        };
      } else if (mode === 3) {

        const [L1, L2] = R.pick(TSETS);
        const k1 = R.int(2, 4), k2 = k1 + 1;
        const ab1 = m * k1, bc1 = m * k2;
        const de2 = n * k1, ef2 = n * k2;
        const fig = {
          tool: 'drawSimilar2DH3',
          input: {
            items: [
              { kind: 'triangle', ab: 3 * m, bc: 4 * m, ca: 3.5 * m, labels: L1, dims: [{ from: 0, to: 1, label: ab1 + ' cm' }, { from: 1, to: 2, label: bc1 + ' cm' }] },
              { kind: 'triangle', ab: 3 * n, bc: 4 * n, ca: 3.5 * n, labels: L2, dims: [{ from: 0, to: 1, label: de2 + ' cm' }, { from: 1, to: 2, label: ef2 + ' cm' }] }
            ],
            cols: 2
          }
        };
        const ch = ratioChoices(R, m, n);
        return {
          question: `다음 그림에서 $\\triangle ${L1.join('')}$${H.josa(L1[2], '과와')} $\\triangle ${L2.join('')}$${H.josa(L2[2], '이가')} 서로 닮은 도형일 때, $\\triangle ${L1.join('')}$${H.josa(L1[2], '과와')} $\\triangle ${L2.join('')}$의 둘레의 길이의 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\triangle ${L1.join('')}$${H.josa(L1[2], '과와')} $\\triangle ${L2.join('')}$의 닮음비는 $\\overline{${L1[1]}${L1[2]}} : \\overline{${L2[1]}${L2[2]}} = ${bc1} : ${ef2} = ${m} : ${n}$이다. 서로 닮은 두 도형의 둘레의 길이의 비는 닮음비와 같으므로 $${m} : ${n}$이다.`
        };
      } else {

        const [L1, L2] = R.pick(QSETS);
        const [p1, p2] = quadPairPts(0.75, 1.05, 'para');
        const ab1 = m * 2, fg2 = n * 3;
        const fig = quadScene(L1, L2, p1, p2, [], [
          { from: L1[0], to: L1[1], label: ab1 + ' cm', side: 'left', bulge: 14 },
          { from: L2[1], to: L2[2], label: fg2 + ' cm', side: 'bottom', bulge: 14 }
        ]);
        const ch = ratioChoices(R, m, n);
        return {
          question: `$\\square ${L1.join('')}$${H.josa(L1[3], '과와')} $\\square ${L2.join('')}$${H.josa(L2[3], '이가')} 서로 닮은 두 평행사변형이고 닮음비가 $${m} : ${n}$일 때, 두 도형의 둘레의 길이의 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `서로 닮은 두 평면도형의 둘레의 길이의 비는 닮음비와 같으므로 두 평행사변형의 둘레의 길이의 비는 $${m} : ${n}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'm2similara105',
    gen(R) {
      const ratios = [[2,3],[3,4],[3,5],[4,5],[2,5],[3,7],[4,7],[5,7]];
      const [m, n] = R.pick(ratios);
      const mode = R.int(0, 2);

      if (mode === 0) {

        const [L1, L2] = R.pick(QSETS);
        const k = R.int(4, 10);
        const pA = m * k, pB = n * k;
        const askFirst = R.int(0, 1) === 0;
        const [p1, p2] = quadPairPts(0.8, 1.1, 'trap');
        const fig = quadScene(L1, L2, p1, p2, [], []);
        if (askFirst) {
          return {
            question: `다음 그림에서 서로 닮은 두 사각형 $${L1.join('')}$${H.josa(L1[3], '과와')} $${L2.join('')}$의 닮음비가 $${m} : ${n}$이다. 사각형 $${L2.join('')}$의 둘레의 길이가 $${pB}$ cm일 때, 사각형 $${L1.join('')}$의 둘레의 길이는 몇 cm인지 구하세요.`,
            figure: fig,
            answer: pA,
            solution: `서로 닮은 두 도형의 둘레의 길이의 비는 닮음비와 같으므로 $(\\square ${L1.join('')}\\text{의 둘레의 길이}) : ${pB} = ${m} : ${n}$에서 $\\square ${L1.join('')}$의 둘레의 길이는 $${pA}$ cm이다.`
          };
        } else {
          return {
            question: `다음 그림에서 서로 닮은 두 사각형 $${L1.join('')}$${H.josa(L1[3], '과와')} $${L2.join('')}$의 닮음비가 $${m} : ${n}$이다. 사각형 $${L1.join('')}$의 둘레의 길이가 $${pA}$ cm일 때, 사각형 $${L2.join('')}$의 둘레의 길이는 몇 cm인지 구하세요.`,
            figure: fig,
            answer: pB,
            solution: `서로 닮은 두 도형의 둘레의 길이의 비는 닮음비와 같으므로 $${pA} : (\\square ${L2.join('')}\\text{의 둘레의 길이}) = ${m} : ${n}$에서 $\\square ${L2.join('')}$의 둘레의 길이는 $${pB}$ cm이다.`
          };
        }
      } else if (mode === 1) {

        const [L1, L2] = R.pick(QSETS);
        const k1 = R.int(2, 4), k2 = R.int(2, 4);
        const bc1 = m * k1, fg2 = n * k1;
        const ab1 = m * k2, gh2 = n * k2;
        const [p1, p2] = quadPairPts(0.75, 1.1, 'para');
        const askFirst = R.int(0, 1) === 0;
        const fig = quadScene(L1, L2, p1, p2, [], [
          { from: L1[1], to: L1[2], label: bc1 + ' cm', side: 'bottom', bulge: 14 },
          { from: L2[3], to: L2[2], label: gh2 + ' cm', side: 'right', bulge: 14 }
        ]);
        if (askFirst) {
          const ans = 2 * (ab1 + bc1);
          return {
            question: `다음 그림의 두 평행사변형 $${L1.join('')}$, $${L2.join('')}$에 대하여 $\\square ${L1.join('')}$${H.josa(L1[3], '과와')} $\\square ${L2.join('')}$${H.josa(L2[3], '이가')} 서로 닮은 도형이다. 두 도형의 닮음비가 $${m} : ${n}$이고 $\\overline{${L1[1]}${L1[2]}} = ${bc1}$ cm, $\\overline{${L2[2]}${L2[3]}} = ${gh2}$ cm일 때, $\\square ${L1.join('')}$의 둘레의 길이는 몇 cm인지 구하세요.`,
            figure: fig,
            answer: ans,
            solution: `$\\overline{${L1[2]}${L1[3]}} : \\overline{${L2[2]}${L2[3]}} = ${m} : ${n}$에서 $\\overline{${L1[2]}${L1[3]}} : ${gh2} = ${m} : ${n}$이므로 $\\overline{${L1[2]}${L1[3]}} = ${ab1}$ cm이다. 따라서 평행사변형 $${L1.join('')}$의 둘레의 길이는 $2 \\times (${bc1} + ${ab1}) = ${ans}$ cm이다.`
          };
        } else {
          const ans = 2 * (fg2 + gh2);
          return {
            question: `다음 그림의 두 평행사변형 $${L1.join('')}$, $${L2.join('')}$에 대하여 $\\square ${L1.join('')}$${H.josa(L1[3], '과와')} $\\square ${L2.join('')}$${H.josa(L2[3], '이가')} 서로 닮은 도형이다. 두 도형의 닮음비가 $${m} : ${n}$이고 $\\overline{${L1[1]}${L1[2]}} = ${bc1}$ cm, $\\overline{${L2[2]}${L2[3]}} = ${gh2}$ cm일 때, $\\square ${L2.join('')}$의 둘레의 길이는 몇 cm인지 구하세요.`,
            figure: fig,
            answer: ans,
            solution: `$\\overline{${L1[1]}${L1[2]}} : \\overline{${L2[1]}${L2[2]}} = ${m} : ${n}$에서 $${bc1} : \\overline{${L2[1]}${L2[2]}} = ${m} : ${n}$이므로 $\\overline{${L2[1]}${L2[2]}} = ${fg2}$ cm이다. 따라서 평행사변형 $${L2.join('')}$의 둘레의 길이는 $2 \\times (${fg2} + ${gh2}) = ${ans}$ cm이다.`
          };
        }
      } else {

        const [L1, L2] = R.pick(TSETS);
        const [a, b, c] = R.pick([[3, 4, 5], [5, 3, 4], [5, 4, 6], [6, 5, 4]]);
        const ab1 = a * n, bc1 = b * n, ca1 = c * n;
        const de2 = a * m, ef2 = b * m, fd2 = c * m;
        const fig = {
          tool: 'drawSimilar2DH3',
          input: {
            items: [
              { kind: 'triangle', ab: ab1, bc: bc1, ca: ca1, labels: L1, dims: [{ from: 0, to: 1, label: ab1 + ' cm' }] },
              { kind: 'triangle', ab: de2, bc: ef2, ca: fd2, labels: L2, dims: [{ from: 1, to: 2, label: ef2 + ' cm' }, { from: 0, to: 2, label: fd2 + ' cm' }] }
            ],
            cols: 2
          }
        };
        const ans = ab1 + bc1 + ca1;
        return {
          question: `다음 그림에서 $\\triangle ${L1.join('')}$${H.josa(L1[2], '과와')} $\\triangle ${L2.join('')}$${H.josa(L2[2], '이가')} 서로 닮은 도형이고 닮음비가 $${n} : ${m}$일 때, $\\triangle ${L1.join('')}$의 둘레의 길이는 몇 cm인지 구하세요.`,
          figure: fig,
          answer: ans,
          solution: `닮음비가 $${n} : ${m}$이므로 $\\overline{${L1[1]}${L1[2]}} : ${ef2} = ${n} : ${m}$에서 $\\overline{${L1[1]}${L1[2]}} = ${bc1}$ cm이고, $\\overline{${L1[0]}${L1[2]}} : ${fd2} = ${n} : ${m}$에서 $\\overline{${L1[0]}${L1[2]}} = ${ca1}$ cm이다. 따라서 $\\triangle ${L1.join('')}$의 둘레의 길이는 $${ab1} + ${bc1} + ${ca1} = ${ans}$ cm이다.`
        };
      }
    }
  });


  T.push({
    id: 'm2similara106',
    gen(R) {
      const ratios = [[2,3],[3,2],[3,4],[4,3],[2,5],[5,2],[3,5],[5,3],[4,5],[5,4]];
      const [m, n] = R.pick(ratios);
      const mode = R.int(0, 2);

      if (mode === 0) {

        const [L1, L2] = R.pick(TSETS);
        const k1 = R.int(2, 4), k2 = k1 + R.int(1, 2);
        const ab1 = m * k1, bc1 = m * k2;
        const de2 = n * k1, ef2 = n * k2;
        const askAB = R.int(0, 1) === 0;
        const fig = {
          tool: 'drawSimilar2DH3',
          input: {
            items: [
              {
                kind: 'triangle', ab: 3 * m, bc: 4 * m, ca: 3.6 * m, labels: L1,
                dims: askAB
                  ? [{ from: 1, to: 2, label: bc1 + ' cm' }]
                  : [{ from: 0, to: 1, label: ab1 + ' cm' }, { from: 1, to: 2, label: bc1 + ' cm' }]
              },
              {
                kind: 'triangle', ab: 3 * n, bc: 4 * n, ca: 3.6 * n, labels: L2,
                dims: askAB
                  ? [{ from: 0, to: 1, label: de2 + ' cm' }, { from: 1, to: 2, label: ef2 + ' cm' }]
                  : [{ from: 1, to: 2, label: ef2 + ' cm' }]
              }
            ],
            cols: 2
          }
        };
        if (askAB) {
          return {
            question: `다음 그림에서 $\\triangle ${L1.join('')}$${H.josa(L1[2], '과와')} $\\triangle ${L2.join('')}$${H.josa(L2[2], '이가')} 서로 닮은 도형이고 $\\overline{${L1[1]}${L1[2]}} = ${bc1}$ cm, $\\overline{${L2[1]}${L2[2]}} = ${ef2}$ cm, $\\overline{${L2[0]}${L2[1]}} = ${de2}$ cm일 때, $\\overline{${L1[0]}${L1[1]}}$의 길이는 몇 cm인지 구하세요.`,
            figure: fig,
            answer: ab1,
            solution: `두 삼각형의 닮음비는 $\\overline{${L1[1]}${L1[2]}} : \\overline{${L2[1]}${L2[2]}} = ${bc1} : ${ef2} = ${m} : ${n}$이다. 따라서 $\\overline{${L1[0]}${L1[1]}} : ${de2} = ${m} : ${n}$이므로 $\\overline{${L1[0]}${L1[1]}} = ${ab1}$ cm이다.`
          };
        } else {
          return {
            question: `다음 그림에서 $\\triangle ${L1.join('')}$${H.josa(L1[2], '과와')} $\\triangle ${L2.join('')}$${H.josa(L2[2], '이가')} 서로 닮은 도형이고 $\\overline{${L1[0]}${L1[1]}} = ${ab1}$ cm, $\\overline{${L1[1]}${L1[2]}} = ${bc1}$ cm, $\\overline{${L2[1]}${L2[2]}} = ${ef2}$ cm일 때, $\\overline{${L2[0]}${L2[1]}}$의 길이는 몇 cm인지 구하세요.`,
            figure: fig,
            answer: de2,
            solution: `두 삼각형의 닮음비는 $\\overline{${L1[1]}${L1[2]}} : \\overline{${L2[1]}${L2[2]}} = ${bc1} : ${ef2} = ${m} : ${n}$이다. 따라서 $${ab1} : \\overline{${L2[0]}${L2[1]}} = ${m} : ${n}$이므로 $\\overline{${L2[0]}${L2[1]}} = ${de2}$ cm이다.`
          };
        }
      } else if (mode === 1) {

        const [L1, L2] = R.pick(TSETS);
        const k1 = R.int(2, 4), k2 = k1 + R.int(1, 2);
        const ab1 = m * k1, bc1 = m * k2;
        const df2 = n * k1, fe2 = n * k2;
        const ang = R.pick([45, 50, 55, 60]);

        const fig = {
          tool: 'drawSimilar2DH3',
          input: {
            items: [
              {
                kind: 'triangle', ab: 3 * m, bc: 4 * m, ca: 3.5 * m, labels: L1,
                angles: [{ vertex: 1, p1: 2, p2: 0, label: ang + '°' }],
                dims: [{ from: 1, to: 2, label: bc1 + ' cm' }]
              },
              {
                kind: 'triangle', ab: 3.5 * n, bc: 4 * n, ca: 3 * n, labels: [L2[0], L2[2], L2[1]],
                angles: [{ vertex: 2, p1: 0, p2: 1, label: ang + '°' }],
                dims: [{ from: 0, to: 2, label: df2 + ' cm' }, { from: 1, to: 2, label: fe2 + ' cm' }]
              }
            ],
            cols: 2
          }
        };
        return {
          question: `다음 그림에서 $\\triangle ${L1[0]}${L1[1]}${L1[2]}$${H.josa(L1[2], '과와')} $\\triangle ${L2[0]}${L2[2]}${L2[1]}$${H.josa(L2[1], '이가')} 서로 닮은 도형일 때, $\\overline{${L1[0]}${L1[1]}}$의 길이는 몇 cm인지 구하세요.`,
          figure: fig,
          answer: ab1,
          solution: `$\\triangle ${L1[0]}${L1[1]}${L1[2]}$${H.josa(L1[2], '과와')} $\\triangle ${L2[0]}${L2[2]}${L2[1]}$의 닮음비는 $\\overline{${L1[1]}${L1[2]}} : \\overline{${L2[2]}${L2[1]}} = ${bc1} : ${fe2} = ${m} : ${n}$이다. $\\overline{${L1[0]}${L1[1]}}$의 대응변은 $\\overline{${L2[0]}${L2[2]}}$이므로 $\\overline{${L1[0]}${L1[1]}} : ${df2} = ${m} : ${n}$에서 $\\overline{${L1[0]}${L1[1]}} = ${ab1}$ cm이다.`
        };
      } else {

        const [L1, L2] = R.pick(QSETS);
        const k1 = R.int(2, 4), k2 = R.int(1, 3);
        const bc1 = m * k1, fg2 = n * k1;
        const cd1 = m * k2, gh2 = n * k2;
        const [p1, p2] = quadPairPts(1.0, 0.75, 'trap');
        const fig = quadScene(L1, L2, p1, p2, [], [
          { from: L1[1], to: L1[2], label: bc1 + ' cm', side: 'bottom', bulge: 14 },
          { from: L2[1], to: L2[2], label: fg2 + ' cm', side: 'bottom', bulge: 14 },
          { from: L2[3], to: L2[2], label: gh2 + ' cm', side: 'right', bulge: 14 }
        ]);
        return {
          question: `다음 그림에서 $\\square ${L1.join('')}$${H.josa(L1[3], '과와')} $\\square ${L2.join('')}$${H.josa(L2[3], '이가')} 서로 닮은 도형일 때, $\\overline{${L1[2]}${L1[3]}}$의 길이는 몇 cm인지 구하세요.`,
          figure: fig,
          answer: cd1,
          solution: `두 사각형의 닮음비는 $\\overline{${L1[1]}${L1[2]}} : \\overline{${L2[1]}${L2[2]}} = ${bc1} : ${fg2} = ${m} : ${n}$이다. 따라서 $\\overline{${L1[2]}${L1[3]}} : \\overline{${L2[2]}${L2[3]}} = \\overline{${L1[2]}${L1[3]}} : ${gh2} = ${m} : ${n}$이므로 $\\overline{${L1[2]}${L1[3]}} = ${cd1}$ cm이다.`
        };
      }
    }
  });


  ;


  ;

  return {
    unit: 'm2_similar',
    types: T,
    make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2similara101","m2similara102","m2similara104","m2similara105","m2similara106"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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


  T.push({
    id: 'm2similara5203',
    gen(R) {
      const mode = R.int(0, 2);
      const ratios = [[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [3, 2], [4, 3], [5, 4]];
      const [m, n] = R.pick(ratios);
      const k1 = R.int(2, 5), k2 = R.int(3, 6);
      const r1 = m * k1, h1 = m * k2, r2 = n * k1, h2 = n * k2;

      if (mode === 0) {

        const askA = R.int(0, 1) === 0;
        const ans = askA ? r1 : r2;
        const figure = {
          tool: 'drawSolid3DH3',
          input: {
            solids: [
              {
                kind: 'cylinder', r: r1, h: h1, shapeLabel: 'A',
                dims: askA
                  ? [{ anchor: 'h', label: h1 + ' cm' }]
                  : [{ anchor: 'r', label: r1 + ' cm' }, { anchor: 'h', label: h1 + ' cm' }]
              },
              {
                kind: 'cylinder', r: r2, h: h2, shapeLabel: 'B',
                dims: askA
                  ? [{ anchor: 'r', label: r2 + ' cm' }, { anchor: 'h', label: h2 + ' cm' }]
                  : [{ anchor: 'r', label: 'r cm' }, { anchor: 'h', label: h2 + ' cm' }]
              }
            ],
            shade: false
          }
        };
        const question = askA
          ? `다음 그림에서 두 원기둥 $A$, $B$가 서로 닮은 도형입니다. 원기둥 $A$의 높이가 $${h1}$ cm이고 원기둥 $B$의 밑면의 반지름의 길이가 $${r2}$ cm, 높이가 $${h2}$ cm일 때, 원기둥 $A$의 밑면의 반지름의 길이는 몇 cm인지 구하세요.`
          : `다음 그림의 두 원기둥 $A$, $B$가 서로 닮은 도형입니다. 원기둥 $A$의 밑면의 반지름의 길이가 $${r1}$ cm, 높이가 $${h1}$ cm이고 원기둥 $B$의 밑면의 반지름의 길이가 $r$ cm, 높이가 $${h2}$ cm일 때, $r$의 값을 구하세요.`;
        const g = H.gcd(h1, h2);
        const solution = `두 원기둥 $A$, $B$의 닮음비는 높이의 비와 같으므로 $${h1}:${h2}=${h1 / g}:${h2 / g}$이다. 따라서 밑면의 반지름의 길이의 비에서 ${askA ? `$(A\\text{의 반지름}):${r2}=${h1 / g}:${h2 / g}$이므로 구하는 반지름의 길이는 $${ans}$` : `$${r1}:r=${h1 / g}:${h2 / g}$이므로 $r=${ans}$`}이다.`;
        return { question, figure, answer: ans, solution };
      } else if (mode === 1) {

        const ans = h2;
        const figure = {
          tool: 'drawSolid3DH3',
          input: {
            solids: [
              {
                kind: 'cylinder', r: r1, h: h1, shapeLabel: 'A',
                dims: [{ anchor: 'r', label: r1 + ' cm' }, { anchor: 'h', label: h1 + ' cm' }]
              },
              {
                kind: 'cylinder', r: r2, h: h2, shapeLabel: 'B',
                dims: [{ anchor: 'r', label: r2 + ' cm' }, { anchor: 'h', label: 'x cm' }]
              }
            ],
            shade: false
          }
        };
        const question = `다음 그림과 같이 서로 닮은 두 원기둥 $A$, $B$에서 원기둥 $A$의 밑면의 반지름의 길이는 $${r1}$ cm, 높이는 $${h1}$ cm이고 원기둥 $B$의 밑면의 반지름의 길이는 $${r2}$ cm입니다. 원기둥 $B$의 높이를 $x$ cm라 할 때, $x$의 값을 구하세요.`;
        const g = H.gcd(r1, r2);
        const solution = `두 원기둥 $A$, $B$의 닮음비는 밑면의 반지름의 길이의 비와 같으므로 $${r1}:${r2}=${r1 / g}:${r2 / g}$이다. 따라서 높이의 비에서 $${h1}:x=${r1 / g}:${r2 / g}$이므로 $x=${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      } else {

        const ans = h2;
        const figure = {
          tool: 'drawSolid3DH3',
          input: {
            solids: [
              {
                kind: 'cylinder', r: r1, h: h1, shapeLabel: 'A',
                dims: [{ anchor: 'h', label: h1 + ' cm' }]
              },
              {
                kind: 'cylinder', r: r2, h: h2, shapeLabel: 'B',
                dims: [{ anchor: 'h', label: 'h cm' }]
              }
            ],
            shade: false
          }
        };
        const question = `다음 그림과 같이 밑면의 반지름의 길이가 각각 $${r1}$ cm, $${r2}$ cm인 두 원기둥 $A$, $B$가 서로 닮음입니다. 원기둥 $A$의 높이가 $${h1}$ cm이고 원기둥 $B$의 높이가 $h$ cm일 때, $h$의 값을 구하세요.`;
        const g = H.gcd(r1, r2);
        const solution = `두 원기둥의 닮음비는 $${r1}:${r2}=${r1 / g}:${r2 / g}$이므로 높이의 비에서 $${h1}:h=${r1 / g}:${r2 / g}$이다. 따라서 $h=${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      }
    }
  });


  ;


  ;


  ;


  ;


  ;

  return {
    unit: 'm2_similar',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2similara5203"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const P = (v) => ({ type: 'origin', x: +v[0].toFixed(3), y: +v[1].toFixed(3) });
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  ;

  T.push({
    id: 'h18m2similar01',
    gen(R) {
      const mode = R.int(0, 1);
      const u = R.int(2, 6);
      const v = u + R.int(1, 4);
      const p = R.int(2, 6);
      const q = Math.floor((p * v) / u) + R.int(1, 5);
      const ad = p * u, ae = p * v, ac = q * u, ab = q * v;
      const db = ab - ad, ec = ac - ae;
      if (mode === 0) {
        const askEC = R.int(0, 1) === 0;
        const B = [0, 0], C = [12, 0], A = [8.5, 11.5];
        const D = lerp(A, B, 0.42), E = lerp(A, C, 0.52);
        const dims = askEC
          ? [
              { from: 'A', to: 'B', label: ab + ' cm', side: 'left', bulge: 24 },
              { from: 'A', to: 'D', label: ad + ' cm', side: 'left', bulge: 11 },
              { from: 'A', to: 'E', label: ae + ' cm', side: 'right', bulge: 12 },
              { from: 'E', to: 'C', label: 'x cm', side: 'right', bulge: 12 }
            ]
          : [
              { from: 'A', to: 'D', label: ad + ' cm', side: 'left', bulge: 12 },
              { from: 'D', to: 'B', label: 'x cm', side: 'left', bulge: 12 },
              { from: 'A', to: 'E', label: ae + ' cm', side: 'right', bulge: 12 },
              { from: 'E', to: 'C', label: ec + ' cm', side: 'right', bulge: 12 }
            ];
        const figure = {
          tool: 'drawGeometryP38A',
          input: {
            points: { A: P(A), B: P(B), C: P(C), D: P(D), E: P(E) },
            segments: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['D', 'E']],
            angles: [
              { vertex: 'B', p1: 'C', p2: 'A', mark: 'dot', radius: 16 },
              { vertex: 'E', p1: 'A', p2: 'D', mark: 'dot', radius: 16 }
            ],
            dims,
            pointLabels: ['A', 'B', 'C', 'D', 'E'],
            shade: false
          }
        };
        if (askEC) {
          return {
            question: `다음 그림의 $\\triangle ABC$에서 점 $D$, $E$는 각각 $\\overline{AB}$, $\\overline{AC}$ 위의 점이고 $\\angle ABC = \\angle AED$, $\\overline{AB}=${ab}$ cm, $\\overline{AD}=${ad}$ cm, $\\overline{AE}=${ae}$ cm, $\\overline{EC}=x$ cm일 때, $x$의 값을 구하세요.`,
            figure,
            answer: ec,
            solution: `$\\triangle ABC$와 $\\triangle AED$에서 $\\angle A$는 공통이고 $\\angle ABC = \\angle AED$이므로 두 삼각형은 서로 닮음(AA 닮음)이다. 따라서 $\\overline{AB}:\\overline{AE}=\\overline{AC}:\\overline{AD}$에서 $${ab}:${ae}=\\left(${ae}+x\\right):${ad}$이므로 $\\overline{AC}=${ac}$(cm)에서 $x=${ec}$이다.`
          };
        } else {
          return {
            question: `다음 그림의 $\\triangle ABC$에서 점 $D$, $E$는 각각 $\\overline{AB}$, $\\overline{AC}$ 위의 점이고 $\\angle ABC = \\angle AED$, $\\overline{AD}=${ad}$ cm, $\\overline{DB}=x$ cm, $\\overline{AE}=${ae}$ cm, $\\overline{EC}=${ec}$ cm일 때, $x$의 값을 구하세요.`,
            figure,
            answer: db,
            solution: `$\\triangle ABC$와 $\\triangle AED$에서 $\\angle A$는 공통이고 $\\angle ABC = \\angle AED$이므로 두 삼각형은 서로 닮음(AA 닮음)이다. 따라서 $\\overline{AB}:\\overline{AE}=\\overline{AC}:\\overline{AD}$에서 $\\left(${ad}+x\\right):${ae}=${ac}:${ad}$이므로 $\\overline{AB}=${ab}$(cm)에서 $x=${db}$이다.`
          };
        }
      } else {
        const B = [0, 0], C = [14, 0], A = [8, 9.5];
        const D = lerp(B, A, 0.58), E = lerp(B, C, 0.44);
        const figure = {
          tool: 'drawGeometryP38A',
          input: {
            points: { A: P(A), B: P(B), C: P(C), D: P(D), E: P(E) },
            segments: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['D', 'E']],
            angles: [
              { vertex: 'A', p1: 'B', p2: 'C', mark: 'dot', radius: 16 },
              { vertex: 'E', p1: 'D', p2: 'B', mark: 'dot', radius: 16 }
            ],
            dims: [
              { from: 'B', to: 'D', label: ae + ' cm', side: 'left', bulge: 14 },
              { from: 'D', to: 'A', label: ec + ' cm', side: 'left', bulge: 12 },
              { from: 'B', to: 'E', label: ad + ' cm', side: 'bottom', bulge: 14 },
              { from: 'E', to: 'C', label: 'x cm', side: 'bottom', bulge: 14 }
            ],
            pointLabels: ['A', 'B', 'C', 'D', 'E'],
            shade: false
          }
        };
        return {
          question: `다음 그림의 $\\triangle ABC$에서 점 $D$, $E$는 각각 $\\overline{AB}$, $\\overline{BC}$ 위의 점이고 $\\angle BAC = \\angle BED$, $\\overline{BD}=${ae}$ cm, $\\overline{DA}=${ec}$ cm, $\\overline{BE}=${ad}$ cm, $\\overline{EC}=x$ cm일 때, $x$의 값을 구하세요.`,
          figure,
          answer: db,
          solution: `$\\triangle BCA$와 $\\triangle BDE$에서 $\\angle B$는 공통이고 $\\angle BAC = \\angle BED$이므로 두 삼각형은 서로 닮음(AA 닮음)이다. 따라서 $\\overline{BC}:\\overline{BD}=\\overline{BA}:\\overline{BE}$에서 $\\left(${ad}+x\\right):${ae}=${ac}:${ad}$이므로 $\\overline{BC}=${ab}$(cm)에서 $x=${db}$이다.`
        };
      }
    }
  });

  ;

  return {
    unit: 'm2_similar',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h18m2similar01"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  T.push({
    id: 'x03m2similar02',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const m = R.int(1, 3), n = m + R.int(1, 3), a = R.int(2, 5), b = a + R.int(1, 3), c = R.int(3, 7);
        const ae = m * a, ce = m * b, de = n * a, be = n * b, ac = m * c, bd = n * c;
        const askAC = R.pick([true, false]);
        const E = [0, 0], A = [-4, 2.5], C = [-3.5, -2.5], D = [6, 3.75], B = [5.25, -3.75];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), E: P(E[0], E[1]) },
            segments: [['A', 'B'], ['C', 'D'], ['A', 'C'], ['B', 'D']],
            dims: [
              { from: 'A', to: 'E', label: ae + ' cm', side: 'top', bulge: 12 },
              { from: 'C', to: 'E', label: ce + ' cm', side: 'bottom', bulge: 12 },
              { from: 'E', to: 'D', label: de + ' cm', side: 'top', bulge: 14 },
              { from: 'E', to: 'B', label: be + ' cm', side: 'bottom', bulge: 14 },
              { from: 'A', to: 'C', label: (askAC ? 'x' : ac) + ' cm', side: 'left', bulge: 14 },
              { from: 'B', to: 'D', label: (askAC ? bd : 'x') + ' cm', side: 'right', bulge: 14 }
            ],
            pointLabels: ['A', 'B', 'C', 'D', { point: 'E', dx: 0, dy: -12 }],
            shade: false
          }
        };
        const ans = askAC ? ac : bd;
        return {
          question: `다음 그림에서 $\\overline{AB}$와 $\\overline{CD}$의 교점을 $E$라 하자. $\\overline{AE} = ${ae}$ cm, $\\overline{CE} = ${ce}$ cm, $\\overline{DE} = ${de}$ cm, $\\overline{BE} = ${be}$ cm이고 ${askAC ? `\\overline{BD} = ${bd}` : `\\overline{AC} = ${ac}`}$ cm일 때, $x$의 값을 구하세요.`,
          figure, answer: ans,
          solution: `$\\triangle EAC$와 $\\triangle EDB$에서 $\\overline{AE} : \\overline{DE} = \\overline{CE} : \\overline{BE} = ${m} : ${n}$이고 맞꼭지각 $\\angle AEC = \\angle DEB$이므로 SAS 닮음이다. 따라서 $\\overline{AC} : \\overline{DB} = ${m} : ${n}$이므로 $x = ${ans}$이다.`
        };
      } else if (mode === 1) {
        const m = R.int(1, 2), n = R.int(3, 5), p = R.int(2, 4), q = p + R.int(1, 2), r = R.int(2, 5);
        const ae = m * p, ad = m * q, ac = n * p, ab = n * q, de = m * r, bc = n * r;
        const db = ab - ad, ec = ac - ae;
        const B = [0, 0], C = [10, 0], A = [3.5, 9];
        const tD = ad / ab, tE = ae / ac;
        const D = [A[0] + tD * (B[0] - A[0]), A[1] + tD * (B[1] - A[1])];
        const E = [A[0] + tE * (C[0] - A[0]), A[1] + tE * (C[1] - A[1])];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), E: P(E[0], E[1]) },
            segments: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['D', 'E']],
            dims: [
              { from: 'A', to: 'D', label: ad + ' cm', side: 'left', bulge: 12 },
              { from: 'D', to: 'B', label: db + ' cm', side: 'left', bulge: 12 },
              { from: 'A', to: 'E', label: ae + ' cm', side: 'right', bulge: 12 },
              { from: 'E', to: 'C', label: ec + ' cm', side: 'right', bulge: 12 },
              { from: 'D', to: 'E', label: de + ' cm', side: 'bottom', bulge: 10 },
              { from: 'B', to: 'C', label: 'x cm', side: 'bottom', bulge: 16 }
            ],
            pointLabels: ['A', 'B', 'C', { point: 'D', dx: -10, dy: 0 }, { point: 'E', dx: 10, dy: 0 }],
            shade: false
          }
        };
        return {
          question: `다음 그림의 $\\triangle ABC$에서 $\\overline{AD} = ${ad}$ cm, $\\overline{DB} = ${db}$ cm, $\\overline{AE} = ${ae}$ cm, $\\overline{EC} = ${ec}$ cm, $\\overline{DE} = ${de}$ cm일 때, $x$의 값을 구하세요.`,
          figure, answer: bc,
          solution: `$\\overline{AB} = ${ab}$ cm, $\\overline{AC} = ${ac}$ cm이므로 $\\triangle ABC$와 $\\triangle AED$에서 $\\overline{AB} : \\overline{AE} = \\overline{AC} : \\overline{AD} = ${n} : ${m}$이고 $\\angle A$는 공통이므로 SAS 닮음이다. 따라서 $\\overline{BC} : \\overline{ED} = ${n} : ${m}$에서 $x = ${bc}$이다.`
        };
      } else {
        const k = R.int(1, 3), p = R.int(2, 3), q = p + R.int(1, 2), r = R.int(2, 4);
        const bd = k * p * p, bc = k * p * q, ab = k * q * q, cd = k * p * r, ac = k * q * r;
        const ad = ab - bd;
        const askCD = R.pick([true, false]);
        const B = [0, 0], C = [10, 0], A = [3.5, 9];
        const tD = bd / ab;
        const D = [B[0] + tD * (A[0] - B[0]), B[1] + tD * (A[1] - B[1])];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]) },
            segments: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['C', 'D']],
            dims: [
              { from: 'A', to: 'D', label: ad + ' cm', side: 'left', bulge: 14 },
              { from: 'D', to: 'B', label: bd + ' cm', side: 'left', bulge: 12 },
              { from: 'B', to: 'C', label: bc + ' cm', side: 'bottom', bulge: 16 },
              { from: 'A', to: 'C', label: (askCD ? ac : 'x') + ' cm', side: 'right', bulge: 16 },
              { from: 'C', to: 'D', label: (askCD ? 'x' : cd) + ' cm', side: 'top', bulge: 10 }
            ],
            pointLabels: ['A', 'B', 'C', { point: 'D', dx: -10, dy: 2 }],
            shade: false
          }
        };
        const ans = askCD ? cd : ac;
        return {
          question: `다음 그림의 $\\triangle ABC$에서 $\\overline{AD} = ${ad}$ cm, $\\overline{DB} = ${bd}$ cm, $\\overline{BC} = ${bc}$ cm이고 ${askCD ? `\\overline{AC} = ${ac}` : `\\overline{CD} = ${cd}`}$ cm일 때, $x$의 값을 구하세요.`,
          figure, answer: ans,
          solution: `$\\overline{AB} = ${ab}$ cm이므로 $\\triangle ABC$와 $\\triangle CBD$에서 $\\overline{AB} : \\overline{CB} = \\overline{BC} : \\overline{BD} = ${q} : ${p}$이고 $\\angle B$는 공통이므로 SAS 닮음이다. 따라서 $\\overline{AC} : \\overline{CD} = ${q} : ${p}$이므로 $x = ${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'x03m2similar03',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const m = R.int(1, 3), n = R.int(2, 4), p = R.int(3, 6), q = p + R.int(1, 3);
        const ae = m * p, ad = m * q, ac = n * q, ab = n * p;
        const be = ab - ae, cd = ac - ad;
        const askCD = R.pick([true, false]);
        const B = [0, 0], C = [11, 0], A = [4.5, 9];
        const foot = (P0, P1, P2) => {
          const dx = P2[0] - P1[0], dy = P2[1] - P1[1];
          const t = ((P0[0] - P1[0]) * dx + (P0[1] - P1[1]) * dy) / (dx * dx + dy * dy);
          return [P1[0] + t * dx, P1[1] + t * dy];
        };
        const D = foot(B, A, C), E = foot(C, A, B);
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), E: P(E[0], E[1]) },
            segments: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['B', 'D'], ['C', 'E']],
            rightAngles: [{ vertex: 'D', p1: 'B', p2: 'C' }, { vertex: 'E', p1: 'C', p2: 'B' }],
            dims: [
              { from: 'A', to: 'E', label: ae + ' cm', side: 'left', bulge: 12 },
              { from: 'E', to: 'B', label: (askCD ? be : 'x') + ' cm', side: 'left', bulge: 12 },
              { from: 'A', to: 'D', label: ad + ' cm', side: 'right', bulge: 12 },
              { from: 'D', to: 'C', label: (askCD ? 'x' : cd) + ' cm', side: 'right', bulge: 12 }
            ],
            pointLabels: ['A', 'B', 'C', { point: 'D', dx: 10, dy: 2 }, { point: 'E', dx: -10, dy: 2 }],
            shade: false
          }
        };
        const ans = askCD ? cd : be;
        return {
          question: `다음 그림과 같이 $\\triangle ABC$의 두 꼭짓점 $B$, $C$에서 $\\overline{AC}$, $\\overline{AB}$에 내린 수선의 발을 각각 $D$, $E$라 하자. $\\overline{AE} = ${ae}$ cm, $\\overline{AD} = ${ad}$ cm이고 ${askCD ? `\\overline{EB} = ${be}` : `\\overline{DC} = ${cd}`}$ cm일 때, $x$의 값을 구하세요.`,
          figure, answer: ans,
          solution: `$\\triangle ABD$와 $\\triangle ACE$에서 $\\angle A$는 공통이고 $\\angle ADB = \\angle AEC = 90^\\circ$이므로 AA 닮음이다. 따라서 $\\overline{AB} : \\overline{AC} = \\overline{AD} : \\overline{AE}$에서 $\\overline{AB} = ${ab}$ cm, $\\overline{AC} = ${ac}$ cm이므로 $x = ${ans}$이다.`
        };
      } else if (mode === 1) {
        const k = R.int(1, 4), p = R.int(2, 4), q = p + R.int(1, 3);
        const cm = k * p * q, ac = 2 * cm, cd = k * p * p, bc = 2 * k * q * q, bd = bc - cd;
        const askBD = R.pick([true, false]);
        const B = [0, 0], C = [12, 0], A = [12 * 0.64, 12 * 0.48];
        const M = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], D = [M[0], 0];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), M: P(M[0], M[1]), D: P(D[0], D[1]) },
            segments: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['M', 'D']],
            rightAngles: [{ vertex: 'A', p1: 'B', p2: 'C' }, { vertex: 'D', p1: 'M', p2: 'B' }],
            ticks: [{ from: 'A', to: 'M', count: 1 }, { from: 'M', to: 'C', count: 1 }],
            dims: [
              { from: 'A', to: 'C', label: ac + ' cm', side: 'right', bulge: 16 },
              { from: 'B', to: 'C', label: bc + ' cm', side: 'bottom', bulge: 20 },
              { from: 'B', to: 'D', label: (askBD ? 'x' : bd) + ' cm', side: 'bottom', bulge: 10 }
            ],
            pointLabels: ['A', 'B', 'C', { point: 'M', dx: 10, dy: 4 }, { point: 'D', dx: 0, dy: 12 }],
            shade: false
          }
        };
        const ans = askBD ? bd : cd;
        return {
          question: `다음 그림과 같이 $\\angle A = 90^\\circ$인 직각삼각형 $ABC$에서 점 $M$은 $\\overline{AC}$의 중점이고 $\\overline{BC} \\perp \\overline{MD}$이다. $\\overline{AC} = ${ac}$ cm, $\\overline{BC} = ${bc}$ cm일 때, ${askBD ? '$x$의 값을' : '$\\overline{CD}$의 길이를'} 구하세요. (단, 단위는 cm)`,
          figure, answer: ans,
          solution: `$\\triangle CAB$와 $\\triangle CDM$에서 $\\angle C$는 공통이고 $\\angle CAB = \\angle CDM = 90^\\circ$이므로 AA 닮음이다. $\\overline{CM} = ${cm}$ cm이므로 $\\overline{CA} : \\overline{CD} = \\overline{CB} : \\overline{CM}$에서 $\\overline{CD} = ${cd}$ cm, $\\overline{BD} = ${bd}$ cm이다.`
        };
      } else {
        const tri = R.pick([[3, 4, 5], [5, 12, 13], [6, 8, 10]]);
        const [a, b, c] = tri;
        const m = R.int(1, 3), n = R.int(2, 4);
        const cd = m * a, ed = m * b, ce = m * c, ac = n * a, ab = n * b, bc = n * c;
        const bd = bc - cd, ae = ac - ce;
        const askAE = R.pick([true, false]);
        const B = [0, 0], C = [12, 0], A = [4.32, 5.76], D = [7.5, 0], E = [6.912, 3.816];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), E: P(E[0], E[1]) },
            segments: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['D', 'E']],
            rightAngles: [{ vertex: 'A', p1: 'B', p2: 'C' }, { vertex: 'D', p1: 'E', p2: 'B' }],
            dims: [
              { from: 'B', to: 'D', label: bd + ' cm', side: 'bottom', bulge: 14 },
              { from: 'D', to: 'C', label: cd + ' cm', side: 'bottom', bulge: 14 },
              { from: 'C', to: 'E', label: ce + ' cm', side: 'right', bulge: 14 },
              { from: 'A', to: 'E', label: (askAE ? 'x cm' : ae + ' cm'), side: 'right', bulge: 12 }
            ],
            pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 12 }, { point: 'E', dx: 10, dy: 4 }],
            shade: false
          }
        };
        const ans = askAE ? ae : ab;
        return {
          question: `다음 그림과 같이 $\\angle A = \\angle EDC = 90^\\circ$인 $\\triangle ABC$에서 $\\overline{BD} = ${bd}$ cm, $\\overline{CD} = ${cd}$ cm, $\\overline{CE} = ${ce}$ cm일 때, ${askAE ? '$x$의 값을' : '$\\overline{AB}$의 길이를'} 구하세요. (단, 단위는 cm)`,
          figure, answer: ans,
          solution: `$\\triangle CAB$와 $\\triangle CDE$에서 $\\angle C$는 공통이고 $\\angle CAB = \\angle CDE = 90^\\circ$이므로 AA 닮음이다. $\\overline{BC} = ${bc}$ cm이므로 $\\overline{CA} : \\overline{CD} = \\overline{CB} : \\overline{CE}$에서 $\\overline{AC} = ${ac}$ cm이고, $\\overline{AE} = ${ae}$ cm, $\\overline{AB} = ${ab}$ cm이다.`
        };
      }
    }
  });

  T.push({
    id: 'x03m2similar04',
    gen(R) {
      const mode = R.int(0, 2);
      const B = [0, 0], C = [12, 0], A = [4.32, 5.76], H0 = [4.32, 0];
      if (mode === 0) {
        const k = R.int(1, 3), u = R.int(1, 3), v = u + R.int(1, 2);
        const bh = k * u * u, ch = k * v * v, ah = k * u * v, bc = bh + ch;
        const askSub = R.pick([0, 1]);
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), H: P(H0[0], H0[1]) },
            segments: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A', 'H']],
            rightAngles: [{ vertex: 'A', p1: 'B', p2: 'C' }, { vertex: 'H', p1: 'A', p2: 'C' }],
            dims: [
              { from: 'B', to: 'H', label: (askSub === 0 ? bh : 'x') + ' cm', side: 'bottom', bulge: 14 },
              { from: 'H', to: 'C', label: ch + ' cm', side: 'bottom', bulge: 14 },
              { from: 'A', to: 'H', label: (askSub === 0 ? 'x' : ah) + ' cm', side: 'right', bulge: 10 }
            ],
            pointLabels: ['A', 'B', 'C', { point: 'H', dx: 0, dy: 12 }],
            shade: false
          }
        };
        const ans = askSub === 0 ? ah : bh;
        return {
          question: `다음 그림과 같이 $\\angle A = 90^\\circ$인 직각삼각형 $ABC$에서 꼭짓점 $A$에서 $\\overline{BC}$에 내린 수선의 발을 $H$라 하자. $\\overline{CH} = ${ch}$ cm, ${askSub === 0 ? `\\overline{BH} = ${bh}` : `\\overline{AH} = ${ah}`}$ cm일 때, $x$의 값을 구하세요.`,
          figure, answer: ans,
          solution: `직각삼각형 $ABC$에서 $\\triangle HBA$와 $\\triangle HAC$가 서로 닮음이므로 $\\overline{AH}^{2} = \\overline{BH} \\times \\overline{CH}$이다. 따라서 $${ah}^{2} = ${bh} \\times ${ch}$에서 $x = ${ans}$이다.`
        };
      } else if (mode === 1) {
        const k = R.int(1, 3), p = R.int(2, 4), q = p + R.int(1, 3);
        const bh = k * p * p, bc = k * q * q, ab = k * p * q, ch = bc - bh;
        const askCH = R.pick([true, false]);
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), H: P(H0[0], H0[1]) },
            segments: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A', 'H']],
            rightAngles: [{ vertex: 'A', p1: 'B', p2: 'C' }, { vertex: 'H', p1: 'A', p2: 'C' }],
            dims: [
              { from: 'A', to: 'B', label: ab + ' cm', side: 'left', bulge: 14 },
              { from: 'B', to: 'H', label: bh + ' cm', side: 'bottom', bulge: 14 },
              { from: 'H', to: 'C', label: (askCH ? 'x' : ch) + ' cm', side: 'bottom', bulge: 14 }
            ],
            pointLabels: ['A', 'B', 'C', { point: 'H', dx: 0, dy: 12 }],
            shade: false
          }
        };
        const ans = askCH ? ch : bc;
        return {
          question: `다음 그림과 같이 $\\angle A = 90^\\circ$인 직각삼각형 $ABC$에서 $\\overline{AH} \\perp \\overline{BC}$이다. $\\overline{AB} = ${ab}$ cm, $\\overline{BH} = ${bh}$ cm일 때, ${askCH ? '$x$의 값을' : '$\\overline{BC}$의 길이를'} 구하세요. (단, 단위는 cm)`,
          figure, answer: ans,
          solution: `직각삼각형 $ABC$에서 $\\overline{AB}^{2} = \\overline{BH} \\times \\overline{BC}$이므로 $${ab}^{2} = ${bh} \\times \\overline{BC}$에서 $\\overline{BC} = ${bc}$ cm이고 $\\overline{CH} = ${bc} - ${bh} = ${ch}$ cm이다.`
        };
      } else {
        const k = R.int(1, 2);
        const tri = R.pick([[15, 20, 25, 12, 9, 16], [9, 12, 15, 7.2, 5.4, 9.6]]);
        const ab = 15 * k, ac = 20 * k, bc = 25 * k, ah = 12 * k, bh = 9 * k, ch = 16 * k;
        const askSum = R.pick([true, false]);
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), H: P(H0[0], H0[1]) },
            segments: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A', 'H']],
            rightAngles: [{ vertex: 'A', p1: 'B', p2: 'C' }, { vertex: 'H', p1: 'A', p2: 'C' }],
            dims: [
              { from: 'A', to: 'B', label: ab + ' cm', side: 'left', bulge: 14 },
              { from: 'A', to: 'C', label: ac + ' cm', side: 'right', bulge: 14 },
              { from: 'B', to: 'C', label: bc + ' cm', side: 'bottom', bulge: 18 },
              { from: 'A', to: 'H', label: 'x cm', side: 'right', bulge: 8 }
            ],
            pointLabels: ['A', 'B', 'C', { point: 'H', dx: 0, dy: 12 }],
            shade: false
          }
        };
        const ans = askSum ? ah + bh : ah;
        return {
          question: `다음 그림과 같이 $\\angle A = 90^\\circ$인 직각삼각형 $ABC$에서 $\\overline{AH} \\perp \\overline{BC}$이고 $\\overline{AB} = ${ab}$ cm, $\\overline{AC} = ${ac}$ cm, $\\overline{BC} = ${bc}$ cm이다. $\\overline{AH} = x$ cm라 할 때, ${askSum ? '$x + \\overline{BH}$의 값을' : '$x$의 값을'} 구하세요.`,
          figure, answer: ans,
          solution: `$\\triangle ABC$의 넓이에서 $\\overline{AB} \\times \\overline{AC} = \\overline{BC} \\times \\overline{AH}$이므로 $${ab} \\times ${ac} = ${bc} \\times x$에서 $x = ${ah}$이다.${askSum ? ` 또 $\\overline{AB}^{2} = \\overline{BH} \\times \\overline{BC}$에서 $\\overline{BH} = ${bh}$이므로 $x + \\overline{BH} = ${ans}$이다.` : ''}`
        };
      }
    }
  });

  ;

  T.push({
    id: 'x03m2similar06',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const k = R.int(1, 3), p = R.int(2, 4), q = p + R.int(1, 3);
        const cd = k * p * p, ac = k * p * q, bc = k * q * q, bd = bc - cd;
        const askBD = R.pick([true, false]);
        const B = [0, 0], C = [11, 0], A = [7.5, 8], D = [6.2, 0];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]) },
            segments: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A', 'D']],
            angles: [
              { vertex: 'B', p1: 'C', p2: 'A', mark: 'dot', radius: 18 },
              { vertex: 'A', p1: 'D', p2: 'C', mark: 'dot', radius: 18 }
            ],
            dims: [
              { from: 'A', to: 'C', label: ac + ' cm', side: 'right', bulge: 14 },
              { from: 'D', to: 'C', label: cd + ' cm', side: 'bottom', bulge: 12 },
              { from: 'B', to: 'D', label: (askBD ? 'x cm' : bd + ' cm'), side: 'bottom', bulge: 12 }
            ],
            pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 12 }],
            shade: false
          }
        };
        const ans = askBD ? bd : bc;
        return {
          question: `다음 그림과 같은 $\\triangle ABC$에서 $\\angle B = \\angle DAC$이고 $\\overline{AC} = ${ac}$ cm, $\\overline{CD} = ${cd}$ cm일 때, ${askBD ? '$x$의 값을' : '$\\overline{BC}$의 길이를'} 구하세요. (단, 단위는 cm)`,
          figure, answer: ans,
          solution: `$\\triangle ABC$와 $\\triangle DAC$에서 $\\angle C$는 공통이고 $\\angle B = \\angle DAC$이므로 AA 닮음이다. 따라서 $\\overline{BC} : \\overline{AC} = \\overline{AC} : \\overline{DC}$에서 $\\overline{AC}^{2} = \\overline{BC} \\times \\overline{CD}$이므로 $\\overline{BC} = ${bc}$ cm, $\\overline{BD} = ${bd}$ cm이다.`
        };
      } else if (mode === 1) {
        const k = R.int(1, 3), p = R.int(2, 4), q = p + R.int(1, 3);
        const bd = k * p * p, bc = k * p * q, ab = k * q * q, ad = ab - bd;
        const askAD = R.pick([true, false]);
        const B = [0, 0], C = [10, 0], A = [3.5, 9];
        const tD = bd / ab;
        const D = [B[0] + tD * (A[0] - B[0]), B[1] + tD * (A[1] - B[1])];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]) },
            segments: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['C', 'D']],
            angles: [
              { vertex: 'A', p1: 'B', p2: 'C', mark: 'dot', radius: 18 },
              { vertex: 'C', p1: 'D', p2: 'B', mark: 'dot', radius: 18 }
            ],
            dims: [
              { from: 'B', to: 'C', label: bc + ' cm', side: 'bottom', bulge: 16 },
              { from: 'D', to: 'B', label: (askAD ? bd : 'x') + ' cm', side: 'left', bulge: 12 },
              { from: 'A', to: 'D', label: (askAD ? 'x' : ad) + ' cm', side: 'left', bulge: 14 }
            ],
            pointLabels: ['A', 'B', 'C', { point: 'D', dx: -10, dy: 2 }],
            shade: false
          }
        };
        const ans = askAD ? ad : bd;
        return {
          question: `다음 그림과 같은 $\\triangle ABC$에서 $\\angle A = \\angle BCD$이고 $\\overline{BC} = ${bc}$ cm, ${askAD ? `\\overline{BD} = ${bd}` : `\\overline{AD} = ${ad}`}$ cm일 때, $x$의 값을 구하세요.`,
          figure, answer: ans,
          solution: `$\\triangle ABC$와 $\\triangle CBD$에서 $\\angle B$는 공통이고 $\\angle A = \\angle BCD$이므로 AA 닮음이다. 따라서 $\\overline{AB} : \\overline{CB} = \\overline{BC} : \\overline{BD}$에서 $\\overline{BC}^{2} = \\overline{AB} \\times \\overline{BD}$이므로 $\\overline{AB} = ${ab}$ cm, $x = ${ans}$이다.`
        };
      } else {
        const m = R.int(1, 3), n = R.int(2, 4), p = R.int(2, 4), q = p + R.int(1, 2);
        const ae = m * p, ad = m * q, ab = n * q, ac = n * p;
        const db = ab - ad, ec = ac - ae;
        const B = [0, 0], C = [10, 0], A = [4.5, 9];
        const D = [4.5 * 0.55, 9 * 0.55], E = [10 - 5.5 * 0.45, 9 * 0.45];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), E: P(E[0], E[1]) },
            segments: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['D', 'E']],
            angles: [
              { vertex: 'B', p1: 'C', p2: 'A', mark: 'dot', radius: 18 },
              { vertex: 'E', p1: 'A', p2: 'D', mark: 'dot', radius: 16 }
            ],
            dims: [
              { from: 'A', to: 'D', label: ad + ' cm', side: 'left', bulge: 12 },
              { from: 'D', to: 'B', label: db + ' cm', side: 'left', bulge: 12 },
              { from: 'A', to: 'E', label: ae + ' cm', side: 'right', bulge: 12 },
              { from: 'E', to: 'C', label: 'x cm', side: 'right', bulge: 12 }
            ],
            pointLabels: ['A', 'B', 'C', { point: 'D', dx: -10, dy: 2 }, { point: 'E', dx: 10, dy: 2 }],
            shade: false
          }
        };
        return {
          question: `다음 그림의 $\\triangle ABC$에서 $\\angle B = \\angle AED$이고 $\\overline{AD} = ${ad}$ cm, $\\overline{DB} = ${db}$ cm, $\\overline{AE} = ${ae}$ cm일 때, $x$의 값을 구하세요.`,
          figure, answer: ec,
          solution: `$\\triangle ABC$와 $\\triangle AED$에서 $\\angle A$는 공통이고 $\\angle B = \\angle AED$이므로 AA 닮음이다. $\\overline{AB} = ${ab}$ cm이므로 $\\overline{AB} : \\overline{AE} = \\overline{AC} : \\overline{AD}$에서 $\\overline{AC} = ${ac}$ cm이고 $x = ${ac} - ${ae} = ${ec}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'x03m2similar07',
    gen(R) {
      const m = R.int(1, 3), n = m + R.int(1, 2), a = R.int(2, 4), b = a + R.int(1, 3);
      const ad = m * a, bd = m * b, be = n * a, ce = n * b, de = bd + be;
      const mode = R.int(0, 2);
      const D = [0, 0], B = [4, 0], E = [11, 0], A = [0, 3], C = [11, 6.5];
      const figure = {
        tool: 'drawGeometryP36A',
        input: {
          points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), E: P(E[0], E[1]) },
          segments: [['D', 'E'], ['A', 'D'], ['C', 'E'], ['A', 'B'], ['B', 'C'], ['A', 'C']],
          rightAngles: [
            { vertex: 'D', p1: 'A', p2: 'B' },
            { vertex: 'E', p1: 'C', p2: 'B' },
            { vertex: 'B', p1: 'C', p2: 'A' }
          ],
          dims: [
            { from: 'A', to: 'D', label: (mode === 2 ? 'x' : ad) + ' cm', side: 'left', bulge: 14 },
            { from: 'C', to: 'E', label: ce + ' cm', side: 'right', bulge: 14 },
            { from: 'D', to: 'B', label: (mode === 0 ? 'x' : bd) + ' cm', side: 'bottom', bulge: 14 },
            { from: 'B', to: 'E', label: (mode === 1 ? 'x' : be) + ' cm', side: 'bottom', bulge: 14 }
          ],
          pointLabels: [
            { point: 'A', dx: -8, dy: -6 },
            { point: 'B', dx: 0, dy: 12 },
            { point: 'C', dx: 8, dy: -6 },
            { point: 'D', dx: -8, dy: 10 },
            { point: 'E', dx: 8, dy: 10 }
          ],
          shade: false
        }
      };
      if (mode === 0) {
        const askDE = R.pick([true, false]);
        const ans = askDE ? de : bd;
        return {
          question: `다음 그림과 같이 $\\angle ABC = 90^\\circ$인 직각삼각형 $ABC$의 두 꼭짓점 $A$, $C$에서 점 $B$를 지나는 직선에 내린 수선의 발을 각각 $D$, $E$라 하자. $\\overline{AD} = ${ad}$ cm, $\\overline{BE} = ${be}$ cm, $\\overline{CE} = ${ce}$ cm일 때, ${askDE ? '$\\overline{DE}$의 길이를' : '$x$의 값을'} 구하세요. (단, 단위는 cm)`,
          figure, answer: ans,
          solution: `$\\angle ABD + \\angle CBE = 90^\\circ$이고 $\\angle ABD + \\angle BAD = 90^\\circ$이므로 $\\angle BAD = \\angle CBE$이다. 따라서 $\\triangle ADB$와 $\\triangle BEC$는 AA 닮음이고 $\\overline{AD} : \\overline{BE} = \\overline{DB} : \\overline{EC}$에서 $\\overline{BD} = ${bd}$ cm${askDE ? `, $\\overline{DE} = ${bd} + ${be} = ${de}$ cm` : ''}이다.`
        };
      } else if (mode === 1) {
        const askDE = R.pick([true, false]);
        const ans = askDE ? de : be;
        return {
          question: `다음 그림과 같이 $\\angle ABC = 90^\\circ$인 직각삼각형 $ABC$의 두 꼭짓점 $A$, $C$에서 점 $B$를 지나는 직선에 내린 수선의 발을 각각 $D$, $E$라 하자. $\\overline{AD} = ${ad}$ cm, $\\overline{BD} = ${bd}$ cm, $\\overline{CE} = ${ce}$ cm일 때, ${askDE ? '$\\overline{DE}$의 길이를' : '$x$의 값을'} 구하세요. (단, 단위는 cm)`,
          figure, answer: ans,
          solution: `$\\triangle ADB$와 $\\triangle BEC$에서 $\\angle ADB = \\angle BEC = 90^\\circ$이고 $\\angle BAD = \\angle CBE$이므로 AA 닮음이다. 따라서 $\\overline{AD} : \\overline{BE} = \\overline{DB} : \\overline{EC}$에서 $\\overline{BE} = ${be}$ cm${askDE ? `, $\\overline{DE} = ${bd} + ${be} = ${de}$ cm` : ''}이다.`
        };
      } else {
        return {
          question: `다음 그림과 같이 $\\angle ABC = 90^\\circ$인 직각삼각형 $ABC$의 두 꼭짓점 $A$, $C$에서 점 $B$를 지나는 직선에 내린 수선의 발을 각각 $D$, $E$라 하자. $\\overline{BD} = ${bd}$ cm, $\\overline{BE} = ${be}$ cm, $\\overline{CE} = ${ce}$ cm일 때, $x$의 값을 구하세요.`,
          figure, answer: ad,
          solution: `$\\triangle ADB$와 $\\triangle BEC$에서 $\\angle ADB = \\angle BEC = 90^\\circ$이고 $\\angle BAD = \\angle CBE$이므로 AA 닮음이다. 따라서 $\\overline{AD} : \\overline{BE} = \\overline{DB} : \\overline{EC}$에서 $x : ${be} = ${bd} : ${ce}$이므로 $x = ${ad}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'x03m2similar08',
    gen(R) {
      const m = R.int(1, 3), n = m + R.int(1, 3), a = R.int(1, 3), b = R.int(2, 4);
      const r1 = m * a, r2 = n * a, h1 = m * b, h2 = n * b;
      const mode = R.int(0, 2);
      if (mode === 0) {
        const askSum = R.pick([true, false]);
        const figure = {
          tool: 'drawSolid3DH3',
          input: {
            solids: [
              { kind: 'cylinder', r: r1, h: h1, shapeLabel: 'A', dims: [{ anchor: 'r', label: r1 + ' cm' }, { anchor: 'h', label: h1 + ' cm' }] },
              { kind: 'cylinder', r: r2, h: h2, shapeLabel: 'B', dims: [{ anchor: 'r', label: 'r cm' }, { anchor: 'h', label: h2 + ' cm' }] }
            ],
            shade: false
          }
        };
        const ans = askSum ? r2 + h2 : r2;
        return {
          question: `다음 그림의 두 원기둥 $A$, $B$가 서로 닮은 도형일 때, ${askSum ? '$r$의 값과 원기둥 $B$의 높이의 합을' : '$r$의 값을'} 구하세요.`,
          figure, answer: ans,
          solution: `두 원기둥 $A$, $B$의 닮음비는 높이의 비와 같으므로 $${h1} : ${h2} = ${m} : ${n}$이다. 따라서 밑면의 반지름의 길이의 비도 $${r1} : r = ${m} : ${n}$이므로 $r = ${r2}$이다.${askSum ? ` 그러므로 구하는 합은 $${r2} + ${h2} = ${ans}$이다.` : ''}`
        };
      } else if (mode === 1) {
        const figure = {
          tool: 'drawSolid3DH3',
          input: {
            solids: [
              { kind: 'cylinder', r: r1, h: h1, shapeLabel: 'A', dims: [{ anchor: 'r', label: r1 + ' cm' }, { anchor: 'h', label: 'h cm' }] },
              { kind: 'cylinder', r: r2, h: h2, shapeLabel: 'B', dims: [{ anchor: 'r', label: r2 + ' cm' }, { anchor: 'h', label: h2 + ' cm' }] }
            ],
            shade: false
          }
        };
        return {
          question: `다음 그림과 같이 밑면의 반지름의 길이가 각각 $${r1}$ cm, $${r2}$ cm인 두 원기둥 $A$, $B$가 서로 닮은 도형이고 원기둥 $B$의 높이가 $${h2}$ cm일 때, $h$의 값을 구하세요.`,
          figure, answer: h1,
          solution: `두 원기둥 $A$, $B$의 닮음비는 밑면의 반지름의 길이의 비와 같으므로 $${r1} : ${r2} = ${m} : ${n}$이다. 따라서 높이의 비도 $h : ${h2} = ${m} : ${n}$이므로 $h = ${h1}$이다.`
        };
      } else {
        const c1 = 2 * r1, c2 = 2 * r2;
        const askDiff = R.pick([true, false]);
        const figure = {
          tool: 'drawSolid3DH3',
          input: {
            solids: [
              { kind: 'cylinder', r: r1, h: h1, shapeLabel: 'A', dims: [{ anchor: 'r', label: r1 + ' cm' }, { anchor: 'h', label: h1 + ' cm' }] },
              { kind: 'cylinder', r: r2, h: h2, shapeLabel: 'B', dims: [{ anchor: 'h', label: h2 + ' cm' }] }
            ],
            shade: false
          }
        };
        const ans = askDiff ? c2 - c1 : c2;
        return {
          question: `다음 그림에서 두 원기둥 $A$, $B$는 서로 닮은 도형이다. ${askDiff ? '두 원기둥 $A$, $B$의 밑면의 둘레의 길이의 차가 $k\\pi$ cm일 때, $k$의 값을' : '원기둥 $B$의 밑면의 둘레의 길이가 $k\\pi$ cm일 때, $k$의 값을'} 구하세요.`,
          figure, answer: ans,
          solution: `두 원기둥 $A$, $B$의 닮음비는 $${h1} : ${h2} = ${m} : ${n}$이므로 원기둥 $B$의 밑면의 반지름의 길이는 $${r2}$ cm이다. 따라서 원기둥 $A$, $B$의 밑면의 둘레의 길이는 각각 $${c1}\\pi$ cm, $${c2}\\pi$ cm이므로 $k = ${ans}$이다.`
        };
      }
    }
  });

  return {
    unit: 'm2_similar',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["x03m2similar07","x03m2similar08"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'm2similarb10001',
    gen(R) {
      const mode = R.int(0, 2);
      const [m, n] = R.pick([[1, 2], [1, 3], [2, 3], [2, 5], [3, 4], [3, 5]]);
      let p = R.int(2, 5), q = R.int(2, 5);
      if (p === q) q++;
      const a1 = m * p, a2 = m * q;
      const b1 = n * p, b2 = n * q;
      const c1 = m * R.int(3, 6), c2 = n * (c1 / m);

      if (mode === 0) {
        const [A, B, C, D] = R.pick([['A', 'B', 'C', 'D'], ['P', 'Q', 'R', 'S']]);
        const O = R.pick(['O', 'E', 'M']);
        const ans = c2;
        const t1 = 155 * Math.PI / 180, t2 = 205 * Math.PI / 180;
        const s1 = 4, s2 = 4.5, k = 1.6;
        const pO = [0, 0];
        const pA = [s1 * Math.cos(t1), s1 * Math.sin(t1)];
        const pB = [s2 * Math.cos(t2), s2 * Math.sin(t2)];
        const pC = [-k * s1 * Math.cos(t1), -k * s1 * Math.sin(t1)];
        const pD = [-k * s2 * Math.cos(t2), -k * s2 * Math.sin(t2)];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [O]: P(pO[0], pO[1]), [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]) },
            segments: [[A, B], [C, D], [A, C], [B, D]],
            dims: [
              { from: A, to: O, label: String(a2), side: 'top', bulge: 12 },
              { from: B, to: O, label: String(a1), side: 'bottom', bulge: 12 },
              { from: A, to: B, label: String(c1), side: 'left', bulge: 12 },
              { from: O, to: D, label: String(b1), side: 'top', bulge: 14 },
              { from: O, to: C, label: String(b2), side: 'bottom', bulge: 14 }
            ],
            pointLabels: [A, B, C, D, O],
            shade: false
          }
        };
        const question = `다음 그림에서 점 ${H.m(O, '은는')} $\\overline{${A}${C}}$와 $\\overline{${B}${D}}$의 교점이고 $\\overline{${A}${O}}=${a2}$, $\\overline{${B}${O}}=${a1}$, $\\overline{${A}${B}}=${c1}$, $\\overline{${D}${O}}=${b1}$, $\\overline{${C}${O}}=${b2}$일 때, $\\overline{${C}${D}}$의 길이를 구하세요.`;
        const solution = `$\\triangle ${A}${O}${B}$와 $\\triangle ${C}${O}${D}$에서 $\\overline{${A}${O}}:\\overline{${C}${O}}=\\overline{${B}${O}}:\\overline{${D}${O}}=${m}:${n}$이고 $\\angle ${A}${O}${B}=\\angle ${C}${O}${D}$ (맞꼭지각)이므로 두 삼각형은 서로 닮음(SAS 닮음)이다. 따라서 $\\overline{${A}${B}}:\\overline{${C}${D}}=${m}:${n}$에서 $${c1}:\\overline{${C}${D}}=${m}:${n}$이므로 $\\overline{${C}${D}}=${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      } else if (mode === 1) {
        const [A, B, C, D] = R.pick([['A', 'B', 'C', 'D'], ['P', 'Q', 'R', 'S']]);
        const E = R.pick(['E', 'O', 'M']);
        const ans = c1;
        const pE = [0, 0];
        const pA = [-2.5, 3.2], pB = [3.2, 3.2];
        const k = 1.6;
        const pD = [-k * pA[0], -k * pA[1]], pC = [-k * pB[0], -k * pB[1]];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [E]: P(pE[0], pE[1]), [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]) },
            segments: [[A, B], [C, D], [A, D], [B, C]],
            dims: [
              { from: A, to: E, label: a1 + ' cm', side: 'left', bulge: 12 },
              { from: B, to: E, label: a2 + ' cm', side: 'right', bulge: 12 },
              { from: E, to: D, label: b1 + ' cm', side: 'right', bulge: 14 },
              { from: C, to: E, label: b2 + ' cm', side: 'left', bulge: 14 },
              { from: C, to: D, label: c2 + ' cm', side: 'bottom', bulge: 16 }
            ],
            pointLabels: [A, B, C, D, E],
            shade: false
          }
        };
        const question = `다음 그림에서 점 ${H.m(E, '은는')} $\\overline{${A}${D}}$와 $\\overline{${B}${C}}$의 교점이고 $\\overline{${A}${E}}=${a1}$ cm, $\\overline{${B}${E}}=${a2}$ cm, $\\overline{${D}${E}}=${b1}$ cm, $\\overline{${C}${E}}=${b2}$ cm, $\\overline{${C}${D}}=${c2}$ cm일 때, $\\overline{${A}${B}}$의 길이를 구하세요. (단위는 생략하고 숫자만 쓰세요.)`;
        const solution = `$\\triangle ${A}${E}${B}$와 $\\triangle ${D}${E}${C}$에서 $\\overline{${A}${E}}:\\overline{${D}${E}}=\\overline{${B}${E}}:\\overline{${C}${E}}=${m}:${n}$이고 $\\angle ${A}${E}${B}=\\angle ${D}${E}${C}$ (맞꼭지각)이므로 두 삼각형은 서로 닮음(SAS 닮음)이다. 따라서 $\\overline{${A}${B}}:\\overline{${D}${C}}=${m}:${n}$에서 $\\overline{${A}${B}}:${c2}=${m}:${n}$이므로 $\\overline{${A}${B}}=${ans}$ cm이다.`;
        return { question, figure, answer: ans, solution };
      } else {
        const [A, B, C, D] = R.pick([['A', 'B', 'C', 'D'], ['P', 'Q', 'R', 'S']]);
        const E = R.pick(['E', 'O', 'M']);
        const ans = c1;
        const pE = [0, 0];
        const pA = [-3.0, 1.8], pC = [-3.6, -1.8];
        const k = 1.6;
        const pB = [-k * pA[0], -k * pA[1]], pD = [-k * pC[0], -k * pC[1]];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [E]: P(pE[0], pE[1]), [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]) },
            segments: [[A, C], [B, D], [A, B], [C, D]],
            dims: [
              { from: A, to: E, label: a1 + ' cm', side: 'top', bulge: 12 },
              { from: C, to: E, label: a2 + ' cm', side: 'bottom', bulge: 12 },
              { from: A, to: C, label: 'x cm', side: 'left', bulge: 14 },
              { from: E, to: D, label: b2 + ' cm', side: 'top', bulge: 14 },
              { from: E, to: B, label: b1 + ' cm', side: 'bottom', bulge: 14 },
              { from: B, to: D, label: c2 + ' cm', side: 'right', bulge: 16 }
            ],
            pointLabels: [A, B, C, D, E],
            shade: false
          }
        };
        const question = `다음 그림에서 $\\overline{${A}${B}}$와 $\\overline{${C}${D}}$의 교점을 ${H.m(E, '으로')} 하고 $\\overline{${A}${E}}=${a1}$ cm, $\\overline{${C}${E}}=${a2}$ cm, $\\overline{${B}${E}}=${b1}$ cm, $\\overline{${D}${E}}=${b2}$ cm, $\\overline{${B}${D}}=${c2}$ cm일 때, $x$의 값을 구하세요.`;
        const solution = `$\\triangle ${A}${E}${C}$와 $\\triangle ${B}${E}${D}$에서 $\\overline{${A}${E}}:\\overline{${B}${E}}=\\overline{${C}${E}}:\\overline{${D}${E}}=${m}:${n}$이고 $\\angle ${A}${E}${C}=\\angle ${B}${E}${D}$ (맞꼭지각)이므로 두 삼각형은 서로 닮음(SAS 닮음)이다. 따라서 $x:${c2}=${m}:${n}$이므로 $x=${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      }
    }
  });

  T.push({
    id: 'm2similarb10002',
    gen(R) {
      const mode = R.int(0, 2);
      const [m, n] = R.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5]]);
      let s1 = m * R.int(2, 4), s2 = m * R.int(3, 5);
      while (s1 === s2 || (n * s1 <= m * s2 && n * s2 <= m * s1)) {
        s1 = m * R.int(2, 4);
        s2 = m * R.int(3, 5);
      }
      if (s1 > s2) { const t = s1; s1 = s2; s2 = t; }
      const L1 = (n * s1) / m, L2 = (n * s2) / m;
      const d1 = L2 - s1, d2 = L1 - s2;
      const c_small = m * R.int(2, 4), c_big = (n * c_small) / m;

      if (mode === 0) {
        const [A, B, C] = R.pick([['A', 'B', 'C'], ['P', 'Q', 'R']]);
        const [D, E] = R.pick([['D', 'E'], ['M', 'N']]);
        const ans = c_small;
        const pA = [0, 0], pB = [8, 0], pC = [1.5, 9];
        const rE = s1 / L2, rD = s2 / L1;
        const pE = [pB[0] * (1 - rE) + pA[0] * rE, 0];
        const pD = [pB[0] * (1 - rD) + pC[0] * rD, pB[1] * (1 - rD) + pC[1] * rD];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [E]: P(pE[0], pE[1]) },
            segments: [[A, B], [B, C], [C, A], [D, E]],
            dims: [
              { from: A, to: C, label: String(c_big), side: 'left', bulge: 16 },
              { from: C, to: D, label: String(d1), side: 'right', bulge: 14 },
              { from: D, to: B, label: String(s2), side: 'right', bulge: 12 },
              { from: A, to: E, label: String(d2), side: 'bottom', bulge: 12 },
              { from: E, to: B, label: String(s1), side: 'bottom', bulge: 14 }
            ],
            pointLabels: [A, B, C, D, E],
            shade: false
          }
        };
        const question = `다음 그림의 $\\triangle ${A}${B}${C}$에서 $\\overline{${A}${C}}=${c_big}$, $\\overline{${A}${E}}=${d2}$, $\\overline{${E}${B}}=${s1}$, $\\overline{${C}${D}}=${d1}$, $\\overline{${D}${B}}=${s2}$일 때, $\\overline{${E}${D}}$의 길이를 구하세요.`;
        const solution = `$\\triangle ${B}${E}${D}$와 $\\triangle ${B}${C}${A}$에서 $\\overline{${B}${E}}:\\overline{${B}${C}}=${s1}:${L2}=${m}:${n}$, $\\overline{${B}${D}}:\\overline{${B}${A}}=${s2}:${L1}=${m}:${n}$이고 $\\angle ${B}$는 공통이므로 두 삼각형은 서로 닮음(SAS 닮음)이다. 따라서 $\\overline{${E}${D}}:\\overline{${C}${A}}=${m}:${n}$에서 $\\overline{${E}${D}}:${c_big}=${m}:${n}$이므로 $\\overline{${E}${D}}=${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      } else if (mode === 1) {
        const [A, D, E] = R.pick([['A', 'D', 'E'], ['P', 'Q', 'R']]);
        const [B, C] = R.pick([['B', 'C'], ['M', 'N']]);
        const askBig = R.int(0, 1) === 0;
        const ans = askBig ? c_big : c_small;
        const pA = [0, 0], pD = [9, 0], pE = [5.5, 4.5];
        const rB = s2 / L1, rC = s1 / L2;
        const pB = [pD[0] * rB, 0];
        const pC = [pE[0] * rC, pE[1] * rC];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [E]: P(pE[0], pE[1]) },
            segments: [[A, D], [D, E], [E, A], [B, C]],
            dims: [
              { from: A, to: C, label: String(s1), side: 'top', bulge: 12 },
              { from: C, to: E, label: String(d1), side: 'top', bulge: 14 },
              { from: A, to: B, label: String(s2), side: 'bottom', bulge: 12 },
              { from: B, to: D, label: String(d2), side: 'bottom', bulge: 14 },
              { from: B, to: C, label: askBig ? String(c_small) : 'x', side: 'right', bulge: 10 },
              { from: D, to: E, label: askBig ? 'x' : String(c_big), side: 'right', bulge: 14 }
            ],
            pointLabels: [A, B, C, D, E],
            shade: false
          }
        };
        const question = `다음 그림에서 $\\overline{${A}${C}}=${s1}$, $\\overline{${C}${E}}=${d1}$, $\\overline{${A}${B}}=${s2}$, $\\overline{${B}${D}}=${d2}$, $${askBig ? `\\overline{${B}${C}}=${c_small}, \\overline{${D}${E}}=x` : `\\overline{${B}${C}}=x, \\overline{${D}${E}}=${c_big}`}$일 때, $x$의 값을 구하세요.`;
        const solution = `$\\triangle ${A}${C}${B}$와 $\\triangle ${A}${E}${D}$에서 $\\overline{${A}${C}}:\\overline{${A}${E}}=${s1}:${L2}=${m}:${n}$, $\\overline{${A}${B}}:\\overline{${A}${D}}=${s2}:${L1}=${m}:${n}$이고 $\\angle ${A}$는 공통이므로 두 삼각형은 서로 닮음(SAS 닮음)이다. 따라서 $\\overline{${B}${C}}:\\overline{${D}${E}}=${m}:${n}$에서 $${askBig ? `${c_small}:x` : `x:${c_big}`}=${m}:${n}$이므로 $x=${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      } else {
        const [A, B, C] = R.pick([['A', 'B', 'C'], ['P', 'Q', 'R']]);
        const [D, E] = R.pick([['D', 'E'], ['M', 'N']]);
        const ans = c_big;
        const pB = [0, 0], pC = [6, 0], pA = [1.5, 9];
        const rD = s2 / L1, rE = s1 / L2;
        const pD = [pA[0] * (1 - rD) + pB[0] * rD, pA[1] * (1 - rD) + pB[1] * rD];
        const pE = [pA[0] * (1 - rE) + pC[0] * rE, pA[1] * (1 - rE) + pC[1] * rE];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [E]: P(pE[0], pE[1]) },
            segments: [[A, B], [B, C], [C, A], [D, E]],
            dims: [
              { from: A, to: D, label: String(s2), side: 'left', bulge: 14 },
              { from: D, to: B, label: String(d2), side: 'left', bulge: 12 },
              { from: A, to: E, label: String(s1), side: 'right', bulge: 12 },
              { from: E, to: C, label: String(d1), side: 'right', bulge: 14 },
              { from: D, to: E, label: String(c_small), side: 'bottom', bulge: 10 },
              { from: B, to: C, label: 'x', side: 'bottom', bulge: 16 }
            ],
            pointLabels: [A, B, C, D, E],
            shade: false
          }
        };
        const question = `다음 그림에서 $\\overline{${A}${D}}=${s2}$, $\\overline{${D}${B}}=${d2}$, $\\overline{${A}${E}}=${s1}$, $\\overline{${E}${C}}=${d1}$, $\\overline{${D}${E}}=${c_small}$, $\\overline{${B}${C}}=x$일 때, $x$의 값을 구하세요.`;
        const solution = `$\\triangle ${A}${E}${D}$와 $\\triangle ${A}${C}${B}$에서 $\\overline{${A}${E}}:\\overline{${A}${C}}=${s1}:${L2}=${m}:${n}$, $\\overline{${A}${D}}:\\overline{${A}${B}}=${s2}:${L1}=${m}:${n}$이고 $\\angle ${A}$는 공통이므로 두 삼각형은 서로 닮음(SAS 닮음)이다. 따라서 $\\overline{${D}${E}}:\\overline{${B}${C}}=${m}:${n}$에서 $${c_small}:x=${m}:${n}$이므로 $x=${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      }
    }
  });

  ;

  return {
    unit: 'm2_similar',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2similarb10001"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

