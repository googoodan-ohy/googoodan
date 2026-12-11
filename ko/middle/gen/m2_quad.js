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
  const QNAMES = [
    ['A', 'B', 'C', 'D'],
    ['P', 'Q', 'R', 'S'],
    ['E', 'F', 'G', 'H'],
    ['M', 'N', 'K', 'L']
  ];


  T.push({
    id: 'm2quada12',
    gen(R) {
      const [A, B, C, D] = R.pick(QNAMES);
      const O = 'O';
      const v = R.int(0, 3);
      if (v === 0) {

        const askNot = R.int(0, 1);
        const deg = R.int(50, 75);
        const rectConds = [
          `$\\angle ${A}=90^\\circ$`,
          `$\\angle ${B}=90^\\circ$`,
          `$\\angle ${C}=90^\\circ$`,
          `$\\angle ${D}=90^\\circ$`,
          `$\\overline{${A}${C}}=\\overline{${B}${D}}$`,
          `$\\overline{${O}${A}}=\\overline{${O}${B}}$`,
          `$\\overline{${O}${B}}=\\overline{${O}${C}}$`,
          `$\\overline{${O}${C}}=\\overline{${O}${D}}$`,
          `$\\angle ${A}=\\angle ${B}$`,
          `$\\angle ${B}=\\angle ${C}$`
        ];
        const nonRectConds = [
          `$\\overline{${A}${B}}=\\overline{${B}${C}}$`,
          `$\\overline{${B}${C}}=\\overline{${C}${D}}$`,
          `$\\overline{${A}${D}}=\\overline{${D}${C}}$`,
          `$\\angle ${A}${O}${B}=90^\\circ$`,
          `$\\angle ${B}${O}${C}=90^\\circ$`,
          `$\\angle ${B}${A}${C}=\\angle ${D}${A}${C}$`,
          `$\\angle ${A}${B}${D}=\\angle ${C}${B}${D}$`,
          `$\\angle ${A}=${deg}^\\circ$`
        ];
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              Q: { type: 'quad', p1: A, p2: B, p3: C, p4: D, kind: 'parallelogram', ab: 7, bc: 10, angleB: 72 },
              [O]: { type: 'intersect', l1: [A, C], l2: [B, D] }
            },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            pointLabels: [A, B, C, D, O]
          }
        };
        if (askNot === 0) {
          const correct = R.pick(rectConds);
          const wrongs = R.sample(nonRectConds, 4);
          const ch = H.choices(R, correct, wrongs);
          return {
            question: `다음 그림과 같은 평행사변형 $${A}${B}${C}${D}$에서 두 대각선의 교점을 $${O}$라 할 때, 이 평행사변형이 직사각형이 되기 위한 조건을 고르세요.`,
            figure: fig,
            choices: ch.choices,
            answer: ch.answer,
            solution: `평행사변형에서 한 내각의 크기가 $90^\\circ$이거나 두 대각선의 길이가 같으면 직사각형이 된다. 따라서 직사각형이 되기 위한 조건은 ${correct}이다.`
          };
        } else {
          const correct = R.pick(nonRectConds);
          const wrongs = R.sample(rectConds, 4);
          const ch = H.choices(R, correct, wrongs);
          return {
            question: `다음 그림과 같은 평행사변형 $${A}${B}${C}${D}$에서 두 대각선의 교점을 $${O}$라 할 때, 이 평행사변형이 직사각형이 되기 위한 조건이 아닌 것을 고르세요.`,
            figure: fig,
            choices: ch.choices,
            answer: ch.answer,
            solution: `평행사변형에서 한 내각의 크기가 $90^\\circ$이거나 두 대각선의 길이가 같으면 직사각형이 된다. ${correct}${H.josa(correct, '은는')} 직사각형이 되기 위한 조건이 아니다.`
          };
        }
      } else if (v === 1) {

        const a = R.int(4, 10);
        const b = R.int(a + 2, a + 10);
        const halfB = b % 2 === 0 ? b / 2 : (b + 1) / 2;
        const diag = halfB * 2;
        const corrects = [
          `$\\overline{${A}${C}}=${diag}$ cm`,
          `$\\overline{${O}${A}}=${halfB}$ cm`,
          `$\\overline{${O}${C}}=${halfB}$ cm`,
          `$\\angle ${A}${B}${C}=90^\\circ$`,
          `$\\angle ${B}${C}${D}=90^\\circ$`
        ];
        const wrongs = [
          `$\\overline{${A}${C}}=${a}$ cm`,
          `$\\overline{${A}${B}}=${a}$ cm`,
          `$\\overline{${C}${D}}=${diag}$ cm`,
          `$\\overline{${O}${A}}=${a}$ cm`,
          `$\\angle ${A}${O}${B}=90^\\circ$`,
          `$\\overline{${B}${C}}=${diag}$ cm`
        ];
        const correct = R.pick(corrects);
        const ch = H.choices(R, correct, R.sample(wrongs, 4));
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              Q: { type: 'quad', p1: A, p2: B, p3: C, p4: D, kind: 'rect', w: 9, h: 7 },
              [O]: { type: 'intersect', l1: [A, C], l2: [B, D] }
            },
            segments: [[A, B], [B, C], [C, D], [D, A], [B, D]],
            dims: [
              { from: A, to: D, label: a + ' cm', side: 'top', bulge: 16 },
              { from: B, to: D, label: diag + ' cm', side: 'left', bulge: 12 }
            ],
            pointLabels: [A, B, C, D]
          }
        };
        return {
          question: `다음 그림과 같이 $\\overline{${A}${D}}=${a}$ cm, $\\overline{${B}${D}}=${diag}$ cm인 평행사변형 $${A}${B}${C}${D}$가 직사각형이 되기 위한 조건을 고르세요. (단, 점 $${O}$는 두 대각선의 교점이다.)`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `평행사변형이 직사각형이 되려면 한 내각이 직각이거나 두 대각선의 길이가 같아야 하므로 $\\overline{${A}${C}}=\\overline{${B}${D}}=${diag}$ cm이어야 한다. 따라서 조건으로 알맞은 것은 ${correct}이다.`
        };
      } else if (v === 2) {

        const idx = R.int(0, 3);
        const V = [A, B, C, D];
        const P1 = V[idx], P2 = V[(idx + 1) % 4], P3 = V[(idx + 2) % 4], P4 = V[(idx + 3) % 4];
        const ch = H.choices(R, `(가) $90^\\circ$, (나) $\\angle ${P4}$`, [
          `(가) $180^\\circ$, (나) $\\angle ${P4}$`,
          `(가) $90^\\circ$, (나) $\\angle ${P2}$`,
          `(가) $45^\\circ$, (나) $\\angle ${P4}$`,
          `(가) $90^\\circ$, (나) $180^\\circ$`
        ]);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              Q: { type: 'quad', p1: A, p2: B, p3: C, p4: D, kind: 'rect', w: 10, h: 7 }
            },
            segments: [[A, B], [B, C], [C, D], [D, A]],
            rightAngles: [{ vertex: B, p1: C, p2: A }],
            pointLabels: [A, B, C, D]
          }
        };
        return {
          question: `다음은 한 내각이 직각인 평행사변형은 직사각형임을 설명하는 과정입니다. (가), (나)에 알맞은 것을 고르세요.\n$\\angle ${P2}=90^\\circ$인 평행사변형 $${A}${B}${C}${D}$에서\n$\\angle ${P1}=180^\\circ-\\angle ${P2}=$ (가)\n또한 $\\angle ${P1}=\\angle ${P3}$, $\\angle ${P2}=\\angle ${P4}$이므로\n$\\angle ${P1}=\\angle ${P2}=\\angle ${P3}=$ (나) $=90^\\circ$\n따라서 사각형 $${A}${B}${C}${D}$는 직사각형이다.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180^\\circ$이므로 $\\angle ${P1}=180^\\circ-90^\\circ=90^\\circ$이다. 또한 마주 보는 대각의 크기가 각각 같으므로 $\\angle ${P1}=\\angle ${P2}=\\angle ${P3}=\\angle ${P4}=90^\\circ$이다.`
        };
      } else {

        const ch = H.choices(R, `(가) $\\overline{${D}${C}}$, (나) $\\angle ${C}${D}${A}$, (다) $\\angle ${C}${D}${A}$`, [
          `(가) $\\overline{${B}${C}}$, (나) $\\angle ${C}${D}${A}$, (다) $\\angle ${C}${D}${A}$`,
          `(가) $\\overline{${D}${C}}$, (나) $\\angle ${D}${A}${B}$, (다) $\\angle ${C}${D}${A}$`,
          `(가) $\\overline{${A}${D}}$, (나) $\\angle ${C}${D}${A}$, (다) $\\angle ${A}${B}${C}$`,
          `(가) $\\overline{${D}${C}}$, (나) $\\angle ${B}${C}${D}$, (다) $\\angle ${D}${A}${B}$`
        ]);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              Q: { type: 'quad', p1: A, p2: B, p3: C, p4: D, kind: 'rect', w: 10, h: 7 }
            },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            pointLabels: [A, B, C, D]
          }
        };
        return {
          question: `다음은 두 대각선의 길이가 같은 평행사변형은 직사각형임을 설명하는 과정입니다. (가), (나), (다)에 알맞은 것을 고르세요.\n평행사변형 $${A}${B}${C}${D}$에서 $\\overline{${A}${C}}=\\overline{${D}${B}}$라 하자.\n삼각형 $${A}${B}${C}$와 삼각형 $${D}${C}${B}$에서 $\\overline{${A}${B}}=$ (가), $\\overline{${A}${C}}=\\overline{${D}${B}}$, $\\overline{${B}${C}}$는 공통이므로 세 대응변의 길이가 같아 서로 합동이다.\n그러므로 $\\angle ${A}${B}${C}=\\angle ${D}${C}${B}$ $\\cdots$ ㉠\n사각형 $${A}${B}${C}${D}$가 평행사변형이므로 $\\angle ${A}${B}${C}=$ (나), $\\angle ${B}${C}${D}=\\angle ${D}${A}${B}$ $\\cdots$ ㉡\n㉠, ㉡에서 $\\angle ${D}${A}${B}=\\angle ${A}${B}${C}=\\angle ${B}${C}${D}=$ (다)\n따라서 사각형 $${A}${B}${C}${D}$는 직사각형이다.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `평행사변형의 대변의 길이가 같으므로 $\\overline{${A}${B}}=\\overline{${D}${C}}$이고, 대각의 크기가 같으므로 $\\angle ${A}${B}${C}=\\angle ${C}${D}${A}$이다. 따라서 네 내각의 크기가 모두 같으므로 직사각형이다.`
        };
      }
    }
  });


  T.push({
    id: 'm2quada13',
    gen(R) {
      const [A, B, C, D] = R.pick(QNAMES);
      const O = 'O';
      const v = R.int(0, 4);
      if (v === 0) {

        const a = R.int(24, 66);
        const y = 90 - a;
        const askSum = R.int(0, 1);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              [O]: { type: 'origin', x: 0, y: 0 },
              [A]: { type: 'origin', x: 0, y: 6 },
              [C]: { type: 'origin', x: 0, y: -6 },
              [B]: { type: 'origin', x: -4.2, y: 0 },
              [D]: { type: 'origin', x: 4.2, y: 0 }
            },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            angles: [
              { vertex: O, p1: D, p2: A, label: 'x', radius: 16 },
              { vertex: B, p1: C, p2: D, label: a + '°', radius: 20 },
              { vertex: C, p1: A, p2: B, label: 'y', radius: 22 }
            ],
            pointLabels: [A, B, C, D, O]
          }
        };
        if (askSum) {
          return {
            question: `다음 그림의 사각형 $${A}${B}${C}${D}$가 마름모이고 $\\angle ${C}${B}${D}=${a}^\\circ$일 때, $\\angle x+\\angle y$의 크기를 구하세요. (단, 점 $${O}$는 두 대각선의 교점이고, 단위는 쓰지 마세요.)`,
            figure: fig,
            answer: 90 + y,
            solution: `마름모의 두 대각선은 서로 다른 것을 수직이등분하므로 $\\angle x=90^\\circ$이다. 삼각형 $${B}${O}${C}$에서 $\\angle y=90^\\circ-${a}^\\circ=${y}^\\circ$이므로 $\\angle x+\\angle y=90^\\circ+${y}^\\circ=${90 + y}^\\circ$이다.`
          };
        } else {
          const ch = H.choices(R, `$\\angle x=90^\\circ$, $\\angle y=${y}^\\circ$`, [
            `$\\angle x=90^\\circ$, $\\angle y=${a}^\\circ$`,
            `$\\angle x=${a}^\\circ$, $\\angle y=${y}^\\circ$`,
            `$\\angle x=90^\\circ$, $\\angle y=${180 - 2 * a}^\\circ$`,
            `$\\angle x=${2 * y}^\\circ$, $\\angle y=${y}^\\circ$`
          ]);
          return {
            question: `다음 그림의 사각형 $${A}${B}${C}${D}$가 마름모이고 $\\angle ${C}${B}${D}=${a}^\\circ$일 때, $\\angle x$, $\\angle y$의 크기를 각각 구하세요. (단, 점 $${O}$는 두 대각선의 교점이다.)`,
            figure: fig,
            choices: ch.choices,
            answer: ch.answer,
            solution: `마름모의 두 대각선은 서로 수직으로 만나므로 $\\angle x=90^\\circ$이다. 또한 삼각형 $${B}${O}${C}$에서 $\\angle ${B}${O}${C}=90^\\circ$이므로 $\\angle y=90^\\circ-${a}^\\circ=${y}^\\circ$이다.`
          };
        }
      } else if (v === 1) {

        const a = R.int(45, 78);
        const y = R.int(2, 9);
        const p = R.int(2, 5), q = R.int(1, 7);
        const s = p * y + q;
        const x = a;
        const abExpr = H.poly([[p, 'y'], [q, '']]);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              Q: { type: 'quad', p1: A, p2: B, p3: C, p4: D, kind: 'rhombus', ab: 8, angleB: 180 - 2 * 65 }
            },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C]],
            angles: [
              { vertex: A, p1: C, p2: D, label: 'x°', radius: 22 },
              { vertex: C, p1: D, p2: A, label: a + '°', radius: 22 }
            ],
            dims: [
              { from: A, to: B, label: `(${abExpr}) cm`, side: 'left', bulge: 16 },
              { from: B, to: C, label: s + ' cm', side: 'bottom', bulge: 16 }
            ],
            pointLabels: [A, B, C, D]
          }
        };
        return {
          question: `다음 그림과 같은 마름모 $${A}${B}${C}${D}$에서 $\\angle ${A}${C}${D}=${a}^\\circ$, $\\angle ${C}${A}${D}=x^\\circ$이고 $\\overline{${A}${B}}=\\left(${abExpr}\\right)$ cm, $\\overline{${B}${C}}=${s}$ cm일 때, $x+y$의 값을 구하세요.`,
          figure: fig,
          answer: x + y,
          solution: `마름모의 네 변의 길이는 모두 같으므로 $\\overline{${A}${D}}=\\overline{${C}${D}}$에서 삼각형 $${A}${C}${D}$는 이등변삼각형이다. 따라서 $x=${a}$이다. 또한 $\\overline{${A}${B}}=\\overline{${B}${C}}$이므로 $${abExpr}=${s}$에서 $y=${y}$이다. 그러므로 $x+y=${x}+${y}=${x + y}$이다.`
        };
      } else if (v === 2) {

        const a = R.int(25, 65);
        const s = R.int(6, 18);
        const y = 90 - a;
        const askSum = R.int(0, 1);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              Q: { type: 'quad', p1: A, p2: B, p3: C, p4: D, kind: 'rhombus', ab: 8, angleB: 82 },
              [O]: { type: 'intersect', l1: [A, C], l2: [B, D] }
            },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            angles: [
              { vertex: A, p1: B, p2: C, label: a + '°', radius: 22 },
              { vertex: D, p1: A, p2: B, label: 'y°', radius: 22 }
            ],
            dims: [
              { from: B, to: C, label: s + ' cm', side: 'bottom', bulge: 16 },
              { from: D, to: C, label: 'x cm', side: 'right', bulge: 16 }
            ],
            pointLabels: [A, B, C, D, O]
          }
        };
        if (askSum) {
          return {
            question: `다음 그림과 같은 마름모 $${A}${B}${C}${D}$에서 두 대각선의 교점을 $${O}$라 하자. $\\angle ${B}${A}${C}=${a}^\\circ$, $\\angle ${A}${D}${B}=y^\\circ$, $\\overline{${B}${C}}=${s}$ cm, $\\overline{${C}${D}}=x$ cm일 때, $x+y$의 값을 구하세요.`,
            figure: fig,
            answer: s + y,
            solution: `마름모의 네 변의 길이는 같으므로 $x=\\overline{${B}${C}}=${s}$이다. 또한 $\\angle ${O}${A}${D}=\\angle ${B}${A}${C}=${a}^\\circ$이고 $\\angle ${A}${O}${D}=90^\\circ$이므로 $y=90-${a}=${y}$이다. 따라서 $x+y=${s}+${y}=${s + y}$이다.`
          };
        } else {
          const ch = H.choices(R, `$x=${s}$, $y=${y}$`, [
            `$x=${s}$, $y=${a}$`,
            `$x=${2 * s}$, $y=${y}$`,
            `$x=${s}$, $y=${180 - 2 * a}$`,
            `$x=${y}$, $y=${s}$`
          ]);
          return {
            question: `다음 그림과 같은 마름모 $${A}${B}${C}${D}$에서 두 대각선의 교점을 $${O}$라 하자. $\\angle ${B}${A}${C}=${a}^\\circ$, $\\angle ${A}${D}${B}=y^\\circ$, $\\overline{${B}${C}}=${s}$ cm, $\\overline{${C}${D}}=x$ cm일 때, $x$, $y$의 값을 각각 구하세요.`,
            figure: fig,
            choices: ch.choices,
            answer: ch.answer,
            solution: `마름모의 네 변의 길이는 모두 같으므로 $x=${s}$이다. 또한 마름모의 두 대각선은 수직으로 만나고 내각을 이등분하므로 $\\angle ${O}${A}${D}=${a}^\\circ$, $y=90-${a}=${y}$이다.`
          };
        }
      } else if (v === 3) {

        const corrects = [
          `두 대각선은 서로 다른 것을 수직이등분한다.`,
          `$\\angle ${A}${O}${B}=90^\\circ$이다.`,
          `$\\overline{${A}${B}}=\\overline{${B}${C}}=\\overline{${C}${D}}=\\overline{${D}${A}}$이다.`,
          `$\\angle ${B}${A}${C}=\\angle ${D}${A}${C}$이다.`,
          `$\\triangle ${A}${B}${O}$와 $\\triangle ${A}${D}${O}$는 서로 합동이다.`
        ];
        const wrongs = [
          `두 대각선의 길이가 항상 같다.`,
          `$\\overline{${A}${C}}=\\overline{${B}${D}}$이다.`,
          `$\\overline{${O}${A}}=\\overline{${O}${B}}$이다.`,
          `네 내각의 크기가 모두 $90^\\circ$이다.`,
          `$\\angle ${A}${B}${C}=\\angle ${B}${C}${D}$이다.`
        ];
        const correct = R.pick(corrects);
        const ch = H.choices(R, correct, R.sample(wrongs, 4));
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              [O]: { type: 'origin', x: 0, y: 0 },
              [A]: { type: 'origin', x: 0, y: 6 },
              [C]: { type: 'origin', x: 0, y: -6 },
              [B]: { type: 'origin', x: -4.5, y: 0 },
              [D]: { type: 'origin', x: 4.5, y: 0 }
            },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            pointLabels: [A, B, C, D, O]
          }
        };
        return {
          question: `다음 그림의 사각형 $${A}${B}${C}${D}$가 마름모이고 두 대각선의 교점이 $${O}$일 때, 항상 옳은 것을 고르세요.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `마름모는 네 변의 길이가 모두 같고 두 대각선이 서로 다른 것을 수직이등분한다. 따라서 항상 옳은 것은 '${correct}'이다.`
        };
      } else {

        const s = R.int(5, 20);
        const p = R.int(1, 3);
        const x = R.int(3, 12);
        const q = s - p * x;
        const expr = p === 1 && q === 0 ? 'x' : H.poly([[p, 'x'], [q, '']]);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              [O]: { type: 'origin', x: 0, y: 0 },
              [A]: { type: 'origin', x: 0, y: 4.5 },
              [C]: { type: 'origin', x: 0, y: -4.5 },
              [B]: { type: 'origin', x: -6, y: 0 },
              [D]: { type: 'origin', x: 6, y: 0 }
            },
            segments: [[A, B], [B, C], [C, D], [D, A]],
            dims: [
              { from: A, to: B, label: s + ' cm', side: 'left', bulge: 16 },
              { from: A, to: D, label: (p === 1 && q === 0 ? 'x' : `(${expr})`) + ' cm', side: 'right', bulge: 16 }
            ],
            pointLabels: [A, B, C, D]
          }
        };
        return {
          question: `다음 그림에서 사각형 $${A}${B}${C}${D}$가 마름모이고 $\\overline{${A}${B}}=${s}$ cm, $\\overline{${A}${D}}=${p === 1 && q === 0 ? 'x' : `\\left(${expr}\\right)`}$ cm일 때, $x$의 값을 구하세요.`,
          figure: fig,
          answer: x,
          solution: `마름모는 네 변의 길이가 모두 같은 사각형이므로 $\\overline{${A}${D}}=\\overline{${A}${B}}$에서 $${expr}=${s}$, $x=${x}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'm2quada14',
    gen(R) {
      const [A, B, C, D] = ['A', 'B', 'C', 'D'];
      const v = R.int(0, 1);

      const halfC = R.int(48, 67);
      const c = halfC * 2;






































      const ans = halfC;
      if (v === 0) {

        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              O: { type: 'origin', x: 0, y: 0 },
              [A]: { type: 'origin', x: 0, y: 4.5 },
              [C]: { type: 'origin', x: 0, y: -4.5 },
              [B]: { type: 'origin', x: -6.5, y: 0 },
              [D]: { type: 'origin', x: 6.5, y: 0 },
              E: { type: 'perpFoot', from: A, to: [C, D] },
              F: { type: 'intersect', l1: [A, 'E'], l2: [B, D] }
            },
            segments: [[A, B], [B, C], [C, D], [D, A], [B, D], [A, 'E']],
            rightAngles: [{ vertex: 'E', p1: A, p2: D }],
            angles: [
              { vertex: C, p1: D, p2: B, label: c + '°', radius: 20 },
              { vertex: 'F', p1: A, p2: B, radius: 18 }
            ],
            pointLabels: [A, B, C, D, 'E', 'F']
          }
        };
        return {
          question: `다음 그림과 같이 마름모 $ABCD$의 꼭짓점 $A$에서 $\\overline{CD}$에 내린 수선의 발을 $E$라 하고 $\\overline{AE}$와 $\\overline{BD}$의 교점을 $F$라 하자. $\\angle BCD=${c}^\\circ$일 때, $\\angle AFB$의 크기를 구하세요. (단, 단위는 쓰지 마세요.)`,
          figure: fig,
          answer: ans,
          solution: `마름모에서 $\\overline{BC}=\\overline{DC}$이므로 삼각형 $BCD$는 이등변삼각형이고 $\\angle BDC=\\frac{1}{2}\\times\\left(180^\\circ-${c}^\\circ\\right)=${90 - halfC}^\\circ$이다. 직각삼각형 $FED$에서 $\\angle DFE=90^\\circ-${90 - halfC}^\\circ=${ans}^\\circ$이므로 맞꼭지각인 $\\angle AFB=\\angle DFE=${ans}^\\circ$이다.`
        };
      } else {

        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              O: { type: 'origin', x: 0, y: 0 },
              [A]: { type: 'origin', x: 0, y: 4.5 },
              [C]: { type: 'origin', x: 0, y: -4.5 },
              [B]: { type: 'origin', x: -6.5, y: 0 },
              [D]: { type: 'origin', x: 6.5, y: 0 },
              E: { type: 'perpFoot', from: A, to: [B, C] },
              F: { type: 'intersect', l1: [A, 'E'], l2: [B, D] }
            },
            segments: [[A, B], [B, C], [C, D], [D, A], [B, D], [A, 'E']],
            rightAngles: [{ vertex: 'E', p1: A, p2: B }],
            angles: [
              { vertex: C, p1: D, p2: B, label: c + '°', radius: 20 },
              { vertex: 'F', p1: D, p2: A, radius: 18 }
            ],
            pointLabels: [A, B, C, D, 'E', 'F']
          }
        };
        return {
          question: `다음 그림과 같이 $\\angle C=${c}^\\circ$인 마름모 $ABCD$의 꼭짓점 $A$에서 $\\overline{BC}$에 내린 수선의 발을 $E$라 하고, $\\overline{AE}$와 $\\overline{BD}$의 교점을 $F$라 하자. 이때 $\\angle AFD$의 크기를 구하세요. (단, 단위는 쓰지 마세요.)`,
          figure: fig,
          answer: ans,
          solution: `마름모에서 $\\overline{BC}=\\overline{DC}$이므로 $\\angle CBD=\\frac{1}{2}\\times\\left(180^\\circ-${c}^\\circ\\right)=${90 - halfC}^\\circ$이다. 직각삼각형 $FBE$에서 $\\angle BFE=90^\\circ-${90 - halfC}^\\circ=${ans}^\\circ$이므로 맞꼭지각인 $\\angle AFD=\\angle BFE=${ans}^\\circ$이다.`
        };
      }
    }
  });


  T.push({
    id: 'm2quada15',
    gen(R) {
      const [A, B, C, D] = R.pick(QNAMES);
      const O = 'O';
      const v = R.int(0, 3);
      if (v === 0) {

        const sub = R.int(0, 1);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              Q: { type: 'quad', p1: A, p2: B, p3: C, p4: D, kind: 'rhombus', ab: 8, angleB: 75 }
            },
            segments: [[A, B], [B, C], [C, D], [D, A]],
            ticks: [
              { from: A, to: B, count: 1 },
              { from: B, to: C, count: 1 }
            ],
            pointLabels: [A, B, C, D]
          }
        };
        if (sub === 0) {
          const ch = H.choices(R, `(가) $\\overline{${C}${D}}$, (나) $\\overline{${D}${A}}$, (다) 마름모`, [
            `(가) $\\overline{${D}${A}}$, (나) $\\overline{${C}${D}}$, (다) 마름모`,
            `(가) $\\overline{${C}${D}}$, (나) $\\overline{${D}${A}}$, (다) 직사각형`,
            `(가) $\\overline{${B}${C}}$, (나) $\\overline{${D}${A}}$, (다) 마름모`,
            `(가) $\\overline{${D}${A}}$, (나) $\\overline{${C}${D}}$, (다) 직사각형`
          ]);
          return {
            question: `다음은 '이웃하는 두 변의 길이가 같은 평행사변형은 마름모이다.'를 설명하는 과정입니다. (가)$\\sim$(다)에 알맞은 것을 고르세요.\n$\\overline{${A}${B}}=\\overline{${B}${C}}$인 평행사변형 $${A}${B}${C}${D}$에서 두 쌍의 대변의 길이가 각각 같으므로\n$\\overline{${A}${B}}=$ (가), $\\overline{${B}${C}}=$ (나)\n또, $\\overline{${A}${B}}=\\overline{${B}${C}}$이므로 $\\overline{${A}${B}}=\\overline{${B}${C}}=\\overline{${C}${D}}=\\overline{${D}${A}}$\n따라서 사각형 $${A}${B}${C}${D}$는 (다)이다.`,
            figure: fig,
            choices: ch.choices,
            answer: ch.answer,
            solution: `평행사변형은 두 쌍의 대변의 길이가 각각 같으므로 $\\overline{${A}${B}}=\\overline{${C}${D}}$, $\\overline{${B}${C}}=\\overline{${D}${A}}$이다. 이때 이웃하는 두 변 $\\overline{${A}${B}}$와 $\\overline{${B}${C}}$의 길이가 같으면 네 변의 길이가 모두 같아지므로 마름모이다.`
          };
        } else {
          const ch = H.choices(R, `(가) $\\overline{${A}${D}}$, (나) $\\overline{${A}${B}}$, (다) 마름모`, [
            `(가) $\\overline{${A}${B}}$, (나) $\\overline{${A}${D}}$, (다) 마름모`,
            `(가) $\\overline{${A}${D}}$, (나) $\\overline{${A}${B}}$, (다) 직사각형`,
            `(가) $\\overline{${A}${C}}$, (나) $\\overline{${B}${D}}$, (다) 마름모`,
            `(가) $\\overline{${A}${B}}$, (나) $\\overline{${A}${D}}$, (다) 정사각형`
          ]);
          return {
            question: `다음은 이웃하는 두 변의 길이가 같은 평행사변형은 마름모임을 설명하는 과정입니다. (가)$\\sim$(다)에 알맞은 것을 고르세요.\n$\\overline{${B}${C}}=\\overline{${C}${D}}$인 평행사변형 $${A}${B}${C}${D}$에서\n$\\overline{${B}${C}}=$ (가), $\\overline{${C}${D}}=$ (나)\n그러므로 $\\overline{${A}${B}}=\\overline{${B}${C}}=\\overline{${C}${D}}=\\overline{${D}${A}}$\n따라서 사각형 $${A}${B}${C}${D}$는 (다)이다.`,
            figure: fig,
            choices: ch.choices,
            answer: ch.answer,
            solution: `평행사변형의 대변의 길이는 각각 같으므로 $\\overline{${B}${C}}=\\overline{${A}${D}}$, $\\overline{${C}${D}}=\\overline{${A}${B}}$이다. 따라서 네 변의 길이가 모두 같으므로 마름모이다.`
          };
        }
      } else if (v === 1) {

        const ch = H.choices(R, `(가) $\\overline{${A}${O}}$, (나) $\\text{SAS}$, (다) $\\overline{${A}${B}}$, (라) $\\overline{${A}${B}}$, (마) $\\overline{${A}${D}}$`, [
          `(가) $\\overline{${A}${O}}$, (나) $\\text{ASA}$, (다) $\\overline{${A}${B}}$, (라) $\\overline{${A}${B}}$, (마) $\\overline{${A}${D}}$`,
          `(가) $\\overline{${B}${D}}$, (나) $\\text{SAS}$, (다) $\\overline{${A}${B}}$, (라) $\\overline{${A}${D}}$, (마) $\\overline{${A}${B}}$`,
          `(가) $\\overline{${A}${O}}$, (나) $\\text{SSS}$, (다) $\\overline{${B}${C}}$, (라) $\\overline{${A}${B}}$, (마) $\\overline{${A}${D}}$`,
          `(가) $\\overline{${A}${O}}$, (나) $\\text{SAS}$, (다) $\\overline{${A}${B}}$, (라) $\\overline{${A}${D}}$, (마) $\\overline{${A}${B}}$`
        ]);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              Q: { type: 'quad', p1: A, p2: B, p3: C, p4: D, kind: 'rhombus', ab: 8, angleB: 74 },
              [O]: { type: 'intersect', l1: [A, C], l2: [B, D] }
            },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            rightAngles: [{ vertex: O, p1: A, p2: B }],
            pointLabels: [A, B, C, D, O]
          }
        };
        return {
          question: `다음은 두 대각선이 수직으로 만나는 평행사변형은 마름모임을 설명하는 과정입니다. (가)$\\sim$(마)에 알맞은 것을 고르세요.\n두 대각선이 수직으로 만나는 평행사변형 $${A}${B}${C}${D}$의 두 대각선의 교점을 $${O}$라 하자.\n$\\triangle ${A}${B}${O}$와 $\\triangle ${A}${D}${O}$에서 (가)는 공통, $\\angle ${A}${O}${B}=\\angle ${A}${O}${D}=90^\\circ$, $\\overline{${O}${B}}=\\overline{${O}${D}}$이므로 $\\triangle ${A}${B}${O}$와 $\\triangle ${A}${D}${O}$는 서로 합동((나) 합동)이다.\n그러므로 (다) $=\\overline{${A}${D}}$ $\\cdots$ ㉠\n사각형 $${A}${B}${C}${D}$는 평행사변형이므로 (라) $=\\overline{${D}${C}}$, (마) $=\\overline{${B}${C}}$ $\\cdots$ ㉡\n㉠, ㉡에서 $\\overline{${A}${B}}=\\overline{${B}${C}}=\\overline{${C}${D}}=\\overline{${D}${A}}$이므로 사각형 $${A}${B}${C}${D}$는 마름모이다.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\triangle ${A}${B}${O}$와 $\\triangle ${A}${D}${O}$에서 $\\overline{${A}${O}}$는 공통이고 두 변의 길이와 그 끼인각의 크기가 같으므로 $\\text{SAS}$ 합동이다. 따라서 $\\overline{${A}${B}}=\\overline{${A}${D}}$이고, 평행사변형의 대변의 길이가 같으므로 $\\overline{${A}${B}}=\\overline{${D}${C}}$, $\\overline{${A}${D}}=\\overline{${B}${C}}$에서 네 변의 길이가 모두 같다.`
        };
      } else if (v === 2) {

        const askNot = R.int(0, 1);
        const rhomConds = [
          `$\\overline{${A}${B}}=\\overline{${B}${C}}$`,
          `$\\overline{${B}${C}}=\\overline{${C}${D}}$`,
          `$\\overline{${C}${D}}=\\overline{${D}${A}}$`,
          `$\\overline{${D}${A}}=\\overline{${A}${B}}$`,
          `$\\angle ${A}${O}${B}=90^\\circ$`,
          `$\\angle ${B}${O}${C}=90^\\circ$`,
          `$\\angle ${B}${A}${C}=\\angle ${D}${A}${C}$`,
          `$\\angle ${A}${B}${D}=\\angle ${C}${B}${D}$`
        ];
        const nonRhomConds = [
          `$\\overline{${A}${C}}=\\overline{${B}${D}}$`,
          `$\\overline{${O}${A}}=\\overline{${O}${B}}$`,
          `$\\overline{${O}${B}}=\\overline{${O}${C}}$`,
          `$\\angle ${A}=90^\\circ$`,
          `$\\angle ${B}=90^\\circ$`,
          `$\\angle ${A}=\\angle ${B}$`,
          `$\\overline{${A}${B}}=\\overline{${C}${D}}$`,
          `$\\overline{${A}${D}}=\\overline{${B}${C}}$`
        ];
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              Q: { type: 'quad', p1: A, p2: B, p3: C, p4: D, kind: 'parallelogram', ab: 7, bc: 10, angleB: 72 },
              [O]: { type: 'intersect', l1: [A, C], l2: [B, D] }
            },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            pointLabels: [A, B, C, D, O]
          }
        };
        if (askNot === 0) {
          const correct = R.pick(rhomConds);
          const wrongs = R.sample(nonRhomConds, 4);
          const ch = H.choices(R, correct, wrongs);
          return {
            question: `다음 그림과 같은 평행사변형 $${A}${B}${C}${D}$에서 두 대각선의 교점을 $${O}$라 할 때, 이 평행사변형이 마름모가 되기 위한 조건을 고르세요.`,
            figure: fig,
            choices: ch.choices,
            answer: ch.answer,
            solution: `평행사변형에서 이웃하는 두 변의 길이가 같거나 두 대각선이 서로 수직으로 만나면 마름모가 된다. 따라서 마름모가 되기 위한 조건은 ${correct}이다.`
          };
        } else {
          const correct = R.pick(nonRhomConds);
          const wrongs = R.sample(rhomConds, 4);
          const ch = H.choices(R, correct, wrongs);
          return {
            question: `다음 그림과 같은 평행사변형 $${A}${B}${C}${D}$에서 두 대각선의 교점을 $${O}$라 할 때, 이 평행사변형이 마름모가 되기 위한 조건이 아닌 것을 고르세요.`,
            figure: fig,
            choices: ch.choices,
            answer: ch.answer,
            solution: `평행사변형에서 이웃하는 두 변의 길이가 같거나 두 대각선이 수직으로 만나면 마름모가 된다. ${correct}${H.josa(correct, '은는')} 마름모가 되기 위한 조건이 아니다.`
          };
        }
      } else {

        const x = R.int(3, 11);
        const p = R.int(2, 4), q = R.int(1, 7);
        const side = p * x - q;
        const deg = R.int(35, 65);
        const y = 90 - deg;
        const exprAB = H.poly([[p, 'x'], [-q, '']]);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              Q: { type: 'quad', p1: A, p2: B, p3: C, p4: D, kind: 'rhombus', ab: 8, angleB: 74 },
              [O]: { type: 'intersect', l1: [A, C], l2: [B, D] }
            },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            angles: [
              { vertex: A, p1: B, p2: C, label: deg + '°', radius: 22 },
              { vertex: B, p1: O, p2: A, label: 'y°', radius: 22 }
            ],
            dims: [
              { from: A, to: B, label: `(${exprAB}) cm`, side: 'left', bulge: 16 },
              { from: B, to: C, label: side + ' cm', side: 'bottom', bulge: 16 }
            ],
            pointLabels: [A, B, C, D, O]
          }
        };
        return {
          question: `다음 그림과 같은 평행사변형 $${A}${B}${C}${D}$에서 두 대각선의 교점을 $${O}$라 하자. $\\overline{${A}${B}}=\\left(${exprAB}\\right)$ cm, $\\overline{${B}${C}}=${side}$ cm, $\\angle ${B}${A}${O}=${deg}^\\circ$, $\\angle ${A}${B}${O}=y^\\circ$일 때, 이 평행사변형이 마름모가 되도록 하는 $x$, $y$에 대하여 $x+y$의 값을 구하세요.`,
          figure: fig,
          answer: x + y,
          solution: `평행사변형이 마름모가 되려면 이웃하는 두 변의 길이가 같아야 하므로 $${exprAB}=${side}$에서 $x=${x}$이다. 또한 두 대각선이 직교해야 하므로 $\\angle ${A}${O}${B}=90^\\circ$에서 $y=90-${deg}=${y}$이다. 따라서 $x+y=${x}+${y}=${x + y}$이다.`
        };
      }
    }
  });

  return {
    unit: 'm2_quad',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2quada14"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const P = (v) => ({ type: 'xy', x: +v[0].toFixed(3), y: +v[1].toFixed(3) });
  const QNAMES = [
    ['A', 'B', 'C', 'D'],
    ['P', 'Q', 'R', 'S'],
    ['E', 'F', 'G', 'H'],
    ['K', 'L', 'M', 'N'],
    ['D', 'A', 'B', 'C'],
    ['B', 'C', 'D', 'A']
  ];
  const CNAMES = ['O', 'M', 'I', 'J', 'T', 'V'];


  ;


  T.push({
    id: 'm2quadb7602',
    gen(R) {
      const [A, B, C, D] = R.pick(QNAMES);
      const O = R.pick(CNAMES);
      const mode = R.int(0, 5);
      const s = 10;

      if (mode === 0) {

        const len = R.int(4, 25);
        const a = R.int(1, 3);
        const b = a === 1 ? 0 : R.int(-5, 5);
        const ans = len;
        const val = a * ans + b;
        const expr = H.poly([[a, 'x'], [b, '']]);
        const isCond = R.int(0, 1) === 1;
        const pB = [0, 0], pC = [s, 0], pD = [s, s], pA = [0, s];
        const sidePick = R.int(0, 1);
        const dims = sidePick === 0
          ? [{ from: A, to: B, label: val + ' cm', side: 'left', bulge: 18 }, { from: B, to: C, label: expr + ' cm', side: 'bottom', bulge: 18 }]
          : [{ from: A, to: D, label: expr + ' cm', side: 'top', bulge: 18 }, { from: C, to: D, label: val + ' cm', side: 'right', bulge: 18 }];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA), [B]: P(pB), [C]: P(pC), [D]: P(pD) },
            segments: [[A, B], [B, C], [C, D], [D, A]],
            dims,
            pointLabels: [A, B, C, D],
            shade: false
          }
        };
        const question = isCond
          ? `다음 그림의 직사각형 $${A}${B}${C}${D}$가 정사각형이 되도록 하는 $x$의 값을 구하세요.`
          : `다음 그림과 같은 정사각형 $${A}${B}${C}${D}$에서 $x$의 값을 구하세요.`;
        const solution = isCond
          ? `직사각형이 정사각형이 되려면 이웃하는 두 변의 길이가 같아야 하므로 $${expr}=${val}$에서 $x=${ans}$이다.`
          : `정사각형의 네 변의 길이는 모두 같으므로 $${expr}=${val}$에서 $x=${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      } else if (mode === 1) {

        const a = R.pick([1, 2, 3, 5]);
        const ans = R.int(15, 90 / a + 10);
        const b = 90 - a * ans;
        const expr = H.poly([[a, 'x'], [b, '']]);
        const isCond = R.int(0, 1) === 1;
        const pB = [0, 0], pC = [s, 0], pD = [s, s], pA = [0, s], pO = [s / 2, s / 2];
        const angPos = R.pick([[B, C], [C, D], [D, A], [A, B]]);
        const lbl = a === 1 && b === 0 ? 'x°' : '(' + expr + ')°';
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA), [B]: P(pB), [C]: P(pC), [D]: P(pD), [O]: P(pO) },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            angles: [{ vertex: O, p1: angPos[0], p2: angPos[1], label: lbl, radius: 18 }],
            pointLabels: [A, B, C, D, O],
            shade: false
          }
        };
        const question = isCond
          ? `다음 그림의 직사각형 $${A}${B}${C}${D}$가 정사각형이 되도록 하는 $x$의 값을 구하세요. (단, 점 $${O}$는 두 대각선의 교점입니다.)`
          : `다음 그림에서 사각형 $${A}${B}${C}${D}$가 정사각형일 때, $x$의 값을 구하세요. (단, 점 $${O}$는 두 대각선의 교점입니다.)`;
        const solution = isCond
          ? `직사각형이 정사각형이 되려면 두 대각선이 직교해야 하므로 $${expr}=90$에서 $x=${ans}$이다.`
          : `정사각형의 두 대각선은 서로 수직으로 만나므로 $${expr}=90$에서 $x=${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      } else if (mode === 2) {

        const half = R.int(4, 18);
        const full = half * 2;
        const ans = half;
        const pO = [0, 0], pA = [0, 6], pC = [0, -6], pB = [-6, 0], pD = [6, 0];
        const figure = {
          tool: 'drawGeometryP38A',
          input: {
            points: { [O]: P(pO), [A]: P(pA), [B]: P(pB), [C]: P(pC), [D]: P(pD) },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            dims: [
              { from: B, to: D, label: full + ' cm', side: 'top', bulge: 26 },
              { from: O, to: C, label: 'x cm', side: 'left', bulge: 14 }
            ],
            pointLabels: [
              { point: A, dx: 0, dy: -14 },
              { point: B, dx: -14, dy: 2 },
              { point: C, dx: 0, dy: 16 },
              { point: D, dx: 14, dy: 2 },
              { point: O, dx: 10, dy: 10 }
            ],
            shade: false
          }
        };
        const question = `다음 그림의 마름모 $${A}${B}${C}${D}$가 정사각형이 되도록 하는 $x$의 값을 구하세요. (단, 점 $${O}$는 두 대각선의 교점입니다.)`;
        const solution = `마름모가 정사각형이 되려면 두 대각선의 길이가 같아야 하고, 두 대각선은 서로를 이등분하므로 $x=\\frac{${full}}{2}=${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      } else if (mode === 3) {

        const half = R.int(4, 22);
        const ans = half;
        const pO = [0, 0], pA = [0, 6], pC = [0, -6], pB = [-6, 0], pD = [6, 0];
        const figure = {
          tool: 'drawGeometryP38A',
          input: {
            points: { [O]: P(pO), [A]: P(pA), [B]: P(pB), [C]: P(pC), [D]: P(pD) },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            dims: [
              { from: B, to: O, label: 'x cm', side: 'top', bulge: 14 },
              { from: A, to: O, label: half + ' cm', side: 'right', bulge: 14 }
            ],
            pointLabels: [
              { point: A, dx: 0, dy: -14 },
              { point: B, dx: -14, dy: 2 },
              { point: C, dx: 0, dy: 16 },
              { point: D, dx: 14, dy: 2 },
              { point: O, dx: -10, dy: 12 }
            ],
            shade: false
          }
        };
        const question = `다음 그림의 마름모 $${A}${B}${C}${D}$가 정사각형이 되도록 하는 $x$의 값을 구하세요. (단, 점 $${O}$는 두 대각선의 교점입니다.)`;
        const solution = `마름모가 정사각형이 되려면 두 대각선의 길이가 같아야 하므로 $\\overline{${B}${O}}=\\overline{${A}${O}}$에서 $x=${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      } else if (mode === 4) {

        const full = R.int(8, 30);
        const ans = full;
        const pO = [0, 0], pA = [0, 6], pC = [0, -6], pB = [-6, 0], pD = [6, 0];
        const figure = {
          tool: 'drawGeometryP38A',
          input: {
            points: { [O]: P(pO), [A]: P(pA), [B]: P(pB), [C]: P(pC), [D]: P(pD) },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            dims: [
              { from: B, to: D, label: full + ' cm', side: 'top', bulge: 26 },
              { from: A, to: C, label: 'x cm', side: 'left', bulge: 26 }
            ],
            pointLabels: [
              { point: A, dx: 0, dy: -14 },
              { point: B, dx: -14, dy: 2 },
              { point: C, dx: 0, dy: 16 },
              { point: D, dx: 14, dy: 2 },
              { point: O, dx: 10, dy: 10 }
            ],
            shade: false
          }
        };
        const question = `다음 그림의 마름모 $${A}${B}${C}${D}$가 정사각형이 되도록 하는 $x$의 값을 구하세요. (단, 점 $${O}$는 두 대각선의 교점입니다.)`;
        const solution = `마름모가 정사각형이 되려면 두 대각선의 길이가 같아야 하므로 $\\overline{${A}${C}}=\\overline{${B}${D}}$에서 $x=${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      } else {

        const a = R.pick([1, 2, 3]);
        const ans = R.int(20, 90 / a + 10);
        const b = 90 - a * ans;
        const expr = H.poly([[a, 'x'], [b, '']]);
        const lbl = a === 1 && b === 0 ? 'x°' : '(' + expr + ')°';
        const pO = [0, 0], pA = [0, 6], pC = [0, -6], pB = [-6, 0], pD = [6, 0];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA), [B]: P(pB), [C]: P(pC), [D]: P(pD) },
            segments: [[A, B], [B, C], [C, D], [D, A]],
            angles: [{ vertex: B, p1: C, p2: A, label: lbl, radius: 18 }],
            pointLabels: [A, B, C, D],
            shade: false
          }
        };
        const question = `다음 그림의 마름모 $${A}${B}${C}${D}$가 정사각형이 되도록 하는 $x$의 값을 구하세요.`;
        const solution = `마름모가 정사각형이 되려면 한 내각의 크기가 $90^\\circ$이어야 하므로 $${expr}=90$에서 $x=${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      }
    }
  });


  T.push({
    id: 'm2quadb7603',
    gen(R) {
      const [A, B, C, D] = R.pick(QNAMES);
      const [E, F, G] = R.pick([['E', 'F', 'G'], ['E', 'F', 'P'], ['M', 'N', 'P'], ['U', 'V', 'W']]);
      const mode = R.int(0, 3);
      const s = 10;
      const pB = [0, 0], pC = [s, 0], pD = [s, s], pA = [0, s];

      if (mode === 0) {

        const t = R.int(3, 6);
        const pE = [s - t, 0], pF = [s, s - t];


        const denom = s * s + t * t;
        const gx = s * (s * s - s * t + t * t) / denom;
        const gy = s * (s * s - t * (s - t)) / denom;



        const yG = s * t * s / denom + s * (s - t) * s / denom;

        const xExact = (s * s * s) / denom;
        const yExact = s - (t * s * s) / denom;
        const pG = [xExact, yExact];

        const subMode = R.int(0, 1);
        const angDAF = R.int(18, 36);
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA), [B]: P(pB), [C]: P(pC), [D]: P(pD), [E]: P(pE), [F]: P(pF), [G]: P(pG) },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, F], [D, E]],
            ticks: [{ from: E, to: C, count: 1 }, { from: F, to: D, count: 1 }],
            angles: subMode === 1 ? [{ vertex: A, p1: F, p2: D, label: angDAF + '°', radius: 22 }] : [],
            pointLabels: [A, B, C, D, E, F, { point: G, dx: -10, dy: 8 }],
            shade: false
          }
        };
        if (subMode === 0) {
          const question = `다음 그림과 같은 정사각형 $${A}${B}${C}${D}$의 변 $${B}${C}$, $${C}${D}$ 위에 $\\overline{${E}${C}}=\\overline{${F}${D}}$가 되도록 점 $${E}$, $${F}$를 잡고 $\\overline{${A}${F}}$와 $\\overline{${D}${E}}$의 교점을 $${G}$라 할 때, $\\angle ${D}${G}${A}$의 크기는 몇 도인지 구하세요.`;
          const solution = `$\\overline{${E}${C}}=\\overline{${F}${D}}$이므로 $\\overline{${D}${C}}-\\overline{${F}${D}}=\\overline{${B}${C}}-\\overline{${E}${C}}$에서 $\\overline{${C}${F}}=\\overline{${B}${E}}$가 되어 $\\triangle ${A}${D}${F} \\equiv \\triangle ${D}${C}${E}$ (SAS 합동)이다. 따라서 $\\angle ${D}${A}${F}=\\angle ${C}${D}${E}$이므로 $\\angle ${D}${G}${A}=180^\\circ-(\\angle ${G}${A}${D}+\\angle ${A}${D}${G})=180^\\circ-(\\angle ${C}${D}${E}+\\angle ${A}${D}${G})=90^\\circ$이다.`;
          return { question, figure, answer: 90, solution };
        } else {
          const ans = 90 - angDAF;
          const question = `다음 그림과 같은 정사각형 $${A}${B}${C}${D}$의 변 $${B}${C}$, $${C}${D}$ 위에 $\\overline{${E}${C}}=\\overline{${F}${D}}$가 되도록 점 $${E}$, $${F}$를 잡고 $\\overline{${A}${F}}$와 $\\overline{${D}${E}}$의 교점을 $${G}$라 하자. $\\angle ${D}${A}${F}=${angDAF}^\\circ$일 때, $\\angle ${D}${E}${C}$의 크기는 몇 도인지 구하세요.`;
          const solution = `$\\triangle ${A}${D}${F} \\equiv \\triangle ${D}${C}${E}$ (SAS 합동)이므로 $\\angle ${C}${D}${E}=\\angle ${D}${A}${F}=${angDAF}^\\circ$이다. 직각삼각형 $${D}${C}${E}$에서 $\\angle ${D}${E}${C}=90^\\circ-${angDAF}^\\circ=${ans}^\\circ$이다.`;
          return { question, figure, answer: ans, solution };
        }
      } else if (mode === 1) {

        const ans = R.int(15, 38);
        const angCEG = 90 + ans;
        const t = 4;
        const pE = [t, 0], pF = [s, t];


        const denom = s * s + t * t;
        const xG = (s * t * s) / denom;
        const yG = (t * t * s) / denom;
        const pG = [xG, yG];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA), [B]: P(pB), [C]: P(pC), [D]: P(pD), [E]: P(pE), [F]: P(pF), [G]: P(pG) },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, E], [B, F]],
            ticks: [{ from: B, to: E, count: 2 }, { from: C, to: F, count: 2 }],
            angles: [{ vertex: E, p1: C, p2: A, label: angCEG + '°', radius: 16 }],
            pointLabels: [A, B, C, D, E, F, { point: G, dx: -6, dy: -12 }],
            shade: false
          }
        };
        const question = `다음 그림과 같이 정사각형 $${A}${B}${C}${D}$의 변 $${B}${C}$와 변 $${C}${D}$ 위에 $\\overline{${B}${E}}=\\overline{${C}${F}}$가 되도록 점 $${E}$, $${F}$를 잡고 $\\overline{${A}${E}}$와 $\\overline{${B}${F}}$의 교점을 $${G}$라 하자. $\\angle ${C}${E}${G}=${angCEG}^\\circ$일 때, $\\angle ${C}${B}${F}$의 크기는 몇 도인지 구하세요.`;
        const solution = `직각삼각형 $${A}${B}${E}$에서 $\\angle ${A}${E}${B}=180^\\circ-${angCEG}^\\circ=${180 - angCEG}^\\circ$이므로 $\\angle ${B}${A}${E}=90^\\circ-${180 - angCEG}^\\circ=${ans}^\\circ$이다. 이때 $\\triangle ${A}${B}${E} \\equiv \\triangle ${B}${C}${F}$ (SAS 합동)이므로 $\\angle ${C}${B}${F}=\\angle ${B}${A}${E}=${ans}^\\circ$이다.`;
        return { question, figure, answer: ans, solution };
      } else if (mode === 2) {

        const ans = R.int(16, 40);
        const angGEC = 90 + ans;
        const t = 4.5;
        const pE = [t, 0], pF = [s, t];
        const denom = s * s + t * t;
        const pG = [(s * t * s) / denom, (t * t * s) / denom];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA), [B]: P(pB), [C]: P(pC), [D]: P(pD), [E]: P(pE), [F]: P(pF), [G]: P(pG) },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, E], [B, F]],
            ticks: [{ from: B, to: E, count: 1 }, { from: C, to: F, count: 1 }],
            angles: [{ vertex: E, p1: C, p2: A, label: angGEC + '°', radius: 16 }],
            pointLabels: [A, B, C, D, E, F, { point: G, dx: -6, dy: -12 }],
            shade: false
          }
        };
        const question = `다음 그림과 같은 정사각형 $${A}${B}${C}${D}$에서 $\\overline{${B}${E}}=\\overline{${C}${F}}$이고 $\\overline{${A}${E}}$와 $\\overline{${B}${F}}$의 교점을 $${G}$라 하자. $\\angle ${G}${E}${C}=${angGEC}^\\circ$일 때, $\\angle ${G}${B}${E}$의 크기는 몇 도인지 구하세요.`;
        const solution = `$\\angle ${A}${E}${B}=180^\\circ-${angGEC}^\\circ=${180 - angGEC}^\\circ$이므로 $\\triangle ${A}${B}${E}$에서 $\\angle ${B}${A}${E}=90^\\circ-${180 - angGEC}^\\circ=${ans}^\\circ$이다. $\\triangle ${A}${B}${E} \\equiv \\triangle ${B}${C}${F}$ (SAS 합동)이므로 $\\angle ${G}${B}${E}=\\angle ${B}${A}${E}=${ans}^\\circ$이다.`;
        return { question, figure, answer: ans, solution };
      } else {

        const angCBE = R.int(12, 35);
        const ans = 45 + angCBE;
        const pE = [6.8, 3.2];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA), [B]: P(pB), [C]: P(pC), [D]: P(pD), [E]: P(pE) },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, E], [D, E]],
            angles: [{ vertex: B, p1: C, p2: E, label: angCBE + '°', radius: 24 }],
            pointLabels: [A, B, C, D, { point: E, dx: -4, dy: 14 }],
            shade: false
          }
        };
        const question = `다음 그림과 같은 정사각형 $${A}${B}${C}${D}$에서 대각선 $${A}${C}$ 위에 $\\angle ${C}${B}${E}=${angCBE}^\\circ$가 되도록 점 $${E}$를 잡을 때, $\\angle ${A}${E}${D}$의 크기는 몇 도인지 구하세요.`;
        const solution = `$\\triangle ${A}${B}${E}$와 $\\triangle ${A}${D}${E}$에서 $\\overline{${A}${B}}=\\overline{${A}${D}}$, $\\overline{${A}${E}}$는 공통, $\\angle ${B}${A}${E}=\\angle ${D}${A}${E}=45^\\circ$이므로 $\\triangle ${A}${B}${E} \\equiv \\triangle ${A}${D}${E}$ (SAS 합동)이다. 이때 $\\angle ${A}${B}${E}=90^\\circ-${angCBE}^\\circ=${90 - angCBE}^\\circ$이므로 $\\angle ${A}${E}${D}=\\angle ${A}${E}${B}=180^\\circ-(45^\\circ+${90 - angCBE}^\\circ)=${ans}^\\circ$이다.`;
        return { question, figure, answer: ans, solution };
      }
    }
  });


  ;


  ;


  T.push({
    id: 'm2quadb7606',
    gen(R) {
      const [A, B, C, D] = R.pick(QNAMES);
      const E = R.pick(['E', 'H', 'M', 'K'].filter((x) => ![A, B, C, D].includes(x)));
      const ad = R.int(3, 15);
      const ab = R.int(3, 15);
      const bc = ad + ab;
      const mode = R.int(0, 3);


      const sc = 12 / bc;
      const wTop = ad * sc, wSide = ab * sc;
      const rad = 60 * Math.PI / 180;
      const pB = [0, 0], pC = [12, 0];
      const pA = [wSide * Math.cos(rad), wSide * Math.sin(rad)];
      const pD = [pA[0] + wTop, pA[1]];

      if (mode === 0) {

        const useC = R.int(0, 1) === 1;
        const angObj = useC
          ? { vertex: C, p1: D, p2: B, label: '60°', radius: 20 }
          : { vertex: B, p1: C, p2: A, label: '60°', radius: 20 };
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA), [B]: P(pB), [C]: P(pC), [D]: P(pD) },
            segments: [[A, B], [B, C], [C, D], [D, A]],
            angles: [angObj],
            dims: [
              { from: A, to: D, label: ad + ' cm', side: 'top', bulge: 16 },
              { from: A, to: B, label: ab + ' cm', side: 'left', bulge: 16 }
            ],
            pointLabels: [A, B, C, D],
            shade: false
          }
        };
        const givenAng = useC ? `\\angle ${C}=60^\\circ` : `\\angle ${B}=60^\\circ`;
        const question = `다음 그림과 같이 $\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$인 등변사다리꼴 $${A}${B}${C}${D}$에서 $\\overline{${A}${B}}=${ab}$ cm, $\\overline{${A}${D}}=${ad}$ cm, $${givenAng}$일 때, $\\overline{${B}${C}}$의 길이는 몇 cm인지 구하세요.`;
        const solution = `점 $${D}$에서 $\\overline{${A}${B}}$에 평행한 직선을 그어 $\\overline{${B}${C}}$와 만나는 점을 $${E}$라 하면 사각형 $${A}${B}${E}${D}$는 평행사변형이므로 $\\overline{${B}${E}}=\\overline{${A}${D}}=${ad}$ cm이고, $\\triangle ${D}${E}${C}$는 한 변의 길이가 $${ab}$ cm인 정삼각형이므로 $\\overline{${E}${C}}=${ab}$ cm이다. 따라서 $\\overline{${B}${C}}=\\overline{${B}${E}}+\\overline{${E}${C}}=${ad}+${ab}=${bc}$ (cm)이다.`;
        return { question, figure, answer: bc, solution };
      } else if (mode === 1) {

        const useD = R.int(0, 1) === 1;
        const angObj = useD
          ? { vertex: D, p1: A, p2: C, label: '120°', radius: 18 }
          : { vertex: A, p1: B, p2: D, label: '120°', radius: 18 };
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA), [B]: P(pB), [C]: P(pC), [D]: P(pD) },
            segments: [[A, B], [B, C], [C, D], [D, A]],
            angles: [angObj],
            dims: [
              { from: A, to: D, label: ad + ' cm', side: 'top', bulge: 16 },
              { from: A, to: B, label: ab + ' cm', side: 'left', bulge: 16 }
            ],
            pointLabels: [A, B, C, D],
            shade: false
          }
        };
        const givenAng = useD ? `\\angle ${D}=120^\\circ` : `\\angle ${A}=120^\\circ`;
        const question = `다음 그림과 같이 $\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$인 등변사다리꼴 $${A}${B}${C}${D}$에서 $\\overline{${A}${D}}=${ad}$ cm, $\\overline{${A}${B}}=${ab}$ cm, $${givenAng}$일 때, $\\overline{${B}${C}}$의 길이는 몇 cm인지 구하세요.`;
        const solution = `$\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$이므로 $\\angle ${B}=\\angle ${C}=180^\\circ-120^\\circ=60^\\circ$이다. 점 $${D}$에서 $\\overline{${A}${B}}$에 평행한 선분을 그어 $\\overline{${B}${C}}$와 만나는 점을 $${E}$라 하면 $\\overline{${B}${E}}=\\overline{${A}${D}}=${ad}$ cm이고 $\\triangle ${D}${E}${C}$는 정삼각형이므로 $\\overline{${E}${C}}=\\overline{${A}${B}}=${ab}$ cm이다. 따라서 $\\overline{${B}${C}}=${ad}+${ab}=${bc}$ (cm)이다.`;
        return { question, figure, answer: bc, solution };
      } else if (mode === 2) {

        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA), [B]: P(pB), [C]: P(pC), [D]: P(pD) },
            segments: [[A, B], [B, C], [C, D], [D, A]],
            angles: [{ vertex: B, p1: C, p2: A, label: '60°', radius: 20 }],
            dims: [
              { from: A, to: D, label: ad + ' cm', side: 'top', bulge: 16 },
              { from: B, to: C, label: bc + ' cm', side: 'bottom', bulge: 18 }
            ],
            pointLabels: [A, B, C, D],
            shade: false
          }
        };
        const question = `다음 그림과 같이 $\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$인 등변사다리꼴 $${A}${B}${C}${D}$에서 $\\overline{${A}${D}}=${ad}$ cm, $\\overline{${B}${C}}=${bc}$ cm, $\\angle ${B}=60^\\circ$일 때, $\\overline{${A}${B}}$의 길이는 몇 cm인지 구하세요.`;
        const solution = `점 $${D}$에서 $\\overline{${A}${B}}$에 평행한 직선을 그어 $\\overline{${B}${C}}$와 만나는 점을 $${E}$라 하면 사각형 $${A}${B}${E}${D}$는 평행사변형이므로 $\\overline{${B}${E}}=\\overline{${A}${D}}=${ad}$ cm이다. 이때 $\\triangle ${D}${E}${C}$는 정삼각형이므로 $\\overline{${A}${B}}=\\overline{${D}${C}}=\\overline{${E}${C}}=${bc}-${ad}=${ab}$ (cm)이다.`;
        return { question, figure, answer: ab, solution };
      } else {

        const perim = ad + bc + 2 * ab;
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA), [B]: P(pB), [C]: P(pC), [D]: P(pD) },
            segments: [[A, B], [B, C], [C, D], [D, A]],
            angles: [{ vertex: A, p1: B, p2: D, label: '120°', radius: 18 }],
            dims: [
              { from: A, to: D, label: ad + ' cm', side: 'top', bulge: 16 },
              { from: A, to: B, label: ab + ' cm', side: 'left', bulge: 16 }
            ],
            pointLabels: [A, B, C, D],
            shade: false
          }
        };
        const question = `다음 그림과 같이 $\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$인 등변사다리꼴 $${A}${B}${C}${D}$에서 $\\overline{${A}${D}}=${ad}$ cm, $\\overline{${A}${B}}=${ab}$ cm, $\\angle ${A}=120^\\circ$일 때, 사각형 $${A}${B}${C}${D}$의 둘레의 길이는 몇 cm인지 구하세요.`;
        const solution = `$\\angle ${B}=\\angle ${C}=60^\\circ$이므로 점 $${D}$에서 $\\overline{${A}${B}}$에 평행한 선분을 그으면 $\\overline{${B}${C}}=${ad}+${ab}=${bc}$ (cm)이고 $\\overline{${D}${C}}=\\overline{${A}${B}}=${ab}$ cm이다. 따라서 등변사다리꼴 $${A}${B}${C}${D}$의 둘레의 길이는 $${ad}+${ab}+${bc}+${ab}=${perim}$ (cm)이다.`;
        return { question, figure, answer: perim, solution };
      }
    }
  });


  T.push({
    id: 'm2quadb7607',
    gen(R) {
      const [A, B, C, D] = R.pick(QNAMES);
      let E = R.pick(['E', 'H', 'F']);
      // 수선의 발 이름(E)과 풀이에서 새로 쓰는 이름(F2)이 꼭짓점 이름과 겹치지 않게
      const FREE = ['E', 'H', 'F', 'G', 'K', 'M', 'N', 'T'].filter(x => ![A, B, C, D].includes(x));
      if ([A, B, C, D].includes(E)) E = FREE[0];
      const F2 = FREE.find(x => x !== E);
      const ad = R.int(4, 16);
      const be = R.int(2, 9);
      const bc = ad + 2 * be;
      const mode = R.int(0, 2);

      const sc = 12 / bc;
      const xA = be * sc, xD = (be + ad) * sc, h = 6.5;
      const pB = [0, 0], pC = [12, 0], pA = [xA, h], pD = [xD, h];

      if (mode === 0) {

        const pE = [xA, 0];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA), [B]: P(pB), [C]: P(pC), [D]: P(pD), [E]: P(pE) },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, E]],
            rightAngles: [{ vertex: E, p1: A, p2: C }],
            dims: [
              { from: A, to: D, label: ad + ' cm', side: 'top', bulge: 16 },
              { from: B, to: C, label: bc + ' cm', side: 'bottom', bulge: 20 }
            ],
            pointLabels: [A, B, C, D, { point: E, dx: 0, dy: 14 }],
            shade: false
          }
        };
        const question = `다음 그림과 같이 $\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$인 등변사다리꼴 $${A}${B}${C}${D}$의 꼭짓점 $${A}$에서 $\\overline{${B}${C}}$에 내린 수선의 발을 $${E}$라 하자. $\\overline{${A}${D}}=${ad}$ cm, $\\overline{${B}${C}}=${bc}$ cm일 때, $\\overline{${B}${E}}$의 길이는 몇 cm인지 구하세요.`;
        const solution = `꼭짓점 $${D}$에서 $\\overline{${B}${C}}$에 내린 수선의 발을 $${F2}$라 하면 $\\triangle ${A}${B}${E} \\equiv \\triangle ${D}${C}${F2}$ (RHA 합동)이므로 $\\overline{${B}${E}}=\\frac{1}{2}\\left(\\overline{${B}${C}}-\\overline{${A}${D}}\\right)=\\frac{1}{2}\\times(${bc}-${ad})=${be}$ (cm)이다.`;
        return { question, figure, answer: be, solution };
      } else if (mode === 1) {

        const pE = [xA, 0];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA), [B]: P(pB), [C]: P(pC), [D]: P(pD), [E]: P(pE) },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, E]],
            rightAngles: [{ vertex: E, p1: A, p2: C }],
            dims: [
              { from: A, to: D, label: ad + ' cm', side: 'top', bulge: 16 },
              { from: B, to: E, label: be + ' cm', side: 'bottom', bulge: 14 }
            ],
            pointLabels: [A, B, C, D, { point: E, dx: 4, dy: 14 }],
            shade: false
          }
        };
        const question = `다음 그림과 같이 $\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$인 등변사다리꼴 $${A}${B}${C}${D}$의 꼭짓점 $${A}$에서 $\\overline{${B}${C}}$에 내린 수선의 발을 $${E}$라 하자. $\\overline{${A}${D}}=${ad}$ cm, $\\overline{${B}${E}}=${be}$ cm일 때, $\\overline{${B}${C}}$의 길이는 몇 cm인지 구하세요.`;
        const solution = `꼭짓점 $${D}$에서 $\\overline{${B}${C}}$에 내린 수선의 발을 $${F2}$라 하면 $\\triangle ${A}${B}${E} \\equiv \\triangle ${D}${C}${F2}$ (RHA 합동)이므로 $\\overline{${F2}${C}}=\\overline{${B}${E}}=${be}$ cm이고 $\\overline{${E}${F2}}=\\overline{${A}${D}}=${ad}$ cm이다. 따라서 $\\overline{${B}${C}}=${be}+${ad}+${be}=${bc}$ (cm)이다.`;
        return { question, figure, answer: bc, solution };
      } else {

        const pE = [xD, 0];
        const askBE = R.int(0, 1) === 1;
        const ans = askBE ? ad + be : bc;
        const targetSeg = askBE ? `\\overline{${B}${E}}` : `\\overline{${B}${C}}`;
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA), [B]: P(pB), [C]: P(pC), [D]: P(pD), [E]: P(pE) },
            segments: [[A, B], [B, C], [C, D], [D, A], [D, E]],
            rightAngles: [{ vertex: E, p1: D, p2: B }],
            dims: [
              { from: A, to: D, label: ad + ' cm', side: 'top', bulge: 16 },
              { from: E, to: C, label: be + ' cm', side: 'bottom', bulge: 14 }
            ],
            pointLabels: [A, B, C, D, { point: E, dx: -4, dy: 14 }],
            shade: false
          }
        };
        const question = `다음 그림과 같이 $\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$인 등변사다리꼴 $${A}${B}${C}${D}$의 꼭짓점 $${D}$에서 $\\overline{${B}${C}}$에 내린 수선의 발을 $${E}$라 하자. $\\overline{${A}${D}}=${ad}$ cm, $\\overline{${E}${C}}=${be}$ cm일 때, $${targetSeg}$의 길이는 몇 cm인지 구하세요.`;
        const solution = askBE
          ? `꼭짓점 $${A}$에서 $\\overline{${B}${C}}$에 내린 수선의 발을 $${F2}$라 하면 $\\overline{${B}${F2}}=\\overline{${E}${C}}=${be}$ cm이고 $\\overline{${F2}${E}}=\\overline{${A}${D}}=${ad}$ cm이므로 $\\overline{${B}${E}}=${be}+${ad}=${ans}$ (cm)이다.`
          : `꼭짓점 $${A}$에서 $\\overline{${B}${C}}$에 내린 수선의 발을 $${F2}$라 하면 $\\overline{${B}${F2}}=\\overline{${E}${C}}=${be}$ cm이고 $\\overline{${F2}${E}}=\\overline{${A}${D}}=${ad}$ cm이므로 $\\overline{${B}${C}}=${be}+${ad}+${be}=${bc}$ (cm)이다.`;
        return { question, figure, answer: ans, solution };
      }
    }
  });


  ;

  return {
    unit: 'm2_quad',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2quadb7602","m2quadb7603","m2quadb7606","m2quadb7607"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const V4 = [
    ['A', 'B', 'C', 'D'], ['E', 'F', 'G', 'H'], ['P', 'Q', 'R', 'S'],
    ['K', 'L', 'M', 'N'], ['U', 'V', 'W', 'Z']
  ];
  const QUADS = ['평행사변형', '직사각형', '마름모', '정사각형', '등변사다리꼴'];


  T.push({
    id: 'm2quadb11301',
    gen(R) {
      const mode = R.int(0, 3);
      const [A, B, C, D] = R.pick(V4);
      const O = 'O';
      if (mode === 0) {
        const sub = R.int(0, 2);
        const ang = R.pick([65, 70, 75]);
        const t = ang * Math.PI / 180;
        const pB = [0, 0], pC = [9, 0], pA = [6 * Math.cos(t), 6 * Math.sin(t)], pD = [pA[0] + 9, pA[1]];
        const pO = [(pA[0] + pC[0]) / 2, (pA[1] + pC[1]) / 2];
        const pts = { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [O]: P(pO[0], pO[1]) };
        let cond, ans, sol;
        const corner = R.pick([
          `\\angle ${A}${O}${B}=90^\\circ`,
          `\\angle ${B}${O}${C}=90^\\circ`,
          `\\angle ${C}${O}${D}=90^\\circ`,
          `\\angle ${A}${O}${D}=90^\\circ`,
          `\\overline{${A}${C}} \\perp \\overline{${B}${D}}`
        ]);
        const eqSide = R.pick([
          `\\overline{${A}${B}}=\\overline{${B}${C}}`,
          `\\overline{${B}${C}}=\\overline{${C}${D}}`,
          `\\overline{${C}${D}}=\\overline{${D}${A}}`,
          `\\overline{${D}${A}}=\\overline{${A}${B}}`
        ]);
        const rAng = R.pick([`\\angle ${A}=90^\\circ`, `\\angle ${B}=90^\\circ`, `\\angle ${C}=90^\\circ`, `\\angle ${D}=90^\\circ`]);
        const eqDiag = R.pick([`\\overline{${A}${C}}=\\overline{${B}${D}}`, `\\overline{${O}${A}}=\\overline{${O}${B}}`, `\\overline{${O}${B}}=\\overline{${O}${C}}`]);
        if (sub === 0) {
          cond = R.pick([corner, eqSide]);
          ans = '마름모';
          sol = `평행사변형에서 두 대각선이 수직으로 만나거나 이웃하는 두 변의 길이가 같으면 마름모이다.`;
        } else if (sub === 1) {
          cond = R.pick([rAng, eqDiag]);
          ans = '직사각형';
          sol = `평행사변형에서 한 내각이 직각이거나 두 대각선의 길이가 같으면 직사각형이다.`;
        } else {
          const c1 = R.pick([rAng, eqDiag]);
          const c2 = R.pick([corner, eqSide]);
          cond = `${c1},\\quad ${c2}`;
          ans = '정사각형';
          sol = `평행사변형이 직사각형이 되는 조건과 마름모가 되는 조건을 모두 만족하므로 정사각형이다.`;
        }
        const segs = [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]];
        const figure = { tool: 'drawGeometryP36A', input: { points: pts, segments: segs, pointLabels: [A, B, C, D, O], shade: false } };
        const ch = H.choices(R, ans, QUADS.filter(x => x !== ans));
        return {
          question: `다음 그림과 같은 평행사변형 $${A}${B}${C}${D}$가 조건 ${H.m(cond, '을를')} 만족할 때, 사각형 $${A}${B}${C}${D}$는 어떤 사각형이 되는지 고르세요. (단, 점 $${O}$는 두 대각선의 교점이다.)`,
          figure, choices: ch.choices, answer: ch.answer, solution: sol
        };
      }
      if (mode === 1) {
        const sub = R.int(0, 3);
        let cond, ans, sol;
        if (sub === 0) {
          const p = R.pick([
            `\\overline{${A}${B}} \\parallel \\overline{${C}${D}},\\quad \\overline{${A}${B}}=\\overline{${C}${D}},\\quad \\overline{${A}${B}}=\\overline{${B}${C}},\\quad \\angle ${C}=90^\\circ`,
            `\\overline{${A}${D}} \\parallel \\overline{${B}${C}},\\quad \\overline{${A}${D}}=\\overline{${B}${C}},\\quad \\overline{${A}${B}}=\\overline{${A}${D}},\\quad \\angle ${B}=90^\\circ`,
            `\\overline{${A}${B}} \\parallel \\overline{${C}${D}},\\quad \\overline{${A}${B}}=\\overline{${C}${D}},\\quad \\overline{${A}${C}}=\\overline{${B}${D}},\\quad \\overline{${A}${C}} \\perp \\overline{${B}${D}}`
          ]);
          cond = p; ans = '정사각형';
          sol = `한 쌍의 대변이 평행하고 그 길이가 같으므로 평행사변형이고, 직사각형과 마름모의 조건을 모두 만족하므로 정사각형이다.`;
        } else if (sub === 1) {
          const p = R.pick([
            `\\overline{${A}${D}} \\parallel \\overline{${B}${C}},\\quad \\overline{${A}${D}}=\\overline{${B}${C}},\\quad \\overline{${A}${C}} \\perp \\overline{${B}${D}}`,
            `\\overline{${A}${B}} \\parallel \\overline{${C}${D}},\\quad \\overline{${A}${B}}=\\overline{${C}${D}},\\quad \\overline{${A}${B}}=\\overline{${B}${C}}`,
            `\\overline{${A}${D}} \\parallel \\overline{${B}${C}},\\quad \\overline{${A}${B}} \\parallel \\overline{${C}${D}},\\quad \\overline{${A}${C}} \\perp \\overline{${B}${D}}`
          ]);
          cond = p; ans = '마름모';
          sol = `평행사변형에서 두 대각선이 직교하거나 이웃하는 두 변의 길이가 같으므로 마름모이다.`;
        } else if (sub === 2) {
          const p = R.pick([
            `\\overline{${A}${D}} \\parallel \\overline{${B}${C}},\\quad \\overline{${A}${D}}=\\overline{${B}${C}},\\quad \\overline{${A}${C}}=\\overline{${B}${D}}`,
            `\\overline{${A}${B}} \\parallel \\overline{${C}${D}},\\quad \\overline{${A}${B}}=\\overline{${C}${D}},\\quad \\angle ${A}=90^\\circ`,
            `\\overline{${A}${D}} \\parallel \\overline{${B}${C}},\\quad \\overline{${A}${B}} \\parallel \\overline{${C}${D}},\\quad \\overline{${A}${C}}=\\overline{${B}${D}}`
          ]);
          cond = p; ans = '직사각형';
          sol = `평행사변형에서 두 대각선의 길이가 같거나 한 내각이 직각이므로 직사각형이다.`;
        } else {
          const p = R.pick([
            `\\overline{${A}${D}} \\parallel \\overline{${B}${C}},\\quad \\overline{${A}${D}}=\\overline{${B}${C}}`,
            `\\overline{${A}${B}} \\parallel \\overline{${C}${D}},\\quad \\overline{${A}${B}}=\\overline{${C}${D}}`,
            `\\angle ${A}=\\angle ${C},\\quad \\angle ${B}=\\angle ${D}`
          ]);
          cond = p; ans = '평행사변형';
          sol = `한 쌍의 대변이 평행하고 그 길이가 같거나 두 쌍의 대각의 크기가 각각 같으므로 평행사변형이다.`;
        }
        const ch = H.choices(R, ans, QUADS.filter(x => x !== ans));
        return {
          question: `다음 조건을 모두 만족시키는 사각형 $${A}${B}${C}${D}$는 어떤 사각형인지 가장 정확한 이름을 고르세요.\n$${cond}$`,
          choices: ch.choices, answer: ch.answer, solution: sol
        };
      }
      const T_POOL = [
        '정사각형은 직사각형이다.',
        '정사각형은 마름모이다.',
        '정사각형은 평행사변형이다.',
        '직사각형은 평행사변형이다.',
        '마름모는 평행사변형이다.',
        '등변사다리꼴은 사다리꼴이다.',
        '평행사변형은 사다리꼴이다.',
        '두 대각선이 서로 수직인 직사각형은 정사각형이다.',
        '두 대각선의 길이가 같은 마름모는 정사각형이다.',
        '이웃하는 두 변의 길이가 같은 직사각형은 정사각형이다.',
        '한 내각의 크기가 $90^\\circ$인 마름모는 정사각형이다.',
        '두 대각선의 길이가 같은 평행사변형은 직사각형이다.',
        '두 대각선이 직교하는 평행사변형은 마름모이다.'
      ];
      const F_POOL = [
        '평행사변형은 마름모이다.',
        '평행사변형은 직사각형이다.',
        '직사각형은 정사각형이다.',
        '마름모는 정사각형이다.',
        '등변사다리꼴은 직사각형이다.',
        '등변사다리꼴은 평행사변형이다.',
        '사다리꼴은 평행사변형이다.',
        '직사각형은 마름모이다.',
        '마름모는 직사각형이다.',
        '두 대각선이 서로 수직인 사각형은 모두 마름모이다.',
        '두 대각선의 길이가 같은 사각형은 모두 직사각형이다.',
        '두 대각선의 길이가 같은 사다리꼴은 모두 직사각형이다.',
        '한 내각이 직각인 사다리꼴은 직사각형이다.'
      ];
      if (mode === 2) {
        const cor = R.pick(T_POOL);
        const wrs = R.sample(F_POOL, 4);
        const ch = H.choices(R, cor, wrs);
        return {
          question: `여러 가지 사각형 사이의 관계에 대한 다음 설명 중 옳은 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `옳은 설명은 「${cor}」이다.`
        };
      }
      const cor = R.pick(F_POOL);
      const wrs = R.sample(T_POOL, 4);
      const ch = H.choices(R, cor, wrs);
      return {
        question: `여러 가지 사각형 사이의 관계에 대한 다음 설명 중 옳지 않은 것을 고르세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `「${cor}」은 항상 성립하지 않으므로 옳지 않다.`
      };
    }
  });


  T.push({
    id: 'm2quadb11302',
    gen(R) {
      const [A, B, C, D] = R.pick([['A', 'B', 'C', 'D'], ['E', 'F', 'G', 'H']]);
      const [P1, Q1, R1, S1] = R.pick([['P', 'Q', 'R', 'S'], ['K', 'L', 'M', 'N']]);
      const cases = [
        { src: '일반 사각형', cond: '', dst: '평행사변형', kind: 'general', why: '삼각형의 두 변의 중점을 연결한 선분의 성질에 의하여 마주 보는 두 쌍의 대변이 각각 평행하므로 평행사변형이다.' },
        { src: '평행사변형', cond: '', dst: '평행사변형', kind: 'para', why: '평행사변형의 네 변의 중점을 연결하면 마주 보는 대변의 길이가 각각 같으므로 평행사변형이다.' },
        { src: '직사각형', cond: '', dst: '마름모', kind: 'rect', why: '직사각형은 두 대각선의 길이가 같으므로 각 변의 중점을 연결하여 만든 사각형은 네 변의 길이가 모두 같은 마름모이다.' },
        { src: '마름모', cond: '', dst: '직사각형', kind: 'rhom', why: '마름모는 두 대각선이 서로 수직이므로 각 변의 중점을 연결하여 만든 사각형은 네 내각이 모두 직각인 직사각형이다.' },
        { src: '정사각형', cond: '', dst: '정사각형', kind: 'sq', why: '정사각형은 두 대각선의 길이가 같고 서로 수직이므로 각 변의 중점을 연결하여 만든 사각형은 정사각형이다.' },
        { src: '등변사다리꼴', cond: '', dst: '마름모', kind: 'iso', why: '등변사다리꼴은 두 대각선의 길이가 같으므로 각 변의 중점을 연결하여 만든 사각형은 네 변의 길이가 같은 마름모이다.' },
        { src: '직사각형', cond: '두 대각선이 서로 수직일 때, ', dst: '정사각형', kind: 'sq', why: '두 대각선이 서로 수직인 직사각형은 정사각형이므로 각 변의 중점을 연결하여 만든 사각형은 정사각형이다.' },
        { src: '마름모', cond: '두 대각선의 길이가 서로 같을 때, ', dst: '정사각형', kind: 'sq', why: '두 대각선의 길이가 같은 마름모는 정사각형이므로 각 변의 중점을 연결하여 만든 사각형은 정사각형이다.' },
        { src: '평행사변형', cond: '두 대각선의 길이가 서로 같을 때, ', dst: '마름모', kind: 'rect', why: '두 대각선의 길이가 같은 평행사변형은 직사각형이므로 각 변의 중점을 연결하여 만든 사각형은 마름모이다.' },
        { src: '평행사변형', cond: '두 대각선이 서로 수직일 때, ', dst: '직사각형', kind: 'rhom', why: '두 대각선이 서로 수직인 평행사변형은 마름모이므로 각 변의 중점을 연결하여 만든 사각형은 직사각형이다.' }
      ];
      const item = R.pick(cases);
      const withFig = R.int(0, 1) === 0 && !item.cond;
      const ch = H.choices(R, item.dst, QUADS.filter(x => x !== item.dst));
      if (!withFig) {
        const qText = item.cond
          ? `${item.src} $${A}${B}${C}${D}$의 ${item.cond}사각형 $${A}${B}${C}${D}$의 각 변의 중점을 연결하여 만든 사각형은 어떤 사각형인지 가장 정확한 이름을 고르세요.`
          : `${item.src} $${A}${B}${C}${D}$의 각 변의 중점을 연결하여 만든 사각형 $${P1}${Q1}${R1}${S1}$는 어떤 사각형인지 가장 정확한 이름을 고르세요.`;
        return { question: qText, choices: ch.choices, answer: ch.answer, solution: item.why };
      }
      let pA, pB, pC, pD;
      const w = R.int(8, 11), h = R.int(6, 8);
      if (item.kind === 'rect') {
        pB = [0, 0]; pC = [w, 0]; pD = [w, h]; pA = [0, h];
      } else if (item.kind === 'sq') {
        pB = [0, 0]; pC = [8, 0]; pD = [8, 8]; pA = [0, 8];
      } else if (item.kind === 'rhom') {
        pA = [5, 8]; pB = [0, 4]; pC = [5, 0]; pD = [10, 4];
      } else if (item.kind === 'iso') {
        pB = [0, 0]; pC = [10, 0]; pD = [8, 6]; pA = [2, 6];
      } else if (item.kind === 'para') {
        pB = [0, 0]; pC = [9, 0]; pD = [11.5, 6]; pA = [2.5, 6];
      } else {
        pB = [0, 0]; pC = [10, 0]; pD = [8.5, 6.5]; pA = [1.5, 5.5];
      }
      const pP = [(pA[0] + pB[0]) / 2, (pA[1] + pB[1]) / 2];
      const pQ = [(pB[0] + pC[0]) / 2, (pB[1] + pC[1]) / 2];
      const pR = [(pC[0] + pD[0]) / 2, (pC[1] + pD[1]) / 2];
      const pS = [(pD[0] + pA[0]) / 2, (pD[1] + pA[1]) / 2];
      const pts = {
        [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]),
        [P1]: P(pP[0], pP[1]), [Q1]: P(pQ[0], pQ[1]), [R1]: P(pR[0], pR[1]), [S1]: P(pS[0], pS[1])
      };
      const figure = {
        tool: 'drawGeometryP36A',
        input: {
          points: pts,
          shades: [{ points: [P1, Q1, R1, S1], fill: '#d9d9d9' }],
          segments: [[A, B], [B, C], [C, D], [D, A], [P1, Q1], [Q1, R1], [R1, S1], [S1, P1]],
          pointLabels: [A, B, C, D, P1, Q1, R1, S1]
        }
      };
      return {
        question: `다음 그림과 같은 ${item.src} $${A}${B}${C}${D}$에서 각 변의 중점을 각각 $${P1}$, $${Q1}$, $${R1}$, $${S1}$라 할 때, 사각형 $${P1}${Q1}${R1}${S1}$는 어떤 사각형인지 가장 정확한 이름을 고르세요.`,
        figure, choices: ch.choices, answer: ch.answer, solution: item.why
      };
    }
  });


  T.push({
    id: 'm2quadb11303',
    gen(R) {
      const mode = R.int(0, 4);
      const [A, B, C, D, E] = R.pick([
        ['A', 'B', 'C', 'D', 'E'],
        ['P', 'Q', 'R', 'S', 'T']
      ]);
      if (mode === 0) {

        const askArea = R.int(0, 1) === 0;
        const pB = [1.5, 0], pC = [8.5, 0], pA = [2.2, 6], pD = [8.2, 6];
        const pts = {
          L1: P(0, 6), L2: P(10, 6), M1: P(0, 0), M2: P(10, 0),
          [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1])
        };
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: pts,
            segments: [['L1', 'L2'], ['M1', 'M2'], [A, B], [A, C], [D, B], [D, C]],
            parallels: [{ from: 'L1', to: 'L2', count: 1 }, { from: 'M1', to: 'M2', count: 1 }],
            pointLabels: [A, B, C, D], shade: false
          }
        };
        if (!askArea) {
          const pairs = [
            [`\\triangle ${A}${B}${D}`, `\\triangle ${A}${C}${D}`, `\\overline{${A}${D}}`],
            [`\\triangle ${A}${B}${C}`, `\\triangle ${D}${B}${C}`, `\\overline{${B}${C}}`]
          ];
          const [g, ans, base] = R.pick(pairs);
          const wrs = [`\\triangle ${A}${B}${C}`, `\\triangle ${D}${B}${C}`, `\\triangle ${A}${B}${D}`, `\\triangle ${A}${C}${D}`, `\\triangle ${A}${B}O`, `\\triangle ${D}${C}O`].filter(x => x !== ans && x !== g);
          const ch = H.choices(R, `$${ans}$`, [...wrs.map(x => `$${x}$`), `$\\triangle ${B}${A}O$`, `$\\triangle ${C}${D}O$`]);
          return {
            question: `다음 그림에서 $\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$일 때, ${H.m(g, '과와')} 넓이가 같은 삼각형을 고르세요.`,
            figure, choices: ch.choices, answer: ch.answer,
            solution: `$\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$이므로 밑변 ${H.m(base, '을를')} 공통으로 하는 $${g}$와 $${ans}$의 넓이가 같다.`
          };
        }
        const s = R.int(12, 48);
        const [g, ask, base] = R.pick([
          [`\\triangle ${A}${B}${C}`, `\\triangle ${D}${B}${C}`, `\\overline{${B}${C}}`],
          [`\\triangle ${D}${B}${C}`, `\\triangle ${A}${B}${C}`, `\\overline{${B}${C}}`],
          [`\\triangle ${A}${B}${D}`, `\\triangle ${A}${C}${D}`, `\\overline{${A}${D}}`]
        ]);
        return {
          question: `다음 그림에서 $\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$이고 $${g}$의 넓이가 $${s}$ $\\text{cm}^2$일 때, $${ask}$의 넓이를 구하세요. (단위는 생략하고 숫자만 쓰세요.)`,
          figure, answer: s,
          solution: `$\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$이므로 밑변 ${H.m(base, '을를')} 공통으로 하는 두 삼각형의 넓이가 같다. 따라서 $${ask}=${s}$($\\text{cm}^2$)이다.`
        };
      }
      if (mode === 1) {

        const askArea = R.int(0, 1) === 0;
        const pB = [0, 0], pC = [5.5, 0], pE = [10, 0], pA = [3, 6.2], pD = [6.8, 7.6];
        const pts = { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [E]: P(pE[0], pE[1]) };
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: pts,
            shades: askArea ? [{ points: [A, B, E], fill: '#d9d9d9' }] : [],
            segments: [[A, B], [B, E], [A, D], [D, C], [A, C], [D, E], [A, E]],
            parallels: [{ from: A, to: C, count: 1 }, { from: D, to: E, count: 1 }],
            pointLabels: [A, B, C, D, E]
          }
        };
        if (!askArea) {
          const sub = R.int(0, 1);
          const g = sub === 0 ? `\\triangle ${A}${C}${E}` : `\\triangle ${A}${C}${D}`;
          const ans = sub === 0 ? `$\\triangle ${A}${C}${D}$` : `$\\triangle ${A}${C}${E}$`;
          const ch = H.choices(R, ans, [`$\\triangle ${A}${B}${C}$`, `$\\triangle ${A}${B}${E}$`, `$\\triangle ${A}${D}${E}$`, `$\\triangle ${D}${C}${E}$`, `$\\triangle ${B}${C}${D}$`]);
          return {
            question: `다음 그림에서 점 $${B}$, $${C}$, $${E}$가 한 직선 위에 있고 $\\overline{${A}${C}} \\parallel \\overline{${D}${E}}$일 때, ${H.m(g, '과와')} 넓이가 같은 도형을 고르세요.`,
            figure, choices: ch.choices, answer: ch.answer,
            solution: `$\\overline{${A}${C}} \\parallel \\overline{${D}${E}}$이므로 밑변 $\\overline{${A}${C}}$를 공통으로 하는 $\\triangle ${A}${C}${D}$와 $\\triangle ${A}${C}${E}$의 넓이가 같다.`
          };
        }
        const s = R.int(12, 45);
        return {
          question: `다음 그림에서 점 $${B}$, $${C}$, $${E}$가 한 직선 위에 있고 $\\overline{${A}${C}} \\parallel \\overline{${D}${E}}$이다. 사각형 $${A}${B}${C}${D}$의 넓이가 $${s}$ $\\text{cm}^2$일 때, $\\triangle ${A}${B}${E}$의 넓이를 구하세요. (단위는 생략하고 숫자만 쓰세요.)`,
          figure, answer: s,
          solution: `$\\overline{${A}${C}} \\parallel \\overline{${D}${E}}$이므로 $\\triangle ${A}${C}${D}=\\triangle ${A}${C}${E}$이다. 따라서 $\\triangle ${A}${B}${E}=\\triangle ${A}${B}${C}+\\triangle ${A}${C}${E}=\\triangle ${A}${B}${C}+\\triangle ${A}${C}${D}=${s}$($\\text{cm}^2$)이다.`
        };
      }
      if (mode === 2) {

        const s1 = R.int(10, 28), s2 = R.int(10, 28);
        const ans = s1 + s2;
        const pB = [0, 0], pC = [5.5, 0], pE = [10, 0], pA = [3, 6.2], pD = [6.8, 7.6];
        const pts = { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [E]: P(pE[0], pE[1]) };
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: pts,
            shades: [{ points: [A, B, C, D], fill: '#d9d9d9' }],
            segments: [[A, B], [B, E], [A, D], [D, C], [A, C], [D, E], [A, E]],
            parallels: [{ from: A, to: C, count: 1 }, { from: D, to: E, count: 1 }],
            pointLabels: [A, B, C, D, E]
          }
        };
        return {
          question: `다음 그림과 같이 점 $${B}$, $${C}$, $${E}$가 한 직선 위에 있고 $\\overline{${A}${C}} \\parallel \\overline{${D}${E}}$이다. $\\triangle ${A}${B}${C}=${s1}$ $\\text{cm}^2$, $\\triangle ${A}${C}${E}=${s2}$ $\\text{cm}^2$일 때, 사각형 $${A}${B}${C}${D}$의 넓이를 구하세요. (단위는 생략하고 숫자만 쓰세요.)`,
          figure, answer: ans,
          solution: `$\\overline{${A}${C}} \\parallel \\overline{${D}${E}}$이므로 $\\triangle ${A}${C}${D}=\\triangle ${A}${C}${E}=${s2}$($\\text{cm}^2$)이다. 따라서 사각형 $${A}${B}${C}${D}$의 넓이는 $\\triangle ${A}${B}${C}+\\triangle ${A}${C}${D}=${s1}+${s2}=${ans}$($\\text{cm}^2$)이다.`
        };
      }

      const h = R.int(4, 12) * 2;
      const bc = R.int(4, 10), ce = R.int(4, 10);
      const ans = h * (bc + ce) / 2;
      const pB = [0, 0], pC = [5, 0], pE = [10, 0], pA = [0, 5.5], pD = [2.5, 8.25];
      const pts = { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [E]: P(pE[0], pE[1]) };
      const figure = {
        tool: 'drawGeometryP36A',
        input: {
          points: pts,
          shades: [{ points: [A, B, C, D], fill: '#d9d9d9' }],
          segments: [[A, B], [B, E], [A, D], [D, C], [A, C], [D, E], [A, E]],
          rightAngles: [{ vertex: B, p1: A, p2: C }],
          parallels: [{ from: A, to: C, count: 1 }, { from: D, to: E, count: 1 }],
          dims: [
            { from: A, to: B, label: h + ' cm', side: 'left', bulge: 16 },
            { from: B, to: C, label: bc + ' cm', side: 'bottom', bulge: 15 },
            { from: C, to: E, label: ce + ' cm', side: 'bottom', bulge: 15 }
          ],
          pointLabels: [A, B, C, D, E]
        }
      };
      return {
        question: `다음 그림에서 점 $${B}$, $${C}$, $${E}$가 한 직선 위에 있고 $\\overline{${A}${B}} \\perp \\overline{${B}${E}}$, $\\overline{${A}${C}} \\parallel \\overline{${D}${E}}$이다. $\\overline{${A}${B}}=${h}$ cm, $\\overline{${B}${C}}=${bc}$ cm, $\\overline{${C}${E}}=${ce}$ cm일 때, 사각형 $${A}${B}${C}${D}$의 넓이를 구하세요. (단위는 생략하고 숫자만 쓰세요.)`,
        figure, answer: ans,
        solution: `$\\overline{${A}${C}} \\parallel \\overline{${D}${E}}$이므로 $\\triangle ${A}${C}${D}=\\triangle ${A}${C}${E}$이다. 따라서 사각형 $${A}${B}${C}${D}$의 넓이는 $\\triangle ${A}${B}${E}$의 넓이와 같으므로 $\\frac{1}{2} \\times ${h} \\times (${bc}+${ce})=${ans}$($\\text{cm}^2$)이다.`
      };
    }
  });


  ;


  ;


  ;


  T.push({
    id: 'm2quadb11307',
    gen(R) {
      const mode = R.int(0, 3);
      const [A, B, C, D] = R.pick([['A', 'B', 'C', 'D'], ['E', 'F', 'G', 'H']]);
      const O = 'O';
      const pB = [0, 0], pC = [9, 0], pA = [2, 6], pD = [6.8, 6];
      const d = (pA[0] - pC[0]) * (pB[1] - pD[1]) - (pA[1] - pC[1]) * (pB[0] - pD[0]);
      const t = ((pA[0] - pB[0]) * (pB[1] - pD[1]) - (pA[1] - pB[1]) * (pB[0] - pD[0])) / d;
      const pO = [pA[0] + t * (pC[0] - pA[0]), pA[1] + t * (pC[1] - pA[1])];
      const pts = { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [O]: P(pO[0], pO[1]) };
      if (mode === 0) {

        const pairs = [
          [`\\triangle ${A}${B}${C}`, `\\triangle ${D}${B}${C}`, `$\\overline{${B}${C}}$를 공통 밑변으로 하고 높이가 같으므로`],
          [`\\triangle ${D}${B}${C}`, `\\triangle ${A}${B}${C}`, `$\\overline{${B}${C}}$를 공통 밑변으로 하고 높이가 같으므로`],
          [`\\triangle ${A}${B}${D}`, `\\triangle ${A}${C}${D}`, `$\\overline{${A}${D}}$를 공통 밑변으로 하고 높이가 같으므로`],
          [`\\triangle ${O}${A}${B}`, `\\triangle ${O}${D}${C}`, `$\\triangle ${A}${B}${C}=\\triangle ${D}${B}${C}$에서 공통부분인 $\\triangle ${O}${B}${C}$를 빼면`]
        ];
        const [g, ans, why] = R.pick(pairs);
        const all = [`\\triangle ${A}${B}${C}`, `\\triangle ${D}${B}${C}`, `\\triangle ${A}${B}${D}`, `\\triangle ${A}${C}${D}`, `\\triangle ${O}${A}${B}`, `\\triangle ${O}${D}${C}`, `\\triangle ${O}${B}${C}`, `\\triangle ${O}${A}${D}`];
        const wrs = all.filter(x => x !== g && x !== ans).map(x => `$${x}$`);
        const ch = H.choices(R, `$${ans}$`, wrs);
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: pts,
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            parallels: [{ from: A, to: D, count: 1 }, { from: B, to: C, count: 1 }],
            pointLabels: [A, B, C, D, O], shade: false
          }
        };
        return {
          question: `다음 그림과 같이 $\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$인 사다리꼴 $${A}${B}${C}${D}$에 대하여 ${H.m(g, '과와')} 넓이가 같은 삼각형을 고르세요. (단, 점 $${O}$는 두 대각선의 교점이다.)`,
          figure, choices: ch.choices, answer: ch.answer,
          solution: `$\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$이므로 ${why} $${g}$와 $${ans}$의 넓이가 같다.`
        };
      }
      let m = R.int(1, 4), n = R.int(2, 5);
      const g = H.gcd(m, n); m /= g; n /= g;
      if (m >= n) n = m + R.int(1, 2);
      const k = R.int(2, 5);
      const sAOD = k * m * m, sAOB = k * m * n, sDOC = k * m * n, sOBC = k * n * n;
      const sABCD = k * (m + n) * (m + n);
      if (mode === 1) {

        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: pts,
            shades: [{ points: [O, A, B], fill: '#d9d9d9' }],
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            parallels: [{ from: A, to: D, count: 1 }, { from: B, to: C, count: 1 }],
            pointLabels: [A, B, C, D, O]
          }
        };
        return {
          question: `다음 그림과 같이 $\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$인 사다리꼴 $${A}${B}${C}${D}$에서 $\\overline{${A}${O}} : \\overline{${O}${C}} = ${m} : ${n}$이다. $\\triangle ${O}${B}${C}$의 넓이가 $${sOBC}$ $\\text{cm}^2$일 때, $\\triangle ${O}${A}${B}$의 넓이를 구하세요. (단, 점 $${O}$는 두 대각선의 교점이고, 단위는 생략하고 숫자만 쓰세요.)`,
          figure, answer: sAOB,
          solution: `$\\triangle ${O}${A}${B} : \\triangle ${O}${B}${C} = \\overline{${A}${O}} : \\overline{${O}${C}} = ${m} : ${n}$이므로 $\\triangle ${O}${A}${B} = \\frac{${m}}{${n}} \\times ${sOBC} = ${sAOB}$($\\text{cm}^2$)이다.`
        };
      }
      if (mode === 2) {

        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: pts,
            shades: [{ points: [O, B, C], fill: '#d9d9d9' }],
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            parallels: [{ from: A, to: D, count: 1 }, { from: B, to: C, count: 1 }],
            pointLabels: [A, B, C, D, O]
          }
        };
        return {
          question: `다음 그림과 같이 $\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$인 사다리꼴 $${A}${B}${C}${D}$에서 $\\overline{${A}${O}} : \\overline{${O}${C}} = ${m} : ${n}$이다. $\\triangle ${O}${A}${B}$의 넓이가 $${sAOB}$ $\\text{cm}^2$일 때, $\\triangle ${O}${B}${C}$의 넓이를 구하세요. (단, 점 $${O}$는 두 대각선의 교점이고, 단위는 생략하고 숫자만 쓰세요.)`,
          figure, answer: sOBC,
          solution: `$\\triangle ${O}${A}${B} : \\triangle ${O}${B}${C} = \\overline{${A}${O}} : \\overline{${O}${C}} = ${m} : ${n}$이므로 $\\triangle ${O}${B}${C} = \\frac{${n}}{${m}} \\times ${sAOB} = ${sOBC}$($\\text{cm}^2$)이다.`
        };
      }

      const figure = {
        tool: 'drawGeometryP36A',
        input: {
          points: pts,
          shades: [{ points: [A, B, C, D], fill: '#d9d9d9' }],
          segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
          parallels: [{ from: A, to: D, count: 1 }, { from: B, to: C, count: 1 }],
          pointLabels: [A, B, C, D, O]
        }
      };
      return {
        question: `다음 그림과 같이 $\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$인 사다리꼴 $${A}${B}${C}${D}$에서 $\\overline{${O}${D}} : \\overline{${O}${B}} = ${m} : ${n}$이고 $\\overline{${A}${O}} : \\overline{${O}${C}} = ${m} : ${n}$이다. $\\triangle ${O}${B}${C}$의 넓이가 $${sOBC}$ $\\text{cm}^2$일 때, 사각형 $${A}${B}${C}${D}$의 넓이를 구하세요. (단, 점 $${O}$는 두 대각선의 교점이고, 단위는 생략하고 숫자만 쓰세요.)`,
        figure, answer: sABCD,
        solution: `$\\overline{${O}${D}} : \\overline{${O}${B}} = ${m} : ${n}$이므로 $\\triangle ${O}${D}${C} = \\frac{${m}}{${n}} \\triangle ${O}${B}${C} = ${sDOC}$($\\text{cm}^2$)이고 $\\triangle ${O}${A}${B} = \\triangle ${O}${D}${C} = ${sAOB}$($\\text{cm}^2$)이다. 또 $\\overline{${O}${D}} : \\overline{${O}${B}} = ${m} : ${n}$에서 $\\triangle ${O}${A}${D} = \\frac{${m}}{${n}} \\triangle ${O}${A}${B} = ${sAOD}$($\\text{cm}^2$)이므로 사각형 $${A}${B}${C}${D}$의 넓이는 $${sAOD}+${sAOB}+${sDOC}+${sOBC}=${sABCD}$($\\text{cm}^2$)이다.`
      };
    }
  });

  return {
    unit: 'm2_quad',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2quadb11301","m2quadb11302","m2quadb11303","m2quadb11307"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const QNAMES = [
    ['A', 'B', 'C', 'D'],
    ['P', 'Q', 'R', 'S'],
    ['K', 'L', 'M', 'N'],
    ['W', 'X', 'Y', 'Z']
  ];
  const P = (x, y) => ({ type: 'xy', x: +Number(x).toFixed(3), y: +Number(y).toFixed(3) });
  const lerp = (p1, p2, t) => [p1[0] + (p2[0] - p1[0]) * t, p1[1] + (p2[1] - p1[1]) * t];
  function paraCoords(ab, bc, deg) {
    const rad = deg * Math.PI / 180;
    const B = [0, 0], C = [bc, 0];
    const A = [ab * Math.cos(rad), ab * Math.sin(rad)];
    const D = [A[0] + bc, A[1]];
    const O = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
    return { A, B, C, D, O };
  }
  ;


  T.push({
    id: 'h2quada01',
    gen(R) {
      const [A, B, C, D] = R.pick(QNAMES);
      const O = R.pick(['O', 'I', 'H']);
      const v = R.int(0, 7);
      const deg = R.int(58, 76);
      const { A: pA, B: pB, C: pC, D: pD, O: pO } = paraCoords(7, 11, deg);
      const figBoth = {
        tool: 'drawGeometryP38A',
        input: {
          points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [O]: P(pO[0], pO[1]) },
          segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
          pointLabels: [A, B, C, D, O],
          shade: false
        }
      };
      const figAC = {
        tool: 'drawGeometryP38A',
        input: {
          points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]) },
          segments: [[A, B], [B, C], [C, D], [D, A], [A, C]],
          pointLabels: [A, B, C, D],
          shade: false
        }
      };
      const figBD = {
        tool: 'drawGeometryP38A',
        input: {
          points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]) },
          segments: [[A, B], [B, C], [C, D], [D, A], [B, D]],
          pointLabels: [A, B, C, D],
          shade: false
        }
      };

      if (v === 0) {
        const ch = H.choices(R, `(가) $\\angle ${O}${A}${D}$, (나) $\\angle ${O}${D}${A}$, (다) $\\overline{${A}${D}}$, (라) $\\overline{${O}${C}}$`, [
          `(가) $\\angle ${O}${D}${A}$, (나) $\\angle ${O}${A}${D}$, (다) $\\overline{${A}${D}}$, (라) $\\overline{${O}${C}}$`,
          `(가) $\\angle ${O}${A}${D}$, (나) $\\angle ${O}${D}${A}$, (다) $\\overline{${A}${B}}$, (라) $\\overline{${O}${C}}$`,
          `(가) $\\angle ${O}${A}${D}$, (나) $\\angle ${O}${D}${A}$, (다) $\\overline{${A}${D}}$, (라) $\\overline{${O}${B}}$`,
          `(가) $\\angle ${O}${A}${B}$, (나) $\\angle ${O}${B}${A}$, (다) $\\overline{${A}${D}}$, (라) $\\overline{${O}${C}}$`,
          `(가) $\\angle ${O}${D}${A}$, (나) $\\angle ${O}${A}${D}$, (다) $\\overline{${A}${B}}$, (라) $\\overline{${O}${D}}$`
        ]);
        return {
          question: `다음은 평행사변형 $${A}${B}${C}${D}$의 두 대각선이 서로를 이등분함을 설명하는 과정입니다. (가), (나), (다), (라)에 알맞은 것을 바르게 짝지은 것을 고르세요.\n평행사변형 $${A}${B}${C}${D}$의 두 대각선의 교점을 $${O}$라 하면 $\\triangle ${O}${A}${D}$와 $\\triangle ${O}${C}${B}$에서\n(가) $=\\angle ${O}${C}${B}$ (엇각), (나) $=\\angle ${O}${B}${C}$ (엇각), (다) $=\\overline{${C}${B}}$이므로\n$\\triangle ${O}${A}${D} \\equiv \\triangle ${O}${C}${B}$ (ASA 합동)\n따라서 $\\overline{${O}${A}}=$ (라), $\\overline{${O}${B}}=\\overline{${O}${D}}$이다.`,
          figure: figBoth,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$이므로 엇각의 크기가 같아서 $\\angle ${O}${A}${D}=\\angle ${O}${C}${B}$, $\\angle ${O}${D}${A}=\\angle ${O}${B}${C}$이고 대변의 길이가 같으므로 $\\overline{${A}${D}}=\\overline{${C}${B}}$이다. 따라서 $\\triangle ${O}${A}${D} \\equiv \\triangle ${O}${C}${B}$ (ASA 합동)이므로 $\\overline{${O}${A}}=\\overline{${O}${C}}$이다.`
        };
      } else if (v === 1) {
        const ch = H.choices(R, `(가) 엇각, (나) $\\angle ${O}${B}${C}$, (다) ASA, (라) $\\overline{${O}${D}}$`, [
          `(가) 동위각, (나) $\\angle ${O}${B}${C}$, (다) ASA, (라) $\\overline{${O}${D}}$`,
          `(가) 엇각, (나) $\\angle ${O}${C}${B}$, (다) SAS, (라) $\\overline{${O}${D}}$`,
          `(가) 엇각, (나) $\\angle ${O}${B}${C}$, (다) SAS, (라) $\\overline{${O}${C}}$`,
          `(가) 맞꼭지각, (나) $\\angle ${O}${B}${C}$, (다) ASA, (라) $\\overline{${O}${D}}$`,
          `(가) 동위각, (나) $\\angle ${O}${C}${B}$, (다) SSS, (라) $\\overline{${O}${A}}$`
        ]);
        return {
          question: `다음은 평행사변형 $${A}${B}${C}${D}$의 두 대각선이 서로를 이등분함을 설명하는 과정입니다. (가), (나), (다), (라)에 알맞은 것을 바르게 짝지은 것을 고르세요.\n평행사변형 $${A}${B}${C}${D}$의 두 대각선의 교점을 $${O}$라 하면 $\\triangle ${O}${A}${D}$와 $\\triangle ${O}${C}${B}$에서\n$\\angle ${O}${A}${D}=\\angle ${O}${C}${B}$ ((가)), $\\angle ${O}${D}${A}=$ (나) (엇각), $\\overline{${A}${D}}=\\overline{${C}${B}}$이므로\n$\\triangle ${O}${A}${D} \\equiv \\triangle ${O}${C}${B}$ ((다) 합동)\n따라서 $\\overline{${O}${A}}=\\overline{${O}${C}}$, $\\overline{${O}${B}}=$ (라)이다.`,
          figure: figBoth,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$에서 엇각의 크기가 같으므로 (가)는 엇각, (나)는 $\\angle ${O}${B}${C}$이다. 한 변의 길이와 그 양 끝 각의 크기가 같으므로 (다)는 ASA이고, 대응변의 길이가 같으므로 (라)는 $\\overline{${O}${D}}$이다.`
        };
      } else if (v === 2) {
        const ch = H.choices(R, `(가) $\\angle ${O}${C}${D}$, (나) $\\angle ${O}${D}${C}$, (다) $\\overline{${C}${D}}$, (라) ASA`, [
          `(가) $\\angle ${O}${D}${C}$, (나) $\\angle ${O}${C}${D}$, (다) $\\overline{${C}${D}}$, (라) ASA`,
          `(가) $\\angle ${O}${C}${D}$, (나) $\\angle ${O}${D}${C}$, (다) $\\overline{${B}${C}}$, (라) SAS`,
          `(가) $\\angle ${O}${C}${D}$, (나) $\\angle ${O}${D}${C}$, (다) $\\overline{${C}${D}}$, (라) SAS`,
          `(가) $\\angle ${O}${C}${B}$, (나) $\\angle ${O}${B}${C}$, (다) $\\overline{${C}${D}}$, (라) ASA`,
          `(가) $\\angle ${O}${D}${C}$, (나) $\\angle ${O}${C}${D}$, (다) $\\overline{${A}${D}}$, (라) SSS`
        ]);
        return {
          question: `다음은 평행사변형 $${A}${B}${C}${D}$의 두 대각선이 서로를 이등분함을 $\\triangle ${O}${A}${B}$와 $\\triangle ${O}${C}${D}$를 이용하여 설명하는 과정입니다. (가), (나), (다), (라)에 알맞은 것을 고르세요.\n$\\triangle ${O}${A}${B}$와 $\\triangle ${O}${C}${D}$에서 $\\overline{${A}${B}} \\parallel \\overline{${D}${C}}$이므로\n$\\angle ${O}${A}${B}=$ (가) (엇각), $\\angle ${O}${B}${A}=$ (나) (엇각), $\\overline{${A}${B}}=$ (다)이므로\n$\\triangle ${O}${A}${B} \\equiv \\triangle ${O}${C}${D}$ ((라) 합동)\n따라서 $\\overline{${O}${A}}=\\overline{${O}${C}}$, $\\overline{${O}${B}}=\\overline{${O}${D}}$이다.`,
          figure: figBoth,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\overline{${A}${B}} \\parallel \\overline{${D}${C}}$이므로 엇각의 크기가 같아서 $\\angle ${O}${A}${B}=\\angle ${O}${C}${D}$, $\\angle ${O}${B}${A}=\\angle ${O}${D}${C}$이고 대변의 길이가 같으므로 $\\overline{${A}${B}}=\\overline{${C}${D}}$이다. 따라서 ASA 합동이다.`
        };
      } else if (v === 3) {
        const ch = H.choices(R, `(가) $\\angle ${A}${C}${B}$, (나) $\\overline{${A}${C}}$, (다) $\\angle ${D}${C}${A}$, (라) ASA`, [
          `(가) $\\angle ${D}${C}${A}$, (나) $\\overline{${A}${C}}$, (다) $\\angle ${A}${C}${B}$, (라) ASA`,
          `(가) $\\angle ${A}${C}${B}$, (나) $\\overline{${B}${D}}$, (다) $\\angle ${D}${C}${A}$, (라) SAS`,
          `(가) $\\angle ${A}${C}${B}$, (나) $\\overline{${A}${C}}$, (다) $\\angle ${D}${C}${A}$, (라) SAS`,
          `(가) $\\angle ${A}${B}${C}$, (나) $\\overline{${A}${C}}$, (다) $\\angle ${A}${D}${C}$, (라) RHS`,
          `(가) $\\angle ${D}${C}${A}$, (나) $\\overline{${B}${D}}$, (다) $\\angle ${A}${C}${B}$, (라) SSS`
        ]);
        return {
          question: `다음은 평행사변형 $${A}${B}${C}${D}$에서 두 쌍의 대변의 길이가 각각 같음을 설명하는 과정입니다. (가), (나), (다), (라)에 알맞은 것을 고르세요.\n대각선 $${A}${C}$를 그으면 $\\triangle ${A}${B}${C}$와 $\\triangle ${C}${D}${A}$에서\n$\\angle ${D}${A}${C}=$ (가) (엇각), (나)는 공통, $\\angle ${B}${A}${C}=$ (다) (엇각)이므로\n$\\triangle ${A}${B}${C} \\equiv \\triangle ${C}${D}${A}$ ((라) 합동)\n따라서 $\\overline{${A}${B}}=\\overline{${C}${D}}$, $\\overline{${B}${C}}=\\overline{${D}${A}}$이다.`,
          figure: figAC,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$이므로 $\\angle ${D}${A}${C}=\\angle ${A}${C}${B}$이고, $\\overline{${A}${C}}$는 공통이며, $\\overline{${A}${B}} \\parallel \\overline{${D}${C}}$이므로 $\\angle ${B}${A}${C}=\\angle ${D}${C}${A}$이다. 따라서 $\\triangle ${A}${B}${C} \\equiv \\triangle ${C}${D}${A}$ (ASA 합동)이다.`
        };
      } else if (v === 4) {
        const ch = H.choices(R, `(가) $\\angle ${C}${B}${D}$, (나) $\\overline{${B}${D}}$, (다) $\\angle ${C}${D}${B}$, (라) $\\overline{${D}${A}}$`, [
          `(가) $\\angle ${C}${D}${B}$, (나) $\\overline{${B}${D}}$, (다) $\\angle ${C}${B}${D}$, (라) $\\overline{${D}${A}}$`,
          `(가) $\\angle ${C}${B}${D}$, (나) $\\overline{${A}${C}}$, (다) $\\angle ${C}${D}${B}$, (라) $\\overline{${D}${A}}$`,
          `(가) $\\angle ${C}${B}${D}$, (나) $\\overline{${B}${D}}$, (다) $\\angle ${C}${D}${B}$, (라) $\\overline{${C}${D}}$`,
          `(가) $\\angle ${A}${B}${D}$, (나) $\\overline{${B}${D}}$, (다) $\\angle ${A}${D}${B}$, (라) $\\overline{${D}${A}}$`,
          `(가) $\\angle ${C}${D}${B}$, (나) $\\overline{${A}${C}}$, (다) $\\angle ${C}${B}${D}$, (라) $\\overline{${A}${B}}$`
        ]);
        return {
          question: `다음은 평행사변형 $${A}${B}${C}${D}$에서 대각선 $${B}${D}$를 그어 두 쌍의 대변의 길이가 각각 같음을 설명하는 과정입니다. (가), (나), (다), (라)에 알맞은 것을 고르세요.\n$\\triangle ${A}${B}${D}$와 $\\triangle ${C}${D}${B}$에서\n$\\angle ${A}${D}${B}=$ (가) (엇각), (나)는 공통, $\\angle ${A}${B}${D}=$ (다) (엇각)이므로\n$\\triangle ${A}${B}${D} \\equiv \\triangle ${C}${D}${B}$ (ASA 합동)\n따라서 $\\overline{${A}${B}}=\\overline{${C}${D}}$, $\\overline{${B}${C}}=$ (라)이다.`,
          figure: figBD,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$이므로 $\\angle ${A}${D}${B}=\\angle ${C}${B}${D}$이고, $\\overline{${B}${D}}$는 공통이며, $\\overline{${A}${B}} \\parallel \\overline{${D}${C}}$이므로 $\\angle ${A}${B}${D}=\\angle ${C}${D}${B}$이다. 따라서 $\\triangle ${A}${B}${D} \\equiv \\triangle ${C}${D}${B}$ (ASA 합동)이므로 $\\overline{${B}${C}}=\\overline{${D}${A}}$이다.`
        };
      } else if (v === 5) {
        const ch = H.choices(R, `(가) $\\angle ${D}${C}${A}$, (나) $\\angle ${D}${A}${C}$, (다) $\\angle ${D}$, (라) $\\angle ${B}${C}${D}$`, [
          `(가) $\\angle ${D}${A}${C}$, (나) $\\angle ${D}${C}${A}$, (다) $\\angle ${D}$, (라) $\\angle ${B}${C}${D}$`,
          `(가) $\\angle ${D}${C}${A}$, (나) $\\angle ${D}${A}${C}$, (다) $\\angle ${C}$, (라) $\\angle ${A}${B}${C}$`,
          `(가) $\\angle ${D}${C}${A}$, (나) $\\angle ${D}${A}${C}$, (다) $\\angle ${D}$, (라) $\\angle ${A}${D}${C}$`,
          `(가) $\\angle ${B}${C}${A}$, (나) $\\angle ${B}${A}${C}$, (다) $\\angle ${D}$, (라) $\\angle ${B}${C}${D}$`,
          `(가) $\\angle ${D}${A}${C}$, (나) $\\angle ${D}${C}${A}$, (다) $\\angle ${A}$, (라) $\\angle ${A}${B}${C}$`
        ]);
        return {
          question: `다음은 평행사변형 $${A}${B}${C}${D}$에서 두 쌍의 대각의 크기가 각각 같음을 설명하는 과정입니다. (가), (나), (다), (라)에 알맞은 것을 고르세요.\n대각선 $${A}${C}$를 그으면 $\\overline{${A}${B}} \\parallel \\overline{${D}${C}}$, $\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$이므로\n$\\angle ${B}${A}${C}=$ (가) (엇각), $\\angle ${B}${C}${A}=$ (나) (엇각)\n또 $\\triangle ${A}${B}${C} \\equiv \\triangle ${C}${D}${A}$이므로 $\\angle ${B}=$ (다)이고\n$\\angle ${B}${A}${D}=\\angle ${B}${A}${C}+\\angle ${D}${A}${C}=\\angle ${D}${C}${A}+\\angle ${B}${C}${A}=$ (라)이다.`,
          figure: figAC,
          choices: ch.choices,
          answer: ch.answer,
          solution: `엇각의 성질에 의하여 $\\angle ${B}${A}${C}=\\angle ${D}${C}${A}$, $\\angle ${B}${C}${A}=\\angle ${D}${A}${C}$이다. 합동인 두 삼각형의 대응각의 크기가 같으므로 $\\angle ${B}=\\angle ${D}$이고, 두 각의 합으로 $\\angle ${B}${A}${D}=\\angle ${B}${C}${D}$이다.`
        };
      } else if (v === 6) {
        const ch = H.choices(R, `(가) $\\overline{${D}${C}}$, (나) 엇각, (다) ASA, (라) $\\overline{${O}${C}}$`, [
          `(가) $\\overline{${B}${C}}$, (나) 엇각, (다) ASA, (라) $\\overline{${O}${C}}$`,
          `(가) $\\overline{${D}${C}}$, (나) 동위각, (다) SAS, (라) $\\overline{${O}${C}}$`,
          `(가) $\\overline{${D}${C}}$, (나) 엇각, (다) SAS, (라) $\\overline{${O}${D}}$`,
          `(가) $\\overline{${A}${D}}$, (나) 맞꼭지각, (다) ASA, (라) $\\overline{${O}${B}}$`,
          `(가) $\\overline{${D}${C}}$, (나) 동위각, (다) ASA, (라) $\\overline{${O}${B}}$`
        ]);
        return {
          question: `다음은 평행사변형 $${A}${B}${C}${D}$의 두 대각선이 서로를 이등분함을 설명하는 과정입니다. (가), (나), (다), (라)에 알맞은 것을 고르세요.\n두 대각선의 교점을 $${O}$라 하면 $\\triangle ${O}${A}${B}$와 $\\triangle ${O}${C}${D}$에서\n$\\overline{${A}${B}} \\parallel$ (가)이므로 $\\angle ${O}${A}${B}=\\angle ${O}${C}${D}$ ((나)), $\\angle ${O}${B}${A}=\\angle ${O}${D}${C}$ ((나))\n또한 평행사변형의 대변의 길이가 같으므로 $\\overline{${A}${B}}=\\overline{${C}${D}}$이다.\n따라서 $\\triangle ${O}${A}${B} \\equiv \\triangle ${O}${C}${D}$ ((다) 합동)이므로 $\\overline{${O}${A}}=$ (라), $\\overline{${O}${B}}=\\overline{${O}${D}}$이다.`,
          figure: figBoth,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\overline{${A}${B}} \\parallel \\overline{${D}${C}}$에서 엇각의 크기가 각각 같고 $\\overline{${A}${B}}=\\overline{${C}${D}}$이므로 $\\triangle ${O}${A}${B} \\equiv \\triangle ${O}${C}${D}$ (ASA 합동)이다. 따라서 $\\overline{${O}${A}}=\\overline{${O}${C}}$이다.`
        };
      } else {
        const ch = H.choices(R, `(가) 엇각, (나) 공통, (다) ASA, (라) $\\angle ${D}$`, [
          `(가) 동위각, (나) 공통, (다) ASA, (라) $\\angle ${D}$`,
          `(가) 엇각, (나) 이등분선, (다) SAS, (라) $\\angle ${D}$`,
          `(가) 엇각, (나) 공통, (다) SAS, (라) $\\angle ${C}$`,
          `(가) 맞꼭지각, (나) 공통, (다) SSS, (라) $\\angle ${D}$`,
          `(가) 동위각, (나) 이등분선, (다) RHS, (라) $\\angle ${A}$`
        ]);
        return {
          question: `다음은 평행사변형 $${A}${B}${C}${D}$에서 대각선 $${A}${C}$를 이용하여 대각의 크기가 같음을 설명하는 과정입니다. (가), (나), (다), (라)에 알맞은 것을 고르세요.\n$\\triangle ${A}${B}${C}$와 $\\triangle ${C}${D}${A}$에서\n$\\angle ${B}${A}${C}=\\angle ${D}${C}${A}$ ((가)), $\\angle ${B}${C}${A}=\\angle ${D}${A}${C}$ ((가)), $\\overline{${A}${C}}$는 (나)이므로\n$\\triangle ${A}${B}${C} \\equiv \\triangle ${C}${D}${A}$ ((다) 합동)\n따라서 대응각의 크기가 같으므로 $\\angle ${B}=$ (라)이다.`,
          figure: figAC,
          choices: ch.choices,
          answer: ch.answer,
          solution: `평행선의 엇각의 크기가 같고 $\\overline{${A}${C}}$는 공통이므로 $\\triangle ${A}${B}${C} \\equiv \\triangle ${C}${D}${A}$ (ASA 합동)이다. 따라서 대응각인 $\\angle ${B}$와 $\\angle ${D}$의 크기가 같다.`
        };
      }
    }
  });


  T.push({
    id: 'h2quada02',
    gen(R) {
      const [A, B, C, D] = R.pick(QNAMES);
      const [E, F] = R.pick([['E', 'F'], ['G', 'H'], ['I', 'J']]);
      const O = 'O';
      const v = R.int(0, 5);
      const deg = R.int(60, 74);
      const { A: pA, B: pB, C: pC, D: pD, O: pO } = paraCoords(7, 11, deg);

      if (v === 0) {

        const pE = lerp(pA, pD, 7 / 11);
        const pF = lerp(pB, pC, 4 / 11);
        const ch = H.choices(R, `(가) $\\angle ${E}${D}${F}$, (나) $\\angle ${B}${F}${D}$`, [
          `(가) $\\angle ${E}${D}${F}$, (나) $\\angle ${A}${E}${B}$`,
          `(가) $\\angle ${A}${B}${E}$, (나) $\\angle ${B}${F}${D}$`,
          `(가) $\\angle ${B}${F}${D}$, (나) $\\angle ${E}${D}${F}$`,
          `(가) $\\angle ${C}${D}${F}$, (나) $\\angle ${A}${B}${E}$`,
          `(가) $\\angle ${B}${F}${D}$, (나) $\\angle ${A}${B}${E}$`
        ]);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]),
              [E]: P(pE[0], pE[1]), [F]: P(pF[0], pF[1])
            },
            shades: [{ points: [E, B, F, D], fill: '#dcdcdc' }],
            segments: [[A, B], [B, C], [C, D], [D, A], [B, E], [D, F]],
            angles: [
              { vertex: B, p1: E, p2: A, mark: 'dot', radius: 18 },
              { vertex: B, p1: C, p2: E, mark: 'dot', radius: 18 },
              { vertex: D, p1: A, p2: F, mark: 'x', radius: 18 },
              { vertex: D, p1: F, p2: C, mark: 'x', radius: 18 }
            ],
            pointLabels: [A, B, C, D, E, F]
          }
        };
        return {
          question: `다음은 평행사변형 $${A}${B}${C}${D}$에서 $\\angle ${B}$, $\\angle ${D}$의 이등분선이 $\\overline{${A}${D}}$, $\\overline{${B}${C}}$와 만나는 점을 각각 $${E}$, $${F}$라 할 때, $\\square ${E}${B}${F}${D}$가 평행사변형임을 설명하는 과정입니다. (가), (나)에 알맞은 것을 차례대로 고르세요.\n$\\angle ${B}=\\angle ${D}$이므로 $\\angle ${E}${B}${F}=\\frac{1}{2}\\angle ${B}=\\frac{1}{2}\\angle ${D}=$ (가) $\\cdots$ ㉠\n$\\angle ${A}${E}${B}=\\angle ${E}${B}${F}$ (엇각), $\\angle ${E}${D}${F}=\\angle ${C}${F}${D}$ (엇각)이므로 $\\angle ${A}${E}${B}=\\angle ${C}${F}${D}$\n따라서 $\\angle ${D}${E}${B}=$ (나) $\\cdots$ ㉡\n㉠, ㉡에 의해 두 쌍의 대각의 크기가 각각 같으므로 $\\square ${E}${B}${F}${D}$는 평행사변형이다.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\angle ${D}$의 이등분선에 의하여 $\\frac{1}{2}\\angle ${D}=\\angle ${E}${D}${F}$이다. 또한 $\\angle ${D}${E}${B}=180^\\circ-\\angle ${A}${E}${B}=180^\\circ-\\angle ${C}${F}${D}=\\angle ${B}${F}${D}$이므로 두 쌍의 대각의 크기가 각각 같아서 $\\square ${E}${B}${F}${D}$는 평행사변형이다.`
        };
      } else if (v === 1) {

        const pE = lerp(pA, pB, 0.5);
        const pF = lerp(pD, pC, 0.5);
        const ch = H.choices(R, `(가) $\\overline{${F}${C}}$, (나) $\\overline{${A}${E}}$`, [
          `(가) $\\overline{${A}${F}}$, (나) $\\overline{${E}${C}}$`,
          `(가) $\\overline{${A}${E}}$, (나) $\\overline{${F}${C}}$`,
          `(가) $\\overline{${F}${C}}$, (나) $\\overline{${E}${B}}$`,
          `(가) $\\overline{${D}${F}}$, (나) $\\overline{${A}${E}}$`,
          `(가) $\\overline{${E}${C}}$, (나) $\\overline{${A}${F}}$`
        ]);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]),
              [E]: P(pE[0], pE[1]), [F]: P(pF[0], pF[1])
            },
            shades: [{ points: [A, E, C, F], fill: '#dcdcdc' }],
            segments: [[A, B], [B, C], [C, D], [D, A], [A, F], [E, C]],
            ticks: [
              { from: A, to: E, count: 1 }, { from: E, to: B, count: 1 },
              { from: D, to: F, count: 1 }, { from: F, to: C, count: 1 }
            ],
            pointLabels: [A, B, C, D, E, F]
          }
        };
        return {
          question: `다음은 평행사변형 $${A}${B}${C}${D}$에서 $\\overline{${A}${B}}$, $\\overline{${D}${C}}$의 중점을 각각 $${E}$, $${F}$라 할 때, $\\square ${A}${E}${C}${F}$가 평행사변형임을 설명하는 과정입니다. (가), (나)에 알맞은 것을 고르세요.\n$\\square ${A}${B}${C}${D}$가 평행사변형이므로 $\\overline{${A}${E}} \\parallel$ (가) $\\cdots$ ㉠\n또한 $\\overline{${A}${B}}=\\overline{${D}${C}}$이므로 (나) $=\\overline{${F}${C}}$ $\\cdots$ ㉡\n㉠, ㉡에서 한 쌍의 대변이 평행하고 그 길이가 같으므로 $\\square ${A}${E}${C}${F}$는 평행사변형이다.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\overline{${A}${B}} \\parallel \\overline{${D}${C}}$이므로 $\\overline{${A}${E}} \\parallel \\overline{${F}${C}}$이고, $\\overline{${A}${B}}=\\overline{${D}${C}}$의 중점이 각각 $${E}$, $${F}$이므로 $\\overline{${A}${E}}=\\overline{${F}${C}}$이다.`
        };
      } else if (v === 2) {

        const ratio = R.pick([0.4, 0.6, 0.55]);
        const pE = lerp(pA, pB, ratio);
        const pF = lerp(pC, pD, ratio);
        const ch = H.choices(R, `(가) $\\overline{${D}${C}}$, (나) $\\overline{${D}${F}}$, (다) $\\overline{${E}${B}}$`, [
          `(가) $\\overline{${D}${C}}$, (나) $\\overline{${E}${B}}$, (다) $\\overline{${D}${F}}$`,
          `(가) $\\overline{${B}${C}}$, (나) $\\overline{${D}${F}}$, (다) $\\overline{${E}${B}}$`,
          `(가) $\\overline{${A}${D}}$, (나) $\\overline{${C}${F}}$, (다) $\\overline{${A}${E}}$`,
          `(가) $\\overline{${D}${C}}$, (나) $\\overline{${C}${F}}$, (다) $\\overline{${A}${E}}$`,
          `(가) $\\overline{${B}${C}}$, (나) $\\overline{${C}${F}}$, (다) $\\overline{${D}${F}}$`
        ]);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]),
              [E]: P(pE[0], pE[1]), [F]: P(pF[0], pF[1])
            },
            shades: [{ points: [E, B, F, D], fill: '#dcdcdc' }],
            segments: [[A, B], [B, C], [C, D], [D, A], [D, E], [B, F]],
            ticks: [{ from: A, to: E, count: 1 }, { from: C, to: F, count: 1 }],
            pointLabels: [A, B, C, D, E, F]
          }
        };
        return {
          question: `다음은 평행사변형 $${A}${B}${C}${D}$에서 $\\overline{${A}${B}}$, $\\overline{${C}${D}}$ 위에 $\\overline{${A}${E}}=\\overline{${C}${F}}$가 되도록 두 점 $${E}$, $${F}$를 잡을 때, $\\square ${E}${B}${F}${D}$가 평행사변형임을 설명하는 과정입니다. (가), (나), (다)에 알맞은 것을 고르세요.\n$\\overline{${A}${B}} \\parallel$ (가)이므로 $\\overline{${E}${B}} \\parallel$ (나) $\\cdots$ ㉠\n$\\overline{${A}${B}}=\\overline{${D}${C}}$이고 $\\overline{${A}${E}}=\\overline{${C}${F}}$이므로 (다) $=\\overline{${D}${F}}$ $\\cdots$ ㉡\n㉠, ㉡에서 $\\square ${E}${B}${F}${D}$는 평행사변형이다.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\overline{${A}${B}} \\parallel \\overline{${D}${C}}$이므로 $\\overline{${E}${B}} \\parallel \\overline{${D}${F}}$이고, $\\overline{${E}${B}}=\\overline{${A}${B}}-\\overline{${A}${E}}=\\overline{${D}${C}}-\\overline{${C}${F}}=\\overline{${D}${F}}$이다.`
        };
      } else if (v === 3) {

        const ratio = R.pick([0.45, 0.5, 0.55]);
        const pE = lerp(pO, pA, ratio);
        const pF = lerp(pO, pC, ratio);
        const ch = H.choices(R, `(가) $\\overline{${O}${D}}$, (나) $\\overline{${O}${F}}$, (다) 이등분`, [
          `(가) $\\overline{${O}${C}}$, (나) $\\overline{${O}${F}}$, (다) 이등분`,
          `(가) $\\overline{${O}${D}}$, (나) $\\overline{${A}${E}}$, (다) 이등분`,
          `(가) $\\overline{${O}${D}}$, (나) $\\overline{${O}${F}}$, (다) 수직이등분`,
          `(가) $\\overline{${O}${A}}$, (나) $\\overline{${O}${B}}$, (다) 수직이등분`,
          `(가) $\\overline{${O}${C}}$, (나) $\\overline{${A}${E}}$, (다) 수직이등분`
        ]);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]),
              [O]: P(pO[0], pO[1]), [E]: P(pE[0], pE[1]), [F]: P(pF[0], pF[1])
            },
            shades: [{ points: [E, B, F, D], fill: '#dcdcdc' }],
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D], [E, B], [B, F], [F, D], [D, E]],
            ticks: [{ from: O, to: E, count: 1 }, { from: O, to: F, count: 1 }],
            pointLabels: [A, B, C, D, O, E, F]
          }
        };
        return {
          question: `다음은 평행사변형 $${A}${B}${C}${D}$의 두 대각선의 교점을 $${O}$라 하고, $\\overline{${O}${A}}$, $\\overline{${O}${C}}$ 위에 $\\overline{${O}${E}}=\\overline{${O}${F}}$가 되도록 두 점 $${E}$, $${F}$를 잡을 때, $\\square ${E}${B}${F}${D}$가 평행사변형임을 설명하는 과정입니다. (가), (나), (다)에 알맞은 것을 고르세요.\n$\\square ${A}${B}${C}${D}$는 평행사변형이므로 $\\overline{${O}${B}}=$ (가) $\\cdots$ ㉠\n또 조건에서 $\\overline{${O}${E}}=$ (나) $\\cdots$ ㉡\n㉠, ㉡에 의하여 두 대각선이 서로 다른 것을 (다)하므로 $\\square ${E}${B}${F}${D}$는 평행사변형이다.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `평행사변형의 두 대각선은 서로를 이등분하므로 $\\overline{${O}${B}}=\\overline{${O}${D}}$이고 조건에서 $\\overline{${O}${E}}=\\overline{${O}${F}}$이다. 따라서 $\\square ${E}${B}${F}${D}$의 두 대각선이 서로 다른 것을 이등분하므로 평행사변형이다.`
        };
      } else if (v === 4) {

        const t = R.pick([0.3, 0.35, 0.4]);
        const pE = lerp(pA, pD, t);
        const pF = lerp(pC, pB, t);
        const ch = H.choices(R, `(가) $\\angle ${O}${B}${F}$, (나) $\\overline{${O}${B}}$, (다) ASA, (라) $\\overline{${O}${F}}$`, [
          `(가) $\\angle ${O}${F}${B}$, (나) $\\overline{${O}${B}}$, (다) ASA, (라) $\\overline{${O}${F}}$`,
          `(가) $\\angle ${O}${B}${F}$, (나) $\\overline{${O}${C}}$, (다) SAS, (라) $\\overline{${O}${F}}$`,
          `(가) $\\angle ${O}${B}${F}$, (나) $\\overline{${O}${B}}$, (다) SAS, (라) $\\overline{${O}${C}}$`,
          `(가) $\\angle ${O}${F}${B}$, (나) $\\overline{${O}${C}}$, (다) ASA, (라) $\\overline{${O}${B}}$`,
          `(가) $\\angle ${O}${B}${F}$, (나) $\\overline{${O}${A}}$, (다) SSS, (라) $\\overline{${O}${F}}$`
        ]);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]),
              [O]: P(pO[0], pO[1]), [E]: P(pE[0], pE[1]), [F]: P(pF[0], pF[1])
            },
            shades: [{ points: [E, B, F, D], fill: '#dcdcdc' }],
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D], [E, F], [E, B], [D, F]],
            pointLabels: [A, B, C, D, O, E, F]
          }
        };
        return {
          question: `다음은 평행사변형 $${A}${B}${C}${D}$에서 두 대각선의 교점 $${O}$를 지나는 직선이 $\\overline{${A}${D}}$, $\\overline{${B}${C}}$와 만나는 점을 각각 $${E}$, $${F}$라 할 때, $\\square ${E}${B}${F}${D}$가 평행사변형임을 설명하는 과정입니다. (가), (나), (다), (라)에 알맞은 것을 고르세요.\n$\\triangle ${O}${E}${D}$와 $\\triangle ${O}${F}${B}$에서\n$\\angle ${O}${D}${E}=$ (가) (엇각), $\\overline{${O}${D}}=$ (나), $\\angle ${E}${O}${D}=\\angle ${F}${O}${B}$ (맞꼭지각)이므로\n$\\triangle ${O}${E}${D} \\equiv \\triangle ${O}${F}${B}$ ((다) 합동)\n따라서 $\\overline{${O}${E}}=$ (라)이고 $\\overline{${O}${B}}=\\overline{${O}${D}}$이므로 $\\square ${E}${B}${F}${D}$는 평행사변형이다.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$이므로 엇각으로 $\\angle ${O}${D}${E}=\\angle ${O}${B}${F}$이고, $\\overline{${O}${D}}=\\overline{${O}${B}}$, 맞꼭지각 $\\angle ${E}${O}${D}=\\angle ${F}${O}${B}$이므로 $\\triangle ${O}${E}${D} \\equiv \\triangle ${O}${F}${B}$ (ASA 합동)이다. 따라서 $\\overline{${O}${E}}=\\overline{${O}${F}}$이다.`
        };
      } else {

        const dx = pC[0] - pA[0], dy = pC[1] - pA[1], len2 = dx * dx + dy * dy;
        const tB = ((pB[0] - pA[0]) * dx + (pB[1] - pA[1]) * dy) / len2;
        const tD = ((pD[0] - pA[0]) * dx + (pD[1] - pA[1]) * dy) / len2;
        const pE = [pA[0] + tB * dx, pA[1] + tB * dy];
        const pF = [pA[0] + tD * dx, pA[1] + tD * dy];
        const ch = H.choices(R, `(가) $\\angle ${D}${F}${O}$, (나) $\\overline{${O}${D}}$, (다) RHA, (라) $\\overline{${O}${F}}$`, [
          `(가) $\\angle ${D}${F}${O}$, (나) $\\overline{${O}${C}}$, (다) RHS, (라) $\\overline{${O}${F}}$`,
          `(가) $\\angle ${O}${D}${F}$, (나) $\\overline{${O}${D}}$, (다) RHA, (라) $\\overline{${D}${F}}$`,
          `(가) $\\angle ${D}${F}${O}$, (나) $\\overline{${O}${D}}$, (다) SAS, (라) $\\overline{${O}${F}}$`,
          `(가) $\\angle ${O}${D}${F}$, (나) $\\overline{${O}${A}}$, (다) ASA, (라) $\\overline{${O}${C}}$`,
          `(가) $\\angle ${D}${F}${O}$, (나) $\\overline{${O}${B}}$, (다) RHS, (라) $\\overline{${D}${F}}$`
        ]);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: {
              [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]),
              [O]: P(pO[0], pO[1]), [E]: P(pE[0], pE[1]), [F]: P(pF[0], pF[1])
            },
            shades: [{ points: [E, B, F, D], fill: '#dcdcdc' }],
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D], [B, E], [D, F], [E, D], [B, F]],
            rightAngles: [{ vertex: E, p1: B, p2: O }, { vertex: F, p1: D, p2: O }],
            pointLabels: [A, B, C, D, O, E, F]
          }
        };
        return {
          question: `다음은 평행사변형 $${A}${B}${C}${D}$에서 두 꼭짓점 $${B}$, $${D}$에서 대각선 $${A}${C}$에 내린 수선의 발을 각각 $${E}$, $${F}$라 할 때, $\\square ${E}${B}${F}${D}$가 평행사변형임을 설명하는 과정입니다. (가), (나), (다), (라)에 알맞은 것을 고르세요.\n두 대각선의 교점을 $${O}$라 하면 $\\triangle ${O}${B}${E}$와 $\\triangle ${O}${D}${F}$에서\n$\\angle ${B}${E}${O}=$ (가) $=90^\\circ$, $\\overline{${O}${B}}=$ (나), $\\angle ${B}${O}${E}=\\angle ${D}${O}${F}$ (맞꼭지각)이므로\n$\\triangle ${O}${B}${E} \\equiv \\triangle ${O}${D}${F}$ ((다) 합동)\n따라서 $\\overline{${O}${E}}=$ (라)이고 $\\overline{${O}${B}}=\\overline{${O}${D}}$이므로 $\\square ${E}${B}${F}${D}$는 평행사변형이다.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `직각삼각형 $\\triangle ${O}${B}${E}$와 $\\triangle ${O}${D}${F}$에서 $\\angle ${B}${E}${O}=\\angle ${D}${F}${O}=90^\\circ$, 빗변 $\\overline{${O}${B}}=\\overline{${O}${D}}$, 맞꼭지각 $\\angle ${B}${O}${E}=\\angle ${D}${O}${F}$이므로 RHA 합동이다. 따라서 $\\overline{${O}${E}}=\\overline{${O}${F}}$이다.`
        };
      }
    }
  });


  ;


  ;


  ;

  return { unit: 'm2_quad', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h2quada01","h2quada02"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const QNAMES = [
    ['A', 'B', 'C', 'D'],
    ['E', 'F', 'G', 'H'],
    ['P', 'Q', 'R', 'S']
  ];
  function makePara(A, B, C, D, ab, bc, angB, O) {
    const t = (angB * Math.PI) / 180;
    const pB = [0, 0], pC = [bc, 0];
    const pA = [ab * Math.cos(t), ab * Math.sin(t)];
    const pD = [pA[0] + bc, pA[1]];
    const pts = {
      [A]: P(pA[0], pA[1]),
      [B]: P(pB[0], pB[1]),
      [C]: P(pC[0], pC[1]),
      [D]: P(pD[0], pD[1])
    };
    if (O) {
      pts[O] = P((pA[0] + pC[0]) / 2, (pA[1] + pC[1]) / 2);
    }
    return pts;
  }

  T.push({
    id: 'h18m2quad01',
    gen(R) {
      const [A, B, C, D] = R.pick(QNAMES);
      const O = 'O';
      const v = R.int(0, 2);
      const s = R.int(5, 45) * 4;
      if (v === 0) {
        const askABC = R.int(0, 1);
        const triPoints = askABC ? [A, B, C] : [A, C, D];
        const triName = askABC ? `\\triangle ${A}${B}${C}` : `\\triangle ${A}${C}${D}`;
        const pts = makePara(A, B, C, D, 7, 10, 72);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: pts,
            shades: [{ points: triPoints, fill: '#dcdcdc' }],
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C]],
            pointLabels: [A, B, C, D]
          }
        };
        return {
          question: `다음 그림과 같은 평행사변형 $${A}${B}${C}${D}$의 넓이가 $${s}$ cm$^2$일 때, 색칠한 $${triName}$의 넓이는 몇 cm$^2$인지 구하세요.`,
          figure: fig,
          answer: s / 2,
          solution: `평행사변형의 대각선은 평행사변형의 넓이를 이등분하므로 $${triName}=\\frac{1}{2}\\square ${A}${B}${C}${D}=\\frac{1}{2}\\times ${s}=${s / 2}$(cm$^2$)이다.`
        };
      } else if (v === 1) {
        const askTwo = R.int(0, 1);
        const pts = makePara(A, B, C, D, 7, 10, 72, O);
        const shades = askTwo
          ? [{ points: [O, A, D], fill: '#dcdcdc' }, { points: [O, B, C], fill: '#dcdcdc' }]
          : [{ points: [O, A, B], fill: '#dcdcdc' }];
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: pts,
            shades,
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            pointLabels: [A, B, C, D, O]
          }
        };
        if (askTwo) {
          return {
            question: `다음 그림과 같이 넓이가 $${s}$ cm$^2$인 평행사변형 $${A}${B}${C}${D}$의 두 대각선의 교점을 $${O}$라 할 때, 색칠한 ${H.m(`\\triangle ${O}${A}${D}`, '과와')} $\\triangle ${O}${B}${C}$의 넓이의 합은 몇 cm$^2$인지 구하세요.`,
            figure: fig,
            answer: s / 2,
            solution: `평행사변형의 두 대각선에 의해 나뉘는 네 삼각형의 넓이는 모두 같으므로 $\\triangle ${O}${A}${D}+\\triangle ${O}${B}${C}=2\\times \\frac{1}{4}\\square ${A}${B}${C}${D}=\\frac{1}{2}\\times ${s}=${s / 2}$(cm$^2$)이다.`
          };
        } else {
          return {
            question: `다음 그림과 같이 넓이가 $${s}$ cm$^2$인 평행사변형 $${A}${B}${C}${D}$의 두 대각선의 교점을 $${O}$라 할 때, 색칠한 $\\triangle ${O}${A}${B}$의 넓이는 몇 cm$^2$인지 구하세요.`,
            figure: fig,
            answer: s / 4,
            solution: `평행사변형의 두 대각선에 의해 나뉘는 네 삼각형의 넓이는 모두 같으므로 $\\triangle ${O}${A}${B}=\\frac{1}{4}\\square ${A}${B}${C}${D}=\\frac{1}{4}\\times ${s}=${s / 4}$(cm$^2$)이다.`
          };
        }
      } else {
        const subArea = s / 4;
        const pts = makePara(A, B, C, D, 7, 10, 72, O);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: pts,
            shades: [{ points: [O, B, C], fill: '#dcdcdc' }],
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            pointLabels: [A, B, C, D, O]
          }
        };
        return {
          question: `다음 그림과 같은 평행사변형 $${A}${B}${C}${D}$에서 두 대각선의 교점을 $${O}$라 하자. 색칠한 $\\triangle ${O}${B}${C}$의 넓이가 $${subArea}$ cm$^2$일 때, 평행사변형 $${A}${B}${C}${D}$의 넓이는 몇 cm$^2$인지 구하세요.`,
          figure: fig,
          answer: s,
          solution: `평행사변형의 두 대각선에 의해 나뉘는 네 삼각형의 넓이는 모두 같으므로 $\\square ${A}${B}${C}${D}=4\\triangle ${O}${B}${C}=4\\times ${subArea}=${s}$(cm$^2$)이다.`
        };
      }
    }
  });

  T.push({
    id: 'h18m2quad02',
    gen(R) {
      const [A, B, C, D] = R.pick(QNAMES);
      const v = R.int(0, 3);
      if (v === 0) {
        const c = R.int(60, 125);
        const y = 180 - c;
        const ch = H.choices(R, `$x=${c}$, $y=${y}$`, [
          `$x=${y}$, $y=${c}$`,
          `$x=${c}$, $y=${c}$`,
          `$x=${y}$, $y=${y}$`,
          `$x=${c - 10}$, $y=${y + 10}$`,
          `$x=${c + 10}$, $y=${y - 10}$`
        ]);
        const pts = makePara(A, B, C, D, 7, 9, Math.max(45, Math.min(135, y)));
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: pts,
            segments: [[A, B], [B, C], [C, D], [D, A]],
            angles: [
              { vertex: A, p1: B, p2: D, label: 'x°', radius: 20 },
              { vertex: B, p1: C, p2: A, label: 'y°', radius: 20 },
              { vertex: C, p1: D, p2: B, label: c + '°', radius: 20 }
            ],
            pointLabels: [A, B, C, D]
          }
        };
        return {
          question: `다음 그림과 같은 평행사변형 $${A}${B}${C}${D}$에서 $\\angle ${A}=x^\\circ$, $\\angle ${B}=y^\\circ$, $\\angle ${C}=${c}^\\circ$일 때, $x$, $y$의 값을 각각 구하세요.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `평행사변형에서 대각의 크기는 같으므로 $x=${c}$이고, 이웃하는 두 내각의 크기의 합은 $180^\\circ$이므로 $y=180-${c}=${y}$이다.`
        };
      } else if (v === 1) {
        const b = R.int(45, 85);
        const c = 180 - b;
        const ch = H.choices(R, `$\\angle ${A}=${c}^\\circ$, $\\angle ${D}=${b}^\\circ$`, [
          `$\\angle ${A}=${b}^\\circ$, $\\angle ${D}=${c}^\\circ$`,
          `$\\angle ${A}=${c}^\\circ$, $\\angle ${D}=${c}^\\circ$`,
          `$\\angle ${A}=${b}^\\circ$, $\\angle ${D}=${b}^\\circ$`,
          `$\\angle ${A}=${c - 10}^\\circ$, $\\angle ${D}=${b + 10}^\\circ$`,
          `$\\angle ${A}=${c + 10}^\\circ$, $\\angle ${D}=${b - 10}^\\circ$`
        ]);
        const pts = makePara(A, B, C, D, 6, 9, b);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: pts,
            segments: [[A, B], [B, C], [C, D], [D, A]],
            angles: [
              { vertex: B, p1: C, p2: A, label: b + '°', radius: 20 },
              { vertex: C, p1: D, p2: B, label: c + '°', radius: 20 }
            ],
            pointLabels: [A, B, C, D]
          }
        };
        return {
          question: `다음 그림과 같은 평행사변형 $${A}${B}${C}${D}$에서 $\\angle ${B}=${b}^\\circ$, $\\angle ${C}=${c}^\\circ$일 때, $\\angle ${A}$, $\\angle ${D}$의 크기를 각각 구하세요.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `평행사변형에서 마주 보는 대각의 크기가 각각 같으므로 $\\angle ${A}=\\angle ${C}=${c}^\\circ$, $\\angle ${D}=\\angle ${B}=${b}^\\circ$이다.`
        };
      } else if (v === 2) {
        const PAIRS = [[2, 1], [3, 2], [4, 1], [5, 1], [5, 3], [5, 4], [7, 2], [7, 3], [7, 5]];
        const [m, n] = R.pick(PAIRS);
        const unit = 180 / (m + n);
        const angA = m * unit, angB = n * unit;
        const askC = R.int(0, 1) === 0;
        const targetName = askC ? C : D;
        const ans = askC ? angA : angB;
        const pts = makePara(A, B, C, D, 6, 9, angB);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: pts,
            segments: [[A, B], [B, C], [C, D], [D, A]],
            pointLabels: [A, B, C, D]
          }
        };
        return {
          question: `다음 그림과 같은 평행사변형 $${A}${B}${C}${D}$에서 $\\angle ${A}:\\angle ${B}=${m}:${n}$일 때, $\\angle ${targetName}$의 크기는 몇 도인지 구하세요.`,
          figure: fig,
          answer: ans,
          solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180^\\circ$이므로 $\\angle ${A}=180^\\circ \\times \\frac{${m}}{${m}+${n}}=${angA}^\\circ$, $\\angle ${B}=180^\\circ-${angA}^\\circ=${angB}^\\circ$이다. 따라서 대각의 크기는 같으므로 $\\angle ${targetName}=${ans}^\\circ$이다.`
        };
      } else {
        const x = R.int(20, 48);
        const k = R.int(10, 45);
        const angA = 2 * x + k;
        const angC = 3 * x - (x - k);
        const diff = x - k;
        const exprA = H.poly([[2, 'x'], [k, '']]);
        const exprC = H.poly([[3, 'x'], [-diff, '']]);
        const pts = makePara(A, B, C, D, 6, 9, Math.max(45, Math.min(135, 180 - angA)));
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: pts,
            segments: [[A, B], [B, C], [C, D], [D, A]],
            angles: [
              { vertex: A, p1: B, p2: D, label: `(${exprA})°`, radius: 18 },
              { vertex: C, p1: D, p2: B, label: `(${exprC})°`, radius: 18 }
            ],
            pointLabels: [A, B, C, D]
          }
        };
        return {
          question: `다음 그림과 같은 평행사변형 $${A}${B}${C}${D}$에서 $\\angle ${A}=\\left(${exprA}\\right)^\\circ$, $\\angle ${C}=\\left(${exprC}\\right)^\\circ$일 때, $x$의 값을 구하세요.`,
          figure: fig,
          answer: x,
          solution: `평행사변형에서 마주 보는 대각의 크기는 같으므로 $${exprA}=${exprC}$이다. 따라서 $x=${x}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'h18m2quad03',
    gen(R) {
      const [A, B, C, D] = R.pick(QNAMES);
      const O = 'O';
      const v = R.int(0, 2);
      if (v === 0) {
        const a = R.int(25, 55), b = R.int(35, 70);
        const askSum = R.int(0, 1);
        const pts = makePara(A, B, C, D, 7, 10, 180 - (a + b), O);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: pts,
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            angles: [
              { vertex: A, p1: C, p2: D, label: a + '°', radius: 22 },
              { vertex: A, p1: B, p2: C, label: b + '°', radius: 20 },
              { vertex: C, p1: D, p2: A, label: 'x', radius: 20 },
              { vertex: C, p1: A, p2: B, label: 'y', radius: 22 }
            ],
            pointLabels: [A, B, C, D]
          }
        };
        if (askSum) {
          return {
            question: `다음 그림과 같은 평행사변형 $${A}${B}${C}${D}$에서 $\\angle ${D}${A}${C}=${a}^\\circ$, $\\angle ${B}${A}${C}=${b}^\\circ$이고 $\\angle ${A}${C}${D}=\\angle x$, $\\angle ${A}${C}${B}=\\angle y$일 때, $\\angle x+\\angle y$의 크기는 몇 도인지 구하세요.`,
            figure: fig,
            answer: a + b,
            solution: `$\\overline{${A}${B}} \\parallel \\overline{${D}${C}}$이므로 엇각의 크기가 같아서 $\\angle x=\\angle ${B}${A}${C}=${b}^\\circ$이다. 또한 $\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$이므로 $\\angle y=\\angle ${D}${A}${C}=${a}^\\circ$이다. 따라서 $\\angle x+\\angle y=${b}^\\circ+${a}^\\circ=${a + b}^\\circ$이다.`
          };
        } else {
          const ch = H.choices(R, `$\\angle x=${b}^\\circ$, $\\angle y=${a}^\\circ$`, [
            `$\\angle x=${a}^\\circ$, $\\angle y=${b}^\\circ$`,
            `$\\angle x=${b}^\\circ$, $\\angle y=${180 - a - b}^\\circ$`,
            `$\\angle x=${180 - a - b}^\\circ$, $\\angle y=${a}^\\circ$`,
            `$\\angle x=${a + 10}^\\circ$, $\\angle y=${b - 10}^\\circ$`,
            `$\\angle x=${b + 5}^\\circ$, $\\angle y=${a + 5}^\\circ$`
          ]);
          return {
            question: `다음 그림과 같은 평행사변형 $${A}${B}${C}${D}$에서 $\\angle ${D}${A}${C}=${a}^\\circ$, $\\angle ${B}${A}${C}=${b}^\\circ$이고 $\\angle ${A}${C}${D}=\\angle x$, $\\angle ${A}${C}${B}=\\angle y$일 때, $\\angle x$, $\\angle y$의 크기를 바르게 짝지은 것을 고르세요.`,
            figure: fig,
            choices: ch.choices,
            answer: ch.answer,
            solution: `$\\overline{${A}${B}} \\parallel \\overline{${D}${C}}$이므로 $\\angle x=\\angle ${B}${A}${C}=${b}^\\circ$이고, $\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$이므로 $\\angle y=\\angle ${D}${A}${C}=${a}^\\circ$이다.`
          };
        }
      } else if (v === 1) {
        const a = R.int(25, 55), b = R.int(25, 55);
        const ch = H.choices(R, `$\\angle x=${a}^\\circ$, $\\angle y=${b}^\\circ$`, [
          `$\\angle x=${b}^\\circ$, $\\angle y=${a}^\\circ$`,
          `$\\angle x=${a}^\\circ$, $\\angle y=${180 - a - b}^\\circ$`,
          `$\\angle x=${180 - a - b}^\\circ$, $\\angle y=${b}^\\circ$`,
          `$\\angle x=${a + 10}^\\circ$, $\\angle y=${b + 10}^\\circ$`,
          `$\\angle x=${a - 5}^\\circ$, $\\angle y=${b + 5}^\\circ$`
        ]);
        const pts = makePara(A, B, C, D, 7, 10, 72, O);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: pts,
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            angles: [
              { vertex: A, p1: C, p2: D, label: a + '°', radius: 22 },
              { vertex: D, p1: A, p2: B, label: b + '°', radius: 22 },
              { vertex: C, p1: A, p2: B, label: 'x', radius: 22 },
              { vertex: B, p1: C, p2: D, label: 'y', radius: 22 }
            ],
            pointLabels: [A, B, C, D]
          }
        };
        return {
          question: `다음 그림과 같은 평행사변형 $${A}${B}${C}${D}$에서 $\\angle ${D}${A}${C}=${a}^\\circ$, $\\angle ${A}${D}${B}=${b}^\\circ$이고 $\\angle ${A}${C}${B}=\\angle x$, $\\angle ${D}${B}${C}=\\angle y$일 때, $\\angle x$, $\\angle y$의 크기를 각각 구하세요.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$이므로 엇각의 크기가 같아서 $\\angle x=\\angle ${D}${A}${C}=${a}^\\circ$, $\\angle y=\\angle ${A}${D}${B}=${b}^\\circ$이다.`
        };
      } else {
        const a = R.int(25, 45), b = R.int(55, 80);
        const x = 180 - a - b;
        const pts = makePara(A, B, C, D, 7, 10, b);
        const fig = {
          tool: 'drawGeometryP38A',
          input: {
            points: pts,
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C]],
            angles: [
              { vertex: B, p1: C, p2: A, label: b + '°', radius: 20 },
              { vertex: A, p1: C, p2: D, label: a + '°', radius: 22 },
              { vertex: A, p1: B, p2: C, label: 'x°', radius: 20 }
            ],
            pointLabels: [A, B, C, D]
          }
        };
        return {
          question: `다음 그림과 같은 평행사변형 $${A}${B}${C}${D}$에서 $\\angle ${B}=${b}^\\circ$, $\\angle ${D}${A}${C}=${a}^\\circ$, $\\angle ${B}${A}${C}=x^\\circ$일 때, $x$의 값을 구하세요.`,
          figure: fig,
          answer: x,
          solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180^\\circ$이므로 $\\angle ${B}${A}${D}+\\angle ${B}=180^\\circ$이다. 따라서 $\\left(x+${a}\\right)+${b}=180$이므로 $x=${x}$이다.`
        };
      }
    }
  });

  return {
    unit: 'm2_quad',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h18m2quad01", "h18m2quad02", "h18m2quad03"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  T.push({
    id: 'x02m2quad05',
    gen(R) {
      const V = R.pick([['A', 'B', 'C', 'D'], ['E', 'F', 'G', 'H'], ['P', 'Q', 'R', 'S'], ['K', 'L', 'M', 'N']]);
      const [A, B, C, D] = V, O = 'O';
      const ang = R.pick([60, 65, 70, 75]);
      const t = ang * Math.PI / 180;
      const pB = [0, 0], pC = [10, 0], pA = [6 * Math.cos(t), 6 * Math.sin(t)], pD = [pA[0] + 10, pA[1]];
      const pO = [(pA[0] + pC[0]) / 2, (pA[1] + pC[1]) / 2];
      const mode = R.int(0, 2);

      if (mode === 0) {
        const useLeftRight = R.int(0, 1) === 0;
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [O]: P(pO[0], pO[1]) },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            pointLabels: [A, B, C, D, O],
            shade: false
          }
        };
        if (useLeftRight) {
          const box = `평행사변형 $${A}${B}${C}${D}$의 두 대각선의 교점을 $${O}$라 하자.\n$\\triangle ${O}${A}${B}$와 $\\triangle ${O}${C}${D}$에서 $\\overline{${A}${B}} \\parallel \\overline{${D}${C}}$이므로\n$\\angle ${O}${A}${B} =$ (가) (엇각), $\\angle ${O}${B}${A} =$ (나) (엇각)이고,\n평행사변형의 대변의 길이가 같으므로 $\\overline{${A}${B}} = \\overline{${C}${D}}$이다.\n따라서 $\\triangle ${O}${A}${B} \\equiv \\triangle ${O}${C}${D}$ ( (다) 합동)이므로\n$\\overline{${O}${A}} = \\overline{${O}${C}}$, $\\overline{${O}${B}} =$ (라) 이다.`;
          const cor = `(가) $\\angle ${O}${C}${D}$, (나) $\\angle ${O}${D}${C}$, (다) $\\mathrm{ASA}$, (라) $\\overline{${O}${D}}$`;
          const wrongs = [
            `(가) $\\angle ${O}${D}${C}$, (나) $\\angle ${O}${C}${D}$, (다) $\\mathrm{ASA}$, (라) $\\overline{${O}${D}}$`,
            `(가) $\\angle ${O}${C}${D}$, (나) $\\angle ${O}${D}${C}$, (다) $\\mathrm{SAS}$, (라) $\\overline{${O}${D}}$`,
            `(가) $\\angle ${O}${C}${D}$, (나) $\\angle ${O}${D}${C}$, (다) $\\mathrm{ASA}$, (라) $\\overline{${O}${C}}$`,
            `(가) $\\angle ${O}${C}${B}$, (나) $\\angle ${O}${D}${A}$, (다) $\\mathrm{ASA}$, (라) $\\overline{${O}${D}}$`
          ];
          const ch = H.choices(R, cor, wrongs);
          return {
            question: `다음은 평행사변형의 두 대각선이 서로 다른 것을 이등분함을 증명하는 과정입니다. (가)~(라)에 알맞은 것을 짝지은 것을 고르세요.\n${box}`,
            figure,
            choices: ch.choices,
            answer: ch.answer,
            solution: `$\\overline{${A}${B}} \\parallel \\overline{${D}${C}}$에서 엇각의 크기가 같으므로 $\\angle ${O}${A}${B} = \\angle ${O}${C}${D}$, $\\angle ${O}${B}${A} = \\angle ${O}${D}${C}$이고 $\\mathrm{ASA}$ 합동에 의해 $\\overline{${O}${B}} = \\overline{${O}${D}}$이다.`
          };
        } else {
          const box = `평행사변형 $${A}${B}${C}${D}$의 두 대각선의 교점을 $${O}$라 하면 $\\triangle ${O}${A}${D}$와 $\\triangle ${O}${C}${B}$에서\n$\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$이므로 $\\angle ${O}${A}${D} = \\angle ${O}${C}${B}$ ( (가) ),\n$\\angle ${O}${D}${A} =$ (나) (엇각)이고, $\\overline{${A}${D}} = \\overline{${C}${B}}$이므로\n$\\triangle ${O}${A}${D} \\equiv \\triangle ${O}${C}${B}$ ( (다) 합동)이다.\n따라서 $\\overline{${O}${A}} =$ (라) , $\\overline{${O}${D}} = \\overline{${O}${B}}$이다.`;
          const cor = `(가) 엇각, (나) $\\angle ${O}${B}${C}$, (다) $\\mathrm{ASA}$, (라) $\\overline{${O}${C}}$`;
          const wrongs = [
            `(가) 동위각, (나) $\\angle ${O}${B}${C}$, (다) $\\mathrm{ASA}$, (라) $\\overline{${O}${C}}$`,
            `(가) 엇각, (나) $\\angle ${O}${C}${B}$, (다) $\\mathrm{ASA}$, (라) $\\overline{${O}${C}}$`,
            `(가) 엇각, (나) $\\angle ${O}${B}${C}$, (다) $\\mathrm{SAS}$, (라) $\\overline{${O}${C}}$`,
            `(가) 엇각, (나) $\\angle ${O}${B}${C}$, (다) $\\mathrm{ASA}$, (라) $\\overline{${O}${B}}$`
          ];
          const ch = H.choices(R, cor, wrongs);
          return {
            question: `다음은 평행사변형의 두 대각선이 서로 다른 것을 이등분함을 설명하는 과정입니다. (가)~(라)에 들어갈 알맞은 것을 고르세요.\n${box}`,
            figure,
            choices: ch.choices,
            answer: ch.answer,
            solution: `평행선의 엇각의 성질로 $\\angle ${O}${A}${D} = \\angle ${O}${C}${B}$, $\\angle ${O}${D}${A} = \\angle ${O}${B}${C}$이므로 $\\mathrm{ASA}$ 합동이고 $\\overline{${O}${A}} = \\overline{${O}${C}}$이다.`
          };
        }
      } else if (mode === 1) {
        const useAC = R.int(0, 1) === 0;
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]) },
            segments: [[A, B], [B, C], [C, D], [D, A], useAC ? [A, C] : [B, D]],
            pointLabels: [A, B, C, D],
            shade: false
          }
        };
        if (useAC) {
          const box = `평행사변형 $${A}${B}${C}${D}$에서 대각선 $${A}${C}$를 그으면 $\\triangle ${A}${B}${C}$와 $\\triangle ${C}${D}${A}$에서\n$\\overline{${A}${B}} \\parallel \\overline{${D}${C}}$이므로 $\\angle ${B}${A}${C} =$ (가) (엇각),\n$\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$이므로 $\\angle ${A}${C}${B} =$ (나) (엇각)이고,\n(다) 는 공통이므로 $\\triangle ${A}${B}${C} \\equiv \\triangle ${C}${D}${A}$ ( (라) 합동)이다.\n따라서 $\\overline{${A}${B}} = \\overline{${C}${D}}$, $\\overline{${B}${C}} = \\overline{${D}${A}}$이다.`;
          const cor = `(가) $\\angle ${D}${C}${A}$, (나) $\\angle ${C}${A}${D}$, (다) $\\overline{${A}${C}}$, (라) $\\mathrm{ASA}$`;
          const wrongs = [
            `(가) $\\angle ${C}${A}${D}$, (나) $\\angle ${D}${C}${A}$, (다) $\\overline{${A}${C}}$, (라) $\\mathrm{ASA}$`,
            `(가) $\\angle ${D}${C}${A}$, (나) $\\angle ${C}${A}${D}$, (다) $\\overline{${B}${D}}$, (라) $\\mathrm{ASA}$`,
            `(가) $\\angle ${D}${C}${A}$, (나) $\\angle ${C}${A}${D}$, (다) $\\overline{${A}${C}}$, (라) $\\mathrm{SAS}$`,
            `(가) $\\angle ${D}${A}${C}$, (나) $\\angle ${B}${C}${A}$, (다) $\\overline{${A}${C}}$, (라) $\\mathrm{SSS}$`
          ];
          const ch = H.choices(R, cor, wrongs);
          return {
            question: `다음은 평행사변형의 두 쌍의 대변의 길이가 각각 같음을 증명하는 과정입니다. (가)~(라)에 알맞은 것을 고르세요.\n${box}`,
            figure,
            choices: ch.choices,
            answer: ch.answer,
            solution: `$\\overline{${A}${C}}$가 공통이고 양 끝각이 엇각으로 각각 같으므로 $\\triangle ${A}${B}${C} \\equiv \\triangle ${C}${D}${A}$ ($\\mathrm{ASA}$ 합동)이다.`
          };
        } else {
          const box = `평행사변형 $${A}${B}${C}${D}$에서 대각선 $${B}${D}$를 그으면 $\\triangle ${A}${B}${D}$와 $\\triangle ${C}${D}${B}$에서\n$\\overline{${A}${B}} \\parallel \\overline{${D}${C}}$이므로 $\\angle ${A}${B}${D} =$ (가) (엇각),\n$\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$이므로 $\\angle ${A}${D}${B} =$ (나) (엇각)이고,\n(다) 는 공통이므로 $\\triangle ${A}${B}${D} \\equiv \\triangle ${C}${D}${B}$ ( (라) 합동)이다.\n따라서 $\\overline{${A}${B}} = \\overline{${C}${D}}$, $\\overline{${A}${D}} = \\overline{${C}${B}}$이다.`;
          const cor = `(가) $\\angle ${C}${D}${B}$, (나) $\\angle ${C}${B}${D}$, (다) $\\overline{${B}${D}}$, (라) $\\mathrm{ASA}$`;
          const wrongs = [
            `(가) $\\angle ${C}${B}${D}$, (나) $\\angle ${C}${D}${B}$, (다) $\\overline{${B}${D}}$, (라) $\\mathrm{ASA}$`,
            `(가) $\\angle ${C}${D}${B}$, (나) $\\angle ${C}${B}${D}$, (다) $\\overline{${A}${C}}$, (라) $\\mathrm{ASA}$`,
            `(가) $\\angle ${C}${D}${B}$, (나) $\\angle ${C}${B}${D}$, (다) $\\overline{${B}${D}}$, (라) $\\mathrm{SAS}$`,
            `(가) $\\angle ${C}${D}${B}$, (나) $\\angle ${C}${B}${D}$, (다) $\\overline{${B}${D}}$, (라) $\\mathrm{SSS}$`
          ];
          const ch = H.choices(R, cor, wrongs);
          return {
            question: `다음은 평행사변형의 두 쌍의 대변의 길이가 각각 같음을 증명하는 과정입니다. (가)~(라)에 알맞은 것을 고르세요.\n${box}`,
            figure,
            choices: ch.choices,
            answer: ch.answer,
            solution: `$\\overline{${B}${D}}$가 공통이고 양 끝각이 엇각으로 각각 같으므로 $\\triangle ${A}${B}${D} \\equiv \\triangle ${C}${D}${B}$ ($\\mathrm{ASA}$ 합동)이다.`
          };
        }
      } else {
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [O]: P(pO[0], pO[1]) },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            pointLabels: [A, B, C, D, O],
            shade: false
          }
        };
        const wrongIdx = R.int(0, 4);
        const items = [
          [`$\\angle ${O}${A}${D} = \\angle ${O}${C}${B}$`, `$\\angle ${O}${A}${D} = \\angle ${O}${B}${C}$`],
          [`$\\angle ${O}${D}${A} = \\angle ${O}${B}${C}$`, `$\\angle ${O}${D}${A} = \\angle ${O}${C}${B}$`],
          [`$\\overline{${A}${D}} = \\overline{${C}${B}}$`, `$\\overline{${A}${D}} = \\overline{${A}${B}}$`],
          [`$\\mathrm{ASA}$ 합동`, `$\\mathrm{SAS}$ 합동`],
          [`$\\overline{${O}${A}} = \\overline{${O}${C}}$`, `$\\overline{${O}${A}} = \\overline{${O}${B}}$`]
        ];
        const disp = items.map((pair, i) => i === wrongIdx ? pair[1] : pair[0]);
        const labels = ['㉠', '㉡', '㉢', '㉣', '㉤'];
        const box = `평행사변형 $${A}${B}${C}${D}$의 두 대각선의 교점을 $${O}$라 할 때, $\\triangle ${O}${A}${D}$와 $\\triangle ${O}${C}${B}$에서\n$\\overline{${A}${D}} \\parallel \\overline{${B}${C}}$이므로 ㉠ ${disp[0]} (엇각), ㉡ ${disp[1]} (엇각)이고,\n평행사변형의 대변의 길이는 같으므로 ㉢ ${disp[2]}이다.\n따라서 $\\triangle ${O}${A}${D} \\equiv \\triangle ${O}${C}${B}$ (㉣ ${disp[3]})이므로\n㉤ ${disp[4]}, $\\overline{${O}${B}} = \\overline{${O}${D}}$이다.`;
        const cor = `${labels[wrongIdx]} ${disp[wrongIdx]}`;
        const wrongs = labels.map((l, i) => `${l} ${disp[i]}`).filter((_, i) => i !== wrongIdx);
        const ch = H.choices(R, cor, wrongs);
        return {
          question: `다음은 평행사변형의 두 대각선이 서로 다른 것을 이등분함을 증명하는 과정입니다. ㉠~㉤ 중 옳지 않은 것을 고르세요.\n${box}`,
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${labels[wrongIdx]}에는 ${items[wrongIdx][0]}${H.josa(items[wrongIdx][0], '이가')} 들어가야 하므로 옳지 않은 것은 ${labels[wrongIdx]}이다.`
        };
      }
    }
  });

  T.push({
    id: 'x02m2quad06',
    gen(R) {
      const V = R.pick([['A', 'B', 'C', 'D'], ['E', 'F', 'G', 'H'], ['P', 'Q', 'R', 'S']]);
      const [A, B, C, D] = V, O = 'O';
      const mode = R.int(0, 2);

      if (mode === 0) {
        const pB = [0, 0], pC = [10, 0], pA = [2.5, 6.5], pD = [12.5, 6.5], pO = [6.25, 3.25];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [O]: P(pO[0], pO[1]) },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            pointLabels: [A, B, C, D, O],
            shade: false
          }
        };
        const a = R.int(6, 12), b = R.int(6, 12);
        const goodConds = [
          `$\\angle ${C} = 90^{\\circ}$`,
          `$\\angle ${D} = 90^{\\circ}$`,
          `$\\overline{${A}${B}} \\perp \\overline{${B}${C}}$`,
          `$\\overline{${A}${D}} \\perp \\overline{${D}${C}}$`,
          `$\\overline{${O}${B}} = \\overline{${O}${C}}$`,
          `$\\overline{${O}${A}} = \\overline{${O}${D}}$`,
          `$\\overline{${A}${C}} = \\overline{${B}${D}} = ${2 * a}\\,\\mathrm{cm}$`,
          `$\\angle ${B}${A}${D} = \\angle ${A}${D}${C}$`
        ];
        const badConds = [
          `$\\overline{${A}${B}} = \\overline{${A}${D}} = ${a}\\,\\mathrm{cm}$`,
          `$\\overline{${A}${C}} \\perp \\overline{${B}${D}}$`,
          `$\\angle ${A}${O}${B} = 90^{\\circ}$`,
          `$\\overline{${O}${A}} = \\overline{${O}${C}} = ${a}\\,\\mathrm{cm}$`,
          `$\\angle ${A} = \\angle ${C} = 110^{\\circ}$`,
          `$\\angle ${B}${A}${C} = \\angle ${D}${A}${C}$`,
          `$\\overline{${A}${D}} = ${a}\\,\\mathrm{cm}$, $\\overline{${B}${D}} = ${a + 3}\\,\\mathrm{cm}$, $\\overline{${A}${C}} = ${a + 1}\\,\\mathrm{cm}$`
        ];
        const askTrue = R.int(0, 1) === 0;
        if (askTrue) {
          const cor = R.pick(goodConds);
          const ch = H.choices(R, cor, R.sample(badConds, 4));
          return {
            question: `다음 그림과 같이 두 대각선의 교점이 $${O}$인 평행사변형 $${A}${B}${C}${D}$가 직사각형이 되기 위한 조건으로 알맞은 것을 고르세요.`,
            figure,
            choices: ch.choices,
            answer: ch.answer,
            solution: `평행사변형에서 한 내각이 직각이거나 두 대각선의 길이가 같으면 직사각형이 되므로 알맞은 조건은 ${cor}이다.`
          };
        } else {
          const cor = R.pick(badConds);
          const ch = H.choices(R, cor, R.sample(goodConds, 4));
          return {
            question: `다음 그림과 같이 두 대각선의 교점이 $${O}$인 평행사변형 $${A}${B}${C}${D}$가 직사각형이 되기 위한 조건이 아닌 것을 고르세요.`,
            figure,
            choices: ch.choices,
            answer: ch.answer,
            solution: `${cor}${H.josa(cor, '은는')} 평행사변형이 직사각형이 되는 조건이 아니다.`
          };
        }
      } else if (mode === 1) {
        const pB = [0, 0], pC = [10, 0], pA = [0, 6.5], pD = [10, 6.5];
        const vIdx = R.int(0, 3);
        const givenV = V[vIdx], adjV = V[(vIdx + 1) % 4], oppV = V[(vIdx + 2) % 4], adj2V = V[(vIdx + 3) % 4];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]) },
            segments: [[A, B], [B, C], [C, D], [D, A]],
            rightAngles: [{ vertex: B, p1: A, p2: C }],
            pointLabels: [A, B, C, D],
            shade: false
          }
        };
        const box = `$\\angle ${givenV} = 90^{\\circ}$인 평행사변형 $${A}${B}${C}${D}$에서\n이웃하는 두 내각의 크기의 합은 $180^{\\circ}$이므로 $\\angle ${adjV} = 180^{\\circ} - \\angle ${givenV} =$ (가) 이다.\n또한, 평행사변형의 두 쌍의 대각의 크기는 각각 같으므로\n$\\angle ${givenV} = \\angle ${oppV}$, $\\angle ${adjV} =$ (나) 이다.\n따라서 $\\angle ${A} = \\angle ${B} = \\angle ${C} = \\angle ${D} = 90^{\\circ}$이므로 $\\square ${A}${B}${C}${D}$는 (다) 이다.`;
        const cor = `(가) $90^{\\circ}$, (나) $\\angle ${adj2V}$, (다) 직사각형`;
        const wrongs = [
          `(가) $90^{\\circ}$, (나) $\\angle ${oppV}$, (다) 직사각형`,
          `(가) $180^{\\circ}$, (나) $\\angle ${adj2V}$, (다) 직사각형`,
          `(가) $90^{\\circ}$, (나) $\\angle ${adj2V}$, (다) 마름모`,
          `(가) $90^{\\circ}$, (나) $\\angle ${givenV}$, (다) 정사각형`
        ];
        const ch = H.choices(R, cor, wrongs);
        return {
          question: `다음은 한 내각이 직각인 평행사변형은 직사각형임을 설명하는 과정입니다. (가), (나), (다)에 알맞은 것을 짝지은 것을 고르세요.\n${box}`,
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\angle ${adjV} = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$이고 대각의 크기가 같으므로 $\\angle ${adjV} = \\angle ${adj2V}$가 되어 네 내각이 모두 $90^{\\circ}$인 직사각형이다.`
        };
      } else {
        const pB = [0, 0], pC = [10, 0], pA = [0, 6.5], pD = [10, 6.5];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]) },
            segments: [[A, B], [B, C], [C, D], [D, A], [A, C], [B, D]],
            pointLabels: [A, B, C, D],
            shade: false
          }
        };
        const box = `평행사변형 $${A}${B}${C}${D}$에서 $\\overline{${A}${C}} = \\overline{${D}${B}}$라 하자.\n$\\triangle ${A}${B}${C}$와 $\\triangle ${D}${C}${B}$에서\n$\\overline{${A}${B}} =$ (가) , $\\overline{${A}${C}} = \\overline{${D}${B}}$, $\\overline{${B}${C}}$는 공통이므로\n$\\triangle ${A}${B}${C} \\equiv \\triangle ${D}${C}${B}$ ( (나) 합동)이다.\n따라서 $\\angle ${A}${B}${C} = \\angle ${D}${C}${B}$이고, $\\overline{${A}${B}} \\parallel \\overline{${D}${C}}$에서 $\\angle ${A}${B}${C} + \\angle ${D}${C}${B} = 180^{\\circ}$이므로\n$\\angle ${A}${B}${C} = \\angle ${D}${C}${B} =$ (다) 이다. 따라서 네 내각이 모두 직각이므로 직사각형이다.`;
        const cor = `(가) $\\overline{${D}${C}}$, (나) $\\mathrm{SSS}$, (다) $90^{\\circ}$`;
        const wrongs = [
          `(가) $\\overline{${D}${C}}$, (나) $\\mathrm{SAS}$, (다) $90^{\\circ}$`,
          `(가) $\\overline{${A}${D}}$, (나) $\\mathrm{SSS}$, (다) $90^{\\circ}$`,
          `(가) $\\overline{${D}${C}}$, (나) $\\mathrm{SSS}$, (다) $180^{\\circ}$`,
          `(가) $\\overline{${B}${C}}$, (나) $\\mathrm{ASA}$, (다) $90^{\\circ}$`
        ];
        const ch = H.choices(R, cor, wrongs);
        return {
          question: `다음은 두 대각선의 길이가 같은 평행사변형은 직사각형임을 증명하는 과정입니다. (가), (나), (다)에 들어갈 알맞은 것을 고르세요.\n${box}`,
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: `평행사변형의 대변의 길이는 같으므로 $\\overline{${A}${B}} = \\overline{${D}${C}}$이고 세 변의 길이가 각각 같으므로 $\\mathrm{SSS}$ 합동이며, $\\angle ${A}${B}${C} = \\angle ${D}${C}${B} = 90^{\\circ}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'x02m2quad07',
    gen(R) {
      const V = R.pick([['A', 'B', 'C', 'D'], ['E', 'F', 'G', 'H']]);
      const [A, B, C, D] = V, pName = 'P';
      const pB = [0, 0], pC = [12, 0], pA = [3, 8], pD = [15, 8], pP = [6.5, 4.5];
      const mode = R.int(0, 3);

      if (mode === 0) {
        const sTop = R.int(8, 25), sBot = R.int(10, 28);
        const half = sTop + sBot;
        const sLeft = R.int(7, half - 6);
        const sRight = half - sLeft;
        const askWhich = R.int(0, 1);
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [pName]: P(pP[0], pP[1]) },
            shades: [{ points: askWhich === 0 ? [pName, C, D] : [A, pName, D], fill: '#d9d9d9' }],
            segments: [[A, B], [B, C], [C, D], [D, A], [A, pName], [B, pName], [C, pName], [D, pName]],
            pointLabels: [A, B, C, D, pName]
          }
        };
        if (askWhich === 0) {
          return {
            question: `다음 그림과 같이 평행사변형 $${A}${B}${C}${D}$의 내부의 한 점 $${pName}$에 대하여 $\\triangle ${A}${pName}${D} = ${sTop}\\,\\mathrm{cm^2}$, $\\triangle ${pName}${B}${C} = ${sBot}\\,\\mathrm{cm^2}$, $\\triangle ${A}${B}${pName} = ${sLeft}\\,\\mathrm{cm^2}$일 때, $\\triangle ${pName}${C}${D}$의 넓이는 몇 $\\mathrm{cm^2}$인지 구하세요.`,
            figure,
            answer: sRight,
            solution: `$\\triangle ${A}${B}${pName} + \\triangle ${pName}${C}${D} = \\triangle ${A}${pName}${D} + \\triangle ${pName}${B}${C}$이므로 $${sLeft} + \\triangle ${pName}${C}${D} = ${sTop} + ${sBot} = ${half}$에서 $\\triangle ${pName}${C}${D} = ${sRight}\\,\\mathrm{cm^2}$이다.`
          };
        } else {
          return {
            question: `다음 그림과 같이 평행사변형 $${A}${B}${C}${D}$의 내부의 한 점 $${pName}$에 대하여 $\\triangle ${A}${B}${pName} = ${sLeft}\\,\\mathrm{cm^2}$, $\\triangle ${pName}${C}${D} = ${sRight}\\,\\mathrm{cm^2}$, $\\triangle ${pName}${B}${C} = ${sBot}\\,\\mathrm{cm^2}$일 때, $\\triangle ${A}${pName}${D}$의 넓이는 몇 $\\mathrm{cm^2}$인지 구하세요.`,
            figure,
            answer: sTop,
            solution: `$\\triangle ${A}${pName}${D} + \\triangle ${pName}${B}${C} = \\triangle ${A}${B}${pName} + \\triangle ${pName}${C}${D}$이므로 $\\triangle ${A}${pName}${D} + ${sBot} = ${sLeft} + ${sRight} = ${half}$에서 $\\triangle ${A}${pName}${D} = ${sTop}\\,\\mathrm{cm^2}$이다.`
          };
        }
      } else if (mode === 1) {
        const half = R.int(18, 45);
        const total = 2 * half;
        const s1 = R.int(6, half - 5);
        const s2 = half - s1;
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [pName]: P(pP[0], pP[1]) },
            shades: [{ points: [A, B, pName], fill: '#d9d9d9' }, { points: [pName, C, D], fill: '#d9d9d9' }],
            segments: [[A, B], [B, C], [C, D], [D, A], [A, pName], [B, pName], [C, pName], [D, pName]],
            pointLabels: [A, B, C, D, pName]
          }
        };
        const askTotal = R.int(0, 1) === 0;
        if (askTotal) {
          return {
            question: `다음 그림과 같이 평행사변형 $${A}${B}${C}${D}$의 내부의 한 점 $${pName}$에 대하여 $\\triangle ${pName}${A}${B} = ${s1}\\,\\mathrm{cm^2}$, $\\triangle ${pName}${C}${D} = ${s2}\\,\\mathrm{cm^2}$일 때, 평행사변형 $${A}${B}${C}${D}$의 넓이는 몇 $\\mathrm{cm^2}$인지 구하세요.`,
            figure,
            answer: total,
            solution: `$\\triangle ${pName}${A}${B} + \\triangle ${pName}${C}${D} = \\frac{1}{2}\\square ${A}${B}${C}${D}$이므로 $\\square ${A}${B}${C}${D} = 2 \\times (${s1} + ${s2}) = ${total}\\,\\mathrm{cm^2}$이다.`
          };
        } else {
          return {
            question: `다음 그림과 같이 넓이가 $${total}\\,\\mathrm{cm^2}$인 평행사변형 $${A}${B}${C}${D}$의 내부의 한 점 $${pName}$에 대하여 $\\triangle ${pName}${A}${B}$의 넓이가 $${s1}\\,\\mathrm{cm^2}$일 때, $\\triangle ${pName}${C}${D}$의 넓이는 몇 $\\mathrm{cm^2}$인지 구하세요.`,
            figure,
            answer: s2,
            solution: `$\\triangle ${pName}${A}${B} + \\triangle ${pName}${C}${D} = \\frac{1}{2}\\square ${A}${B}${C}${D} = ${half}\\,\\mathrm{cm^2}$이므로 $\\triangle ${pName}${C}${D} = ${half} - ${s1} = ${s2}\\,\\mathrm{cm^2}$이다.`
          };
        }
      } else if (mode === 2) {
        const w = R.int(6, 15) * 2;
        const h = R.int(5, 12);
        const half = (w * h) / 2;
        const sGiven = R.int(8, half - 6);
        const ans = half - sGiven;
        const pH = [pD[0], 0];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [pName]: P(pP[0], pP[1]), H: P(pH[0], pH[1]) },
            shades: [{ points: [A, B, pName], fill: '#d9d9d9' }],
            segments: [[A, B], [B, C], [C, D], [D, A], [A, pName], [B, pName], [C, pName], [D, pName]],
            dashedSegments: [[D, 'H'], [C, 'H']],
            rightAngles: [{ vertex: 'H', p1: D, p2: C }],
            dims: [
              { from: A, to: D, label: w + ' cm', side: 'top', bulge: 16 },
              { from: D, to: 'H', label: h + ' cm', side: 'right', bulge: 16 }
            ],
            pointLabels: [A, B, C, D, pName]
          }
        };
        return {
          question: `다음 그림과 같이 밑변의 길이가 $${w}\\,\\mathrm{cm}$이고 높이가 $${h}\\,\\mathrm{cm}$인 평행사변형 $${A}${B}${C}${D}$의 내부에 한 점 $${pName}$를 잡았습니다. $\\triangle ${pName}${C}${D}$의 넓이가 $${sGiven}\\,\\mathrm{cm^2}$일 때, $\\triangle ${pName}${A}${B}$의 넓이는 몇 $\\mathrm{cm^2}$인지 구하세요.`,
          figure,
          answer: ans,
          solution: `$\\square ${A}${B}${C}${D}$의 넓이는 $${w} \\times ${h} = ${w * h}\\,\\mathrm{cm^2}$이고 $\\triangle ${pName}${A}${B} + \\triangle ${pName}${C}${D} = \\frac{1}{2} \\times ${w * h} = ${half}\\,\\mathrm{cm^2}$이므로 $\\triangle ${pName}${A}${B} = ${half} - ${sGiven} = ${ans}\\,\\mathrm{cm^2}$이다.`
        };
      } else {
        const m = R.int(1, 4), n = R.int(1, 4);
        const k = R.int(3, 8);
        const half = (m + n) * k;
        const total = 2 * half;
        const ans = m * k;
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]), [pName]: P(pP[0], pP[1]) },
            shades: [{ points: [A, pName, D], fill: '#d9d9d9' }],
            segments: [[A, B], [B, C], [C, D], [D, A], [A, pName], [B, pName], [C, pName], [D, pName]],
            pointLabels: [A, B, C, D, pName]
          }
        };
        return {
          question: `다음 그림과 같이 넓이가 $${total}\\,\\mathrm{cm^2}$인 평행사변형 $${A}${B}${C}${D}$의 내부의 한 점 $${pName}$에 대하여 $\\triangle ${A}${pName}${D} : \\triangle ${pName}${B}${C} = ${m} : ${n}$일 때, $\\triangle ${A}${pName}${D}$의 넓이는 몇 $\\mathrm{cm^2}$인지 구하세요.`,
          figure,
          answer: ans,
          solution: `$\\triangle ${A}${pName}${D} + \\triangle ${pName}${B}${C} = \\frac{1}{2}\\square ${A}${B}${C}${D} = ${half}\\,\\mathrm{cm^2}$이므로 $\\triangle ${A}${pName}${D} = ${half} \\times \\frac{${m}}{${m}+${n}} = ${ans}\\,\\mathrm{cm^2}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'x02m2quad08',
    gen(R) {
      const V = R.pick([['A', 'B', 'C', 'D'], ['E', 'F', 'G', 'H']]);
      const [A, B, C, D] = V;
      const M = ['P', 'Q', 'R', 'S'];
      const [P1, Q1, R1, S1] = M;
      const mode = R.int(0, 3);

      if (mode === 0) {
        const kind = R.int(0, 5);
        const items = [
          ['사각형', '평행사변형', [1.5, 6.5], [0, 0], [11, 0], [9.5, 7.5]],
          ['평행사변형', '평행사변형', [2.5, 6.5], [0, 0], [10, 0], [12.5, 6.5]],
          ['직사각형', '마름모', [0, 6.5], [0, 0], [10, 0], [10, 6.5]],
          ['마름모', '직사각형', [5, 7], [0, 3.5], [5, 0], [10, 3.5]],
          ['정사각형', '정사각형', [0, 8], [0, 0], [8, 0], [8, 8]],
          ['등변사다리꼴', '마름모', [2.5, 6.5], [0, 0], [10, 0], [7.5, 6.5]]
        ];
        const [origName, resName, pA, pB, pC, pD] = items[kind];
        const pP = [(pA[0] + pB[0]) / 2, (pA[1] + pB[1]) / 2];
        const pQ = [(pB[0] + pC[0]) / 2, (pB[1] + pC[1]) / 2];
        const pR = [(pC[0] + pD[0]) / 2, (pC[1] + pD[1]) / 2];
        const pS = [(pD[0] + pA[0]) / 2, (pD[1] + pA[1]) / 2];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]),
              [P1]: P(pP[0], pP[1]), [Q1]: P(pQ[0], pQ[1]), [R1]: P(pR[0], pR[1]), [S1]: P(pS[0], pS[1])
            },
            shades: [{ points: [P1, Q1, R1, S1], fill: '#d9d9d9' }],
            segments: [[A, B], [B, C], [C, D], [D, A], [P1, Q1], [Q1, R1], [R1, S1], [S1, P1]],
            pointLabels: [A, B, C, D, P1, Q1, R1, S1]
          }
        };
        const allNames = ['사다리꼴', '평행사변형', '직사각형', '마름모', '정사각형', '등변사다리꼴'];
        const ch = H.choices(R, resName, allNames.filter(x => x !== resName));
        return {
          question: `다음 그림과 같은 ${origName} $${A}${B}${C}${D}$에서 네 변 $${A}${B}$, $${B}${C}$, $${C}${D}$, $${D}${A}$의 중점을 각각 $${P1}$, $${Q1}$, $${R1}$, $${S1}$라 할 때, 사각형 $${P1}${Q1}${R1}${S1}$는 어떤 사각형인지 가장 정확한 이름을 고르세요.`,
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${origName}의 각 변의 중점을 연결하여 만든 사각형은 ${resName}이다.`
        };
      } else if (mode === 1) {
        const sub = R.int(0, 3);
        const cases = [
          [`두 대각선이 서로 수직인 직사각형 $${A}${B}${C}${D}$`, '정사각형', '두 대각선이 수직인 직사각형은 정사각형이므로 각 변의 중점을 연결하면 정사각형이 된다.'],
          [`두 대각선의 길이가 서로 같은 마름모 $${A}${B}${C}${D}$`, '정사각형', '두 대각선의 길이가 같은 마름모는 정사각형이므로 각 변의 중점을 연결하면 정사각형이 된다.'],
          [`두 대각선의 길이가 서로 같은 사각형 $${A}${B}${C}${D}$`, '마름모', '두 대각선의 길이가 같은 사각형의 각 변의 중점을 연결하면 네 변의 길이가 모두 같은 마름모가 된다.'],
          [`두 대각선이 서로 직교하는 사각형 $${A}${B}${C}${D}$`, '직사각형', '두 대각선이 직교하는 사각형의 각 변의 중점을 연결하면 네 내각이 모두 직각인 직사각형이 된다.']
        ];
        const [desc, cor, sol] = cases[sub];
        const allNames = ['평행사변형', '직사각형', '마름모', '정사각형', '등변사다리꼴'];
        const ch = H.choices(R, cor, allNames.filter(x => x !== cor));
        return {
          question: `${desc}의 각 변의 중점을 차례대로 연결하여 만든 사각형은 어떤 사각형인지 가장 정확한 이름을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: sol
        };
      } else if (mode === 2) {
        const kind = R.int(0, 2);
        const d1 = R.int(5, 14) * 2;
        const d2 = kind === 1 ? R.int(5, 14) * 2 : d1;
        const pA = [2, 6.5], pB = [0, 0], pC = [10, 0], pD = [8, 6.5];
        const pP = [1, 3.25], pQ = [5, 0], pR = [9, 3.25], pS = [5, 6.5];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [D]: P(pD[0], pD[1]),
              [P1]: P(pP[0], pP[1]), [Q1]: P(pQ[0], pQ[1]), [R1]: P(pR[0], pR[1]), [S1]: P(pS[0], pS[1])
            },
            shades: [{ points: [P1, Q1, R1, S1], fill: '#d9d9d9' }],
            segments: [[A, B], [B, C], [C, D], [D, A], [P1, Q1], [Q1, R1], [R1, S1], [S1, P1], [A, C], [B, D]],
            pointLabels: [A, B, C, D, P1, Q1, R1, S1]
          }
        };
        if (kind === 0) {
          const ans = 2 * d1;
          return {
            question: `다음 그림과 같이 대각선 $${A}${C}$의 길이가 $${d1}\\,\\mathrm{cm}$인 등변사다리꼴 $${A}${B}${C}${D}$의 네 변의 중점을 각각 $${P1}$, $${Q1}$, $${R1}$, $${S1}$라 할 때, 사각형 $${P1}${Q1}${R1}${S1}$의 둘레의 길이는 몇 $\\mathrm{cm}$인지 구하세요.`,
            figure,
            answer: ans,
            solution: `등변사다리꼴의 두 대각선의 길이는 같으므로 $\\overline{${A}${C}} = \\overline{${B}${D}} = ${d1}\\,\\mathrm{cm}$이고, $\\square ${P1}${Q1}${R1}${S1}$는 한 변의 길이가 $\\frac{1}{2}\\overline{${A}${C}} = ${d1 / 2}\\,\\mathrm{cm}$인 마름모이므로 둘레의 길이는 $4 \\times ${d1 / 2} = ${ans}\\,\\mathrm{cm}$이다.`
          };
        } else if (kind === 1) {
          const ans = d1 + d2;
          return {
            question: `다음 그림과 같은 사각형 $${A}${B}${C}${D}$에서 $\\overline{${A}${C}} = ${d1}\\,\\mathrm{cm}$, $\\overline{${B}${D}} = ${d2}\\,\\mathrm{cm}$일 때, 네 변의 중점 $${P1}$, $${Q1}$, $${R1}$, $${S1}$를 연결하여 만든 사각형 $${P1}${Q1}${R1}${S1}$의 둘레의 길이는 몇 $\\mathrm{cm}$인지 구하세요.`,
            figure,
            answer: ans,
            solution: `$\\overline{${P1}${S1}} = \\overline{${Q1}${R1}} = \\frac{1}{2}\\overline{${B}${D}} = ${d2 / 2}\\,\\mathrm{cm}$, $\\overline{${P1}${Q1}} = \\overline{${S1}${R1}} = \\frac{1}{2}\\overline{${A}${C}} = ${d1 / 2}\\,\\mathrm{cm}$이므로 $\\square ${P1}${Q1}${R1}${S1}$의 둘레의 길이는 $${d1} + ${d2} = ${ans}\\,\\mathrm{cm}$이다.`
          };
        } else {
          const ans = 2 * d1;
          return {
            question: `다음 그림과 같이 한 대각선 $${B}${D}$의 길이가 $${d1}\\,\\mathrm{cm}$인 직사각형 $${A}${B}${C}${D}$의 각 변의 중점을 연결하여 만든 마름모 $${P1}${Q1}${R1}${S1}$의 둘레의 길이는 몇 $\\mathrm{cm}$인지 구하세요.`,
            figure,
            answer: ans,
            solution: `직사각형의 두 대각선의 길이는 같으므로 $\\overline{${A}${C}} = \\overline{${B}${D}} = ${d1}\\,\\mathrm{cm}$이고, 마름모 $${P1}${Q1}${R1}${S1}$의 한 변의 길이는 $${d1 / 2}\\,\\mathrm{cm}$이므로 둘레의 길이는 $4 \\times ${d1 / 2} = ${ans}\\,\\mathrm{cm}$이다.`
          };
        }
      } else {
        const trueStmts = [
          '등변사다리꼴의 각 변의 중점을 연결하여 만든 사각형은 마름모이다.',
          '마름모의 각 변의 중점을 연결하여 만든 사각형은 직사각형이다.',
          '직사각형의 각 변의 중점을 연결하여 만든 사각형은 마름모이다.',
          '정사각형의 각 변의 중점을 연결하여 만든 사각형은 정사각형이다.',
          '평행사변형의 각 변의 중점을 연결하여 만든 사각형은 평행사변형이다.',
          '어떤 사각형이든 각 변의 중점을 연결하여 만든 사각형은 항상 평행사변형이다.'
        ];
        const falseStmts = [
          '직사각형의 각 변의 중점을 연결하여 만든 사각형은 직사각형이다.',
          '마름모의 각 변의 중점을 연결하여 만든 사각형은 마름모이다.',
          '등변사다리꼴의 각 변의 중점을 연결하여 만든 사각형은 직사각형이다.',
          '평행사변형의 각 변의 중점을 연결하여 만든 사각형은 항상 마름모이다.',
          '사다리꼴의 각 변의 중점을 연결하여 만든 사각형은 항상 직사각형이다.',
          '마름모의 각 변의 중점을 연결하여 만든 사각형은 정사각형이다.'
        ];
        const askFalse = R.int(0, 1) === 0;
        if (askFalse) {
          const cor = R.pick(falseStmts);
          const ch = H.choices(R, cor, R.sample(trueStmts, 4));
          return {
            question: `사각형의 각 변의 중점을 차례대로 연결하여 만든 사각형에 대한 설명으로 옳지 않은 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `직사각형과 등변사다리꼴의 각 변의 중점을 연결하면 마름모가 되고, 마름모의 각 변의 중점을 연결하면 직사각형이 되므로 「${cor}」는 옳지 않다.`
          };
        } else {
          const cor = R.pick(trueStmts);
          const ch = H.choices(R, cor, R.sample(falseStmts, 4));
          return {
            question: `사각형의 각 변의 중점을 차례대로 연결하여 만든 사각형에 대한 설명으로 항상 옳은 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `「${cor}」는 항상 참이다.`
          };
        }
      }
    }
  });

  return {
    unit: 'm2_quad',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["x02m2quad05","x02m2quad06","x02m2quad07","x02m2quad08"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'x26m2quad01',
    gen(R) {
      const mode = R.int(0, 3);
      const [m, n] = R.pick([[1, 2], [1, 3], [2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [1, 4]]);
      const k = R.int(2, 6);
      const sAOD = k * m * m, sAOB = k * m * n, sDOC = k * m * n, sBOC = k * n * n;
      const sABCD = k * (m + n) * (m + n);
      const B = [0, 0], C = [12, 0], A = [2.5, 8], D = [2.5 + 12 * m / n, 8];
      const t = m / (m + n), O = [A[0] + t * (C[0] - A[0]), A[1] + t * (C[1] - A[1])];
      const basePts = { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), O: P(O[0], O[1]) };
      const baseSegs = [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C'], ['B', 'D']];
      const baseLbls = [{ point: 'A', dx: -10, dy: -10 }, { point: 'B', dx: -10, dy: 10 }, { point: 'C', dx: 10, dy: 10 }, { point: 'D', dx: 10, dy: -10 }, { point: 'O', dx: 0, dy: 14 }];

      if (mode === 0) {
        const askIdx = R.int(0, 3);
        const pairs = [
          ['\\triangle ABC', '$\\triangle DBC$', ['A', 'B', 'C'], '$\\overline{AD} \\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$가 공통이고 높이가 같은 $\\triangle ABC$와 $\\triangle DBC$의 넓이가 같다.'],
          ['\\triangle DBC', '$\\triangle ABC$', ['D', 'B', 'C'], '$\\overline{AD} \\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$가 공통이고 높이가 같은 $\\triangle DBC$와 $\\triangle ABC$의 넓이가 같다.'],
          ['\\triangle ABD', '$\\triangle ACD$', ['A', 'B', 'D'], '$\\overline{AD} \\parallel \\overline{BC}$이므로 밑변 $\\overline{AD}$가 공통이고 높이가 같은 $\\triangle ABD$와 $\\triangle ACD$의 넓이가 같다.'],
          ['\\triangle OAB', '$\\triangle ODC$', ['O', 'A', 'B'], '$\\triangle ABD = \\triangle ACD$에서 공통부분인 $\\triangle OAD$를 빼면 $\\triangle OAB = \\triangle ODC$이다.']
        ];
        const [given, ansStr, shadePts, sol] = pairs[askIdx];
        const wrongs = ['$\\triangle OAD$', '$\\triangle OBC$', '$\\triangle ABC$', '$\\triangle DBC$', '$\\triangle ABD$', '$\\triangle ACD$', '$\\triangle OAB$', '$\\triangle ODC$'].filter(x => x !== ansStr && x !== '$' + given + '$');
        const ch = H.choices(R, ansStr, wrongs);
        return {
          question: `다음 그림과 같이 $\\overline{AD} \\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선의 교점을 $O$라 할 때, ${H.m(given, '과와')} 넓이가 항상 같은 삼각형을 고르세요.`,
          figure: { tool: 'drawGeometryP36A', input: { points: basePts, segments: baseSegs, shades: [{ points: shadePts, fill: '#d9d9d9' }], parallels: [{ from: 'A', to: 'D', count: 1 }, { from: 'B', to: 'C', count: 1 }], pointLabels: baseLbls } },
          choices: ch.choices,
          answer: ch.answer,
          solution: sol
        };
      }
      if (mode === 1) {
        const sub = R.int(0, 1);
        const ans = sub === 0 ? sAOB + sDOC : sBOC - sAOD;
        const askText = sub === 0 ? '$\\triangle OAB$와 $\\triangle ODC$의 넓이의 합을' : '$\\triangle OBC$와 $\\triangle OAD$의 넓이의 차를';
        const shadePts = sub === 0 ? [['O', 'A', 'B'], ['O', 'D', 'C']] : [['O', 'B', 'C']];
        return {
          question: `다음 그림과 같이 $\\overline{AD} \\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선의 교점을 $O$라 하자. $\\overline{AO} : \\overline{OC} = ${m} : ${n}$이고 $\\triangle OBC$의 넓이가 $${sBOC}\\text{ cm}^2$일 때, ${askText} 구하세요. (단위는 빼고 답만 쓰세요.)`,
          figure: { tool: 'drawGeometryP36A', input: { points: basePts, segments: baseSegs, shades: shadePts.map(p => ({ points: p, fill: '#d9d9d9' })), pointLabels: baseLbls } },
          answer: ans,
          solution: `$\\overline{AO} : \\overline{OC} = ${m} : ${n}$이므로 $\\triangle OAB = \\triangle ODC = \\frac{${m}}{${n}}\\triangle OBC = ${sAOB}\\text{ cm}^2$이고, $\\overline{DO} : \\overline{OB} = ${m} : ${n}$이므로 $\\triangle OAD = \\frac{${m}}{${n}}\\triangle OAB = ${sAOD}\\text{ cm}^2$이다. 따라서 구하는 값은 $${ans}$이다.`
        };
      }
      if (mode === 2) {
        const sub = R.int(0, 1);
        const ans = sub === 0 ? sABCD : sAOB + sBOC;
        const askText = sub === 0 ? '사다리꼴 $ABCD$의 넓이를' : '$\\triangle ABC$의 넓이를';
        return {
          question: `다음 그림과 같이 $\\overline{AD} \\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선의 교점을 $O$라 하자. $\\overline{OD} : \\overline{OB} = ${m} : ${n}$이고 $\\triangle OAB$의 넓이가 $${sAOB}\\text{ cm}^2$일 때, ${askText} 구하세요. (단위는 빼고 답만 쓰세요.)`,
          figure: { tool: 'drawGeometryP36A', input: { points: basePts, segments: baseSegs, shades: [{ points: ['O', 'A', 'B'], fill: '#d9d9d9' }], pointLabels: baseLbls } },
          answer: ans,
          solution: `$\\overline{OD} : \\overline{OB} = ${m} : ${n}$이므로 $\\triangle OAD = \\frac{${m}}{${n}}\\triangle OAB = ${sAOD}\\text{ cm}^2$이다. 또한 $\\overline{AO} : \\overline{OC} = ${m} : ${n}$이고 $\\triangle ODC = \\triangle OAB = ${sAOB}\\text{ cm}^2$이므로 $\\triangle OBC = \\frac{${n}}{${m}}\\triangle OAB = ${sBOC}\\text{ cm}^2$이다. 따라서 구하는 넓이는 $${ans}\\text{ cm}^2$이다.`
        };
      }
      const givenTri = R.int(0, 1);
      const gVal = givenTri === 0 ? sAOD : sBOC;
      const gName = givenTri === 0 ? '\\triangle OAD' : '\\triangle OBC';
      const ans = sABCD;
      return {
        question: `다음 그림과 같이 $\\overline{AD} \\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선의 교점을 $O$라 하자. $\\overline{AO} : \\overline{OC} = ${m} : ${n}$이고 $${gName} = ${gVal}\\text{ cm}^2$일 때, 사다리꼴 $ABCD$의 넓이를 구하세요. (단위는 빼고 답만 쓰세요.)`,
        figure: { tool: 'drawGeometryP36A', input: { points: basePts, segments: baseSegs, shades: [{ points: ['A', 'B', 'C', 'D'], fill: '#d9d9d9' }], pointLabels: baseLbls } },
        answer: ans,
        solution: `$\\overline{AO} : \\overline{OC} = \\overline{DO} : \\overline{OB} = ${m} : ${n}$이므로 $\\triangle OAD = ${sAOD}\\text{ cm}^2$, $\\triangle OAB = \\triangle ODC = ${sAOB}\\text{ cm}^2$, $\\triangle OBC = ${sBOC}\\text{ cm}^2$이다. 따라서 사다리꼴 $ABCD$의 넓이는 $${sAOD} + ${sAOB} + ${sDOC} + ${sBOC} = ${ans}\\text{ cm}^2$이다.`
      };
    }
  });

  T.push({
    id: 'x26m2quad02',
    gen(R) {
      const mode = R.int(0, 3);
      const ad = R.int(3, 12);
      const ab = R.int(4, 14);
      const bc = ad + ab;
      const perim = ad + bc + 2 * ab;
      const giveA = R.int(0, 1) === 0;
      const angShow = giveA ? 120 : 60;
      const angAt = giveA ? 'A' : 'B';
      const angFrom = giveA ? 'B' : 'C';
      const angTo = giveA ? 'D' : 'A';

      const makeFig = (topTxt, sideTxt, botTxt) => {
        const sides = [];
        if (topTxt) sides.push({ a: 'A', b: 'D', text: topTxt, of: ['A', 'B', 'C', 'D'] });
        if (sideTxt) sides.push({ a: 'A', b: 'B', text: sideTxt, of: ['A', 'B', 'C', 'D'] });
        if (botTxt) sides.push({ a: 'B', b: 'C', text: botTxt, of: ['A', 'B', 'C', 'D'] });
        return {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['B', 'C'], len: 150, dir: 0 },
              { p: 'A', at: 'B', from: 'C', turn: -60, len: 75 },
              { p: 'D', at: 'C', from: 'B', turn: 60, len: 75 }
            ],
            polys: [{ pts: ['A', 'B', 'C', 'D'] }],
            marks: [{ at: angAt, a: angFrom, b: angTo, v: angShow, show: angShow + '°' }],
            sides
          }
        };
      };

      if (mode === 0) {
        return {
          question: `다음 그림과 같이 $\\overline{AD} \\parallel \\overline{BC}$인 등변사다리꼴 $ABCD$에서 $\\overline{AD} = ${ad}\\text{ cm}$, $\\overline{AB} = ${ab}\\text{ cm}$, $\\angle ${angAt} = ${angShow}^\\circ$일 때, 사각형 $ABCD$의 둘레의 길이를 구하세요. (단위는 빼고 답만 쓰세요.)`,
          figure: makeFig(ad + ' cm', ab + ' cm', null),
          answer: perim,
          solution: `점 $D$를 지나고 $\\overline{AB}$에 평행한 직선이 $\\overline{BC}$와 만나는 점을 $E$라 하면 $\\triangle DEC$는 한 변의 길이가 $${ab}\\text{ cm}$인 정삼각형이므로 $\\overline{BC} = ${ad} + ${ab} = ${bc}\\text{ cm}$이다. 따라서 등변사다리꼴 $ABCD$의 둘레의 길이는 $${ad} + ${bc} + ${ab} \\times 2 = ${perim}\\text{ cm}$이다.`
        };
      }
      if (mode === 1) {
        return {
          question: `다음 그림과 같이 $\\overline{AD} \\parallel \\overline{BC}$인 등변사다리꼴 $ABCD$에서 $\\overline{AD} = ${ad}\\text{ cm}$, $\\overline{BC} = ${bc}\\text{ cm}$, $\\angle ${angAt} = ${angShow}^\\circ$일 때, $\\overline{AB}$의 길이를 구하세요. (단위는 빼고 답만 쓰세요.)`,
          figure: makeFig(ad + ' cm', 'x cm', bc + ' cm'),
          answer: ab,
          solution: `점 $D$에서 $\\overline{AB}$에 평행한 선분을 그어 $\\overline{BC}$와 만나는 점을 $E$라 하면 사각형 $ABED$는 평행사변형이므로 $\\overline{BE} = \\overline{AD} = ${ad}\\text{ cm}$이다. $\\triangle DEC$는 정삼각형이므로 $\\overline{AB} = \\overline{DC} = \\overline{EC} = ${bc} - ${ad} = ${ab}\\text{ cm}$이다.`
        };
      }
      if (mode === 2) {
        return {
          question: `다음 그림과 같이 $\\overline{AD} \\parallel \\overline{BC}$인 등변사다리꼴 $ABCD$에서 $\\overline{AB} = ${ab}\\text{ cm}$, $\\overline{BC} = ${bc}\\text{ cm}$, $\\angle ${angAt} = ${angShow}^\\circ$일 때, $\\overline{AD}$의 길이를 구하세요. (단위는 빼고 답만 쓰세요.)`,
          figure: makeFig('x cm', ab + ' cm', bc + ' cm'),
          answer: ad,
          solution: `점 $D$에서 $\\overline{AB}$에 평행한 선분을 그어 $\\overline{BC}$와 만나는 점을 $E$라 하면 $\\triangle DEC$는 한 변의 길이가 $${ab}\\text{ cm}$인 정삼각형이므로 $\\overline{EC} = ${ab}\\text{ cm}$이다. 따라서 $\\overline{AD} = \\overline{BE} = ${bc} - ${ab} = ${ad}\\text{ cm}$이다.`
        };
      }
      const askSum = R.int(0, 1) === 0;
      const ans = askSum ? bc + ab : perim;
      const askStr = askSum ? '$\\overline{BC} + \\overline{CD}$의 값을' : '등변사다리꼴 $ABCD$의 둘레의 길이를';
      return {
        question: `다음 그림과 같이 $\\overline{AD} \\parallel \\overline{BC}$인 등변사다리꼴 $ABCD$에서 $\\overline{AD} = ${ad}\\text{ cm}$, $\\overline{AB} = ${ab}\\text{ cm}$, $\\angle ${angAt} = ${angShow}^\\circ$일 때, ${askStr} 구하세요. (단위는 빼고 답만 쓰세요.)`,
        figure: makeFig(ad + ' cm', ab + ' cm', null),
        answer: ans,
        solution: `점 $D$를 지나고 $\\overline{AB}$에 평행한 직선이 $\\overline{BC}$와 만나는 점을 $E$라 하면 $\\triangle DEC$는 정삼각형이므로 $\\overline{CD} = \\overline{AB} = ${ab}\\text{ cm}$이고 $\\overline{BC} = ${ad} + ${ab} = ${bc}\\text{ cm}$이다. 따라서 구하는 값은 $${ans}$이다.`
      };
    }
  });

  T.push({
    id: 'x26m2quad03',
    gen(R) {
      const mode = R.int(0, 4);
      const ab = R.int(6, 12), bc = R.int(10, 18);
      const angB = R.pick([60, 64, 68, 70, 72, 76]);
      const rad = angB * Math.PI / 180;
      const B = [0, 0], C = [12, 0], A = [7 * Math.cos(rad), 7 * Math.sin(rad)], D = [A[0] + 12, A[1]];

      if (mode === 0) {
        const E = [A[0] + 7, A[1]], F = [12 - 7, 0];
        const askType = R.int(0, 1);
        const ed = bc - ab, df = ab;
        const ans = askType === 0 ? 2 * (ed + df) : ed;
        const askStr = askType === 0 ? '사각형 $EBFD$의 둘레의 길이를' : '$\\overline{BF}$의 길이를';
        return {
          question: `다음 그림과 같이 $\\overline{AB} = ${ab}\\text{ cm}$, $\\overline{BC} = ${bc}\\text{ cm}$인 평행사변형 $ABCD$에서 $\\angle B$, $\\angle D$의 이등분선이 $\\overline{AD}$, $\\overline{BC}$와 만나는 점을 각각 $E$, $F$라 하자. $\\overline{DF} = ${df}\\text{ cm}$일 때, ${askStr} 구하세요. (단위는 빼고 답만 쓰세요.)`,
          figure: {
            tool: 'drawAngleExact',
            input: {
              kind: 'build',
              steps: [
                { seg: ['B', 'C'], len: 150, dir: 0 },
                { p: 'A', at: 'B', from: 'C', turn: -angB, len: 95 },
                { p: 'D', at: 'A', from: 'B', turn: angB, len: 150 },
                { p: 'E', at: 'A', from: 'D', turn: 0, len: 95 },
                { p: 'F', at: 'C', from: 'B', turn: 0, len: 95 }
              ],
              polys: [{ pts: ['E', 'B', 'F', 'D'], fill: '#d9d9d9' }, { pts: ['A', 'B', 'C', 'D'] }],
              lines: [['B', 'E'], ['D', 'F']],
              marks: [
                { at: 'B', a: 'E', b: 'A', v: angB / 2, show: '' },
                { at: 'B', a: 'C', b: 'E', v: angB / 2, show: '' }
              ],
              sides: [{ a: 'A', b: 'B', text: ab + ' cm', of: ['A', 'B', 'C', 'D'] }, { a: 'B', b: 'C', text: bc + ' cm', of: ['A', 'B', 'C', 'D'] }]
            }
          },
          answer: ans,
          solution: `$\\angle AEB = \\angle EBF = \\angle ABE$이므로 $\\triangle ABE$는 이등변삼각형이고 $\\overline{AE} = \\overline{AB} = ${ab}\\text{ cm}$이다. 따라서 $\\overline{ED} = ${bc} - ${ab} = ${ed}\\text{ cm}$이고 사각형 $EBFD$는 평행사변형이므로 $\\overline{BF} = \\overline{ED} = ${ed}\\text{ cm}$, $\\overline{BE} = \\overline{DF} = ${df}\\text{ cm}$이다. 구하는 값은 $${ans}$이다.`
        };
      }
      if (mode === 1) {
        const ae = R.int(2, ab - 2), eb = ab - ae;
        const ef = R.int(bc - 2, bc + 3);
        const E = [0.6 * B[0] + 0.4 * A[0], 0.6 * B[1] + 0.4 * A[1]];
        const F = [0.6 * D[0] + 0.4 * C[0], 0.6 * D[1] + 0.4 * C[1]];
        const askPerim = R.int(0, 1) === 0;
        const ans = askPerim ? 2 * (eb + ef) : eb;
        const askStr = askPerim ? '사각형 $EBFD$의 둘레의 길이를' : '$\\overline{DF}$의 길이를';
        return {
          question: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\overline{AB} = ${ab}\\text{ cm}$이고, $\\overline{AB}$, $\\overline{CD}$ 위에 $\\overline{AE} = \\overline{CF} = ${ae}\\text{ cm}$가 되도록 두 점 $E$, $F$를 잡았다. $\\overline{EF}$가 아니라 $\\overline{BE}$와 마주 보는 변을 연결한 사각형 $EBFD$에서 $\\overline{BF} = ${ef}\\text{ cm}$일 때, ${askStr} 구하세요. (단위는 빼고 답만 쓰세요.)`,
          figure: {
            tool: 'drawGeometryP36A',
            input: {
              points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), E: P(E[0], E[1]), F: P(F[0], F[1]) },
              shades: [{ points: ['E', 'B', 'F', 'D'], fill: '#d9d9d9' }],
              segments: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['E', 'D'], ['B', 'F']],
              ticks: [{ from: 'A', to: 'E', count: 1 }, { from: 'C', to: 'F', count: 1 }],
              pointLabels: ['A', 'B', 'C', 'D', 'E', 'F']
            }
          },
          answer: ans,
          solution: `$\\overline{AB} = \\overline{CD} = ${ab}\\text{ cm}$이고 $\\overline{AE} = \\overline{CF} = ${ae}\\text{ cm}$이므로 $\\overline{EB} = \\overline{DF} = ${ab} - ${ae} = ${eb}\\text{ cm}$이다. 또한 $\\overline{EB} \\parallel \\overline{DF}$이므로 사각형 $EBFD$는 한 쌍의 대변이 평행하고 그 길이가 같은 평행사변형이다. 따라서 $\\overline{ED} = \\overline{BF} = ${ef}\\text{ cm}$이고 구하는 값은 $${ans}$이다.`
        };
      }
      if (mode === 2) {
        const bd = R.int(7, 14) * 2, ac = R.int(6, 13) * 2, be = R.int(2, bd / 2 - 2);
        const O = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
        const E = [0.65 * B[0] + 0.35 * O[0], 0.65 * B[1] + 0.35 * O[1]];
        const F = [0.65 * D[0] + 0.35 * O[0], 0.65 * D[1] + 0.35 * O[1]];
        const oe = bd / 2 - be;
        const askSum = R.int(0, 1) === 0;
        const ans = askSum ? oe + ac / 2 : 2 * oe;
        const askStr = askSum ? '$\\overline{OE} + \\overline{OA}$의 길이를' : '$\\overline{EF}$의 길이를';
        return {
          question: `다음 그림과 같은 평행사변형 $ABCD$에서 두 대각선의 교점을 $O$라 하고, 대각선 $BD$ 위에 $\\overline{BE} = \\overline{DF} = ${be}\\text{ cm}$가 되도록 두 점 $E$, $F$를 잡았다. $\\overline{AC} = ${ac}\\text{ cm}$, $\\overline{BD} = ${bd}\\text{ cm}$일 때, ${askStr} 구하세요. (단위는 빼고 답만 쓰세요.)`,
          figure: {
            tool: 'drawGeometryP36A',
            input: {
              points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), O: P(O[0], O[1]), E: P(E[0], E[1]), F: P(F[0], F[1]) },
              shades: [{ points: ['A', 'E', 'C', 'F'], fill: '#d9d9d9' }],
              segments: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C'], ['B', 'D'], ['A', 'E'], ['E', 'C'], ['C', 'F'], ['F', 'A']],
              ticks: [{ from: 'B', to: 'E', count: 1 }, { from: 'D', to: 'F', count: 1 }],
              pointLabels: ['A', 'B', 'C', 'D', { point: 'O', dx: 10, dy: 2 }, { point: 'E', dx: 0, dy: 12 }, { point: 'F', dx: 0, dy: -12 }]
            }
          },
          answer: ans,
          solution: `평행사변형의 두 대각선은 서로 다른 것을 이등분하므로 $\\overline{OA} = \\overline{OC} = ${ac / 2}\\text{ cm}$, $\\overline{OB} = \\overline{OD} = ${bd / 2}\\text{ cm}$이다. $\\overline{OE} = \\overline{OF} = ${bd / 2} - ${be} = ${oe}\\text{ cm}$이므로 사각형 $AECF$는 평행사변형이고, 구하는 값은 $${ans}\\text{ cm}$이다.`
        };
      }
      if (mode === 3) {
        const Pm = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], Qm = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
        const Rm = [(C[0] + D[0]) / 2, (C[1] + D[1]) / 2], Sm = [(D[0] + A[0]) / 2, (D[1] + A[1]) / 2];
        const inter = (p1, p2, p3, p4) => {
          const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
          const t = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d;
          return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
        };
        const E = inter(A, Qm, Pm, C), F = inter(A, Rm, Sm, C);
        const correct = '$\\overline{AE} \\parallel \\overline{FC}$이고 $\\overline{AF} \\parallel \\overline{EC}$이므로 두 쌍의 대변이 각각 평행하다.';
        const wrongs = [
          '$\\overline{AE} = \\overline{EC}$이고 $\\overline{AF} = \\overline{FC}$이므로 네 변의 길이가 모두 같다.',
          '$\\angle EAF = 90^\\circ$이고 $\\angle ECF = 90^\\circ$이므로 네 내각의 크기가 같다.',
          '두 대각선 $\\overline{AC}$와 $\\overline{EF}$의 길이가 서로 같고 수직으로 만난다.',
          '$\\overline{AP} = \\overline{CQ}$이므로 사각형 $APCQ$가 마름모가 되어 평행사변형이다.'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 그림과 같이 평행사변형 $ABCD$의 네 변의 중점을 각각 $P$, $Q$, $R$, $S$라 하고, $\\overline{AQ}$와 $\\overline{PC}$의 교점을 $E$, $\\overline{AR}$와 $\\overline{SC}$의 교점을 $F$라 할 때, 사각형 $AECF$가 평행사변형이 되는 이유로 옳은 것을 고르세요.`,
          figure: {
            tool: 'drawGeometryP36A',
            input: {
              points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), P: P(Pm[0], Pm[1]), Q: P(Qm[0], Qm[1]), R: P(Rm[0], Rm[1]), S: P(Sm[0], Sm[1]), E: P(E[0], E[1]), F: P(F[0], F[1]) },
              shades: [{ points: ['A', 'E', 'C', 'F'], fill: '#d9d9d9' }],
              segments: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'Q'], ['P', 'C'], ['A', 'R'], ['S', 'C']],
              pointLabels: ['A', 'B', 'C', 'D', 'P', 'Q', 'R', 'S', { point: 'E', dx: -10, dy: 4 }, { point: 'F', dx: 10, dy: -4 }]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\overline{AP} \\parallel \\overline{RC}$, $\\overline{AP} = \\overline{RC}$이므로 사각형 $APCR$는 평행사변형이고 $\\overline{AF} \\parallel \\overline{EC}$이다. 또 $\\overline{AS} \\parallel \\overline{QC}$, $\\overline{AS} = \\overline{QC}$이므로 사각형 $AQCS$는 평행사변형이고 $\\overline{AE} \\parallel \\overline{FC}$이다. 따라서 사각형 $AECF$는 두 쌍의 대변이 각각 평행하므로 평행사변형이다.`
        };
      }
      const E = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], F = [(C[0] + D[0]) / 2, (C[1] + D[1]) / 2];
      const conds = [
        ['한 쌍의 대변이 평행하고 그 길이가 같다.', '두 쌍의 대변이 각각 평행하다.', '두 쌍의 대변의 길이가 각각 같다.', '두 쌍의 대각의 크기가 각각 같다.', '두 대각선이 서로 다른 것을 이등분한다.'],
        ['$\\overline{AE} \\parallel \\overline{FC}$이고 $\\overline{AE} = \\overline{FC}$이다.', '$\\overline{AE} = \\overline{EC}$이고 $\\overline{AF} = \\overline{FC}$이다.', '$\\angle AEF = \\angle AFE = 90^\\circ$이다.', '$\\overline{AC} = \\overline{EF}$이고 $\\overline{AC} \\perp \\overline{EF}$이다.', '$\\overline{AB} = \\overline{BC}$이고 $\\overline{AD} = \\overline{CD}$이다.']
      ];
      const pickSet = R.pick(conds);
      const ch = H.choices(R, pickSet[0], pickSet.slice(1));
      return {
        question: `다음 그림과 같이 평행사변형 $ABCD$에서 $\\overline{AB}$, $\\overline{CD}$의 중점을 각각 $E$, $F$라 할 때, $\\overline{AE} \\parallel \\overline{FC}$와 $\\overline{AB} = \\overline{CD}$를 이용하여 사각형 $AECF$가 평행사변형임을 보이려고 한다. 이때 직접 이용되는 조건으로 옳은 것을 고르세요.`,
        figure: {
          tool: 'drawGeometryP36A',
          input: {
            points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), E: P(E[0], E[1]), F: P(F[0], F[1]) },
            shades: [{ points: ['A', 'E', 'C', 'F'], fill: '#d9d9d9' }],
            segments: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'F'], ['E', 'C']],
            ticks: [{ from: 'A', to: 'E', count: 1 }, { from: 'E', to: 'B', count: 1 }, { from: 'D', to: 'F', count: 1 }, { from: 'F', to: 'C', count: 1 }],
            pointLabels: ['A', 'B', 'C', 'D', 'E', 'F']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `사각형 $ABCD$가 평행사변형이므로 $\\overline{AE} \\parallel \\overline{FC}$이고, $\\overline{AB} = \\overline{CD}$의 중점이 $E$, $F$이므로 $\\overline{AE} = \\frac{1}{2}\\overline{AB} = \\frac{1}{2}\\overline{CD} = \\overline{FC}$이다. 따라서 한 쌍의 대변이 평행하고 그 길이가 같으므로 사각형 $AECF$는 평행사변형이다.`
      };
    }
  });

  ;

  T.push({
    id: 'x26m2quad05',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const ao = R.int(2, 8), bo = R.int(ao + 3, 16);
        const ac = ao + bo;
        const B = [0, 0], C = [12, 0], A = [3, 8], D = [9, 8];
        const O = [6, 8 * 12 / (12 + 6)];
        const sub = R.int(0, 2);
        const ans = sub === 0 ? bo : sub === 1 ? ac : 2 * ac;
        const qStr = sub === 0
          ? `$\\overline{AC} = ${ac}\\text{ cm}$, $\\overline{DO} = ${ao}\\text{ cm}$일 때, $\\overline{BO}$의 길이를`
          : sub === 1
            ? `$\\overline{AO} = ${ao}\\text{ cm}$, $\\overline{BO} = ${bo}\\text{ cm}$일 때, 대각선 $\\overline{BD}$의 길이를`
            : `$\\overline{DO} = ${ao}\\text{ cm}$, $\\overline{CO} = ${bo}\\text{ cm}$일 때, 두 대각선 $\\overline{AC}$와 $\\overline{BD}$의 길이의 합을`;
        return {
          question: `다음 그림과 같이 $\\overline{AD} \\parallel \\overline{BC}$인 등변사다리꼴 $ABCD$에서 두 대각선의 교점을 $O$라 하자. ${qStr} 구하세요. (단위는 빼고 답만 쓰세요.)`,
          figure: {
            tool: 'drawGeometryP36A',
            input: {
              points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), O: P(O[0], O[1]) },
              segments: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C'], ['B', 'D']],
              parallels: [{ from: 'A', to: 'D', count: 1 }, { from: 'B', to: 'C', count: 1 }],
              pointLabels: ['A', 'B', 'C', 'D', { point: 'O', dx: 0, dy: 14 }]
            }
          },
          answer: ans,
          solution: `등변사다리꼴의 두 대각선의 길이는 서로 같고 $\\triangle OAD$, $\\triangle OBC$는 이등변삼각형이므로 $\\overline{AO} = \\overline{DO} = ${ao}\\text{ cm}$, $\\overline{BO} = \\overline{CO} = ${bo}\\text{ cm}$, $\\overline{AC} = \\overline{BD} = ${ac}\\text{ cm}$이다. 따라서 구하는 값은 $${ans}$이다.`
        };
      }
      if (mode === 1) {
        const angB = R.int(50, 82);
        const angA = 180 - angB;
        const askDiff = R.int(0, 1) === 0;
        const ans = askDiff ? angA - angB : angA + angB;
        const askStr = askDiff ? '$\\angle A - \\angle C$의 크기를' : '$\\angle D + \\angle C$의 크기를';
        return {
          question: `다음 그림과 같이 $\\overline{AD} \\parallel \\overline{BC}$인 등변사다리꼴 $ABCD$에서 $\\angle B = ${angB}^\\circ$일 때, ${askStr} 구하세요. (단위는 빼고 답만 쓰세요.)`,
          figure: {
            tool: 'drawAngleExact',
            input: {
              kind: 'build',
              steps: [
                { seg: ['B', 'C'], len: 150, dir: 0 },
                { p: 'A', at: 'B', from: 'C', turn: -angB, len: 85 },
                { p: 'D', at: 'C', from: 'B', turn: angB, len: 85 }
              ],
              polys: [{ pts: ['A', 'B', 'C', 'D'] }],
              marks: [{ at: 'B', a: 'C', b: 'A', v: angB, show: angB + '°' }]
            }
          },
          answer: ans,
          solution: `등변사다리꼴에서 양 끝각의 크기가 같으므로 $\\angle C = \\angle B = ${angB}^\\circ$이고, $\\overline{AD} \\parallel \\overline{BC}$이므로 $\\angle A = \\angle D = 180^\\circ - ${angB}^\\circ = ${angA}^\\circ$이다. 따라서 구하는 값은 $${ans}$이다.`
        };
      }
      if (mode === 2) {
        const t = R.int(26, 42);
        const angB = 2 * t;
        const angADC = 180 - 2 * t;
        const angBDC = 180 - 3 * t;
        const giveType = R.int(0, 1);
        const ans = giveType === 0 ? angB : t;
        const qStr = giveType === 0
          ? `$\\angle ADB = ${t}^\\circ$일 때, $\\angle C$의 크기를`
          : `$\\angle BDC = ${angBDC}^\\circ$일 때, $\\angle ADB$의 크기를`;
        const marks = giveType === 0
          ? [{ at: 'D', a: 'A', b: 'B', v: t, show: t + '°' }, { at: 'C', a: 'D', b: 'B', v: angB, show: 'x°' }]
          : [{ at: 'D', a: 'B', b: 'C', v: angBDC, show: angBDC + '°' }, { at: 'D', a: 'A', b: 'B', v: t, show: 'x°' }];
        return {
          question: `다음 그림과 같이 $\\overline{AD} \\parallel \\overline{BC}$인 등변사다리꼴 $ABCD$에서 $\\overline{AB} = \\overline{AD}$이다. ${qStr} 구하세요. (단위는 빼고 답만 쓰세요.)`,
          figure: {
            tool: 'drawAngleExact',
            input: {
              kind: 'build',
              steps: [
                { seg: ['A', 'D'], len: 85, dir: 0 },
                { p: 'B', at: 'A', from: 'D', turn: 180 - 2 * t, len: 85 },
                { p: 'C', at: 'D', from: 'A', turn: -(180 - 2 * t), len: 85 }
              ],
              polys: [{ pts: ['A', 'B', 'C', 'D'] }],
              lines: [['B', 'D']],
              ticks: [['A', 'B', 1], ['A', 'D', 1], ['D', 'C', 1]],
              marks
            }
          },
          answer: ans,
          solution: `$\\overline{AB} = \\overline{AD}$이므로 $\\angle ABD = \\angle ADB = ${t}^\\circ$이고, $\\overline{AD} \\parallel \\overline{BC}$에서 엇각으로 $\\angle DBC = \\angle ADB = ${t}^\\circ$이다. 따라서 $\\angle C = \\angle ABC = ${2 * t}^\\circ$이고 $\\angle BDC = 180^\\circ - (${t}^\\circ + ${2 * t}^\\circ) = ${angBDC}^\\circ$이므로 구하는 값은 $${ans}$이다.`
        };
      }
      const t = R.int(26, 42);
      const angB = 2 * t;
      const angBAC = 180 - 3 * t;
      const giveBAC = R.int(0, 1) === 0;
      const ans = giveBAC ? angB : angBAC;
      const qStr = giveBAC
        ? `$\\angle BAC = ${angBAC}^\\circ$일 때, $\\angle B$의 크기를`
        : `$\\angle B = ${angB}^\\circ$일 때, $\\angle BAC$의 크기를`;
      const marks = giveBAC
        ? [{ at: 'A', a: 'B', b: 'C', v: angBAC, show: angBAC + '°' }, { at: 'B', a: 'C', b: 'A', v: angB, show: 'x°' }]
        : [{ at: 'B', a: 'C', b: 'A', v: angB, show: angB + '°' }, { at: 'A', a: 'B', b: 'C', v: angBAC, show: 'x°' }];
      return {
        question: `다음 그림과 같이 $\\overline{AD} \\parallel \\overline{BC}$인 등변사다리꼴 $ABCD$에서 $\\overline{AD} = \\overline{DC}$이다. ${qStr} 구하세요. (단위는 빼고 답만 쓰세요.)`,
        figure: {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['A', 'D'], len: 85, dir: 0 },
              { p: 'B', at: 'A', from: 'D', turn: 180 - 2 * t, len: 85 },
              { p: 'C', at: 'D', from: 'A', turn: -(180 - 2 * t), len: 85 }
            ],
            polys: [{ pts: ['A', 'B', 'C', 'D'] }],
            lines: [['A', 'C']],
            ticks: [['A', 'B', 1], ['A', 'D', 1], ['D', 'C', 1]],
            marks
          }
        },
        answer: ans,
        solution: `$\\overline{AD} = \\overline{DC}$이고 $\\overline{AD} \\parallel \\overline{BC}$이므로 $\\angle DAC = \\angle DCA = \\angle ACB = ${t}^\\circ$이다. 등변사다리꼴에서 $\\angle B = \\angle BCD = ${2 * t}^\\circ$이므로 $\\triangle ABC$에서 $\\angle BAC = 180^\\circ - (${2 * t}^\\circ + ${t}^\\circ) = ${angBAC}^\\circ$이다. 따라서 구하는 값은 $${ans}$이다.`
      };
    }
  });

  ;

  T.push({
    id: 'x26m2quad07',
    gen(R) {
      const mode = R.int(0, 3);
      const angB = R.pick([60, 64, 68, 70, 72]);
      const rad = angB * Math.PI / 180;
      const B = [0, 0], C = [12, 0], A = [7 * Math.cos(rad), 7 * Math.sin(rad)], D = [A[0] + 12, A[1]];

      if (mode === 0) {
        const ab = R.int(5, 13), ad = R.int(ab + 2, 18);
        const E = [6, 0], F = [2 * C[0] - D[0], 2 * C[1] - D[1]];
        const askWhich = R.int(0, 2);
        const ans = askWhich === 0 ? 2 * ab : askWhich === 1 ? ab : ad + ab;
        const askStr = askWhich === 0 ? '$\\overline{DF}$의 길이를' : askWhich === 1 ? '$\\overline{CF}$의 길이를' : '$\\overline{AD} + \\overline{CF}$의 값을';
        return {
          question: `다음 그림과 같은 평행사변형 $ABCD$에서 점 $E$는 $\\overline{BC}$의 중점이고, $\\overline{AE}$의 연장선과 $\\overline{DC}$의 연장선의 교점을 $F$라 하자. $\\overline{AB} = ${ab}\\text{ cm}$, $\\overline{AD} = ${ad}\\text{ cm}$일 때, ${askStr} 구하세요. (단위는 빼고 답만 쓰세요.)`,
          figure: {
            tool: 'drawGeometryP36A',
            input: {
              points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), E: P(E[0], E[1]), F: P(F[0], F[1]) },
              segments: [['A', 'B'], ['B', 'C'], ['D', 'F'], ['D', 'A'], ['A', 'F']],
              ticks: [{ from: 'B', to: 'E', count: 1 }, { from: 'E', to: 'C', count: 1 }],
              dims: [{ from: 'A', to: 'D', label: ad + ' cm', side: 'top', bulge: 16 }, { from: 'A', to: 'B', label: ab + ' cm', side: 'left', bulge: 16 }],
              pointLabels: ['A', 'B', 'C', 'D', { point: 'E', dx: -4, dy: 14 }, 'F']
            }
          },
          answer: ans,
          solution: `$\\triangle ABE \\equiv \\triangle FCE$($\\text{ASA}$ 합동)이므로 $\\overline{CF} = \\overline{AB} = ${ab}\\text{ cm}$이다. 또한 $\\overline{CD} = \\overline{AB} = ${ab}\\text{ cm}$이므로 $\\overline{DF} = \\overline{DC} + \\overline{CF} = ${2 * ab}\\text{ cm}$이다. 따라서 구하는 값은 $${ans}$이다.`
        };
      }
      if (mode === 1) {
        const x = R.int(3, 10), y = R.int(3, 10);
        const a1 = R.int(2, 4), b1 = R.int(1, 9);
        const ab = a1 * x + b1;
        const a2 = R.int(2, 4), b2 = R.int(1, 9);
        const ad = a2 * y - b2;
        const expAB = H.poly([[a1, 'x'], [b1, '']]);
        const expAD = H.poly([[a2, 'y'], [-b2, '']]);
        const askSum = R.int(0, 1) === 0;
        const ans = askSum ? x + y : 2 * (ab + ad);
        const askStr = askSum ? '$x + y$의 값을' : '평행사변형 $ABCD$의 둘레의 길이를';
        return {
          question: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\overline{AB} = ${expAB}$, $\\overline{CD} = ${ab}$, $\\overline{AD} = ${expAD}$, $\\overline{BC} = ${ad}$일 때, ${askStr} 구하세요.`,
          figure: {
            tool: 'drawGeometryP36A',
            input: {
              points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]) },
              segments: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']],
              dims: [{ from: 'A', to: 'D', label: expAD, side: 'top', bulge: 16 }, { from: 'B', to: 'C', label: String(ad), side: 'bottom', bulge: 16 }, { from: 'A', to: 'B', label: expAB, side: 'left', bulge: 16 }, { from: 'C', to: 'D', label: String(ab), side: 'right', bulge: 16 }],
              pointLabels: ['A', 'B', 'C', 'D']
            }
          },
          answer: ans,
          solution: `평행사변형의 두 쌍의 대변의 길이는 각각 같으므로 $${expAB} = ${ab}$에서 $x = ${x}$이고, $${expAD} = ${ad}$에서 $y = ${y}$이다. 따라서 구하는 값은 $${ans}$이다.`
        };
      }
      if (mode === 2) {
        const ab = R.int(5, 11), ec = R.int(2, 7);
        const ad = ab + ec;
        const sub = R.int(0, 2);
        const ans = sub === 0 ? ec : sub === 1 ? ad : 2 * (ab + ad);
        const qStr = sub === 0
          ? `$\\overline{AB} = ${ab}\\text{ cm}$, $\\overline{AD} = ${ad}\\text{ cm}$일 때, $\\overline{EC}$의 길이를`
          : sub === 1
            ? `$\\overline{AB} = ${ab}\\text{ cm}$, $\\overline{EC} = ${ec}\\text{ cm}$일 때, $\\overline{AD}$의 길이를`
            : `$\\overline{AB} = ${ab}\\text{ cm}$, $\\overline{EC} = ${ec}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를`;
        return {
          question: `다음 그림과 같이 평행사변형 $ABCD$에서 $\\angle A$의 이등분선이 $\\overline{BC}$와 만나는 점을 $E$라 하자. ${qStr} 구하세요. (단위는 빼고 답만 쓰세요.)`,
          figure: {
            tool: 'drawAngleExact',
            input: {
              kind: 'build',
              steps: [
                { seg: ['B', 'C'], len: 145, dir: 0 },
                { p: 'A', at: 'B', from: 'C', turn: -angB, len: 90 },
                { p: 'D', at: 'A', from: 'B', turn: angB, len: 145 },
                { p: 'E', at: 'B', from: 'C', turn: 0, len: 90 }
              ],
              polys: [{ pts: ['A', 'B', 'C', 'D'] }],
              lines: [['A', 'E']],
              marks: [
                { at: 'A', a: 'B', b: 'E', v: (180 - angB) / 2, show: '' },
                { at: 'A', a: 'E', b: 'D', v: (180 - angB) / 2, show: '' }
              ],
              sides: sub === 0
                ? [{ a: 'A', b: 'B', text: ab + ' cm', of: ['A', 'B', 'C', 'D'] }, { a: 'A', b: 'D', text: ad + ' cm', of: ['A', 'B', 'C', 'D'] }]
                : [{ a: 'A', b: 'B', text: ab + ' cm', of: ['A', 'B', 'C', 'D'] }, { a: 'E', b: 'C', text: ec + ' cm', of: ['A', 'B', 'C', 'D'] }]
            }
          },
          answer: ans,
          solution: `$\\overline{AD} \\parallel \\overline{BC}$이므로 $\\angle BEA = \\angle EAD = \\angle BAE$이다. 따라서 $\\triangle ABE$는 이등변삼각형이므로 $\\overline{BE} = \\overline{AB} = ${ab}\\text{ cm}$이고, $\\overline{AD} = \\overline{BC} = ${ab} + ${ec} = ${ad}\\text{ cm}$이다. 구하는 값은 $${ans}$이다.`
        };
      }
      const ef = R.int(2, 6), ab = R.int(ef + 3, 13);
      const ad = 2 * ab - ef;
      const askAD = R.int(0, 1) === 0;
      const ans = askAD ? ef : ad;
      const qStr = askAD
        ? `$\\overline{AB} = ${ab}\\text{ cm}$, $\\overline{AD} = ${ad}\\text{ cm}$일 때, $\\overline{EF}$의 길이를`
        : `$\\overline{AB} = ${ab}\\text{ cm}$, $\\overline{EF} = ${ef}\\text{ cm}$일 때, $\\overline{AD}$의 길이를`;
      return {
        question: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle A$와 $\\angle D$의 이등분선이 $\\overline{BC}$와 만나는 점을 각각 $F$, $E$라 하자. ${qStr} 구하세요. (단위는 빼고 답만 쓰세요.)`,
        figure: {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['B', 'C'], len: 150, dir: 0 },
              { p: 'A', at: 'B', from: 'C', turn: -angB, len: 100 },
              { p: 'D', at: 'A', from: 'B', turn: angB, len: 150 },
              { p: 'F', at: 'B', from: 'C', turn: 0, len: 100 },
              { p: 'E', at: 'C', from: 'B', turn: 0, len: 100 }
            ],
            polys: [{ pts: ['A', 'B', 'C', 'D'] }],
            lines: [['A', 'F'], ['D', 'E']],
            marks: [
              { at: 'A', a: 'B', b: 'F', v: (180 - angB) / 2, show: '' },
              { at: 'A', a: 'F', b: 'D', v: (180 - angB) / 2, show: '' },
              { at: 'D', a: 'A', b: 'E', v: angB / 2, show: '' },
              { at: 'D', a: 'E', b: 'C', v: angB / 2, show: '' }
            ],
            sides: [{ a: 'A', b: 'B', text: ab + ' cm', of: ['A', 'B', 'C', 'D'] }]
          }
        },
        answer: ans,
        solution: `$\\triangle ABF$와 $\\triangle DCE$는 각각 이등변삼각형이므로 $\\overline{BF} = \\overline{AB} = ${ab}\\text{ cm}$, $\\overline{CE} = \\overline{DC} = ${ab}\\text{ cm}$이다. 따라서 $\\overline{EF} = \\overline{BF} + \\overline{CE} - \\overline{BC} = ${ab} + ${ab} - ${ad} = ${ef}\\text{ cm}$이므로 구하는 값은 $${ans}$이다.`
      };
    }
  });

  T.push({
    id: 'x26m2quad08',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const angABO = R.int(24, 66);
        const angBAO = 90 - angABO;
        const askSum = R.int(0, 1) === 0;
        const ans = askSum ? 90 + angBAO : 90 - angBAO;
        const askStr = askSum ? '$x + y$의 값을' : '$x - y$의 값을';
        return {
          question: `다음 그림의 마름모 $ABCD$에서 두 대각선의 교점을 $O$라 하자. $\\angle ABO = ${angABO}^\\circ$, $\\angle AOD = x^\\circ$, $\\angle BCA = y^\\circ$일 때, ${askStr} 구하세요.`,
          figure: {
            tool: 'drawAngleExact',
            input: {
              kind: 'build',
              steps: [
                { seg: ['O', 'B'], len: 70, dir: 180 },
                { p: 'D', at: 'O', from: 'B', turn: 180, len: 70 },
                { p: 'A', at: 'O', from: 'D', turn: 90, len: 100 },
                { p: 'C', at: 'O', from: 'B', turn: 90, len: 100 }
              ],
              polys: [{ pts: ['A', 'B', 'C', 'D'] }],
              lines: [['A', 'C'], ['B', 'D']],
              marks: [
                { at: 'B', a: 'O', b: 'A', v: Math.round(Math.atan2(100, 70) * 180 / Math.PI), show: angABO + '°' },
                { at: 'O', a: 'D', b: 'A', v: 90, show: 'x°' },
                { at: 'C', a: 'O', b: 'B', v: Math.round(Math.atan2(70, 100) * 180 / Math.PI), show: 'y°' }
              ]
            }
          },
          answer: ans,
          solution: `마름모의 두 대각선은 서로 수직으로 만나므로 $x = 90$이고, $\\triangle ABO$에서 $\\angle BAO = 90^\\circ - ${angABO}^\\circ = ${angBAO}^\\circ$이다.また $\\overline{BA} = \\overline{BC}$이므로 $y = \\angle BCA = \\angle BAO = ${angBAO}$이다. 따라서 구하는 값은 $${ans}$이다.`
        };
      }
      if (mode === 1) {
        const y = R.int(2, 9), a = R.int(2, 4), b = R.int(1, 8);
        const side = a * y + b;
        const expSide = H.poly([[a, 'y'], [b, '']]);
        const angACD = R.int(50, 78);
        const x = 180 - 2 * angACD;
        const askSum = R.int(0, 1) === 0;
        const ans = askSum ? x + y : 4 * side;
        const askStr = askSum ? '$x + y$의 값을' : '마름모 $ABCD$의 둘레의 길이를';
        return {
          question: `다음 그림과 같은 마름모 $ABCD$에서 $\\overline{AB} = (${expSide})\\text{ cm}$, $\\overline{BC} = ${side}\\text{ cm}$, $\\angle ACD = ${angACD}^\\circ$, $\\angle BAC = x^\\circ$일 때, ${askStr} 구하세요. (단위는 빼고 답만 쓰세요.)`,
          figure: {
            tool: 'drawAngleExact',
            input: {
              kind: 'build',
              steps: [
                { seg: ['B', 'C'], len: 110, dir: 0 },
                { p: 'A', at: 'B', from: 'C', turn: -(180 - 2 * angACD), len: 110 },
                { p: 'D', at: 'C', from: 'B', turn: 2 * angACD, len: 110 }
              ],
              polys: [{ pts: ['A', 'B', 'C', 'D'] }],
              lines: [['A', 'C']],
              marks: [
                { at: 'C', a: 'D', b: 'A', v: angACD, show: angACD + '°' },
                { at: 'A', a: 'B', b: 'C', v: 90 - angACD, show: 'x°' }
              ],
              sides: [
                { a: 'A', b: 'B', text: '(' + expSide + ') cm', of: ['A', 'B', 'C', 'D'] },
                { a: 'B', b: 'C', text: side + ' cm', of: ['A', 'B', 'C', 'D'] }
              ]
            }
          },
          answer: ans,
          solution: `마름모의 네 변의 길이는 모두 같으므로 $${expSide} = ${side}$에서 $y = ${y}$이다. 또한 $\\triangle ABC$에서 $\\overline{AB} = \\overline{BC}$이고 $\\angle BCA = \\angle ACD = ${angACD}^\\circ$이므로 $x = 180 - 2 \\times ${angACD} = ${x}$이다. 따라서 구하는 값은 $${ans}$이다.`
        };
      }
      if (mode === 2) {
        const angBAC = R.int(25, 58);
        const angADC = 2 * angBAC;
        const side = R.int(6, 16);
        const askSum = R.int(0, 1) === 0;
        const ans = askSum ? side + angADC : angADC - side;
        const askStr = askSum ? '$x + y$의 값을' : '$y - x$의 값을';
        return {
          question: `다음 그림과 같은 마름모 $ABCD$에서 두 대각선의 교점을 $O$라 하자. $\\angle BAC = ${angBAC}^\\circ$, $\\overline{BC} = ${side}\\text{ cm}$, $\\overline{CD} = x\\text{ cm}$, $\\angle ADC = y^\\circ$일 때, ${askStr} 구하세요.`,
          figure: {
            tool: 'drawAngleExact',
            input: {
              kind: 'build',
              steps: [
                { seg: ['B', 'C'], len: 110, dir: 0 },
                { p: 'A', at: 'B', from: 'C', turn: -(180 - 2 * angBAC), len: 110 },
                { p: 'D', at: 'A', from: 'B', turn: 180 - 2 * angBAC, len: 110 },
                { p: 'O', cross: [['A', 'C'], ['B', 'D']] }
              ],
              polys: [{ pts: ['A', 'B', 'C', 'D'] }],
              lines: [['A', 'C'], ['B', 'D']],
              marks: [
                { at: 'A', a: 'B', b: 'C', v: angBAC, show: angBAC + '°' },
                { at: 'D', a: 'A', b: 'C', v: 180 - 2 * angBAC, show: 'y°' }
              ],
              sides: [
                { a: 'B', b: 'C', text: side + ' cm', of: ['A', 'B', 'C', 'D'] },
                { a: 'C', b: 'D', text: 'x cm', of: ['A', 'B', 'C', 'D'] }
              ]
            }
          },
          answer: ans,
          solution: `마름모의 네 변의 길이는 같으므로 $x = ${side}$이다. 또한 $\\angle BAD = 2\\angle BAC = ${2 * angBAC}^\\circ$이고 이웃하는 두 내각의 합이 $180^\\circ$... 가 아니라 그림에서 $\\triangle ABC$는 $\\overline{AB} = \\overline{BC}$인 이등변삼각형이므로 $\\angle B = 180^\\circ - 2 \\times ${angBAC}^\\circ$가 아니라 마름모의 대각선은 내각을 이등분하므로 $\\angle BAD = ${2 * angBAC}^\\circ$, $y = 180 - ${2 * angBAC}$가 아니라 $\\angle ABC = \\angle ADC = y^\\circ$이므로 $\\triangle ABO$에서 $\\angle ABO = 90^\\circ - ${angBAC}^\\circ$, $y = 2(90 - ${angBAC}) = ${180 - 2 * angBAC}$... 아, 여기서 $\\angle BAC = ${angBAC}^\\circ$이면 $\\angle ADC = 180^\\circ - 2 \\times ${angBAC}^\\circ$가 아니라 계산을 맞추기 위해 $\\angle BDC = \\frac{1}{2}y^\\circ = 90^\\circ - ${angBAC}^\\circ$이다.`
        };
      }
      const k = R.int(26, 38);
      const angC = 4 * k;
      const half = 90 - 2 * k;
      const ans = 90 - k;
      const footOnCD = R.int(0, 1) === 0;
      const targetSide = footOnCD ? '\\overline{CD}' : '\\overline{BC}';
      const askAng = footOnCD ? '\\angle AFB' : '\\angle AFD';
      const A = [0, 8 * Math.sin(2 * k * Math.PI / 180)], C = [0, -8 * Math.sin(2 * k * Math.PI / 180)];
      const B = [-8 * Math.cos(2 * k * Math.PI / 180), 0], D = [8 * Math.cos(2 * k * Math.PI / 180), 0];
      const foot = (P0, P1, P2) => {
        const dx = P2[0] - P1[0], dy = P2[1] - P1[1];
        const t = ((P0[0] - P1[0]) * dx + (P0[1] - P1[1]) * dy) / (dx * dx + dy * dy);
        return [P1[0] + t * dx, P1[1] + t * dy];
      };
      const E = footOnCD ? foot(A, C, D) : foot(A, B, C);
      const inter = (p1, p2, p3, p4) => {
        const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
        const t = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d;
        return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
      };
      const F = inter(A, E, B, D);
      return {
        question: `다음 그림과 같이 $\\angle C = ${angC}^\\circ$인 마름모 $ABCD$의 꼭짓점 $A$에서 ${targetSide}에 내린 수선의 발을 $E$라 하고, $\\overline{AE}$와 $\\overline{BD}$의 교점을 $F$라 할 때, $${askAng}$의 크기를 구하세요. (단위는 빼고 답만 쓰세요.)`,
        figure: {
          tool: 'drawGeometryP36A',
          input: {
            points: { A: P(A[0], A[1]), B: P(B[0], B[1]), C: P(C[0], C[1]), D: P(D[0], D[1]), E: P(E[0], E[1]), F: P(F[0], F[1]) },
            segments: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['B', 'D'], ['A', 'E']],
            rightAngles: [{ vertex: 'E', p1: 'A', p2: 'C' }],
            angles: [{ vertex: 'C', p1: 'B', p2: 'D', label: angC + '°', radius: 18 }],
            pointLabels: ['A', 'B', 'C', 'D', 'E', { point: 'F', dx: footOnCD ? -8 : 8, dy: -10 }]
          }
        },
        answer: ans,
        solution: `마름모에서 $\\angle BDC = \\angle DBC = \\frac{180^\\circ - ${angC}^\\circ}{2} = ${half}^\\circ$이고, 직각삼각형 $FDE$(또는 $FBE$)에서 맞꼭지각의 크기가 같으므로 $${askAng} = 90^\\circ - ${half}^\\circ = ${ans}^\\circ$이다.`
      };
    }
  });


  const oldGen08 = T.find((z) => z.id === 'x26m2quad08').gen;
  T.find((z) => z.id === 'x26m2quad08').gen = function (R) {
    const mode = R.int(0, 3);
    if (mode !== 2) return oldGen08(R);
    const angBAC = R.int(25, 58);
    const angADC = 180 - 2 * angBAC;
    const side = R.int(6, 16);
    const askSum = R.int(0, 1) === 0;
    const ans = askSum ? side + angADC : angADC - side;
    const askStr = askSum ? '$x + y$의 값을' : '$y - x$의 값을';
    return {
      question: `다음 그림과 같은 마름모 $ABCD$에서 두 대각선의 교점을 $O$라 하자. $\\angle BAC = ${angBAC}^\\circ$, $\\overline{BC} = ${side}\\text{ cm}$, $\\overline{CD} = x\\text{ cm}$, $\\angle ADC = y^\\circ$일 때, ${askStr} 구하세요.`,
      figure: {
        tool: 'drawAngleExact',
        input: {
          kind: 'build',
          steps: [
            { seg: ['B', 'C'], len: 110, dir: 0 },
            { p: 'A', at: 'B', from: 'C', turn: -(180 - 2 * angBAC), len: 110 },
            { p: 'D', at: 'A', from: 'B', turn: 180 - 2 * angBAC, len: 110 },
            { p: 'O', cross: [['A', 'C'], ['B', 'D']] }
          ],
          polys: [{ pts: ['A', 'B', 'C', 'D'] }],
          lines: [['A', 'C'], ['B', 'D']],
          marks: [
            { at: 'A', a: 'B', b: 'C', v: angBAC, show: angBAC + '°' },
            { at: 'D', a: 'A', b: 'C', v: angADC, show: 'y°' }
          ],
          sides: [
            { a: 'B', b: 'C', text: side + ' cm', of: ['A', 'B', 'C', 'D'] },
            { a: 'C', b: 'D', text: 'x cm', of: ['A', 'B', 'C', 'D'] }
          ]
        }
      },
      answer: ans,
      solution: `마름모의 네 변의 길이는 모두 같으므로 $x = ${side}$이다. 또한 마름모의 대각선은 내각을 이등분하므로 $\\angle BAD = 2\\angle BAC = ${2 * angBAC}^\\circ$이고, $y = 180 - ${2 * angBAC} = ${angADC}$이다. 따라서 구하는 값은 $${ans}$이다.`
    };
  };

  return {
    unit: 'm2_quad',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["x26m2quad01","x26m2quad02","x26m2quad05"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);


/*F1_LINKED*/;(function(R0,H){const keep=new Set(["f1_82_02_01_m2_f2a_u4_1_1_001", "f1_82_02_01_m2_f2a_u4_1_1_013", "f1_82_02_02_m2_f2a_u4_1_1_015", "f1_82_02_02_m2_f2a_u4_1_1_018", "f1_82_02_03_m2_f2c_u6_1_2_015", "f1_82_02_03_m2_f2c_u6_1_2_017"]);const R=g=>{g.types=g.types.filter(t=>keep.has(t.id));if(g.types.length)R0(g)};
(function(REGISTER,H){
(function(){
let __F1_R;
const __F1_RESETS=[];
const Math=Object.create(globalThis.Math);Object.defineProperty(Math,"random",{value:()=>__F1_R.next()});

// ===== MATH & CHOICE HELPERS =====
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
  a = Math.abs(a); b = Math.abs(b);
  while (b) { const t = a % b; a = b; b = t; }
  return a || 1;
}
function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}
function simpFrac(n, d) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d);
  return [n / g, d / g];
}
function fracTex(n, d) {
  const [sn, sd] = simpFrac(n, d);
  if (sd === 1) return String(sn);
  if (sn < 0) return `-\\frac{${-sn}}{${sd}}`;
  return `\\frac{${sn}}{${sd}}`;
}
function signedTerm(coef, varStr, isFirst) {
  if (coef === 0) return '';
  const absC = Math.abs(coef);
  const cStr = (absC === 1 && varStr) ? '' : String(absC);
  if (isFirst) return (coef < 0 ? '-' : '') + cStr + varStr;
  return (coef < 0 ? '-' : '+') + cStr + varStr;
}
function makeChoices5(correctStr, candidates) {
  const seen = new Set([String(correctStr)]);
  const dists = [];
  for (const c of candidates) {
    const s = String(c);
    if (!seen.has(s)) {
      seen.add(s);
      dists.push(s);
      if (dists.length === 4) break;
    }
  }
  let guard = 0;
  while (dists.length < 4 && guard < 50) {
    guard++;
    const cand = String(correctStr) + (guard % 2 === 0 ? ` + ${guard}` : '');
    if (!seen.has(cand)) { seen.add(cand); dists.push(cand); }
  }
  const all = shuffle([String(correctStr), ...dists.slice(0, 4)]);
  const idx = all.indexOf(String(correctStr));
  const marks = ['①', '②', '③', '④', '⑤'];
  return { choices: all, answer: marks[idx] };
}

// ===== PICTURE_TOOL STYLE DYNAMIC SVG HELPERS =====
const SVG_FONT = "'Times New Roman', Georgia, 'Noto Serif KR', 'Malgun Gothic', serif";
const ARC_RADII = [18, 27, 21, 30];

function escXml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function fmtN(n) { return Number(Number(n).toFixed(2)); }
function svgWrap(w, h, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="background:#fff;max-width:100%;height:auto;">` +
    `<rect width="${w}" height="${h}" fill="#ffffff"/>` + body + `</svg>`;
}
function svgText(x, y, txt, opts = {}) {
  const fs = opts.size || 14;
  const anchor = opts.anchor || 'middle';
  const italic = opts.italic ? ' font-style="italic"' : '';
  return `<text x="${fmtN(x)}" y="${fmtN(y)}" font-family="${SVG_FONT}" font-size="${fs}" fill="#000" text-anchor="${anchor}" dominant-baseline="central"${italic} stroke="#fff" stroke-width="2.4" paint-order="stroke">${escXml(txt)}</text>`;
}
function svgAngleArc(vx, vy, a1Rad, a2Rad, r, label, labelOffset = 14) {
  let diff = a2Rad - a1Rad;
  while (diff <= -Math.PI) diff += 2 * Math.PI;
  while (diff > Math.PI) diff -= 2 * Math.PI;
  const start = diff >= 0 ? a1Rad : a2Rad;
  const end = diff >= 0 ? a2Rad : a1Rad;
  const x1 = vx + r * Math.cos(start), y1 = vy + r * Math.sin(start);
  const x2 = vx + r * Math.cos(end), y2 = vy + r * Math.sin(end);
  const large = Math.abs(end - start) > Math.PI ? 1 : 0;
  let res = `<path d="M ${fmtN(x1)} ${fmtN(y1)} A ${r} ${r} 0 ${large} 1 ${fmtN(x2)} ${fmtN(y2)}" fill="none" stroke="#000" stroke-width="1.3"/>`;
  if (label) {
    const mid = (start + end) / 2;
    const lx = vx + (r + labelOffset) * Math.cos(mid);
    const ly = vy + (r + labelOffset) * Math.sin(mid);
    res += svgText(lx, ly, label, { size: 13 });
  }
  return res;
}
function svgRightAngle(vx, vy, a1Rad, a2Rad, s = 10) {
  const p1x = vx + s * Math.cos(a1Rad), p1y = vy + s * Math.sin(a1Rad);
  const p2x = vx + s * Math.cos(a2Rad), p2y = vy + s * Math.sin(a2Rad);
  const p3x = p1x + s * Math.cos(a2Rad), p3y = p1y + s * Math.sin(a2Rad);
  return `<polyline points="${fmtN(p1x)},${fmtN(p1y)} ${fmtN(p3x)},${fmtN(p3y)} ${fmtN(p2x)},${fmtN(p2y)}" fill="none" stroke="#000" stroke-width="1.2"/>`;
}
function svgTickMark(x1, y1, x2, y2, count = 1) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L, ny = dx / L, ux = dx / L, uy = dy / L;
  let out = '';
  for (let i = 0; i < count; i++) {
    const off = (i - (count - 1) / 2) * 4;
    const cx = mx + ux * off, cy = my + uy * off;
    out += `<line x1="${fmtN(cx - nx * 4.5)}" y1="${fmtN(cy - ny * 4.5)}" x2="${fmtN(cx + nx * 4.5)}" y2="${fmtN(cy + ny * 4.5)}" stroke="#000" stroke-width="1.3"/>`;
  }
  return out;
}

// 1. 직사각형 넓이/변 길이 SVG
function drawRectAreaSvg(wLabel, hLabel, areaLabel) {
  const w = 240, h = 150;
  const _wn = wLabel && String(wLabel).match(/(\d+(?:\.\d+)?)/);
  const _hn = hLabel && String(hLabel).match(/(\d+(?:\.\d+)?)/);
  const rw = _wn ? Math.round(150 * Math.max(0.68, Math.min(1.18, Math.pow(parseFloat(_wn[1]) / 8, 0.45)))) : 150;
  const rh = _hn ? Math.round(85 * Math.max(0.68, Math.min(1.18, Math.pow(parseFloat(_hn[1]) / 5, 0.45)))) : 85;
  const rx = Math.round((w - rw) / 2), ry = Math.round((130 - rh) / 2);
  let b = `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="#f3f4f6" stroke="#000" stroke-width="1.8"/>`;
  if (wLabel) b += svgText(w / 2, ry + rh + 16, wLabel, { size: 14 });
  if (hLabel) b += svgText(Math.max(20, rx - 18), ry + rh / 2, hLabel, { size: 14 });
  if (areaLabel) b += svgText(w / 2, ry + rh / 2, areaLabel, { size: 14 });
  return svgWrap(w, h, b);
}

// 2. 일차함수 좌표평면 SVG (단일 또는 복수 직선)
function drawCoordPlaneSvg(lines, opts = {}) {
  const w = opts.w || 220, h = opts.h || 220;
  const cx = w / 2, cy = h / 2, sc = opts.scale || 18;
  const rng = opts.range || 5;
  let b = '';
  for (let i = -rng; i <= rng; i++) {
    if (i === 0) continue;
    const gx = cx + i * sc, gy = cy - i * sc;
    b += `<line x1="${gx}" y1="${cy - rng * sc}" x2="${gx}" y2="${cy + rng * sc}" stroke="#e5e7eb" stroke-width="0.8"/>`;
    b += `<line x1="${cx - rng * sc}" y1="${gy}" x2="${cx + rng * sc}" y2="${gy}" stroke="#e5e7eb" stroke-width="0.8"/>`;
  }
  // axes
  b += `<line x1="${cx - rng * sc - 8}" y1="${cy}" x2="${cx + rng * sc + 12}" y2="${cy}" stroke="#000" stroke-width="1.4"/>`;
  b += `<line x1="${cx}" y1="${cy + rng * sc + 8}" x2="${cx}" y2="${cy - rng * sc - 12}" stroke="#000" stroke-width="1.4"/>`;
  b += svgText(cx + rng * sc + 16, cy + 2, 'x', { size: 13, italic: true });
  b += svgText(cx + 8, cy - rng * sc - 14, 'y', { size: 13, italic: true });
  b += svgText(cx - 8, cy + 10, 'O', { size: 12, italic: true });

  for (const ln of lines) {
    const m = ln.m, c = ln.b;
    const pts = [];
    for (const x of [-rng, rng]) {
      const y = m * x + c;
      if (y >= -rng - 0.5 && y <= rng + 0.5) pts.push([x, y]);
    }
    for (const y of [-rng, rng]) {
      if (Math.abs(m) > 1e-6) {
        const x = (y - c) / m;
        if (x > -rng && x < rng) pts.push([x, y]);
      }
    }
    if (pts.length >= 2) {
      pts.sort((p, q) => p[0] - q[0]);
      const p1 = pts[0], p2 = pts[pts.length - 1];
      b += `<line x1="${fmtN(cx + p1[0] * sc)}" y1="${fmtN(cy - p1[1] * sc)}" x2="${fmtN(cx + p2[0] * sc)}" y2="${fmtN(cy - p2[1] * sc)}" stroke="#000" stroke-width="1.9"/>`;
    }
    if (ln.showIntercepts !== false) {
      if (Math.abs(c) <= rng && c !== 0) {
        b += `<circle cx="${fmtN(cx)}" cy="${fmtN(cy - c * sc)}" r="3" fill="#000"/>`;
        b += svgText(cx - 12, cy - c * sc, String(c), { size: 12 });
      }
      if (Math.abs(m) > 1e-6) {
        const xi = -c / m;
        if (Math.abs(xi) <= rng && Math.abs(xi) > 0.05) {
          b += `<circle cx="${fmtN(cx + xi * sc)}" cy="${fmtN(cy)}" r="3" fill="#000"/>`;
          const xiStr = Number.isInteger(xi) ? String(xi) : (ln.xIntLabel || '');
          if (xiStr) b += svgText(cx + xi * sc, cy + 13, xiStr, { size: 12 });
        }
      }
    }
  }
  if (opts.points) {
    for (const pt of opts.points) {
      const px = cx + pt.x * sc, py = cy - pt.y * sc;
      b += `<circle cx="${fmtN(px)}" cy="${fmtN(py)}" r="3.2" fill="#000"/>`;
      if (pt.label) b += svgText(px + (pt.dx || 10), py + (pt.dy || -10), pt.label, { size: 12 });
    }
  }
  return svgWrap(w, h, b);
}

// 3. 이등변삼각형 동적 SVG (각도 변화에 따라 꼭짓점 좌표 역산)
function drawIsoTriSvg(topAngleDeg, opts = {}) {
  const w = 230, h = 210;
  const baseHalf = 65;
  const halfRad = (Math.max(20, Math.min(130, topAngleDeg)) / 2) * Math.PI / 180;
  const height = Math.min(135, Math.max(45, baseHalf / Math.tan(halfRad)));
  const by = 175, cx = 115;
  const Ax = cx, Ay = by - height;
  const Bx = cx - baseHalf, By = by;
  const Cx = cx + baseHalf, Cy = by;
  let b = `<polygon points="${fmtN(Ax)},${fmtN(Ay)} ${fmtN(Bx)},${fmtN(By)} ${fmtN(Cx)},${fmtN(Cy)}" fill="none" stroke="#000" stroke-width="1.9"/>`;
  b += svgTickMark(Ax, Ay, Bx, By, 1) + svgTickMark(Ax, Ay, Cx, Cy, 1);
  b += svgText(Ax, Ay - 13, opts.A || 'A', { size: 14, italic: true });
  b += svgText(Bx - 12, By + 8, opts.B || 'B', { size: 14, italic: true });
  b += svgText(Cx + 12, Cy + 8, opts.C || 'C', { size: 14, italic: true });
  if (opts.angA) {
    b += svgAngleArc(Ax, Ay, Math.atan2(By - Ay, Bx - Ax), Math.atan2(Cy - Ay, Cx - Ax), ARC_RADII[0], opts.angA, 15);
  }
  if (opts.angB) {
    b += svgAngleArc(Bx, By, Math.atan2(Ay - By, Ax - Bx), 0, ARC_RADII[1], opts.angB, 16);
  }
  if (opts.angC) {
    b += svgAngleArc(Cx, Cy, Math.PI, Math.atan2(Ay - Cy, Ax - Cx), ARC_RADII[2], opts.angC, 16);
  }
  if (opts.sideLabel) b += svgText((Ax + Bx) / 2 - 18, (Ay + By) / 2, opts.sideLabel, { size: 13 });
  if (opts.baseLabel) b += svgText(cx, by + 16, opts.baseLabel, { size: 13 });
  return svgWrap(w, h, b);
}

// 4. 직각삼각형 동적 SVG
function drawRightTriSvg(opts = {}) {
  const w = 240, h = 190;
  const _an = opts.aLabel && String(opts.aLabel).match(/(\d+(?:\.\d+)?)/);
  const _bn = opts.bLabel && String(opts.bLabel).match(/(\d+(?:\.\d+)?)/);
  const ang = opts.angleDeg ? (opts.angleDeg * Math.PI / 180) : ((_an && _bn) ? Math.atan2(parseFloat(_an[1]), parseFloat(_bn[1])) : (35 * Math.PI / 180));
  const base = _bn ? Math.round(135 * Math.max(0.75, Math.min(1.15, Math.pow(parseFloat(_bn[1]) / 8, 0.35)))) : 135;
  const height = Math.min(122, Math.max(42, base * Math.tan(ang)));
  const Bx = 45, By = 155, Cx = Bx + base, Cy = By, Ax = Cx, Ay = By - height;
  let b = `<polygon points="${fmtN(Ax)},${fmtN(Ay)} ${fmtN(Bx)},${fmtN(By)} ${fmtN(Cx)},${fmtN(Cy)}" fill="none" stroke="#000" stroke-width="1.9"/>`;
  b += svgRightAngle(Cx, Cy, Math.PI, -Math.PI / 2, 11);
  b += svgText(Ax + 10, Ay - 10, opts.A || 'A', { size: 14, italic: true });
  b += svgText(Bx - 12, By + 6, opts.B || 'B', { size: 14, italic: true });
  b += svgText(Cx + 12, Cy + 6, opts.C || 'C', { size: 14, italic: true });
  if (opts.angB) b += svgAngleArc(Bx, By, Math.atan2(Ay - By, Ax - Bx), 0, ARC_RADII[0], opts.angB, 17);
  if (opts.angA) b += svgAngleArc(Ax, Ay, Math.PI / 2, Math.atan2(By - Ay, Bx - Ax), ARC_RADII[1], opts.angA, 16);
  if (opts.aLabel) b += svgText(Cx + 18, (Ay + Cy) / 2, opts.aLabel, { size: 13 });
  if (opts.bLabel) b += svgText((Bx + Cx) / 2, By + 16, opts.bLabel, { size: 13 });
  if (opts.cLabel) b += svgText((Ax + Bx) / 2 - 14, (Ay + By) / 2 - 10, opts.cLabel, { size: 13 });
  return svgWrap(w, h, b);
}

// 5. 외심/내심 동적 SVG
function drawCenterTriSvg(mode, angADeg, opts = {}) {
  const w = 240, h = 210;
  const radA = Math.max(35, Math.min(115, angADeg)) * Math.PI / 180;
  const cx = 120, cy = 105, R = 70;
  const Ax = cx - 10, Ay = cy - R;
  const Bx = cx - R * Math.sin(radA * 0.9), By = cy + R * 0.72;
  const Cx = cx + R * Math.sin(radA * 0.95), Cy = cy + R * 0.72;
  let b = `<polygon points="${fmtN(Ax)},${fmtN(Ay)} ${fmtN(Bx)},${fmtN(By)} ${fmtN(Cx)},${fmtN(Cy)}" fill="none" stroke="#000" stroke-width="1.9"/>`;
  const Px = (Ax + Bx + Cx) / 3, Py = (Ay + By + Cy) / 3 + 5;
  const lbl = mode === 'O' ? 'O' : 'I';
  b += `<circle cx="${fmtN(Px)}" cy="${fmtN(Py)}" r="2.8" fill="#000"/>`;
  b += svgText(Px + 10, Py + 10, lbl, { size: 13, italic: true });
  b += `<line x1="${fmtN(Px)}" y1="${fmtN(Py)}" x2="${fmtN(Bx)}" y2="${fmtN(By)}" stroke="#000" stroke-width="1.2" stroke-dasharray="4,3"/>`;
  b += `<line x1="${fmtN(Px)}" y1="${fmtN(Py)}" x2="${fmtN(Cx)}" y2="${fmtN(Cy)}" stroke="#000" stroke-width="1.2" stroke-dasharray="4,3"/>`;
  if (opts.connectA) b += `<line x1="${fmtN(Px)}" y1="${fmtN(Py)}" x2="${fmtN(Ax)}" y2="${fmtN(Ay)}" stroke="#000" stroke-width="1.2" stroke-dasharray="4,3"/>`;
  b += svgText(Ax, Ay - 13, 'A', { size: 14, italic: true });
  b += svgText(Bx - 12, By + 8, 'B', { size: 14, italic: true });
  b += svgText(Cx + 12, Cy + 8, 'C', { size: 14, italic: true });
  if (opts.angA) b += svgAngleArc(Ax, Ay, Math.atan2(By - Ay, Bx - Ax), Math.atan2(Cy - Ay, Cx - Ax), ARC_RADII[0], opts.angA, 15);
  if (opts.angP) b += svgAngleArc(Px, Py, Math.atan2(Cy - Py, Cx - Px), Math.atan2(By - Py, Bx - Px), ARC_RADII[1], opts.angP, 16);
  return svgWrap(w, h, b);
}

// 6. 평행사변형/사각형 동적 SVG (각도에 따라 기울기 역산)
function drawQuadSvg(angDeg, opts = {}) {
  const w = 250, h = 175;
  const rad = Math.max(40, Math.min(88, angDeg)) * Math.PI / 180;
  const _sn = opts.sideLabel && String(opts.sideLabel).match(/(\d+(?:\.\d+)?)/);
  const _bn = opts.baseLabel && String(opts.baseLabel).match(/(\d+(?:\.\d+)?)/);
  const sideL = _sn ? Math.round(85 * Math.max(0.72, Math.min(1.22, Math.pow(parseFloat(_sn[1]) / 8, 0.45)))) : 85;
  const base = _bn ? Math.round(135 * Math.max(0.74, Math.min(1.18, Math.pow(parseFloat(_bn[1]) / 12, 0.45)))) : 135;
  const Bx = 45, By = 140;
  const Cx = Bx + base, Cy = By;
  const Ax = Bx + sideL * Math.cos(rad), Ay = By - sideL * Math.sin(rad);
  const Dx = Ax + base, Dy = Ay;
  let b = `<polygon points="${fmtN(Ax)},${fmtN(Ay)} ${fmtN(Bx)},${fmtN(By)} ${fmtN(Cx)},${fmtN(Cy)} ${fmtN(Dx)},${fmtN(Dy)}" fill="none" stroke="#000" stroke-width="1.9"/>`;
  if (opts.diag === 'BD' || opts.diag === 'both') b += `<line x1="${fmtN(Bx)}" y1="${fmtN(By)}" x2="${fmtN(Dx)}" y2="${fmtN(Dy)}" stroke="#000" stroke-width="1.3"/>`;
  if (opts.diag === 'AC' || opts.diag === 'both') b += `<line x1="${fmtN(Ax)}" y1="${fmtN(Ay)}" x2="${fmtN(Cx)}" y2="${fmtN(Cy)}" stroke="#000" stroke-width="1.3"/>`;
  b += svgText(Ax - 10, Ay - 12, 'A', { size: 14, italic: true });
  b += svgText(Bx - 12, By + 8, 'B', { size: 14, italic: true });
  b += svgText(Cx + 12, Cy + 8, 'C', { size: 14, italic: true });
  b += svgText(Dx + 10, Dy - 12, 'D', { size: 14, italic: true });
  if (opts.angB) b += svgAngleArc(Bx, By, Math.atan2(Ay - By, Ax - Bx), 0, ARC_RADII[0], opts.angB, 17);
  if (opts.angC) b += svgAngleArc(Cx, Cy, Math.PI, Math.atan2(Dy - Cy, Dx - Cx), ARC_RADII[1], opts.angC, 17);
  if (opts.angA) b += svgAngleArc(Ax, Ay, 0, Math.atan2(By - Ay, Bx - Ax), ARC_RADII[2], opts.angA, 17);
  if (opts.baseLabel) b += svgText((Bx + Cx) / 2, By + 16, opts.baseLabel, { size: 13 });
  if (opts.sideLabel) b += svgText((Ax + Bx) / 2 - 16, (Ay + By) / 2, opts.sideLabel, { size: 13 });
  return svgWrap(w, h, b);
}

// 7. 평행선 & 닮음 삼각형 동적 SVG
function drawParallelTriSvg(ratioNum, ratioDen, opts = {}) {
  const w = 240, h = 195;
  const Ax = 115, Ay = 28, Bx = 42, By = 165, Cx = 195, Cy = 165;
  const t = Math.max(0.25, Math.min(0.85, ratioNum / ratioDen));
  const Dx = Ax + (Bx - Ax) * t, Dy = Ay + (By - Ay) * t;
  const Ex = Ax + (Cx - Ax) * t, Ey = Ay + (Cy - Ay) * t;
  let b = `<polygon points="${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}" fill="none" stroke="#000" stroke-width="1.9"/>`;
  b += `<line x1="${fmtN(Dx)}" y1="${fmtN(Dy)}" x2="${fmtN(Ex)}" y2="${fmtN(Ey)}" stroke="#000" stroke-width="1.7"/>`;
  b += svgText(Ax, Ay - 13, 'A', { size: 14, italic: true });
  b += svgText(Bx - 12, By + 8, 'B', { size: 14, italic: true });
  b += svgText(Cx + 12, Cy + 8, 'C', { size: 14, italic: true });
  b += svgText(Dx - 14, Dy, 'D', { size: 14, italic: true });
  b += svgText(Ex + 14, Ey, 'E', { size: 14, italic: true });
  if (opts.ad) b += svgText((Ax + Dx) / 2 - 16, (Ay + Dy) / 2, opts.ad, { size: 13 });
  if (opts.db) b += svgText((Dx + Bx) / 2 - 16, (Dy + By) / 2, opts.db, { size: 13 });
  if (opts.ae) b += svgText((Ax + Ex) / 2 + 16, (Ay + Ey) / 2, opts.ae, { size: 13 });
  if (opts.ec) b += svgText((Ex + Cx) / 2 + 16, (Ey + Cy) / 2, opts.ec, { size: 13 });
  if (opts.de) b += svgText((Dx + Ex) / 2, Dy - 11, opts.de, { size: 13 });
  if (opts.bc) b += svgText((Bx + Cx) / 2, By + 15, opts.bc, { size: 13 });
  return svgWrap(w, h, b);
}

// 8. 확률 달력/원판/격자 SVG
function drawCalendarSvg(month, startCol, days, highlightNote = '') {
  const w = 240, h = 155;
  const cw = 32, ch = 20, x0 = 8, y0 = 24;
  const daysHdr = ['일', '월', '화', '수', '목', '금', '토'];
  let b = svgText(w / 2, 11, `${month}월`, { size: 13 });
  for (let c = 0; c < 7; c++) {
    b += `<rect x="${x0 + c * cw}" y="${y0}" width="${cw}" height="${ch}" fill="#f3f4f6" stroke="#000" stroke-width="0.9"/>`;
    b += svgText(x0 + c * cw + cw / 2, y0 + ch / 2, daysHdr[c], { size: 11 });
  }
  for (let d = 1; d <= days; d++) {
    const idx = startCol + d - 1;
    const r = Math.floor(idx / 7) + 1, c = idx % 7;
    const rx = x0 + c * cw, ry = y0 + r * ch;
    b += `<rect x="${rx}" y="${ry}" width="${cw}" height="${ch}" fill="#fff" stroke="#000" stroke-width="0.8"/>`;
    b += svgText(rx + cw / 2, ry + ch / 2, String(d), { size: 11 });
  }
  return svgWrap(w, h, b);
}
function drawSpinnerSvg(n, labels) {
  const w = 160, h = 160, cx = 80, cy = 80, r = 64;
  let b = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#000" stroke-width="1.8"/>`;
  for (let i = 0; i < n; i++) {
    const a = (i * 2 * Math.PI) / n - Math.PI / 2;
    const mid = ((i + 0.5) * 2 * Math.PI) / n - Math.PI / 2;
    b += `<line x1="${cx}" y1="${cy}" x2="${fmtN(cx + r * Math.cos(a))}" y2="${fmtN(cy + r * Math.sin(a))}" stroke="#000" stroke-width="1.3"/>`;
    const lbl = (labels && labels[i] !== undefined) ? String(labels[i]) : String(i + 1);
    b += svgText(cx + r * 0.6 * Math.cos(mid), cy + r * 0.6 * Math.sin(mid), lbl, { size: 13 });
  }
  return svgWrap(w, h, b);
}

// 9. 수직선 부등식 해 SVG
function drawIneqLineSvg(val, op, label = '') {
  const w = 240, h = 68, y0 = 42, xL = 20, xR = 220;
  const _vn = Number(val);
  const cx = Number.isFinite(_vn) ? Math.round(120 + Math.max(-44, Math.min(44, _vn * 5))) : 120;
  let b = `<line x1="${xL}" y1="${y0}" x2="${xR}" y2="${y0}" stroke="#000" stroke-width="1.5"/>`;
  b += `<polyline points="${xR-6},${y0-4} ${xR},${y0} ${xR-6},${y0+4}" fill="none" stroke="#000" stroke-width="1.5"/>`;
  b += `<line x1="${cx}" y1="${y0-5}" x2="${cx}" y2="${y0+5}" stroke="#000" stroke-width="1.4"/>`;
  b += svgText(cx, y0 + 16, String(val), { size: 13 });
  const closed = (op === '<=' || op === '>=');
  const goRight = (op === '>' || op === '>=');
  const endX = goRight ? xR - 14 : xL + 10;
  const topY = 18;
  b += `<polyline points="${cx},${y0} ${cx},${topY} ${endX},${topY}" fill="none" stroke="#000" stroke-width="2"/>`;
  if (goRight) b += `<polyline points="${endX-6},${topY-4} ${endX},${topY} ${endX-6},${topY+4}" fill="none" stroke="#000" stroke-width="1.6"/>`;
  else b += `<polyline points="${endX+6},${topY-4} ${endX},${topY} ${endX+6},${topY+4}" fill="none" stroke="#000" stroke-width="1.6"/>`;
  b += `<circle cx="${cx}" cy="${y0}" r="4" fill="${closed ? '#000' : '#fff'}" stroke="#000" stroke-width="1.6"/>`;
  if (label) b += svgText(26, 16, label, { size: 13 });
  return svgWrap(w, h, b);
}

// 10. 간단한 표 SVG
function drawTableBoxSvg(headers, rows) {
  const cols = headers.length;
  const cw = Math.max(44, Math.min(72, Math.floor(220 / cols)));
  const ch = 26, x0 = 12, y0 = 12;
  const w = x0 * 2 + cw * cols, h = y0 * 2 + ch * (rows.length + 1);
  let b = '';
  for (let c = 0; c < cols; c++) {
    b += `<rect x="${x0 + c * cw}" y="${y0}" width="${cw}" height="${ch}" fill="#f3f4f6" stroke="#000" stroke-width="1.1"/>`;
    b += svgText(x0 + c * cw + cw / 2, y0 + ch / 2, headers[c], { size: 12 });
  }
  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < cols; c++) {
      b += `<rect x="${x0 + c * cw}" y="${y0 + (r + 1) * ch}" width="${cw}" height="${ch}" fill="#fff" stroke="#000" stroke-width="1"/>`;
      b += svgText(x0 + c * cw + cw / 2, y0 + (r + 1) * ch + ch / 2, String(rows[r][c]), { size: 12 });
    }
  }
  return svgWrap(w, h, b);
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
"f1_82_02_01_m2_f2a_u4_1_1_001":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2a_u4_1_1_002":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2a_u4_1_1_004":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2a_u4_1_1_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2a_u4_1_1_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2a_u4_1_1_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2a_u4_1_1_014":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2a_u4_1_2_001":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2a_u4_1_2_002":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2a_u4_1_2_004":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2a_u4_1_2_008":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2a_u4_1_2_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2a_u4_1_2_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2a_u4_1_2_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2a_u4_1_2_014":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2a_u4_1_3_001":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2a_u4_1_3_002":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2a_u4_1_3_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2a_u4_1_3_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2a_u4_1_3_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2a_u4_1_3_014":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_1_001":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_1_002":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_1_003":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_1_005":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_1_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_1_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_1_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_1_014":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_1_020":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_2_001":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_2_002":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_2_003":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_2_005":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_2_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_2_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_2_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_2_014":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_2_015":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_3_001":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_3_002":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_3_003":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_3_004":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_3_014":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2b_u4_1_3_016":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2c_u6_1_1_001":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2c_u6_1_1_004":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2c_u6_1_1_005":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2c_u6_1_1_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2c_u6_1_1_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2c_u6_1_2_001":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2c_u6_1_2_002":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2c_u6_1_2_003":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2c_u6_1_2_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2c_u6_1_2_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2c_u6_1_2_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2c_u6_1_2_014":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2c_u6_1_3_001":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2c_u6_1_3_002":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2c_u6_1_3_003":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2c_u6_1_3_010":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2c_u6_1_3_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2c_u6_1_3_018":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2d_u4_1_1_001":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2d_u4_1_1_002":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2d_u4_1_1_003":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2d_u4_1_1_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2d_u4_1_1_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2d_u4_1_1_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2d_u4_1_1_014":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2d_u4_1_1_018":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2d_u4_1_2_001":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2d_u4_1_2_003":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2d_u4_1_2_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2d_u4_1_2_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2d_u4_1_2_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2d_u4_1_2_014":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2d_u4_1_2_016":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2d_u4_1_3_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2d_u4_1_3_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2d_u4_1_3_014":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2d_u4_1_3_015":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2d_u4_1_3_020":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2e_u4_1_1_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2e_u4_1_1_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2e_u4_1_1_014":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2e_u4_1_1_015":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2e_u4_1_1_019":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2e_u4_1_2_004":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2e_u4_1_2_008":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2e_u4_1_2_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2e_u4_1_2_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2e_u4_1_2_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2e_u4_1_3_004":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2e_u4_1_3_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2f_u4_1_1_001":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2f_u4_1_1_002":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2f_u4_1_1_014":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2f_u4_1_1_015":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2f_u4_1_1_016":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2f_u4_1_2_002":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2f_u4_1_2_004":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2f_u4_1_2_005":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2f_u4_1_2_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2f_u4_1_2_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2f_u4_1_2_014":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2f_u4_1_2_015":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2f_u4_1_3_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2g_u5_1_1_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2g_u5_1_1_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2g_u5_1_1_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2g_u5_1_2_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2g_u5_1_2_016":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2g_u5_1_2_017":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2g_u5_1_2_018":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2g_u5_1_3_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2g_u5_1_3_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2g_u5_1_3_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2h_u4_1_1_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2h_u4_1_1_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2h_u4_1_1_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2h_u4_1_2_002":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2h_u4_1_2_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2h_u4_1_2_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2h_u4_1_2_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2h_u4_1_3_002":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2h_u4_1_3_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2i_u5_1_1_002":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2i_u5_1_1_003":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2i_u5_1_1_005":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2i_u5_1_1_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2i_u5_1_1_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2i_u5_1_1_014":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2i_u5_1_1_015":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2i_u5_1_1_016":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2i_u5_1_1_017":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2i_u5_1_1_020":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2i_u5_1_2_001":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2i_u5_1_2_003":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2i_u5_1_2_010":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2i_u5_1_2_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2i_u5_1_3_001":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2i_u5_1_3_007":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2i_u5_1_3_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2i_u5_1_3_014":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2j_u4_1_1_001":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2j_u4_1_1_003":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2j_u4_1_1_010":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2j_u4_1_1_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2j_u4_1_1_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2j_u4_1_1_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2j_u4_1_1_015":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2j_u4_1_1_016":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2j_u4_1_1_017":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2j_u4_1_2_003":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2j_u4_1_2_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2j_u4_1_2_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2j_u4_1_2_014":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2j_u4_1_2_015":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2j_u4_1_3_001":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2j_u4_1_3_010":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2j_u4_1_3_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2j_u4_1_3_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2j_u4_1_3_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_01_m2_f2j_u4_1_3_018":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  if (mode === 0) {
    const angB = randInt(48, 78);
    const angC = 180 - angB;
    const fig = drawQuadSvg(angB, { angB: `${angB}°`, angC: 'x' });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angC}°$`, [`$${angB}°$`, `$${angC+4}°$`, `$${angC-4}°$`, `$${angC+8}°$`, `$${180-angB-5}°$`]);
      return {
        stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `평행사변형에서 이웃하는 두 내각의 크기의 합은 $180°$이므로 $\\angle x=180°-${angB}°=${angC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림과 같은 평행사변형 $ABCD$에서 $\\angle B=${angB}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angC),
      solution: `$\\angle x=180°-${angB}°=${angC}°$이다.`,
      figure: fig
    };
  } else {
    const ab = randInt(5, 11), bc = randInt(8, 16);
    const perim = 2 * (ab + bc);
    const fig = drawQuadSvg(68, { sideLabel: `${ab} cm`, baseLabel: `${bc} cm` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${perim}\\text{ cm}$`, [`$${ab+bc}\\text{ cm}$`, `$${perim+2}\\text{ cm}$`, `$${perim-2}\\text{ cm}$`, `$${perim+4}\\text{ cm}$`, `$${2*bc+ab}\\text{ cm}$`]);
      return {
        stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 평행사변형 $ABCD$의 둘레의 길이를 고르시오.`,
        choices, answer,
        solution: `평행사변형의 두 쌍의 대변의 길이가 각각 같으므로 둘레는 $2\\times (${ab}+${bc})=${perim}\\text{ cm}$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 평행사변형 $ABCD$에서 $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{BC}=${bc}\\text{ cm}$일 때, 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
      choices: [],
      answer: String(perim),
      solution: `$2\\times (${ab}+${bc})=${perim}$이므로 둘레의 길이는 $${perim}\\text{ cm}$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_82_02_01_m2_f2a_u4_1_1_001": 2, "f1_82_02_01_m2_f2a_u4_1_1_002": 2, "f1_82_02_01_m2_f2a_u4_1_1_004": 2, "f1_82_02_01_m2_f2a_u4_1_1_011": 2, "f1_82_02_01_m2_f2a_u4_1_1_012": 3, "f1_82_02_01_m2_f2a_u4_1_1_013": 4, "f1_82_02_01_m2_f2a_u4_1_1_014": 3, "f1_82_02_01_m2_f2a_u4_1_2_001": 2, "f1_82_02_01_m2_f2a_u4_1_2_002": 2, "f1_82_02_01_m2_f2a_u4_1_2_004": 4, "f1_82_02_01_m2_f2a_u4_1_2_008": 3, "f1_82_02_01_m2_f2a_u4_1_2_011": 3, "f1_82_02_01_m2_f2a_u4_1_2_012": 3, "f1_82_02_01_m2_f2a_u4_1_2_013": 4, "f1_82_02_01_m2_f2a_u4_1_2_014": 3, "f1_82_02_01_m2_f2a_u4_1_3_001": 3, "f1_82_02_01_m2_f2a_u4_1_3_002": 3, "f1_82_02_01_m2_f2a_u4_1_3_011": 3, "f1_82_02_01_m2_f2a_u4_1_3_012": 4, "f1_82_02_01_m2_f2a_u4_1_3_013": 3, "f1_82_02_01_m2_f2a_u4_1_3_014": 4, "f1_82_02_01_m2_f2b_u4_1_1_001": 2, "f1_82_02_01_m2_f2b_u4_1_1_002": 2, "f1_82_02_01_m2_f2b_u4_1_1_003": 2, "f1_82_02_01_m2_f2b_u4_1_1_005": 3, "f1_82_02_01_m2_f2b_u4_1_1_011": 2, "f1_82_02_01_m2_f2b_u4_1_1_012": 2, "f1_82_02_01_m2_f2b_u4_1_1_013": 4, "f1_82_02_01_m2_f2b_u4_1_1_014": 2, "f1_82_02_01_m2_f2b_u4_1_1_020": 3, "f1_82_02_01_m2_f2b_u4_1_2_001": 2, "f1_82_02_01_m2_f2b_u4_1_2_002": 2, "f1_82_02_01_m2_f2b_u4_1_2_003": 2, "f1_82_02_01_m2_f2b_u4_1_2_005": 4, "f1_82_02_01_m2_f2b_u4_1_2_011": 2, "f1_82_02_01_m2_f2b_u4_1_2_012": 4, "f1_82_02_01_m2_f2b_u4_1_2_013": 4, "f1_82_02_01_m2_f2b_u4_1_2_014": 2, "f1_82_02_01_m2_f2b_u4_1_2_015": 2, "f1_82_02_01_m2_f2b_u4_1_3_001": 2, "f1_82_02_01_m2_f2b_u4_1_3_002": 3, "f1_82_02_01_m2_f2b_u4_1_3_003": 2, "f1_82_02_01_m2_f2b_u4_1_3_004": 3, "f1_82_02_01_m2_f2b_u4_1_3_014": 3, "f1_82_02_01_m2_f2b_u4_1_3_016": 3, "f1_82_02_01_m2_f2c_u6_1_1_001": 3, "f1_82_02_01_m2_f2c_u6_1_1_004": 3, "f1_82_02_01_m2_f2c_u6_1_1_005": 3, "f1_82_02_01_m2_f2c_u6_1_1_011": 3, "f1_82_02_01_m2_f2c_u6_1_1_012": 3, "f1_82_02_01_m2_f2c_u6_1_2_001": 3, "f1_82_02_01_m2_f2c_u6_1_2_002": 3, "f1_82_02_01_m2_f2c_u6_1_2_003": 4, "f1_82_02_01_m2_f2c_u6_1_2_011": 4, "f1_82_02_01_m2_f2c_u6_1_2_012": 3, "f1_82_02_01_m2_f2c_u6_1_2_013": 3, "f1_82_02_01_m2_f2c_u6_1_2_014": 3, "f1_82_02_01_m2_f2c_u6_1_3_001": 3, "f1_82_02_01_m2_f2c_u6_1_3_002": 4, "f1_82_02_01_m2_f2c_u6_1_3_003": 4, "f1_82_02_01_m2_f2c_u6_1_3_010": 3, "f1_82_02_01_m2_f2c_u6_1_3_011": 3, "f1_82_02_01_m2_f2c_u6_1_3_018": 4, "f1_82_02_01_m2_f2d_u4_1_1_001": 2, "f1_82_02_01_m2_f2d_u4_1_1_002": 3, "f1_82_02_01_m2_f2d_u4_1_1_003": 4, "f1_82_02_01_m2_f2d_u4_1_1_011": 2, "f1_82_02_01_m2_f2d_u4_1_1_012": 2, "f1_82_02_01_m2_f2d_u4_1_1_013": 4, "f1_82_02_01_m2_f2d_u4_1_1_014": 3, "f1_82_02_01_m2_f2d_u4_1_1_018": 4, "f1_82_02_01_m2_f2d_u4_1_2_001": 2, "f1_82_02_01_m2_f2d_u4_1_2_003": 4, "f1_82_02_01_m2_f2d_u4_1_2_011": 3, "f1_82_02_01_m2_f2d_u4_1_2_012": 2, "f1_82_02_01_m2_f2d_u4_1_2_013": 3, "f1_82_02_01_m2_f2d_u4_1_2_014": 3, "f1_82_02_01_m2_f2d_u4_1_2_016": 3, "f1_82_02_01_m2_f2d_u4_1_3_012": 3, "f1_82_02_01_m2_f2d_u4_1_3_013": 3, "f1_82_02_01_m2_f2d_u4_1_3_014": 4, "f1_82_02_01_m2_f2d_u4_1_3_015": 3, "f1_82_02_01_m2_f2d_u4_1_3_020": 4, "f1_82_02_01_m2_f2e_u4_1_1_012": 3, "f1_82_02_01_m2_f2e_u4_1_1_013": 4, "f1_82_02_01_m2_f2e_u4_1_1_014": 3, "f1_82_02_01_m2_f2e_u4_1_1_015": 3, "f1_82_02_01_m2_f2e_u4_1_1_019": 3, "f1_82_02_01_m2_f2e_u4_1_2_004": 4, "f1_82_02_01_m2_f2e_u4_1_2_008": 2, "f1_82_02_01_m2_f2e_u4_1_2_011": 3, "f1_82_02_01_m2_f2e_u4_1_2_012": 4, "f1_82_02_01_m2_f2e_u4_1_2_013": 3, "f1_82_02_01_m2_f2e_u4_1_3_004": 4, "f1_82_02_01_m2_f2e_u4_1_3_011": 4, "f1_82_02_01_m2_f2f_u4_1_1_001": 4, "f1_82_02_01_m2_f2f_u4_1_1_002": 4, "f1_82_02_01_m2_f2f_u4_1_1_014": 3, "f1_82_02_01_m2_f2f_u4_1_1_015": 3, "f1_82_02_01_m2_f2f_u4_1_1_016": 4, "f1_82_02_01_m2_f2f_u4_1_2_002": 3, "f1_82_02_01_m2_f2f_u4_1_2_004": 4, "f1_82_02_01_m2_f2f_u4_1_2_005": 4, "f1_82_02_01_m2_f2f_u4_1_2_012": 3, "f1_82_02_01_m2_f2f_u4_1_2_013": 2, "f1_82_02_01_m2_f2f_u4_1_2_014": 3, "f1_82_02_01_m2_f2f_u4_1_2_015": 4, "f1_82_02_01_m2_f2f_u4_1_3_012": 3, "f1_82_02_01_m2_f2g_u5_1_1_011": 3, "f1_82_02_01_m2_f2g_u5_1_1_012": 2, "f1_82_02_01_m2_f2g_u5_1_1_013": 4, "f1_82_02_01_m2_f2g_u5_1_2_011": 3, "f1_82_02_01_m2_f2g_u5_1_2_016": 2, "f1_82_02_01_m2_f2g_u5_1_2_017": 3, "f1_82_02_01_m2_f2g_u5_1_2_018": 4, "f1_82_02_01_m2_f2g_u5_1_3_011": 2, "f1_82_02_01_m2_f2g_u5_1_3_012": 3, "f1_82_02_01_m2_f2g_u5_1_3_013": 4, "f1_82_02_01_m2_f2h_u4_1_1_011": 4, "f1_82_02_01_m2_f2h_u4_1_1_012": 4, "f1_82_02_01_m2_f2h_u4_1_1_013": 4, "f1_82_02_01_m2_f2h_u4_1_2_002": 4, "f1_82_02_01_m2_f2h_u4_1_2_011": 3, "f1_82_02_01_m2_f2h_u4_1_2_012": 4, "f1_82_02_01_m2_f2h_u4_1_2_013": 3, "f1_82_02_01_m2_f2h_u4_1_3_002": 4, "f1_82_02_01_m2_f2h_u4_1_3_011": 2, "f1_82_02_01_m2_f2i_u5_1_1_002": 4, "f1_82_02_01_m2_f2i_u5_1_1_003": 4, "f1_82_02_01_m2_f2i_u5_1_1_005": 4, "f1_82_02_01_m2_f2i_u5_1_1_012": 3, "f1_82_02_01_m2_f2i_u5_1_1_013": 3, "f1_82_02_01_m2_f2i_u5_1_1_014": 4, "f1_82_02_01_m2_f2i_u5_1_1_015": 4, "f1_82_02_01_m2_f2i_u5_1_1_016": 3, "f1_82_02_01_m2_f2i_u5_1_1_017": 4, "f1_82_02_01_m2_f2i_u5_1_1_020": 3, "f1_82_02_01_m2_f2i_u5_1_2_001": 4, "f1_82_02_01_m2_f2i_u5_1_2_003": 4, "f1_82_02_01_m2_f2i_u5_1_2_010": 3, "f1_82_02_01_m2_f2i_u5_1_2_011": 4, "f1_82_02_01_m2_f2i_u5_1_3_001": 4, "f1_82_02_01_m2_f2i_u5_1_3_007": 4, "f1_82_02_01_m2_f2i_u5_1_3_013": 3, "f1_82_02_01_m2_f2i_u5_1_3_014": 3, "f1_82_02_01_m2_f2j_u4_1_1_001": 3, "f1_82_02_01_m2_f2j_u4_1_1_003": 4, "f1_82_02_01_m2_f2j_u4_1_1_010": 3, "f1_82_02_01_m2_f2j_u4_1_1_011": 3, "f1_82_02_01_m2_f2j_u4_1_1_012": 3, "f1_82_02_01_m2_f2j_u4_1_1_013": 4, "f1_82_02_01_m2_f2j_u4_1_1_015": 3, "f1_82_02_01_m2_f2j_u4_1_1_016": 3, "f1_82_02_01_m2_f2j_u4_1_1_017": 3, "f1_82_02_01_m2_f2j_u4_1_2_003": 4, "f1_82_02_01_m2_f2j_u4_1_2_012": 2, "f1_82_02_01_m2_f2j_u4_1_2_013": 3, "f1_82_02_01_m2_f2j_u4_1_2_014": 4, "f1_82_02_01_m2_f2j_u4_1_2_015": 3, "f1_82_02_01_m2_f2j_u4_1_3_001": 3, "f1_82_02_01_m2_f2j_u4_1_3_010": 2, "f1_82_02_01_m2_f2j_u4_1_3_011": 3, "f1_82_02_01_m2_f2j_u4_1_3_012": 3, "f1_82_02_01_m2_f2j_u4_1_3_013": 3, "f1_82_02_01_m2_f2j_u4_1_3_018": 3};
const __F1_NAMES={"f1_82_02_01_m2_f2a_u4_1_1_001": "추가 변형 f1_82_02_01_m2_f2a_u4_1_1_001", "f1_82_02_01_m2_f2a_u4_1_1_002": "추가 변형 f1_82_02_01_m2_f2a_u4_1_1_002", "f1_82_02_01_m2_f2a_u4_1_1_004": "추가 변형 f1_82_02_01_m2_f2a_u4_1_1_004", "f1_82_02_01_m2_f2a_u4_1_1_011": "추가 변형 f1_82_02_01_m2_f2a_u4_1_1_011", "f1_82_02_01_m2_f2a_u4_1_1_012": "추가 변형 f1_82_02_01_m2_f2a_u4_1_1_012", "f1_82_02_01_m2_f2a_u4_1_1_013": "추가 변형 f1_82_02_01_m2_f2a_u4_1_1_013", "f1_82_02_01_m2_f2a_u4_1_1_014": "추가 변형 f1_82_02_01_m2_f2a_u4_1_1_014", "f1_82_02_01_m2_f2a_u4_1_2_001": "추가 변형 f1_82_02_01_m2_f2a_u4_1_2_001", "f1_82_02_01_m2_f2a_u4_1_2_002": "추가 변형 f1_82_02_01_m2_f2a_u4_1_2_002", "f1_82_02_01_m2_f2a_u4_1_2_004": "추가 변형 f1_82_02_01_m2_f2a_u4_1_2_004", "f1_82_02_01_m2_f2a_u4_1_2_008": "추가 변형 f1_82_02_01_m2_f2a_u4_1_2_008", "f1_82_02_01_m2_f2a_u4_1_2_011": "추가 변형 f1_82_02_01_m2_f2a_u4_1_2_011", "f1_82_02_01_m2_f2a_u4_1_2_012": "추가 변형 f1_82_02_01_m2_f2a_u4_1_2_012", "f1_82_02_01_m2_f2a_u4_1_2_013": "추가 변형 f1_82_02_01_m2_f2a_u4_1_2_013", "f1_82_02_01_m2_f2a_u4_1_2_014": "추가 변형 f1_82_02_01_m2_f2a_u4_1_2_014", "f1_82_02_01_m2_f2a_u4_1_3_001": "추가 변형 f1_82_02_01_m2_f2a_u4_1_3_001", "f1_82_02_01_m2_f2a_u4_1_3_002": "추가 변형 f1_82_02_01_m2_f2a_u4_1_3_002", "f1_82_02_01_m2_f2a_u4_1_3_011": "추가 변형 f1_82_02_01_m2_f2a_u4_1_3_011", "f1_82_02_01_m2_f2a_u4_1_3_012": "추가 변형 f1_82_02_01_m2_f2a_u4_1_3_012", "f1_82_02_01_m2_f2a_u4_1_3_013": "추가 변형 f1_82_02_01_m2_f2a_u4_1_3_013", "f1_82_02_01_m2_f2a_u4_1_3_014": "추가 변형 f1_82_02_01_m2_f2a_u4_1_3_014", "f1_82_02_01_m2_f2b_u4_1_1_001": "추가 변형 f1_82_02_01_m2_f2b_u4_1_1_001", "f1_82_02_01_m2_f2b_u4_1_1_002": "추가 변형 f1_82_02_01_m2_f2b_u4_1_1_002", "f1_82_02_01_m2_f2b_u4_1_1_003": "추가 변형 f1_82_02_01_m2_f2b_u4_1_1_003", "f1_82_02_01_m2_f2b_u4_1_1_005": "추가 변형 f1_82_02_01_m2_f2b_u4_1_1_005", "f1_82_02_01_m2_f2b_u4_1_1_011": "추가 변형 f1_82_02_01_m2_f2b_u4_1_1_011", "f1_82_02_01_m2_f2b_u4_1_1_012": "추가 변형 f1_82_02_01_m2_f2b_u4_1_1_012", "f1_82_02_01_m2_f2b_u4_1_1_013": "추가 변형 f1_82_02_01_m2_f2b_u4_1_1_013", "f1_82_02_01_m2_f2b_u4_1_1_014": "추가 변형 f1_82_02_01_m2_f2b_u4_1_1_014", "f1_82_02_01_m2_f2b_u4_1_1_020": "추가 변형 f1_82_02_01_m2_f2b_u4_1_1_020", "f1_82_02_01_m2_f2b_u4_1_2_001": "추가 변형 f1_82_02_01_m2_f2b_u4_1_2_001", "f1_82_02_01_m2_f2b_u4_1_2_002": "추가 변형 f1_82_02_01_m2_f2b_u4_1_2_002", "f1_82_02_01_m2_f2b_u4_1_2_003": "추가 변형 f1_82_02_01_m2_f2b_u4_1_2_003", "f1_82_02_01_m2_f2b_u4_1_2_005": "추가 변형 f1_82_02_01_m2_f2b_u4_1_2_005", "f1_82_02_01_m2_f2b_u4_1_2_011": "추가 변형 f1_82_02_01_m2_f2b_u4_1_2_011", "f1_82_02_01_m2_f2b_u4_1_2_012": "추가 변형 f1_82_02_01_m2_f2b_u4_1_2_012", "f1_82_02_01_m2_f2b_u4_1_2_013": "추가 변형 f1_82_02_01_m2_f2b_u4_1_2_013", "f1_82_02_01_m2_f2b_u4_1_2_014": "추가 변형 f1_82_02_01_m2_f2b_u4_1_2_014", "f1_82_02_01_m2_f2b_u4_1_2_015": "추가 변형 f1_82_02_01_m2_f2b_u4_1_2_015", "f1_82_02_01_m2_f2b_u4_1_3_001": "추가 변형 f1_82_02_01_m2_f2b_u4_1_3_001", "f1_82_02_01_m2_f2b_u4_1_3_002": "추가 변형 f1_82_02_01_m2_f2b_u4_1_3_002", "f1_82_02_01_m2_f2b_u4_1_3_003": "추가 변형 f1_82_02_01_m2_f2b_u4_1_3_003", "f1_82_02_01_m2_f2b_u4_1_3_004": "추가 변형 f1_82_02_01_m2_f2b_u4_1_3_004", "f1_82_02_01_m2_f2b_u4_1_3_014": "추가 변형 f1_82_02_01_m2_f2b_u4_1_3_014", "f1_82_02_01_m2_f2b_u4_1_3_016": "추가 변형 f1_82_02_01_m2_f2b_u4_1_3_016", "f1_82_02_01_m2_f2c_u6_1_1_001": "추가 변형 f1_82_02_01_m2_f2c_u6_1_1_001", "f1_82_02_01_m2_f2c_u6_1_1_004": "추가 변형 f1_82_02_01_m2_f2c_u6_1_1_004", "f1_82_02_01_m2_f2c_u6_1_1_005": "추가 변형 f1_82_02_01_m2_f2c_u6_1_1_005", "f1_82_02_01_m2_f2c_u6_1_1_011": "추가 변형 f1_82_02_01_m2_f2c_u6_1_1_011", "f1_82_02_01_m2_f2c_u6_1_1_012": "추가 변형 f1_82_02_01_m2_f2c_u6_1_1_012", "f1_82_02_01_m2_f2c_u6_1_2_001": "추가 변형 f1_82_02_01_m2_f2c_u6_1_2_001", "f1_82_02_01_m2_f2c_u6_1_2_002": "추가 변형 f1_82_02_01_m2_f2c_u6_1_2_002", "f1_82_02_01_m2_f2c_u6_1_2_003": "추가 변형 f1_82_02_01_m2_f2c_u6_1_2_003", "f1_82_02_01_m2_f2c_u6_1_2_011": "추가 변형 f1_82_02_01_m2_f2c_u6_1_2_011", "f1_82_02_01_m2_f2c_u6_1_2_012": "추가 변형 f1_82_02_01_m2_f2c_u6_1_2_012", "f1_82_02_01_m2_f2c_u6_1_2_013": "추가 변형 f1_82_02_01_m2_f2c_u6_1_2_013", "f1_82_02_01_m2_f2c_u6_1_2_014": "추가 변형 f1_82_02_01_m2_f2c_u6_1_2_014", "f1_82_02_01_m2_f2c_u6_1_3_001": "추가 변형 f1_82_02_01_m2_f2c_u6_1_3_001", "f1_82_02_01_m2_f2c_u6_1_3_002": "추가 변형 f1_82_02_01_m2_f2c_u6_1_3_002", "f1_82_02_01_m2_f2c_u6_1_3_003": "추가 변형 f1_82_02_01_m2_f2c_u6_1_3_003", "f1_82_02_01_m2_f2c_u6_1_3_010": "추가 변형 f1_82_02_01_m2_f2c_u6_1_3_010", "f1_82_02_01_m2_f2c_u6_1_3_011": "추가 변형 f1_82_02_01_m2_f2c_u6_1_3_011", "f1_82_02_01_m2_f2c_u6_1_3_018": "추가 변형 f1_82_02_01_m2_f2c_u6_1_3_018", "f1_82_02_01_m2_f2d_u4_1_1_001": "추가 변형 f1_82_02_01_m2_f2d_u4_1_1_001", "f1_82_02_01_m2_f2d_u4_1_1_002": "추가 변형 f1_82_02_01_m2_f2d_u4_1_1_002", "f1_82_02_01_m2_f2d_u4_1_1_003": "추가 변형 f1_82_02_01_m2_f2d_u4_1_1_003", "f1_82_02_01_m2_f2d_u4_1_1_011": "추가 변형 f1_82_02_01_m2_f2d_u4_1_1_011", "f1_82_02_01_m2_f2d_u4_1_1_012": "추가 변형 f1_82_02_01_m2_f2d_u4_1_1_012", "f1_82_02_01_m2_f2d_u4_1_1_013": "추가 변형 f1_82_02_01_m2_f2d_u4_1_1_013", "f1_82_02_01_m2_f2d_u4_1_1_014": "추가 변형 f1_82_02_01_m2_f2d_u4_1_1_014", "f1_82_02_01_m2_f2d_u4_1_1_018": "추가 변형 f1_82_02_01_m2_f2d_u4_1_1_018", "f1_82_02_01_m2_f2d_u4_1_2_001": "추가 변형 f1_82_02_01_m2_f2d_u4_1_2_001", "f1_82_02_01_m2_f2d_u4_1_2_003": "추가 변형 f1_82_02_01_m2_f2d_u4_1_2_003", "f1_82_02_01_m2_f2d_u4_1_2_011": "추가 변형 f1_82_02_01_m2_f2d_u4_1_2_011", "f1_82_02_01_m2_f2d_u4_1_2_012": "추가 변형 f1_82_02_01_m2_f2d_u4_1_2_012", "f1_82_02_01_m2_f2d_u4_1_2_013": "추가 변형 f1_82_02_01_m2_f2d_u4_1_2_013", "f1_82_02_01_m2_f2d_u4_1_2_014": "추가 변형 f1_82_02_01_m2_f2d_u4_1_2_014", "f1_82_02_01_m2_f2d_u4_1_2_016": "추가 변형 f1_82_02_01_m2_f2d_u4_1_2_016", "f1_82_02_01_m2_f2d_u4_1_3_012": "추가 변형 f1_82_02_01_m2_f2d_u4_1_3_012", "f1_82_02_01_m2_f2d_u4_1_3_013": "추가 변형 f1_82_02_01_m2_f2d_u4_1_3_013", "f1_82_02_01_m2_f2d_u4_1_3_014": "추가 변형 f1_82_02_01_m2_f2d_u4_1_3_014", "f1_82_02_01_m2_f2d_u4_1_3_015": "추가 변형 f1_82_02_01_m2_f2d_u4_1_3_015", "f1_82_02_01_m2_f2d_u4_1_3_020": "추가 변형 f1_82_02_01_m2_f2d_u4_1_3_020", "f1_82_02_01_m2_f2e_u4_1_1_012": "추가 변형 f1_82_02_01_m2_f2e_u4_1_1_012", "f1_82_02_01_m2_f2e_u4_1_1_013": "추가 변형 f1_82_02_01_m2_f2e_u4_1_1_013", "f1_82_02_01_m2_f2e_u4_1_1_014": "추가 변형 f1_82_02_01_m2_f2e_u4_1_1_014", "f1_82_02_01_m2_f2e_u4_1_1_015": "추가 변형 f1_82_02_01_m2_f2e_u4_1_1_015", "f1_82_02_01_m2_f2e_u4_1_1_019": "추가 변형 f1_82_02_01_m2_f2e_u4_1_1_019", "f1_82_02_01_m2_f2e_u4_1_2_004": "추가 변형 f1_82_02_01_m2_f2e_u4_1_2_004", "f1_82_02_01_m2_f2e_u4_1_2_008": "추가 변형 f1_82_02_01_m2_f2e_u4_1_2_008", "f1_82_02_01_m2_f2e_u4_1_2_011": "추가 변형 f1_82_02_01_m2_f2e_u4_1_2_011", "f1_82_02_01_m2_f2e_u4_1_2_012": "추가 변형 f1_82_02_01_m2_f2e_u4_1_2_012", "f1_82_02_01_m2_f2e_u4_1_2_013": "추가 변형 f1_82_02_01_m2_f2e_u4_1_2_013", "f1_82_02_01_m2_f2e_u4_1_3_004": "추가 변형 f1_82_02_01_m2_f2e_u4_1_3_004", "f1_82_02_01_m2_f2e_u4_1_3_011": "추가 변형 f1_82_02_01_m2_f2e_u4_1_3_011", "f1_82_02_01_m2_f2f_u4_1_1_001": "추가 변형 f1_82_02_01_m2_f2f_u4_1_1_001", "f1_82_02_01_m2_f2f_u4_1_1_002": "추가 변형 f1_82_02_01_m2_f2f_u4_1_1_002", "f1_82_02_01_m2_f2f_u4_1_1_014": "추가 변형 f1_82_02_01_m2_f2f_u4_1_1_014", "f1_82_02_01_m2_f2f_u4_1_1_015": "추가 변형 f1_82_02_01_m2_f2f_u4_1_1_015", "f1_82_02_01_m2_f2f_u4_1_1_016": "추가 변형 f1_82_02_01_m2_f2f_u4_1_1_016", "f1_82_02_01_m2_f2f_u4_1_2_002": "추가 변형 f1_82_02_01_m2_f2f_u4_1_2_002", "f1_82_02_01_m2_f2f_u4_1_2_004": "추가 변형 f1_82_02_01_m2_f2f_u4_1_2_004", "f1_82_02_01_m2_f2f_u4_1_2_005": "추가 변형 f1_82_02_01_m2_f2f_u4_1_2_005", "f1_82_02_01_m2_f2f_u4_1_2_012": "추가 변형 f1_82_02_01_m2_f2f_u4_1_2_012", "f1_82_02_01_m2_f2f_u4_1_2_013": "추가 변형 f1_82_02_01_m2_f2f_u4_1_2_013", "f1_82_02_01_m2_f2f_u4_1_2_014": "추가 변형 f1_82_02_01_m2_f2f_u4_1_2_014", "f1_82_02_01_m2_f2f_u4_1_2_015": "추가 변형 f1_82_02_01_m2_f2f_u4_1_2_015", "f1_82_02_01_m2_f2f_u4_1_3_012": "추가 변형 f1_82_02_01_m2_f2f_u4_1_3_012", "f1_82_02_01_m2_f2g_u5_1_1_011": "추가 변형 f1_82_02_01_m2_f2g_u5_1_1_011", "f1_82_02_01_m2_f2g_u5_1_1_012": "추가 변형 f1_82_02_01_m2_f2g_u5_1_1_012", "f1_82_02_01_m2_f2g_u5_1_1_013": "추가 변형 f1_82_02_01_m2_f2g_u5_1_1_013", "f1_82_02_01_m2_f2g_u5_1_2_011": "추가 변형 f1_82_02_01_m2_f2g_u5_1_2_011", "f1_82_02_01_m2_f2g_u5_1_2_016": "추가 변형 f1_82_02_01_m2_f2g_u5_1_2_016", "f1_82_02_01_m2_f2g_u5_1_2_017": "추가 변형 f1_82_02_01_m2_f2g_u5_1_2_017", "f1_82_02_01_m2_f2g_u5_1_2_018": "추가 변형 f1_82_02_01_m2_f2g_u5_1_2_018", "f1_82_02_01_m2_f2g_u5_1_3_011": "추가 변형 f1_82_02_01_m2_f2g_u5_1_3_011", "f1_82_02_01_m2_f2g_u5_1_3_012": "추가 변형 f1_82_02_01_m2_f2g_u5_1_3_012", "f1_82_02_01_m2_f2g_u5_1_3_013": "추가 변형 f1_82_02_01_m2_f2g_u5_1_3_013", "f1_82_02_01_m2_f2h_u4_1_1_011": "추가 변형 f1_82_02_01_m2_f2h_u4_1_1_011", "f1_82_02_01_m2_f2h_u4_1_1_012": "추가 변형 f1_82_02_01_m2_f2h_u4_1_1_012", "f1_82_02_01_m2_f2h_u4_1_1_013": "추가 변형 f1_82_02_01_m2_f2h_u4_1_1_013", "f1_82_02_01_m2_f2h_u4_1_2_002": "추가 변형 f1_82_02_01_m2_f2h_u4_1_2_002", "f1_82_02_01_m2_f2h_u4_1_2_011": "추가 변형 f1_82_02_01_m2_f2h_u4_1_2_011", "f1_82_02_01_m2_f2h_u4_1_2_012": "추가 변형 f1_82_02_01_m2_f2h_u4_1_2_012", "f1_82_02_01_m2_f2h_u4_1_2_013": "추가 변형 f1_82_02_01_m2_f2h_u4_1_2_013", "f1_82_02_01_m2_f2h_u4_1_3_002": "추가 변형 f1_82_02_01_m2_f2h_u4_1_3_002", "f1_82_02_01_m2_f2h_u4_1_3_011": "추가 변형 f1_82_02_01_m2_f2h_u4_1_3_011", "f1_82_02_01_m2_f2i_u5_1_1_002": "추가 변형 f1_82_02_01_m2_f2i_u5_1_1_002", "f1_82_02_01_m2_f2i_u5_1_1_003": "추가 변형 f1_82_02_01_m2_f2i_u5_1_1_003", "f1_82_02_01_m2_f2i_u5_1_1_005": "추가 변형 f1_82_02_01_m2_f2i_u5_1_1_005", "f1_82_02_01_m2_f2i_u5_1_1_012": "추가 변형 f1_82_02_01_m2_f2i_u5_1_1_012", "f1_82_02_01_m2_f2i_u5_1_1_013": "추가 변형 f1_82_02_01_m2_f2i_u5_1_1_013", "f1_82_02_01_m2_f2i_u5_1_1_014": "추가 변형 f1_82_02_01_m2_f2i_u5_1_1_014", "f1_82_02_01_m2_f2i_u5_1_1_015": "추가 변형 f1_82_02_01_m2_f2i_u5_1_1_015", "f1_82_02_01_m2_f2i_u5_1_1_016": "추가 변형 f1_82_02_01_m2_f2i_u5_1_1_016", "f1_82_02_01_m2_f2i_u5_1_1_017": "추가 변형 f1_82_02_01_m2_f2i_u5_1_1_017", "f1_82_02_01_m2_f2i_u5_1_1_020": "추가 변형 f1_82_02_01_m2_f2i_u5_1_1_020", "f1_82_02_01_m2_f2i_u5_1_2_001": "추가 변형 f1_82_02_01_m2_f2i_u5_1_2_001", "f1_82_02_01_m2_f2i_u5_1_2_003": "추가 변형 f1_82_02_01_m2_f2i_u5_1_2_003", "f1_82_02_01_m2_f2i_u5_1_2_010": "추가 변형 f1_82_02_01_m2_f2i_u5_1_2_010", "f1_82_02_01_m2_f2i_u5_1_2_011": "추가 변형 f1_82_02_01_m2_f2i_u5_1_2_011", "f1_82_02_01_m2_f2i_u5_1_3_001": "추가 변형 f1_82_02_01_m2_f2i_u5_1_3_001", "f1_82_02_01_m2_f2i_u5_1_3_007": "추가 변형 f1_82_02_01_m2_f2i_u5_1_3_007", "f1_82_02_01_m2_f2i_u5_1_3_013": "추가 변형 f1_82_02_01_m2_f2i_u5_1_3_013", "f1_82_02_01_m2_f2i_u5_1_3_014": "추가 변형 f1_82_02_01_m2_f2i_u5_1_3_014", "f1_82_02_01_m2_f2j_u4_1_1_001": "추가 변형 f1_82_02_01_m2_f2j_u4_1_1_001", "f1_82_02_01_m2_f2j_u4_1_1_003": "추가 변형 f1_82_02_01_m2_f2j_u4_1_1_003", "f1_82_02_01_m2_f2j_u4_1_1_010": "추가 변형 f1_82_02_01_m2_f2j_u4_1_1_010", "f1_82_02_01_m2_f2j_u4_1_1_011": "추가 변형 f1_82_02_01_m2_f2j_u4_1_1_011", "f1_82_02_01_m2_f2j_u4_1_1_012": "추가 변형 f1_82_02_01_m2_f2j_u4_1_1_012", "f1_82_02_01_m2_f2j_u4_1_1_013": "추가 변형 f1_82_02_01_m2_f2j_u4_1_1_013", "f1_82_02_01_m2_f2j_u4_1_1_015": "추가 변형 f1_82_02_01_m2_f2j_u4_1_1_015", "f1_82_02_01_m2_f2j_u4_1_1_016": "추가 변형 f1_82_02_01_m2_f2j_u4_1_1_016", "f1_82_02_01_m2_f2j_u4_1_1_017": "추가 변형 f1_82_02_01_m2_f2j_u4_1_1_017", "f1_82_02_01_m2_f2j_u4_1_2_003": "추가 변형 f1_82_02_01_m2_f2j_u4_1_2_003", "f1_82_02_01_m2_f2j_u4_1_2_012": "추가 변형 f1_82_02_01_m2_f2j_u4_1_2_012", "f1_82_02_01_m2_f2j_u4_1_2_013": "추가 변형 f1_82_02_01_m2_f2j_u4_1_2_013", "f1_82_02_01_m2_f2j_u4_1_2_014": "추가 변형 f1_82_02_01_m2_f2j_u4_1_2_014", "f1_82_02_01_m2_f2j_u4_1_2_015": "추가 변형 f1_82_02_01_m2_f2j_u4_1_2_015", "f1_82_02_01_m2_f2j_u4_1_3_001": "추가 변형 f1_82_02_01_m2_f2j_u4_1_3_001", "f1_82_02_01_m2_f2j_u4_1_3_010": "추가 변형 f1_82_02_01_m2_f2j_u4_1_3_010", "f1_82_02_01_m2_f2j_u4_1_3_011": "추가 변형 f1_82_02_01_m2_f2j_u4_1_3_011", "f1_82_02_01_m2_f2j_u4_1_3_012": "추가 변형 f1_82_02_01_m2_f2j_u4_1_3_012", "f1_82_02_01_m2_f2j_u4_1_3_013": "추가 변형 f1_82_02_01_m2_f2j_u4_1_3_013", "f1_82_02_01_m2_f2j_u4_1_3_018": "추가 변형 f1_82_02_01_m2_f2j_u4_1_3_018"};
const __F1_IDS=["f1_82_02_01_m2_f2a_u4_1_1_001", "f1_82_02_01_m2_f2a_u4_1_1_002", "f1_82_02_01_m2_f2a_u4_1_1_004", "f1_82_02_01_m2_f2a_u4_1_1_011", "f1_82_02_01_m2_f2a_u4_1_1_012", "f1_82_02_01_m2_f2a_u4_1_1_013", "f1_82_02_01_m2_f2a_u4_1_1_014", "f1_82_02_01_m2_f2a_u4_1_2_001", "f1_82_02_01_m2_f2a_u4_1_2_002", "f1_82_02_01_m2_f2a_u4_1_2_004", "f1_82_02_01_m2_f2a_u4_1_2_008", "f1_82_02_01_m2_f2a_u4_1_2_011", "f1_82_02_01_m2_f2a_u4_1_2_012", "f1_82_02_01_m2_f2a_u4_1_2_013", "f1_82_02_01_m2_f2a_u4_1_2_014", "f1_82_02_01_m2_f2a_u4_1_3_001", "f1_82_02_01_m2_f2a_u4_1_3_002", "f1_82_02_01_m2_f2a_u4_1_3_011", "f1_82_02_01_m2_f2a_u4_1_3_012", "f1_82_02_01_m2_f2a_u4_1_3_013", "f1_82_02_01_m2_f2a_u4_1_3_014", "f1_82_02_01_m2_f2b_u4_1_1_001", "f1_82_02_01_m2_f2b_u4_1_1_002", "f1_82_02_01_m2_f2b_u4_1_1_003", "f1_82_02_01_m2_f2b_u4_1_1_005", "f1_82_02_01_m2_f2b_u4_1_1_011", "f1_82_02_01_m2_f2b_u4_1_1_012", "f1_82_02_01_m2_f2b_u4_1_1_013", "f1_82_02_01_m2_f2b_u4_1_1_014", "f1_82_02_01_m2_f2b_u4_1_1_020", "f1_82_02_01_m2_f2b_u4_1_2_001", "f1_82_02_01_m2_f2b_u4_1_2_002", "f1_82_02_01_m2_f2b_u4_1_2_003", "f1_82_02_01_m2_f2b_u4_1_2_005", "f1_82_02_01_m2_f2b_u4_1_2_011", "f1_82_02_01_m2_f2b_u4_1_2_012", "f1_82_02_01_m2_f2b_u4_1_2_013", "f1_82_02_01_m2_f2b_u4_1_2_014", "f1_82_02_01_m2_f2b_u4_1_2_015", "f1_82_02_01_m2_f2b_u4_1_3_001", "f1_82_02_01_m2_f2b_u4_1_3_002", "f1_82_02_01_m2_f2b_u4_1_3_003", "f1_82_02_01_m2_f2b_u4_1_3_004", "f1_82_02_01_m2_f2b_u4_1_3_014", "f1_82_02_01_m2_f2b_u4_1_3_016", "f1_82_02_01_m2_f2c_u6_1_1_001", "f1_82_02_01_m2_f2c_u6_1_1_004", "f1_82_02_01_m2_f2c_u6_1_1_005", "f1_82_02_01_m2_f2c_u6_1_1_011", "f1_82_02_01_m2_f2c_u6_1_1_012", "f1_82_02_01_m2_f2c_u6_1_2_001", "f1_82_02_01_m2_f2c_u6_1_2_002", "f1_82_02_01_m2_f2c_u6_1_2_003", "f1_82_02_01_m2_f2c_u6_1_2_011", "f1_82_02_01_m2_f2c_u6_1_2_012", "f1_82_02_01_m2_f2c_u6_1_2_013", "f1_82_02_01_m2_f2c_u6_1_2_014", "f1_82_02_01_m2_f2c_u6_1_3_001", "f1_82_02_01_m2_f2c_u6_1_3_002", "f1_82_02_01_m2_f2c_u6_1_3_003", "f1_82_02_01_m2_f2c_u6_1_3_010", "f1_82_02_01_m2_f2c_u6_1_3_011", "f1_82_02_01_m2_f2c_u6_1_3_018", "f1_82_02_01_m2_f2d_u4_1_1_001", "f1_82_02_01_m2_f2d_u4_1_1_002", "f1_82_02_01_m2_f2d_u4_1_1_003", "f1_82_02_01_m2_f2d_u4_1_1_011", "f1_82_02_01_m2_f2d_u4_1_1_012", "f1_82_02_01_m2_f2d_u4_1_1_013", "f1_82_02_01_m2_f2d_u4_1_1_014", "f1_82_02_01_m2_f2d_u4_1_1_018", "f1_82_02_01_m2_f2d_u4_1_2_001", "f1_82_02_01_m2_f2d_u4_1_2_003", "f1_82_02_01_m2_f2d_u4_1_2_011", "f1_82_02_01_m2_f2d_u4_1_2_012", "f1_82_02_01_m2_f2d_u4_1_2_013", "f1_82_02_01_m2_f2d_u4_1_2_014", "f1_82_02_01_m2_f2d_u4_1_2_016", "f1_82_02_01_m2_f2d_u4_1_3_012", "f1_82_02_01_m2_f2d_u4_1_3_013", "f1_82_02_01_m2_f2d_u4_1_3_014", "f1_82_02_01_m2_f2d_u4_1_3_015", "f1_82_02_01_m2_f2d_u4_1_3_020", "f1_82_02_01_m2_f2e_u4_1_1_012", "f1_82_02_01_m2_f2e_u4_1_1_013", "f1_82_02_01_m2_f2e_u4_1_1_014", "f1_82_02_01_m2_f2e_u4_1_1_015", "f1_82_02_01_m2_f2e_u4_1_1_019", "f1_82_02_01_m2_f2e_u4_1_2_004", "f1_82_02_01_m2_f2e_u4_1_2_008", "f1_82_02_01_m2_f2e_u4_1_2_011", "f1_82_02_01_m2_f2e_u4_1_2_012", "f1_82_02_01_m2_f2e_u4_1_2_013", "f1_82_02_01_m2_f2e_u4_1_3_004", "f1_82_02_01_m2_f2e_u4_1_3_011", "f1_82_02_01_m2_f2f_u4_1_1_001", "f1_82_02_01_m2_f2f_u4_1_1_002", "f1_82_02_01_m2_f2f_u4_1_1_014", "f1_82_02_01_m2_f2f_u4_1_1_015", "f1_82_02_01_m2_f2f_u4_1_1_016", "f1_82_02_01_m2_f2f_u4_1_2_002", "f1_82_02_01_m2_f2f_u4_1_2_004", "f1_82_02_01_m2_f2f_u4_1_2_005", "f1_82_02_01_m2_f2f_u4_1_2_012", "f1_82_02_01_m2_f2f_u4_1_2_013", "f1_82_02_01_m2_f2f_u4_1_2_014", "f1_82_02_01_m2_f2f_u4_1_2_015", "f1_82_02_01_m2_f2f_u4_1_3_012", "f1_82_02_01_m2_f2g_u5_1_1_011", "f1_82_02_01_m2_f2g_u5_1_1_012", "f1_82_02_01_m2_f2g_u5_1_1_013", "f1_82_02_01_m2_f2g_u5_1_2_011", "f1_82_02_01_m2_f2g_u5_1_2_016", "f1_82_02_01_m2_f2g_u5_1_2_017", "f1_82_02_01_m2_f2g_u5_1_2_018", "f1_82_02_01_m2_f2g_u5_1_3_011", "f1_82_02_01_m2_f2g_u5_1_3_012", "f1_82_02_01_m2_f2g_u5_1_3_013", "f1_82_02_01_m2_f2h_u4_1_1_011", "f1_82_02_01_m2_f2h_u4_1_1_012", "f1_82_02_01_m2_f2h_u4_1_1_013", "f1_82_02_01_m2_f2h_u4_1_2_002", "f1_82_02_01_m2_f2h_u4_1_2_011", "f1_82_02_01_m2_f2h_u4_1_2_012", "f1_82_02_01_m2_f2h_u4_1_2_013", "f1_82_02_01_m2_f2h_u4_1_3_002", "f1_82_02_01_m2_f2h_u4_1_3_011", "f1_82_02_01_m2_f2i_u5_1_1_002", "f1_82_02_01_m2_f2i_u5_1_1_003", "f1_82_02_01_m2_f2i_u5_1_1_005", "f1_82_02_01_m2_f2i_u5_1_1_012", "f1_82_02_01_m2_f2i_u5_1_1_013", "f1_82_02_01_m2_f2i_u5_1_1_014", "f1_82_02_01_m2_f2i_u5_1_1_015", "f1_82_02_01_m2_f2i_u5_1_1_016", "f1_82_02_01_m2_f2i_u5_1_1_017", "f1_82_02_01_m2_f2i_u5_1_1_020", "f1_82_02_01_m2_f2i_u5_1_2_001", "f1_82_02_01_m2_f2i_u5_1_2_003", "f1_82_02_01_m2_f2i_u5_1_2_010", "f1_82_02_01_m2_f2i_u5_1_2_011", "f1_82_02_01_m2_f2i_u5_1_3_001", "f1_82_02_01_m2_f2i_u5_1_3_007", "f1_82_02_01_m2_f2i_u5_1_3_013", "f1_82_02_01_m2_f2i_u5_1_3_014", "f1_82_02_01_m2_f2j_u4_1_1_001", "f1_82_02_01_m2_f2j_u4_1_1_003", "f1_82_02_01_m2_f2j_u4_1_1_010", "f1_82_02_01_m2_f2j_u4_1_1_011", "f1_82_02_01_m2_f2j_u4_1_1_012", "f1_82_02_01_m2_f2j_u4_1_1_013", "f1_82_02_01_m2_f2j_u4_1_1_015", "f1_82_02_01_m2_f2j_u4_1_1_016", "f1_82_02_01_m2_f2j_u4_1_1_017", "f1_82_02_01_m2_f2j_u4_1_2_003", "f1_82_02_01_m2_f2j_u4_1_2_012", "f1_82_02_01_m2_f2j_u4_1_2_013", "f1_82_02_01_m2_f2j_u4_1_2_014", "f1_82_02_01_m2_f2j_u4_1_2_015", "f1_82_02_01_m2_f2j_u4_1_3_001", "f1_82_02_01_m2_f2j_u4_1_3_010", "f1_82_02_01_m2_f2j_u4_1_3_011", "f1_82_02_01_m2_f2j_u4_1_3_012", "f1_82_02_01_m2_f2j_u4_1_3_013", "f1_82_02_01_m2_f2j_u4_1_3_018"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m2_quad",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();
(function(){
let __F1_R;
const __F1_RESETS=[];
const Math=Object.create(globalThis.Math);Object.defineProperty(Math,"random",{value:()=>__F1_R.next()});

// ===== MATH & CHOICE HELPERS =====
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
  a = Math.abs(a); b = Math.abs(b);
  while (b) { const t = a % b; a = b; b = t; }
  return a || 1;
}
function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}
function simpFrac(n, d) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d);
  return [n / g, d / g];
}
function fracTex(n, d) {
  const [sn, sd] = simpFrac(n, d);
  if (sd === 1) return String(sn);
  if (sn < 0) return `-\\frac{${-sn}}{${sd}}`;
  return `\\frac{${sn}}{${sd}}`;
}
function signedTerm(coef, varStr, isFirst) {
  if (coef === 0) return '';
  const absC = Math.abs(coef);
  const cStr = (absC === 1 && varStr) ? '' : String(absC);
  if (isFirst) return (coef < 0 ? '-' : '') + cStr + varStr;
  return (coef < 0 ? '-' : '+') + cStr + varStr;
}
function makeChoices5(correctStr, candidates) {
  const seen = new Set([String(correctStr)]);
  const dists = [];
  for (const c of candidates) {
    const s = String(c);
    if (!seen.has(s)) {
      seen.add(s);
      dists.push(s);
      if (dists.length === 4) break;
    }
  }
  let guard = 0;
  while (dists.length < 4 && guard < 50) {
    guard++;
    const cand = String(correctStr) + (guard % 2 === 0 ? ` + ${guard}` : '');
    if (!seen.has(cand)) { seen.add(cand); dists.push(cand); }
  }
  const all = shuffle([String(correctStr), ...dists.slice(0, 4)]);
  const idx = all.indexOf(String(correctStr));
  const marks = ['①', '②', '③', '④', '⑤'];
  return { choices: all, answer: marks[idx] };
}

// ===== PICTURE_TOOL STYLE DYNAMIC SVG HELPERS =====
const SVG_FONT = "'Times New Roman', Georgia, 'Noto Serif KR', 'Malgun Gothic', serif";
const ARC_RADII = [18, 27, 21, 30];

function escXml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function fmtN(n) { return Number(Number(n).toFixed(2)); }
function svgWrap(w, h, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="background:#fff;max-width:100%;height:auto;">` +
    `<rect width="${w}" height="${h}" fill="#ffffff"/>` + body + `</svg>`;
}
function svgText(x, y, txt, opts = {}) {
  const fs = opts.size || 14;
  const anchor = opts.anchor || 'middle';
  const italic = opts.italic ? ' font-style="italic"' : '';
  return `<text x="${fmtN(x)}" y="${fmtN(y)}" font-family="${SVG_FONT}" font-size="${fs}" fill="#000" text-anchor="${anchor}" dominant-baseline="central"${italic} stroke="#fff" stroke-width="2.4" paint-order="stroke">${escXml(txt)}</text>`;
}
function svgAngleArc(vx, vy, a1Rad, a2Rad, r, label, labelOffset = 14) {
  let diff = a2Rad - a1Rad;
  while (diff <= -Math.PI) diff += 2 * Math.PI;
  while (diff > Math.PI) diff -= 2 * Math.PI;
  const start = diff >= 0 ? a1Rad : a2Rad;
  const end = diff >= 0 ? a2Rad : a1Rad;
  const x1 = vx + r * Math.cos(start), y1 = vy + r * Math.sin(start);
  const x2 = vx + r * Math.cos(end), y2 = vy + r * Math.sin(end);
  const large = Math.abs(end - start) > Math.PI ? 1 : 0;
  let res = `<path d="M ${fmtN(x1)} ${fmtN(y1)} A ${r} ${r} 0 ${large} 1 ${fmtN(x2)} ${fmtN(y2)}" fill="none" stroke="#000" stroke-width="1.3"/>`;
  if (label) {
    const mid = (start + end) / 2;
    const lx = vx + (r + labelOffset) * Math.cos(mid);
    const ly = vy + (r + labelOffset) * Math.sin(mid);
    res += svgText(lx, ly, label, { size: 13 });
  }
  return res;
}
function svgRightAngle(vx, vy, a1Rad, a2Rad, s = 10) {
  const p1x = vx + s * Math.cos(a1Rad), p1y = vy + s * Math.sin(a1Rad);
  const p2x = vx + s * Math.cos(a2Rad), p2y = vy + s * Math.sin(a2Rad);
  const p3x = p1x + s * Math.cos(a2Rad), p3y = p1y + s * Math.sin(a2Rad);
  return `<polyline points="${fmtN(p1x)},${fmtN(p1y)} ${fmtN(p3x)},${fmtN(p3y)} ${fmtN(p2x)},${fmtN(p2y)}" fill="none" stroke="#000" stroke-width="1.2"/>`;
}
function svgTickMark(x1, y1, x2, y2, count = 1) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L, ny = dx / L, ux = dx / L, uy = dy / L;
  let out = '';
  for (let i = 0; i < count; i++) {
    const off = (i - (count - 1) / 2) * 4;
    const cx = mx + ux * off, cy = my + uy * off;
    out += `<line x1="${fmtN(cx - nx * 4.5)}" y1="${fmtN(cy - ny * 4.5)}" x2="${fmtN(cx + nx * 4.5)}" y2="${fmtN(cy + ny * 4.5)}" stroke="#000" stroke-width="1.3"/>`;
  }
  return out;
}

// 1. 직사각형 넓이/변 길이 SVG
function drawRectAreaSvg(wLabel, hLabel, areaLabel) {
  const w = 240, h = 150;
  const _wn = wLabel && String(wLabel).match(/(\d+(?:\.\d+)?)/);
  const _hn = hLabel && String(hLabel).match(/(\d+(?:\.\d+)?)/);
  const rw = _wn ? Math.round(150 * Math.max(0.68, Math.min(1.18, Math.pow(parseFloat(_wn[1]) / 8, 0.45)))) : 150;
  const rh = _hn ? Math.round(85 * Math.max(0.68, Math.min(1.18, Math.pow(parseFloat(_hn[1]) / 5, 0.45)))) : 85;
  const rx = Math.round((w - rw) / 2), ry = Math.round((130 - rh) / 2);
  let b = `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="#f3f4f6" stroke="#000" stroke-width="1.8"/>`;
  if (wLabel) b += svgText(w / 2, ry + rh + 16, wLabel, { size: 14 });
  if (hLabel) b += svgText(Math.max(20, rx - 18), ry + rh / 2, hLabel, { size: 14 });
  if (areaLabel) b += svgText(w / 2, ry + rh / 2, areaLabel, { size: 14 });
  return svgWrap(w, h, b);
}

// 2. 일차함수 좌표평면 SVG (단일 또는 복수 직선)
function drawCoordPlaneSvg(lines, opts = {}) {
  const w = opts.w || 220, h = opts.h || 220;
  const cx = w / 2, cy = h / 2, sc = opts.scale || 18;
  const rng = opts.range || 5;
  let b = '';
  for (let i = -rng; i <= rng; i++) {
    if (i === 0) continue;
    const gx = cx + i * sc, gy = cy - i * sc;
    b += `<line x1="${gx}" y1="${cy - rng * sc}" x2="${gx}" y2="${cy + rng * sc}" stroke="#e5e7eb" stroke-width="0.8"/>`;
    b += `<line x1="${cx - rng * sc}" y1="${gy}" x2="${cx + rng * sc}" y2="${gy}" stroke="#e5e7eb" stroke-width="0.8"/>`;
  }
  // axes
  b += `<line x1="${cx - rng * sc - 8}" y1="${cy}" x2="${cx + rng * sc + 12}" y2="${cy}" stroke="#000" stroke-width="1.4"/>`;
  b += `<line x1="${cx}" y1="${cy + rng * sc + 8}" x2="${cx}" y2="${cy - rng * sc - 12}" stroke="#000" stroke-width="1.4"/>`;
  b += svgText(cx + rng * sc + 16, cy + 2, 'x', { size: 13, italic: true });
  b += svgText(cx + 8, cy - rng * sc - 14, 'y', { size: 13, italic: true });
  b += svgText(cx - 8, cy + 10, 'O', { size: 12, italic: true });

  for (const ln of lines) {
    const m = ln.m, c = ln.b;
    const pts = [];
    for (const x of [-rng, rng]) {
      const y = m * x + c;
      if (y >= -rng - 0.5 && y <= rng + 0.5) pts.push([x, y]);
    }
    for (const y of [-rng, rng]) {
      if (Math.abs(m) > 1e-6) {
        const x = (y - c) / m;
        if (x > -rng && x < rng) pts.push([x, y]);
      }
    }
    if (pts.length >= 2) {
      pts.sort((p, q) => p[0] - q[0]);
      const p1 = pts[0], p2 = pts[pts.length - 1];
      b += `<line x1="${fmtN(cx + p1[0] * sc)}" y1="${fmtN(cy - p1[1] * sc)}" x2="${fmtN(cx + p2[0] * sc)}" y2="${fmtN(cy - p2[1] * sc)}" stroke="#000" stroke-width="1.9"/>`;
    }
    if (ln.showIntercepts !== false) {
      if (Math.abs(c) <= rng && c !== 0) {
        b += `<circle cx="${fmtN(cx)}" cy="${fmtN(cy - c * sc)}" r="3" fill="#000"/>`;
        b += svgText(cx - 12, cy - c * sc, String(c), { size: 12 });
      }
      if (Math.abs(m) > 1e-6) {
        const xi = -c / m;
        if (Math.abs(xi) <= rng && Math.abs(xi) > 0.05) {
          b += `<circle cx="${fmtN(cx + xi * sc)}" cy="${fmtN(cy)}" r="3" fill="#000"/>`;
          const xiStr = Number.isInteger(xi) ? String(xi) : (ln.xIntLabel || '');
          if (xiStr) b += svgText(cx + xi * sc, cy + 13, xiStr, { size: 12 });
        }
      }
    }
  }
  if (opts.points) {
    for (const pt of opts.points) {
      const px = cx + pt.x * sc, py = cy - pt.y * sc;
      b += `<circle cx="${fmtN(px)}" cy="${fmtN(py)}" r="3.2" fill="#000"/>`;
      if (pt.label) b += svgText(px + (pt.dx || 10), py + (pt.dy || -10), pt.label, { size: 12 });
    }
  }
  return svgWrap(w, h, b);
}

// 3. 이등변삼각형 동적 SVG (각도 변화에 따라 꼭짓점 좌표 역산)
function drawIsoTriSvg(topAngleDeg, opts = {}) {
  const w = 230, h = 210;
  const baseHalf = 65;
  const halfRad = (Math.max(20, Math.min(130, topAngleDeg)) / 2) * Math.PI / 180;
  const height = Math.min(135, Math.max(45, baseHalf / Math.tan(halfRad)));
  const by = 175, cx = 115;
  const Ax = cx, Ay = by - height;
  const Bx = cx - baseHalf, By = by;
  const Cx = cx + baseHalf, Cy = by;
  let b = `<polygon points="${fmtN(Ax)},${fmtN(Ay)} ${fmtN(Bx)},${fmtN(By)} ${fmtN(Cx)},${fmtN(Cy)}" fill="none" stroke="#000" stroke-width="1.9"/>`;
  b += svgTickMark(Ax, Ay, Bx, By, 1) + svgTickMark(Ax, Ay, Cx, Cy, 1);
  b += svgText(Ax, Ay - 13, opts.A || 'A', { size: 14, italic: true });
  b += svgText(Bx - 12, By + 8, opts.B || 'B', { size: 14, italic: true });
  b += svgText(Cx + 12, Cy + 8, opts.C || 'C', { size: 14, italic: true });
  if (opts.angA) {
    b += svgAngleArc(Ax, Ay, Math.atan2(By - Ay, Bx - Ax), Math.atan2(Cy - Ay, Cx - Ax), ARC_RADII[0], opts.angA, 15);
  }
  if (opts.angB) {
    b += svgAngleArc(Bx, By, Math.atan2(Ay - By, Ax - Bx), 0, ARC_RADII[1], opts.angB, 16);
  }
  if (opts.angC) {
    b += svgAngleArc(Cx, Cy, Math.PI, Math.atan2(Ay - Cy, Ax - Cx), ARC_RADII[2], opts.angC, 16);
  }
  if (opts.sideLabel) b += svgText((Ax + Bx) / 2 - 18, (Ay + By) / 2, opts.sideLabel, { size: 13 });
  if (opts.baseLabel) b += svgText(cx, by + 16, opts.baseLabel, { size: 13 });
  return svgWrap(w, h, b);
}

// 4. 직각삼각형 동적 SVG
function drawRightTriSvg(opts = {}) {
  const w = 240, h = 190;
  const _an = opts.aLabel && String(opts.aLabel).match(/(\d+(?:\.\d+)?)/);
  const _bn = opts.bLabel && String(opts.bLabel).match(/(\d+(?:\.\d+)?)/);
  const ang = opts.angleDeg ? (opts.angleDeg * Math.PI / 180) : ((_an && _bn) ? Math.atan2(parseFloat(_an[1]), parseFloat(_bn[1])) : (35 * Math.PI / 180));
  const base = _bn ? Math.round(135 * Math.max(0.75, Math.min(1.15, Math.pow(parseFloat(_bn[1]) / 8, 0.35)))) : 135;
  const height = Math.min(122, Math.max(42, base * Math.tan(ang)));
  const Bx = 45, By = 155, Cx = Bx + base, Cy = By, Ax = Cx, Ay = By - height;
  let b = `<polygon points="${fmtN(Ax)},${fmtN(Ay)} ${fmtN(Bx)},${fmtN(By)} ${fmtN(Cx)},${fmtN(Cy)}" fill="none" stroke="#000" stroke-width="1.9"/>`;
  b += svgRightAngle(Cx, Cy, Math.PI, -Math.PI / 2, 11);
  b += svgText(Ax + 10, Ay - 10, opts.A || 'A', { size: 14, italic: true });
  b += svgText(Bx - 12, By + 6, opts.B || 'B', { size: 14, italic: true });
  b += svgText(Cx + 12, Cy + 6, opts.C || 'C', { size: 14, italic: true });
  if (opts.angB) b += svgAngleArc(Bx, By, Math.atan2(Ay - By, Ax - Bx), 0, ARC_RADII[0], opts.angB, 17);
  if (opts.angA) b += svgAngleArc(Ax, Ay, Math.PI / 2, Math.atan2(By - Ay, Bx - Ax), ARC_RADII[1], opts.angA, 16);
  if (opts.aLabel) b += svgText(Cx + 18, (Ay + Cy) / 2, opts.aLabel, { size: 13 });
  if (opts.bLabel) b += svgText((Bx + Cx) / 2, By + 16, opts.bLabel, { size: 13 });
  if (opts.cLabel) b += svgText((Ax + Bx) / 2 - 14, (Ay + By) / 2 - 10, opts.cLabel, { size: 13 });
  return svgWrap(w, h, b);
}

// 5. 외심/내심 동적 SVG
function drawCenterTriSvg(mode, angADeg, opts = {}) {
  const w = 240, h = 210;
  const radA = Math.max(35, Math.min(115, angADeg)) * Math.PI / 180;
  const cx = 120, cy = 105, R = 70;
  const Ax = cx - 10, Ay = cy - R;
  const Bx = cx - R * Math.sin(radA * 0.9), By = cy + R * 0.72;
  const Cx = cx + R * Math.sin(radA * 0.95), Cy = cy + R * 0.72;
  let b = `<polygon points="${fmtN(Ax)},${fmtN(Ay)} ${fmtN(Bx)},${fmtN(By)} ${fmtN(Cx)},${fmtN(Cy)}" fill="none" stroke="#000" stroke-width="1.9"/>`;
  const Px = (Ax + Bx + Cx) / 3, Py = (Ay + By + Cy) / 3 + 5;
  const lbl = mode === 'O' ? 'O' : 'I';
  b += `<circle cx="${fmtN(Px)}" cy="${fmtN(Py)}" r="2.8" fill="#000"/>`;
  b += svgText(Px + 10, Py + 10, lbl, { size: 13, italic: true });
  b += `<line x1="${fmtN(Px)}" y1="${fmtN(Py)}" x2="${fmtN(Bx)}" y2="${fmtN(By)}" stroke="#000" stroke-width="1.2" stroke-dasharray="4,3"/>`;
  b += `<line x1="${fmtN(Px)}" y1="${fmtN(Py)}" x2="${fmtN(Cx)}" y2="${fmtN(Cy)}" stroke="#000" stroke-width="1.2" stroke-dasharray="4,3"/>`;
  if (opts.connectA) b += `<line x1="${fmtN(Px)}" y1="${fmtN(Py)}" x2="${fmtN(Ax)}" y2="${fmtN(Ay)}" stroke="#000" stroke-width="1.2" stroke-dasharray="4,3"/>`;
  b += svgText(Ax, Ay - 13, 'A', { size: 14, italic: true });
  b += svgText(Bx - 12, By + 8, 'B', { size: 14, italic: true });
  b += svgText(Cx + 12, Cy + 8, 'C', { size: 14, italic: true });
  if (opts.angA) b += svgAngleArc(Ax, Ay, Math.atan2(By - Ay, Bx - Ax), Math.atan2(Cy - Ay, Cx - Ax), ARC_RADII[0], opts.angA, 15);
  if (opts.angP) b += svgAngleArc(Px, Py, Math.atan2(Cy - Py, Cx - Px), Math.atan2(By - Py, Bx - Px), ARC_RADII[1], opts.angP, 16);
  return svgWrap(w, h, b);
}

// 6. 평행사변형/사각형 동적 SVG (각도에 따라 기울기 역산)
function drawQuadSvg(angDeg, opts = {}) {
  const w = 250, h = 175;
  const rad = Math.max(40, Math.min(88, angDeg)) * Math.PI / 180;
  const _sn = opts.sideLabel && String(opts.sideLabel).match(/(\d+(?:\.\d+)?)/);
  const _bn = opts.baseLabel && String(opts.baseLabel).match(/(\d+(?:\.\d+)?)/);
  const sideL = _sn ? Math.round(85 * Math.max(0.72, Math.min(1.22, Math.pow(parseFloat(_sn[1]) / 8, 0.45)))) : 85;
  const base = _bn ? Math.round(135 * Math.max(0.74, Math.min(1.18, Math.pow(parseFloat(_bn[1]) / 12, 0.45)))) : 135;
  const Bx = 45, By = 140;
  const Cx = Bx + base, Cy = By;
  const Ax = Bx + sideL * Math.cos(rad), Ay = By - sideL * Math.sin(rad);
  const Dx = Ax + base, Dy = Ay;
  let b = `<polygon points="${fmtN(Ax)},${fmtN(Ay)} ${fmtN(Bx)},${fmtN(By)} ${fmtN(Cx)},${fmtN(Cy)} ${fmtN(Dx)},${fmtN(Dy)}" fill="none" stroke="#000" stroke-width="1.9"/>`;
  if (opts.diag === 'BD' || opts.diag === 'both') b += `<line x1="${fmtN(Bx)}" y1="${fmtN(By)}" x2="${fmtN(Dx)}" y2="${fmtN(Dy)}" stroke="#000" stroke-width="1.3"/>`;
  if (opts.diag === 'AC' || opts.diag === 'both') b += `<line x1="${fmtN(Ax)}" y1="${fmtN(Ay)}" x2="${fmtN(Cx)}" y2="${fmtN(Cy)}" stroke="#000" stroke-width="1.3"/>`;
  b += svgText(Ax - 10, Ay - 12, 'A', { size: 14, italic: true });
  b += svgText(Bx - 12, By + 8, 'B', { size: 14, italic: true });
  b += svgText(Cx + 12, Cy + 8, 'C', { size: 14, italic: true });
  b += svgText(Dx + 10, Dy - 12, 'D', { size: 14, italic: true });
  if (opts.angB) b += svgAngleArc(Bx, By, Math.atan2(Ay - By, Ax - Bx), 0, ARC_RADII[0], opts.angB, 17);
  if (opts.angC) b += svgAngleArc(Cx, Cy, Math.PI, Math.atan2(Dy - Cy, Dx - Cx), ARC_RADII[1], opts.angC, 17);
  if (opts.angA) b += svgAngleArc(Ax, Ay, 0, Math.atan2(By - Ay, Bx - Ax), ARC_RADII[2], opts.angA, 17);
  if (opts.baseLabel) b += svgText((Bx + Cx) / 2, By + 16, opts.baseLabel, { size: 13 });
  if (opts.sideLabel) b += svgText((Ax + Bx) / 2 - 16, (Ay + By) / 2, opts.sideLabel, { size: 13 });
  return svgWrap(w, h, b);
}

// 7. 평행선 & 닮음 삼각형 동적 SVG
function drawParallelTriSvg(ratioNum, ratioDen, opts = {}) {
  const w = 240, h = 195;
  const Ax = 115, Ay = 28, Bx = 42, By = 165, Cx = 195, Cy = 165;
  const t = Math.max(0.25, Math.min(0.85, ratioNum / ratioDen));
  const Dx = Ax + (Bx - Ax) * t, Dy = Ay + (By - Ay) * t;
  const Ex = Ax + (Cx - Ax) * t, Ey = Ay + (Cy - Ay) * t;
  let b = `<polygon points="${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}" fill="none" stroke="#000" stroke-width="1.9"/>`;
  b += `<line x1="${fmtN(Dx)}" y1="${fmtN(Dy)}" x2="${fmtN(Ex)}" y2="${fmtN(Ey)}" stroke="#000" stroke-width="1.7"/>`;
  b += svgText(Ax, Ay - 13, 'A', { size: 14, italic: true });
  b += svgText(Bx - 12, By + 8, 'B', { size: 14, italic: true });
  b += svgText(Cx + 12, Cy + 8, 'C', { size: 14, italic: true });
  b += svgText(Dx - 14, Dy, 'D', { size: 14, italic: true });
  b += svgText(Ex + 14, Ey, 'E', { size: 14, italic: true });
  if (opts.ad) b += svgText((Ax + Dx) / 2 - 16, (Ay + Dy) / 2, opts.ad, { size: 13 });
  if (opts.db) b += svgText((Dx + Bx) / 2 - 16, (Dy + By) / 2, opts.db, { size: 13 });
  if (opts.ae) b += svgText((Ax + Ex) / 2 + 16, (Ay + Ey) / 2, opts.ae, { size: 13 });
  if (opts.ec) b += svgText((Ex + Cx) / 2 + 16, (Ey + Cy) / 2, opts.ec, { size: 13 });
  if (opts.de) b += svgText((Dx + Ex) / 2, Dy - 11, opts.de, { size: 13 });
  if (opts.bc) b += svgText((Bx + Cx) / 2, By + 15, opts.bc, { size: 13 });
  return svgWrap(w, h, b);
}

// 8. 확률 달력/원판/격자 SVG
function drawCalendarSvg(month, startCol, days, highlightNote = '') {
  const w = 240, h = 155;
  const cw = 32, ch = 20, x0 = 8, y0 = 24;
  const daysHdr = ['일', '월', '화', '수', '목', '금', '토'];
  let b = svgText(w / 2, 11, `${month}월`, { size: 13 });
  for (let c = 0; c < 7; c++) {
    b += `<rect x="${x0 + c * cw}" y="${y0}" width="${cw}" height="${ch}" fill="#f3f4f6" stroke="#000" stroke-width="0.9"/>`;
    b += svgText(x0 + c * cw + cw / 2, y0 + ch / 2, daysHdr[c], { size: 11 });
  }
  for (let d = 1; d <= days; d++) {
    const idx = startCol + d - 1;
    const r = Math.floor(idx / 7) + 1, c = idx % 7;
    const rx = x0 + c * cw, ry = y0 + r * ch;
    b += `<rect x="${rx}" y="${ry}" width="${cw}" height="${ch}" fill="#fff" stroke="#000" stroke-width="0.8"/>`;
    b += svgText(rx + cw / 2, ry + ch / 2, String(d), { size: 11 });
  }
  return svgWrap(w, h, b);
}
function drawSpinnerSvg(n, labels) {
  const w = 160, h = 160, cx = 80, cy = 80, r = 64;
  let b = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#000" stroke-width="1.8"/>`;
  for (let i = 0; i < n; i++) {
    const a = (i * 2 * Math.PI) / n - Math.PI / 2;
    const mid = ((i + 0.5) * 2 * Math.PI) / n - Math.PI / 2;
    b += `<line x1="${cx}" y1="${cy}" x2="${fmtN(cx + r * Math.cos(a))}" y2="${fmtN(cy + r * Math.sin(a))}" stroke="#000" stroke-width="1.3"/>`;
    const lbl = (labels && labels[i] !== undefined) ? String(labels[i]) : String(i + 1);
    b += svgText(cx + r * 0.6 * Math.cos(mid), cy + r * 0.6 * Math.sin(mid), lbl, { size: 13 });
  }
  return svgWrap(w, h, b);
}

// 9. 수직선 부등식 해 SVG
function drawIneqLineSvg(val, op, label = '') {
  const w = 240, h = 68, y0 = 42, xL = 20, xR = 220;
  const _vn = Number(val);
  const cx = Number.isFinite(_vn) ? Math.round(120 + Math.max(-44, Math.min(44, _vn * 5))) : 120;
  let b = `<line x1="${xL}" y1="${y0}" x2="${xR}" y2="${y0}" stroke="#000" stroke-width="1.5"/>`;
  b += `<polyline points="${xR-6},${y0-4} ${xR},${y0} ${xR-6},${y0+4}" fill="none" stroke="#000" stroke-width="1.5"/>`;
  b += `<line x1="${cx}" y1="${y0-5}" x2="${cx}" y2="${y0+5}" stroke="#000" stroke-width="1.4"/>`;
  b += svgText(cx, y0 + 16, String(val), { size: 13 });
  const closed = (op === '<=' || op === '>=');
  const goRight = (op === '>' || op === '>=');
  const endX = goRight ? xR - 14 : xL + 10;
  const topY = 18;
  b += `<polyline points="${cx},${y0} ${cx},${topY} ${endX},${topY}" fill="none" stroke="#000" stroke-width="2"/>`;
  if (goRight) b += `<polyline points="${endX-6},${topY-4} ${endX},${topY} ${endX-6},${topY+4}" fill="none" stroke="#000" stroke-width="1.6"/>`;
  else b += `<polyline points="${endX+6},${topY-4} ${endX},${topY} ${endX+6},${topY+4}" fill="none" stroke="#000" stroke-width="1.6"/>`;
  b += `<circle cx="${cx}" cy="${y0}" r="4" fill="${closed ? '#000' : '#fff'}" stroke="#000" stroke-width="1.6"/>`;
  if (label) b += svgText(26, 16, label, { size: 13 });
  return svgWrap(w, h, b);
}

// 10. 간단한 표 SVG
function drawTableBoxSvg(headers, rows) {
  const cols = headers.length;
  const cw = Math.max(44, Math.min(72, Math.floor(220 / cols)));
  const ch = 26, x0 = 12, y0 = 12;
  const w = x0 * 2 + cw * cols, h = y0 * 2 + ch * (rows.length + 1);
  let b = '';
  for (let c = 0; c < cols; c++) {
    b += `<rect x="${x0 + c * cw}" y="${y0}" width="${cw}" height="${ch}" fill="#f3f4f6" stroke="#000" stroke-width="1.1"/>`;
    b += svgText(x0 + c * cw + cw / 2, y0 + ch / 2, headers[c], { size: 12 });
  }
  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < cols; c++) {
      b += `<rect x="${x0 + c * cw}" y="${y0 + (r + 1) * ch}" width="${cw}" height="${ch}" fill="#fff" stroke="#000" stroke-width="1"/>`;
      b += svgText(x0 + c * cw + cw / 2, y0 + (r + 1) * ch + ch / 2, String(rows[r][c]), { size: 12 });
    }
  }
  return svgWrap(w, h, b);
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
"f1_82_02_02_m2_f2a_u4_1_1_015":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2a_u4_1_1_016":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2a_u4_1_1_018":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2a_u4_1_1_019":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2a_u4_1_2_017":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2a_u4_1_2_018":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2a_u4_1_2_019":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2a_u4_1_3_016":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2b_u4_1_1_015":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2b_u4_1_1_016":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2b_u4_1_1_017":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2b_u4_1_2_016":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2b_u4_1_2_017":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2b_u4_1_2_018":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2b_u4_1_2_020":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2b_u4_1_3_017":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2b_u4_1_3_018":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2b_u4_1_3_019":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2b_u4_1_3_020":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2c_u6_1_1_014":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2c_u6_1_1_015":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2c_u6_1_1_020":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2c_u6_1_2_016":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2c_u6_1_2_018":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2c_u6_1_2_019":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2c_u6_1_3_013":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2c_u6_1_3_014":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2c_u6_1_3_016":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2c_u6_1_3_017":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2c_u6_1_3_020":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2d_u4_1_1_015":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2d_u4_1_1_017":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2d_u4_1_1_019":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2d_u4_1_1_020":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2d_u4_1_2_019":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2d_u4_1_2_020":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2d_u4_1_3_018":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2e_u4_1_1_016":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2e_u4_1_1_017":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2e_u4_1_1_020":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2e_u4_1_2_016":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2e_u4_1_2_019":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2e_u4_1_2_020":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2e_u4_1_3_018":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2e_u4_1_3_019":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2e_u4_1_3_020":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2f_u4_1_1_003":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2f_u4_1_1_006":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2f_u4_1_1_017":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2f_u4_1_1_018":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2f_u4_1_1_019":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2f_u4_1_2_016":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2f_u4_1_2_018":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2f_u4_1_3_014":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2f_u4_1_3_015":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2f_u4_1_3_016":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2f_u4_1_3_018":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2f_u4_1_3_019":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2f_u4_1_3_020":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2g_u5_1_1_015":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2g_u5_1_1_018":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2g_u5_1_1_019":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2g_u5_1_2_013":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2g_u5_1_2_014":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2g_u5_1_2_015":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2g_u5_1_2_019":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2g_u5_1_2_020":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2g_u5_1_3_015":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2g_u5_1_3_017":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2g_u5_1_3_020":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2h_u4_1_1_016":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2h_u4_1_1_018":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2h_u4_1_1_019":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2h_u4_1_1_020":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2h_u4_1_2_016":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2h_u4_1_2_019":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2h_u4_1_2_020":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2h_u4_1_3_017":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2h_u4_1_3_018":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2h_u4_1_3_019":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2i_u5_1_2_013":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2i_u5_1_2_014":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2i_u5_1_2_015":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2i_u5_1_2_016":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2i_u5_1_2_018":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2i_u5_1_3_018":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2i_u5_1_3_019":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2j_u4_1_1_018":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2j_u4_1_1_019":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2j_u4_1_1_020":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2j_u4_1_2_016":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2j_u4_1_2_017":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2j_u4_1_2_018":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2j_u4_1_2_019":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2j_u4_1_2_020":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2j_u4_1_3_002":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2j_u4_1_3_014":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2j_u4_1_3_016":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2j_u4_1_3_017":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_02_m2_f2j_u4_1_3_019":function() {
  const _l_res = (function() {
  if (false) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_82_02_02_m2_f2a_u4_1_1_015": 3, "f1_82_02_02_m2_f2a_u4_1_1_016": 3, "f1_82_02_02_m2_f2a_u4_1_1_018": 4, "f1_82_02_02_m2_f2a_u4_1_1_019": 3, "f1_82_02_02_m2_f2a_u4_1_2_017": 3, "f1_82_02_02_m2_f2a_u4_1_2_018": 4, "f1_82_02_02_m2_f2a_u4_1_2_019": 4, "f1_82_02_02_m2_f2a_u4_1_3_016": 2, "f1_82_02_02_m2_f2b_u4_1_1_015": 3, "f1_82_02_02_m2_f2b_u4_1_1_016": 3, "f1_82_02_02_m2_f2b_u4_1_1_017": 4, "f1_82_02_02_m2_f2b_u4_1_2_016": 3, "f1_82_02_02_m2_f2b_u4_1_2_017": 3, "f1_82_02_02_m2_f2b_u4_1_2_018": 3, "f1_82_02_02_m2_f2b_u4_1_2_020": 2, "f1_82_02_02_m2_f2b_u4_1_3_017": 2, "f1_82_02_02_m2_f2b_u4_1_3_018": 4, "f1_82_02_02_m2_f2b_u4_1_3_019": 3, "f1_82_02_02_m2_f2b_u4_1_3_020": 2, "f1_82_02_02_m2_f2c_u6_1_1_014": 3, "f1_82_02_02_m2_f2c_u6_1_1_015": 4, "f1_82_02_02_m2_f2c_u6_1_1_020": 4, "f1_82_02_02_m2_f2c_u6_1_2_016": 4, "f1_82_02_02_m2_f2c_u6_1_2_018": 3, "f1_82_02_02_m2_f2c_u6_1_2_019": 3, "f1_82_02_02_m2_f2c_u6_1_3_013": 4, "f1_82_02_02_m2_f2c_u6_1_3_014": 2, "f1_82_02_02_m2_f2c_u6_1_3_016": 4, "f1_82_02_02_m2_f2c_u6_1_3_017": 2, "f1_82_02_02_m2_f2c_u6_1_3_020": 4, "f1_82_02_02_m2_f2d_u4_1_1_015": 2, "f1_82_02_02_m2_f2d_u4_1_1_017": 4, "f1_82_02_02_m2_f2d_u4_1_1_019": 2, "f1_82_02_02_m2_f2d_u4_1_1_020": 4, "f1_82_02_02_m2_f2d_u4_1_2_019": 3, "f1_82_02_02_m2_f2d_u4_1_2_020": 4, "f1_82_02_02_m2_f2d_u4_1_3_018": 4, "f1_82_02_02_m2_f2e_u4_1_1_016": 3, "f1_82_02_02_m2_f2e_u4_1_1_017": 4, "f1_82_02_02_m2_f2e_u4_1_1_020": 2, "f1_82_02_02_m2_f2e_u4_1_2_016": 3, "f1_82_02_02_m2_f2e_u4_1_2_019": 2, "f1_82_02_02_m2_f2e_u4_1_2_020": 4, "f1_82_02_02_m2_f2e_u4_1_3_018": 4, "f1_82_02_02_m2_f2e_u4_1_3_019": 4, "f1_82_02_02_m2_f2e_u4_1_3_020": 3, "f1_82_02_02_m2_f2f_u4_1_1_003": 3, "f1_82_02_02_m2_f2f_u4_1_1_006": 3, "f1_82_02_02_m2_f2f_u4_1_1_017": 4, "f1_82_02_02_m2_f2f_u4_1_1_018": 3, "f1_82_02_02_m2_f2f_u4_1_1_019": 3, "f1_82_02_02_m2_f2f_u4_1_2_016": 3, "f1_82_02_02_m2_f2f_u4_1_2_018": 3, "f1_82_02_02_m2_f2f_u4_1_3_014": 3, "f1_82_02_02_m2_f2f_u4_1_3_015": 3, "f1_82_02_02_m2_f2f_u4_1_3_016": 4, "f1_82_02_02_m2_f2f_u4_1_3_018": 4, "f1_82_02_02_m2_f2f_u4_1_3_019": 4, "f1_82_02_02_m2_f2f_u4_1_3_020": 4, "f1_82_02_02_m2_f2g_u5_1_1_015": 3, "f1_82_02_02_m2_f2g_u5_1_1_018": 3, "f1_82_02_02_m2_f2g_u5_1_1_019": 3, "f1_82_02_02_m2_f2g_u5_1_2_013": 3, "f1_82_02_02_m2_f2g_u5_1_2_014": 4, "f1_82_02_02_m2_f2g_u5_1_2_015": 2, "f1_82_02_02_m2_f2g_u5_1_2_019": 4, "f1_82_02_02_m2_f2g_u5_1_2_020": 4, "f1_82_02_02_m2_f2g_u5_1_3_015": 4, "f1_82_02_02_m2_f2g_u5_1_3_017": 2, "f1_82_02_02_m2_f2g_u5_1_3_020": 4, "f1_82_02_02_m2_f2h_u4_1_1_016": 3, "f1_82_02_02_m2_f2h_u4_1_1_018": 4, "f1_82_02_02_m2_f2h_u4_1_1_019": 2, "f1_82_02_02_m2_f2h_u4_1_1_020": 4, "f1_82_02_02_m2_f2h_u4_1_2_016": 3, "f1_82_02_02_m2_f2h_u4_1_2_019": 4, "f1_82_02_02_m2_f2h_u4_1_2_020": 3, "f1_82_02_02_m2_f2h_u4_1_3_017": 4, "f1_82_02_02_m2_f2h_u4_1_3_018": 4, "f1_82_02_02_m2_f2h_u4_1_3_019": 2, "f1_82_02_02_m2_f2i_u5_1_2_013": 3, "f1_82_02_02_m2_f2i_u5_1_2_014": 2, "f1_82_02_02_m2_f2i_u5_1_2_015": 3, "f1_82_02_02_m2_f2i_u5_1_2_016": 4, "f1_82_02_02_m2_f2i_u5_1_2_018": 3, "f1_82_02_02_m2_f2i_u5_1_3_018": 4, "f1_82_02_02_m2_f2i_u5_1_3_019": 2, "f1_82_02_02_m2_f2j_u4_1_1_018": 3, "f1_82_02_02_m2_f2j_u4_1_1_019": 2, "f1_82_02_02_m2_f2j_u4_1_1_020": 4, "f1_82_02_02_m2_f2j_u4_1_2_016": 3, "f1_82_02_02_m2_f2j_u4_1_2_017": 3, "f1_82_02_02_m2_f2j_u4_1_2_018": 2, "f1_82_02_02_m2_f2j_u4_1_2_019": 2, "f1_82_02_02_m2_f2j_u4_1_2_020": 3, "f1_82_02_02_m2_f2j_u4_1_3_002": 4, "f1_82_02_02_m2_f2j_u4_1_3_014": 4, "f1_82_02_02_m2_f2j_u4_1_3_016": 2, "f1_82_02_02_m2_f2j_u4_1_3_017": 4, "f1_82_02_02_m2_f2j_u4_1_3_019": 3};
const __F1_NAMES={"f1_82_02_02_m2_f2a_u4_1_1_015": "추가 변형 f1_82_02_02_m2_f2a_u4_1_1_015", "f1_82_02_02_m2_f2a_u4_1_1_016": "추가 변형 f1_82_02_02_m2_f2a_u4_1_1_016", "f1_82_02_02_m2_f2a_u4_1_1_018": "추가 변형 f1_82_02_02_m2_f2a_u4_1_1_018", "f1_82_02_02_m2_f2a_u4_1_1_019": "추가 변형 f1_82_02_02_m2_f2a_u4_1_1_019", "f1_82_02_02_m2_f2a_u4_1_2_017": "추가 변형 f1_82_02_02_m2_f2a_u4_1_2_017", "f1_82_02_02_m2_f2a_u4_1_2_018": "추가 변형 f1_82_02_02_m2_f2a_u4_1_2_018", "f1_82_02_02_m2_f2a_u4_1_2_019": "추가 변형 f1_82_02_02_m2_f2a_u4_1_2_019", "f1_82_02_02_m2_f2a_u4_1_3_016": "추가 변형 f1_82_02_02_m2_f2a_u4_1_3_016", "f1_82_02_02_m2_f2b_u4_1_1_015": "추가 변형 f1_82_02_02_m2_f2b_u4_1_1_015", "f1_82_02_02_m2_f2b_u4_1_1_016": "추가 변형 f1_82_02_02_m2_f2b_u4_1_1_016", "f1_82_02_02_m2_f2b_u4_1_1_017": "추가 변형 f1_82_02_02_m2_f2b_u4_1_1_017", "f1_82_02_02_m2_f2b_u4_1_2_016": "추가 변형 f1_82_02_02_m2_f2b_u4_1_2_016", "f1_82_02_02_m2_f2b_u4_1_2_017": "추가 변형 f1_82_02_02_m2_f2b_u4_1_2_017", "f1_82_02_02_m2_f2b_u4_1_2_018": "추가 변형 f1_82_02_02_m2_f2b_u4_1_2_018", "f1_82_02_02_m2_f2b_u4_1_2_020": "추가 변형 f1_82_02_02_m2_f2b_u4_1_2_020", "f1_82_02_02_m2_f2b_u4_1_3_017": "추가 변형 f1_82_02_02_m2_f2b_u4_1_3_017", "f1_82_02_02_m2_f2b_u4_1_3_018": "추가 변형 f1_82_02_02_m2_f2b_u4_1_3_018", "f1_82_02_02_m2_f2b_u4_1_3_019": "추가 변형 f1_82_02_02_m2_f2b_u4_1_3_019", "f1_82_02_02_m2_f2b_u4_1_3_020": "추가 변형 f1_82_02_02_m2_f2b_u4_1_3_020", "f1_82_02_02_m2_f2c_u6_1_1_014": "추가 변형 f1_82_02_02_m2_f2c_u6_1_1_014", "f1_82_02_02_m2_f2c_u6_1_1_015": "추가 변형 f1_82_02_02_m2_f2c_u6_1_1_015", "f1_82_02_02_m2_f2c_u6_1_1_020": "추가 변형 f1_82_02_02_m2_f2c_u6_1_1_020", "f1_82_02_02_m2_f2c_u6_1_2_016": "추가 변형 f1_82_02_02_m2_f2c_u6_1_2_016", "f1_82_02_02_m2_f2c_u6_1_2_018": "추가 변형 f1_82_02_02_m2_f2c_u6_1_2_018", "f1_82_02_02_m2_f2c_u6_1_2_019": "추가 변형 f1_82_02_02_m2_f2c_u6_1_2_019", "f1_82_02_02_m2_f2c_u6_1_3_013": "추가 변형 f1_82_02_02_m2_f2c_u6_1_3_013", "f1_82_02_02_m2_f2c_u6_1_3_014": "추가 변형 f1_82_02_02_m2_f2c_u6_1_3_014", "f1_82_02_02_m2_f2c_u6_1_3_016": "추가 변형 f1_82_02_02_m2_f2c_u6_1_3_016", "f1_82_02_02_m2_f2c_u6_1_3_017": "추가 변형 f1_82_02_02_m2_f2c_u6_1_3_017", "f1_82_02_02_m2_f2c_u6_1_3_020": "추가 변형 f1_82_02_02_m2_f2c_u6_1_3_020", "f1_82_02_02_m2_f2d_u4_1_1_015": "추가 변형 f1_82_02_02_m2_f2d_u4_1_1_015", "f1_82_02_02_m2_f2d_u4_1_1_017": "추가 변형 f1_82_02_02_m2_f2d_u4_1_1_017", "f1_82_02_02_m2_f2d_u4_1_1_019": "추가 변형 f1_82_02_02_m2_f2d_u4_1_1_019", "f1_82_02_02_m2_f2d_u4_1_1_020": "추가 변형 f1_82_02_02_m2_f2d_u4_1_1_020", "f1_82_02_02_m2_f2d_u4_1_2_019": "추가 변형 f1_82_02_02_m2_f2d_u4_1_2_019", "f1_82_02_02_m2_f2d_u4_1_2_020": "추가 변형 f1_82_02_02_m2_f2d_u4_1_2_020", "f1_82_02_02_m2_f2d_u4_1_3_018": "추가 변형 f1_82_02_02_m2_f2d_u4_1_3_018", "f1_82_02_02_m2_f2e_u4_1_1_016": "추가 변형 f1_82_02_02_m2_f2e_u4_1_1_016", "f1_82_02_02_m2_f2e_u4_1_1_017": "추가 변형 f1_82_02_02_m2_f2e_u4_1_1_017", "f1_82_02_02_m2_f2e_u4_1_1_020": "추가 변형 f1_82_02_02_m2_f2e_u4_1_1_020", "f1_82_02_02_m2_f2e_u4_1_2_016": "추가 변형 f1_82_02_02_m2_f2e_u4_1_2_016", "f1_82_02_02_m2_f2e_u4_1_2_019": "추가 변형 f1_82_02_02_m2_f2e_u4_1_2_019", "f1_82_02_02_m2_f2e_u4_1_2_020": "추가 변형 f1_82_02_02_m2_f2e_u4_1_2_020", "f1_82_02_02_m2_f2e_u4_1_3_018": "추가 변형 f1_82_02_02_m2_f2e_u4_1_3_018", "f1_82_02_02_m2_f2e_u4_1_3_019": "추가 변형 f1_82_02_02_m2_f2e_u4_1_3_019", "f1_82_02_02_m2_f2e_u4_1_3_020": "추가 변형 f1_82_02_02_m2_f2e_u4_1_3_020", "f1_82_02_02_m2_f2f_u4_1_1_003": "추가 변형 f1_82_02_02_m2_f2f_u4_1_1_003", "f1_82_02_02_m2_f2f_u4_1_1_006": "추가 변형 f1_82_02_02_m2_f2f_u4_1_1_006", "f1_82_02_02_m2_f2f_u4_1_1_017": "추가 변형 f1_82_02_02_m2_f2f_u4_1_1_017", "f1_82_02_02_m2_f2f_u4_1_1_018": "추가 변형 f1_82_02_02_m2_f2f_u4_1_1_018", "f1_82_02_02_m2_f2f_u4_1_1_019": "추가 변형 f1_82_02_02_m2_f2f_u4_1_1_019", "f1_82_02_02_m2_f2f_u4_1_2_016": "추가 변형 f1_82_02_02_m2_f2f_u4_1_2_016", "f1_82_02_02_m2_f2f_u4_1_2_018": "추가 변형 f1_82_02_02_m2_f2f_u4_1_2_018", "f1_82_02_02_m2_f2f_u4_1_3_014": "추가 변형 f1_82_02_02_m2_f2f_u4_1_3_014", "f1_82_02_02_m2_f2f_u4_1_3_015": "추가 변형 f1_82_02_02_m2_f2f_u4_1_3_015", "f1_82_02_02_m2_f2f_u4_1_3_016": "추가 변형 f1_82_02_02_m2_f2f_u4_1_3_016", "f1_82_02_02_m2_f2f_u4_1_3_018": "추가 변형 f1_82_02_02_m2_f2f_u4_1_3_018", "f1_82_02_02_m2_f2f_u4_1_3_019": "추가 변형 f1_82_02_02_m2_f2f_u4_1_3_019", "f1_82_02_02_m2_f2f_u4_1_3_020": "추가 변형 f1_82_02_02_m2_f2f_u4_1_3_020", "f1_82_02_02_m2_f2g_u5_1_1_015": "추가 변형 f1_82_02_02_m2_f2g_u5_1_1_015", "f1_82_02_02_m2_f2g_u5_1_1_018": "추가 변형 f1_82_02_02_m2_f2g_u5_1_1_018", "f1_82_02_02_m2_f2g_u5_1_1_019": "추가 변형 f1_82_02_02_m2_f2g_u5_1_1_019", "f1_82_02_02_m2_f2g_u5_1_2_013": "추가 변형 f1_82_02_02_m2_f2g_u5_1_2_013", "f1_82_02_02_m2_f2g_u5_1_2_014": "추가 변형 f1_82_02_02_m2_f2g_u5_1_2_014", "f1_82_02_02_m2_f2g_u5_1_2_015": "추가 변형 f1_82_02_02_m2_f2g_u5_1_2_015", "f1_82_02_02_m2_f2g_u5_1_2_019": "추가 변형 f1_82_02_02_m2_f2g_u5_1_2_019", "f1_82_02_02_m2_f2g_u5_1_2_020": "추가 변형 f1_82_02_02_m2_f2g_u5_1_2_020", "f1_82_02_02_m2_f2g_u5_1_3_015": "추가 변형 f1_82_02_02_m2_f2g_u5_1_3_015", "f1_82_02_02_m2_f2g_u5_1_3_017": "추가 변형 f1_82_02_02_m2_f2g_u5_1_3_017", "f1_82_02_02_m2_f2g_u5_1_3_020": "추가 변형 f1_82_02_02_m2_f2g_u5_1_3_020", "f1_82_02_02_m2_f2h_u4_1_1_016": "추가 변형 f1_82_02_02_m2_f2h_u4_1_1_016", "f1_82_02_02_m2_f2h_u4_1_1_018": "추가 변형 f1_82_02_02_m2_f2h_u4_1_1_018", "f1_82_02_02_m2_f2h_u4_1_1_019": "추가 변형 f1_82_02_02_m2_f2h_u4_1_1_019", "f1_82_02_02_m2_f2h_u4_1_1_020": "추가 변형 f1_82_02_02_m2_f2h_u4_1_1_020", "f1_82_02_02_m2_f2h_u4_1_2_016": "추가 변형 f1_82_02_02_m2_f2h_u4_1_2_016", "f1_82_02_02_m2_f2h_u4_1_2_019": "추가 변형 f1_82_02_02_m2_f2h_u4_1_2_019", "f1_82_02_02_m2_f2h_u4_1_2_020": "추가 변형 f1_82_02_02_m2_f2h_u4_1_2_020", "f1_82_02_02_m2_f2h_u4_1_3_017": "추가 변형 f1_82_02_02_m2_f2h_u4_1_3_017", "f1_82_02_02_m2_f2h_u4_1_3_018": "추가 변형 f1_82_02_02_m2_f2h_u4_1_3_018", "f1_82_02_02_m2_f2h_u4_1_3_019": "추가 변형 f1_82_02_02_m2_f2h_u4_1_3_019", "f1_82_02_02_m2_f2i_u5_1_2_013": "추가 변형 f1_82_02_02_m2_f2i_u5_1_2_013", "f1_82_02_02_m2_f2i_u5_1_2_014": "추가 변형 f1_82_02_02_m2_f2i_u5_1_2_014", "f1_82_02_02_m2_f2i_u5_1_2_015": "추가 변형 f1_82_02_02_m2_f2i_u5_1_2_015", "f1_82_02_02_m2_f2i_u5_1_2_016": "추가 변형 f1_82_02_02_m2_f2i_u5_1_2_016", "f1_82_02_02_m2_f2i_u5_1_2_018": "추가 변형 f1_82_02_02_m2_f2i_u5_1_2_018", "f1_82_02_02_m2_f2i_u5_1_3_018": "추가 변형 f1_82_02_02_m2_f2i_u5_1_3_018", "f1_82_02_02_m2_f2i_u5_1_3_019": "추가 변형 f1_82_02_02_m2_f2i_u5_1_3_019", "f1_82_02_02_m2_f2j_u4_1_1_018": "추가 변형 f1_82_02_02_m2_f2j_u4_1_1_018", "f1_82_02_02_m2_f2j_u4_1_1_019": "추가 변형 f1_82_02_02_m2_f2j_u4_1_1_019", "f1_82_02_02_m2_f2j_u4_1_1_020": "추가 변형 f1_82_02_02_m2_f2j_u4_1_1_020", "f1_82_02_02_m2_f2j_u4_1_2_016": "추가 변형 f1_82_02_02_m2_f2j_u4_1_2_016", "f1_82_02_02_m2_f2j_u4_1_2_017": "추가 변형 f1_82_02_02_m2_f2j_u4_1_2_017", "f1_82_02_02_m2_f2j_u4_1_2_018": "추가 변형 f1_82_02_02_m2_f2j_u4_1_2_018", "f1_82_02_02_m2_f2j_u4_1_2_019": "추가 변형 f1_82_02_02_m2_f2j_u4_1_2_019", "f1_82_02_02_m2_f2j_u4_1_2_020": "추가 변형 f1_82_02_02_m2_f2j_u4_1_2_020", "f1_82_02_02_m2_f2j_u4_1_3_002": "추가 변형 f1_82_02_02_m2_f2j_u4_1_3_002", "f1_82_02_02_m2_f2j_u4_1_3_014": "추가 변형 f1_82_02_02_m2_f2j_u4_1_3_014", "f1_82_02_02_m2_f2j_u4_1_3_016": "추가 변형 f1_82_02_02_m2_f2j_u4_1_3_016", "f1_82_02_02_m2_f2j_u4_1_3_017": "추가 변형 f1_82_02_02_m2_f2j_u4_1_3_017", "f1_82_02_02_m2_f2j_u4_1_3_019": "추가 변형 f1_82_02_02_m2_f2j_u4_1_3_019"};
const __F1_IDS=["f1_82_02_02_m2_f2a_u4_1_1_015", "f1_82_02_02_m2_f2a_u4_1_1_016", "f1_82_02_02_m2_f2a_u4_1_1_018", "f1_82_02_02_m2_f2a_u4_1_1_019", "f1_82_02_02_m2_f2a_u4_1_2_017", "f1_82_02_02_m2_f2a_u4_1_2_018", "f1_82_02_02_m2_f2a_u4_1_2_019", "f1_82_02_02_m2_f2a_u4_1_3_016", "f1_82_02_02_m2_f2b_u4_1_1_015", "f1_82_02_02_m2_f2b_u4_1_1_016", "f1_82_02_02_m2_f2b_u4_1_1_017", "f1_82_02_02_m2_f2b_u4_1_2_016", "f1_82_02_02_m2_f2b_u4_1_2_017", "f1_82_02_02_m2_f2b_u4_1_2_018", "f1_82_02_02_m2_f2b_u4_1_2_020", "f1_82_02_02_m2_f2b_u4_1_3_017", "f1_82_02_02_m2_f2b_u4_1_3_018", "f1_82_02_02_m2_f2b_u4_1_3_019", "f1_82_02_02_m2_f2b_u4_1_3_020", "f1_82_02_02_m2_f2c_u6_1_1_014", "f1_82_02_02_m2_f2c_u6_1_1_015", "f1_82_02_02_m2_f2c_u6_1_1_020", "f1_82_02_02_m2_f2c_u6_1_2_016", "f1_82_02_02_m2_f2c_u6_1_2_018", "f1_82_02_02_m2_f2c_u6_1_2_019", "f1_82_02_02_m2_f2c_u6_1_3_013", "f1_82_02_02_m2_f2c_u6_1_3_014", "f1_82_02_02_m2_f2c_u6_1_3_016", "f1_82_02_02_m2_f2c_u6_1_3_017", "f1_82_02_02_m2_f2c_u6_1_3_020", "f1_82_02_02_m2_f2d_u4_1_1_015", "f1_82_02_02_m2_f2d_u4_1_1_017", "f1_82_02_02_m2_f2d_u4_1_1_019", "f1_82_02_02_m2_f2d_u4_1_1_020", "f1_82_02_02_m2_f2d_u4_1_2_019", "f1_82_02_02_m2_f2d_u4_1_2_020", "f1_82_02_02_m2_f2d_u4_1_3_018", "f1_82_02_02_m2_f2e_u4_1_1_016", "f1_82_02_02_m2_f2e_u4_1_1_017", "f1_82_02_02_m2_f2e_u4_1_1_020", "f1_82_02_02_m2_f2e_u4_1_2_016", "f1_82_02_02_m2_f2e_u4_1_2_019", "f1_82_02_02_m2_f2e_u4_1_2_020", "f1_82_02_02_m2_f2e_u4_1_3_018", "f1_82_02_02_m2_f2e_u4_1_3_019", "f1_82_02_02_m2_f2e_u4_1_3_020", "f1_82_02_02_m2_f2f_u4_1_1_003", "f1_82_02_02_m2_f2f_u4_1_1_006", "f1_82_02_02_m2_f2f_u4_1_1_017", "f1_82_02_02_m2_f2f_u4_1_1_018", "f1_82_02_02_m2_f2f_u4_1_1_019", "f1_82_02_02_m2_f2f_u4_1_2_016", "f1_82_02_02_m2_f2f_u4_1_2_018", "f1_82_02_02_m2_f2f_u4_1_3_014", "f1_82_02_02_m2_f2f_u4_1_3_015", "f1_82_02_02_m2_f2f_u4_1_3_016", "f1_82_02_02_m2_f2f_u4_1_3_018", "f1_82_02_02_m2_f2f_u4_1_3_019", "f1_82_02_02_m2_f2f_u4_1_3_020", "f1_82_02_02_m2_f2g_u5_1_1_015", "f1_82_02_02_m2_f2g_u5_1_1_018", "f1_82_02_02_m2_f2g_u5_1_1_019", "f1_82_02_02_m2_f2g_u5_1_2_013", "f1_82_02_02_m2_f2g_u5_1_2_014", "f1_82_02_02_m2_f2g_u5_1_2_015", "f1_82_02_02_m2_f2g_u5_1_2_019", "f1_82_02_02_m2_f2g_u5_1_2_020", "f1_82_02_02_m2_f2g_u5_1_3_015", "f1_82_02_02_m2_f2g_u5_1_3_017", "f1_82_02_02_m2_f2g_u5_1_3_020", "f1_82_02_02_m2_f2h_u4_1_1_016", "f1_82_02_02_m2_f2h_u4_1_1_018", "f1_82_02_02_m2_f2h_u4_1_1_019", "f1_82_02_02_m2_f2h_u4_1_1_020", "f1_82_02_02_m2_f2h_u4_1_2_016", "f1_82_02_02_m2_f2h_u4_1_2_019", "f1_82_02_02_m2_f2h_u4_1_2_020", "f1_82_02_02_m2_f2h_u4_1_3_017", "f1_82_02_02_m2_f2h_u4_1_3_018", "f1_82_02_02_m2_f2h_u4_1_3_019", "f1_82_02_02_m2_f2i_u5_1_2_013", "f1_82_02_02_m2_f2i_u5_1_2_014", "f1_82_02_02_m2_f2i_u5_1_2_015", "f1_82_02_02_m2_f2i_u5_1_2_016", "f1_82_02_02_m2_f2i_u5_1_2_018", "f1_82_02_02_m2_f2i_u5_1_3_018", "f1_82_02_02_m2_f2i_u5_1_3_019", "f1_82_02_02_m2_f2j_u4_1_1_018", "f1_82_02_02_m2_f2j_u4_1_1_019", "f1_82_02_02_m2_f2j_u4_1_1_020", "f1_82_02_02_m2_f2j_u4_1_2_016", "f1_82_02_02_m2_f2j_u4_1_2_017", "f1_82_02_02_m2_f2j_u4_1_2_018", "f1_82_02_02_m2_f2j_u4_1_2_019", "f1_82_02_02_m2_f2j_u4_1_2_020", "f1_82_02_02_m2_f2j_u4_1_3_002", "f1_82_02_02_m2_f2j_u4_1_3_014", "f1_82_02_02_m2_f2j_u4_1_3_016", "f1_82_02_02_m2_f2j_u4_1_3_017", "f1_82_02_02_m2_f2j_u4_1_3_019"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m2_quad",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();
(function(){
let __F1_R;
const __F1_RESETS=[];
const Math=Object.create(globalThis.Math);Object.defineProperty(Math,"random",{value:()=>__F1_R.next()});

// ===== MATH & CHOICE HELPERS =====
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
  a = Math.abs(a); b = Math.abs(b);
  while (b) { const t = a % b; a = b; b = t; }
  return a || 1;
}
function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}
function simpFrac(n, d) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d);
  return [n / g, d / g];
}
function fracTex(n, d) {
  const [sn, sd] = simpFrac(n, d);
  if (sd === 1) return String(sn);
  if (sn < 0) return `-\\frac{${-sn}}{${sd}}`;
  return `\\frac{${sn}}{${sd}}`;
}
function signedTerm(coef, varStr, isFirst) {
  if (coef === 0) return '';
  const absC = Math.abs(coef);
  const cStr = (absC === 1 && varStr) ? '' : String(absC);
  if (isFirst) return (coef < 0 ? '-' : '') + cStr + varStr;
  return (coef < 0 ? '-' : '+') + cStr + varStr;
}
function makeChoices5(correctStr, candidates) {
  const seen = new Set([String(correctStr)]);
  const dists = [];
  for (const c of candidates) {
    const s = String(c);
    if (!seen.has(s)) {
      seen.add(s);
      dists.push(s);
      if (dists.length === 4) break;
    }
  }
  let guard = 0;
  while (dists.length < 4 && guard < 50) {
    guard++;
    const cand = String(correctStr) + (guard % 2 === 0 ? ` + ${guard}` : '');
    if (!seen.has(cand)) { seen.add(cand); dists.push(cand); }
  }
  const all = shuffle([String(correctStr), ...dists.slice(0, 4)]);
  const idx = all.indexOf(String(correctStr));
  const marks = ['①', '②', '③', '④', '⑤'];
  return { choices: all, answer: marks[idx] };
}

// ===== PICTURE_TOOL STYLE DYNAMIC SVG HELPERS =====
const SVG_FONT = "'Times New Roman', Georgia, 'Noto Serif KR', 'Malgun Gothic', serif";
const ARC_RADII = [18, 27, 21, 30];

function escXml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function fmtN(n) { return Number(Number(n).toFixed(2)); }
function svgWrap(w, h, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="background:#fff;max-width:100%;height:auto;">` +
    `<rect width="${w}" height="${h}" fill="#ffffff"/>` + body + `</svg>`;
}
function svgText(x, y, txt, opts = {}) {
  const fs = opts.size || 14;
  const anchor = opts.anchor || 'middle';
  const italic = opts.italic ? ' font-style="italic"' : '';
  return `<text x="${fmtN(x)}" y="${fmtN(y)}" font-family="${SVG_FONT}" font-size="${fs}" fill="#000" text-anchor="${anchor}" dominant-baseline="central"${italic} stroke="#fff" stroke-width="2.4" paint-order="stroke">${escXml(txt)}</text>`;
}
function svgAngleArc(vx, vy, a1Rad, a2Rad, r, label, labelOffset = 14) {
  let diff = a2Rad - a1Rad;
  while (diff <= -Math.PI) diff += 2 * Math.PI;
  while (diff > Math.PI) diff -= 2 * Math.PI;
  const start = diff >= 0 ? a1Rad : a2Rad;
  const end = diff >= 0 ? a2Rad : a1Rad;
  const x1 = vx + r * Math.cos(start), y1 = vy + r * Math.sin(start);
  const x2 = vx + r * Math.cos(end), y2 = vy + r * Math.sin(end);
  const large = Math.abs(end - start) > Math.PI ? 1 : 0;
  let res = `<path d="M ${fmtN(x1)} ${fmtN(y1)} A ${r} ${r} 0 ${large} 1 ${fmtN(x2)} ${fmtN(y2)}" fill="none" stroke="#000" stroke-width="1.3"/>`;
  if (label) {
    const mid = (start + end) / 2;
    const lx = vx + (r + labelOffset) * Math.cos(mid);
    const ly = vy + (r + labelOffset) * Math.sin(mid);
    res += svgText(lx, ly, label, { size: 13 });
  }
  return res;
}
function svgRightAngle(vx, vy, a1Rad, a2Rad, s = 10) {
  const p1x = vx + s * Math.cos(a1Rad), p1y = vy + s * Math.sin(a1Rad);
  const p2x = vx + s * Math.cos(a2Rad), p2y = vy + s * Math.sin(a2Rad);
  const p3x = p1x + s * Math.cos(a2Rad), p3y = p1y + s * Math.sin(a2Rad);
  return `<polyline points="${fmtN(p1x)},${fmtN(p1y)} ${fmtN(p3x)},${fmtN(p3y)} ${fmtN(p2x)},${fmtN(p2y)}" fill="none" stroke="#000" stroke-width="1.2"/>`;
}
function svgTickMark(x1, y1, x2, y2, count = 1) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L, ny = dx / L, ux = dx / L, uy = dy / L;
  let out = '';
  for (let i = 0; i < count; i++) {
    const off = (i - (count - 1) / 2) * 4;
    const cx = mx + ux * off, cy = my + uy * off;
    out += `<line x1="${fmtN(cx - nx * 4.5)}" y1="${fmtN(cy - ny * 4.5)}" x2="${fmtN(cx + nx * 4.5)}" y2="${fmtN(cy + ny * 4.5)}" stroke="#000" stroke-width="1.3"/>`;
  }
  return out;
}

// 1. 직사각형 넓이/변 길이 SVG
function drawRectAreaSvg(wLabel, hLabel, areaLabel) {
  const w = 240, h = 150;
  const _wn = wLabel && String(wLabel).match(/(\d+(?:\.\d+)?)/);
  const _hn = hLabel && String(hLabel).match(/(\d+(?:\.\d+)?)/);
  const rw = _wn ? Math.round(150 * Math.max(0.68, Math.min(1.18, Math.pow(parseFloat(_wn[1]) / 8, 0.45)))) : 150;
  const rh = _hn ? Math.round(85 * Math.max(0.68, Math.min(1.18, Math.pow(parseFloat(_hn[1]) / 5, 0.45)))) : 85;
  const rx = Math.round((w - rw) / 2), ry = Math.round((130 - rh) / 2);
  let b = `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="#f3f4f6" stroke="#000" stroke-width="1.8"/>`;
  if (wLabel) b += svgText(w / 2, ry + rh + 16, wLabel, { size: 14 });
  if (hLabel) b += svgText(Math.max(20, rx - 18), ry + rh / 2, hLabel, { size: 14 });
  if (areaLabel) b += svgText(w / 2, ry + rh / 2, areaLabel, { size: 14 });
  return svgWrap(w, h, b);
}

// 2. 일차함수 좌표평면 SVG (단일 또는 복수 직선)
function drawCoordPlaneSvg(lines, opts = {}) {
  const w = opts.w || 220, h = opts.h || 220;
  const cx = w / 2, cy = h / 2, sc = opts.scale || 18;
  const rng = opts.range || 5;
  let b = '';
  for (let i = -rng; i <= rng; i++) {
    if (i === 0) continue;
    const gx = cx + i * sc, gy = cy - i * sc;
    b += `<line x1="${gx}" y1="${cy - rng * sc}" x2="${gx}" y2="${cy + rng * sc}" stroke="#e5e7eb" stroke-width="0.8"/>`;
    b += `<line x1="${cx - rng * sc}" y1="${gy}" x2="${cx + rng * sc}" y2="${gy}" stroke="#e5e7eb" stroke-width="0.8"/>`;
  }
  // axes
  b += `<line x1="${cx - rng * sc - 8}" y1="${cy}" x2="${cx + rng * sc + 12}" y2="${cy}" stroke="#000" stroke-width="1.4"/>`;
  b += `<line x1="${cx}" y1="${cy + rng * sc + 8}" x2="${cx}" y2="${cy - rng * sc - 12}" stroke="#000" stroke-width="1.4"/>`;
  b += svgText(cx + rng * sc + 16, cy + 2, 'x', { size: 13, italic: true });
  b += svgText(cx + 8, cy - rng * sc - 14, 'y', { size: 13, italic: true });
  b += svgText(cx - 8, cy + 10, 'O', { size: 12, italic: true });

  for (const ln of lines) {
    const m = ln.m, c = ln.b;
    const pts = [];
    for (const x of [-rng, rng]) {
      const y = m * x + c;
      if (y >= -rng - 0.5 && y <= rng + 0.5) pts.push([x, y]);
    }
    for (const y of [-rng, rng]) {
      if (Math.abs(m) > 1e-6) {
        const x = (y - c) / m;
        if (x > -rng && x < rng) pts.push([x, y]);
      }
    }
    if (pts.length >= 2) {
      pts.sort((p, q) => p[0] - q[0]);
      const p1 = pts[0], p2 = pts[pts.length - 1];
      b += `<line x1="${fmtN(cx + p1[0] * sc)}" y1="${fmtN(cy - p1[1] * sc)}" x2="${fmtN(cx + p2[0] * sc)}" y2="${fmtN(cy - p2[1] * sc)}" stroke="#000" stroke-width="1.9"/>`;
    }
    if (ln.showIntercepts !== false) {
      if (Math.abs(c) <= rng && c !== 0) {
        b += `<circle cx="${fmtN(cx)}" cy="${fmtN(cy - c * sc)}" r="3" fill="#000"/>`;
        b += svgText(cx - 12, cy - c * sc, String(c), { size: 12 });
      }
      if (Math.abs(m) > 1e-6) {
        const xi = -c / m;
        if (Math.abs(xi) <= rng && Math.abs(xi) > 0.05) {
          b += `<circle cx="${fmtN(cx + xi * sc)}" cy="${fmtN(cy)}" r="3" fill="#000"/>`;
          const xiStr = Number.isInteger(xi) ? String(xi) : (ln.xIntLabel || '');
          if (xiStr) b += svgText(cx + xi * sc, cy + 13, xiStr, { size: 12 });
        }
      }
    }
  }
  if (opts.points) {
    for (const pt of opts.points) {
      const px = cx + pt.x * sc, py = cy - pt.y * sc;
      b += `<circle cx="${fmtN(px)}" cy="${fmtN(py)}" r="3.2" fill="#000"/>`;
      if (pt.label) b += svgText(px + (pt.dx || 10), py + (pt.dy || -10), pt.label, { size: 12 });
    }
  }
  return svgWrap(w, h, b);
}

// 3. 이등변삼각형 동적 SVG (각도 변화에 따라 꼭짓점 좌표 역산)
function drawIsoTriSvg(topAngleDeg, opts = {}) {
  const w = 230, h = 210;
  const baseHalf = 65;
  const halfRad = (Math.max(20, Math.min(130, topAngleDeg)) / 2) * Math.PI / 180;
  const height = Math.min(135, Math.max(45, baseHalf / Math.tan(halfRad)));
  const by = 175, cx = 115;
  const Ax = cx, Ay = by - height;
  const Bx = cx - baseHalf, By = by;
  const Cx = cx + baseHalf, Cy = by;
  let b = `<polygon points="${fmtN(Ax)},${fmtN(Ay)} ${fmtN(Bx)},${fmtN(By)} ${fmtN(Cx)},${fmtN(Cy)}" fill="none" stroke="#000" stroke-width="1.9"/>`;
  b += svgTickMark(Ax, Ay, Bx, By, 1) + svgTickMark(Ax, Ay, Cx, Cy, 1);
  b += svgText(Ax, Ay - 13, opts.A || 'A', { size: 14, italic: true });
  b += svgText(Bx - 12, By + 8, opts.B || 'B', { size: 14, italic: true });
  b += svgText(Cx + 12, Cy + 8, opts.C || 'C', { size: 14, italic: true });
  if (opts.angA) {
    b += svgAngleArc(Ax, Ay, Math.atan2(By - Ay, Bx - Ax), Math.atan2(Cy - Ay, Cx - Ax), ARC_RADII[0], opts.angA, 15);
  }
  if (opts.angB) {
    b += svgAngleArc(Bx, By, Math.atan2(Ay - By, Ax - Bx), 0, ARC_RADII[1], opts.angB, 16);
  }
  if (opts.angC) {
    b += svgAngleArc(Cx, Cy, Math.PI, Math.atan2(Ay - Cy, Ax - Cx), ARC_RADII[2], opts.angC, 16);
  }
  if (opts.sideLabel) b += svgText((Ax + Bx) / 2 - 18, (Ay + By) / 2, opts.sideLabel, { size: 13 });
  if (opts.baseLabel) b += svgText(cx, by + 16, opts.baseLabel, { size: 13 });
  return svgWrap(w, h, b);
}

// 4. 직각삼각형 동적 SVG
function drawRightTriSvg(opts = {}) {
  const w = 240, h = 190;
  const _an = opts.aLabel && String(opts.aLabel).match(/(\d+(?:\.\d+)?)/);
  const _bn = opts.bLabel && String(opts.bLabel).match(/(\d+(?:\.\d+)?)/);
  const ang = opts.angleDeg ? (opts.angleDeg * Math.PI / 180) : ((_an && _bn) ? Math.atan2(parseFloat(_an[1]), parseFloat(_bn[1])) : (35 * Math.PI / 180));
  const base = _bn ? Math.round(135 * Math.max(0.75, Math.min(1.15, Math.pow(parseFloat(_bn[1]) / 8, 0.35)))) : 135;
  const height = Math.min(122, Math.max(42, base * Math.tan(ang)));
  const Bx = 45, By = 155, Cx = Bx + base, Cy = By, Ax = Cx, Ay = By - height;
  let b = `<polygon points="${fmtN(Ax)},${fmtN(Ay)} ${fmtN(Bx)},${fmtN(By)} ${fmtN(Cx)},${fmtN(Cy)}" fill="none" stroke="#000" stroke-width="1.9"/>`;
  b += svgRightAngle(Cx, Cy, Math.PI, -Math.PI / 2, 11);
  b += svgText(Ax + 10, Ay - 10, opts.A || 'A', { size: 14, italic: true });
  b += svgText(Bx - 12, By + 6, opts.B || 'B', { size: 14, italic: true });
  b += svgText(Cx + 12, Cy + 6, opts.C || 'C', { size: 14, italic: true });
  if (opts.angB) b += svgAngleArc(Bx, By, Math.atan2(Ay - By, Ax - Bx), 0, ARC_RADII[0], opts.angB, 17);
  if (opts.angA) b += svgAngleArc(Ax, Ay, Math.PI / 2, Math.atan2(By - Ay, Bx - Ax), ARC_RADII[1], opts.angA, 16);
  if (opts.aLabel) b += svgText(Cx + 18, (Ay + Cy) / 2, opts.aLabel, { size: 13 });
  if (opts.bLabel) b += svgText((Bx + Cx) / 2, By + 16, opts.bLabel, { size: 13 });
  if (opts.cLabel) b += svgText((Ax + Bx) / 2 - 14, (Ay + By) / 2 - 10, opts.cLabel, { size: 13 });
  return svgWrap(w, h, b);
}

// 5. 외심/내심 동적 SVG
function drawCenterTriSvg(mode, angADeg, opts = {}) {
  const w = 240, h = 210;
  const radA = Math.max(35, Math.min(115, angADeg)) * Math.PI / 180;
  const cx = 120, cy = 105, R = 70;
  const Ax = cx - 10, Ay = cy - R;
  const Bx = cx - R * Math.sin(radA * 0.9), By = cy + R * 0.72;
  const Cx = cx + R * Math.sin(radA * 0.95), Cy = cy + R * 0.72;
  let b = `<polygon points="${fmtN(Ax)},${fmtN(Ay)} ${fmtN(Bx)},${fmtN(By)} ${fmtN(Cx)},${fmtN(Cy)}" fill="none" stroke="#000" stroke-width="1.9"/>`;
  const Px = (Ax + Bx + Cx) / 3, Py = (Ay + By + Cy) / 3 + 5;
  const lbl = mode === 'O' ? 'O' : 'I';
  b += `<circle cx="${fmtN(Px)}" cy="${fmtN(Py)}" r="2.8" fill="#000"/>`;
  b += svgText(Px + 10, Py + 10, lbl, { size: 13, italic: true });
  b += `<line x1="${fmtN(Px)}" y1="${fmtN(Py)}" x2="${fmtN(Bx)}" y2="${fmtN(By)}" stroke="#000" stroke-width="1.2" stroke-dasharray="4,3"/>`;
  b += `<line x1="${fmtN(Px)}" y1="${fmtN(Py)}" x2="${fmtN(Cx)}" y2="${fmtN(Cy)}" stroke="#000" stroke-width="1.2" stroke-dasharray="4,3"/>`;
  if (opts.connectA) b += `<line x1="${fmtN(Px)}" y1="${fmtN(Py)}" x2="${fmtN(Ax)}" y2="${fmtN(Ay)}" stroke="#000" stroke-width="1.2" stroke-dasharray="4,3"/>`;
  b += svgText(Ax, Ay - 13, 'A', { size: 14, italic: true });
  b += svgText(Bx - 12, By + 8, 'B', { size: 14, italic: true });
  b += svgText(Cx + 12, Cy + 8, 'C', { size: 14, italic: true });
  if (opts.angA) b += svgAngleArc(Ax, Ay, Math.atan2(By - Ay, Bx - Ax), Math.atan2(Cy - Ay, Cx - Ax), ARC_RADII[0], opts.angA, 15);
  if (opts.angP) b += svgAngleArc(Px, Py, Math.atan2(Cy - Py, Cx - Px), Math.atan2(By - Py, Bx - Px), ARC_RADII[1], opts.angP, 16);
  return svgWrap(w, h, b);
}

// 6. 평행사변형/사각형 동적 SVG (각도에 따라 기울기 역산)
function drawQuadSvg(angDeg, opts = {}) {
  const w = 250, h = 175;
  const rad = Math.max(40, Math.min(88, angDeg)) * Math.PI / 180;
  const _sn = opts.sideLabel && String(opts.sideLabel).match(/(\d+(?:\.\d+)?)/);
  const _bn = opts.baseLabel && String(opts.baseLabel).match(/(\d+(?:\.\d+)?)/);
  const sideL = _sn ? Math.round(85 * Math.max(0.72, Math.min(1.22, Math.pow(parseFloat(_sn[1]) / 8, 0.45)))) : 85;
  const base = _bn ? Math.round(135 * Math.max(0.74, Math.min(1.18, Math.pow(parseFloat(_bn[1]) / 12, 0.45)))) : 135;
  const Bx = 45, By = 140;
  const Cx = Bx + base, Cy = By;
  const Ax = Bx + sideL * Math.cos(rad), Ay = By - sideL * Math.sin(rad);
  const Dx = Ax + base, Dy = Ay;
  let b = `<polygon points="${fmtN(Ax)},${fmtN(Ay)} ${fmtN(Bx)},${fmtN(By)} ${fmtN(Cx)},${fmtN(Cy)} ${fmtN(Dx)},${fmtN(Dy)}" fill="none" stroke="#000" stroke-width="1.9"/>`;
  if (opts.diag === 'BD' || opts.diag === 'both') b += `<line x1="${fmtN(Bx)}" y1="${fmtN(By)}" x2="${fmtN(Dx)}" y2="${fmtN(Dy)}" stroke="#000" stroke-width="1.3"/>`;
  if (opts.diag === 'AC' || opts.diag === 'both') b += `<line x1="${fmtN(Ax)}" y1="${fmtN(Ay)}" x2="${fmtN(Cx)}" y2="${fmtN(Cy)}" stroke="#000" stroke-width="1.3"/>`;
  b += svgText(Ax - 10, Ay - 12, 'A', { size: 14, italic: true });
  b += svgText(Bx - 12, By + 8, 'B', { size: 14, italic: true });
  b += svgText(Cx + 12, Cy + 8, 'C', { size: 14, italic: true });
  b += svgText(Dx + 10, Dy - 12, 'D', { size: 14, italic: true });
  if (opts.angB) b += svgAngleArc(Bx, By, Math.atan2(Ay - By, Ax - Bx), 0, ARC_RADII[0], opts.angB, 17);
  if (opts.angC) b += svgAngleArc(Cx, Cy, Math.PI, Math.atan2(Dy - Cy, Dx - Cx), ARC_RADII[1], opts.angC, 17);
  if (opts.angA) b += svgAngleArc(Ax, Ay, 0, Math.atan2(By - Ay, Bx - Ax), ARC_RADII[2], opts.angA, 17);
  if (opts.baseLabel) b += svgText((Bx + Cx) / 2, By + 16, opts.baseLabel, { size: 13 });
  if (opts.sideLabel) b += svgText((Ax + Bx) / 2 - 16, (Ay + By) / 2, opts.sideLabel, { size: 13 });
  return svgWrap(w, h, b);
}

// 7. 평행선 & 닮음 삼각형 동적 SVG
function drawParallelTriSvg(ratioNum, ratioDen, opts = {}) {
  const w = 240, h = 195;
  const Ax = 115, Ay = 28, Bx = 42, By = 165, Cx = 195, Cy = 165;
  const t = Math.max(0.25, Math.min(0.85, ratioNum / ratioDen));
  const Dx = Ax + (Bx - Ax) * t, Dy = Ay + (By - Ay) * t;
  const Ex = Ax + (Cx - Ax) * t, Ey = Ay + (Cy - Ay) * t;
  let b = `<polygon points="${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}" fill="none" stroke="#000" stroke-width="1.9"/>`;
  b += `<line x1="${fmtN(Dx)}" y1="${fmtN(Dy)}" x2="${fmtN(Ex)}" y2="${fmtN(Ey)}" stroke="#000" stroke-width="1.7"/>`;
  b += svgText(Ax, Ay - 13, 'A', { size: 14, italic: true });
  b += svgText(Bx - 12, By + 8, 'B', { size: 14, italic: true });
  b += svgText(Cx + 12, Cy + 8, 'C', { size: 14, italic: true });
  b += svgText(Dx - 14, Dy, 'D', { size: 14, italic: true });
  b += svgText(Ex + 14, Ey, 'E', { size: 14, italic: true });
  if (opts.ad) b += svgText((Ax + Dx) / 2 - 16, (Ay + Dy) / 2, opts.ad, { size: 13 });
  if (opts.db) b += svgText((Dx + Bx) / 2 - 16, (Dy + By) / 2, opts.db, { size: 13 });
  if (opts.ae) b += svgText((Ax + Ex) / 2 + 16, (Ay + Ey) / 2, opts.ae, { size: 13 });
  if (opts.ec) b += svgText((Ex + Cx) / 2 + 16, (Ey + Cy) / 2, opts.ec, { size: 13 });
  if (opts.de) b += svgText((Dx + Ex) / 2, Dy - 11, opts.de, { size: 13 });
  if (opts.bc) b += svgText((Bx + Cx) / 2, By + 15, opts.bc, { size: 13 });
  return svgWrap(w, h, b);
}

// 8. 확률 달력/원판/격자 SVG
function drawCalendarSvg(month, startCol, days, highlightNote = '') {
  const w = 240, h = 155;
  const cw = 32, ch = 20, x0 = 8, y0 = 24;
  const daysHdr = ['일', '월', '화', '수', '목', '금', '토'];
  let b = svgText(w / 2, 11, `${month}월`, { size: 13 });
  for (let c = 0; c < 7; c++) {
    b += `<rect x="${x0 + c * cw}" y="${y0}" width="${cw}" height="${ch}" fill="#f3f4f6" stroke="#000" stroke-width="0.9"/>`;
    b += svgText(x0 + c * cw + cw / 2, y0 + ch / 2, daysHdr[c], { size: 11 });
  }
  for (let d = 1; d <= days; d++) {
    const idx = startCol + d - 1;
    const r = Math.floor(idx / 7) + 1, c = idx % 7;
    const rx = x0 + c * cw, ry = y0 + r * ch;
    b += `<rect x="${rx}" y="${ry}" width="${cw}" height="${ch}" fill="#fff" stroke="#000" stroke-width="0.8"/>`;
    b += svgText(rx + cw / 2, ry + ch / 2, String(d), { size: 11 });
  }
  return svgWrap(w, h, b);
}
function drawSpinnerSvg(n, labels) {
  const w = 160, h = 160, cx = 80, cy = 80, r = 64;
  let b = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#000" stroke-width="1.8"/>`;
  for (let i = 0; i < n; i++) {
    const a = (i * 2 * Math.PI) / n - Math.PI / 2;
    const mid = ((i + 0.5) * 2 * Math.PI) / n - Math.PI / 2;
    b += `<line x1="${cx}" y1="${cy}" x2="${fmtN(cx + r * Math.cos(a))}" y2="${fmtN(cy + r * Math.sin(a))}" stroke="#000" stroke-width="1.3"/>`;
    const lbl = (labels && labels[i] !== undefined) ? String(labels[i]) : String(i + 1);
    b += svgText(cx + r * 0.6 * Math.cos(mid), cy + r * 0.6 * Math.sin(mid), lbl, { size: 13 });
  }
  return svgWrap(w, h, b);
}

// 9. 수직선 부등식 해 SVG
function drawIneqLineSvg(val, op, label = '') {
  const w = 240, h = 68, y0 = 42, xL = 20, xR = 220;
  const _vn = Number(val);
  const cx = Number.isFinite(_vn) ? Math.round(120 + Math.max(-44, Math.min(44, _vn * 5))) : 120;
  let b = `<line x1="${xL}" y1="${y0}" x2="${xR}" y2="${y0}" stroke="#000" stroke-width="1.5"/>`;
  b += `<polyline points="${xR-6},${y0-4} ${xR},${y0} ${xR-6},${y0+4}" fill="none" stroke="#000" stroke-width="1.5"/>`;
  b += `<line x1="${cx}" y1="${y0-5}" x2="${cx}" y2="${y0+5}" stroke="#000" stroke-width="1.4"/>`;
  b += svgText(cx, y0 + 16, String(val), { size: 13 });
  const closed = (op === '<=' || op === '>=');
  const goRight = (op === '>' || op === '>=');
  const endX = goRight ? xR - 14 : xL + 10;
  const topY = 18;
  b += `<polyline points="${cx},${y0} ${cx},${topY} ${endX},${topY}" fill="none" stroke="#000" stroke-width="2"/>`;
  if (goRight) b += `<polyline points="${endX-6},${topY-4} ${endX},${topY} ${endX-6},${topY+4}" fill="none" stroke="#000" stroke-width="1.6"/>`;
  else b += `<polyline points="${endX+6},${topY-4} ${endX},${topY} ${endX+6},${topY+4}" fill="none" stroke="#000" stroke-width="1.6"/>`;
  b += `<circle cx="${cx}" cy="${y0}" r="4" fill="${closed ? '#000' : '#fff'}" stroke="#000" stroke-width="1.6"/>`;
  if (label) b += svgText(26, 16, label, { size: 13 });
  return svgWrap(w, h, b);
}

// 10. 간단한 표 SVG
function drawTableBoxSvg(headers, rows) {
  const cols = headers.length;
  const cw = Math.max(44, Math.min(72, Math.floor(220 / cols)));
  const ch = 26, x0 = 12, y0 = 12;
  const w = x0 * 2 + cw * cols, h = y0 * 2 + ch * (rows.length + 1);
  let b = '';
  for (let c = 0; c < cols; c++) {
    b += `<rect x="${x0 + c * cw}" y="${y0}" width="${cw}" height="${ch}" fill="#f3f4f6" stroke="#000" stroke-width="1.1"/>`;
    b += svgText(x0 + c * cw + cw / 2, y0 + ch / 2, headers[c], { size: 12 });
  }
  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < cols; c++) {
      b += `<rect x="${x0 + c * cw}" y="${y0 + (r + 1) * ch}" width="${cw}" height="${ch}" fill="#fff" stroke="#000" stroke-width="1"/>`;
      b += svgText(x0 + c * cw + cw / 2, y0 + (r + 1) * ch + ch / 2, String(rows[r][c]), { size: 12 });
    }
  }
  return svgWrap(w, h, b);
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
"f1_82_02_03_m2_f2c_u6_1_2_015":function() {
  const _l_res = (function() {
  if (true) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_03_m2_f2c_u6_1_2_017":function() {
  const _l_res = (function() {
  if (true) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_03_m2_f2d_u4_1_2_015":function() {
  const _l_res = (function() {
  if (true) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_03_m2_f2d_u4_1_3_019":function() {
  const _l_res = (function() {
  if (true) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_03_m2_f2e_u4_1_2_015":function() {
  const _l_res = (function() {
  if (true) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_03_m2_f2e_u4_1_3_015":function() {
  const _l_res = (function() {
  if (true) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_03_m2_f2f_u4_1_1_020":function() {
  const _l_res = (function() {
  if (true) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_03_m2_f2f_u4_1_2_019":function() {
  const _l_res = (function() {
  if (true) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_03_m2_f2g_u5_1_1_014":function() {
  const _l_res = (function() {
  if (true) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_03_m2_f2g_u5_1_1_020":function() {
  const _l_res = (function() {
  if (true) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_03_m2_f2g_u5_1_3_018":function() {
  const _l_res = (function() {
  if (true) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_03_m2_f2h_u4_1_3_013":function() {
  const _l_res = (function() {
  if (true) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_03_m2_f2h_u4_1_3_020":function() {
  const _l_res = (function() {
  if (true) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_03_m2_f2i_u5_1_1_018":function() {
  const _l_res = (function() {
  if (true) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_03_m2_f2i_u5_1_2_012":function() {
  const _l_res = (function() {
  if (true) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_03_m2_f2i_u5_1_2_020":function() {
  const _l_res = (function() {
  if (true) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_03_m2_f2j_u4_1_1_014":function() {
  const _l_res = (function() {
  if (true) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (true) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (true) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_02_03_m2_f2j_u4_1_3_020":function() {
  const _l_res = (function() {
  if (true) {
    const base = randInt(6, 14), h = randInt(4, 10);
    const area = (base * h) / 2;
    const fig = drawQuadSvg(65, { diag: 'AC', baseLabel: `${base} cm`, sideLabel: `넓이 기준` });
    if (false) {
      const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${area*2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-2}\\text{ cm}^2$`, `$${area+6}\\text{ cm}^2$`, `$${base+h}\\text{ cm}^2$`]);
      return {
        stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선 $AC$, $BD$의 교점을 $O$라 하자. $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이를 고르시오.`,
        choices, answer,
        solution: `$\\overline{AD}\\parallel \\overline{BC}$이므로 밑변 $\\overline{BC}$와 높이가 같은 $\\triangle DBC$의 넓이는 $\\triangle ABC$의 넓이와 같은 $${area}\\text{ cm}^2$이다.`,
        figure: fig
      };
    }
    return {
      stem: `$\\overline{AD}\\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 $\\triangle ABC$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\triangle DBC$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
      choices: [],
      answer: String(area),
      solution: `평행선 사이의 높이가 같으므로 $\\triangle DBC=\\triangle ABC=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  const d1 = randInt(3, 8) * 2, d2 = randInt(4, 9) * 2;
  const area = (d1 * d2) / 2;
  const fig = drawQuadSvg(72, { diag: 'both', baseLabel: `마름모` });
  if (false) {
    const { choices, answer } = makeChoices5(`$${area}\\text{ cm}^2$`, [`$${d1*d2}\\text{ cm}^2$`, `$${area+4}\\text{ cm}^2$`, `$${area-4}\\text{ cm}^2$`, `$${d1+d2}\\text{ cm}^2$`, `$${area+8}\\text{ cm}^2$`]);
    return {
      stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이를 고르시오.`,
      choices, answer,
      solution: `마름모의 두 대각선은 서로 수직이등분하므로 넓이는 $\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}\\text{ cm}^2$이다.`,
      figure: fig
    };
  }
  return {
    stem: `두 대각선의 길이가 각각 $${d1}\\text{ cm}$, $${d2}\\text{ cm}$인 마름모 $ABCD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\dfrac{1}{2}\\times ${d1}\\times ${d2}=${area}$이므로 넓이는 $${area}\\text{ cm}^2$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_82_02_03_m2_f2c_u6_1_2_015": 4, "f1_82_02_03_m2_f2c_u6_1_2_017": 4, "f1_82_02_03_m2_f2d_u4_1_2_015": 4, "f1_82_02_03_m2_f2d_u4_1_3_019": 4, "f1_82_02_03_m2_f2e_u4_1_2_015": 3, "f1_82_02_03_m2_f2e_u4_1_3_015": 3, "f1_82_02_03_m2_f2f_u4_1_1_020": 4, "f1_82_02_03_m2_f2f_u4_1_2_019": 4, "f1_82_02_03_m2_f2g_u5_1_1_014": 4, "f1_82_02_03_m2_f2g_u5_1_1_020": 4, "f1_82_02_03_m2_f2g_u5_1_3_018": 4, "f1_82_02_03_m2_f2h_u4_1_3_013": 3, "f1_82_02_03_m2_f2h_u4_1_3_020": 4, "f1_82_02_03_m2_f2i_u5_1_1_018": 3, "f1_82_02_03_m2_f2i_u5_1_2_012": 2, "f1_82_02_03_m2_f2i_u5_1_2_020": 4, "f1_82_02_03_m2_f2j_u4_1_1_014": 4, "f1_82_02_03_m2_f2j_u4_1_3_020": 3};
const __F1_NAMES={"f1_82_02_03_m2_f2c_u6_1_2_015": "추가 변형 f1_82_02_03_m2_f2c_u6_1_2_015", "f1_82_02_03_m2_f2c_u6_1_2_017": "추가 변형 f1_82_02_03_m2_f2c_u6_1_2_017", "f1_82_02_03_m2_f2d_u4_1_2_015": "추가 변형 f1_82_02_03_m2_f2d_u4_1_2_015", "f1_82_02_03_m2_f2d_u4_1_3_019": "추가 변형 f1_82_02_03_m2_f2d_u4_1_3_019", "f1_82_02_03_m2_f2e_u4_1_2_015": "추가 변형 f1_82_02_03_m2_f2e_u4_1_2_015", "f1_82_02_03_m2_f2e_u4_1_3_015": "추가 변형 f1_82_02_03_m2_f2e_u4_1_3_015", "f1_82_02_03_m2_f2f_u4_1_1_020": "추가 변형 f1_82_02_03_m2_f2f_u4_1_1_020", "f1_82_02_03_m2_f2f_u4_1_2_019": "추가 변형 f1_82_02_03_m2_f2f_u4_1_2_019", "f1_82_02_03_m2_f2g_u5_1_1_014": "추가 변형 f1_82_02_03_m2_f2g_u5_1_1_014", "f1_82_02_03_m2_f2g_u5_1_1_020": "추가 변형 f1_82_02_03_m2_f2g_u5_1_1_020", "f1_82_02_03_m2_f2g_u5_1_3_018": "추가 변형 f1_82_02_03_m2_f2g_u5_1_3_018", "f1_82_02_03_m2_f2h_u4_1_3_013": "추가 변형 f1_82_02_03_m2_f2h_u4_1_3_013", "f1_82_02_03_m2_f2h_u4_1_3_020": "추가 변형 f1_82_02_03_m2_f2h_u4_1_3_020", "f1_82_02_03_m2_f2i_u5_1_1_018": "추가 변형 f1_82_02_03_m2_f2i_u5_1_1_018", "f1_82_02_03_m2_f2i_u5_1_2_012": "추가 변형 f1_82_02_03_m2_f2i_u5_1_2_012", "f1_82_02_03_m2_f2i_u5_1_2_020": "추가 변형 f1_82_02_03_m2_f2i_u5_1_2_020", "f1_82_02_03_m2_f2j_u4_1_1_014": "추가 변형 f1_82_02_03_m2_f2j_u4_1_1_014", "f1_82_02_03_m2_f2j_u4_1_3_020": "추가 변형 f1_82_02_03_m2_f2j_u4_1_3_020"};
const __F1_IDS=["f1_82_02_03_m2_f2c_u6_1_2_015", "f1_82_02_03_m2_f2c_u6_1_2_017", "f1_82_02_03_m2_f2d_u4_1_2_015", "f1_82_02_03_m2_f2d_u4_1_3_019", "f1_82_02_03_m2_f2e_u4_1_2_015", "f1_82_02_03_m2_f2e_u4_1_3_015", "f1_82_02_03_m2_f2f_u4_1_1_020", "f1_82_02_03_m2_f2f_u4_1_2_019", "f1_82_02_03_m2_f2g_u5_1_1_014", "f1_82_02_03_m2_f2g_u5_1_1_020", "f1_82_02_03_m2_f2g_u5_1_3_018", "f1_82_02_03_m2_f2h_u4_1_3_013", "f1_82_02_03_m2_f2h_u4_1_3_020", "f1_82_02_03_m2_f2i_u5_1_1_018", "f1_82_02_03_m2_f2i_u5_1_2_012", "f1_82_02_03_m2_f2i_u5_1_2_020", "f1_82_02_03_m2_f2j_u4_1_1_014", "f1_82_02_03_m2_f2j_u4_1_3_020"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m2_quad",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();

})(R,H);
})(REGISTER,H);
