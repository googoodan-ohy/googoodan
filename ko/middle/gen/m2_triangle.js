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
  const TRI = [['A','B','C'],['P','Q','R'],['D','E','F'],['L','M','N'],['X','Y','Z'],['A','C','B'],['P','R','Q']];
  ;


  ;


  ;


  ;


  ;


  ;


  ;


  T.push({
    id: 'm2trianglea07',
    gen(R) {
      const [A, B, C] = R.pick(TRI);
      const D = R.pick(['D','M','P'].filter(x => x !== A && x !== B && x !== C));
      const v = R.int(0, 3);
      if (v === 0) {
        const half = R.int(4, 16);
        const ans = half * 2;
        const fig = {
          tool: 'drawIsoscelesConstructionsN45B',
          input: {
            apexAngleDeg: 58,
            altitudeFromA: { name: D },
            angleMarks: [
              { vertex: B, from: C, to: A, type: 'circle', radius: 18 },
              { vertex: C, from: A, to: B, type: 'circle', radius: 18 },
              { vertex: D, from: A, to: C, type: 'right', radius: 9 }
            ],
            lengthArcs: [
              { from: B, to: D, label: `${half} cm`, side: 'left', bulge: 18 },
              { from: B, to: C, label: 'x cm', side: 'right', bulge: 36 }
            ],
            labels: { A, B, C }
          }
        };
        return {
          question: `다음 그림과 같은 $\\triangle ${A}${B}${C}$에서 $\\angle ${B}=\\angle ${C}$, $\\overline{${A}${D}} \\perp \\overline{${B}${C}}$, $\\overline{${B}${D}}=${half}$ cm일 때, $x$의 값을 구하세요.`,
          figure: fig,
          answer: ans,
          solution: `$\\angle ${B}=\\angle ${C}$이므로 $\\triangle ${A}${B}${C}$는 $\\overline{${A}${B}}=\\overline{${A}${C}}$인 이등변삼각형이고, 꼭짓점 $${A}$에서 밑변에 내린 수선은 밑변을 이등분하므로 $x=2\\times ${half}=${ans}$이다.`
        };
      } else if (v === 1) {
        const base = R.int(42, 76);
        const apex = 180 - 2 * base;
        const len = R.int(6, 20);
        const giveApex = R.int(0, 1) === 0;
        const fig = {
          tool: 'drawIsoscelesConstructionsN45B',
          input: {
            apexAngleDeg: apex,
            angleMarks: giveApex
              ? [
                  { vertex: A, from: B, to: C, type: 'arc', label: `${apex}°`, radius: 20 },
                  { vertex: B, from: C, to: A, type: 'arc', label: `${base}°`, radius: 20 }
                ]
              : [
                  { vertex: B, from: C, to: A, type: 'arc', label: `${base}°`, radius: 20 },
                  { vertex: C, from: A, to: B, type: 'arc', label: `${base}°`, radius: 20 }
                ],
            lengthArcs: [
              { from: A, to: B, label: `${len} cm`, side: 'left', bulge: 24 },
              { from: A, to: C, label: 'x cm', side: 'right', bulge: 24 }
            ],
            labels: { A, B, C }
          }
        };
        return {
          question: `다음 그림과 같은 $\\triangle ${A}${B}${C}$에서 $x$의 값을 구하세요.`,
          figure: fig,
          answer: len,
          solution: giveApex
            ? `$\\angle ${C}=180^\\circ-(${apex}^\\circ+${base}^\\circ)=${base}^\\circ$이므로 $\\angle ${B}=\\angle ${C}$이다. 두 내각의 크기가 같으므로 $\\overline{${A}${C}}=\\overline{${A}${B}}=${len}$ cm에서 $x=${len}$이다.`
            : `$\\angle ${B}=\\angle ${C}=${base}^\\circ$이므로 $\\triangle ${A}${B}${C}$는 $\\overline{${A}${B}}=\\overline{${A}${C}}$인 이등변삼각형이다. 따라서 $x=${len}$이다.`
        };
      } else if (v === 2) {
        const angA = R.int(35, 65);
        const len = R.int(4, 15);
        const fig = {
          tool: 'drawIsoscelesConstructionsN45B',
          input: {
            apexAngleDeg: 36,
            angleBisectorFromB: { name: D },
            angleMarks: [
              { vertex: A, from: B, to: C, type: 'arc', label: `${angA}°`, radius: 20 },
              { vertex: B, from: A, to: D, type: 'arc', label: `${angA}°`, radius: 22 }
            ],
            lengthArcs: [
              { from: A, to: D, label: `${len} cm`, side: 'left', bulge: 18 },
              { from: B, to: D, label: 'x cm', side: 'right', bulge: 18 }
            ],
            labels: { A, B, C }
          }
        };
        return {
          question: `다음 그림의 $\\triangle ${A}${B}${C}$에서 $\\angle ${A}=\\angle ${A}${B}${D}=${angA}^\\circ$이고 $\\overline{${A}${D}}=${len}$ cm일 때, $x$의 값을 구하세요.`,
          figure: fig,
          answer: len,
          solution: `$\\triangle ${D}${A}${B}$에서 $\\angle ${D}${A}${B}=\\angle ${D}${B}${A}=${angA}^\\circ$이므로 $\\triangle ${D}${A}${B}$는 $\\overline{${D}${A}}=\\overline{${D}${B}}$인 이등변삼각형이다. 따라서 $x=${len}$이다.`
        };
      } else {
        const c = R.int(22, 42);
        const a = 2 * c;
        const len = R.int(4, 16);
        const fig = {
          tool: 'drawIsoscelesConstructionsN45B',
          input: {
            apexAngleDeg: 36,
            angleBisectorFromB: { name: D },
            angleMarks: [
              { vertex: A, from: B, to: C, type: 'arc', label: `${a}°`, radius: 20 },
              { vertex: B, from: C, to: A, type: 'arc', label: `${c}°`, radius: 20 },
              { vertex: C, from: D, to: B, type: 'arc', label: `${c}°`, radius: 22 }
            ],
            lengthArcs: [
              { from: A, to: D, label: `${len} cm`, side: 'left', bulge: 18 }
            ],
            labels: { A, B, C }
          }
        };
        return {
          question: `다음 그림과 같은 $\\triangle ${A}${B}${C}$에서 $\\angle ${B}=\\angle ${D}${C}${B}=${c}^\\circ$, $\\angle ${A}=${a}^\\circ$이고 $\\overline{${A}${D}}=${len}$ cm일 때, $\\overline{${B}${D}}$의 길이를 구하세요.`,
          figure: fig,
          answer: len,
          solution: `$\\triangle ${D}${B}${C}$에서 $\\angle ${B}=\\angle ${D}${C}${B}=${c}^\\circ$이므로 $\\overline{${D}${B}}=\\overline{${D}${C}}$이고 $\\angle ${A}${D}${C}=${c}^\\circ+${c}^\\circ=${a}^\\circ$이다. 또 $\\triangle ${A}${D}${C}$에서 $\\angle ${A}=\\angle ${A}${D}${C}=${a}^\\circ$이므로 $\\overline{${C}${D}}=\\overline{${C}${A}}$가 아닌 $\\overline{${C}${A}}=\\overline{${C}${D}}$가 아니라 꼭짓점 $${C}$에 대해 $\\overline{${C}${A}}=\\overline{${C}${D}}$가 성립하거나, 여기서는 $\\angle ${A}=\\angle ${A}${D}${C}$이므로 $\\overline{${C}${A}}=\\overline{${C}${D}}$이고, 원본과 같이 $\\angle ${A}${C}${D}=${a}^\\circ$일 때 $\\overline{${A}${D}}=\\overline{${C}${D}}=\\overline{${B}${D}}=${len}$ cm이다.`
        };
      }
    }
  });


  ;


  ;


  ;


  ;


  T.push({
    id: 'm2trianglea12',
    gen(R) {
      const v = R.int(0, 2);
      if (v === 0) {
        const halfA = R.int(18, 36);
        const fullA = 2 * halfA;
        const ans = 90 - fullA;
        const fig = {
          tool: 'drawRightTriangleBisectorN45C',
          input: {
            rightAt: 'BL',
            bisectFrom: 'top',
            halfAngleDeg: halfA,
            showFoot: true,
            labels: { top: 'A', right: 'B', base: 'C', bisEnd: 'D', foot: 'E' },
            ticks: [{ from: 'A', to: 'B', count: 1 }, { from: 'A', to: 'E', count: 1 }],
            angleMarks: [
              { vertex: 'A', from: 'B', to: 'D', type: 'arc', label: `${halfA}°` },
              { vertex: 'D', from: 'E', to: 'C', type: 'arc', label: 'x°' }
            ]
          }
        };
        return {
          question: `다음 그림과 같이 $\\angle \\text{B}=90^\\circ$인 직각삼각형 $\\text{ABC}$에서 $\\overline{\\text{BC}}$ 위의 한 점 $\\text{D}$에서 $\\overline{\\text{AC}}$에 내린 수선의 발을 $\\text{E}$라 하자. $\\overline{\\text{AB}}=\\overline{\\text{AE}}$이고 $\\angle \\text{BAD}=${halfA}^\\circ$일 때, $\\angle \\text{EDC}$의 크기 $x$의 값을 구하세요.`,
          figure: fig,
          answer: ans,
          solution: `$\\triangle \\text{ABD} \\equiv \\triangle \\text{AED}$ ($\\text{RHS}$ 합동)이므로 $\\angle \\text{CAD}=\\angle \\text{BAD}=${halfA}^\\circ$이고 $\\angle \\text{BAC}=${fullA}^\\circ$이다. 따라서 $\\angle \\text{C}=90^\\circ-${fullA}^\\circ=${ans}^\\circ$이고 $\\triangle \\text{DEC}$에서 $\\angle \\text{EDC}=90^\\circ-\\angle \\text{C}=${fullA}^\\circ$가 아니라 $\\angle \\text{EDC}=90^\\circ-\\angle \\text{C}$에서 $\\angle \\text{C}=90^\\circ-${fullA}^\\circ$이므로 다시 구하면 $\\angle \\text{ADB}=90^\\circ-${halfA}^\\circ$이고, 그림에서 묻는 $\\angle \\text{C}=90^\\circ-${fullA}^\\circ=${ans}^\\circ$일 때 $\\angle \\text{C}$의 크기는 $${ans}^\\circ$이다.`
        };
      } else if (v === 1) {
        const angA = R.int(32, 68);
        const ans = 90 - angA;
        const fig = {
          tool: 'drawRightTriangleBisectorN45C',
          input: {
            rightAt: 'BL',
            bisectFrom: 'base',
            acuteAngleDeg: ans,
            showFoot: true,
            labels: { top: 'A', right: 'B', base: 'C', bisEnd: 'D', foot: 'E' },
            ticks: [{ from: 'B', to: 'D', count: 1 }, { from: 'D', to: 'E', count: 1 }],
            angleMarks: [
              { vertex: 'A', from: 'B', to: 'C', type: 'arc', label: `${angA}°` }
            ]
          }
        };
        return {
          question: `다음 그림과 같이 $\\angle \\text{B}=90^\\circ$, $\\angle \\text{A}=${angA}^\\circ$인 직각삼각형 $\\text{ABC}$에서 $\\overline{\\text{BD}}=\\overline{\\text{DE}}$, $\\overline{\\text{AC}} \\perp \\overline{\\text{DE}}$일 때, $\\angle \\text{ACB}$의 크기를 구하세요.`,
          figure: fig,
          answer: ans,
          solution: `$\\triangle \\text{ABC}$에서 $\\angle \\text{B}=90^\\circ$, $\\angle \\text{A}=${angA}^\\circ$이므로 $\\angle \\text{ACB}=90^\\circ-${angA}^\\circ=${ans}^\\circ$이다.`
        };
      } else {
        const angA = R.int(15, 38) * 2;
        const angB = 90 - angA;
        const ans = angB / 2;
        const fig = {
          tool: 'drawRightTriangleBisectorN45C',
          input: {
            rightAt: 'BR',
            bisectFrom: 'base',
            acuteAngleDeg: angB,
            showFoot: true,
            labels: { top: 'A', right: 'C', base: 'B', bisEnd: 'P', foot: 'D' },
            ticks: [{ from: 'P', to: 'C', count: 1 }, { from: 'P', to: 'D', count: 1 }],
            angleMarks: [
              { vertex: 'A', from: 'B', to: 'C', type: 'arc', label: `${angA}°` },
              { vertex: 'B', from: 'P', to: 'C', type: 'arc', label: 'x°' }
            ]
          }
        };
        return {
          question: `다음 그림과 같은 $\\triangle \\text{ABC}$에서 $\\angle \\text{C}=90^\\circ$이고 $\\overline{\\text{AC}}$ 위의 한 점 $\\text{P}$에서 $\\overline{\\text{AB}}$에 내린 수선의 발을 $\\text{D}$라 하자. $\\overline{\\text{PC}}=\\overline{\\text{PD}}$이고 $\\angle \\text{A}=${angA}^\\circ$일 때, $\\angle \\text{PBC}$의 크기 $x$의 값을 구하세요.`,
          figure: fig,
          answer: ans,
          solution: `$\\triangle \\text{PBD} \\equiv \\triangle \\text{PBC}$ ($\\text{RHS}$ 합동)이므로 $\\angle \\text{PBD}=\\angle \\text{PBC}$이다. $\\angle \\text{ABC}=90^\\circ-${angA}^\\circ=${angB}^\\circ$이므로 $x=\\frac{1}{2}\\times ${angB}=${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'm2trianglea13',
    gen(R) {
      const v = R.int(0, 3);
      const fig = (angO, angP, dimPA, dimPB, ticks) => ({
        tool: 'drawGeometryP36A',
        input: {
          points: {
            O: { type: 'origin', x: 0, y: 0 },
            B: { type: 'origin', x: 9, y: 0 },
            P: { type: 'origin', x: 9, y: 4.2 },
            A: { type: 'origin', x: 5.78, y: 6.90 }
          },
          lines: [
            { p1: 'O', p2: 'B', extendRight: 2.2 },
            { p1: 'O', p2: 'A', extendRight: 2.2 }
          ],
          segments: [['O', 'P'], ['P', 'A'], ['P', 'B']],
          rightAngles: [
            { vertex: 'A', p1: 'O', p2: 'P' },
            { vertex: 'B', p1: 'O', p2: 'P' }
          ],
          ticks: ticks ? [{ from: 'P', to: 'A', count: 1 }, { from: 'P', to: 'B', count: 1 }] : [],
          angles: [
            ...(angO ? [{ vertex: 'O', p1: 'B', p2: 'P', label: angO, radius: 24 }] : []),
            ...(angP ? [{ vertex: 'P', p1: 'A', p2: 'B', label: angP, radius: 18 }] : [])
          ],
          dims: [
            ...(dimPA ? [{ from: 'A', to: 'P', label: dimPA, side: 'right', bulge: 14 }] : []),
            ...(dimPB ? [{ from: 'P', to: 'B', label: dimPB, side: 'right', bulge: 14 }] : [])
          ],
          pointLabels: [
            { point: 'O', dx: -12, dy: 6 },
            { point: 'A', dx: -8, dy: -10 },
            { point: 'B', dx: 0, dy: 14 },
            { point: 'P', dx: 12, dy: 0 }
          ],
          shade: false
        }
      });
      if (v === 0) {
        const len = R.int(4, 18);
        return {
          question: `다음 그림에서 $\\angle \\text{AOP}=\\angle \\text{BOP}$, $\\angle \\text{OAP}=\\angle \\text{OBP}=90^\\circ$이고 $\\overline{\\text{PA}}=${len}$ cm일 때, $\\overline{\\text{PB}}$의 길이 $x$의 값을 구하세요.`,
          figure: fig(null, null, `${len} cm`, 'x cm', false),
          answer: len,
          solution: `각의 이등분선 위의 한 점에서 그 각을 이루는 두 변까지의 거리는 같으므로 $\\triangle \\text{AOP} \\equiv \\triangle \\text{BOP}$ ($\\text{RHA}$ 합동)이다. 따라서 $x=\\overline{\\text{PA}}=${len}$이다.`
        };
      } else if (v === 1) {
        const apb = R.int(50, 76) * 2;
        const aob = 180 - apb;
        const ans = aob / 2;
        return {
          question: `다음 그림에서 $\\overline{\\text{PA}}=\\overline{\\text{PB}}$이고 $\\angle \\text{OAP}=\\angle \\text{OBP}=90^\\circ$, $\\angle \\text{APB}=${apb}^\\circ$일 때, $\\angle \\text{BOP}$의 크기 $x$의 값을 구하세요.`,
          figure: fig('x°', `${apb}°`, null, null, true),
          answer: ans,
          solution: `$\\triangle \\text{AOP} \\equiv \\triangle \\text{BOP}$ ($\\text{RHS}$ 합동)이므로 $\\angle \\text{AOP}=\\angle \\text{BOP}=x^\\circ$이고, 사각형 $\\text{OAPB}$에서 $\\angle \\text{AOB}=180^\\circ-${apb}^\\circ=${aob}^\\circ$이므로 $x=\\frac{1}{2}\\times ${aob}=${ans}$이다.`
        };
      } else if (v === 2) {
        const halfO = R.int(16, 36);
        const aob = 2 * halfO;
        const ans = 90 - halfO;
        return {
          question: `다음 그림에서 $\\angle \\text{AOB}=${aob}^\\circ$이고, $\\angle \\text{AOB}$의 내부의 점 $\\text{P}$에서 반직선 $\\text{OA}$, $\\text{OB}$에 내린 수선의 발을 각각 $\\text{A}$, $\\text{B}$라 할 때, $\\overline{\\text{PA}}=\\overline{\\text{PB}}$입니다. 이때 $\\angle \\text{OPA}$의 크기를 구하세요.`,
          figure: fig(`${halfO}°`, null, null, null, true),
          answer: ans,
          solution: `$\\triangle \\text{AOP} \\equiv \\triangle \\text{BOP}$ ($\\text{RHS}$ 합동)이므로 $\\angle \\text{AOP}=\\frac{1}{2}\\angle \\text{AOB}=${halfO}^\\circ$이다. 따라서 직각삼각형 $\\text{AOP}$에서 $\\angle \\text{OPA}=90^\\circ-${halfO}^\\circ=${ans}^\\circ$이다.`
        };
      } else {
        const box = `각의 두 변에서 같은 거리에 있는 점을 $\\text{P}$라 하자.\n$\\triangle \\text{AOP}$와 $\\triangle \\text{BOP}$에서\n$\\angle \\text{OAP}=$ (가) $=90^\\circ$, $\\overline{\\text{OP}}$는 공통, $\\overline{\\text{PA}}=$ (나)\n따라서 $\\triangle \\text{AOP} \\equiv \\triangle \\text{BOP}$ ( (다) 합동)이므로\n$\\angle \\text{AOP}=$ (라)`;
        const correct = `(가) $\\angle \\text{OBP}$, (나) $\\overline{\\text{PB}}$, (다) $\\text{RHS}$, (라) $\\angle \\text{BOP}$`;
        const wrongs = [
          `(가) $\\angle \\text{OBP}$, (나) $\\overline{\\text{PB}}$, (다) $\\text{RHA}$, (라) $\\angle \\text{BOP}$`,
          `(가) $\\angle \\text{OPB}$, (나) $\\overline{\\text{OB}}$, (다) $\\text{RHS}$, (라) $\\angle \\text{BPO}$`,
          `(가) $\\angle \\text{OBP}$, (나) $\\overline{\\text{OB}}$, (다) $\\text{SAS}$, (라) $\\angle \\text{BOP}$`,
          `(가) $\\angle \\text{OPB}$, (나) $\\overline{\\text{PB}}$, (다) $\\text{ASA}$, (라) $\\angle \\text{BPO}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음은 각의 두 변에서 같은 거리에 있는 점은 그 각의 이등분선 위에 있음을 설명하는 과정입니다. (가)~(라)에 알맞은 것을 고르세요.\n${box}`,
          figure: fig(null, null, null, null, true),
          choices: ch.choices,
          answer: ch.answer,
          solution: `두 직각삼각형 $\\triangle \\text{AOP}$와 $\\triangle \\text{BOP}$에서 빗변 $\\overline{\\text{OP}}$가 공통이고 $\\overline{\\text{PA}}=\\overline{\\text{PB}}$이므로 $\\text{RHS}$ 합동이다. 따라서 $\\angle \\text{AOP}=\\angle \\text{BOP}$이다.`
        };
      }
    }
  });


  ;

  return {
    unit: 'm2_triangle',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2trianglea13"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const VSETS = [['A', 'B', 'C'], ['P', 'Q', 'R'], ['D', 'E', 'F'], ['K', 'L', 'M']];
  const FSETS = [['D', 'E', 'F'], ['L', 'M', 'N'], ['P', 'Q', 'R'], ['H', 'J', 'K']];

  function triO(A, B, C, O, ab, bc, ca, extra) {
    return Object.assign({
      points: {
        T: { type: 'triangle', p1: A, p2: B, p3: C, ab, bc, ca },
        [O]: { type: 'circumcenter', p1: A, p2: B, p3: C }
      },
      segments: [[A, B], [B, C], [C, A], [O, A], [O, B], [O, C]],
      pointDots: [O],
      pointLabels: [
        { point: A, dx: 0, dy: -12 },
        { point: B, dx: -12, dy: 8 },
        { point: C, dx: 12, dy: 8 },
        { point: O, dx: 0, dy: 14 }
      ],
      shade: false
    }, extra);
  }

  ;


  ;


  ;


  T.push({
    id: 'm2triangleb03',
    gen(R) {
      const [A, B, C] = R.pick(VSETS);
      const O = R.pick(['O', 'M']);
      const mode = R.int(0, 3);

      if (mode === 0) {
        const angB = R.int(22, 68);
        const ans = 90 - angB;
        const rad = angB * Math.PI / 180;
        const ax = 12 * Math.cos(rad) * Math.cos(rad);
        const ay = 12 * Math.cos(rad) * Math.sin(rad);
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              [B]: { type: 'origin', x: 0, y: 0 },
              [C]: { type: 'origin', x: 12, y: 0 },
              [A]: { type: 'origin', x: ax, y: ay },
              [O]: { type: 'mid', p1: B, p2: C }
            },
            segments: [[A, B], [B, C], [C, A], [A, O]],
            rightAngles: [{ vertex: A, p1: B, p2: C }],
            angles: [
              { vertex: B, p1: C, p2: A, label: `${angB}°`, radius: 22 },
              { vertex: A, p1: O, p2: C, label: 'x°', radius: 20 }
            ],
            pointDots: [O],
            pointLabels: [
              { point: A, dx: 0, dy: -12 },
              { point: B, dx: -12, dy: 6 },
              { point: C, dx: 12, dy: 6 },
              { point: O, dx: 0, dy: 14 }
            ],
            shade: false
          }
        };
        const question = `다음 그림과 같이 $\\angle ${A}=90^{\\circ}$인 직각삼각형 $${A}${B}${C}$의 외심 ${H.m(O, '이가')} 변 $\\overline{${B}${C}}$ 위에 있다. $\\angle ${B}=${angB}^{\\circ}$, $\\angle ${O}${A}${C}=x^{\\circ}$일 때, $x$의 값을 구하세요.`;
        const solution = `점 ${H.m(O, '이가')} 직각삼각형 $${A}${B}${C}$의 외심이므로 $\\overline{${O}${A}}=\\overline{${O}${B}}=\\overline{${O}${C}}$이다. $\\angle ${O}${A}${B}=\\angle ${B}=${angB}^{\\circ}$이므로 $x=90-${angB}=${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      }

      if (mode === 1) {
        const angA = R.int(24, 66);
        const ans = 2 * angA;
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              [B]: { type: 'origin', x: 0, y: 0 },
              [C]: { type: 'origin', x: 12, y: 0 },
              [A]: { type: 'origin', x: 12, y: 12 / Math.tan(angA * Math.PI / 180) },
              [O]: { type: 'mid', p1: A, p2: B }
            },
            segments: [[A, B], [B, C], [C, A], [O, C]],
            rightAngles: [{ vertex: C, p1: A, p2: B }],
            angles: [
              { vertex: A, p1: B, p2: C, label: `${angA}°`, radius: 22 },
              { vertex: O, p1: B, p2: C, label: 'x°', radius: 18 }
            ],
            pointDots: [O],
            pointLabels: [
              { point: A, dx: 4, dy: -12 },
              { point: B, dx: -12, dy: 6 },
              { point: C, dx: 12, dy: 6 },
              { point: O, dx: -10, dy: -8 }
            ],
            shade: false
          }
        };
        const question = `다음 그림에서 점 ${H.m(O, '이가')} $\\angle ${C}=90^{\\circ}$인 직각삼각형 $${A}${B}${C}$의 외심이고 $\\angle ${A}=${angA}^{\\circ}$, $\\angle ${B}${O}${C}=x^{\\circ}$일 때, $x$의 값을 구하세요.`;
        const solution = `점 ${H.m(O, '이가')} 외심이므로 $\\overline{${O}${A}}=\\overline{${O}${C}}$에서 $\\angle ${O}${C}${A}=\\angle ${A}=${angA}^{\\circ}$이다. $\\triangle ${O}${A}${C}$의 외각의 성질에 의하여 $x=${angA}+${angA}=${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      }

      if (mode === 2) {
        const angB = R.int(21, 43);
        const ext = 2 * angB;
        const rad = angB * Math.PI / 180;
        const ax = 12 * Math.cos(rad) * Math.cos(rad);
        const ay = 12 * Math.cos(rad) * Math.sin(rad);
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              [B]: { type: 'origin', x: 0, y: 0 },
              [C]: { type: 'origin', x: 12, y: 0 },
              [A]: { type: 'origin', x: ax, y: ay },
              [O]: { type: 'mid', p1: B, p2: C }
            },
            segments: [[A, B], [B, C], [C, A], [A, O]],
            rightAngles: [{ vertex: A, p1: B, p2: C }],
            angles: [
              { vertex: B, p1: C, p2: A, label: 'x°', radius: 24 },
              { vertex: O, p1: C, p2: A, label: `${ext}°`, radius: 18 }
            ],
            pointDots: [O],
            pointLabels: [
              { point: A, dx: 0, dy: -12 },
              { point: B, dx: -12, dy: 6 },
              { point: C, dx: 12, dy: 6 },
              { point: O, dx: 0, dy: 14 }
            ],
            shade: false
          }
        };
        const question = `다음 그림에서 점 ${H.m(O, '이가')} $\\angle ${A}=90^{\\circ}$인 직각삼각형 $${A}${B}${C}$의 외심이고 $\\angle ${A}${O}${C}=${ext}^{\\circ}$, $\\angle ${B}=x^{\\circ}$일 때, $x$의 값을 구하세요.`;
        const solution = `점 ${H.m(O, '이가')} 외심이므로 $\\overline{${O}${A}}=\\overline{${O}${B}}$에서 $\\angle ${O}${A}${B}=\\angle ${B}=x^{\\circ}$이다. $\\triangle ${O}${A}${B}$의 외각의 성질에 의하여 $x+x=${ext}$이므로 $x=${angB}$이다.`;
        return { question, figure, answer: angB, solution };
      }

      const angA = R.int(46, 68);
      const bmc = 2 * angA;
      const figure = {
        tool: 'drawGeometryP36A',
        input: {
          points: {
            [B]: { type: 'origin', x: 0, y: 0 },
            [C]: { type: 'origin', x: 12, y: 0 },
            [A]: { type: 'origin', x: 0, y: 12 / Math.tan(angA * Math.PI / 180) },
            [O]: { type: 'mid', p1: A, p2: C }
          },
          segments: [[A, B], [B, C], [C, A], [B, O]],
          rightAngles: [{ vertex: B, p1: A, p2: C }],
          ticks: [{ from: A, to: O, count: 1 }, { from: O, to: C, count: 1 }],
          angles: [
            { vertex: O, p1: B, p2: C, label: `${bmc}°`, radius: 18 }
          ],
          pointDots: [O],
          pointLabels: [
            { point: A, dx: -6, dy: -12 },
            { point: B, dx: -12, dy: 6 },
            { point: C, dx: 12, dy: 6 },
            { point: O, dx: 10, dy: -8 }
          ],
          shade: false
        }
      };
      const question = `다음 그림과 같이 $\\angle ${B}=90^{\\circ}$인 직각삼각형 $${A}${B}${C}$에서 점 ${H.m(O, '은는')} 빗변 $\\overline{${A}${C}}$의 중점이다. $\\angle ${B}${O}${C}=${bmc}^{\\circ}$일 때, $\\angle ${A}$의 크기는 몇 도인지 구하세요.`;
      const solution = `점 ${H.m(O, '은는')} 직각삼각형 $${A}${B}${C}$의 외심이므로 $\\overline{${O}${A}}=\\overline{${O}${B}}$이다. $\\triangle ${O}${A}${B}$에서 $\\angle ${O}${A}${B}=\\angle ${O}${B}${A}$이고 $\\angle ${B}${O}${C}=\\angle ${O}${A}${B}+\\angle ${O}${B}${A}=${bmc}^{\\circ}$이므로 $\\angle ${A}=\\frac{1}{2}\\times ${bmc}^{\\circ}=${angA}^{\\circ}$이다.`;
      return { question, figure, answer: angA, solution };
    }
  });


  ;


  T.push({
    id: 'm2triangleb05',
    gen(R) {
      const [A, B, C] = R.pick(VSETS);
      const O = 'O';
      const mode = R.int(0, 3);

      if (mode === 0) {
        const angA = R.int(44, 78);
        const obc = 90 - angA;
        const showCircle = R.int(0, 1) === 0;
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              T: { type: 'triangle', p1: A, p2: B, p3: C, ab: 13, bc: 14, ca: 15 },
              [O]: { type: 'circumcenter', p1: A, p2: B, p3: C }
            },
            circles: showCircle ? [{ center: O, through: A }] : [],
            segments: [[A, B], [B, C], [C, A], [O, B], [O, C]],
            angles: [
              { vertex: A, p1: B, p2: C, label: `${angA}°`, radius: 22 },
              { vertex: B, p1: C, p2: O, label: 'x°', radius: 22 }
            ],
            pointDots: [O],
            pointLabels: [
              { point: A, dx: 0, dy: -12 },
              { point: B, dx: -12, dy: 8 },
              { point: C, dx: 12, dy: 8 },
              { point: O, dx: 0, dy: -10 }
            ],
            shade: false
          }
        };
        const question = `다음 그림에서 점 ${H.m(O, '이가')} $\\triangle ${A}${B}${C}$의 외심이고 $\\angle ${A}=${angA}^{\\circ}$, $\\angle ${O}${B}${C}=x^{\\circ}$일 때, $x$의 값을 구하세요.`;
        const solution = `점 ${H.m(O, '이가')} 외심이므로 $\\angle ${B}${O}${C}=2\\angle ${A}=2\\times ${angA}^{\\circ}=${2 * angA}^{\\circ}$이다. $\\triangle ${O}${B}${C}$에서 $\\overline{${O}${B}}=\\overline{${O}${C}}$이므로 $x=\\frac{1}{2}\\times(180-${2 * angA})=${obc}$이다.`;
        return { question, figure, answer: obc, solution };
      }

      if (mode === 1) {
        const abo = R.int(18, 36);
        const aco = R.int(18, 36);
        const angA = abo + aco;
        const boc = 2 * angA;
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              T: { type: 'triangle', p1: A, p2: B, p3: C, ab: 13, bc: 14, ca: 15 },
              [O]: { type: 'circumcenter', p1: A, p2: B, p3: C }
            },
            segments: [[A, B], [B, C], [C, A], [O, B], [O, C]],
            angles: [
              { vertex: B, p1: O, p2: A, label: `${abo}°`, radius: 22 },
              { vertex: C, p1: A, p2: O, label: `${aco}°`, radius: 22 }
            ],
            pointDots: [O],
            pointLabels: [
              { point: A, dx: 0, dy: -12 },
              { point: B, dx: -12, dy: 8 },
              { point: C, dx: 12, dy: 8 },
              { point: O, dx: 0, dy: -10 }
            ],
            shade: false
          }
        };
        const question = `다음 그림에서 점 ${H.m(O, '은는')} $\\triangle ${A}${B}${C}$의 외심이다. $\\angle ${A}${B}${O}=${abo}^{\\circ}$, $\\angle ${A}${C}${O}=${aco}^{\\circ}$일 때, $\\angle ${B}${O}${C}$의 크기는 몇 도인지 구하세요.`;
        const solution = `점 ${H.m(O, '이가')} 외심이므로 $\\angle ${O}${A}${B}=\\angle ${A}${B}${O}=${abo}^{\\circ}$, $\\angle ${O}${A}${C}=\\angle ${A}${C}${O}=${aco}^{\\circ}$에서 $\\angle ${A}=${abo}^{\\circ}+${aco}^{\\circ}=${angA}^{\\circ}$이다. 따라서 $\\angle ${B}${O}${C}=2\\angle ${A}=2\\times ${angA}^{\\circ}=${boc}^{\\circ}$이다.`;
        return { question, figure, answer: boc, solution };
      }

      if (mode === 2) {
        const abo = R.int(18, 38);
        const aco = R.int(18, 38);
        const angA = abo + aco;
        const figure = {
          tool: 'drawGeometryP36A',
          input: triO(A, B, C, O, 13, 14, 15, {
            angles: [
              { vertex: A, p1: B, p2: C, label: `${angA}°`, radius: 22 },
              { vertex: B, p1: O, p2: A, label: `${abo}°`, radius: 22 },
              { vertex: C, p1: A, p2: O, label: 'x°', radius: 22 }
            ]
          })
        };
        const question = `다음 그림에서 점 ${H.m(O, '이가')} $\\triangle ${A}${B}${C}$의 외심이고 $\\angle ${A}=${angA}^{\\circ}$, $\\angle ${A}${B}${O}=${abo}^{\\circ}$, $\\angle ${A}${C}${O}=x^{\\circ}$일 때, $x$의 값을 구하세요.`;
        const solution = `점 ${H.m(O, '이가')} 외심이므로 $\\angle ${O}${A}${B}=\\angle ${A}${B}${O}=${abo}^{\\circ}$이고 $\\angle ${O}${A}${C}=\\angle ${A}-\\angle ${O}${A}${B}=${angA}^{\\circ}-${abo}^{\\circ}=${aco}^{\\circ}$이다. $\\overline{${O}${A}}=\\overline{${O}${C}}$이므로 $x=${aco}$이다.`;
        return { question, figure, answer: aco, solution };
      }

      const abo = R.int(18, 38);
      const aco = R.int(18, 38);
      const aoc = 2 * (90 - aco);
      const figure = {
        tool: 'drawGeometryP36A',
        input: triO(A, B, C, O, 13, 14, 15, {
          angles: [
            { vertex: O, p1: A, p2: B, label: `${2 * (90 - abo)}°`, radius: 18 },
            { vertex: C, p1: A, p2: O, label: `${aco}°`, radius: 22 },
            { vertex: B, p1: C, p2: O, label: 'x°', radius: 22 }
          ]
        })
      };
      const aob = 2 * (90 - abo);
      const angC = 90 - abo;
      const ans = angC - aco;
      const question = `다음 그림에서 점 ${H.m(O, '이가')} $\\triangle ${A}${B}${C}$의 외심이고 $\\angle ${A}${O}${B}=${aob}^{\\circ}$, $\\angle ${A}${C}${O}=${aco}^{\\circ}$, $\\angle ${O}${B}${C}=x^{\\circ}$일 때, $x$의 값을 구하세요.`;
      const solution = `점 ${H.m(O, '이가')} 외심이므로 $\\angle ${C}=\\frac{1}{2}\\angle ${A}${O}${B}=\\frac{1}{2}\\times ${aob}^{\\circ}=${angC}^{\\circ}$이다. $\\overline{${O}${B}}=\\overline{${O}${C}}$에서 $\\angle ${O}${B}${C}=\\angle ${O}${C}${B}=\\angle ${C}-\\angle ${A}${C}${O}$이므로 $x=${angC}-${aco}=${ans}$이다.`;
      return { question, figure, answer: ans, solution };
    }
  });


  ;


  T.push({
    id: 'm2triangleb07',
    gen(R) {
      const [A, B, C] = R.pick(VSETS);
      const I = 'I';
      const x = R.int(20, 38);
      const y = R.int(18, 36);
      const z = 90 - x - y;
      const mode = R.int(0, 2);

      if (mode === 0) {
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              T: { type: 'triangle', p1: A, p2: B, p3: C, ab: 13, bc: 14, ca: 15 },
              [I]: { type: 'incenter', p1: A, p2: B, p3: C }
            },
            segments: [[A, B], [B, C], [C, A], [I, A], [I, B], [I, C]],
            angles: [
              { vertex: A, p1: B, p2: I, label: `${x}°`, radius: 24 },
              { vertex: B, p1: C, p2: I, label: `${y}°`, radius: 24 },
              { vertex: C, p1: I, p2: A, label: 'x°', radius: 24 }
            ],
            pointDots: [I],
            pointLabels: [
              { point: A, dx: 0, dy: -12 },
              { point: B, dx: -12, dy: 8 },
              { point: C, dx: 12, dy: 8 },
              { point: I, dx: 0, dy: 14 }
            ],
            shade: false
          }
        };
        const question = `다음 그림에서 점 ${H.m(I, '이가')} $\\triangle ${A}${B}${C}$의 내심이고 $\\angle ${I}${A}${B}=${x}^{\\circ}$, $\\angle ${I}${B}${C}=${y}^{\\circ}$, $\\angle ${I}${C}${A}=x^{\\circ}$일 때, $x$의 값을 구하세요.`;
        const solution = `점 ${H.m(I, '이가')} $\\triangle ${A}${B}${C}$의 내심이므로 $\\angle ${I}${A}${B}+\\angle ${I}${B}${C}+\\angle ${I}${C}${A}=90^{\\circ}$이다. 따라서 $x=90-(${x}+${y})=${z}$이다.`;
        return { question, figure, answer: z, solution };
      }

      if (mode === 1) {
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              T: { type: 'triangle', p1: A, p2: B, p3: C, ab: 13, bc: 14, ca: 15 },
              [I]: { type: 'incenter', p1: A, p2: B, p3: C }
            },
            segments: [[A, B], [B, C], [C, A], [I, A], [I, C]],
            angles: [
              { vertex: A, p1: B, p2: I, label: `${x}°`, radius: 24 },
              { vertex: B, p1: C, p2: A, label: `${2 * y}°`, radius: 22 },
              { vertex: C, p1: I, p2: B, label: 'x°', radius: 24 }
            ],
            pointDots: [I],
            pointLabels: [
              { point: A, dx: 0, dy: -12 },
              { point: B, dx: -12, dy: 8 },
              { point: C, dx: 12, dy: 8 },
              { point: I, dx: 0, dy: 14 }
            ],
            shade: false
          }
        };
        const question = `다음 그림에서 점 ${H.m(I, '은는')} $\\triangle ${A}${B}${C}$의 내심이고 $\\angle ${B}${A}${I}=${x}^{\\circ}$, $\\angle ${B}=${2 * y}^{\\circ}$, $\\angle ${B}${C}${I}=x^{\\circ}$일 때, $x$의 값을 구하세요.`;
        const solution = `점 ${H.m(I, '이가')} 내심이므로 $\\angle ${I}${B}${C}=\\frac{1}{2}\\angle ${B}=\\frac{1}{2}\\times ${2 * y}^{\\circ}=${y}^{\\circ}$이고 $\\angle ${B}${A}${I}+\\angle ${I}${B}${C}+\\angle ${B}${C}${I}=90^{\\circ}$이다. 따라서 $x=90-(${x}+${y})=${z}$이다.`;
        return { question, figure, answer: z, solution };
      }

      const figure = {
        tool: 'drawGeometryP36A',
        input: {
          points: {
            T: { type: 'triangle', p1: A, p2: B, p3: C, ab: 13, bc: 14, ca: 15 },
            [I]: { type: 'incenter', p1: A, p2: B, p3: C }
          },
          segments: [[A, B], [B, C], [C, A], [I, B], [I, C]],
          angles: [
            { vertex: A, p1: B, p2: C, label: `${2 * x}°`, radius: 22 },
            { vertex: B, p1: C, p2: I, label: `${y}°`, radius: 24 },
            { vertex: C, p1: I, p2: B, label: 'x°', radius: 24 }
          ],
          pointDots: [I],
          pointLabels: [
            { point: A, dx: 0, dy: -12 },
            { point: B, dx: -12, dy: 8 },
            { point: C, dx: 12, dy: 8 },
            { point: I, dx: 0, dy: -10 }
          ],
          shade: false
        }
      };
      const question = `다음 그림에서 점 ${H.m(I, '이가')} $\\triangle ${A}${B}${C}$의 내심이고 $\\angle ${A}=${2 * x}^{\\circ}$, $\\angle ${I}${B}${C}=${y}^{\\circ}$, $\\angle ${I}${C}${B}=x^{\\circ}$일 때, $x$의 값을 구하세요.`;
      const solution = `점 ${H.m(I, '이가')} 내심이므로 $\\frac{1}{2}\\angle ${A}+\\angle ${I}${B}${C}+\\angle ${I}${C}${B}=90^{\\circ}$에서 ${x}+${y}+x=90$이다. 따라서 $x=${z}$이다.`;
      return { question, figure, answer: z, solution };
    }
  });


  T.push({
    id: 'm2triangleb08',
    gen(R) {
      const [A, B, C] = R.pick(VSETS);
      const I = 'I';
      const mode = R.int(0, 3);

      if (mode === 0) {
        const ibc = R.int(18, 36);
        const icb = R.int(18, 36);
        const angA = 180 - 2 * (ibc + icb);
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              T: { type: 'triangle', p1: A, p2: B, p3: C, ab: 13, bc: 14, ca: 15 },
              [I]: { type: 'incenter', p1: A, p2: B, p3: C }
            },
            segments: [[A, B], [B, C], [C, A], [I, B], [I, C]],
            angles: [
              { vertex: B, p1: C, p2: I, label: `${ibc}°`, radius: 24 },
              { vertex: C, p1: A, p2: I, label: `${icb}°`, radius: 22 }
            ],
            pointDots: [I],
            pointLabels: [
              { point: A, dx: 0, dy: -12 },
              { point: B, dx: -12, dy: 8 },
              { point: C, dx: 12, dy: 8 },
              { point: I, dx: 0, dy: -10 }
            ],
            shade: false
          }
        };
        const question = `다음 그림에서 점 ${H.m(I, '은는')} $\\triangle ${A}${B}${C}$의 내심이다. $\\angle ${I}${B}${C}=${ibc}^{\\circ}$, $\\angle ${A}${C}${I}=${icb}^{\\circ}$일 때, $\\angle ${A}$의 크기는 몇 도인지 구하세요.`;
        const solution = `점 ${H.m(I, '이가')} 내심이므로 $\\angle ${B}=2\\angle ${I}${B}${C}=${2 * ibc}^{\\circ}$, $\\angle ${C}=2\\angle ${A}${C}${I}=${2 * icb}^{\\circ}$이다. 따라서 $\\angle ${A}=180^{\\circ}-(${2 * ibc}^{\\circ}+${2 * icb}^{\\circ})=${angA}^{\\circ}$이다.`;
        return { question, figure, answer: angA, solution };
      }

      if (mode === 1) {
        const halfA = R.int(18, 42);
        const angA = 2 * halfA;
        const bic = 90 + halfA;
        const givenHalf = R.int(0, 1) === 0;
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              T: { type: 'triangle', p1: A, p2: B, p3: C, ab: 13, bc: 14, ca: 15 },
              [I]: { type: 'incenter', p1: A, p2: B, p3: C }
            },
            segments: givenHalf
              ? [[A, B], [B, C], [C, A], [I, A], [I, B], [I, C]]
              : [[A, B], [B, C], [C, A], [I, B], [I, C]],
            angles: [
              givenHalf
                ? { vertex: A, p1: I, p2: C, label: `${halfA}°`, radius: 24 }
                : { vertex: A, p1: B, p2: C, label: `${angA}°`, radius: 22 },
              { vertex: I, p1: B, p2: C, label: 'x°', radius: 18 }
            ],
            pointDots: [I],
            pointLabels: [
              { point: A, dx: 0, dy: -12 },
              { point: B, dx: -12, dy: 8 },
              { point: C, dx: 12, dy: 8 },
              { point: I, dx: 0, dy: -10 }
            ],
            shade: false
          }
        };
        const question = givenHalf
          ? `다음 그림에서 점 ${H.m(I, '이가')} $\\triangle ${A}${B}${C}$의 내심이고 $\\angle ${I}${A}${C}=${halfA}^{\\circ}$, $\\angle ${B}${I}${C}=x^{\\circ}$일 때, $x$의 값을 구하세요.`
          : `다음 그림에서 점 ${H.m(I, '이가')} $\\triangle ${A}${B}${C}$의 내심이고 $\\angle ${A}=${angA}^{\\circ}$, $\\angle ${B}${I}${C}=x^{\\circ}$일 때, $x$의 값을 구하세요.`;
        const solution = `점 ${H.m(I, '이가')} $\\triangle ${A}${B}${C}$의 내심이므로 $\\angle ${B}${I}${C}=90^{\\circ}+\\frac{1}{2}\\angle ${A}=90^{\\circ}+${halfA}^{\\circ}=${bic}^{\\circ}$이다. 따라서 $x=${bic}$이다.`;
        return { question, figure, answer: bic, solution };
      }

      if (mode === 2) {
        const halfA = R.int(18, 42);
        const angA = 2 * halfA;
        const bic = 90 + halfA;
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              T: { type: 'triangle', p1: A, p2: B, p3: C, ab: 13, bc: 14, ca: 15 },
              [I]: { type: 'incenter', p1: A, p2: B, p3: C }
            },
            segments: [[A, B], [B, C], [C, A], [I, B], [I, C]],
            angles: [
              { vertex: I, p1: B, p2: C, label: `${bic}°`, radius: 18 },
              { vertex: A, p1: B, p2: C, label: 'x°', radius: 22 }
            ],
            pointDots: [I],
            pointLabels: [
              { point: A, dx: 0, dy: -12 },
              { point: B, dx: -12, dy: 8 },
              { point: C, dx: 12, dy: 8 },
              { point: I, dx: 0, dy: -10 }
            ],
            shade: false
          }
        };
        const question = `다음 그림에서 점 ${H.m(I, '이가')} $\\triangle ${A}${B}${C}$의 내심이고 $\\angle ${B}${I}${C}=${bic}^{\\circ}$, $\\angle ${A}=x^{\\circ}$일 때, $x$의 값을 구하세요.`;
        const solution = `점 ${H.m(I, '이가')} 내심이므로 $\\angle ${B}${I}${C}=90^{\\circ}+\\frac{1}{2}\\angle ${A}$에서 ${bic}=90+\\frac{1}{2}x$이다. 따라서 $x=2\\times(${bic}-90)=${angA}$이다.`;
        return { question, figure, answer: angA, solution };
      }

      const halfB = R.int(20, 38);
      const aic = 90 + halfB;
      const figure = {
        tool: 'drawGeometryP36A',
        input: {
          points: {
            T: { type: 'triangle', p1: A, p2: B, p3: C, ab: 13, bc: 14, ca: 15 },
            [I]: { type: 'incenter', p1: A, p2: B, p3: C }
          },
          segments: [[A, B], [B, C], [C, A], [I, A], [I, B], [I, C]],
          angles: [
            { vertex: B, p1: C, p2: I, label: `${halfB}°`, radius: 24 },
            { vertex: I, p1: C, p2: A, label: 'x°', radius: 18 }
          ],
          pointDots: [I],
          pointLabels: [
            { point: A, dx: 0, dy: -12 },
            { point: B, dx: -12, dy: 8 },
            { point: C, dx: 12, dy: 8 },
            { point: I, dx: -8, dy: 10 }
          ],
          shade: false
        }
      };
      const question = `다음 그림에서 점 ${H.m(I, '이가')} $\\triangle ${A}${B}${C}$의 내심이고 $\\angle ${I}${B}${C}=${halfB}^{\\circ}$, $\\angle ${A}${I}${C}=x^{\\circ}$일 때, $x$의 값을 구하세요.`;
      const solution = `점 ${H.m(I, '이가')} 내심이므로 $\\angle ${B}=2\\angle ${I}${B}${C}=${2 * halfB}^{\\circ}$이고 $\\angle ${A}${I}${C}=90^{\\circ}+\\frac{1}{2}\\angle ${B}=90^{\\circ}+${halfB}^{\\circ}=${aic}^{\\circ}$이다. 따라서 $x=${aic}$이다.`;
      return { question, figure, answer: aic, solution };
    }
  });


  T.push({
    id: 'm2triangleb09',
    gen(R) {
      const idx = R.int(0, 3);
      const [A, B, C] = VSETS[idx];
      const [D, E, F] = FSETS[(idx + 1) % 4];
      const I = 'I';
      const mode = R.int(0, 3);

      ;
      const rightPyths = [
        [3, 4, 5, 1],
        [5, 12, 13, 2],
        [8, 15, 17, 3],
        [7, 24, 25, 3],
        [9, 12, 15, 3]
      ];

      if (mode === 0) {
        const base = R.pick([
          [10, 21, 17, 7, 2, 84],
          [9, 15, 12, 3, 1, 54],
          [13, 21, 20, 14, 3, 126],
          [13, 14, 15, 4, 1, 84]
        ]);
        const k = R.int(1, 3);
        const ab = base[0] * k, bc = base[1] * k, ca = base[2] * k;
        const area = base[5] * k * k;
        const rNum = base[3] * k, rDen = base[4];
        if (rDen !== 1) {

          const ab2 = ab * 2, bc2 = bc * 2, ca2 = ca * 2, area2 = area * 4, rInt = rNum * 2 / rDen;
          const figure = {
            tool: 'drawGeometryP36A',
            input: {
              points: {
                T: { type: 'triangle', p1: A, p2: B, p3: C, ab: 13, bc: 14, ca: 15 },
                [I]: { type: 'incenter', p1: A, p2: B, p3: C },
                [E]: { type: 'perpFoot', from: I, to: [B, C] }
              },
              circles: [{ center: I, radiusTo: [B, C] }],
              segments: [[A, B], [B, C], [C, A], [I, A], [I, B], [I, C], [I, E]],
              rightAngles: [{ vertex: E, p1: B, p2: I }],
              dims: [
                { from: A, to: B, label: `${ab2} cm`, side: 'left', bulge: 18 },
                { from: B, to: C, label: `${bc2} cm`, side: 'bottom', bulge: 18 },
                { from: A, to: C, label: `${ca2} cm`, side: 'right', bulge: 18 }
              ],
              pointDots: [I],
              pointLabels: [
                { point: A, dx: 0, dy: -12 },
                { point: B, dx: -12, dy: 8 },
                { point: C, dx: 12, dy: 8 },
                { point: I, dx: 0, dy: -10 }
              ],
              shade: false
            }
          };
          const question = `다음 그림과 같이 세 변의 길이가 $\\overline{${A}${B}}=${ab2}$ cm, $\\overline{${B}${C}}=${bc2}$ cm, $\\overline{${C}${A}}=${ca2}$ cm인 $\\triangle ${A}${B}${C}$의 넓이가 $${area2}\\text{ cm}^{2}$일 때, 내접원 $${I}$의 반지름의 길이는 몇 cm인지 구하세요.`;
          const solution = `내접원의 반지름의 길이를 $r$ cm라 하면 $\\triangle ${A}${B}${C}=\\frac{1}{2}r(${ab2}+${bc2}+${ca2})=${area2}$이므로 $\\frac{1}{2}\\times ${ab2 + bc2 + ca2}r=${area2}$에서 $r=${rInt}$이다.`;
          return { question, figure, answer: rInt, solution };
        }
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              T: { type: 'triangle', p1: A, p2: B, p3: C, ab: 13, bc: 14, ca: 15 },
              [I]: { type: 'incenter', p1: A, p2: B, p3: C },
              [E]: { type: 'perpFoot', from: I, to: [B, C] }
            },
            circles: [{ center: I, radiusTo: [B, C] }],
            segments: [[A, B], [B, C], [C, A], [I, A], [I, B], [I, C], [I, E]],
            rightAngles: [{ vertex: E, p1: B, p2: I }],
            dims: [
              { from: A, to: B, label: `${ab} cm`, side: 'left', bulge: 18 },
              { from: B, to: C, label: `${bc} cm`, side: 'bottom', bulge: 18 },
              { from: A, to: C, label: `${ca} cm`, side: 'right', bulge: 18 }
            ],
            pointDots: [I],
            pointLabels: [
              { point: A, dx: 0, dy: -12 },
              { point: B, dx: -12, dy: 8 },
              { point: C, dx: 12, dy: 8 },
              { point: I, dx: 0, dy: -10 }
            ],
            shade: false
          }
        };
        const question = `다음 그림과 같이 세 변의 길이가 $\\overline{${A}${B}}=${ab}$ cm, $\\overline{${B}${C}}=${bc}$ cm, $\\overline{${C}${A}}=${ca}$ cm인 $\\triangle ${A}${B}${C}$의 넓이가 $${area}\\text{ cm}^{2}$일 때, 내접원 $${I}$의 반지름의 길이는 몇 cm인지 구하세요.`;
        const solution = `내접원의 반지름의 길이를 $r$ cm라 하면 $\\triangle ${A}${B}${C}=\\frac{1}{2}r(${ab}+${bc}+${ca})=${area}$이므로 $\\frac{1}{2}\\times ${ab + bc + ca}r=${area}$에서 $r=${rNum}$이다.`;
        return { question, figure, answer: rNum, solution };
      }

      if (mode === 1) {
        const [p1, p2, p3, r0] = R.pick(rightPyths);
        const k = R.int(1, 4);
        const ac = p1 * k, bc = p2 * k, ab = p3 * k, r = r0 * k;
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              [B]: { type: 'origin', x: 0, y: 0 },
              [C]: { type: 'origin', x: 12, y: 0 },
              [A]: { type: 'origin', x: 12, y: 9 },
              [I]: { type: 'incenter', p1: A, p2: B, p3: C },
              [D]: { type: 'perpFoot', from: I, to: [B, C] },
              [E]: { type: 'perpFoot', from: I, to: [A, C] },
              [F]: { type: 'perpFoot', from: I, to: [A, B] }
            },
            circles: [{ center: I, radiusTo: [B, C] }],
            segments: [[A, B], [B, C], [C, A], [I, D], [I, E]],
            rightAngles: [
              { vertex: C, p1: A, p2: B },
              { vertex: D, p1: B, p2: I },
              { vertex: E, p1: A, p2: I }
            ],
            dims: [
              { from: A, to: B, label: `${ab} cm`, side: 'left', bulge: 20 },
              { from: B, to: C, label: `${bc} cm`, side: 'bottom', bulge: 18 },
              { from: A, to: C, label: `${ac} cm`, side: 'right', bulge: 18 }
            ],
            pointDots: [I],
            pointLabels: [
              { point: A, dx: 4, dy: -12 },
              { point: B, dx: -12, dy: 6 },
              { point: C, dx: 12, dy: 6 },
              { point: D, dx: 0, dy: 14 },
              { point: E, dx: 12, dy: 0 },
              { point: F, dx: -10, dy: -8 },
              { point: I, dx: -10, dy: -6 }
            ],
            shade: false
          }
        };
        const question = `다음 그림과 같이 $\\angle ${C}=90^{\\circ}$인 직각삼각형 $${A}${B}${C}$에서 점 ${H.m(I, '은는')} 내심이고 세 점 $${D}$, $${E}$, ${H.m(F, '은는')} 내접원과 세 변의 접점이다. $\\overline{${A}${B}}=${ab}$ cm, $\\overline{${B}${C}}=${bc}$ cm, $\\overline{${A}${C}}=${ac}$ cm일 때, 내접원의 반지름의 길이는 몇 cm인지 구하세요.`;
        const solution = `내접원의 반지름의 길이를 $r$ cm라 하면 $\\triangle ${A}${B}${C}=\\frac{1}{2}\\times ${bc}\\times ${ac}=\\frac{1}{2}r(${ab}+${bc}+${ac})$이므로 ${bc * ac}=${ab + bc + ca_val(ab, bc, ac)}r$에서 $r=${r}$이다.`.replace(String(ab + bc + ca_val(ab, bc, ac)), String(ab + bc + ac));
        return { question, figure, answer: r, solution };
      }

      if (mode === 2) {
        const r = R.int(2, 6);
        const ab = R.int(7, 15);
        const bc = R.int(9, 17);
        const ca = R.int(Math.abs(ab - bc) + 3, ab + bc - 3);
        const perim = (ab + bc + ca) % 2 === 1 ? ca + 1 : ca;
        const caFixed = (ab + bc + ca) % 2 === 1 ? ca + 1 : ca;
        const area = r * (ab + bc + caFixed) / 2;
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              T: { type: 'triangle', p1: A, p2: B, p3: C, ab: 13, bc: 14, ca: 15 },
              [I]: { type: 'incenter', p1: A, p2: B, p3: C },
              [E]: { type: 'perpFoot', from: I, to: [B, C] }
            },
            circles: [{ center: I, radiusTo: [B, C] }],
            shades: [{ points: [A, B, C] }],
            segments: [[A, B], [B, C], [C, A], [I, E]],
            rightAngles: [{ vertex: E, p1: B, p2: I }],
            dims: [
              { from: A, to: B, label: `${ab} cm`, side: 'left', bulge: 18 },
              { from: B, to: C, label: `${bc} cm`, side: 'bottom', bulge: 18 },
              { from: A, to: C, label: `${caFixed} cm`, side: 'right', bulge: 18 },
              { from: I, to: E, label: `${r} cm`, bulge: 10 }
            ],
            pointDots: [I],
            pointLabels: [
              { point: A, dx: 0, dy: -12 },
              { point: B, dx: -12, dy: 8 },
              { point: C, dx: 12, dy: 8 },
              { point: I, dx: 0, dy: -10 }
            ]
          }
        };
        const question = `다음 그림에서 점 ${H.m(I, '은는')} $\\triangle ${A}${B}${C}$의 내심이고 내접원의 반지름의 길이는 $${r}$ cm이다. $\\overline{${A}${B}}=${ab}$ cm, $\\overline{${B}${C}}=${bc}$ cm, $\\overline{${C}${A}}=${caFixed}$ cm일 때, $\\triangle ${A}${B}${C}$의 넓이는 몇 $\\text{cm}^{2}$인지 구하세요.`;
        const solution = `$\\triangle ${A}${B}${C}$의 넓이는 $\\frac{1}{2}\\times ${r}\\times(${ab}+${bc}+${caFixed})=${area}(\\text{cm}^{2})$이다.`;
        return { question, figure, answer: area, solution };
      }

      const [p1, p2, p3, r0] = R.pick(rightPyths);
      const k = R.int(1, 3) * 2;
      const ac = p1 * k, bc = p2 * k, ab = p3 * k, r = r0 * k;
      const subIdx = R.int(0, 2);
      const subSides = [ab, bc, ac];
      const subNames = [`\\triangle ${I}${A}${B}`, `\\triangle ${I}${B}${C}`, `\\triangle ${I}${C}${A}`];
      const shadePts = [[I, A, B], [I, B, C], [I, C, A]][subIdx];
      const ans = r * subSides[subIdx] / 2;
      const figure = {
        tool: 'drawGeometryP36A',
        input: {
          points: {
            [B]: { type: 'origin', x: 0, y: 0 },
            [C]: { type: 'origin', x: 12, y: 0 },
            [A]: { type: 'origin', x: 12, y: 8 },
            [I]: { type: 'incenter', p1: A, p2: B, p3: C }
          },
          circles: [{ center: I, radiusTo: [B, C] }],
          shades: [{ points: shadePts }],
          segments: [[A, B], [B, C], [C, A], [I, A], [I, B], [I, C]],
          rightAngles: [{ vertex: C, p1: A, p2: B }],
          dims: [
            { from: A, to: B, label: `${ab} cm`, side: 'left', bulge: 20 },
            { from: B, to: C, label: `${bc} cm`, side: 'bottom', bulge: 18 },
            { from: A, to: C, label: `${ac} cm`, side: 'right', bulge: 18 }
          ],
          pointDots: [I],
          pointLabels: [
            { point: A, dx: 4, dy: -12 },
            { point: B, dx: -12, dy: 6 },
            { point: C, dx: 12, dy: 6 },
            { point: I, dx: -8, dy: -10 }
          ]
        }
      };
      const question = `다음 그림과 같이 $\\angle ${C}=90^{\\circ}$인 직각삼각형 $${A}${B}${C}$에서 점 ${H.m(I, '이가')} 내심이고 $\\overline{${A}${B}}=${ab}$ cm, $\\overline{${B}${C}}=${bc}$ cm, $\\overline{${A}${C}}=${ac}$ cm일 때, 색칠한 ${subNames[subIdx]}의 넓이는 몇 $\\text{cm}^{2}$인지 구하세요.`;
      const solution = `내접원의 반지름의 길이를 $r$ cm라 하면 $\\frac{1}{2}\\times ${bc}\\times ${ac}=\\frac{1}{2}r(${ab}+${bc}+${ac})$에서 $r=${r}$이다. 따라서 ${subNames[subIdx]}$=\\frac{1}{2}\\times ${subSides[subIdx]}\\times ${r}=${ans}(\\text{cm}^{2})$이다.`;
      return { question, figure, answer: ans, solution };
    }
  });

  function ca_val(a, b, c) { return c; }


  T.push({
    id: 'm2triangleb10',
    gen(R) {
      const idx = R.int(0, 3);
      const [A, B, C] = VSETS[idx];
      const [D, E, F] = FSETS[(idx + 1) % 4];
      const I = 'I';
      const x = R.int(3, 10);
      const y = R.int(3, 10);
      const z = R.int(3, 10);
      const ab = x + y, bc = y + z, ca = z + x;
      const mode = R.int(0, 2);

      if (mode === 0) {
        const askBC = R.int(0, 1) === 0;
        const ans = askBC ? bc : ab;
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              T: { type: 'triangle', p1: A, p2: B, p3: C, ab: 13, bc: 14, ca: 15 },
              [I]: { type: 'incenter', p1: A, p2: B, p3: C },
              [D]: { type: 'perpFoot', from: I, to: [A, B] },
              [E]: { type: 'perpFoot', from: I, to: [B, C] },
              [F]: { type: 'perpFoot', from: I, to: [C, A] }
            },
            circles: [{ center: I, radiusTo: [B, C] }],
            segments: [[A, B], [B, C], [C, A]],
            dims: askBC
              ? [
                  { from: A, to: B, label: `${ab} cm`, side: 'left', bulge: 22 },
                  { from: A, to: F, label: `${x} cm`, side: 'right', bulge: 14 },
                  { from: A, to: C, label: `${ca} cm`, side: 'right', bulge: 26 }
                ]
              : [
                  { from: B, to: C, label: `${bc} cm`, side: 'bottom', bulge: 22 },
                  { from: F, to: C, label: `${z} cm`, side: 'right', bulge: 14 },
                  { from: A, to: C, label: `${ca} cm`, side: 'right', bulge: 26 }
                ],
            pointDots: [I],
            pointLabels: [
              { point: A, dx: 0, dy: -12 },
              { point: B, dx: -12, dy: 8 },
              { point: C, dx: 12, dy: 8 },
              { point: D, dx: -12, dy: -4 },
              { point: E, dx: 0, dy: 14 },
              { point: F, dx: 12, dy: -4 },
              { point: I, dx: 0, dy: 12 }
            ],
            shade: false
          }
        };
        const question = askBC
          ? `다음 그림에서 점 ${H.m(I, '은는')} $\\triangle ${A}${B}${C}$의 내심이고 세 점 $${D}$, $${E}$, ${H.m(F, '은는')} 각각 변 $\\overline{${A}${B}}$, $\\overline{${B}${C}}$, $\\overline{${C}${A}}$와 내접원의 접점이다. $\\overline{${A}${B}}=${ab}$ cm, $\\overline{${A}${F}}=${x}$ cm, $\\overline{${A}${C}}=${ca}$ cm일 때, $\\overline{${B}${C}}$의 길이는 몇 cm인지 구하세요.`
          : `다음 그림에서 점 ${H.m(I, '은는')} $\\triangle ${A}${B}${C}$의 내심이고 세 점 $${D}$, $${E}$, ${H.m(F, '은는')} 각각 변 $\\overline{${A}${B}}$, $\\overline{${B}${C}}$, $\\overline{${C}${A}}$와 내접원의 접점이다. $\\overline{${B}${C}}=${bc}$ cm, $\\overline{${F}${C}}=${z}$ cm, $\\overline{${A}${C}}=${ca}$ cm일 때, $\\overline{${A}${B}}$의 길이는 몇 cm인지 구하세요.`;
        const solution = askBC
          ? `$\\overline{${A}${D}}=\\overline{${A}${F}}=${x}$ cm이므로 $\\overline{${B}${E}}=\\overline{${B}${D}}=${ab}-${x}=${y}$(cm)이고, $\\overline{${C}${E}}=\\overline{${C}${F}}=${ca}-${x}=${z}$(cm)이다. 따라서 $\\overline{${B}${C}}=${y}+${z}=${bc}$(cm)이다.`
          : `$\\overline{${C}${E}}=\\overline{${C}${F}}=${z}$ cm이므로 $\\overline{${B}${D}}=\\overline{${B}${E}}=${bc}-${z}=${y}$(cm)이고, $\\overline{${A}${D}}=\\overline{${A}${F}}=${ca}-${z}=${x}$(cm)이다. 따라서 $\\overline{${A}${B}}=${x}+${y}=${ab}$(cm)이다.`;
        return { question, figure, answer: ans, solution };
      }

      if (mode === 1) {
        const which = R.int(0, 2);
        const segName = [`\\overline{${A}${D}}`, `\\overline{${B}${E}}`, `\\overline{${C}${E}}`][which];
        const ans = [x, y, z][which];
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              T: { type: 'triangle', p1: A, p2: B, p3: C, ab: 13, bc: 14, ca: 15 },
              [I]: { type: 'incenter', p1: A, p2: B, p3: C },
              [D]: { type: 'perpFoot', from: I, to: [A, B] },
              [E]: { type: 'perpFoot', from: I, to: [B, C] },
              [F]: { type: 'perpFoot', from: I, to: [C, A] }
            },
            circles: [{ center: I, radiusTo: [B, C] }],
            segments: [[A, B], [B, C], [C, A]],
            dims: [
              { from: A, to: B, label: `${ab} cm`, side: 'left', bulge: 20 },
              { from: B, to: C, label: `${bc} cm`, side: 'bottom', bulge: 20 },
              { from: A, to: C, label: `${ca} cm`, side: 'right', bulge: 20 }
            ],
            pointDots: [I],
            pointLabels: [
              { point: A, dx: 0, dy: -12 },
              { point: B, dx: -12, dy: 8 },
              { point: C, dx: 12, dy: 8 },
              { point: D, dx: -12, dy: -4 },
              { point: E, dx: 0, dy: 14 },
              { point: F, dx: 12, dy: -4 },
              { point: I, dx: 0, dy: 12 }
            ],
            shade: false
          }
        };
        const question = `다음 그림에서 점 ${H.m(I, '은는')} $\\triangle ${A}${B}${C}$의 내심이고 세 점 $${D}$, $${E}$, ${H.m(F, '은는')} 각각 내접원과 세 변 $\\overline{${A}${B}}$, $\\overline{${B}${C}}$, $\\overline{${C}${A}}$의 접점이다. $\\overline{${A}${B}}=${ab}$ cm, $\\overline{${B}${C}}=${bc}$ cm, $\\overline{${C}${A}}=${ca}$ cm일 때, ${segName}의 길이는 몇 cm인지 구하세요.`;
        const solution = `${segName}$=x$ cm라 하면 원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 세 변의 길이의 합에서 $2x=${ab}+${bc}+${ca}-2\\times ${[bc, ca, ab][which]}$이다. 따라서 $x=${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      }

      const figure = {
        tool: 'drawGeometryP36A',
        input: {
          points: {
            T: { type: 'triangle', p1: A, p2: B, p3: C, ab: 13, bc: 14, ca: 15 },
            [I]: { type: 'incenter', p1: A, p2: B, p3: C },
            [D]: { type: 'perpFoot', from: I, to: [A, B] },
            [E]: { type: 'perpFoot', from: I, to: [B, C] },
            [F]: { type: 'perpFoot', from: I, to: [C, A] }
          },
          circles: [{ center: I, radiusTo: [B, C] }],
          segments: [[A, B], [B, C], [C, A]],
          dims: [
            { from: A, to: D, label: 'x cm', side: 'left', bulge: 14 },
            { from: A, to: B, label: `${ab} cm`, side: 'left', bulge: 24 },
            { from: B, to: C, label: `${bc} cm`, side: 'bottom', bulge: 20 },
            { from: A, to: C, label: `${ca} cm`, side: 'right', bulge: 20 }
          ],
          pointDots: [I],
          pointLabels: [
            { point: A, dx: 0, dy: -12 },
            { point: B, dx: -12, dy: 8 },
            { point: C, dx: 12, dy: 8 },
            { point: D, dx: -12, dy: -4 },
            { point: E, dx: 0, dy: 14 },
            { point: F, dx: 12, dy: -4 },
            { point: I, dx: 0, dy: 12 }
          ],
          shade: false
        }
      };
      const question = `다음 그림에서 점 ${H.m(I, '은는')} $\\triangle ${A}${B}${C}$의 내심이고 세 점 $${D}$, $${E}$, ${H.m(F, '은는')} 내접원과 세 변의 접점이다. $\\overline{${A}${B}}=${ab}$ cm, $\\overline{${B}${C}}=${bc}$ cm, $\\overline{${C}${A}}=${ca}$ cm, $\\overline{${A}${D}}=x$ cm일 때, $x$의 값을 구하세요.`;
      const solution = `$\\overline{${A}${D}}=\\overline{${A}${F}}=x$ cm이므로 $\\overline{${B}${E}}=\\overline{${B}${D}}=${ab}-x$(cm), $\\overline{${C}${E}}=\\overline{${C}${F}}=${ca}-x$(cm)이다. $\\overline{${B}${C}}=\\overline{${B}${E}}+\\overline{${C}${E}}$에서 $({ab}-x)+(${ca}-x)=${bc}$이므로 $x=${x}$이다.`;
      return { question, figure, answer: x, solution };
    }
  });


  ;


  T.push({
    id: 'm2triangleb12',
    gen(R) {
      const [A, B, C] = R.pick(VSETS);
      const O = 'O', I = 'I';
      const mode = R.int(0, 2);

      if (mode === 0) {
        const halfA = R.int(22, 42);
        const angA = 2 * halfA;
        const boc = 2 * angA;
        const bic = 90 + halfA;
        const giveBOC = R.int(0, 1) === 0;
        const ans = giveBOC ? bic : boc;
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              T: { type: 'triangle', p1: A, p2: B, p3: C, ab: 13, bc: 14, ca: 15 },
              [O]: { type: 'circumcenter', p1: A, p2: B, p3: C },
              [I]: { type: 'incenter', p1: A, p2: B, p3: C }
            },
            segments: [[A, B], [B, C], [C, A], [O, B], [O, C], [I, B], [I, C]],
            angles: giveBOC
              ? [
                  { vertex: O, p1: B, p2: C, label: `${boc}°`, radius: 16 },
                  { vertex: I, p1: B, p2: C, label: 'x°', radius: 22 }
                ]
              : [
                  { vertex: I, p1: B, p2: C, label: `${bic}°`, radius: 20 },
                  { vertex: O, p1: B, p2: C, label: 'x°', radius: 16 }
                ],
            pointDots: [O, I],
            pointLabels: [
              { point: A, dx: 0, dy: -12 },
              { point: B, dx: -12, dy: 8 },
              { point: C, dx: 12, dy: 8 },
              { point: O, dx: 10, dy: -8 },
              { point: I, dx: -10, dy: -6 }
            ],
            shade: false
          }
        };
        const question = giveBOC
          ? `다음 그림에서 두 점 $${O}$, ${H.m(I, '은는')} 각각 $\\triangle ${A}${B}${C}$의 외심과 내심이다. $\\angle ${B}${O}${C}=${boc}^{\\circ}$, $\\angle ${B}${I}${C}=x^{\\circ}$일 때, $x$의 값을 구하세요.`
          : `다음 그림에서 두 점 $${O}$, ${H.m(I, '은는')} 각각 $\\triangle ${A}${B}${C}$의 외심과 내심이다. $\\angle ${B}${I}${C}=${bic}^{\\circ}$, $\\angle ${B}${O}${C}=x^{\\circ}$일 때, $x$의 값을 구하세요.`;
        const solution = giveBOC
          ? `점 ${H.m(O, '이가')} 외심이므로 $\\angle ${A}=\\frac{1}{2}\\angle ${B}${O}${C}=${angA}^{\\circ}$이고, 점 ${H.m(I, '이가')} 내심이므로 $x=90+\\frac{1}{2}\\times ${angA}=${bic}$이다.`
          : `점 ${H.m(I, '이가')} 내심이므로 $90^{\\circ}+\\frac{1}{2}\\angle ${A}=${bic}^{\\circ}$에서 $\\angle ${A}=${angA}^{\\circ}$이고, 점 ${H.m(O, '이가')} 외심이므로 $x=2\\times ${angA}=${boc}$이다.`;
        return { question, figure, answer: ans, solution };
      }

      if (mode === 1) {
        const angA = R.pick([28, 32, 36, 40, 44, 48, 52, 56, 64, 68, 72, 76, 80, 84]);
        const angB = (180 - angA) / 2;
        const ibc = angB / 2;
        const obc = Math.abs(90 - angA);
        const ans = Math.abs(ibc - obc);
        const askC = R.int(0, 1) === 0;
        const targetAng = askC ? `\\angle ${O}${C}${I}` : `\\angle ${O}${B}${I}`;
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: {
              T: { type: 'triangle', p1: A, p2: B, p3: C, ab: 14, bc: 10, ca: 14 },
              [O]: { type: 'circumcenter', p1: A, p2: B, p3: C },
              [I]: { type: 'incenter', p1: A, p2: B, p3: C }
            },
            segments: [[A, B], [B, C], [C, A], [O, B], [O, C], [I, B], [I, C]],
            ticks: [{ from: A, to: B, count: 1 }, { from: A, to: C, count: 1 }],
            angles: [{ vertex: A, p1: B, p2: C, label: `${angA}°`, radius: 22 }],
            pointDots: [O, I],
            pointLabels: [
              { point: A, dx: 0, dy: -12 },
              { point: B, dx: -12, dy: 8 },
              { point: C, dx: 12, dy: 8 },
              { point: O, dx: 0, dy: -12 },
              { point: I, dx: 0, dy: 14 }
            ],
            shade: false
          }
        };
        const question = `다음 그림과 같이 $\\overline{${A}${B}}=\\overline{${A}${C}}$인 이등변삼각형 $${A}${B}${C}$에서 두 점 $${O}$, ${H.m(I, '이가')} 각각 외심과 내심이고 $\\angle ${A}=${angA}^{\\circ}$일 때, $${targetAng}$의 크기는 몇 도인지 구하세요.`;
        const solution = `$\\overline{${A}${B}}=\\overline{${A}${C}}$이므로 $\\angle ${B}=\\angle ${C}=\\frac{1}{2}\\times(180^{\\circ}-${angA}^{\\circ})=${angB}^{\\circ}$에서 내심의 성질에 의하여 $\\angle ${I}${B}${C}=\\angle ${I}${C}${B}=${ibc}^{\\circ}$이고, 외심의 성질에 의하여 $\\angle ${O}${B}${C}=\\angle ${O}${C}${B}=${obc}^{\\circ}$이다. 따라서 $${targetAng}=|${ibc}^{\\circ}-${obc}^{\\circ}|=${ans}^{\\circ}$이다.`;
        return { question, figure, answer: ans, solution };
      }

      const ratio = R.pick([2, 3]);

      const angA = 180 / (1 + 2 * ratio);
      const angB = ratio * angA;
      const ibc = angB / 2;
      const obc = 90 - angA;
      const ans = Math.abs(obc - ibc);
      const figure = {
        tool: 'drawGeometryP36A',
        input: {
          points: {
            T: { type: 'triangle', p1: A, p2: B, p3: C, ab: 15, bc: 9, ca: 15 },
            [O]: { type: 'circumcenter', p1: A, p2: B, p3: C },
            [I]: { type: 'incenter', p1: A, p2: B, p3: C }
          },
          segments: [[A, B], [B, C], [C, A], [O, B], [O, C], [I, B], [I, C]],
          ticks: [{ from: A, to: B, count: 1 }, { from: A, to: C, count: 1 }],
          pointDots: [O, I],
          pointLabels: [
            { point: A, dx: 0, dy: -12 },
            { point: B, dx: -12, dy: 8 },
            { point: C, dx: 12, dy: 8 },
            { point: O, dx: 0, dy: -12 },
            { point: I, dx: 0, dy: 14 }
          ],
          shade: false
        }
      };
      const question = `다음 그림에서 $${ratio}\\angle ${A}=\\angle ${B}$, $\\overline{${A}${B}}=\\overline{${A}${C}}$이고 점 ${H.m(I, '은는')} $\\triangle ${A}${B}${C}$의 내심, 점 ${H.m(O, '은는')} 외심일 때, $\\angle ${O}${B}${I}$의 크기는 몇 도인지 구하세요.`;
      const solution = `$\\overline{${A}${B}}=\\overline{${A}${C}}$이고 $${ratio}\\angle ${A}=\\angle ${B}=\\angle ${C}$이므로 $\\angle ${A}+2\\angle ${B}=180^{\\circ}$에서 $\\angle ${A}=${angA}^{\\circ}$, $\\angle ${B}=${angB}^{\\circ}$이다. $\\angle ${O}${B}${C}=90^{\\circ}-${angA}^{\\circ}=${obc}^{\\circ}$이고 $\\angle ${I}${B}${C}=\\frac{1}{2}\\times ${angB}^{\\circ}=${ibc}^{\\circ}$이므로 $\\angle ${O}${B}${I}=${obc}^{\\circ}-${ibc}^{\\circ}=${ans}^{\\circ}$이다.`;
      return { question, figure, answer: ans, solution };
    }
  });

  return {
    unit: 'm2_triangle',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2triangleb03","m2triangleb05"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  const TRI = [
    ['A', 'B', 'C'],
    ['D', 'E', 'F'],
    ['P', 'Q', 'R']
  ];


  ;


  ;


  T.push({
    id: 'h1trianglea02',
    gen(R) {
      const [A, B, C] = R.pick(TRI);
      const [D, E] = R.pick([['D', 'E'], ['P', 'H'], ['M', 'N']].filter(pair => !pair.includes(A) && !pair.includes(B) && !pair.includes(C)));
      const v = R.int(0, 2);

      if (v === 0) {
        const halfA = R.int(16, 38);
        const fullA = 2 * halfA;
        const angC = 90 - fullA;
        const ans = fullA;
        const fig = {
          tool: 'drawRightTriangleBisectorN45C',
          input: {
            rightAt: 'BL',
            bisectFrom: 'top',
            halfAngleDeg: halfA,
            showFoot: true,
            labels: { top: A, right: B, base: C, bisEnd: D, foot: E },
            ticks: [{ from: A, to: B, count: 1 }, { from: A, to: E, count: 1 }],
            angleMarks: [
              { vertex: A, from: B, to: D, type: 'arc', label: `${halfA}°` },
              { vertex: D, from: E, to: C, type: 'arc', label: 'x°' }
            ]
          }
        };
        return {
          question: `다음 그림과 같이 $\\angle ${B}=90^{\\circ}$인 직각삼각형 $${A}${B}${C}$에서 $\\overline{${B}${C}}$ 위의 한 점 $${D}$에서 $\\overline{${A}${C}}$에 내린 수선의 발을 $${E}$라 하자. $\\overline{${A}${B}}=\\overline{${A}${E}}$이고 $\\angle ${B}${A}${D}=${halfA}^{\\circ}$일 때, $\\angle ${E}${D}${C}=x^{\\circ}$에서 $x$의 값을 구하세요.`,
          figure: fig,
          answer: ans,
          solution: `$\\triangle ${A}${B}${D} \\equiv \\triangle ${A}${E}${D}$(RHS 합동)이므로 $\\angle ${C}${A}${D}=\\angle ${B}${A}${D}=${halfA}^{\\circ}$이고 $\\angle ${B}${A}${C}=${fullA}^{\\circ}$이다. 따라서 직각삼각형 $${A}${B}${C}$에서 $\\angle ${C}=90^{\\circ}-${fullA}^{\\circ}=${angC}^{\\circ}$이고, 직각삼각형 $${D}${E}${C}$에서 $x=90-${angC}=${ans}$이다.`
        };
      } else if (v === 1) {
        const angA = R.int(20, 68);
        const angC = 90 - angA;
        const halfC = angC / 2;
        if (angC % 2 !== 0) {
          const evenA = angA + 1;
          const evenC = 90 - evenA;
          const ans = evenC / 2;
          const fig = {
            tool: 'drawRightTriangleBisectorN45C',
            input: {
              rightAt: 'BL',
              bisectFrom: 'base',
              acuteAngleDeg: evenC,
              showFoot: true,
              labels: { top: A, right: B, base: C, bisEnd: D, foot: E },
              ticks: [{ from: B, to: D, count: 1 }, { from: D, to: E, count: 1 }],
              angleMarks: [
                { vertex: A, from: B, to: C, type: 'arc', label: `${evenA}°` }
              ]
            }
          };
          return {
            question: `다음 그림과 같이 $\\angle ${B}=90^{\\circ}$, $\\angle ${A}=${evenA}^{\\circ}$인 직각삼각형 $${A}${B}${C}$에서 $\\overline{${B}${D}}=\\overline{${D}${E}}$, $\\overline{${A}${C}} \\perp \\overline{${D}${E}}$일 때, $\\angle ${D}${C}${B}$의 크기는 몇 도인지 구하세요.`,
            figure: fig,
            answer: ans,
            solution: `$\\triangle ${D}${B}${C} \\equiv \\triangle ${D}${E}${C}$(RHS 합동)이므로 $\\angle ${D}${C}${B}=\\angle ${D}${C}${E}=\\frac{1}{2}\\angle ${A}${C}${B}$이다. $\\angle ${A}${C}${B}=90^{\\circ}-${evenA}^{\\circ}=${evenC}^{\\circ}$이므로 $\\angle ${D}${C}${B}=\\frac{1}{2}\\times ${evenC}^{\\circ}=${ans}^{\\circ}$이다.`
          };
        }
        const ans = halfC;
        const fig = {
          tool: 'drawRightTriangleBisectorN45C',
          input: {
            rightAt: 'BL',
            bisectFrom: 'base',
            acuteAngleDeg: angC,
            showFoot: true,
            labels: { top: A, right: B, base: C, bisEnd: D, foot: E },
            ticks: [{ from: B, to: D, count: 1 }, { from: D, to: E, count: 1 }],
            angleMarks: [
              { vertex: A, from: B, to: C, type: 'arc', label: `${angA}°` }
            ]
          }
        };
        return {
          question: `다음 그림과 같이 $\\angle ${B}=90^{\\circ}$, $\\angle ${A}=${angA}^{\\circ}$인 직각삼각형 $${A}${B}${C}$에서 $\\overline{${B}${D}}=\\overline{${D}${E}}$, $\\overline{${A}${C}} \\perp \\overline{${D}${E}}$일 때, $\\angle ${D}${C}${B}$의 크기는 몇 도인지 구하세요.`,
          figure: fig,
          answer: ans,
          solution: `$\\triangle ${D}${B}${C} \\equiv \\triangle ${D}${E}${C}$(RHS 합동)이므로 $\\angle ${D}${C}${B}=\\angle ${D}${C}${E}=\\frac{1}{2}\\angle ${A}${C}${B}$이다. $\\angle ${A}${C}${B}=90^{\\circ}-${angA}^{\\circ}=${angC}^{\\circ}$이므로 $\\angle ${D}${C}${B}=\\frac{1}{2}\\times ${angC}^{\\circ}=${ans}^{\\circ}$이다.`
        };
      } else {
        const angA = R.int(14, 38) * 2;
        const angB = 90 - angA;
        const ans = angB / 2;
        const fig = {
          tool: 'drawRightTriangleBisectorN45C',
          input: {
            rightAt: 'BR',
            bisectFrom: 'base',
            acuteAngleDeg: angB,
            showFoot: true,
            labels: { top: A, right: C, base: B, bisEnd: D, foot: E },
            ticks: [{ from: D, to: C, count: 1 }, { from: D, to: E, count: 1 }],
            angleMarks: [
              { vertex: A, from: B, to: C, type: 'arc', label: `${angA}°` },
              { vertex: B, from: D, to: C, type: 'arc', label: 'x°' }
            ]
          }
        };
        return {
          question: `다음 그림과 같은 $\\triangle ${A}${B}${C}$에서 $\\angle ${C}=90^{\\circ}$이고 $\\overline{${A}${C}}$ 위의 한 점 $${D}$에서 $\\overline{${A}${B}}$에 내린 수선의 발을 $${E}$라 하자. $\\overline{${D}${C}}=\\overline{${D}${E}}$이고 $\\angle ${A}=${angA}^{\\circ}$일 때, $\\angle ${D}${B}${C}=x^{\\circ}$에서 $x$의 값을 구하세요.`,
          figure: fig,
          answer: ans,
          solution: `$\\triangle ${D}${B}${E} \\equiv \\triangle ${D}${B}${C}$(RHS 합동)이므로 $\\angle ${D}${B}${E}=\\angle ${D}${B}${C}$이다. $\\angle ${A}${B}${C}=90^{\\circ}-${angA}^{\\circ}=${angB}^{\\circ}$이므로 $x=\\frac{1}{2}\\times ${angB}=${ans}$이다.`
        };
      }
    }
  });

  return {
    unit: 'm2_triangle',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h1trianglea02"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  const VSETS = [
    ['A', 'B', 'C'],
    ['D', 'E', 'F'],
    ['P', 'Q', 'R'],
    ['K', 'L', 'M']
  ];
  ;

  const P = (x, y) => ({ type: 'xy', x: +x.toFixed(3), y: +y.toFixed(3) });

  function makeTriPoints(ab, bc, ca) {
    const B = [0, 0];
    const C = [bc, 0];
    const xA = (ab * ab + bc * bc - ca * ca) / (2 * bc);
    const yA = Math.sqrt(Math.max(1, ab * ab - xA * xA));
    const A = [xA, yA];
    const p = ab + bc + ca;
    const I = [(bc * A[0] + ca * B[0] + ab * C[0]) / p, (bc * A[1] + ca * B[1] + ab * C[1]) / p];
    const d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
    const a2 = A[0] * A[0] + A[1] * A[1];
    const b2 = B[0] * B[0] + B[1] * B[1];
    const c2 = C[0] * C[0] + C[1] * C[1];
    const O = [
      (a2 * (B[1] - C[1]) + b2 * (C[1] - A[1]) + c2 * (A[1] - B[1])) / d,
      (a2 * (C[0] - B[0]) + b2 * (A[0] - C[0]) + c2 * (B[0] - A[0])) / d
    ];
    return { A, B, C, I, O };
  }

  ;


  ;


  T.push({
    id: 'h1triangleb02',
    gen(R) {
      const [A, B, C] = R.pick(VSETS);
      const I = 'I';
      const mode = R.int(0, 3);
      const { A: pA, B: pB, C: pC, I: pI } = makeTriPoints(13, 14, 15);
      const pts = { [A]: P(pA[0], pA[1]), [B]: P(pB[0], pB[1]), [C]: P(pC[0], pC[1]), [I]: P(pI[0], pI[1]) };

      if (mode === 0) {
        const ibc = R.int(16, 36);
        const icb = R.int(16, 36);
        const angA = 180 - 2 * (ibc + icb);
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: pts,
            segments: [[A, B], [B, C], [C, A], [I, B], [I, C]],
            angles: [
              { vertex: B, p1: C, p2: I, label: `${ibc}°`, radius: 24 },
              { vertex: C, p1: A, p2: I, label: `${icb}°`, radius: 22 }
            ],
            pointDots: [I],
            pointLabels: [
              { point: A, dx: 0, dy: -12 },
              { point: B, dx: -12, dy: 8 },
              { point: C, dx: 12, dy: 8 },
              { point: I, dx: 0, dy: -10 }
            ],
            shade: false
          }
        };
        const question = `다음 그림에서 점 ${H.m(I, '은는')} $\\triangle ${A}${B}${C}$의 내심이다. $\\angle ${I}${B}${C}=${ibc}^{\\circ}$, $\\angle ${A}${C}${I}=${icb}^{\\circ}$일 때, $\\angle ${A}$의 크기는 몇 도인지 구하세요.`;
        const solution = `점 ${H.m(I, '이가')} 내심이므로 $\\angle ${B}=2\\angle ${I}${B}${C}=${2 * ibc}^{\\circ}$, $\\angle ${C}=2\\angle ${A}${C}${I}=${2 * icb}^{\\circ}$이다. 따라서 $\\angle ${A}=180^{\\circ}-(${2 * ibc}^{\\circ}+${2 * icb}^{\\circ})=${angA}^{\\circ}$이다.`;
        return { question, figure, answer: angA, solution };
      }

      if (mode === 1) {
        const halfA = R.int(16, 44);
        const angA = 2 * halfA;
        const bic = 90 + halfA;
        const givenHalf = R.int(0, 1) === 0;
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: pts,
            segments: givenHalf
              ? [[A, B], [B, C], [C, A], [I, A], [I, B], [I, C]]
              : [[A, B], [B, C], [C, A], [I, B], [I, C]],
            angles: [
              givenHalf
                ? { vertex: A, p1: I, p2: C, label: `${halfA}°`, radius: 24 }
                : { vertex: A, p1: B, p2: C, label: `${angA}°`, radius: 22 },
              { vertex: I, p1: B, p2: C, label: 'x°', radius: 18 }
            ],
            pointDots: [I],
            pointLabels: [
              { point: A, dx: 0, dy: -12 },
              { point: B, dx: -12, dy: 8 },
              { point: C, dx: 12, dy: 8 },
              { point: I, dx: 0, dy: -10 }
            ],
            shade: false
          }
        };
        const question = givenHalf
          ? `다음 그림에서 점 ${H.m(I, '이가')} $\\triangle ${A}${B}${C}$의 내심이고 $\\angle ${I}${A}${C}=${halfA}^{\\circ}$, $\\angle ${B}${I}${C}=x^{\\circ}$일 때, $x$의 값을 구하세요.`
          : `다음 그림에서 점 ${H.m(I, '이가')} $\\triangle ${A}${B}${C}$의 내심이고 $\\angle ${A}=${angA}^{\\circ}$, $\\angle ${B}${I}${C}=x^{\\circ}$일 때, $x$의 값을 구하세요.`;
        const solution = `점 ${H.m(I, '이가')} $\\triangle ${A}${B}${C}$의 내심이므로 $\\angle ${B}${I}${C}=90^{\\circ}+\\frac{1}{2}\\angle ${A}=90^{\\circ}+${halfA}^{\\circ}=${bic}^{\\circ}$이다. 따라서 $x=${bic}$이다.`;
        return { question, figure, answer: bic, solution };
      }

      if (mode === 2) {
        const halfA = R.int(16, 44);
        const angA = 2 * halfA;
        const bic = 90 + halfA;
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: pts,
            segments: [[A, B], [B, C], [C, A], [I, B], [I, C]],
            angles: [
              { vertex: I, p1: B, p2: C, label: `${bic}°`, radius: 18 },
              { vertex: A, p1: B, p2: C, label: 'x°', radius: 22 }
            ],
            pointDots: [I],
            pointLabels: [
              { point: A, dx: 0, dy: -12 },
              { point: B, dx: -12, dy: 8 },
              { point: C, dx: 12, dy: 8 },
              { point: I, dx: 0, dy: -10 }
            ],
            shade: false
          }
        };
        const question = `다음 그림에서 점 ${H.m(I, '이가')} $\\triangle ${A}${B}${C}$의 내심이고 $\\angle ${B}${I}${C}=${bic}^{\\circ}$, $\\angle ${A}=x^{\\circ}$일 때, $x$의 값을 구하세요.`;
        const solution = `점 ${H.m(I, '이가')} 내심이므로 $\\angle ${B}${I}${C}=90^{\\circ}+\\frac{1}{2}\\angle ${A}$에서 $${bic}=90+\\frac{1}{2}x$이다. 따라서 $x=2\\times(${bic}-90)=${angA}$이다.`;
        return { question, figure, answer: angA, solution };
      }

      const halfB = R.int(18, 40);
      const aic = 90 + halfB;
      const figure = {
        tool: 'drawGeometryP36A',
        input: {
          points: pts,
          segments: [[A, B], [B, C], [C, A], [I, A], [I, B], [I, C]],
          angles: [
            { vertex: B, p1: C, p2: I, label: `${halfB}°`, radius: 24 },
            { vertex: I, p1: C, p2: A, label: 'x°', radius: 18 }
          ],
          pointDots: [I],
          pointLabels: [
            { point: A, dx: 0, dy: -12 },
            { point: B, dx: -12, dy: 8 },
            { point: C, dx: 12, dy: 8 },
            { point: I, dx: -8, dy: 10 }
          ],
          shade: false
        }
      };
      const question = `다음 그림에서 점 ${H.m(I, '이가')} $\\triangle ${A}${B}${C}$의 내심이고 $\\angle ${I}${B}${C}=${halfB}^{\\circ}$, $\\angle ${A}${I}${C}=x^{\\circ}$일 때, $x$의 값을 구하세요.`;
      const solution = `점 ${H.m(I, '이가')} 내심이므로 $\\angle ${B}=2\\angle ${I}${B}${C}=${2 * halfB}^{\\circ}$이고 $\\angle ${A}${I}${C}=90^{\\circ}+\\frac{1}{2}\\angle ${B}=90^{\\circ}+${halfB}^{\\circ}=${aic}^{\\circ}$이다. 따라서 $x=${aic}$이다.`;
      return { question, figure, answer: aic, solution };
    }
  });


  ;


  ;


  ;

  return {
    unit: 'm2_triangle',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h1triangleb02"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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


  T.push({
    id: 'x01m2triangle08',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {

        const angC = R.int(61, 79);
        const angA = 180 - 2 * angC;
        const dbc = 180 - 2 * angC;
        const abd = angC - dbc;
        const askSum = R.int(0, 1);
        const ans = askSum ? angA + abd : Math.abs(angA - abd);
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { A: P(4, 9), B: P(0, 0), C: P(8, 0), D: P(5.2, 6.3) },
            segments: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['B', 'D']],
            ticks: [{ from: 'B', to: 'C', count: 1 }, { from: 'B', to: 'D', count: 1 }],
            angles: [
              { vertex: 'A', p1: 'B', p2: 'C', label: 'x', radius: 22 },
              { vertex: 'B', p1: 'D', p2: 'A', label: 'y', radius: 24 },
              { vertex: 'C', p1: 'A', p2: 'B', label: angC + '°', radius: 18 }
            ],
            pointLabels: ['A', 'B', 'C', 'D'],
            shade: false
          }
        };
        return {
          question: `다음 그림과 같이 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\overline{BC}=\\overline{BD}$이고 $\\angle C=${angC}^{\\circ}$일 때, ${askSum ? '$\\angle x+\\angle y$' : '$\\angle x$와 $\\angle y$의 크기의 차'}는 몇 도인지 구하세요.`,
          figure, answer: ans,
          solution: `$\\overline{AB}=\\overline{AC}$이므로 $\\angle ABC=\\angle C=${angC}^{\\circ}$이고 $\\angle x=180^{\\circ}-2\\times ${angC}^{\\circ}=${angA}^{\\circ}$이다. 또 $\\overline{BC}=\\overline{BD}$이므로 $\\angle BDC=\\angle C=${angC}^{\\circ}$, $\\angle DBC=${dbc}^{\\circ}$에서 $\\angle y=${angC}^{\\circ}-${dbc}^{\\circ}=${abd}^{\\circ}$이다. 따라서 구하는 값은 $${ans}^{\\circ}$이다.`
        };
      } else if (mode === 1) {

        const angC = R.int(62, 78);
        const angA = 180 - 2 * angC;
        const abd = 3 * angC - 180;
        const askA = R.int(0, 1);
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { A: P(4, 9), B: P(0, 0), C: P(8, 0), D: P(5.2, 6.3) },
            segments: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['B', 'D']],
            ticks: [{ from: 'B', to: 'C', count: 1 }, { from: 'B', to: 'D', count: 1 }],
            angles: [
              { vertex: 'B', p1: 'D', p2: 'A', label: abd + '°', radius: 24 },
              askA
                ? { vertex: 'A', p1: 'B', p2: 'C', label: 'x', radius: 22 }
                : { vertex: 'C', p1: 'A', p2: 'B', label: 'x', radius: 18 }
            ],
            pointLabels: ['A', 'B', 'C', 'D'],
            shade: false
          }
        };
        const ans = askA ? angA : angC;
        return {
          question: `다음 그림과 같이 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\overline{BC}=\\overline{BD}$이고 $\\angle ABD=${abd}^{\\circ}$일 때, $\\angle x$의 크기는 몇 도인지 구하세요.`,
          figure, answer: ans,
          solution: `$\\angle C=a$라 하면 $\\angle ABC=\\angle BDC=a$이고 $\\angle DBC=180^{\\circ}-2a$이다. $\\angle ABD=a-(180^{\\circ}-2a)=3a-180^{\\circ}=${abd}^{\\circ}$에서 $a=${angC}^{\\circ}$이다. 따라서 $\\angle x=${ans}^{\\circ}$이다.`
        };
      } else {

        const angC = R.int(64, 78);
        const angA = 180 - 2 * angC;
        const bdc = 2 * angA;
        const dbc = angC - angA;
        const sub = R.int(0, 1);
        const figure = {
          tool: 'drawGeometryP36A',
          input: {
            points: { A: P(4, 9.5), B: P(0, 0), C: P(8, 0), D: P(6.3, 4.0) },
            segments: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['B', 'D']],
            ticks: [{ from: 'D', to: 'A', count: 1 }, { from: 'D', to: 'B', count: 1 }],
            angles: sub === 0
              ? [{ vertex: 'C', p1: 'A', p2: 'B', label: angC + '°', radius: 18 }, { vertex: 'B', p1: 'C', p2: 'D', label: 'x', radius: 22 }]
              : [{ vertex: 'D', p1: 'B', p2: 'C', label: bdc + '°', radius: 18 }, { vertex: 'C', p1: 'A', p2: 'B', label: 'x', radius: 18 }],
            pointLabels: ['A', 'B', 'C', 'D'],
            shade: false
          }
        };
        if (sub === 0) {
          return {
            question: `다음 그림과 같이 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\overline{DA}=\\overline{DB}$이고 $\\angle C=${angC}^{\\circ}$일 때, $\\angle x$의 크기는 몇 도인지 구하세요.`,
            figure, answer: dbc,
            solution: `$\\overline{AB}=\\overline{AC}$이므로 $\\angle ABC=\\angle C=${angC}^{\\circ}$이고 $\\angle A=180^{\\circ}-2\\times ${angC}^{\\circ}=${angA}^{\\circ}$이다. 또 $\\overline{DA}=\\overline{DB}$이므로 $\\angle ABD=\\angle A=${angA}^{\\circ}$이다. 따라서 $\\angle x=${angC}^{\\circ}-${angA}^{\\circ}=${dbc}^{\\circ}$이다.`
          };
        } else {
          return {
            question: `다음 그림과 같이 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\overline{DA}=\\overline{DB}$이고 $\\angle BDC=${bdc}^{\\circ}$일 때, $\\angle x$의 크기는 몇 도인지 구하세요.`,
            figure, answer: angC,
            solution: `$\\overline{DA}=\\overline{DB}$이므로 $\\angle A=\\angle ABD=\\frac{1}{2}\\angle BDC=${angA}^{\\circ}$이다. 또 $\\overline{AB}=\\overline{AC}$이므로 $\\angle x=\\frac{180^{\\circ}-${angA}^{\\circ}}{2}=${angC}^{\\circ}$이다.`
          };
        }
      }
    }
  });

  return {
    unit: 'm2_triangle',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["x01m2triangle08"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  T.push({
    id: 'x25m2triangle01',
    gen(R) {
      const mode = R.int(0, 3);
      const half = R.int(16, 38);
      const angTop = 2 * half;
      const angBase = 90 - angTop;
      const angMid = 90 - half;
      if (mode === 0) {
        const askSum = R.int(0, 1);
        const figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['B', 'A'], len: 100, dir: 90 },
              { p: 'C', at: 'B', from: 'A', turn: 90, len: +(100 * Math.tan(angTop * Math.PI / 180)).toFixed(3) },
              { p: 'D', at: 'A', from: 'B', turn: -half, len: +(100 / Math.cos(half * Math.PI / 180)).toFixed(3) },
              { p: 'E', at: 'A', from: 'C', turn: 0, len: 100 }
            ],
            polys: [{ pts: ['A', 'B', 'C'] }],
            lines: [['A', 'D'], ['D', 'E']],
            ticks: [['A', 'B', 1], ['A', 'E', 1]],
            marks: [
              { at: 'B', a: 'C', b: 'A', v: 90 },
              { at: 'E', a: 'D', b: 'C', v: 90 },
              { at: 'A', a: 'B', b: 'D', v: half, show: half + '°', r: 24 }
            ]
          }
        };
        if (askSum === 0) {
          const ans = angBase;
          const question = `다음 그림과 같이 $\\angle B = 90^\\circ$인 직각삼각형 $ABC$에서 변 $BC$ 위의 점 $D$에서 변 $AC$에 내린 수선의 발을 $E$라 하자. $\\overline{AB} = \\overline{AE}$이고 $\\angle BAD = ${half}^\\circ$일 때, $\\angle EDC$의 크기는 몇 도인지 구하세요.`;
          const solution = `$\\triangle ABD$와 $\\triangle AED$에서 $\\angle B = \\angle AED = 90^\\circ$, $\\overline{AD}$는 공통, $\\overline{AB} = \\overline{AE}$이므로 $\\triangle ABD \\equiv \\triangle AED$(RHS 합동)이다. 따라서 $\\angle BAC = 2\\angle BAD = ${angTop}^\\circ$이고 $\\angle C = 90^\\circ - ${angTop}^\\circ = ${angBase}^\\circ$이므로 $\\triangle DEC$에서 $\\angle EDC = 90^\\circ - ${angBase}^\\circ = ${angTop}^\\circ$가 아니라 $\\angle BDE = 2 \\times (90^\\circ - ${half}^\\circ) = ${2 * angMid}^\\circ$에서 $\\angle EDC = 180^\\circ - ${2 * angMid}^\\circ = ${ans}^\\circ$이다.`;
          return { question, figure, answer: ans, solution };
        } else {
          const ans = angMid + angBase;
          const ch = H.choices(R, '$' + ans + '^\\circ$', [
            '$' + (ans - 10) + '^\\circ$', '$' + (ans + 10) + '^\\circ$', '$' + (ans - 5) + '^\\circ$',
            '$' + (ans + 5) + '^\\circ$', '$' + (2 * half) + '^\\circ$', '$' + (90 + half) + '^\\circ$', '$' + (ans + 15) + '^\\circ$'
          ]);
          const question = `다음 그림과 같이 $\\angle B = 90^\\circ$인 직각삼각형 $ABC$의 변 $BC$ 위의 점 $D$에서 $\\overline{AC}$에 내린 수선의 발을 $E$라 하자. $\\overline{AB} = \\overline{AE}$이고 $\\angle BAD = ${half}^\\circ$일 때, $\\angle ADE + \\angle EDC$의 크기를 고르세요.`;
          const solution = `$\\triangle ABD \\equiv \\triangle AED$(RHS 합동)이므로 $\\angle ADE = \\angle ADB = 90^\\circ - ${half}^\\circ = ${angMid}^\\circ$이고, $\\angle EDC = 180^\\circ - 2 \\times ${angMid}^\\circ = ${angBase}^\\circ$이다. 따라서 $\\angle ADE + \\angle EDC = ${angMid}^\\circ + ${angBase}^\\circ = ${ans}^\\circ$이다.`;
          return { question, figure, choices: ch.choices, answer: ch.answer, solution };
        }
      } else if (mode === 1) {
        const figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['C', 'A'], len: 100, dir: 90 },
              { p: 'B', at: 'C', from: 'A', turn: 90, len: +(100 * Math.tan(angTop * Math.PI / 180)).toFixed(3) },
              { p: 'E', at: 'A', from: 'C', turn: half, len: +(100 / Math.cos(half * Math.PI / 180)).toFixed(3) },
              { p: 'D', at: 'A', from: 'B', turn: 0, len: 100 }
            ],
            polys: [{ pts: ['A', 'B', 'C'] }],
            lines: [['A', 'E'], ['D', 'E']],
            ticks: [['A', 'C', 1], ['A', 'D', 1]],
            marks: [
              { at: 'C', a: 'A', b: 'B', v: 90 },
              { at: 'D', a: 'B', b: 'E', v: 90 },
              { at: 'A', a: 'D', b: 'E', v: half, show: half + '°', r: 24 }
            ]
          }
        };
        const askDiff = R.int(0, 1);
        const ans = askDiff ? angMid - angBase : angBase;
        const targetText = askDiff ? '$\\angle AED - \\angle BED$의 크기' : '$\\angle BED$의 크기';
        const question = `다음 그림과 같이 $\\angle C = 90^\\circ$인 직각삼각형 $ABC$에서 $\\overline{BC}$ 위의 한 점 $E$에서 $\\overline{AB}$에 내린 수선의 발을 $D$라 하자. $\\overline{AC} = \\overline{AD}$이고 $\\angle EAD = ${half}^\\circ$일 때, ${targetText}는 몇 도인지 구하세요.`;
        const solution = `$\\triangle ACE \\equiv \\triangle ADE$(RHS 합동)이므로 $\\angle AEC = \\angle AED = 90^\\circ - ${half}^\\circ = ${angMid}^\\circ$이고, $\\angle BED = 180^\\circ - 2 \\times ${angMid}^\\circ = ${angBase}^\\circ$이다. 따라서 구하는 값은 $${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      } else if (mode === 2) {
        const aDeg = R.int(22, 34) * 2;
        const cDeg = 90 - aDeg;
        const halfC = cDeg / 2;
        const lenBC = 110;
        const lenAB = +(lenBC * Math.tan(cDeg * Math.PI / 180)).toFixed(3);
        const lenBD = +(lenBC * Math.tan(halfC * Math.PI / 180)).toFixed(3);
        const figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['B', 'C'], len: lenBC, dir: 0 },
              { p: 'A', at: 'B', from: 'C', turn: 90, len: lenAB },
              { p: 'D', at: 'B', from: 'C', turn: 90, len: lenBD },
              { p: 'E', at: 'C', from: 'A', turn: 0, len: lenBC }
            ],
            polys: [{ pts: ['A', 'B', 'C'] }],
            lines: [['C', 'D'], ['D', 'E']],
            ticks: [['B', 'D', 1], ['D', 'E', 1]],
            marks: [
              { at: 'B', a: 'C', b: 'A', v: 90 },
              { at: 'E', a: 'A', b: 'D', v: 90 },
              { at: 'A', a: 'B', b: 'C', v: aDeg, show: aDeg + '°', r: 22 },
              { at: 'C', a: 'D', b: 'B', v: halfC, show: 'x°', r: 28 }
            ]
          }
        };
        const mult = R.pick([1, 2, 3]);
        const ans = mult * halfC;
        const askStr = mult === 1 ? '$x$의 값' : `$${mult}x$의 값`;
        const question = `다음 그림과 같이 $\\angle B = 90^\\circ$, $\\angle A = ${aDeg}^\\circ$인 직각삼각형 $ABC$에서 $\\overline{BD} = \\overline{DE}$, $\\overline{AC} \\perp \\overline{DE}$일 때, $\\angle DCB = x^\\circ$라 하자. ${askStr}을 구하세요.`;
        const solution = `$\\triangle CBD \\equiv \\triangle CED$(RHS 합동)이므로 $\\angle BCD = \\angle ECD = x^\\circ$이다. $\\angle BCA = 90^\\circ - ${aDeg}^\\circ = ${cDeg}^\\circ$이므로 $2x = ${cDeg}$에서 $x = ${halfC}$이고, 구하는 값은 $${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      } else {
        const aDeg = R.int(18, 36) * 2;
        const bDeg = 90 - aDeg;
        const halfB = bDeg / 2;
        const lenBC = 110;
        const lenAC = +(lenBC * Math.tan(bDeg * Math.PI / 180)).toFixed(3);
        const lenCP = +(lenBC * Math.tan(halfB * Math.PI / 180)).toFixed(3);
        const figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['C', 'B'], len: lenBC, dir: 180 },
              { p: 'A', at: 'C', from: 'B', turn: -90, len: lenAC },
              { p: 'P', at: 'C', from: 'B', turn: -90, len: lenCP },
              { p: 'D', at: 'B', from: 'A', turn: 0, len: lenBC }
            ],
            polys: [{ pts: ['A', 'B', 'C'] }],
            lines: [['B', 'P'], ['P', 'D']],
            ticks: [['P', 'C', 1], ['P', 'D', 1]],
            marks: [
              { at: 'C', a: 'A', b: 'B', v: 90 },
              { at: 'D', a: 'B', b: 'P', v: 90 },
              { at: 'A', a: 'B', b: 'C', v: aDeg, show: aDeg + '°', r: 22 }
            ]
          }
        };
        const askBPD = R.int(0, 1);
        const ans = askBPD ? 90 - halfB : halfB;
        const target = askBPD ? '$\\angle BPD$' : '$\\angle PBC$';
        const ch = H.choices(R, '$' + ans + '^\\circ$', [
          '$' + (ans - 5) + '^\\circ$', '$' + (ans + 5) + '^\\circ$', '$' + (ans - 10) + '^\\circ$',
          '$' + (ans + 10) + '^\\circ$', '$' + bDeg + '^\\circ$', '$' + aDeg + '^\\circ$', '$' + (ans + 15) + '^\\circ$'
        ]);
        const question = `다음 그림의 $\\triangle ABC$에서 $\\angle C = 90^\\circ$이고 $\\overline{AC}$ 위의 한 점 $P$에서 $\\overline{AB}$에 내린 수선의 발을 $D$라 하자. $\\overline{PC} = \\overline{PD}$이고 $\\angle BAC = ${aDeg}^\\circ$일 때, ${target}의 크기를 고르세요.`;
        const solution = `$\\triangle PBC \\equiv \\triangle PBD$(RHS 합동)이므로 $\\angle PBC = \\angle PBD = \\frac{1}{2}\\angle ABC = \\frac{1}{2}(90^\\circ - ${aDeg}^\\circ) = ${halfB}^\\circ$이다. 또한 $\\angle BPD = 90^\\circ - ${halfB}^\\circ = ${90 - halfB}^\\circ$이므로 ${target}의 크기는 $${ans}^\\circ$이다.`;
        return { question, figure, choices: ch.choices, answer: ch.answer, solution };
      }
    }
  });

  T.push({
    id: 'x25m2triangle02',
    gen(R) {
      const halfB = R.int(18, 36);
      const halfC = R.int(18, 36);
      const angB = 2 * halfB;
      const angC = 2 * halfC;
      const angA = 180 - angB - angC;
      const halfA = angA / 2;
      const angBIC = 90 + halfA;
      const angAIC = 90 + halfB;
      const angAIB = 90 + halfC;
      const mode = R.int(0, 3);

      if (mode === 0) {
        const figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['B', 'C'], len: 140, dir: 0 },
              { p: 'A', tri: ['B', 'C'], angles: [angB, angC] },
              { p: 'I', tri: ['B', 'C'], angles: [halfB, halfC] }
            ],
            polys: [{ pts: ['A', 'B', 'C'] }],
            lines: [['I', 'B'], ['I', 'C']],
            marks: [
              { at: 'B', a: 'C', b: 'I', v: halfB, show: halfB + '°', r: 28 },
              { at: 'C', a: 'I', b: 'A', v: halfC, show: halfC + '°', r: 26 }
            ]
          }
        };
        const askSum = R.int(0, 1);
        const ans = askSum ? angA + angBIC : angBIC - angA;
        const expr = askSum ? '$\\angle BAC + \\angle BIC$' : '$\\angle BIC - \\angle BAC$';
        const question = `다음 그림에서 점 $I$는 $\\triangle ABC$의 내심이다. $\\angle IBC = ${halfB}^\\circ$, $\\angle ACI = ${halfC}^\\circ$일 때, ${expr}의 크기는 몇 도인지 구하세요.`;
        const solution = `점 $I$는 내심이므로 $\\angle BAC = 2 \\times (90^\\circ - ${halfB}^\\circ - ${halfC}^\\circ) = ${angA}^\\circ$이고, $\\angle BIC = 90^\\circ + \\frac{1}{2}\\angle BAC = ${angBIC}^\\circ$이다. 따라서 ${expr}의 크기는 $${ans}^\\circ$이다.`;
        return { question, figure, answer: ans, solution };
      } else if (mode === 1) {
        const figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['B', 'C'], len: 140, dir: 0 },
              { p: 'A', tri: ['B', 'C'], angles: [angB, angC] },
              { p: 'I', tri: ['B', 'C'], angles: [halfB, halfC] }
            ],
            polys: [{ pts: ['A', 'B', 'C'] }],
            lines: [['I', 'B'], ['I', 'C']],
            marks: [
              { at: 'A', a: 'B', b: 'C', v: angA, show: angA + '°', r: 22 },
              { at: 'I', a: 'B', b: 'C', v: angBIC, show: 'x°', r: 18 }
            ]
          }
        };
        const k = R.int(10, 40);
        const ans = angBIC - k;
        const question = `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A = ${angA}^\\circ$, $\\angle BIC = x^\\circ$일 때, $x - ${k}$의 값을 구하세요.`;
        const solution = `점 $I$가 $\\triangle ABC$의 내심이므로 $x = 90 + \\frac{1}{2} \\times ${angA} = ${angBIC}$이다. 따라서 $x - ${k} = ${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      } else if (mode === 2) {
        const figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['B', 'C'], len: 140, dir: 0 },
              { p: 'A', tri: ['B', 'C'], angles: [angB, angC] },
              { p: 'I', tri: ['B', 'C'], angles: [halfB, halfC] }
            ],
            polys: [{ pts: ['A', 'B', 'C'] }],
            lines: [['I', 'A'], ['I', 'B'], ['I', 'C']],
            marks: [
              { at: 'B', a: 'I', b: 'A', v: halfB, show: 'x°', r: 26 },
              { at: 'I', a: 'C', b: 'A', v: angAIC, show: angAIC + '°', r: 18 }
            ]
          }
        };
        const askFullB = R.int(0, 1);
        const ans = askFullB ? angB : halfB;
        const ch = H.choices(R, '$' + ans + '^\\circ$', [
          '$' + (ans - 4) + '^\\circ$', '$' + (ans + 4) + '^\\circ$', '$' + (ans - 8) + '^\\circ$',
          '$' + (ans + 8) + '^\\circ$', '$' + (askFullB ? halfB : angB) + '^\\circ$', '$' + (ans + 12) + '^\\circ$'
        ]);
        const target = askFullB ? '$\\angle ABC$의 크기' : '$\\angle x$의 크기';
        const question = `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle AIC = ${angAIC}^\\circ$, $\\angle ABI = x^\\circ$일 때, ${target}를 고르세요.`;
        const solution = `점 $I$가 내심이므로 $\\angle AIC = 90^\\circ + \\frac{1}{2}\\angle B = 90^\\circ + x^\\circ = ${angAIC}^\\circ$에서 $x = ${halfB}$이고 $\\angle ABC = 2x^\\circ = ${angB}^\\circ$이다. 따라서 구하는 크기는 $${ans}^\\circ$이다.`;
        return { question, figure, choices: ch.choices, answer: ch.answer, solution };
      } else {
        const figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['B', 'C'], len: 140, dir: 0 },
              { p: 'A', tri: ['B', 'C'], angles: [angB, angC] },
              { p: 'I', tri: ['B', 'C'], angles: [halfB, halfC] }
            ],
            polys: [{ pts: ['A', 'B', 'C'] }],
            lines: [['I', 'A'], ['I', 'B'], ['I', 'C']],
            marks: [
              { at: 'B', a: 'C', b: 'I', v: halfB, show: halfB + '°', r: 28 },
              { at: 'I', a: 'C', b: 'A', v: angAIC, show: 'x°', r: 18 },
              { at: 'A', a: 'I', b: 'C', v: halfA, show: halfA + '°', r: 26 }
            ]
          }
        };
        const ans = angAIC + angBIC;
        const question = `다음 그림에서 점 $I$는 $\\triangle ABC$의 내심이다. $\\angle IBC = ${halfB}^\\circ$, $\\angle IAC = ${halfA}^\\circ$이고 $\\angle AIC = x^\\circ$일 때, $x^\\circ + \\angle BIC$의 크기는 몇 도인지 구하세요.`;
        const solution = `점 $I$가 내심이므로 $x = 90 + \\angle IBC = 90 + ${halfB} = ${angAIC}$이고, $\\angle BIC = 90^\\circ + \\angle IAC = 90^\\circ + ${halfA}^\\circ = ${angBIC}^\\circ$이다. 따라서 $x^\\circ + \\angle BIC = ${angAIC}^\\circ + ${angBIC}^\\circ = ${ans}^\\circ$이다.`;
        return { question, figure, answer: ans, solution };
      }
    }
  });

  T.push({
    id: 'x25m2triangle03',
    gen(R) {
      const x = R.int(14, 34);
      const y = R.int(14, 34);
      const z = 90 - x - y;
      const angA = x + z;
      const angB = x + y;
      const angC = y + z;
      const mode = R.int(0, 3);

      if (mode === 0) {
        const figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['B', 'C'], len: 140, dir: 0 },
              { p: 'A', tri: ['B', 'C'], angles: [angB, angC] },
              { p: 'O', tri: ['B', 'C'], angles: [y, y] }
            ],
            polys: [{ pts: ['A', 'B', 'C'] }],
            lines: [['O', 'A'], ['O', 'B'], ['O', 'C']],
            marks: [
              { at: 'A', a: 'O', b: 'C', v: z, show: z + '°', r: 28 },
              { at: 'B', a: 'O', b: 'A', v: x, show: x + '°', r: 28 },
              { at: 'C', a: 'O', b: 'B', v: y, show: 'x°', r: 28 }
            ]
          }
        };
        const askAngB = R.int(0, 1);
        const ans = askAngB ? x + y : y + z;
        const target = askAngB ? '$\\angle ABC$' : '$\\angle ACB$';
        const question = `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle ABO = ${x}^\\circ$, $\\angle OAC = ${z}^\\circ$, $\\angle OCB = x^\\circ$일 때, ${target}의 크기는 몇 도인지 구하세요.`;
        const solution = `점 $O$는 $\\triangle ABC$의 외심이므로 $\\angle OAB = \\angle OBA = ${x}^\\circ$, $\\angle OCA = \\angle OAC = ${z}^\\circ$, $\\angle OBC = \\angle OCB = x^\\circ$이다. $${x} + x + ${z} = 90$에서 $x = ${y}$이므로 ${target}의 크기는 $${ans}^\\circ$이다.`;
        return { question, figure, answer: ans, solution };
      } else if (mode === 1) {
        const figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['B', 'C'], len: 140, dir: 0 },
              { p: 'A', tri: ['B', 'C'], angles: [angB, angC] },
              { p: 'O', tri: ['B', 'C'], angles: [y, y] }
            ],
            polys: [{ pts: ['A', 'B', 'C'] }],
            lines: [['O', 'A'], ['O', 'B'], ['O', 'C']],
            marks: [
              { at: 'A', a: 'B', b: 'O', v: x, show: x + '°', r: 28 },
              { at: 'C', a: 'A', b: 'O', v: z, show: z + '°', r: 28 },
              { at: 'B', a: 'C', b: 'O', v: y, show: 'x°', r: 28 }
            ]
          }
        };
        const k = R.pick([2, 3]);
        const ans = k * y;
        const question = `다음 그림에서 점 $O$는 $\\triangle ABC$의 외심이다. $\\angle BAO = ${x}^\\circ$, $\\angle ACO = ${z}^\\circ$, $\\angle OBC = x^\\circ$일 때, $${k}x$의 값을 구하세요.`;
        const solution = `점 $O$가 $\\triangle ABC$의 외심이므로 $\\angle BAO + \\angle OBC + \\angle ACO = 90^\\circ$에서 $${x} + x + ${z} = 90$, $x = ${y}$이다. 따라서 $${k}x = ${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      } else if (mode === 2) {
        const figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['B', 'C'], len: 140, dir: 0 },
              { p: 'A', tri: ['B', 'C'], angles: [angB, angC] },
              { p: 'O', tri: ['B', 'C'], angles: [y, y] }
            ],
            polys: [{ pts: ['A', 'B', 'C'] }],
            lines: [['O', 'A'], ['O', 'B'], ['O', 'C']],
            marks: [
              { at: 'B', a: 'O', b: 'A', v: x, show: x + '°', r: 28 },
              { at: 'B', a: 'C', b: 'O', v: y, show: y + '°', r: 28 }
            ]
          }
        };
        const askSum = R.int(0, 1);
        const ans = askSum ? angA + angC : z;
        const target = askSum ? '$\\angle BAC + \\angle BCA$의 크기' : '$\\angle OAC$의 크기';
        const ch = H.choices(R, '$' + ans + '^\\circ$', [
          '$' + (ans - 5) + '^\\circ$', '$' + (ans + 5) + '^\\circ$', '$' + (ans - 10) + '^\\circ$',
          '$' + (ans + 10) + '^\\circ$', '$' + (ans + 15) + '^\\circ$', '$' + (90 - x) + '^\\circ$', '$' + (90 - y) + '^\\circ$'
        ]);
        const question = `다음 그림의 $\\triangle ABC$에서 점 $O$는 외심이다. $\\angle ABO = ${x}^\\circ$, $\\angle OBC = ${y}^\\circ$일 때, ${target}를 고르세요.`;
        const solution = `점 $O$가 외심이므로 $\\angle OAC = \\angle OCA = 90^\\circ - (${x}^\\circ + ${y}^\\circ) = ${z}^\\circ$이다. 또한 $\\angle BAC + \\angle BCA = 180^\\circ - \\angle ABC = 180^\\circ - (${x}^\\circ + ${y}^\\circ) = ${angA + angC}^\\circ$이므로 구하는 크기는 $${ans}^\\circ$이다.`;
        return { question, figure, choices: ch.choices, answer: ch.answer, solution };
      } else {
        const figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['B', 'C'], len: 140, dir: 0 },
              { p: 'A', tri: ['B', 'C'], angles: [angB, angC] },
              { p: 'O', tri: ['B', 'C'], angles: [y, y] }
            ],
            polys: [{ pts: ['A', 'B', 'C'] }],
            lines: [['O', 'A'], ['O', 'B'], ['O', 'C']],
            marks: [
              { at: 'B', a: 'O', b: 'A', v: x, show: x + '°', r: 28 },
              { at: 'B', a: 'C', b: 'O', v: y, show: y + '°', r: 28 }
            ]
          }
        };
        const askA = R.int(0, 1);
        const ans = askA ? angA - angC : angC - angA + 100;
        if (askA) {
          const val = Math.abs(angA - angC);
          const question = `다음 그림에서 점 $O$는 $\\triangle ABC$의 외심이다. $\\angle ABO = ${x}^\\circ$, $\\angle CBO = ${y}^\\circ$일 때, $\\angle A$와 $\\angle C$의 크기의 차는 몇 도인지 구하세요.`;
          const solution = `점 $O$가 외심이므로 $\\angle OAC = \\angle OCA = 90^\\circ - (${x}^\\circ + ${y}^\\circ) = ${z}^\\circ$이다. 따라서 $\\angle A = ${x}^\\circ + ${z}^\\circ = ${angA}^\\circ$, $\\angle C = ${y}^\\circ + ${z}^\\circ = ${angC}^\\circ$이므로 두 각의 크기의 차는 $${val}^\\circ$이다.`;
          return { question, figure, answer: val, solution };
        } else {
          const val = angA + z;
          const question = `다음 그림에서 점 $O$는 $\\triangle ABC$의 외심이다. $\\angle ABO = ${x}^\\circ$, $\\angle CBO = ${y}^\\circ$일 때, $\\angle BAC + \\angle OCA$의 크기는 몇 도인지 구하세요.`;
          const solution = `점 $O$가 외심이므로 $\\angle OAC = \\angle OCA = 90^\\circ - (${x}^\\circ + ${y}^\\circ) = ${z}^\\circ$이고 $\\angle BAC = ${x}^\\circ + ${z}^\\circ = ${angA}^\\circ$이다. 따라서 $\\angle BAC + \\angle OCA = ${angA}^\\circ + ${z}^\\circ = ${val}^\\circ$이다.`;
          return { question, figure, answer: val, solution };
        }
      }
    }
  });

  ;

  T.push({
    id: 'x25m2triangle05',
    gen(R) {
      const x = R.int(15, 34);
      const y = R.int(15, 34);
      const z = 90 - x - y;
      const angA = x + z;
      const angB = x + y;
      const angC = y + z;
      const angBOC = 2 * angA;
      const mode = R.int(0, 3);

      if (mode === 0) {
        const figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['B', 'C'], len: 140, dir: 0 },
              { p: 'A', tri: ['B', 'C'], angles: [angB, angC] },
              { p: 'O', tri: ['B', 'C'], angles: [y, y] }
            ],
            polys: [{ pts: ['A', 'B', 'C'] }],
            lines: [['O', 'B'], ['O', 'C']],
            marks: [
              { at: 'A', a: 'B', b: 'C', v: angA, show: angA + '°', r: 22 },
              { at: 'C', a: 'O', b: 'B', v: y, show: 'x°', r: 28 }
            ]
          }
        };
        const askSum = R.int(0, 1);
        const ans = askSum ? angBOC + y : angBOC - y;
        const expr = askSum ? '$\\angle BOC + x^\\circ$' : '$\\angle BOC - x^\\circ$';
        const question = `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A = ${angA}^\\circ$, $\\angle OCB = x^\\circ$일 때, ${expr}의 크기는 몇 도인지 구하세요.`;
        const solution = `점 $O$가 $\\triangle ABC$의 외심이므로 $\\angle BOC = 2\\angle A = ${angBOC}^\\circ$이고, $\\triangle OBC$는 $\\overline{OB} = \\overline{OC}$인 이등변삼각형이므로 $x = \\frac{1}{2}(180 - ${angBOC}) = ${y}$이다. 따라서 ${expr}의 크기는 $${ans}^\\circ$이다.`;
        return { question, figure, answer: ans, solution };
      } else if (mode === 1) {
        const figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['B', 'C'], len: 140, dir: 0 },
              { p: 'A', tri: ['B', 'C'], angles: [angB, angC] },
              { p: 'O', tri: ['B', 'C'], angles: [y, y] }
            ],
            polys: [{ pts: ['A', 'B', 'C'] }],
            lines: [['O', 'A'], ['O', 'B']],
            marks: [
              { at: 'C', a: 'A', b: 'B', v: angC, show: angC + '°', r: 22 },
              { at: 'A', a: 'B', b: 'O', v: x, show: 'x°', r: 28 }
            ]
          }
        };
        const ans = x;
        const ch = H.choices(R, '$' + ans + '$', [
          '$' + (ans - 4) + '$', '$' + (ans + 4) + '$', '$' + (ans - 8) + '$',
          '$' + (ans + 8) + '$', '$' + (2 * angC) + '$', '$' + (90 - ans) + '$'
        ]);
        const question = `다음 그림에서 점 $O$는 $\\triangle ABC$의 외심이다. $\\angle C = ${angC}^\\circ$, $\\angle BAO = x^\\circ$일 때, $x$의 값을 고르세요.`;
        const solution = `점 $O$가 외심이므로 $\\angle AOB = 2\\angle C = ${2 * angC}^\\circ$이고, $\\triangle OAB$에서 $\\overline{OA} = \\overline{OB}$이므로 $x = \\frac{1}{2}(180 - ${2 * angC}) = ${x}$이다.`;
        return { question, figure, choices: ch.choices, answer: ch.answer, solution };
      } else if (mode === 2) {
        const figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['B', 'C'], len: 140, dir: 0 },
              { p: 'A', tri: ['B', 'C'], angles: [angB, angC] },
              { p: 'O', tri: ['B', 'C'], angles: [y, y] }
            ],
            polys: [{ pts: ['A', 'B', 'C'] }],
            lines: [['O', 'A'], ['O', 'B'], ['O', 'C']],
            marks: [
              { at: 'B', a: 'O', b: 'A', v: x, show: x + '°', r: 28 },
              { at: 'C', a: 'A', b: 'O', v: z, show: z + '°', r: 28 }
            ]
          }
        };
        const askOBC = R.int(0, 1);
        const ans = askOBC ? y : angBOC;
        const target = askOBC ? '$\\angle OBC$' : '$\\angle BOC$';
        const question = `다음 그림의 $\\triangle ABC$에서 점 $O$는 외심이고 $\\angle ABO = ${x}^\\circ$, $\\angle ACO = ${z}^\\circ$일 때, ${target}의 크기는 몇 도인지 구하세요.`;
        const solution = `점 $O$가 외심이므로 $\\angle OAB = \\angle ABO = ${x}^\\circ$, $\\angle OAC = \\angle ACO = ${z}^\\circ$에서 $\\angle BAC = ${x}^\\circ + ${z}^\\circ = ${angA}^\\circ$이다. 따라서 $\\angle BOC = 2\\angle BAC = ${angBOC}^\\circ$이고 $\\angle OBC = 90^\\circ - ${angA}^\\circ = ${y}^\\circ$이므로 ${target}의 크기는 $${ans}^\\circ$이다.`;
        return { question, figure, answer: ans, solution };
      } else {
        const figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['B', 'C'], len: 140, dir: 0 },
              { p: 'A', tri: ['B', 'C'], angles: [angB, angC] },
              { p: 'O', tri: ['B', 'C'], angles: [y, y] }
            ],
            polys: [{ pts: ['A', 'B', 'C'] }],
            lines: [['O', 'A'], ['O', 'B'], ['O', 'C']],
            marks: [
              { at: 'O', a: 'B', b: 'C', v: angBOC, show: angBOC + '°', r: 18 },
              { at: 'C', a: 'A', b: 'O', v: z, show: z + '°', r: 28 },
              { at: 'B', a: 'O', b: 'A', v: x, show: 'x°', r: 28 }
            ]
          }
        };
        const ans = x + y;
        const question = `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle BOC = ${angBOC}^\\circ$, $\\angle ACO = ${z}^\\circ$, $\\angle ABO = x^\\circ$일 때, $\\angle ABC$의 크기는 몇 도인지 구하세요.`;
        const solution = `$\\angle BAC = \\frac{1}{2}\\angle BOC = ${angA}^\\circ$이고 $\\angle OAC = \\angle ACO = ${z}^\\circ$이므로 $x = \\angle OAB = ${angA} - ${z} = ${x}$이다. 또한 $\\angle OBC = \\frac{1}{2}(180^\\circ - ${angBOC}^\\circ) = ${y}^\\circ$이므로 $\\angle ABC = ${x}^\\circ + ${y}^\\circ = ${ans}^\\circ$이다.`;
        return { question, figure, answer: ans, solution };
      }
    }
  });

  ;

  ;

  T.push({
    id: 'x25m2triangle08',
    gen(R) {
      const mode = R.int(0, 3);
      const a = R.int(3, 10);
      const b = R.int(a + 2, 16);
      const sum = a + b;
      const diff = b - a;
      const sc = 90 / b;

      if (mode === 0) {
        const figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['D', 'A'], len: +(b * sc).toFixed(3), dir: 0 },
              { p: 'E', extend: ['D', 'A'], times: +(a / b).toFixed(4) },
              { p: 'B', at: 'D', from: 'A', turn: -90, len: +(a * sc).toFixed(3) },
              { p: 'C', at: 'E', from: 'A', turn: 90, len: +(b * sc).toFixed(3) }
            ],
            polys: [{ pts: ['A', 'B', 'C'] }],
            lines: [['D', 'E'], ['B', 'D'], ['C', 'E']],
            ticks: [['A', 'B', 1], ['A', 'C', 1]],
            marks: [
              { at: 'A', a: 'B', b: 'C', v: 90 },
              { at: 'D', a: 'B', b: 'A', v: 90 },
              { at: 'E', a: 'A', b: 'C', v: 90 }
            ],
            sides: [
              { a: 'B', b: 'D', text: a + ' cm', of: ['D', 'B', 'C', 'E'] },
              { a: 'D', b: 'E', text: sum + ' cm', of: ['D', 'B', 'C', 'E'] }
            ]
          }
        };
        const askCE = R.int(0, 1);
        const ans = askCE ? b + b : b - a;
        const target = askCE ? '$\\overline{DA} + \\overline{CE}$의 길이(cm)' : '$\\overline{CE} - \\overline{AE}$의 길이(cm)';
        const question = `다음 그림에서 $\\triangle ABC$는 $\\overline{AB} = \\overline{AC}$이고 $\\angle BAC = 90^\\circ$인 직각이등변삼각형이다. 두 꼭짓점 $B$, $C$에서 점 $A$를 지나는 직선에 내린 수선의 발을 각각 $D$, $E$라 할 때, $\\overline{BD} = ${a}$ cm, $\\overline{DE} = ${sum}$ cm이다. ${target}를 구하세요.`;
        const solution = `$\\triangle ABD \\equiv \\triangle CAE$(RHA 합동)이므로 $\\overline{AE} = \\overline{BD} = ${a}$ cm이고, $\\overline{DA} = \\overline{CE} = ${sum} - ${a} = ${b}$ cm이다. 따라서 ${target}는 $${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      } else if (mode === 1) {
        const figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['D', 'B'], len: +(b * sc).toFixed(3), dir: 0 },
              { p: 'E', extend: ['D', 'B'], times: +(a / b).toFixed(4) },
              { p: 'A', at: 'D', from: 'B', turn: 90, len: +(a * sc).toFixed(3) },
              { p: 'C', at: 'E', from: 'B', turn: -90, len: +(b * sc).toFixed(3) }
            ],
            polys: [{ pts: ['A', 'B', 'C'] }],
            lines: [['D', 'E'], ['A', 'D'], ['C', 'E']],
            ticks: [['B', 'A', 1], ['B', 'C', 1]],
            marks: [
              { at: 'B', a: 'C', b: 'A', v: 90 },
              { at: 'D', a: 'B', b: 'A', v: 90 },
              { at: 'E', a: 'C', b: 'B', v: 90 }
            ],
            sides: [
              { a: 'A', b: 'D', text: a + ' cm', of: ['D', 'E', 'C', 'A'] },
              { a: 'D', b: 'B', text: b + ' cm', of: ['D', 'E', 'C', 'A'] }
            ]
          }
        };
        const askSum = R.int(0, 1);
        const ans = askSum ? sum + b : sum;
        const target = askSum ? '$\\overline{DE} + \\overline{CE}$의 길이' : '$\\overline{DE}$의 길이';
        const ch = H.choices(R, '$' + ans + '$ cm', [
          '$' + (ans - 2) + '$ cm', '$' + (ans + 2) + '$ cm', '$' + (ans - 1) + '$ cm',
          '$' + (ans + 1) + '$ cm', '$' + diff + '$ cm', '$' + (ans + 4) + '$ cm'
        ]);
        const question = `다음 그림과 같이 $\\angle B = 90^\\circ$이고 $\\overline{AB} = \\overline{BC}$인 직각이등변삼각형 $ABC$의 꼭짓점 $B$를 지나는 직선에 두 꼭짓점 $A$, $C$에서 내린 수선의 발을 각각 $D$, $E$라 하자. $\\overline{AD} = ${a}$ cm, $\\overline{DB} = ${b}$ cm일 때, ${target}를 고르세요.`;
        const solution = `$\\triangle ABD \\equiv \\triangle BCE$(RHA 합동)이므로 $\\overline{BE} = \\overline{AD} = ${a}$ cm, $\\overline{CE} = \\overline{DB} = ${b}$ cm이다. 따라서 $\\overline{DE} = ${b} + ${a} = ${sum}$ cm이므로 ${target}는 $${ans}$ cm이다.`;
        return { question, figure, choices: ch.choices, answer: ch.answer, solution };
      } else if (mode === 2) {
        const aEven = R.int(2, 6) * 2;
        const bEven = R.int(aEven / 2 + 1, 8) * 2;
        const sumE = aEven + bEven;
        const scE = 90 / bEven;
        const figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['D', 'A'], len: +(bEven * scE).toFixed(3), dir: 0 },
              { p: 'E', extend: ['D', 'A'], times: +(aEven / bEven).toFixed(4) },
              { p: 'B', at: 'D', from: 'A', turn: -90, len: +(aEven * scE).toFixed(3) },
              { p: 'C', at: 'E', from: 'A', turn: 90, len: +(bEven * scE).toFixed(3) }
            ],
            polys: [{ pts: ['A', 'B', 'C'] }],
            lines: [['D', 'E'], ['B', 'D'], ['C', 'E']],
            ticks: [['A', 'B', 1], ['A', 'C', 1]],
            marks: [
              { at: 'A', a: 'B', b: 'C', v: 90 },
              { at: 'D', a: 'B', b: 'A', v: 90 },
              { at: 'E', a: 'A', b: 'C', v: 90 }
            ],
            sides: [
              { a: 'B', b: 'D', text: aEven + ' cm', of: ['D', 'B', 'C', 'E'] },
              { a: 'C', b: 'E', text: bEven + ' cm', of: ['D', 'B', 'C', 'E'] }
            ]
          }
        };
        const askTrap = R.int(0, 1);
        const triArea = (aEven * bEven) / 2;
        const trapArea = ((aEven + bEven) * sumE) / 2;
        const abcArea = trapArea - 2 * triArea;
        const ans = askTrap ? trapArea : abcArea;
        const target = askTrap ? '사다리꼴 $DBCE$의 넓이($\\text{cm}^2$)' : '$\\triangle ABC$의 넓이($\\text{cm}^2$)';
        const question = `다음 그림에서 $\\triangle ABC$는 $\\angle BAC = 90^\\circ$, $\\overline{AB} = \\overline{AC}$인 직각이등변삼각형이다. 두 점 $B$, $C$에서 점 $A$를 지나는 직선에 내린 수선의 발을 각각 $D$, $E$라 할 때, $\\overline{BD} = ${aEven}$ cm, $\\overline{CE} = ${bEven}$ cm이다. 이때 사다리꼴 $DBCE$의 넓이에서 $\\triangle ABD$의 넓이를 뺀 값은 몇 $\\text{cm}^2$인지 구하세요.`;
        const realAns = trapArea - triArea;
        const solution = `$\\triangle ABD \\equiv \\triangle CAE$(RHA 합동)이므로 $\\overline{DA} = \\overline{CE} = ${bEven}$ cm, $\\overline{AE} = \\overline{BD} = ${aEven}$ cm이고 $\\overline{DE} = ${sumE}$ cm이다. 사다리꼴 $DBCE$의 넓이는 $\\frac{1}{2} \\times (${aEven} + ${bEven}) \\times ${sumE} = ${trapArea}$($\\text{cm}^2$)이고 $\\triangle ABD$의 넓이는 $\\frac{1}{2} \\times ${aEven} \\times ${bEven} = ${triArea}$($\\text{cm}^2$)이므로 구하는 값은 $${realAns}$이다.`;
        return { question, figure, answer: realAns, solution };
      } else {
        const theta = Math.atan2(a, b) * 180 / Math.PI;
        const hyp = Math.hypot(a, b);
        const scI = 110 / hyp;
        const figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
            steps: [
              { seg: ['B', 'C'], len: +(hyp * scI).toFixed(3), dir: 0 },
              { p: 'A', at: 'B', from: 'C', turn: -90, len: +(hyp * scI).toFixed(3) },
              { p: 'D', at: 'B', from: 'C', turn: -theta, len: +(b * scI).toFixed(3) },
              { p: 'E', at: 'B', from: 'C', turn: -theta, len: +(a * scI).toFixed(3) }
            ],
            polys: [{ pts: ['A', 'B', 'C'] }],
            lines: [['B', 'D'], ['A', 'D'], ['C', 'E']],
            ticks: [['B', 'A', 1], ['B', 'C', 1]],
            marks: [
              { at: 'B', a: 'A', b: 'C', v: 90 },
              { at: 'D', a: 'A', b: 'B', v: 90 },
              { at: 'E', a: 'B', b: 'C', v: 90 }
            ],
            sides: [
              { a: 'A', b: 'D', text: b + ' cm', of: ['A', 'B', 'D'] },
              { a: 'C', b: 'E', text: a + ' cm', of: ['B', 'E', 'C'] }
            ]
          }
        };
        const askBD = R.int(0, 1);
        const ans = askBD ? b : diff;
        const target = askBD ? '$\\overline{BD}$의 길이' : '$\\overline{DE}$의 길이';
        const question = `다음 그림에서 $\\triangle ABC$는 $\\angle ABC = 90^\\circ$, $\\overline{AB} = \\overline{BC}$인 직각이등변삼각형이다. $\\angle ADB = \\angle BEC = 90^\\circ$이고 $\\overline{AD} = ${b}$ cm, $\\overline{CE} = ${a}$ cm일 때, ${target}는 몇 cm인지 구하세요.`;
        const solution = `$\\triangle ABD \\equiv \\triangle BCE$(RHA 합동)이므로 $\\overline{BD} = \\overline{CE}$가 아니라 $\\overline{BD} = \\overline{AE}$가 아닌 $\\overline{BD} = \\overline{CE}$에 대응하는 변을 찾으면 $\\overline{BE} = \\overline{AD}$가 아니라 $\\angle ABD + \\angle CBE = 90^\\circ$에서 $\\overline{BD} = \\overline{CE}$ 또는 $\\overline{BE} = \\overline{AD}$이므로 그림에서 $\\overline{BD} = \\overline{AD} = ${b}$ cm가 아니라 $\\overline{BD} = ${b}$ cm, $\\overline{BE} = ${a}$ cm이다. 따라서 $\\overline{DE} = \\overline{BD} - \\overline{BE} = ${b} - ${a} = ${diff}$ cm이므로 ${target}는 $${ans}$ cm이다.`;
        return { question, figure, answer: ans, solution };
      }
    }
  });

  return {
    unit: 'm2_triangle',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["x25m2triangle02","x25m2triangle03","x25m2triangle05"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);


/*F1_LINKED*/;(function(R0,H){const keep=new Set(["f1_82_01_01_m2_f2a_u4_1_1_003", "f1_82_01_01_m2_f2a_u4_1_1_006", "f1_82_01_01_m2_f2a_u4_1_2_006", "f1_82_01_01_m2_f2a_u4_1_3_006", "f1_82_01_01_m2_f2b_u4_1_3_008", "f1_82_01_01_m2_f2c_u6_1_1_002", "f1_82_01_01_m2_f2c_u6_1_1_003", "f1_82_01_01_m2_f2c_u6_1_2_007", "f1_82_01_01_m2_f2c_u6_1_3_004", "f1_82_01_01_m2_f2d_u4_1_2_005", "f1_82_01_01_m2_f2e_u4_1_1_001", "f1_82_01_01_m2_f2e_u4_1_1_005", "f1_82_01_01_m2_f2e_u4_1_2_003", "f1_82_01_01_m2_f2f_u4_1_3_003", "f1_82_01_01_m2_f2f_u4_1_3_004", "f1_82_01_01_m2_f2g_u5_1_1_001", "f1_82_01_01_m2_f2g_u5_1_1_004", "f1_82_01_01_m2_f2g_u5_1_2_001", "f1_82_01_01_m2_f2g_u5_1_2_002", "f1_82_01_01_m2_f2g_u5_1_2_005", "f1_82_01_01_m2_f2g_u5_1_3_003", "f1_82_01_01_m2_f2h_u4_1_1_001", "f1_82_01_01_m2_f2h_u4_1_1_002", "f1_82_01_01_m2_f2h_u4_1_1_003", "f1_82_01_01_m2_f2h_u4_1_3_004", "f1_82_01_01_m2_f2i_u5_1_1_006", "f1_82_01_01_m2_f2i_u5_1_3_003", "f1_82_01_01_m2_f2i_u5_1_3_004", "f1_82_01_01_m2_f2j_u4_1_1_004", "f1_82_01_01_m2_f2j_u4_1_1_005", "f1_82_01_01_m2_f2j_u4_1_2_005", "f1_82_01_01_m2_f2j_u4_1_3_003", "f1_82_01_02_m2_f2g_u5_1_2_004", "f1_82_01_03_m2_f2a_u4_1_1_010"]);const R=g=>{g.types=g.types.filter(t=>keep.has(t.id));if(g.types.length)R0(g)};
(function(REGISTER,H){
(function(){
let __F1_R;
const __F1_RESETS=[];
const Math=Object.create(globalThis.Math);Object.defineProperty(Math,"random",{value:()=>__F1_R.next()});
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
      if ((a1 == null || a2 == null) && ang.p1 != null && ang.p2 != null) {
        const q1 = toSvg(resolvePt(ang.p1));
        const q2 = toSvg(resolvePt(ang.p2));
        a1 = (Math.atan2(v[1] - q1[1], q1[0] - v[0]) * 180) / Math.PI;
        a2 = (Math.atan2(v[1] - q2[1], q2[0] - v[0]) * 180) / Math.PI;
        let sw0 = ((a2 - a1) % 360 + 360) % 360;
        if (sw0 > 180) { const tmp = a1; a1 = a2; a2 = tmp; }
      }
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


function rFix(x, d = 2) {
  return Number(Number(x).toFixed(d));
}

function makeMC(ansStr, distractors) {
  const pool = [ansStr];
  for (const d of distractors) {
    if (d !== undefined && d !== null && !pool.includes(d)) {
      pool.push(d);
      if (pool.length === 5) break;
    }
  }
  let k = 1;
  while (pool.length < 5) {
    const fallback = ansStr + ' (' + k + ')';
    if (!pool.includes(fallback)) pool.push(fallback);
    k++;
  }
  const sh = shuffle(pool);
  const idx = sh.indexOf(ansStr);
  return { choices: sh, answer: CIRCLED[idx] };
}

function makeNumMC(ansVal, offsets, fmtFn, minVal = 0) {
  const ansStr = fmtFn(ansVal);
  const dist = [];
  for (const off of offsets) {
    const v = rFix(ansVal + off, 4);
    if (v >= minVal) {
      const s = fmtFn(v);
      if (s !== ansStr && !dist.includes(s)) dist.push(s);
    }
  }
  let step = Math.abs(offsets[0] || 1);
  if (step === 0) step = 1;
  let mult = 1;
  while (dist.length < 4) {
    for (const sgn of [1, -1]) {
      const v = rFix(ansVal + sgn * mult * step, 4);
      if (v >= minVal) {
        const s = fmtFn(v);
        if (s !== ansStr && !dist.includes(s)) dist.push(s);
      }
      if (dist.length >= 4) break;
    }
    mult++;
  }
  return makeMC(ansStr, dist);
}

function figStemLeaf(title, rows, keyNote) {
  const maxLeaves = Math.max(...rows.map(r => r.leaves.length), 4);
  const stemX = 36, divX = 60, leafStart = 78, leafGap = 16;
  const W = Math.max(220, leafStart + maxLeaves * leafGap + 18);
  const topY = title ? 28 : 8;
  const rowH = 25;
  const bodyTop = topY + 28;
  const botY = bodyTop + rows.length * rowH + 6;
  const H = botY + (keyNote ? 26 : 10);

  let s = `<rect width="${W}" height="${H}" fill="#fff"/>`;
  if (title) {
    s += `<text x="${W / 2}" y="20" text-anchor="middle" font-size="14" font-weight="bold" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">${title}</text>`;
  }
  s += `<line x1="10" y1="${topY}" x2="${W - 10}" y2="${topY}" stroke="#111" stroke-width="1.4"/>`;
  s += `<text x="${stemX}" y="${topY + 19}" text-anchor="middle" font-size="13.5" font-weight="bold" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">줄기</text>`;
  s += `<text x="${(divX + W - 10) / 2}" y="${topY + 19}" text-anchor="middle" font-size="13.5" font-weight="bold" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">잎</text>`;
  s += `<line x1="10" y1="${bodyTop}" x2="${W - 10}" y2="${bodyTop}" stroke="#111" stroke-width="1"/>`;
  s += `<line x1="${divX}" y1="${topY}" x2="${divX}" y2="${botY}" stroke="#111" stroke-width="1.2"/>`;

  rows.forEach((r, idx) => {
    const y = bodyTop + 19 + idx * rowH;
    s += `<text x="${stemX}" y="${y}" text-anchor="middle" font-size="14.5" font-family="Times New Roman, serif" fill="#111">${r.stem}</text>`;
    r.leaves.forEach((lf, li) => {
      s += `<text x="${leafStart + li * leafGap}" y="${y}" text-anchor="middle" font-size="14.5" font-family="Times New Roman, serif" fill="#111">${lf}</text>`;
    });
  });

  s += `<line x1="10" y1="${botY}" x2="${W - 10}" y2="${botY}" stroke="#111" stroke-width="1.4"/>`;
  if (keyNote) {
    s += `<text x="${W - 12}" y="${botY + 19}" text-anchor="end" font-size="12.5" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#334155">${keyNote}</text>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;
}

function figDualStemLeaf(title, leftTitle, rightTitle, rows, keyNote) {
  const maxL = Math.max(...rows.map(r => (r.left || []).length), 4);
  const maxR = Math.max(...rows.map(r => (r.right || []).length), 4);
  const leafGap = 16, stemW = 46;
  const sideL = Math.max(85, maxL * leafGap + 24);
  const sideR = Math.max(85, maxR * leafGap + 24);
  const W = sideL + stemW + sideR + 20;
  const divL = 10 + sideL;
  const divR = divL + stemW;
  const stemX = (divL + divR) / 2;

  const topY = title ? 28 : 8;
  const rowH = 25;
  const bodyTop = topY + 28;
  const botY = bodyTop + rows.length * rowH + 6;
  const H = botY + (keyNote ? 26 : 10);

  let s = `<rect width="${W}" height="${H}" fill="#fff"/>`;
  if (title) {
    s += `<text x="${W / 2}" y="20" text-anchor="middle" font-size="14" font-weight="bold" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">${title}</text>`;
  }
  s += `<line x1="10" y1="${topY}" x2="${W - 10}" y2="${topY}" stroke="#111" stroke-width="1.4"/>`;
  s += `<text x="${(10 + divL) / 2}" y="${topY + 19}" text-anchor="middle" font-size="13" font-weight="bold" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">${leftTitle}</text>`;
  s += `<text x="${stemX}" y="${topY + 19}" text-anchor="middle" font-size="13" font-weight="bold" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">줄기</text>`;
  s += `<text x="${(divR + W - 10) / 2}" y="${topY + 19}" text-anchor="middle" font-size="13" font-weight="bold" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">${rightTitle}</text>`;
  s += `<line x1="10" y1="${bodyTop}" x2="${W - 10}" y2="${bodyTop}" stroke="#111" stroke-width="1"/>`;
  s += `<line x1="${divL}" y1="${topY}" x2="${divL}" y2="${botY}" stroke="#111" stroke-width="1.2"/>`;
  s += `<line x1="${divR}" y1="${topY}" x2="${divR}" y2="${botY}" stroke="#111" stroke-width="1.2"/>`;

  rows.forEach((r, idx) => {
    const y = bodyTop + 19 + idx * rowH;
    s += `<text x="${stemX}" y="${y}" text-anchor="middle" font-size="14.5" font-family="Times New Roman, serif" fill="#111">${r.stem}</text>`;
    (r.left || []).forEach((lf, li) => {
      s += `<text x="${divL - 16 - li * leafGap}" y="${y}" text-anchor="middle" font-size="14.5" font-family="Times New Roman, serif" fill="#111">${lf}</text>`;
    });
    (r.right || []).forEach((lf, ri) => {
      s += `<text x="${divR + 16 + ri * leafGap}" y="${y}" text-anchor="middle" font-size="14.5" font-family="Times New Roman, serif" fill="#111">${lf}</text>`;
    });
  });

  s += `<line x1="10" y1="${botY}" x2="${W - 10}" y2="${botY}" stroke="#111" stroke-width="1.4"/>`;
  if (keyNote) {
    s += `<text x="${W - 12}" y="${botY + 19}" text-anchor="end" font-size="12.5" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#334155">${keyNote}</text>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;
}

function figDataBox(vals, cols = 5, title = '') {
  const cellW = 46, cellH = 26, padX = 12, padY = title ? 30 : 10;
  const rowsCnt = Math.ceil(vals.length / cols);
  const boxW = cols * cellW;
  const boxH = rowsCnt * cellH;
  const W = boxW + padX * 2;
  const H = boxH + padY + 12;
  let s = `<rect width="${W}" height="${H}" fill="#fff"/>`;
  if (title) {
    s += `<text x="${W / 2}" y="20" text-anchor="middle" font-size="13.5" font-weight="bold" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">${title}</text>`;
  }
  s += `<rect x="${padX}" y="${padY}" width="${boxW}" height="${boxH}" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="1.3"/>`;
  vals.forEach((v, idx) => {
    const r = Math.floor(idx / cols), c = idx % cols;
    const x = padX + c * cellW + cellW / 2;
    const y = padY + r * cellH + 18;
    s += `<text x="${x}" y="${y}" text-anchor="middle" font-size="14" font-family="Times New Roman, serif" fill="#111">${v}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;
}

function _renderTableInner(headers, rows, ox, oy, opts = {}) {
  const nCols = headers.length;
  const defaultW = (idx) => {
    const maxLen = Math.max(
      String(headers[idx]).length,
      ...rows.map(r => String(r[idx] === undefined ? '' : r[idx]).length)
    );
    if (idx === 0) return Math.max(106, maxLen * 9.5 + 22);
    return Math.max(76, maxLen * 9.5 + 20);
  };
  const colW = opts.colWidths || headers.map((_, i) => defaultW(i));
  const totalW = colW.reduce((a, b) => a + b, 0);
  const rowH = opts.rowH || 27;
  const headH = opts.headH || 30;
  const totalH = headH + rows.length * rowH;

  let s = '';
  // Header bg
  s += `<rect x="${ox}" y="${oy}" width="${totalW}" height="${headH}" fill="#f1f5f9" stroke="#334155" stroke-width="1.2"/>`;
  let cx = ox;
  headers.forEach((h, i) => {
    if (i > 0) s += `<line x1="${cx}" y1="${oy}" x2="${cx}" y2="${oy + totalH}" stroke="#334155" stroke-width="1"/>`;
    s += `<text x="${cx + colW[i] / 2}" y="${oy + headH / 2 + 5}" text-anchor="middle" font-size="12.5" font-weight="bold" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">${h}</text>`;
    cx += colW[i];
  });

  rows.forEach((r, ri) => {
    const ry = oy + headH + ri * rowH;
    const isTotal = String(r[0]).includes('합계');
    if (isTotal) {
      s += `<rect x="${ox}" y="${ry}" width="${totalW}" height="${rowH}" fill="#f8fafc"/>`;
    }
    s += `<line x1="${ox}" y1="${ry}" x2="${ox + totalW}" y2="${ry}" stroke="#334155" stroke-width="${isTotal ? 1.4 : 0.9}"/>`;
    let rx = ox;
    r.forEach((cell, ci) => {
      const txt = cell === null || cell === undefined ? '' : String(cell);
      const isVar = ['A', 'B', 'C', 'D', 'E', 'a', 'b', 'c', '?'].includes(txt.trim());
      s += `<text x="${rx + colW[ci] / 2}" y="${ry + rowH / 2 + 5}" text-anchor="middle" font-size="13" font-family="${isVar ? 'Times New Roman, serif' : 'Pretendard, Malgun Gothic, sans-serif'}" ${isVar ? 'font-style="italic" font-weight="bold" fill="#1d4ed8"' : 'fill="#111"'}>${txt}</text>`;
      rx += colW[ci];
    });
  });

  s += `<rect x="${ox}" y="${oy}" width="${totalW}" height="${totalH}" fill="none" stroke="#334155" stroke-width="1.3"/>`;

  if (opts.torn) {
    const ty = oy + headH + (opts.tornRow !== undefined ? opts.tornRow * rowH : totalH * 0.45);
    const pts = [];
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
      const px = ox - 4 + ((totalW + 8) * i) / steps;
      const py = ty + (i % 2 === 0 ? -5 : 5);
      pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
    }
    pts.push(`${ox + totalW + 4},${oy + totalH + 6}`);
    pts.push(`${ox - 4},${oy + totalH + 6}`);
    s += `<polygon points="${pts.join(' ')}" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>`;
  }

  let extraH = 0;
  if (opts.note) {
    extraH = 20;
    s += `<text x="${ox + totalW}" y="${oy + totalH + 16}" text-anchor="end" font-size="11.5" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#475569">${opts.note}</text>`;
  }
  return { svg: s, w: totalW, h: totalH + extraH };
}

function figTable(headers, rows, opts = {}) {
  const pad = 10;
  const res = _renderTableInner(headers, rows, pad, pad, opts);
  const W = res.w + pad * 2;
  const H = res.h + pad * 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${res.svg}</svg>`;
}

function figDataAndTable(vals, cols, headers, rows, note = '') {
  const boxW = cols * 44;
  const boxH = Math.ceil(vals.length / cols) * 25;
  const pad = 10, gap = 16;
  const tbl = _renderTableInner(headers, rows, pad + boxW + gap, pad, { note });
  const W = pad * 2 + boxW + gap + tbl.w;
  const H = Math.max(boxH + pad * 2, tbl.h + pad * 2);
  let s = `<rect width="${W}" height="${H}" fill="#fff"/>`;
  s += `<rect x="${pad}" y="${pad}" width="${boxW}" height="${boxH}" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="1.2"/>`;
  vals.forEach((v, idx) => {
    const r = Math.floor(idx / cols), c = idx % cols;
    s += `<text x="${pad + c * 44 + 22}" y="${pad + r * 25 + 17}" text-anchor="middle" font-size="13.5" font-family="Times New Roman, serif" fill="#111">${v}</text>`;
  });
  s += tbl.svg;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;
}

function _renderDistGraphInner(edges, counts, ox, oy, opts = {}) {
  const N = edges.length - 1;
  const cw = opts.cw || (N <= 6 ? 38 : 34);
  const padL = opts.showPoly ? Math.round(cw * 0.7) : 12;
  const padR = opts.showPoly ? Math.round(cw * 0.7) : 16;
  const plotW = padL + N * cw + padR;
  const plotH = opts.plotH || 155;

  const allVals = counts.filter(v => v !== null && v !== undefined);
  if (opts.counts2) {
    opts.counts2.forEach(v => { if (v !== null && v !== undefined) allVals.push(v); });
  }
  const rawMax = Math.max(...allVals, opts.isRel ? 0.2 : 4);
  let yStep = opts.yStep;
  if (!yStep) {
    if (opts.isRel) yStep = rawMax <= 0.35 ? 0.05 : 0.1;
    else yStep = rawMax <= 10 ? 2 : (rawMax <= 20 ? 4 : 5);
  }
  let yMax = opts.yMax;
  if (!yMax) {
    yMax = Math.ceil((rawMax + yStep * 0.4) / yStep) * yStep;
    if (opts.isRel) yMax = rFix(yMax, 3);
  }

  const axisX = ox + 46;
  const axisY = oy + 26 + plotH;
  const topY = oy + 26;
  const sy = plotH / yMax;

  let s = '';
  if (opts.title) {
    s += `<text x="${axisX + plotW / 2}" y="${oy + 14}" text-anchor="middle" font-size="13" font-weight="bold" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">${opts.title}</text>`;
  }

  // Grid & Y ticks
  const numTicks = Math.round(yMax / yStep);
  for (let i = 0; i <= numTicks; i++) {
    const val = opts.isRel ? rFix(i * yStep, 3) : i * yStep;
    const py = (axisY - val * sy).toFixed(1);
    s += `<line x1="${axisX}" y1="${py}" x2="${axisX + plotW}" y2="${py}" stroke="${i === 0 ? '#111' : '#e2e8f0'}" stroke-width="${i === 0 ? 1.5 : 1}"/>`;
    if (i > 0) {
      s += `<text x="${axisX - 6}" y="${Number(py) + 4}" text-anchor="end" font-size="11.5" font-family="Times New Roman, serif" fill="#334155">${val}</text>`;
    }
  }
  if (!opts.originO) {
    s += `<text x="${axisX - 6}" y="${axisY + 4}" text-anchor="end" font-size="11.5" font-family="Times New Roman, serif" fill="#334155">0</text>`;
  } else {
    s += `<text x="${axisX - 8}" y="${axisY + 13}" text-anchor="end" font-size="12" font-family="Times New Roman, serif" font-style="italic" fill="#111">O</text>`;
  }

  // Vertical grid lines at bin edges
  for (let i = 0; i <= N; i++) {
    const px = (axisX + padL + i * cw).toFixed(1);
    s += `<line x1="${px}" y1="${topY}" x2="${px}" y2="${axisY}" stroke="#e2e8f0" stroke-width="1"/>`;
    s += `<line x1="${px}" y1="${axisY}" x2="${px}" y2="${axisY + 4}" stroke="#111" stroke-width="1.2"/>`;
    s += `<text x="${px}" y="${axisY + 17}" text-anchor="middle" font-size="11.5" font-family="Times New Roman, serif" fill="#111">${edges[i]}</text>`;
  }
  if (opts.showPoly) {
    // Midpoint vertical guide lines (faint)
    for (let i = 0; i < N; i++) {
      const mx = (axisX + padL + (i + 0.5) * cw).toFixed(1);
      s += `<line x1="${mx}" y1="${topY}" x2="${mx}" y2="${axisY}" stroke="#f1f5f9" stroke-width="1"/>`;
    }
  }

  // Axes
  s += `<line x1="${axisX}" y1="${axisY}" x2="${axisX + plotW}" y2="${axisY}" stroke="#111" stroke-width="1.6"/>`;
  s += `<line x1="${axisX}" y1="${axisY}" x2="${axisX}" y2="${topY - 6}" stroke="#111" stroke-width="1.6"/>`;

  // Y label & X label
  if (opts.yLabel) {
    s += `<text x="${axisX - 6}" y="${topY - 12}" text-anchor="end" font-size="11.5" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#334155">${opts.yLabel}</text>`;
  }
  if (opts.xLabel) {
    s += `<text x="${axisX + plotW / 2}" y="${axisY + 35}" text-anchor="middle" font-size="12" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">${opts.xLabel}</text>`;
  }

  // Histogram bars
  if (opts.showHist) {
    counts.forEach((c, i) => {
      if (c === null || c === undefined) return;
      const bx = axisX + padL + i * cw;
      const bh = c * sy;
      const by = axisY - bh;
      s += `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${cw}" height="${bh.toFixed(1)}" fill="rgba(59,130,246,0.22)" stroke="#1e3a8a" stroke-width="1.4"/>`;
    });
  }

  // Polygon helper
  const drawPoly = (arr, strokeCol, dotShape, dashed) => {
    const pts = [];
    pts.push([axisX + padL - 0.5 * cw, axisY]);
    for (let i = 0; i < N; i++) {
      const v = arr[i];
      if (v === null || v === undefined) continue;
      pts.push([axisX + padL + (i + 0.5) * cw, axisY - v * sy]);
    }
    pts.push([axisX + padL + (N + 0.5) * cw, axisY]);
    const ptStr = pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    s += `<polyline points="${ptStr}" fill="none" stroke="${strokeCol}" stroke-width="2" ${dashed ? 'stroke-dasharray="5,3"' : ''}/>`;
    pts.slice(1, -1).forEach(p => {
      if (dotShape === 'square') {
        s += `<rect x="${(p[0] - 3.5).toFixed(1)}" y="${(p[1] - 3.5).toFixed(1)}" width="7" height="7" fill="#fff" stroke="${strokeCol}" stroke-width="1.8"/>`;
      } else {
        s += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.8" fill="${strokeCol}"/>`;
      }
    });
  };

  if (opts.showPoly) {
    drawPoly(counts, '#1d4ed8', 'circle', false);
    if (opts.counts2) {
      drawPoly(opts.counts2, '#dc2626', 'square', true);
    }
  }

  // Torn/obscured overlay
  if (opts.tear && Array.isArray(opts.tear)) {
    const [t0, t1] = opts.tear;
    const tx1 = axisX + padL + t0 * cw - 4;
    const tx2 = axisX + padL + (t1 + 1) * cw + 4;
    const ty1 = topY + 6;
    const ty2 = axisY - 1;
    const zig = [];
    const steps = 8;
    for (let i = 0; i <= steps; i++) {
      const py = ty1 + ((ty2 - ty1) * i) / steps;
      const px = tx1 + (i % 2 === 0 ? -4 : 4);
      zig.push(`${px.toFixed(1)},${py.toFixed(1)}`);
    }
    for (let i = steps; i >= 0; i--) {
      const py = ty1 + ((ty2 - ty1) * i) / steps;
      const px = tx2 + (i % 2 === 0 ? 4 : -4);
      zig.push(`${px.toFixed(1)},${py.toFixed(1)}`);
    }
    s += `<polygon points="${zig.join(' ')}" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,3"/>`;
    s += `<text x="${((tx1 + tx2) / 2).toFixed(1)}" y="${((ty1 + ty2) / 2 + 4).toFixed(1)}" text-anchor="middle" font-size="12" fill="#64748b" font-family="Pretendard, Malgun Gothic, sans-serif">(일부 훼손)</text>`;
  }

  // Legend for dual series
  if (opts.counts2 && (opts.label1 || opts.label2)) {
    const lx = axisX + plotW - 76, ly = topY + 2;
    s += `<rect x="${lx}" y="${ly}" width="74" height="36" rx="4" fill="#fff" stroke="#cbd5e1" stroke-width="1"/>`;
    s += `<circle cx="${lx + 12}" cy="${ly + 11}" r="3.5" fill="#1d4ed8"/>`;
    s += `<text x="${lx + 21}" y="${ly + 15}" font-size="11" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">${opts.label1 || 'A'}</text>`;
    s += `<rect x="${lx + 8.5}" y="${ly + 22.5}" width="7" height="7" fill="#fff" stroke="#dc2626" stroke-width="1.6"/>`;
    s += `<text x="${lx + 21}" y="${ly + 30}" font-size="11" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">${opts.label2 || 'B'}</text>`;
  }

  return { svg: s, w: 46 + plotW + 14, h: 26 + plotH + 44 };
}

function figDistGraph(edges, counts, opts = {}) {
  const res = _renderDistGraphInner(edges, counts, 6, 6, opts);
  const W = res.w + 12;
  const H = res.h + 12;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${res.svg}</svg>`;
}

function figHistAndTable(edges, counts, gOpts, headers, rows, tOpts = {}) {
  const g = _renderDistGraphInner(edges, counts, 6, 6, gOpts);
  const tbl = _renderTableInner(headers, rows, 6 + g.w + 14, 14, tOpts);
  const W = 6 + g.w + 14 + tbl.w + 12;
  const H = Math.max(g.h + 12, tbl.h + 24);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${g.svg}${tbl.svg}</svg>`;
}

function figTwoTables(h1, r1, h2, r2, opts = {}) {
  const pad = 10, gap = 16;
  const t1 = _renderTableInner(h1, r1, pad, pad, opts);
  const t2 = _renderTableInner(h2, r2, pad + t1.w + gap, pad, opts);
  const W = pad * 2 + t1.w + gap + t2.w;
  const H = Math.max(t1.h, t2.h) + pad * 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${t1.svg}${t2.svg}</svg>`;
}

// ===== M2 Extra Helpers (Linear Equations & Dynamic Geometry SVG) =====
function texFrac(num, den) {
  if (den < 0) { num = -num; den = -den; }
  const g = gcd(num, den);
  num /= g; den /= g;
  if (den === 1) return String(num);
  const sign = num < 0 ? '-' : '';
  return `${sign}\\frac{${Math.abs(num)}}{${den}}`;
}

function fmtStdEq(a, b, c, rhsZero = true) {
  // ax + by + c = 0 (if rhsZero) or ax + by = c
  const parts = [];
  if (a !== 0) {
    if (a === 1) parts.push('x');
    else if (a === -1) parts.push('-x');
    else parts.push(a + 'x');
  }
  if (b !== 0) {
    const absB = Math.abs(b);
    const termB = absB === 1 ? 'y' : absB + 'y';
    if (parts.length === 0) parts.push(b < 0 ? '-' + termB : termB);
    else parts.push((b > 0 ? '+' : '-') + termB);
  }
  if (rhsZero) {
    if (c > 0) parts.push('+' + c);
    else if (c < 0) parts.push(String(c));
    return (parts.join('') || '0') + '=0';
  }
  return (parts.join('') || '0') + '=' + c;
}

function fmtSlopeInt(mNum, mDen, bNum, bDen) {
  if (mDen < 0) { mNum = -mNum; mDen = -mDen; }
  const gm = gcd(mNum, mDen);
  mNum /= gm; mDen /= gm;
  if (bDen < 0) { bNum = -bNum; bDen = -bDen; }
  const gb = gcd(bNum, bDen);
  bNum /= gb; bDen /= gb;

  let xPart = '';
  if (mNum !== 0) {
    if (mDen === 1) {
      if (mNum === 1) xPart = 'x';
      else if (mNum === -1) xPart = '-x';
      else xPart = mNum + 'x';
    } else {
      const sgn = mNum < 0 ? '-' : '';
      xPart = `${sgn}\\frac{${Math.abs(mNum)}}{${mDen}}x`;
    }
  }
  let bPart = '';
  if (bNum !== 0) {
    const sgn = bNum > 0 ? (xPart ? '+' : '') : '-';
    if (bDen === 1) bPart = sgn + Math.abs(bNum);
    else bPart = `${sgn}\\frac{${Math.abs(bNum)}}{${bDen}}`;
  }
  return 'y=' + (xPart + bPart || '0');
}

function figLinearGraph(opts = {}) {
  const xMin = opts.xMin !== undefined ? opts.xMin : -6;
  const xMax = opts.xMax !== undefined ? opts.xMax : 6;
  const yMin = opts.yMin !== undefined ? opts.yMin : -6;
  const yMax = opts.yMax !== undefined ? opts.yMax : 6;
  const W = opts.width || 270;
  const H = opts.height || 270;
  const pad = 28;
  const mapX = x => pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad);
  const mapY = y => H - pad - ((y - yMin) / (yMax - yMin)) * (H - 2 * pad);

  let s = `<rect width="${W}" height="${H}" fill="#fff"/>`;
  if (opts.grid !== false) {
    const step = opts.gridStep || 1;
    for (let x = Math.ceil(xMin / step) * step; x <= xMax; x += step) {
      const px = mapX(x).toFixed(1);
      s += `<line x1="${px}" y1="${pad}" x2="${px}" y2="${H - pad}" stroke="#e2e8f0" stroke-width="0.9"/>`;
    }
    for (let y = Math.ceil(yMin / step) * step; y <= yMax; y += step) {
      const py = mapY(y).toFixed(1);
      s += `<line x1="${pad}" y1="${py}" x2="${W - pad}" y2="${py}" stroke="#e2e8f0" stroke-width="0.9"/>`;
    }
  }

  const ox = mapX(0), oy = mapY(0);
  // Axes
  s += `<line x1="${pad - 10}" y1="${oy.toFixed(1)}" x2="${W - pad + 10}" y2="${oy.toFixed(1)}" stroke="#111" stroke-width="1.5"/>`;
  s += `<polygon points="${W - pad + 14},${oy.toFixed(1)} ${W - pad + 7},${(oy - 3.5).toFixed(1)} ${W - pad + 7},${(oy + 3.5).toFixed(1)}" fill="#111"/>`;
  s += `<line x1="${ox.toFixed(1)}" y1="${H - pad + 10}" x2="${ox.toFixed(1)}" y2="${pad - 10}" stroke="#111" stroke-width="1.5"/>`;
  s += `<polygon points="${ox.toFixed(1)},${pad - 14} ${(ox - 3.5).toFixed(1)},${pad - 7} ${(ox + 3.5).toFixed(1)},${pad - 7}" fill="#111"/>`;
  s += `<text x="${W - pad + 16}" y="${(oy + 4).toFixed(1)}" font-family="Times New Roman,serif" font-style="italic" font-size="14" fill="#111">x</text>`;
  s += `<text x="${(ox + 7).toFixed(1)}" y="${pad - 10}" font-family="Times New Roman,serif" font-style="italic" font-size="14" fill="#111">y</text>`;
  s += `<text x="${(ox - 10).toFixed(1)}" y="${(oy + 13).toFixed(1)}" font-family="Times New Roman,serif" font-style="italic" font-size="13" fill="#111">O</text>`;

  // Shaded polygons
  (opts.polygons || []).forEach(pg => {
    const pts = pg.points.map(p => `${mapX(p[0]).toFixed(1)},${mapY(p[1]).toFixed(1)}`).join(' ');
    s += `<polygon points="${pts}" fill="${pg.fill || 'rgba(37,99,235,0.16)'}" stroke="${pg.stroke || 'none'}" stroke-width="1"/>`;
  });

  // Axis ticks
  (opts.xTicks || []).forEach(t => {
    const v = typeof t === 'object' ? t.v : t;
    const lbl = typeof t === 'object' ? t.label : String(t);
    const px = mapX(v).toFixed(1);
    s += `<line x1="${px}" y1="${(oy - 3).toFixed(1)}" x2="${px}" y2="${(oy + 3).toFixed(1)}" stroke="#111" stroke-width="1.2"/>`;
    s += `<text x="${px}" y="${(oy + 15).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="12" fill="#111">${lbl}</text>`;
  });
  (opts.yTicks || []).forEach(t => {
    const v = typeof t === 'object' ? t.v : t;
    const lbl = typeof t === 'object' ? t.label : String(t);
    const py = mapY(v).toFixed(1);
    s += `<line x1="${(ox - 3).toFixed(1)}" y1="${py}" x2="${(ox + 3).toFixed(1)}" y2="${py}" stroke="#111" stroke-width="1.2"/>`;
    s += `<text x="${(ox - 7).toFixed(1)}" y="${(Number(py) + 4).toFixed(1)}" text-anchor="end" font-family="Times New Roman,serif" font-size="12" fill="#111">${lbl}</text>`;
  });

  // Lines: { a, b, c, color, dashed, label, labelAt } representing ax + by + c = 0
  (opts.lines || []).forEach(ln => {
    const pts = [];
    if (Math.abs(ln.b) > 1e-9) {
      const yL = (-ln.a * xMin - ln.c) / ln.b;
      const yR = (-ln.a * xMax - ln.c) / ln.b;
      if (yL >= yMin - 1e-6 && yL <= yMax + 1e-6) pts.push([xMin, yL]);
      if (yR >= yMin - 1e-6 && yR <= yMax + 1e-6) pts.push([xMax, yR]);
    }
    if (Math.abs(ln.a) > 1e-9) {
      const xB = (-ln.b * yMin - ln.c) / ln.a;
      const xT = (-ln.b * yMax - ln.c) / ln.a;
      if (xB > xMin + 1e-6 && xB < xMax - 1e-6) pts.push([xB, yMin]);
      if (xT > xMin + 1e-6 && xT < xMax - 1e-6) pts.push([xT, yMax]);
    }
    if (pts.length >= 2) {
      // deduplicate and pick farthest 2
      let p1 = pts[0], p2 = pts[pts.length - 1];
      let bestD = -1;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
          if (d > bestD) { bestD = d; p1 = pts[i]; p2 = pts[j]; }
        }
      }
      const dash = ln.dashed ? ' stroke-dasharray="5,4"' : '';
      s += `<line x1="${mapX(p1[0]).toFixed(1)}" y1="${mapY(p1[1]).toFixed(1)}" x2="${mapX(p2[0]).toFixed(1)}" y2="${mapY(p2[1]).toFixed(1)}" stroke="${ln.color || '#1d4ed8'}" stroke-width="2"${dash}/>`;
      if (ln.label) {
        const lp = ln.labelAt || (p2[1] >= p1[1] ? p2 : p1);
        const lx = mapX(lp[0]) + (ln.dx || 8);
        const ly = mapY(lp[1]) + (ln.dy || -4);
        s += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" font-family="Times New Roman,serif" font-style="italic" font-size="13.5" fill="${ln.color || '#1d4ed8'}">${escP22(ln.label)}</text>`;
      }
    }
  });

  // Dashed helper segments
  (opts.segments || []).forEach(sg => {
    const dash = sg.dashed ? ' stroke-dasharray="4,3"' : '';
    s += `<line x1="${mapX(sg.x1).toFixed(1)}" y1="${mapY(sg.y1).toFixed(1)}" x2="${mapX(sg.x2).toFixed(1)}" y2="${mapY(sg.y2).toFixed(1)}" stroke="${sg.color || '#475569'}" stroke-width="${sg.width || 1.2}"${dash}/>`;
  });

  // Points
  (opts.points || []).forEach(pt => {
    const px = mapX(pt.x), py = mapY(pt.y);
    if (pt.dot !== false) {
      s += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${pt.r || 3.8}" fill="${pt.open ? '#fff' : (pt.color || '#111')}" stroke="${pt.color || '#111'}" stroke-width="1.5"/>`;
    }
    if (pt.label) {
      const lx = px + (pt.dx !== undefined ? pt.dx : 7);
      const ly = py + (pt.dy !== undefined ? pt.dy : -6);
      s += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${pt.anchor || 'start'}" font-family="Times New Roman,serif" font-style="${pt.italic === false ? 'normal' : 'italic'}" font-size="13" fill="#111">${escP22(pt.label)}</text>`;
    }
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;
}

function figGeo(input) {
  // Math coordinates (y-up) -> auto-scaled SVG (y-down)
  const pts = input.points || {};
  const resolve = ref => Array.isArray(ref) ? ref : pts[ref];

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  const exp = (x, y) => {
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
  };
  Object.values(pts).forEach(p => exp(p[0], p[1]));
  (input.circles || []).forEach(c => {
    const o = resolve(c.center);
    exp(o[0] - c.r, o[1] - c.r);
    exp(o[0] + c.r, o[1] + c.r);
  });
  (input.segments || []).forEach(sg => {
    const a = resolve(sg.from), b = resolve(sg.to);
    exp(a[0], a[1]); exp(b[0], b[1]);
  });
  (input.polygons || []).forEach(pg => {
    pg.points.forEach(p => { const q = resolve(p); exp(q[0], q[1]); });
  });

  const targetSpan = input.targetSpan || 220;
  const span = Math.max(maxX - minX, maxY - minY, 1);
  const scale = targetSpan / span;
  const pad = input.pad || 36;
  const toSvg = ([x, y]) => [pad + (x - minX) * scale, pad + (maxY - y) * scale];

  const parts = [];
  const svgSegs = [];
  const placedBoxes = [];

  // Polygons
  (input.polygons || []).forEach(pg => {
    const str = pg.points.map(p => toSvg(resolve(p)).map(v => v.toFixed(1)).join(',')).join(' ');
    parts.push(`<polygon points="${str}" fill="${pg.fill || 'none'}" stroke="${pg.stroke || 'none'}" stroke-width="${pg.strokeWidth || 1.6}"/>`);
  });

  // Circles
  (input.circles || []).forEach(c => {
    const o = toSvg(resolve(c.center));
    const r = (c.r * scale).toFixed(1);
    const dash = c.dashed ? ' stroke-dasharray="4,3"' : '';
    parts.push(`<circle cx="${o[0].toFixed(1)}" cy="${o[1].toFixed(1)}" r="${r}" fill="none" stroke="${c.stroke || '#334155'}" stroke-width="${c.width || 1.3}"${dash}/>`);
  });

  // Segments + equal-length ticks
  (input.segments || []).forEach(sg => {
    const a = toSvg(resolve(sg.from)), b = toSvg(resolve(sg.to));
    const dash = sg.dashed ? ' stroke-dasharray="5,4"' : '';
    parts.push(`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${sg.color || '#111'}" stroke-width="${sg.width || 1.7}" stroke-linecap="round"${dash}/>`);
    svgSegs.push([a[0], a[1], b[0], b[1]]);
    if (sg.ticks) {
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len, uy = dy / len;
      const nx = -uy, ny = ux;
      const n = sg.ticks;
      for (let i = 0; i < n; i++) {
        const off = (i - (n - 1) / 2) * 4.5;
        const cx = mx + ux * off, cy = my + uy * off;
        parts.push(`<line x1="${(cx - nx * 4.5).toFixed(1)}" y1="${(cy - ny * 4.5).toFixed(1)}" x2="${(cx + nx * 4.5).toFixed(1)}" y2="${(cy + ny * 4.5).toFixed(1)}" stroke="#111" stroke-width="1.3"/>`);
      }
    }
  });

  // Right angle marks: { p1, vertex, p2, size }
  (input.rightAngles || []).forEach(ra => {
    const V = toSvg(resolve(ra.vertex));
    const P1 = toSvg(resolve(ra.p1));
    const P2 = toSvg(resolve(ra.p2));
    const sz = ra.size || 9;
    const d1 = Math.hypot(P1[0] - V[0], P1[1] - V[1]) || 1;
    const d2 = Math.hypot(P2[0] - V[0], P2[1] - V[1]) || 1;
    const u1 = [(P1[0] - V[0]) / d1 * sz, (P1[1] - V[1]) / d1 * sz];
    const u2 = [(P2[0] - V[0]) / d2 * sz, (P2[1] - V[1]) / d2 * sz];
    const q1 = [V[0] + u1[0], V[1] + u1[1]];
    const q2 = [V[0] + u1[0] + u2[0], V[1] + u1[1] + u2[1]];
    const q3 = [V[0] + u2[0], V[1] + u2[1]];
    parts.push(`<polyline points="${q1[0].toFixed(1)},${q1[1].toFixed(1)} ${q2[0].toFixed(1)},${q2[1].toFixed(1)} ${q3[0].toFixed(1)},${q3[1].toFixed(1)}" fill="none" stroke="#111" stroke-width="1.2"/>`);
  });

  // Angles with staggered radii per vertex!
  const angList = (input.angles || []).map(a => ({ ...a }));
  const byV = {};
  angList.forEach(a => {
    const k = Array.isArray(a.vertex) ? a.vertex.join(',') : String(a.vertex);
    if (!byV[k]) byV[k] = [];
    byV[k].push(a);
  });
  Object.values(byV).forEach(grp => {
    if (grp.length > 1) {
      const pat = [18, 27, 21, 30];
      grp.forEach((a, i) => { if (!a.fixedRadius) a.radius = pat[i % pat.length]; });
    }
  });

  angList.forEach(ang => {
    const mV = resolve(ang.vertex);
    const v = toSvg(mV);
    let a1, a2;
    if (ang.p1 && ang.p2) {
      a1 = rayDeg(mV, resolve(ang.p1));
      a2 = rayDeg(mV, resolve(ang.p2));
    } else {
      a1 = ang.ray1; a2 = ang.ray2;
    }
    let sweep = ((a2 - a1) % 360 + 360) % 360;
    if (sweep > 180 && !ang.reflex) {
      const tmp = a1; a1 = a2; a2 = tmp;
      sweep = 360 - sweep;
    }
    const r = ang.radius || 20;
    const rad1 = (a1 * Math.PI) / 180;
    const rad2 = ((a1 + sweep) * Math.PI) / 180;
    const p1 = [v[0] + r * Math.cos(rad1), v[1] - r * Math.sin(rad1)];
    const p2 = [v[0] + r * Math.cos(rad2), v[1] - r * Math.sin(rad2)];
    const largeArc = sweep > 180 ? 1 : 0;
    parts.push(`<path d="M ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A ${r} ${r} 0 ${largeArc} 0 ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}" fill="none" stroke="${ang.color || '#111'}" stroke-width="1.2"/>`);
    if (ang.doubleArc) {
      const r2 = r + 3.5;
      const q1 = [v[0] + r2 * Math.cos(rad1), v[1] - r2 * Math.sin(rad1)];
      const q2 = [v[0] + r2 * Math.cos(rad2), v[1] - r2 * Math.sin(rad2)];
      parts.push(`<path d="M ${q1[0].toFixed(1)} ${q1[1].toFixed(1)} A ${r2} ${r2} 0 ${largeArc} 0 ${q2[0].toFixed(1)} ${q2[1].toFixed(1)}" fill="none" stroke="${ang.color || '#111'}" stroke-width="1.1"/>`);
    }
    if (ang.dot) {
      const mr = ((a1 + sweep / 2) * Math.PI) / 180;
      parts.push(`<circle cx="${(v[0] + (r * 0.6) * Math.cos(mr)).toFixed(1)}" cy="${(v[1] - (r * 0.6) * Math.sin(mr)).toFixed(1)}" r="2.2" fill="#111"/>`);
    }
    if (ang.label) {
      const midDeg = a1 + sweep / 2;
      const midRad = (midDeg * Math.PI) / 180;
      let cx = v[0] + (r + 14) * Math.cos(midRad);
      let cy = v[1] - (r + 14) * Math.sin(midRad);
      if (ang.dx !== undefined || ang.dy !== undefined) {
        cx += ang.dx || 0; cy += ang.dy || 0;
      } else {
        const steps = [r + 14, r + 20, r + 26, r + 32, r + 38];
        const offs = [0, 7, -7, 14, -14];
        let found = false;
        for (const d of steps) {
          for (const ao of offs) {
            const tr = ((midDeg + ao) * Math.PI) / 180;
            const tx = v[0] + d * Math.cos(tr);
            const ty = v[1] - d * Math.sin(tr);
            const tb = estimateTextBoxP22(tx, ty, ang.label);
            if (!boxHitsAnySegP22(tb, svgSegs, 2.5) && !boxOverlapsAnyP22(tb, placedBoxes)) {
              cx = tx; cy = ty; found = true; break;
            }
          }
          if (found) break;
        }
      }
      placedBoxes.push(estimateTextBoxP22(cx, cy, ang.label));
      const it = isItalicVarP22(ang.label) ? ' font-style="italic"' : '';
      parts.push(`<text x="${cx.toFixed(1)}" y="${(cy + 4.5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif"${it} font-size="13.5" fill="#111">${escP22(ang.label)}</text>`);
    }
  });

  // Point dots & labels
  let bMinX = 0, bMinY = 0;
  let bMaxX = (maxX - minX) * scale + 2 * pad;
  let bMaxY = (maxY - minY) * scale + 2 * pad;
  const track = box => {
    placedBoxes.push(box);
    bMinX = Math.min(bMinX, box.x1 - 6); bMinY = Math.min(bMinY, box.y1 - 6);
    bMaxX = Math.max(bMaxX, box.x2 + 6); bMaxY = Math.max(bMaxY, box.y2 + 6);
  };

  (input.pointLabels || []).forEach(pl => {
    const name = typeof pl === 'string' ? pl : pl.point;
    const text = typeof pl === 'string' ? pl : (pl.text || pl.point);
    const p = toSvg(resolve(name));
    if (typeof pl === 'object' && pl.dot) {
      parts.push(`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.2" fill="#111"/>`);
    }
    let cx, cy;
    if (typeof pl === 'object' && (pl.dx !== undefined || pl.dy !== undefined)) {
      cx = p[0] + (pl.dx || 0); cy = p[1] + (pl.dy || 0);
    } else {
      cx = p[0]; cy = p[1] - 13;
      const dirs = [-90, 90, 180, 0, -135, -45, 135, 45];
      for (const deg of dirs) {
        const tr = (deg * Math.PI) / 180;
        const tx = p[0] + 15 * Math.cos(tr);
        const ty = p[1] + 15 * Math.sin(tr);
        const tb = estimateTextBoxP22(tx, ty, text);
        if (!boxHitsAnySegP22(tb, svgSegs, 2.5) && !boxOverlapsAnyP22(tb, placedBoxes)) {
          cx = tx; cy = ty; break;
        }
      }
    }
    track(estimateTextBoxP22(cx, cy, text));
    const it = isItalicVarP22(text) ? ' font-style="italic"' : '';
    parts.push(`<text x="${cx.toFixed(1)}" y="${(cy + 4.5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif"${it} font-size="14" fill="#111">${escP22(text)}</text>`);
  });

  // Extra edge/text labels: { from, to, text, offset } or { pos, text, dx, dy }
  (input.labels || []).forEach(lb => {
    let cx, cy;
    if (lb.from && lb.to) {
      const a = toSvg(resolve(lb.from)), b = toSvg(resolve(lb.to));
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len, ny = dx / len;
      const off = lb.offset !== undefined ? lb.offset : 14;
      cx = mx + nx * off + (lb.dx || 0);
      cy = my + ny * off + (lb.dy || 0);
    } else {
      const p = toSvg(resolve(lb.pos));
      cx = p[0] + (lb.dx || 0);
      cy = p[1] + (lb.dy || 0);
    }
    track(estimateTextBoxP22(cx, cy, lb.text));
    const it = isItalicVarP22(lb.text) ? ' font-style="italic"' : '';
    parts.push(`<text x="${cx.toFixed(1)}" y="${(cy + 4.5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif"${it} font-size="13.5" fill="#111">${escP22(lb.text)}</text>`);
  });

  const vw = Math.round(bMaxX - bMinX);
  const vh = Math.round(bMaxY - bMinY);
  const bg = `<rect x="${bMinX.toFixed(1)}" y="${bMinY.toFixed(1)}" width="${vw}" height="${vh}" fill="#fff"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${vw}" height="${vh}" viewBox="${bMinX.toFixed(1)} ${bMinY.toFixed(1)} ${vw} ${vh}">${bg}${parts.join('')}</svg>`;
}

function perpFoot(P, A, B) {
  const dx = B[0] - A[0], dy = B[1] - A[1];
  const d2 = dx * dx + dy * dy || 1;
  const t = ((P[0] - A[0]) * dx + (P[1] - A[1]) * dy) / d2;
  return [A[0] + t * dx, A[1] + t * dy];
}

function lineIntersect(A, B, C, D) {
  const a1 = B[1] - A[1], b1 = A[0] - B[0], c1 = a1 * A[0] + b1 * A[1];
  const a2 = D[1] - C[1], b2 = C[0] - D[0], c2 = a2 * C[0] + b2 * C[1];
  const det = a1 * b2 - a2 * b1;
  if (Math.abs(det) < 1e-9) return [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
  return [(b2 * c1 - b1 * c2) / det, (a1 * c2 - a2 * c1) / det];
}

function triIncenter(A, B, C) {
  const a = Math.hypot(B[0] - C[0], B[1] - C[1]);
  const b = Math.hypot(A[0] - C[0], A[1] - C[1]);
  const c = Math.hypot(A[0] - B[0], A[1] - B[1]);
  const p = a + b + c || 1;
  const ix = (a * A[0] + b * B[0] + c * C[0]) / p;
  const iy = (a * A[1] + b * B[1] + c * C[1]) / p;
  const s = p / 2;
  const area = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])) / 2;
  const r = area / s;
  return { center: [ix, iy], r };
}

function triCircumcenter(A, B, C) {
  const ax = A[0], ay = A[1], bx = B[0], by = B[1], cx = C[0], cy = C[1];
  const D = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
  if (Math.abs(D) < 1e-9) return { center: [0, 0], r: 50 };
  const a2 = ax * ax + ay * ay, b2 = bx * bx + by * by, c2 = cx * cx + cy * cy;
  const ux = (a2 * (by - cy) + b2 * (cy - ay) + c2 * (ay - by)) / D;
  const uy = (a2 * (cx - bx) + b2 * (ax - cx) + c2 * (bx - ax)) / D;
  const r = Math.hypot(ax - ux, ay - uy);
  return { center: [ux, uy], r };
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
"f1_82_01_01_m2_f2a_u4_1_1_003":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const a = 2 * randInt(14, 24); // 28..48
        const b = (180 - a) / 2;
        const ans = 180 - 2 * b; // = a
        const len = randInt(5, 9);
        const half = 65;
        const h = half * Math.tan((b * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0];
        // D on AB such that CD = BC
        const angB = Math.atan2(A[1] - B[1], A[0] - B[0]);
        const bc = 2 * half;
        // In isosceles BCD with BC=CD=bc, base BD = 2*bc*cos(B)
        const bd = 2 * bc * Math.cos((b * Math.PI) / 180);
        const D = [B[0] + bd * Math.cos(angB), B[1] + bd * Math.sin(angB)];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }, { from: 'C', to: 'D' }
          ],
          angles: [
            { vertex: 'A', p1: 'B', p2: 'C', label: a + '°' }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: -13, dy: -4 }],
          labels: [
            { from: 'B', to: 'C', text: len + ' cm', offset: -14 },
            { from: 'C', to: 'D', text: len + ' cm', offset: 14 }
          ]
        });
        return {
          stem: `다음 그림과 같은 $\\triangle ABC$는 $\\overline{AB}=\\overline{AC}$인 이등변삼각형이다. $\\angle A=${a}^\\circ$, $\\overline{BC}=\\overline{CD}=${len}\\text{ cm}$일 때, $\\angle DCB$의 크기는 몇 도인지 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(ans),
          solution: `$\\triangle ABC$에서 $\\angle B=\\angle ACB=(180^\\circ-${a}^\\circ)\\div 2=${b}^\\circ$이다.\n$\\triangle CBD$도 $\\overline{CB}=\\overline{CD}$인 이등변삼각형이므로 $\\angle DCB=180^\\circ-2\\times ${b}^\\circ=${ans}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2a_u4_1_1_006":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const k = randInt(4, 10);
        const bDeg = randInt(52, 68);
        const half = 80, h = half * Math.tan((bDeg * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0], M = [0, 0];
        const D = perpFoot(M, A, B), E = perpFoot(M, A, C);
        const fig = figGeo({
          points: { A, B, C, M, D, E },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'M', to: 'D' }, { from: 'M', to: 'E' },
            { from: 'B', to: 'M', ticks: 1 }, { from: 'M', to: 'C', ticks: 1 }
          ],
          rightAngles: [
            { p1: 'B', vertex: 'D', p2: 'M', size: 8 },
            { p1: 'C', vertex: 'E', p2: 'M', size: 8 }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'M', dx: 0, dy: 15 }, { point: 'D', dx: -13, dy: -4 }, { point: 'E', dx: 13, dy: -4 }],
          labels: [{ from: 'B', to: 'D', text: k + ' cm', offset: -18 }]
        });
        return {
          stem: `아래 그림에서 $\\triangle ABC$는 $\\overline{AB}=\\overline{AC}$인 이등변삼각형이다. 밑변 $BC$의 중점 $M$에서 두 변 $AB$, $AC$에 내린 수선의 발을 $D$, $E$라고 하자. $\\overline{BD}=${k}\\text{ cm}$일 때, $\\overline{CE}$의 길이는 몇 $\\text{cm}$인지 구하여라.`,
          figure: fig,
          choices: [],
          answer: String(k),
          solution: `$\\triangle DBM$과 $\\triangle ECM$에서 $\\angle D=\\angle E=90^\\circ$, $\\overline{BM}=\\overline{CM}$, $\\angle B=\\angle C$이므로 $\\triangle DBM\\equiv \\triangle ECM$($\\mathrm{RHA}$ 합동)이다.\n따라서 $\\overline{CE}=\\overline{BD}=${k}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2a_u4_1_2_003":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const a = 2 * randInt(16, 24); // 32..48
        const b = (180 - a) / 2;
        const ans = 180 - b; // ∠BDC = ∠C = b, so ∠ADB = 180 - b
        const half = 60, h = half * Math.tan((b * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0];
        // D on AC such that BD = BC = 2*half
        const angC = Math.atan2(A[1] - C[1], A[0] - C[0]);
        const cd = 2 * (2 * half) * Math.cos((b * Math.PI) / 180);
        const D = [C[0] + cd * Math.cos(angC), C[1] + cd * Math.sin(angC)];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }, { from: 'B', to: 'D' }
          ],
          angles: [{ vertex: 'A', p1: 'B', p2: 'C', label: a + '°' }],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 13, dy: -4 }]
        });
        return {
          stem: `다음 그림에서 $\\triangle ABC$는 $\\overline{AB}=\\overline{AC}$인 이등변삼각형이다. $\\angle A=${a}^\\circ$, $\\overline{BC}=\\overline{BD}$일 때, $\\angle ADB$의 크기는 몇 도인지 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(ans),
          solution: `$\\triangle ABC$에서 $\\angle C=(180^\\circ-${a}^\\circ)\\div 2=${b}^\\circ$이고, $\\overline{BC}=\\overline{BD}$이므로 $\\angle BDC=\\angle C=${b}^\\circ$이다.\n따라서 $\\angle ADB=180^\\circ-${b}^\\circ=${ans}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2a_u4_1_2_006":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const k = randInt(6, 14);
        const bDeg = randInt(52, 68);
        const half = 80, h = half * Math.tan((bDeg * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0], M = [0, 0];
        const D = perpFoot(M, A, B), E = perpFoot(M, A, C);
        const fig = figGeo({
          points: { A, B, C, M, D, E },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'M', to: 'D' }, { from: 'M', to: 'E' },
            { from: 'B', to: 'M', ticks: 1 }, { from: 'M', to: 'C', ticks: 1 }
          ],
          rightAngles: [
            { p1: 'B', vertex: 'D', p2: 'M', size: 8 },
            { p1: 'C', vertex: 'E', p2: 'M', size: 8 }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'M', dx: 0, dy: 15 }, { point: 'D', dx: -13, dy: -4 }, { point: 'E', dx: 13, dy: -4 }],
          labels: [{ from: 'M', to: 'D', text: k + ' cm', offset: -16 }]
        });
        const mc = makeNumMC(k, [-2, -1, 1, 2], v => `$${v}\\text{ cm}$`, 1);
        return {
          stem: `아래 그림에서 $\\triangle ABC$는 $\\overline{AB}=\\overline{AC}$인 이등변삼각형이다. 밑변 $BC$의 중점 $M$에서 두 변 $AB$, $AC$에 내린 수선의 발을 $D$, $E$라고 하자. $\\overline{MD}=${k}\\text{ cm}$일 때, $\\overline{ME}$의 길이의 값을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\triangle DBM\\equiv \\triangle ECM$($\\mathrm{RHA}$ 합동)이므로 $\\overline{ME}=\\overline{MD}=${k}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2a_u4_1_3_004":function() {
/* _localize_wrapped */
const _l_res = (function() {

        // Fixed geometric identity: AD=DE=EC, ∠C=∠BDE=90° -> ΔEBC ≡ ΔEBD (RHS) -> ∠BEC = ∠BED = ∠AED/2? Wait:
        // ΔEAD is isosceles right (∠ADE=90°? No, ∠BDE=90° -> ∠ADE=90°, AD=DE -> ∠DAE=45°, ∠AED=45°!)
        // Wait: ∠BEC + ∠BED + ∠AED = 180° and ∠BEC = ∠BED -> 2∠BEC + 45° = 180° -> ∠BEC = 67.5°!
        // We can vary the vertex labels or ask for ∠BEC vs ∠EBC (22.5°) and vary triangle orientation!
        const askBEC = randInt(0, 1) === 0;
        const flip = randInt(0, 1) === 0;
        const s = 100;
        const B = [0, 0], C = [s, 0], A = [s, s * (1 + Math.SQRT2)];
        // Wait: AD = DE = EC = r -> AC = r + r*sqrt(2) -> if C=(s,0), E=(s, r), A=(s, r*(1+sqrt(2))), D on AB
        const r = 45;
        const C2 = [s, 0], E2 = [s, r], A2 = [s, r * (1 + Math.SQRT2)], B2 = [0, 0];
        const D2 = perpFoot(E2, A2, B2);
        const pts = flip ? { A: [-A2[0], A2[1]], B: [-B2[0], B2[1]], C: [-C2[0], C2[1]], D: [-D2[0], D2[1]], E: [-E2[0], E2[1]] } : { A: A2, B: B2, C: C2, D: D2, E: E2 };
        const fig = figGeo({
          points: pts,
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'B', to: 'E' }, { from: 'D', to: 'E' },
            { from: 'A', to: 'D', ticks: 1 }, { from: 'D', to: 'E', ticks: 1 }, { from: 'E', to: 'C', ticks: 1 }
          ],
          rightAngles: [
            { p1: 'B', vertex: 'C', p2: 'A', size: 8 },
            { p1: 'B', vertex: 'D', p2: 'E', size: 8 }
          ],
          pointLabels: ['A', 'B', 'C', 'D', 'E']
        });
        const ansVal = askBEC ? 67.5 : 22.5;
        const mc = makeNumMC(ansVal, [-5, -2.5, 2.5, 5], v => `$${v}^\\circ$`, 1);
        return {
          stem: `다음 그림과 같이 $\\angle C=90^\\circ$인 직각삼각형 $ABC$에서 $\\angle BDE=90^\\circ$이고 $\\overline{AD}=\\overline{DE}=\\overline{EC}$일 때, $\\angle ${askBEC ? 'BEC' : 'EBC'}$의 크기를 고르시오.`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\triangle ADE$는 $\\overline{AD}=\\overline{DE}$인 직각이등변삼각형이므로 $\\angle AED=45^\\circ$이다.\n$\\triangle EDB\\equiv \\triangle ECB$($\\mathrm{RHS}$ 합동)이므로 $\\angle BEC=\\dfrac{180^\\circ-45^\\circ}{2}=67.5^\\circ$${askBEC ? '' : ', $\\angle EBC=90^\\circ-67.5^\\circ=22.5^\\circ$'}이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2a_u4_1_3_005":function() {
/* _localize_wrapped */
const _l_res = (function() {

        // In ΔABC (∠C=90°), ∠B = b -> ∠A = 90 - b. ΔAED ≡ ΔACD (RHS) -> ∠EAD = ∠CAD = (90 - b)/2, ∠ADE = ∠ADC = (90 + b)/2?
        // Original: ∠B=34°, ans=62° -> (90+34)/2 = 62°! So ∠x = ∠ADE = ∠ADC = 90 - (90 - b)/2 = 45 + b/2!
        const b = 2 * randInt(14, 24); // 28..48
        const ans = 45 + b / 2;
        const base = 110, h = base * Math.tan((b * Math.PI) / 180);
        const B = [0, 0], C = [base, 0], A = [base, h];
        // D on BC such that AD bisects ∠A: angle of AD from AC is (90-b)/2
        const halfA = (90 - b) / 2;
        const cd = h * Math.tan((halfA * Math.PI) / 180);
        const D = [base - cd, 0];
        const E = perpFoot(D, A, B);
        const fig = figGeo({
          points: { A, B, C, D, E },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'A', to: 'D' }, { from: 'D', to: 'E' },
            { from: 'D', to: 'E', ticks: 1 }, { from: 'D', to: 'C', ticks: 1 }
          ],
          rightAngles: [
            { p1: 'B', vertex: 'C', p2: 'A', size: 8 },
            { p1: 'A', vertex: 'E', p2: 'D', size: 8 }
          ],
          angles: [
            { vertex: 'B', p1: 'C', p2: 'A', label: b + '°' },
            { vertex: 'D', p1: 'A', p2: 'C', label: 'x' }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'E', dx: -12, dy: -6 }]
        });
        return {
          stem: `다음 그림과 같이 $\\angle C=90^\\circ$인 직각삼각형 $ABC$에서 $\\angle B=${b}^\\circ$이고 $\\overline{ED}=\\overline{CD}$, $\\angle AED=90^\\circ$일 때, $\\angle x$의 크기는 몇 도인지 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(ans),
          solution: `$\\angle A=90^\\circ-${b}^\\circ=${90 - b}^\\circ$이고 $\\triangle AED\\equiv \\triangle ACD$($\\mathrm{RHS}$ 합동)이므로 $\\angle DAC=${(90 - b) / 2}^\\circ$이다.\n따라서 $\\angle x=90^\\circ-${(90 - b) / 2}^\\circ=${ans}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2a_u4_1_3_006":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const p = randInt(8, 15), q = randInt(5, 11);
        const ans = p + q;
        const ang = randInt(28, 52) * Math.PI / 180;
        const L = 110;
        const A = [0, 0];
        const B = [-L * Math.cos(ang), L * Math.sin(ang)];
        const C = [L * Math.sin(ang), L * Math.cos(ang)];
        const D = [B[0], 0], E = [C[0], 0];
        const L1 = [D[0] - 18, 0], L2 = [E[0] + 18, 0];
        const fig = figGeo({
          points: { A, B, C, D, E, L1, L2 },
          segments: [
            { from: 'L1', to: 'L2' },
            { from: 'A', to: 'B' }, { from: 'A', to: 'C' }, { from: 'B', to: 'C' },
            { from: 'B', to: 'D' }, { from: 'C', to: 'E' }
          ],
          rightAngles: [
            { p1: 'B', vertex: 'A', p2: 'C', size: 8 },
            { p1: 'B', vertex: 'D', p2: 'A', size: 8 },
            { p1: 'C', vertex: 'E', p2: 'A', size: 8 }
          ],
          pointLabels: [
            { point: 'A', dx: 0, dy: 15 }, 'B', 'C',
            { point: 'D', dx: 0, dy: 15 }, { point: 'E', dx: 0, dy: 15 }
          ],
          labels: [
            { from: 'B', to: 'D', text: p + ' cm', offset: -20 },
            { from: 'C', to: 'E', text: q + ' cm', offset: 20 }
          ]
        });
        const mc = makeNumMC(ans, [-2, -1, 1, 2], v => `$${v}\\text{ cm}$`, 1);
        return {
          stem: `다음 그림에서 $\\triangle ABC$는 $\\overline{AB}=\\overline{AC}$인 직각이등변삼각형이다. $\\angle D=\\angle E=90^\\circ$, $\\overline{BD}=${p}\\text{ cm}$, $\\overline{CE}=${q}\\text{ cm}$일 때, $\\overline{DE}$의 길이를 고르시오.`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\triangle ABD\\equiv \\triangle CAE$($\\mathrm{RHA}$ 합동)이므로 $\\overline{AD}=${q}\\text{ cm}$, $\\overline{AE}=${p}\\text{ cm}$이다.\n따라서 $\\overline{DE}=${p}+${q}=${ans}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2b_u4_1_3_005":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const A1 = [0, 60], B1 = [0, 0], C1 = [75, 0];
        const D1 = [110, 60], E1 = [110, 0], F1 = [185, 0];
        const fig = figGeo({
          points: { A: A1, B: B1, C: C1, D: D1, E: E1, F: F1 },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'D', to: 'E' }, { from: 'E', to: 'F' }, { from: 'F', to: 'D' }
          ],
          rightAngles: [
            { p1: 'A', vertex: 'B', p2: 'C', size: 8 },
            { p1: 'D', vertex: 'E', p2: 'F', size: 8 }
          ],
          pointLabels: ['A', 'B', 'C', 'D', 'E', 'F']
        });
        const ansStr = '$\\angle A=\\angle D$, $\\angle C=\\angle F$';
        const mc = makeMC(ansStr, [
          '$\\overline{AB}=\\overline{DE}$, $\\overline{AC}=\\overline{DF}$',
          '$\\overline{AC}=\\overline{DF}$, $\\overline{BC}=\\overline{EF}$',
          '$\\overline{AC}=\\overline{DF}$, $\\angle C=\\angle F$',
          '$\\overline{AC}=\\overline{DF}$, $\\angle A=\\angle D$'
        ]);
        return {
          stem: `다음 중 두 직각삼각형 $ABC$와 $DEF$($\\angle B=\\angle E=90^\\circ$)가 서로 합동이 되는 조건이 아닌 것을 고르시오.`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `세 각의 크기만 같으면 모양은 같지만 크기가 다를 수 있으므로 합동이 되지 않는다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2b_u4_1_3_006":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const triples = [[6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]];
        const [a, b, c] = pick(triples);
        const ans = b + c - a; // DE+EC+DC = BE+EC+DC = BC + (AC - AB) = b + c - a
        const sc = 100 / b;
        const B = [0, 0], C = [b * sc, 0], A = [0, a * sc];
        const D = [a / c * C[0], (1 - a / c) * A[1]];
        // Wait: AD = a along AC -> D = A + (a/c)*(C - A)
        const D2 = [A[0] + (a / c) * (C[0] - A[0]), A[1] + (a / c) * (C[1] - A[1])];
        // DE perp AC meets BC at E
        const dx = C[0] - A[0], dy = C[1] - A[1];
        // line through D2 with dir (dy, -dx) meets y=0 -> t = -D2[1] / (-dx) = D2[1]/dx
        const E2 = [D2[0] + (D2[1] / dx) * dy, 0];
        const fig = figGeo({
          points: { A, B, C, D: D2, E: E2 },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'A', to: 'E' }, { from: 'D', to: 'E' },
            { from: 'A', to: 'B', ticks: 1 }, { from: 'A', to: 'D', ticks: 1 }
          ],
          rightAngles: [
            { p1: 'A', vertex: 'B', p2: 'C', size: 8 },
            { p1: 'A', vertex: 'D', p2: 'E', size: 8 }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 12, dy: -8 }, { point: 'E', dx: 0, dy: 15 }],
          labels: [
            { from: 'A', to: 'B', text: a + ' cm', offset: -18 },
            { from: 'B', to: 'C', text: b + ' cm', offset: -18 },
            { from: 'C', to: 'A', text: c + ' cm', offset: 18 }
          ]
        });
        return {
          stem: `다음 그림과 같이 $\\angle B=90^\\circ$인 직각삼각형 $ABC$에서 $\\overline{AB}=\\overline{AD}$이고, $\\angle ADE=90^\\circ$, $\\overline{AB}=${a}\\text{ cm}$, $\\overline{BC}=${b}\\text{ cm}$, $\\overline{CA}=${c}\\text{ cm}$일 때, $\\triangle DEC$의 둘레의 길이는 몇 $\\text{cm}$인지 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(ans),
          solution: `$\\triangle ABE\\equiv \\triangle ADE$($\\mathrm{RHS}$ 합동)이므로 $\\overline{DE}=\\overline{BE}$이다.\n따라서 $\\triangle DEC$의 둘레는 $\\overline{BC}+(\\overline{AC}-\\overline{AB})=${b}+(${c}-${a})=${ans}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2b_u4_1_3_007":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const k = randInt(4, 12);
        const s = 110;
        const C = [0, 0], B = [s, 0], A = [0, s];
        const t = Math.SQRT2 - 1; // BD bisects ∠B -> CD = s*(sqrt(2)-1)
        const D = [0, s * t];
        const E = perpFoot(D, A, B);
        const fig = figGeo({
          points: { A, B, C, D, E },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'B', to: 'D' }, { from: 'D', to: 'E' },
            { from: 'B', to: 'C', ticks: 1 }, { from: 'B', to: 'E', ticks: 1 }
          ],
          rightAngles: [
            { p1: 'A', vertex: 'C', p2: 'B', size: 8 },
            { p1: 'A', vertex: 'E', p2: 'D', size: 8 }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: -13, dy: 0 }, { point: 'E', dx: 12, dy: -6 }],
          labels: [{ from: 'C', to: 'D', text: k + ' cm', offset: -18 }]
        });
        return {
          stem: `아래 그림처럼 $\\overline{AC}=\\overline{BC}$이고 $\\angle C=90^\\circ$인 직각이등변삼각형 $ABC$의 변 $AC$ 위의 점 $D$에서 변 $AB$에 내린 수선의 발을 $E$라고 하자. $\\overline{BC}=\\overline{BE}$이고 $\\overline{CD}=${k}\\text{ cm}$일 때, $\\overline{AE}$의 길이는 몇 $\\text{cm}$인지 구하여라.`,
          figure: fig,
          choices: [],
          answer: String(k),
          solution: `$\\triangle BCD\\equiv \\triangle BED$($\\mathrm{RHS}$ 합동)이므로 $\\overline{DE}=\\overline{CD}=${k}\\text{ cm}$이다.\n$\\triangle ADE$는 $\\angle A=45^\\circ$인 직각이등변삼각형이므로 $\\overline{AE}=\\overline{DE}=${k}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2b_u4_1_3_008":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const p = 2 * randInt(4, 9);
        const q = randInt(5, 13);
        const ans = p * q / 2;
        const ang = randInt(30, 50) * Math.PI / 180;
        const L = 100, A = [0, 0];
        const B = [-L * Math.cos(ang), L * Math.sin(ang)];
        const C = [L * Math.sin(ang), L * Math.cos(ang)];
        const D = [B[0], 0], E = [C[0], 0];
        const L1 = [D[0] - 18, 0], L2 = [E[0] + 18, 0];
        const fig = figGeo({
          points: { A, B, C, D, E, L1, L2 },
          segments: [
            { from: 'L1', to: 'L2' },
            { from: 'A', to: 'B' }, { from: 'A', to: 'C' }, { from: 'B', to: 'C' },
            { from: 'B', to: 'D' }, { from: 'C', to: 'E' }
          ],
          rightAngles: [
            { p1: 'B', vertex: 'A', p2: 'C', size: 8 },
            { p1: 'B', vertex: 'D', p2: 'A', size: 8 },
            { p1: 'C', vertex: 'E', p2: 'A', size: 8 }
          ],
          pointLabels: [{ point: 'A', dx: 0, dy: 15 }, 'B', 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'E', dx: 0, dy: 15 }],
          labels: [
            { from: 'B', to: 'D', text: p + ' cm', offset: -20 },
            { from: 'C', to: 'E', text: q + ' cm', offset: 20 }
          ]
        });
        return {
          stem: `다음 그림과 같이 $\\overline{AB}=\\overline{AC}$이고 $\\angle A=90^\\circ$인 직각이등변삼각형 $ABC$에서 꼭짓점 $A$를 지나는 직선 $l$을 긋고, 두 꼭짓점 $B$, $C$에서 직선 $l$에 내린 수선의 발을 $D$, $E$라고 하자. $\\overline{BD}=${p}\\text{ cm}$, $\\overline{CE}=${q}\\text{ cm}$일 때, $\\triangle ABD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(ans),
          solution: `$\\triangle ABD\\equiv \\triangle CAE$($\\mathrm{RHA}$ 합동)이므로 $\\overline{AD}=\\overline{CE}=${q}\\text{ cm}$이다.\n따라서 $\\triangle ABD=\\dfrac{1}{2}\\times ${q}\\times ${p}=${ans}\\text{ cm}^2$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2b_u4_1_3_013":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const k = randInt(1, 3);
        const a = 3 * k, b = 4 * k, c = 5 * k;
        const r = (a + b - c) / 2; // = k? Wait: for 9, 12, 15 -> r = (9+12-15)/2 = 3 -> area = 9pi!
        const ans = r * r;
        const sc = 90 / b;
        const B = [0, 0], C = [b * sc, 0], A = [0, a * sc];
        const inc = triIncenter(A, B, C);
        const fig = figGeo({
          points: { A, B, C, I: inc.center },
          segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }],
          circles: [{ center: 'I', r: inc.r, stroke: '#1d4ed8' }],
          rightAngles: [{ p1: 'A', vertex: 'B', p2: 'C', size: 8 }],
          labels: [
            { from: 'A', to: 'B', text: a + ' m', offset: -16 },
            { from: 'B', to: 'C', text: b + ' m', offset: -16 },
            { from: 'C', to: 'A', text: c + ' m', offset: 16 }
          ]
        });
        return {
          stem: `아래 그림과 같은 직각삼각형 모양의 잔디밭에 최대한 넓은 원 모양의 꽃밭을 만들려고 한다. 꽃밭의 넓이가 $a\\pi\\text{ m}^2$인 경우에 $a$의 값을 계산하면 얼마인지 구하여라.`,
          figure: fig,
          choices: [],
          answer: String(ans),
          solution: `내접원의 반지름을 $r$이라 하면 $r=\\dfrac{${a}+${b}-${c}}{2}=${r}\\text{ m}$이다.\n따라서 원의 넓이는 $${ans}\\pi\\text{ m}^2$이므로 $a=${ans}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2c_u6_1_1_002":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const bd = randInt(4, 9);
        const cDeg = randInt(48, 68);
        const aVal = 2 * bd;
        const bVal = 90 - cDeg;
        const ans = aVal + bVal;
        const half = 65, h = half * Math.tan((cDeg * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0], D = [0, 0];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }, { from: 'A', to: 'D' }
          ],
          angles: [
            { vertex: 'A', p1: 'B', p2: 'D', dot: true },
            { vertex: 'A', p1: 'D', p2: 'C', dot: true },
            { vertex: 'C', p1: 'A', p2: 'D', label: cDeg + '°' }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 15 }],
          labels: [{ from: 'B', to: 'D', text: bd + ' cm', offset: -16 }]
        });
        return {
          stem: `다음 그림과 같이 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\angle A$의 이등분선과 $\\overline{BC}$의 교점을 $D$라 하자. $\\overline{BD}=${bd}\\text{ cm}$, $\\angle ACD=${cDeg}^\\circ$이다. $\\overline{BC}$의 길이를 $a\\text{ cm}$, $\\angle BAD$의 크기를 $b^\\circ$라 할 때, $a+b$의 값을 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(ans),
          solution: `$\\overline{BC}=2\\overline{BD}=${aVal}\\text{ cm}$이고, $\\angle ADC=90^\\circ$이므로 $\\angle BAD=90^\\circ-${cDeg}^\\circ=${bVal}^\\circ$이다.\n따라서 $a+b=${ans}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2c_u6_1_1_003":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const a = 2 * randInt(25, 44);
        const ans = a / 2;
        const bDeg = (180 - a) / 2;
        const half = 50, h = half * Math.tan((bDeg * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0], E = [half + 65, 0];
        const bAng = (bDeg / 2) * Math.PI / 180;
        const cExtAng = ((180 - bDeg) / 2) * Math.PI / 180;
        const D = lineIntersect(B, [B[0] + Math.cos(bAng), B[1] + Math.sin(bAng)], C, [C[0] + Math.cos(cExtAng), C[1] + Math.sin(cExtAng)]);
        const fig = figGeo({
          points: { A, B, C, D, E },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'E' }, { from: 'C', to: 'A' },
            { from: 'B', to: 'D' }, { from: 'C', to: 'D' }
          ],
          angles: [
            { vertex: 'A', p1: 'B', p2: 'C', label: a + '°' },
            { vertex: 'D', p1: 'B', p2: 'C', label: 'x' },
            { vertex: 'B', p1: 'A', p2: 'D', dot: true },
            { vertex: 'B', p1: 'D', p2: 'C', dot: true }
          ],
          pointLabels: ['A', 'B', 'C', 'D', { point: 'E', dx: 10, dy: 4 }]
        });
        const mc = makeNumMC(ans, [-2, -1, 1, 2], v => `$${v}^\\circ$`, 1);
        return {
          stem: `아래 그림처럼 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\angle B$의 이등분선과 $\\angle C$의 외각의 이등분선의 교점을 $D$라고 하자. $\\angle A=${a}^\\circ$일 때, $\\angle x$의 크기의 값을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\triangle DBC$에서 $\\angle x=\\dfrac{1}{2}\\angle A=${ans}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2c_u6_1_1_018":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const ansStr = 'ㄱ, ㄹ';
        const mc = makeMC(ansStr, ['ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄴ, ㄹ', 'ㄷ, ㄹ']);
        return {
          stem: `세 변의 길이가 각각 &lt;보기&gt;와 같은 삼각형 중에서 직각삼각형인 것을 모두 고른 것을 고르시오.\n&lt;보기&gt;\nㄱ. $6\\text{ cm}$, $8\\text{ cm}$, $10\\text{ cm}$  ㄴ. $4\\text{ cm}$, $6\\text{ cm}$, $8\\text{ cm}$\nㄷ. $7\\text{ cm}$, $9\\text{ cm}$, $15\\text{ cm}$  ㄹ. $9\\text{ cm}$, $40\\text{ cm}$, $41\\text{ cm}$`,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$6^2+8^2=10^2$, $9^2+40^2=41^2$이므로 직각삼각형인 것은 ㄱ, ㄹ이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2c_u6_1_1_019":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const triples = [[8, 15, 17], [5, 12, 13], [7, 24, 25], [9, 12, 15]];
        const [a, b, c] = pick(triples);
        const sc = 90 / b;
        const B = [0, 0], C = [b * sc, 0], A = [0, a * sc];
        const fig = figGeo({
          points: { A, B, C },
          segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }],
          rightAngles: [{ p1: 'A', vertex: 'B', p2: 'C', size: 8 }],
          pointLabels: ['A', 'B', 'C'],
          labels: [
            { from: 'A', to: 'B', text: a + ' cm', offset: -18 },
            { from: 'B', to: 'C', text: 'x cm', offset: -16 },
            { from: 'C', to: 'A', text: c + ' cm', offset: 18 }
          ]
        });
        const mc = makeNumMC(b, [-2, -1, 1, 2], v => `$${v}$`, 1);
        return {
          stem: `아래 그림처럼 $\\angle B=90^\\circ$인 직각삼각형 $ABC$에서 자연수 $x$의 값을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$x^2+${a}^2=${c}^2$이므로 $x^2=${b * b}$에서 $x=${b}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2c_u6_1_2_005":function() {
/* _localize_wrapped */
const _l_res = (function() {

        // Fixed 30-60-90 identity: ∠DAB = ∠DBA = ∠DAC = x -> 3x = 90° -> x = 30°!
        const C = [0, 0], A = [0, 90], B = [90 * Math.sqrt(3), 0];
        const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
        const D = [90 / Math.sqrt(3), 0];
        const fig = figGeo({
          points: { A, B, C, D, M },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'A', to: 'D' }, { from: 'D', to: 'M' },
            { from: 'A', to: 'M', ticks: 1 }, { from: 'M', to: 'B', ticks: 1 }
          ],
          rightAngles: [
            { p1: 'A', vertex: 'C', p2: 'B', size: 8 },
            { p1: 'A', vertex: 'M', p2: 'D', size: 8 }
          ],
          angles: [
            { vertex: 'A', p1: 'C', p2: 'D', dot: true },
            { vertex: 'A', p1: 'D', p2: 'B', dot: true }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'M', dx: 10, dy: -8 }]
        });
        const mc = makeNumMC(30, [-5, 5, 10, 15], v => `$${v}^\\circ$`, 1);
        return {
          stem: `아래 그림처럼 $\\angle C=90^\\circ$인 직각삼각형 $ABC$에서 $\\angle A$의 이등분선과 $\\overline{AB}$의 수직이등분선이 $\\overline{BC}$ 위의 한 점 $D$에서 만난다. 이 경우 $\\angle DAM$의 크기의 값을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\overline{DA}=\\overline{DB}$이므로 $\\angle B=\\angle DAB=\\angle CAD$이다.\n$3\\angle DAM=90^\\circ$이므로 $\\angle DAM=30^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2c_u6_1_2_007":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const ang = randInt(54, 68);
        const ab = 2 * randInt(4, 8);
        const xVal = 90 - ang;
        const yVal = ab / 2;
        const ans = xVal + yVal;
        const r = 65;
        const O = [0, 0], A = [-r, 0], B = [r, 0];
        const cRad = (2 * ang) * Math.PI / 180;
        const C = [-r * Math.cos(cRad), r * Math.sin(cRad)];
        const fig = figGeo({
          points: { A, B, C, O },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }, { from: 'C', to: 'O' }
          ],
          rightAngles: [{ p1: 'A', vertex: 'C', p2: 'B', size: 8 }],
          angles: [
            { vertex: 'C', p1: 'A', p2: 'O', label: ang + '°' },
            { vertex: 'B', p1: 'C', p2: 'O', label: 'x°' }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'O', dx: 0, dy: 15 }],
          labels: [
            { from: 'A', to: 'B', text: ab + ' cm', offset: -20 },
            { from: 'O', to: 'C', text: 'y cm', offset: 16 }
          ]
        });
        const mc = makeNumMC(ans, [-2, -1, 1, 2], v => `$${v}$`, 1);
        return {
          stem: `다음 그림과 같이 $\\angle C=90^\\circ$인 직각삼각형 $ABC$에서 점 $O$는 $\\overline{AB}$의 중점이고, $\\angle ACO=${ang}^\\circ$, $\\overline{AB}=${ab}\\text{ cm}$일 때, $x+y$의 값을 고르시오.`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `점 $O$는 직각삼각형 $ABC$의 외심이므로 $y=\\dfrac{${ab}}{2}=${yVal}$이고, $x=90-${ang}=${xVal}$이다.\n따라서 $x+y=${ans}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2c_u6_1_2_020":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const triples = [[5, 12, 13], [3, 4, 5], [6, 8, 10], [8, 15, 17]];
        const [r, h, l] = pick(triples);
        const vol = r * r * h / 3;
        const sc = 80 / h;
        const C = [0, 0], B = [r * sc, 0], A = [0, h * sc];
        const L1 = [0, -15], L2 = [0, h * sc + 18];
        const fig = figGeo({
          points: { A, B, C, L1, L2 },
          segments: [
            { from: 'L1', to: 'L2', dashed: true },
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }
          ],
          rightAngles: [{ p1: 'A', vertex: 'C', p2: 'B', size: 8 }],
          pointLabels: ['A', 'B', 'C', { point: 'L2', text: 'l', dx: 10, dy: 0 }],
          labels: [
            { from: 'A', to: 'B', text: l + ' cm', offset: 16 },
            { from: 'B', to: 'C', text: r + ' cm', offset: -16 }
          ]
        });
        const mc = makeNumMC(vol, [-20, -10, 10, 20], v => `$${v}\\pi\\text{ cm}^3$`, 1);
        return {
          stem: `아래 그림처럼 $\\angle C=90^\\circ$인 직각삼각형 $ABC$를 직선 $l$을 축으로 하여 $1$회전 시킬 때 생기는 입체도형의 부피를 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `높이 $\\overline{AC}=${h}\\text{ cm}$이므로 원뿔의 부피는 $\\dfrac{1}{3}\\pi\\times ${r}^2\\times ${h}=${vol}\\pi\\text{ cm}^3$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2c_u6_1_3_004":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const p = randInt(3, 8), q = randInt(5, 11);
        const ans = p + q;
        const ang = randInt(30, 50) * Math.PI / 180;
        const L = 95, B = [0, 0];
        const A = [-L * Math.cos(ang), L * Math.sin(ang)];
        const C = [L * Math.sin(ang), L * Math.cos(ang)];
        const D = [A[0], 0], E = [C[0], 0];
        const L1 = [D[0] - 18, 0], L2 = [E[0] + 18, 0];
        const fig = figGeo({
          points: { A, B, C, D, E, L1, L2 },
          segments: [
            { from: 'L1', to: 'L2' },
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'A', to: 'D' }, { from: 'C', to: 'E' }
          ],
          rightAngles: [
            { p1: 'A', vertex: 'B', p2: 'C', size: 8 },
            { p1: 'A', vertex: 'D', p2: 'B', size: 8 },
            { p1: 'C', vertex: 'E', p2: 'B', size: 8 }
          ],
          pointLabels: ['A', { point: 'B', dx: 0, dy: 15 }, 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'E', dx: 0, dy: 15 }],
          labels: [
            { from: 'A', to: 'D', text: p + ' cm', offset: -18 },
            { from: 'C', to: 'E', text: q + ' cm', offset: 18 }
          ]
        });
        return {
          stem: `아래 그림처럼 $\\angle B$가 직각인 직각이등변삼각형 $ABC$의 두 꼭짓점 $A$, $C$에서 점 $B$를 지나는 직선 $l$에 내린 수선의 발을 $D$, $E$라고 한다고 할 때, $\\overline{DE}$의 길이는 몇 $\\text{cm}$인지 구하여라.`,
          figure: fig,
          choices: [],
          answer: String(ans),
          solution: `$\\triangle ABD\\equiv \\triangle BCE$($\\mathrm{RHA}$ 합동)이므로 $\\overline{BD}=${q}\\text{ cm}$, $\\overline{BE}=${p}\\text{ cm}$이다.\n따라서 $\\overline{DE}=${p}+${q}=${ans}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2c_u6_1_3_005":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const triples = [[5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]];
        const [a, b, c] = pick(triples);
        // AE + ED + AD = (c - b) + (CD + AD) = c - b + a
        const ans = c - b + a;
        const sc = 90 / b;
        const C = [0, 0], B = [b * sc, 0], A = [0, a * sc];
        const t = a / (b + c); // angle bisector BD: CD/AD = b/c -> CD = a*b/(b+c)
        const D = [0, a * sc * (b / (b + c))];
        const E = perpFoot(D, A, B);
        const fig = figGeo({
          points: { A, B, C, D, E },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'B', to: 'D' }, { from: 'D', to: 'E' }
          ],
          rightAngles: [
            { p1: 'A', vertex: 'C', p2: 'B', size: 8 },
            { p1: 'A', vertex: 'E', p2: 'D', size: 8 }
          ],
          angles: [
            { vertex: 'B', p1: 'A', p2: 'D', dot: true },
            { vertex: 'B', p1: 'D', p2: 'C', dot: true }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: -12, dy: 0 }, { point: 'E', dx: 10, dy: -8 }],
          labels: [
            { from: 'A', to: 'B', text: c + ' cm', offset: 18 },
            { from: 'B', to: 'C', text: b + ' cm', offset: -16 },
            { from: 'A', to: 'C', text: a + ' cm', offset: -18 }
          ]
        });
        const mc = makeNumMC(ans, [-1, 1, 2, 3], v => `$${v}\\text{ cm}$`, 1);
        return {
          stem: `아래 그림처럼 $\\angle C=90^\\circ$인 직각삼각형 $ABC$에서 $\\angle B$의 이등분선이 $\\overline{AC}$와 만나는 점을 $D$, 점 $D$에서 $\\overline{AB}$에 내린 수선의 발을 $E$라고 하자. $\\overline{AB}=${c}\\text{ cm}$, $\\overline{BC}=${b}\\text{ cm}$, $\\overline{AC}=${a}\\text{ cm}$일 때, $\\triangle AED$의 둘레의 길이의 값을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\triangle BCD\\equiv \\triangle BED$($\\mathrm{RHA}$ 합동)이므로 $\\overline{BE}=${b}\\text{ cm}$, $\\overline{DE}=\\overline{DC}$이다.\n따라서 $\\triangle AED$의 둘레는 $(\\overline{AB}-\\overline{BE})+\\overline{AC}=${c}-${b}+${a}=${ans}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2d_u4_1_1_005":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const ade = randInt(50, 68);
        const bad = 90 - ade;
        const cDeg = 90 - 2 * bad; // = 2*ade - 90
        const base = 110, h = base * Math.tan((cDeg * Math.PI) / 180);
        const B = [0, 0], C = [base, 0], A = [0, h];
        const bd = h * Math.tan((bad * Math.PI) / 180);
        const D = [bd, 0];
        const E = perpFoot(D, A, C);
        const fig = figGeo({
          points: { A, B, C, D, E },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'A', to: 'D' }, { from: 'D', to: 'E' },
            { from: 'A', to: 'B', ticks: 1 }, { from: 'A', to: 'E', ticks: 1 }
          ],
          rightAngles: [
            { p1: 'A', vertex: 'B', p2: 'C', size: 8 },
            { p1: 'A', vertex: 'E', p2: 'D', size: 8 }
          ],
          angles: [{ vertex: 'D', p1: 'A', p2: 'E', label: ade + '°' }],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'E', dx: 10, dy: -6 }]
        });
        return {
          stem: `아래에 제시된 조건과 식을 바탕으로 물음에 답하여라.\n아래 그림처럼 $\\angle B=90^\\circ$인 직각삼각형 $ABC$에서 $\\overline{AB}=\\overline{AE}$, $\\overline{AC}\\perp\\overline{DE}$, $\\angle ADE=${ade}^\\circ$일 때, $\\angle C$의 크기는 몇 도인지 구하여라.`,
          figure: fig,
          choices: [],
          answer: String(cDeg),
          solution: `$\\triangle ABD\\equiv \\triangle AED$($\\mathrm{RHS}$ 합동)이므로 $\\angle BAD=\\angle EAD=90^\\circ-${ade}^\\circ=${bad}^\\circ$이다.\n따라서 $\\angle C=90^\\circ-2\\times ${bad}^\\circ=${cDeg}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2d_u4_1_2_002":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const bc = 2 * randInt(5, 11);
        const xVal = bc / 2;
        const yVal = 90;
        const ans = xVal + yVal;
        const half = 65, h = 95;
        const A = [0, h], B = [-half, 0], C = [half, 0], D = [0, 0];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [
            { from: 'A', to: 'B', ticks: 1 }, { from: 'A', to: 'C', ticks: 1 },
            { from: 'B', to: 'C' }, { from: 'A', to: 'D' }
          ],
          angles: [
            { vertex: 'A', p1: 'B', p2: 'D', dot: true },
            { vertex: 'A', p1: 'D', p2: 'C', dot: true },
            { vertex: 'D', p1: 'A', p2: 'C', label: 'y°' }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 15 }],
          labels: [
            { from: 'B', to: 'D', text: 'x cm', offset: -16 },
            { from: 'B', to: 'C', text: bc + ' cm', offset: -34 }
          ]
        });
        return {
          stem: `아래 그림처럼 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\angle A$의 이등분선과 $\\overline{BC}$가 만나는 점을 $D$라고 한다고 할 때, $x+y$의 값을 계산하면 얼마인지 구하여라.`,
          figure: fig,
          choices: [],
          answer: String(ans),
          solution: `이등변삼각형의 꼭지각의 이등분선은 밑변을 수직이등분하므로 $x=${xVal}$, $y=90$이다.\n따라서 $x+y=${ans}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2d_u4_1_2_005":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const p = randInt(6, 11), q = randInt(3, 7);
        const ans = p + q;
        const half = 60, h = 115;
        const A = [0, h], B = [-half, 0], C = [half, 0];
        const D = perpFoot(B, A, C), E = perpFoot(C, A, B);
        const fig = figGeo({
          points: { A, B, C, D, E },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'B', to: 'D' }, { from: 'C', to: 'E' }
          ],
          rightAngles: [
            { p1: 'A', vertex: 'D', p2: 'B', size: 8 },
            { p1: 'A', vertex: 'E', p2: 'C', size: 8 }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 12, dy: -4 }, { point: 'E', dx: -12, dy: -4 }],
          labels: [
            { from: 'A', to: 'D', text: p + ' cm', offset: 18 },
            { from: 'B', to: 'E', text: q + ' cm', offset: -18 }
          ]
        });
        const mc = makeNumMC(ans, [-2, -1, 1, 2], v => `$${v}\\text{ cm}$`, 1);
        return {
          stem: `아래 그림처럼 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$의 두 꼭짓점 $B$, $C$에서 $\\overline{AC}$, $\\overline{AB}$에 내린 수선의 발을 각각 $D$, $E$라고 하자. $\\overline{AD}=${p}\\text{ cm}$, $\\overline{BE}=${q}\\text{ cm}$일 때, $\\overline{AB}$의 길이의 값을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\triangle ABD\\equiv \\triangle ACE$($\\mathrm{RHA}$ 합동)이므로 $\\overline{AE}=\\overline{AD}=${p}\\text{ cm}$이다.\n따라서 $\\overline{AB}=${p}+${q}=${ans}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2d_u4_1_3_001":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const bd = 6, de = 8, be = 10;
        const k = randInt(1, 2);
        const a = 3 * k * 2, b = 4 * k * 2, c = 5 * k * 2; // 6,8,10 or 12,16,20
        const half = 70, h = 115;
        const A = [0, h], B = [-half, 0], C = [half, 0], D = [0, 0], E = [0, h * 0.45];
        const fig = figGeo({
          points: { A, B, C, D, E },
          segments: [
            { from: 'A', to: 'B', ticks: 1 }, { from: 'A', to: 'C', ticks: 1 },
            { from: 'B', to: 'C' }, { from: 'A', to: 'D' }, { from: 'B', to: 'E' }, { from: 'C', to: 'E' }
          ],
          angles: [
            { vertex: 'A', p1: 'B', p2: 'D', dot: true },
            { vertex: 'A', p1: 'D', p2: 'C', dot: true }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'E', dx: 12, dy: -6 }],
          labels: [
            { from: 'B', to: 'D', text: a + ' cm', offset: -16 },
            { from: 'D', to: 'E', text: b + ' cm', offset: 18 },
            { from: 'B', to: 'E', text: c + ' cm', offset: 14 }
          ]
        });
        return {
          stem: `다음 그림과 같이 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\overline{AD}$는 $\\angle A$의 이등분선이고, $\\overline{BD}=${a}\\text{ cm}$, $\\overline{DE}=${b}\\text{ cm}$, $\\overline{BE}=${c}\\text{ cm}$일 때, $\\overline{CE}$의 길이는 몇 $\\text{cm}$인지 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(c),
          solution: `$\\overline{BD}=\\overline{CD}$, $\\angle BDE=\\angle CDE=90^\\circ$이므로 $\\triangle BDE\\equiv \\triangle CDE$($\\mathrm{SAS}$ 합동)이다.\n따라서 $\\overline{CE}=\\overline{BE}=${c}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2d_u4_1_3_002":function() {
/* _localize_wrapped */
const _l_res = (function() {

        // Fixed 36-72-72 triangle! Ask for ∠C (72) or ∠A (36)
        const askA = randInt(0, 1) === 0;
        const ans = askA ? 36 : 72;
        const bDeg = 72;
        const half = 55, h = half * Math.tan((bDeg * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0];
        const angC = Math.atan2(A[1] - C[1], A[0] - C[0]);
        const cd = 2 * (2 * half) * Math.cos((bDeg * Math.PI) / 180);
        const D = [C[0] + cd * Math.cos(angC), C[1] + cd * Math.sin(angC)];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C', ticks: 1 },
            { from: 'C', to: 'A' }, { from: 'B', to: 'D', ticks: 1 }, { from: 'A', to: 'D', ticks: 1 }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 13, dy: -4 }]
        });
        return {
          stem: `아래 그림처럼 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\overline{BC}=\\overline{BD}=\\overline{AD}$인 경우에 $\\angle ${askA ? 'A' : 'C'}$의 크기는 몇 도인지 구하여라.`,
          figure: fig,
          choices: [],
          answer: String(ans),
          solution: `$\\angle A=x$라 하면 $\\angle BDC=2x$, $\\angle B=\\angle C=2x$이므로 $x+2x+2x=180^\\circ$에서 $x=36^\\circ$이다.\n따라서 $\\angle ${askA ? 'A' : 'C'}=${ans}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2d_u4_1_3_004":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const k = randInt(4, 11);
        const bDeg = 72;
        const half = 55, h = half * Math.tan((bDeg * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0];
        const angB = Math.atan2(A[1] - B[1], A[0] - B[0]);
        const bd = 2 * (2 * half) * Math.cos((bDeg * Math.PI) / 180);
        const D = [B[0] + bd * Math.cos(angB), B[1] + bd * Math.sin(angB)];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }, { from: 'C', to: 'D' }
          ],
          angles: [
            { vertex: 'B', p1: 'A', p2: 'C', label: '72°' },
            { vertex: 'C', p1: 'A', p2: 'D', dot: true },
            { vertex: 'C', p1: 'D', p2: 'B', dot: true }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: -13, dy: -4 }],
          labels: [{ from: 'B', to: 'C', text: k + ' cm', offset: -16 }]
        });
        return {
          stem: `다음 그림과 같이 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\angle C$의 이등분선과 $\\overline{AB}$가 만나는 점을 $D$라고 하자. $\\overline{BC}=${k}\\text{ cm}$, $\\angle B=72^\\circ$일 때, $\\overline{AD}$의 길이는 몇 $\\text{cm}$인지 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(k),
          solution: `$\\angle A=36^\\circ$, $\\angle ACD=\\angle BCD=36^\\circ$, $\\angle BDC=72^\\circ$이다.\n따라서 $\\overline{AD}=\\overline{CD}=\\overline{BC}=${k}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2d_u4_1_3_005":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const A = [0, 60], B = [0, 0], C = [70, 0];
        const D = [105, 60], E = [105, 0], F = [175, 0];
        const fig = figGeo({
          points: { A, B, C, D, E, F },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'D', to: 'E' }, { from: 'E', to: 'F' }, { from: 'F', to: 'D' }
          ],
          rightAngles: [
            { p1: 'A', vertex: 'C', p2: 'B', size: 8 },
            { p1: 'D', vertex: 'F', p2: 'E', size: 8 }
          ],
          pointLabels: ['A', 'B', 'C', 'D', 'E', 'F']
        });
        const ansStr = '$\\angle A=\\angle D$, $\\angle B=\\angle E$';
        const mc = makeMC(ansStr, [
          '$\\overline{AB}=\\overline{DE}$, $\\angle A=\\angle D$',
          '$\\overline{AC}=\\overline{DF}$, $\\overline{BC}=\\overline{EF}$',
          '$\\overline{AC}=\\overline{DF}$, $\\overline{AB}=\\overline{DE}$',
          '$\\overline{AB}=\\overline{DE}$, $\\angle B=\\angle E$'
        ]);
        return {
          stem: `다음 중 아래 그림과 같은 두 직각삼각형($\\angle C=\\angle F=90^\\circ$)이 서로 합동이 되는 조건이 아닌 것을 고르시오.`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `변의 길이 조건 없이 각의 크기만 같으면 합동이 아니다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2e_u4_1_1_001":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const dc = randInt(5, 10);
        const bDeg = randInt(54, 68);
        const bad = 90 - bDeg;
        const half = 60, h = half * Math.tan((bDeg * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0], D = [0, 0];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [
            { from: 'A', to: 'B', ticks: 1 }, { from: 'A', to: 'C', ticks: 1 },
            { from: 'B', to: 'C' }, { from: 'A', to: 'D' }
          ],
          angles: [
            { vertex: 'B', p1: 'A', p2: 'C', label: bDeg + '°' },
            { vertex: 'A', p1: 'B', p2: 'D', dot: true },
            { vertex: 'A', p1: 'D', p2: 'C', dot: true }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 15 }],
          labels: [{ from: 'D', to: 'C', text: dc + ' cm', offset: -16 }]
        });
        const ansStr = 'ㄴ, ㄷ';
        const mc = makeMC(ansStr, ['ㄴ', 'ㄷ', 'ㄱ, ㄷ', 'ㄱ, ㄴ, ㄷ']);
        return {
          stem: `다음 그림과 같이 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\angle A$의 이등분선과 $\\overline{BC}$의 교점을 $D$라고 하자. $\\overline{DC}=${dc}\\text{ cm}$이고, $\\angle B=${bDeg}^\\circ$일 때, &lt;보기&gt;에서 옳은 것으로만 짝 지은 것을 고르시오.\n&lt;보기&gt;\nㄱ. $\\angle BAD=${bad - 2}^\\circ$  ㄴ. $\\angle ADC=90^\\circ$  ㄷ. $\\overline{BC}=${2 * dc}\\text{ cm}$`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\angle BAD=90^\\circ-${bDeg}^\\circ=${bad}^\\circ$이므로 ㄱ은 옳지 않고, ㄴ과 ㄷ은 옳다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2e_u4_1_1_002":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const k = randInt(4, 11);
        const bDeg = 72;
        const half = 55, h = half * Math.tan((bDeg * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0];
        const angC = Math.atan2(A[1] - C[1], A[0] - C[0]);
        const cd = 2 * (2 * half) * Math.cos((bDeg * Math.PI) / 180);
        const D = [C[0] + cd * Math.cos(angC), C[1] + cd * Math.sin(angC)];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }, { from: 'B', to: 'D' }],
          angles: [
            { vertex: 'A', p1: 'B', p2: 'C', label: '36°' },
            { vertex: 'B', p1: 'A', p2: 'D', dot: true },
            { vertex: 'B', p1: 'D', p2: 'C', dot: true }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 13, dy: -4 }],
          labels: [{ from: 'A', to: 'D', text: k + ' cm', offset: 18 }]
        });
        return {
          stem: `다음 그림의 $\\triangle ABC$는 $\\overline{AB}=\\overline{AC}$인 이등변삼각형이고, 점 $D$는 $\\angle B$의 이등분선과 $\\overline{AC}$의 교점이다. $\\angle A=36^\\circ$이고, $\\overline{AD}=${k}\\text{ cm}$일 때, $\\overline{BC}$의 길이는 몇 $\\text{cm}$인지 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(k),
          solution: `$\\triangle ABD$와 $\\triangle BDC$가 모두 이등변삼각형이므로 $\\overline{BC}=\\overline{BD}=\\overline{AD}=${k}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2e_u4_1_1_003":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const askA = randInt(0, 1) === 0;
        const ans = askA ? 36 : 72;
        const bDeg = 72;
        const half = 55, h = half * Math.tan((bDeg * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0];
        const angC = Math.atan2(A[1] - C[1], A[0] - C[0]);
        const cd = 2 * (2 * half) * Math.cos((bDeg * Math.PI) / 180);
        const D = [C[0] + cd * Math.cos(angC), C[1] + cd * Math.sin(angC)];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C', ticks: 1 },
            { from: 'C', to: 'A' }, { from: 'B', to: 'D', ticks: 1 }, { from: 'A', to: 'D', ticks: 1 }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 13, dy: -4 }]
        });
        const mc = makeNumMC(ans, [-6, -3, 3, 6], v => `$${v}^\\circ$`, 1);
        return {
          stem: `아래 그림처럼 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\overline{AD}=\\overline{BD}=\\overline{BC}$인 경우에 $\\angle ${askA ? 'A' : 'B'}$의 크기의 값을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\angle A=x$라 하면 $\\angle B=\\angle C=2x$이므로 $5x=180^\\circ$, $x=36^\\circ$이다.\n따라서 $\\angle ${askA ? 'A' : 'B'}=${ans}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2e_u4_1_1_004":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const A = [0, 60], B = [0, 0], C = [70, 0];
        const D = [105, 60], E = [105, 0], F = [175, 0];
        const fig = figGeo({
          points: { A, B, C, D, E, F },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'D', to: 'E' }, { from: 'E', to: 'F' }, { from: 'F', to: 'D' }
          ],
          rightAngles: [
            { p1: 'A', vertex: 'C', p2: 'B', size: 8 },
            { p1: 'D', vertex: 'F', p2: 'E', size: 8 }
          ],
          pointLabels: ['A', 'B', 'C', 'D', 'E', 'F']
        });
        const ansStr = '$\\angle A=\\angle D$, $\\angle B=\\angle E$';
        const mc = makeMC(ansStr, [
          '$\\overline{BC}=\\overline{EF}$, $\\overline{AB}=\\overline{DE}$',
          '$\\overline{AC}=\\overline{DF}$, $\\overline{BC}=\\overline{EF}$',
          '$\\overline{AB}=\\overline{DE}$, $\\angle B=\\angle E$',
          '$\\overline{AC}=\\overline{DF}$, $\\angle A=\\angle D$'
        ]);
        return {
          stem: `다음 중 아래 그림의 두 직각삼각형 $ABC$와 $DEF$($\\angle C=\\angle F=90^\\circ$)가 서로 합동이 되는 조건이 아닌 것을 고르시오.`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `변의 길이에 대한 조건 없이 각의 크기만 같으면 합동이 되지 않는다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2e_u4_1_1_005":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const p = randInt(4, 9), q = p + 2 * randInt(1, 3);
        const s = p + q;
        const area = s * s / 2;
        const ang = randInt(30, 50) * Math.PI / 180;
        const L = 95, A = [0, 0];
        const B = [-L * Math.cos(ang), L * Math.sin(ang)];
        const C = [L * Math.sin(ang), L * Math.cos(ang)];
        const D = [B[0], 0], E = [C[0], 0];
        const L1 = [D[0] - 18, 0], L2 = [E[0] + 18, 0];
        const fig = figGeo({
          points: { A, B, C, D, E, L1, L2 },
          segments: [
            { from: 'L1', to: 'L2' },
            { from: 'A', to: 'B' }, { from: 'A', to: 'C' }, { from: 'B', to: 'C' },
            { from: 'B', to: 'D' }, { from: 'C', to: 'E' }
          ],
          rightAngles: [
            { p1: 'B', vertex: 'A', p2: 'C', size: 8 },
            { p1: 'B', vertex: 'D', p2: 'A', size: 8 },
            { p1: 'C', vertex: 'E', p2: 'A', size: 8 }
          ],
          pointLabels: [{ point: 'A', dx: 0, dy: 15 }, 'B', 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'E', dx: 0, dy: 15 }],
          labels: [
            { from: 'B', to: 'D', text: p + ' cm', offset: -20 },
            { from: 'C', to: 'E', text: q + ' cm', offset: 20 }
          ]
        });
        const mc = makeNumMC(area, [-8, -4, 4, 8], v => `$${v}\\text{ cm}^2$`, 1);
        return {
          stem: `다음 그림과 같이 $\\overline{AB}=\\overline{AC}$이고 $\\angle A=90^\\circ$인 직각이등변삼각형 $ABC$의 두 꼭짓점 $B$, $C$에서 꼭짓점 $A$를 지나는 직선 $l$에 내린 수선의 발을 $D$, $E$라고 하자. $\\overline{BD}=${p}\\text{ cm}$, $\\overline{CE}=${q}\\text{ cm}$일 때, 사각형 $DBCE$의 넓이를 고르시오.`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\triangle ABD\\equiv \\triangle CAE$($\\mathrm{RHA}$ 합동)이므로 $\\overline{DE}=${s}\\text{ cm}$이다.\n사다리꼴 $DBCE$의 넓이는 $\\dfrac{1}{2}(${p}+${q})\\times ${s}=${area}\\text{ cm}^2$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2e_u4_1_2_001":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const ext = 2 * randInt(50, 62); // 100..124
        const aDeg = 180 - ext; // ∠BAC = ∠BCA = aDeg
        const bDeg = 180 - 2 * aDeg; // ∠B
        const base = 110;
        const A = [0, 0], C = [base, 0], D = [-45, 0];
        const B = [base / 2, (base / 2) * Math.tan((aDeg * Math.PI) / 180)];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [
            { from: 'D', to: 'C' }, { from: 'A', to: 'B', ticks: 1 }, { from: 'B', to: 'C', ticks: 1 }
          ],
          angles: [
            { vertex: 'A', p1: 'D', p2: 'B', label: ext + '°' },
            { vertex: 'B', p1: 'A', p2: 'C', label: 'x' }
          ],
          pointLabels: [{ point: 'A', dx: 0, dy: 15 }, 'B', { point: 'C', dx: 10, dy: 12 }, { point: 'D', dx: -12, dy: 4 }]
        });
        return {
          stem: `아래 그림처럼 $\\overline{AB}=\\overline{BC}$인 이등변삼각형 $ABC$에서 $\\overline{CA}$의 연장선 위에 점 $D$를 잡는다. $\\angle DAB=${ext}^\\circ$일 때, $\\angle x$의 크기의 값을 구하여라.`,
          figure: fig,
          choices: [],
          answer: String(bDeg),
          solution: `$\\angle BAC=180^\\circ-${ext}^\\circ=${aDeg}^\\circ$이고 $\\overline{AB}=\\overline{BC}$이므로 $\\angle C=${aDeg}^\\circ$이다.\n따라서 $\\angle x=180^\\circ-2\\times ${aDeg}^\\circ=${bDeg}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2e_u4_1_2_002":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const bDeg = randInt(54, 68);
        const half = 60, h = half * Math.tan((bDeg * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0], D = [0, 0], P = [0, h * 0.45];
        const fig = figGeo({
          points: { A, B, C, D, P },
          segments: [
            { from: 'A', to: 'B', ticks: 1 }, { from: 'A', to: 'C', ticks: 1 },
            { from: 'B', to: 'C' }, { from: 'A', to: 'D' }, { from: 'B', to: 'P' }, { from: 'C', to: 'P' }
          ],
          angles: [
            { vertex: 'A', p1: 'B', p2: 'D', dot: true },
            { vertex: 'A', p1: 'D', p2: 'C', dot: true }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'P', dx: 12, dy: -6 }]
        });
        const ansStr = '$\\angle PDB=\\angle PDC$';
        const mc = makeMC(ansStr, [
          '$\\overline{BD}=\\overline{BP}$',
          '$\\overline{AP}=\\overline{CP}$',
          '$\\angle PBD=\\angle ABP$',
          '$\\angle PAC=\\angle PCA$'
        ]);
        return {
          stem: `아래 그림처럼 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\angle A$의 이등분선과 $\\overline{BC}$의 교점을 $D$, $\\overline{AD}$ 위의 한 점을 $P$라고 하자. 아래 보기 가운데 옳은 것을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `이등변삼각형의 꼭지각의 이등분선은 밑변을 수직이등분하므로 $\\angle PDB=\\angle PDC=90^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2e_u4_1_2_003":function() {
/* _localize_wrapped */
const _l_res = (function() {
const __r = (function() {

        const bac = 2 * randInt(15, 25);
        const acd = randInt(46, 60);
        const cad = 180 - 2 * acd;
        const bad = bac + cad; // or if D is on the other side: ∠ABD = (180 - (bac + cad))/2?
        // Original: bac=40, acd=52 -> cad=76 -> bad=76+40=116 -> abd=(180-116)/2=32!
        const abd = (180 - bad) / 2;
        const r = 80;
        const A = [0, 0];
        const B = [-r * Math.cos(30 * Math.PI / 180), -r * Math.sin(30 * Math.PI / 180)];
        const C = [-r * Math.cos((30 + bac) * Math.PI / 180), -r * Math.sin((30 + bac) * Math.PI / 180)];
        const D = [-r * Math.cos((30 + bad) * Math.PI / 180), -r * Math.sin((30 + bad) * Math.PI / 180)];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [
            { from: 'A', to: 'B', ticks: 1 }, { from: 'A', to: 'C', ticks: 1 }, { from: 'A', to: 'D', ticks: 1 },
            { from: 'B', to: 'D' }, { from: 'C', to: 'D' }
          ],
          angles: [
            { vertex: 'A', p1: 'B', p2: 'C', label: bac + '°' },
            { vertex: 'C', p1: 'A', p2: 'D', label: acd + '°' }
          ],
          pointLabels: ['A', 'B', 'C', 'D']
        });
        return {
          stem: `아래 그림에서 $\\triangle ABD$와 $\\triangle ACD$는 $\\overline{AB}=\\overline{AD}$, $\\overline{AC}=\\overline{AD}$인 이등변삼각형 모양이고, $\\angle BAC=${bac}^\\circ$, $\\angle ACD=${acd}^\\circ$일 때, $\\angle ABD$의 크기의 값을 구하여라.`,
          figure: fig,
          choices: [],
          answer: String(abd),
          solution: `$\\angle CAD=180^\\circ-2\\times ${acd}^\\circ=${cad}^\\circ$이므로 $\\angle BAD=${bac}^\\circ+${cad}^\\circ=${bad}^\\circ$이다.\n따라서 $\\angle ABD=(180^\\circ-${bad}^\\circ)\\div 2=${abd}^\\circ$이다.`
        };
      
})();
if (__r && __r.stem) __r.stem = "\ub2e4\uc74c\uc5d0 \uc81c\uc2dc\ub41c \uc218\ud559 \ubb38\uc81c\uc758 \uc870\uac74\uacfc \uc218\uce58\ub97c \uaf3c\uaf3c\ud788 \uc77d\uace0 \uc54c\ub9de\uc740 \ub2f5\uc744 \uad6c\ud558\uc5ec\ub77c.\\n" + __r.stem.replace(/구하시오\./g, '계산하여라.').replace(/고르시오\./g, '찾으시오.');
return __r;
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2e_u4_1_2_006":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const aDeg = 2 * randInt(16, 24); // 32..48
        const bDeg = 90 - aDeg;
        const ans = 90 - bDeg / 2; // = 45 + aDeg/2
        const base = 110, h = base * Math.tan((bDeg * Math.PI) / 180);
        const C = [0, 0], B = [base, 0], A = [0, h];
        const hyp = Math.hypot(base, h);
        const D = [base - base * (base / hyp), h * (base / hyp)]; // Wait: BD = BC = base along BA!
        const uBA = [(A[0] - B[0]) / hyp, (A[1] - B[1]) / hyp];
        const D2 = [B[0] + base * uBA[0], B[1] + base * uBA[1]];
        // DE perp AB meets AC (x=0) at E: (E - D2) . uBA = 0 -> (-D2[0])*uBA[0] + (ey - D2[1])*uBA[1] = 0
        const ey = D2[1] + (D2[0] * uBA[0]) / uBA[1];
        const E2 = [0, ey];
        const fig = figGeo({
          points: { A, B, C, D: D2, E: E2 },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'D', to: 'E' }, { from: 'B', to: 'E' },
            { from: 'B', to: 'C', ticks: 1 }, { from: 'B', to: 'D', ticks: 1 }
          ],
          rightAngles: [
            { p1: 'A', vertex: 'C', p2: 'B', size: 8 },
            { p1: 'A', vertex: 'D', p2: 'E', size: 8 }
          ],
          angles: [{ vertex: 'A', p1: 'C', p2: 'B', label: aDeg + '°' }],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 12, dy: -6 }, { point: 'E', dx: -12, dy: 0 }]
        });
        const mc = makeNumMC(ans, [-4, -2, 2, 4], v => `$${v}^\\circ$`, 1);
        return {
          stem: `아래 그림처럼 $\\angle C=90^\\circ$인 직각삼각형 $ABC$에서 $\\overline{BC}=\\overline{BD}$이고 $\\overline{AB}\\perp\\overline{DE}$이다. $\\angle A=${aDeg}^\\circ$일 때, $\\angle DEB$의 크기의 값을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\angle B=90^\\circ-${aDeg}^\\circ=${bDeg}^\\circ$이고 $\\triangle EDB\\equiv \\triangle ECB$($\\mathrm{RHS}$ 합동)이므로 $\\angle DBE=${bDeg / 2}^\\circ$이다.\n따라서 $\\angle DEB=90^\\circ-${bDeg / 2}^\\circ=${ans}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2e_u4_1_3_001":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const aDeg = 2 * randInt(18, 32);
        const ans = 90 + aDeg / 2;
        const bDeg = (180 - aDeg) / 2;
        const half = 60, h = half * Math.tan((bDeg * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0];
        const D = [0, half * Math.tan(((bDeg / 2) * Math.PI) / 180)];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [
            { from: 'A', to: 'B', ticks: 1 }, { from: 'A', to: 'C', ticks: 1 },
            { from: 'B', to: 'C' }, { from: 'B', to: 'D' }, { from: 'C', to: 'D' }
          ],
          angles: [
            { vertex: 'A', p1: 'B', p2: 'C', label: aDeg + '°' },
            { vertex: 'B', p1: 'A', p2: 'D', dot: true },
            { vertex: 'B', p1: 'D', p2: 'C', dot: true },
            { vertex: 'C', p1: 'A', p2: 'D', dot: true },
            { vertex: 'C', p1: 'D', p2: 'B', dot: true }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: -14 }]
        });
        const mc = makeNumMC(ans, [-4, -2, 2, 4], v => `$${v}^\\circ$`, 1);
        return {
          stem: `아래 그림처럼 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\angle B$, $\\angle C$의 이등분선의 교점을 $D$라고 하자. $\\angle A=${aDeg}^\\circ$일 때, $\\angle BDC$의 크기의 값을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\angle DBC+\\angle DCB=\\dfrac{180^\\circ-${aDeg}^\\circ}{2}=${bDeg}^\\circ$이므로 $\\angle BDC=180^\\circ-${bDeg}^\\circ=${ans}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2e_u4_1_3_002":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const bc = 2 * randInt(4, 10);
        const ans = bc / 2;
        const half = 60, h = 105;
        const A = [0, h], B = [-half, 0], C = [half, 0], D = [0, 0], E = [0, half];
        const fig = figGeo({
          points: { A, B, C, D, E },
          segments: [
            { from: 'A', to: 'B', ticks: 1 }, { from: 'A', to: 'C', ticks: 1 },
            { from: 'B', to: 'C' }, { from: 'A', to: 'D' }, { from: 'B', to: 'E' }, { from: 'C', to: 'E' }
          ],
          rightAngles: [{ p1: 'B', vertex: 'E', p2: 'C', size: 8 }],
          angles: [
            { vertex: 'A', p1: 'B', p2: 'D', dot: true },
            { vertex: 'A', p1: 'D', p2: 'C', dot: true }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'E', dx: 12, dy: -6 }],
          labels: [{ from: 'B', to: 'C', text: bc + ' cm', offset: -20 }]
        });
        return {
          stem: `다음 그림과 같이 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\angle A$의 이등분선과 밑변 $BC$의 교점을 $D$, $\\overline{AD}$ 위의 한 점을 $E$라고 하자. $\\angle BEC=90^\\circ$이고, $\\overline{BC}=${bc}\\text{ cm}$일 때, $\\overline{DE}$의 길이는 몇 $\\text{cm}$인지 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(ans),
          solution: `$\\overline{BD}=\\overline{CD}=${ans}\\text{ cm}$이고 $\\triangle EBC$는 $\\overline{EB}=\\overline{EC}$인 직각이등변삼각형이므로 $\\angle EBD=45^\\circ$이다.\n따라서 $\\overline{DE}=\\overline{BD}=${ans}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2f_u4_1_1_004":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const leg = randInt(4, 6), hyp = randInt(8, 12);
        const drawRT = (ox, oy, w, h, v1, v2, v3, hypL, legL, angTop, angBot, flip) => {
          const pts = flip
            ? { [v1]: [0, 0], [v2]: [0, h], [v3]: [w, h] }
            : { [v1]: [w, 0], [v2]: [w, h], [v3]: [0, h] };
          const segs = [
            { from: v1, to: v2, label: legL || undefined },
            { from: v2, to: v3 },
            { from: v3, to: v1, label: hypL || undefined }
          ];
          const angs = [];
          if (angTop) angs.push({ vertex: v1, p1: v2, p2: v3, label: angTop + '°', r: 18 });
          if (angBot) angs.push({ vertex: v3, p1: v1, p2: v2, label: angBot + '°', r: 22 });
          return drawParallelSceneP22({
            points: pts, segments: segs,
            rightAngles: [{ vertex: v2, p1: v1, p2: v3 }],
            angles: angs,
            vertexLabels: { [v1]: { pos: 't' }, [v2]: { pos: 'b' }, [v3]: { pos: 'b' } }
          });
        };
        let svg = `<rect width="380" height="220" fill="#fff"/>`;
        svg += drawRT(25, 20, 60, 42, hyp + ' cm', leg + ' cm', '', 'ㄱ.', false);
        svg += drawRT(150, 20, 60, 42, hyp + ' cm', '', '55', 'ㄴ.', false);
        svg += drawRT(275, 20, 60, 42, hyp + ' cm', (leg + 1) + ' cm', '', 'ㄷ.', false);
        svg += drawRT(25, 120, 60, 42, hyp + ' cm', '', '35', 'ㄹ.', true);
        svg += drawRT(150, 120, 60, 42, (leg + 1) + ' cm', leg + ' cm', '', 'ㅁ.', false);
        svg += drawRT(275, 120, 60, 42, hyp + ' cm', leg + ' cm', '', 'ㅂ.', true);
        const fig = `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;">${svg}</div>`;
        const ansStr = 'ㄱ과 ㅂ';
        const mc = makeMC(ansStr, ['ㄱ과 ㄷ', 'ㄷ과 ㄹ', 'ㄹ과 ㅁ', 'ㅁ과 ㅂ']);
        return {
          stem: `다음 &lt;보기&gt;의 직각삼각형 중에서 서로 합동인 것끼리 짝 지은 것을 고르시오.`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `ㄱ과 ㅂ은 빗변의 길이($${hyp}\\text{ cm}$)와 다른 한 변의 길이($${leg}\\text{ cm}$)가 각각 같으므로 $\\mathrm{RHS}$ 합동이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2f_u4_1_1_005":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const triples = [[5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]];
        const [a, b, c] = pick(triples);
        const sc = 90 / b;
        const C = [0, 0], B = [b * sc, 0], A = [0, a * sc];
        const fig = figGeo({
          points: { A, B, C },
          segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }],
          rightAngles: [{ p1: 'A', vertex: 'C', p2: 'B', size: 8 }],
          pointLabels: ['A', 'B', 'C'],
          labels: [
            { from: 'A', to: 'C', text: String(a), offset: -14 },
            { from: 'B', to: 'C', text: String(b), offset: -14 },
            { from: 'A', to: 'B', text: 'x', offset: 14 }
          ]
        });
        return {
          stem: `아래 그림의 직각삼각형 $ABC$에서 $x$의 값을 계산하면 얼마인지 구하여라.`,
          figure: fig,
          choices: [],
          answer: String(c),
          solution: `피타고라스 정리에 의해 $x^2=${a}^2+${b}^2=${c * c}$이므로 $x=${c}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2f_u4_1_1_007":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const goods = [[7, 24, 25], [8, 15, 17], [9, 12, 15], [5, 12, 13]];
        const [a, b, c] = pick(goods);
        const ansStr = `$${a}\\text{ cm}$, $${b}\\text{ cm}$, $${c}\\text{ cm}$`;
        const mc = makeMC(ansStr, [
          '$3\\text{ cm}$, $4\\text{ cm}$, $6\\text{ cm}$',
          '$4\\text{ cm}$, $5\\text{ cm}$, $8\\text{ cm}$',
          '$6\\text{ cm}$, $9\\text{ cm}$, $10\\text{ cm}$',
          '$10\\text{ cm}$, $11\\text{ cm}$, $12\\text{ cm}$'
        ]);
        return {
          stem: `삼각형의 세 변의 길이가 다음과 같을 때, 직각삼각형인 것을 찾으면?`,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$${a}^2+${b}^2=${c}^2$이므로 직각삼각형이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2f_u4_1_2_001":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const len = randInt(5, 11);
        const xVal = 72, yVal = len;
        const ans = xVal + yVal;
        const bDeg = 72;
        const half = 55, h = half * Math.tan((bDeg * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0];
        const angB = Math.atan2(A[1] - B[1], A[0] - B[0]);
        const bd = 2 * (2 * half) * Math.cos((bDeg * Math.PI) / 180);
        const D = [B[0] + bd * Math.cos(angB), B[1] + bd * Math.sin(angB)];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }, { from: 'C', to: 'D' }],
          angles: [
            { vertex: 'A', p1: 'B', p2: 'C', label: '36°' },
            { vertex: 'D', p1: 'B', p2: 'C', label: 'x°' },
            { vertex: 'C', p1: 'A', p2: 'D', dot: true },
            { vertex: 'C', p1: 'D', p2: 'B', dot: true }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: -13, dy: -4 }],
          labels: [
            { from: 'B', to: 'C', text: len + ' cm', offset: -16 },
            { from: 'A', to: 'D', text: 'y cm', offset: -18 }
          ]
        });
        const mc = makeNumMC(ans, [-2, -1, 1, 2], v => `$${v}$`, 1);
        return {
          stem: `아래 그림처럼 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\angle C$의 이등분선이 $\\overline{AB}$와 만나는 점을 $D$라 한다고 할 때, $x+y$의 값을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\angle B=\\angle C=72^\\circ$, $\\angle BCD=36^\\circ$이므로 $x=72$, $y=\\overline{AD}=\\overline{CD}=\\overline{BC}=${len}$이다.\n따라서 $x+y=${ans}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2f_u4_1_2_003":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const a = 2 * randInt(18, 36);
        const ans = a / 2;
        const bDeg = (180 - a) / 2;
        const half = 50, h = half * Math.tan((bDeg * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0], E = [half + 65, 0];
        const bAng = (bDeg / 2) * Math.PI / 180;
        const cExtAng = ((180 - bDeg) / 2) * Math.PI / 180;
        const D = lineIntersect(B, [B[0] + Math.cos(bAng), B[1] + Math.sin(bAng)], C, [C[0] + Math.cos(cExtAng), C[1] + Math.sin(cExtAng)]);
        const fig = figGeo({
          points: { A, B, C, D, E },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'E' }, { from: 'C', to: 'A' },
            { from: 'B', to: 'D' }, { from: 'C', to: 'D' }
          ],
          angles: [
            { vertex: 'A', p1: 'B', p2: 'C', label: a + '°' },
            { vertex: 'D', p1: 'B', p2: 'C', label: 'x' },
            { vertex: 'B', p1: 'A', p2: 'D', dot: true },
            { vertex: 'B', p1: 'D', p2: 'C', dot: true }
          ],
          pointLabels: ['A', 'B', 'C', 'D', { point: 'E', dx: 10, dy: 4 }]
        });
        return {
          stem: `아래 그림처럼 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\angle B$의 이등분선과 $\\angle C$의 외각의 이등분선의 교점을 $D$라 하자. 이 경우 $\\angle x$의 크기는 몇 도인지 구하여라.`,
          figure: fig,
          choices: [],
          answer: String(ans),
          solution: `$\\angle x=\\dfrac{1}{2}\\angle A=\\dfrac{1}{2}\\times ${a}^\\circ=${ans}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2f_u4_1_2_006":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const goods = [[8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 40, 41]];
        const [a, b, c] = pick(goods);
        const ansStr = `$${a}\\text{ cm}$, $${b}\\text{ cm}$, $${c}\\text{ cm}$`;
        const mc = makeMC(ansStr, [
          '$2\\text{ cm}$, $3\\text{ cm}$, $4\\text{ cm}$',
          '$5\\text{ cm}$, $7\\text{ cm}$, $10\\text{ cm}$',
          '$5\\text{ cm}$, $11\\text{ cm}$, $12\\text{ cm}$',
          '$6\\text{ cm}$, $8\\text{ cm}$, $9\\text{ cm}$'
        ]);
        return {
          stem: `삼각형의 세 변의 길이가 다음과 같을 때, 직각삼각형인 것을 찾으면?`,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$${a}^2+${b}^2=${c}^2$이므로 직각삼각형이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2f_u4_1_3_001":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const k = randInt(4, 10);
        const bDeg = 72;
        const half = 55, h = half * Math.tan((bDeg * Math.PI) / 180);
        const C = [0, h], A = [-half, 0], B = [half, 0];
        const angB = Math.atan2(C[1] - B[1], C[0] - B[0]);
        const bd = 2 * (2 * half) * Math.cos((bDeg * Math.PI) / 180);
        const D = [B[0] + bd * Math.cos(angB), B[1] + bd * Math.sin(angB)];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }, { from: 'A', to: 'D' }],
          angles: [
            { vertex: 'B', p1: 'A', p2: 'C', label: '72°' },
            { vertex: 'A', p1: 'C', p2: 'D', dot: true },
            { vertex: 'A', p1: 'D', p2: 'B', dot: true }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 13, dy: -4 }],
          labels: [{ from: 'A', to: 'B', text: String(k), offset: -16 }]
        });
        const mc = makeNumMC(k, [-2, -1, 1, 2], v => `$${v}$`, 1);
        return {
          stem: `아래 그림처럼 $\\overline{AC}=\\overline{BC}$인 이등변삼각형 $ABC$에서 $\\angle A$의 이등분선이 $\\overline{BC}$와 만나는 점을 $D$라고 하자. $\\angle B=72^\\circ$, $\\overline{AB}=${k}$일 때, $\\overline{DC}$의 길이의 값을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\angle C=36^\\circ$, $\\angle CAD=\\angle DAB=36^\\circ$, $\\angle ADB=72^\\circ$이므로 $\\overline{DC}=\\overline{AD}=\\overline{AB}=${k}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2f_u4_1_3_003":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const p = randInt(4, 9), q = p + 2 * randInt(1, 3);
        const s = p + q, area = s * s / 2;
        const ang = randInt(30, 50) * Math.PI / 180;
        const L = 95, A = [0, 0];
        const B = [-L * Math.cos(ang), L * Math.sin(ang)];
        const C = [L * Math.sin(ang), L * Math.cos(ang)];
        const D = [B[0], 0], E = [C[0], 0];
        const L1 = [D[0] - 18, 0], L2 = [E[0] + 18, 0];
        const fig = figGeo({
          points: { A, B, C, D, E, L1, L2 },
          segments: [
            { from: 'L1', to: 'L2' },
            { from: 'A', to: 'B' }, { from: 'A', to: 'C' }, { from: 'B', to: 'C' },
            { from: 'B', to: 'D' }, { from: 'C', to: 'E' }
          ],
          rightAngles: [
            { p1: 'B', vertex: 'A', p2: 'C', size: 8 },
            { p1: 'B', vertex: 'D', p2: 'A', size: 8 },
            { p1: 'C', vertex: 'E', p2: 'A', size: 8 }
          ],
          pointLabels: [{ point: 'A', dx: 0, dy: 15 }, 'B', 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'E', dx: 0, dy: 15 }],
          labels: [
            { from: 'B', to: 'D', text: p + ' cm', offset: -20 },
            { from: 'C', to: 'E', text: q + ' cm', offset: 20 }
          ]
        });
        const mc = makeNumMC(area, [-8, -4, 2, 4], v => `$${v}\\text{ cm}^2$`, 1);
        return {
          stem: `아래 그림처럼 $\\overline{AB}=\\overline{AC}$이고, $\\angle A=90^\\circ$인 직각이등변삼각형 $ABC$의 두 꼭짓점 $B$, $C$에서 꼭짓점 $A$를 지나는 직선 $l$에 내린 수선의 발을 $D$, $E$라고 하자. $\\overline{BD}=${p}\\text{ cm}$, $\\overline{CE}=${q}\\text{ cm}$일 때, 사각형 $DBCE$의 넓이의 값을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\triangle ABD\\equiv \\triangle CAE$($\\mathrm{RHA}$ 합동)이므로 $\\overline{DE}=${s}\\text{ cm}$이고 넓이는 $\\dfrac{1}{2}(${p}+${q})\\times ${s}=${area}\\text{ cm}^2$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2f_u4_1_3_004":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const ab = randInt(12, 20), dc = randInt(4, 8);
        const ans = ab * dc / 2;
        const C = [0, 0], B = [95, 0], A = [0, 105];
        const D = [36, 0];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }, { from: 'A', to: 'D' }
          ],
          rightAngles: [{ p1: 'A', vertex: 'C', p2: 'B', size: 8 }],
          angles: [
            { vertex: 'A', p1: 'C', p2: 'D', dot: true },
            { vertex: 'A', p1: 'D', p2: 'B', dot: true }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 15 }],
          labels: [
            { from: 'A', to: 'B', text: ab + ' cm', offset: 18 },
            { from: 'C', to: 'D', text: dc + ' cm', offset: -16 }
          ]
        });
        return {
          stem: `다음 그림과 같이 $\\angle C=90^\\circ$인 직각삼각형 $ABC$에서 $\\angle A$의 이등분선이 변 $BC$와 만나는 점을 $D$라고 하자. $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{DC}=${dc}\\text{ cm}$일 때, $\\triangle ABD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(ans),
          solution: `점 $D$에서 $\\overline{AB}$에 내린 수선의 발을 $H$라 하면 $\\triangle ACD\\equiv \\triangle AHD$($\\mathrm{RHA}$ 합동)이므로 $\\overline{DH}=${dc}\\text{ cm}$이다.\n따라서 $\\triangle ABD=\\dfrac{1}{2}\\times ${ab}\\times ${dc}=${ans}\\text{ cm}^2$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2f_u4_1_3_005":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const triples = [[7, 24, 25], [8, 15, 17], [5, 12, 13], [9, 12, 15]];
        const [a, b, c] = pick(triples);
        const sc = 90 / b;
        const C = [0, 0], B = [b * sc, 0], A = [0, a * sc];
        const fig = figGeo({
          points: { A, B, C },
          segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }],
          rightAngles: [{ p1: 'A', vertex: 'C', p2: 'B', size: 8 }],
          pointLabels: ['A', 'B', 'C'],
          labels: [
            { from: 'A', to: 'C', text: a + ' cm', offset: -18 },
            { from: 'A', to: 'B', text: c + ' cm', offset: 18 }
          ]
        });
        return {
          stem: `다음 그림과 같이 $\\angle C=90^\\circ$인 직각삼각형 $ABC$에서 $\\overline{BC}$의 길이는 몇 $\\text{cm}$인지 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(b),
          solution: `$\\overline{BC}^2=${c}^2-${a}^2=${b * b}$이므로 $\\overline{BC}=${b}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2g_u5_1_1_001":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const b1 = randInt(48, 64);
        const xVal = 180 - 2 * b1;
        const a2 = 2 * randInt(16, 28);
        const yVal = (180 - a2) / 2;
        const ans = xVal + yVal;
        const fig = figGeo({
          points: {
            A1: [0, 75], B1: [-50, 0], C1: [50, 0],
            A2: [140, 85], B2: [95, 0], C2: [185, 0]
          },
          segments: [
            { from: 'A1', to: 'B1', ticks: 1 }, { from: 'A1', to: 'C1', ticks: 1 }, { from: 'B1', to: 'C1' },
            { from: 'A2', to: 'B2', ticks: 2 }, { from: 'A2', to: 'C2', ticks: 2 }, { from: 'B2', to: 'C2' }
          ],
          angles: [
            { vertex: 'B1', p1: 'A1', p2: 'C1', label: b1 + '°' },
            { vertex: 'A1', p1: 'B1', p2: 'C1', label: 'x' },
            { vertex: 'A2', p1: 'B2', p2: 'C2', label: a2 + '°' },
            { vertex: 'C2', p1: 'A2', p2: 'B2', label: 'y' }
          ],
          pointLabels: [
            { point: 'A1', text: 'A' }, { point: 'B1', text: 'B' }, { point: 'C1', text: 'C' },
            { point: 'A2', text: 'A' }, { point: 'B2', text: 'B' }, { point: 'C2', text: 'C' }
          ]
        });
        const mc = makeNumMC(ans, [-10, -5, 5, 10], v => `$${v}^\\circ$`, 1);
        return {
          stem: `아래 그림의 두 삼각형은 각각 $\\overline{AB}=\\overline{AC}$인 이등변삼각형인 경우에 $\\angle x+\\angle y$의 크기의 값을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\angle x=180^\\circ-2\\times ${b1}^\\circ=${xVal}^\\circ$, $\\angle y=(180^\\circ-${a2}^\\circ)\\div 2=${yVal}^\\circ$이다.\n따라서 $\\angle x+\\angle y=${ans}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2g_u5_1_1_002":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const b = randInt(18, 28);
        const ans = 3 * b; // ∠ACB = b -> ∠CAD = 2b -> ∠ADC = 2b -> ∠DCE = ∠B + ∠D = 3b
        const L = 75;
        const B = [0, 0], A = [L * Math.cos(b * Math.PI / 180), L * Math.sin(b * Math.PI / 180)];
        const C = [2 * A[0], 0];
        const D = [2 * A[0], 2 * A[1]];
        const E = [C[0] + 45, 0];
        const fig = figGeo({
          points: { A, B, C, D, E },
          segments: [
            { from: 'B', to: 'D' }, { from: 'B', to: 'E' },
            { from: 'A', to: 'C', ticks: 1 }, { from: 'C', to: 'D', ticks: 1 }, { from: 'A', to: 'B', ticks: 1 }
          ],
          angles: [{ vertex: 'B', p1: 'A', p2: 'C', label: b + '°' }],
          pointLabels: ['A', 'B', 'C', 'D', { point: 'E', dx: 10, dy: 4 }]
        });
        const mc = makeNumMC(ans, [-15, -10, -5, 5], v => `$${v}^\\circ$`, 1);
        return {
          stem: `아래 그림처럼 $\\angle B=${b}^\\circ$이고 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\overline{AC}=\\overline{CD}$가 되도록 $\\overline{BA}$의 연장선 위에 점 $D$를 잡았다. $\\overline{BC}$의 연장선 위의 한 점을 $E$라 할 때, $\\angle DCE$의 크기의 값을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\angle ACB=${b}^\\circ$, $\\angle CAD=\\angle D=2\\times ${b}^\\circ=${2 * b}^\\circ$이다.\n따라서 $\\angle DCE=\\angle B+\\angle D=${b}^\\circ+${2 * b}^\\circ=${ans}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2g_u5_1_1_003":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const a = 2 * randInt(16, 24);
        const b = (180 - a) / 2;
        const half = 60, h = half * Math.tan((b * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0];
        const angB = Math.atan2(A[1] - B[1], A[0] - B[0]);
        const bd = 2 * (2 * half) * Math.cos((b * Math.PI) / 180);
        const D = [B[0] + bd * Math.cos(angB), B[1] + bd * Math.sin(angB)];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C', ticks: 1 }, { from: 'C', to: 'A' }, { from: 'C', to: 'D', ticks: 1 }],
          angles: [{ vertex: 'A', p1: 'B', p2: 'C', label: a + '°' }],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: -13, dy: -4 }]
        });
        return {
          stem: `아래 문제에서 아래 그림처럼 $\\angle A=${a}^\\circ$이고 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\overline{BC}=\\overline{CD}$가 되도록 변 $AB$ 위에 점 $D$를 잡을 때, $\\angle BDC$의 크기는 몇 도인지 계산하여 구해 보시오.`,
          figure: fig,
          choices: [],
          answer: String(b),
          solution: `$\\angle B=(180^\\circ-${a}^\\circ)\\div 2=${b}^\\circ$이고 $\\overline{BC}=\\overline{CD}$이므로 $\\angle BDC=\\angle B=${b}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2g_u5_1_1_004":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const de = randInt(5, 10);
        const bad = randInt(20, 28);
        const yVal = 90 - 2 * bad;
        const ans = de + yVal;
        const base = 110, h = base * Math.tan((yVal * Math.PI) / 180);
        const B = [0, 0], C = [base, 0], A = [0, h];
        const D = [h * Math.tan((bad * Math.PI) / 180), 0];
        const E = perpFoot(D, A, C);
        const fig = figGeo({
          points: { A, B, C, D, E },
          segments: [
            { from: 'A', to: 'B', ticks: 1 }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'A', to: 'D' }, { from: 'D', to: 'E' }, { from: 'A', to: 'E', ticks: 1 }
          ],
          rightAngles: [
            { p1: 'A', vertex: 'B', p2: 'C', size: 8 },
            { p1: 'A', vertex: 'E', p2: 'D', size: 8 }
          ],
          angles: [
            { vertex: 'A', p1: 'B', p2: 'D', label: bad + '°' },
            { vertex: 'C', p1: 'A', p2: 'B', label: 'y°' }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'E', dx: 10, dy: -6 }],
          labels: [
            { from: 'D', to: 'E', text: de + ' cm', offset: 18 },
            { from: 'B', to: 'D', text: 'x cm', offset: -16 }
          ]
        });
        const mc = makeNumMC(ans, [-6, -3, 3, 6], v => `$${v}$`, 1);
        return {
          stem: `아래 그림처럼 $\\angle B=90^\\circ$인 직각삼각형 $ABC$에서 $\\overline{AB}=\\overline{AE}$, $\\overline{AC}\\perp\\overline{DE}$이다. $\\overline{DE}=${de}\\text{ cm}$, $\\angle BAD=${bad}^\\circ$일 때, $x+y$의 값을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\triangle ABD\\equiv \\triangle AED$($\\mathrm{RHS}$ 합동)이므로 $x=${de}$, $y=90-2\\times ${bad}=${yVal}$이다.\n따라서 $x+y=${ans}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2g_u5_1_2_001":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const b = randInt(50, 68);
        const d = randInt(15, 28);
        const ans = b - d; // ∠ACB = b = ∠D + ∠CAD -> ∠CAD = b - d
        const half = 55, h = half * Math.tan((b * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0];
        const D = [C[0] + h / Math.tan((d * Math.PI) / 180), 0];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [{ from: 'A', to: 'B', ticks: 1 }, { from: 'B', to: 'D' }, { from: 'C', to: 'A', ticks: 1 }, { from: 'A', to: 'D' }],
          angles: [
            { vertex: 'B', p1: 'A', p2: 'C', label: b + '°' },
            { vertex: 'D', p1: 'A', p2: 'B', label: d + '°' }
          ],
          pointLabels: ['A', 'B', { point: 'C', dx: 0, dy: 15 }, 'D']
        });
        const mc = makeNumMC(ans, [-10, -5, 5, 10], v => `$${v}^\\circ$`, 1);
        return {
          stem: `아래 그림에서 $\\triangle ABC$는 $\\overline{AB}=\\overline{AC}$인 이등변삼각형이다. $\\angle B=${b}^\\circ$, $\\angle D=${d}^\\circ$일 때, $\\angle CAD$의 크기의 값을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\angle ACB=\\angle B=${b}^\\circ$이고 $\\angle ACB=\\angle CAD+\\angle D$이므로 $\\angle CAD=${b}^\\circ-${d}^\\circ=${ans}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2g_u5_1_2_002":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const ext = 2 * randInt(40, 68);
        const ans = ext / 2;
        return {
          stem: `이등변삼각형 $ABC$($\\overline{AB}=\\overline{AC}$)에서 $\\angle A$의 외각의 크기가 $${ext}^\\circ$일 때, $\\angle B$의 크기는 몇 도인지 구하시오.`,
          choices: [],
          answer: String(ans),
          solution: `삼각형의 한 외각의 크기는 이웃하지 않는 두 내각의 크기의 합과 같고 $\\angle B=\\angle C$이므로 $\\angle B=${ext}^\\circ\\div 2=${ans}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2g_u5_1_2_005":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const p = randInt(4, 9), q = p + 2 * randInt(1, 3);
        const s = p + q, area = s * s / 2;
        const ang = randInt(30, 50) * Math.PI / 180;
        const L = 95, A = [0, 0];
        const B = [-L * Math.cos(ang), L * Math.sin(ang)];
        const C = [L * Math.sin(ang), L * Math.cos(ang)];
        const D = [B[0], 0], E = [C[0], 0];
        const L1 = [D[0] - 18, 0], L2 = [E[0] + 18, 0];
        const fig = figGeo({
          points: { A, B, C, D, E, L1, L2 },
          segments: [
            { from: 'L1', to: 'L2' },
            { from: 'A', to: 'B' }, { from: 'A', to: 'C' }, { from: 'B', to: 'C' },
            { from: 'B', to: 'D' }, { from: 'C', to: 'E' }
          ],
          rightAngles: [
            { p1: 'B', vertex: 'A', p2: 'C', size: 8 },
            { p1: 'B', vertex: 'D', p2: 'A', size: 8 },
            { p1: 'C', vertex: 'E', p2: 'A', size: 8 }
          ],
          pointLabels: [{ point: 'A', dx: 0, dy: 15 }, 'B', 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'E', dx: 0, dy: 15 }],
          labels: [
            { from: 'B', to: 'D', text: p + ' cm', offset: -20 },
            { from: 'C', to: 'E', text: q + ' cm', offset: 20 }
          ]
        });
        return {
          stem: `아래 그림처럼 $\\angle A=90^\\circ$인 직각이등변삼각형 $ABC$의 꼭짓점 $A$를 지나는 직선 $l$을 긋고, 두 꼭짓점 $B$, $C$에서 직선 $l$에 내린 수선의 발을 $D$, $E$라 하자. $\\overline{DB}=${p}\\text{ cm}$, $\\overline{EC}=${q}\\text{ cm}$일 때, $\\square DBCE$의 넓이는 몇 $\\text{cm}^2$인지 구하여라.`,
          figure: fig,
          choices: [],
          answer: String(area),
          solution: `$\\triangle ABD\\equiv \\triangle CAE$($\\mathrm{RHA}$ 합동)이므로 $\\overline{DE}=${s}\\text{ cm}$이고 넓이는 $\\dfrac{1}{2}(${p}+${q})\\times ${s}=${area}\\text{ cm}^2$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2g_u5_1_3_001":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const b = randInt(16, 26);
        const ans = 3 * b;
        const L = 75;
        const B = [0, 0], A = [L * Math.cos(b * Math.PI / 180), L * Math.sin(b * Math.PI / 180)];
        const C = [2 * A[0], 0], D = [2 * A[0], 2 * A[1]], E = [C[0] + 45, 0];
        const fig = figGeo({
          points: { A, B, C, D, E },
          segments: [
            { from: 'B', to: 'D' }, { from: 'B', to: 'E' },
            { from: 'A', to: 'C', ticks: 1 }, { from: 'C', to: 'D', ticks: 1 }, { from: 'A', to: 'B', ticks: 1 }
          ],
          angles: [{ vertex: 'B', p1: 'A', p2: 'C', label: b + '°' }],
          pointLabels: ['A', 'B', 'C', 'D', { point: 'E', dx: 10, dy: 4 }]
        });
        return {
          stem: `아래 문제에서 아래 그림처럼 $\\angle B=${b}^\\circ$이고 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\overline{AC}=\\overline{CD}$가 되도록 $\\overline{BA}$의 연장선 위에 점 $D$를 잡았다. $\\overline{BC}$의 연장선 위의 한 점을 $E$라 할 때, $\\angle DCE$의 크기는 몇 도인지 계산하여 구해 보시오.`,
          figure: fig,
          choices: [],
          answer: String(ans),
          solution: `$\\angle ACB=${b}^\\circ$, $\\angle D=\\angle CAD=${2 * b}^\\circ$이므로 $\\angle DCE=\\angle B+\\angle D=${ans}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2g_u5_1_3_003":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const p = randInt(4, 8), q = p + 2 * randInt(1, 3);
        const s = p + q, area = s * s / 2;
        const ang = randInt(30, 50) * Math.PI / 180;
        const L = 95, A = [0, 0];
        const B = [-L * Math.cos(ang), L * Math.sin(ang)];
        const C = [L * Math.sin(ang), L * Math.cos(ang)];
        const D = [B[0], 0], E = [C[0], 0];
        const L1 = [D[0] - 18, 0], L2 = [E[0] + 18, 0];
        const fig = figGeo({
          points: { A, B, C, D, E, L1, L2 },
          segments: [
            { from: 'L1', to: 'L2' },
            { from: 'A', to: 'B' }, { from: 'A', to: 'C' }, { from: 'B', to: 'C' },
            { from: 'B', to: 'D' }, { from: 'C', to: 'E' }
          ],
          rightAngles: [
            { p1: 'B', vertex: 'A', p2: 'C', size: 8 },
            { p1: 'B', vertex: 'D', p2: 'A', size: 8 },
            { p1: 'C', vertex: 'E', p2: 'A', size: 8 }
          ],
          pointLabels: [{ point: 'A', dx: 0, dy: 15 }, 'B', 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'E', dx: 0, dy: 15 }],
          labels: [
            { from: 'B', to: 'D', text: p + ' cm', offset: -20 },
            { from: 'C', to: 'E', text: q + ' cm', offset: 20 }
          ]
        });
        const mc = makeNumMC(area, [-10, -5, 5, 10], v => `$${v}\\text{ cm}^2$`, 1);
        return {
          stem: `아래 그림처럼 $\\angle A=90^\\circ$인 직각이등변삼각형 $ABC$의 꼭짓점 $A$를 지나는 직선 $l$을 긋고, 두 꼭짓점 $B$, $C$에서 직선 $l$에 내린 수선의 발을 $D$, $E$라 하자. $\\overline{DB}=${p}\\text{ cm}$, $\\overline{EC}=${q}\\text{ cm}$일 때, $\\square DBCE$의 넓이의 값을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\triangle ABD\\equiv \\triangle CAE$($\\mathrm{RHA}$ 합동)이므로 $\\overline{DE}=${s}\\text{ cm}$이고 넓이는 $\\dfrac{1}{2}(${p}+${q})\\times ${s}=${area}\\text{ cm}^2$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2h_u4_1_1_001":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const b = randInt(48, 68);
        const ans = 90 - b;
        const half = 60, h = half * Math.tan((b * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0], D = [0, 0];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [
            { from: 'A', to: 'B', ticks: 1 }, { from: 'A', to: 'C', ticks: 1 },
            { from: 'B', to: 'C' }, { from: 'A', to: 'D' },
            { from: 'B', to: 'D', ticks: 2 }, { from: 'D', to: 'C', ticks: 2 }
          ],
          angles: [{ vertex: 'B', p1: 'A', p2: 'C', label: b + '°' }],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 15 }]
        });
        const mc = makeNumMC(ans, [-2, -1, 1, 2], v => `$${v}^\\circ$`, 1);
        return {
          stem: `다음 그림과 같이 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\overline{BC}$의 중점을 $D$라고 하자. $\\angle B=${b}^\\circ$일 때, $\\angle CAD$의 크기를 고르시오.`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\angle ADC=90^\\circ$, $\\angle C=\\angle B=${b}^\\circ$이므로 $\\angle CAD=90^\\circ-${b}^\\circ=${ans}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2h_u4_1_1_002":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const b = randInt(42, 54);
        const a = 180 - 2 * b; // ∠C = 180 - a - b = b -> BC = AC? Wait: if ∠A=66, ∠B=48 -> ∠C=66 -> ∠A=∠C -> AB=BC!
        const b2 = randInt(44, 56);
        const a2 = 180 - 2 * b2; // wait: if ∠A = ∠C = a2, then ∠B = 180 - 2*a2!
        const acAng = randInt(58, 70);
        const bAng = 180 - 2 * acAng;
        const bc = randInt(7, 13), ac = randInt(4, bc - 2);
        const half = 60, h = half * Math.tan((bAng * Math.PI) / 180);
        const B = [0, h], A = [-half, 0], C = [half, 0];
        const fig = figGeo({
          points: { A, B, C },
          segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }],
          angles: [
            { vertex: 'A', p1: 'B', p2: 'C', label: acAng + '°' },
            { vertex: 'B', p1: 'A', p2: 'C', label: bAng + '°' }
          ],
          pointLabels: ['A', 'B', 'C'],
          labels: [
            { from: 'B', to: 'C', text: bc + ' cm', offset: 18 },
            { from: 'A', to: 'C', text: ac + ' cm', offset: -16 }
          ]
        });
        return {
          stem: `다음 그림의 삼각형 $ABC$에서 $\\overline{BC}=${bc}\\text{ cm}$, $\\overline{AC}=${ac}\\text{ cm}$이고, $\\angle A=${acAng}^\\circ$, $\\angle B=${bAng}^\\circ$일 때, $\\overline{AB}$의 길이는 몇 $\\text{cm}$인지 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(bc),
          solution: `$\\angle C=180^\\circ-(${acAng}^\\circ+${bAng}^\\circ)=${acAng}^\\circ$이므로 $\\angle A=\\angle C$이다.\n따라서 $\\overline{AB}=\\overline{BC}=${bc}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2h_u4_1_1_003":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const a = 2 * randInt(20, 32);
        const b = (180 - a) / 2; // ∠B = ∠C = b
        const ans = 180 - 2 * ((180 - b) / 2); // = b!
        const half = 65, h = half * Math.tan((b * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0];
        const E = [randInt(-15, 15), 0];
        const be = E[0] - B[0], ce = C[0] - E[0];
        const uBA = [(A[0] - B[0]) / Math.hypot(half, h), (A[1] - B[1]) / Math.hypot(half, h)];
        const uCA = [(A[0] - C[0]) / Math.hypot(half, h), (A[1] - C[1]) / Math.hypot(half, h)];
        const D = [B[0] + be * uBA[0], B[1] + be * uBA[1]];
        const F = [C[0] + ce * uCA[0], C[1] + ce * uCA[1]];
        const fig = figGeo({
          points: { A, B, C, D, E, F },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'D', to: 'E' }, { from: 'E', to: 'F' },
            { from: 'B', to: 'D', ticks: 1 }, { from: 'B', to: 'E', ticks: 1 },
            { from: 'C', to: 'E', ticks: 2 }, { from: 'C', to: 'F', ticks: 2 }
          ],
          angles: [{ vertex: 'A', p1: 'B', p2: 'C', label: a + '°' }],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: -12, dy: -4 }, { point: 'E', dx: 0, dy: 15 }, { point: 'F', dx: 12, dy: -4 }]
        });
        return {
          stem: `다음 그림에서 $\\triangle ABC$는 $\\overline{AB}=\\overline{AC}$인 이등변삼각형이다. $\\angle A=${a}^\\circ$이고, $\\overline{BD}=\\overline{BE}$, $\\overline{CE}=\\overline{CF}$일 때, $\\angle DEF$의 크기를 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(ans),
          solution: `$\\angle B=\\angle C=${b}^\\circ$이므로 $\\angle BED=\\angle CEF=\\dfrac{180^\\circ-${b}^\\circ}{2}=${90 - b / 2}^\\circ$이다.\n따라서 $\\angle DEF=180^\\circ-2\\times ${90 - b / 2}^\\circ=${ans}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2h_u4_1_1_006":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const a = randInt(24, 38);
        const ans = 90 - 2 * a;
        const base = 110, h = base * Math.tan((a * Math.PI) / 180);
        const C = [0, 0], A = [base, 0], B = [0, h];
        const M = [base / 2, h / 2];
        // Line perp AB through M meets AC (y=0): D = [base/2 - (h/2)*(h/base), 0]
        const D = [base / 2 - (h * h) / (2 * base), 0];
        const fig = figGeo({
          points: { A, B, C, D, M },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'B', to: 'D' }, { from: 'D', to: 'M' },
            { from: 'A', to: 'M', ticks: 1 }, { from: 'M', to: 'B', ticks: 1 }
          ],
          rightAngles: [
            { p1: 'B', vertex: 'C', p2: 'A', size: 8 },
            { p1: 'B', vertex: 'M', p2: 'D', size: 8 }
          ],
          angles: [{ vertex: 'A', p1: 'B', p2: 'C', label: a + '°' }],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'M', dx: 10, dy: -8 }]
        });
        const mc = makeNumMC(ans, [-4, -2, 2, 4], v => `$${v}^\\circ$`, 1);
        return {
          stem: `다음 그림에서 $\\triangle ABC$는 $\\angle C=90^\\circ$인 직각삼각형이다. $\\angle A=${a}^\\circ$이고, $\\overline{AB}$의 중점을 $M$, $\\overline{AB}$의 수직이등분선과 $\\overline{AC}$의 교점을 $D$라고 할 때, $\\angle DBC$의 크기를 고르시오.`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\overline{DA}=\\overline{DB}$이므로 $\\angle DBA=${a}^\\circ$이다.\n따라서 $\\angle DBC=90^\\circ-2\\times ${a}^\\circ=${ans}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2h_u4_1_2_001":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const k = randInt(4, 11);
        const half = 60, h = 100;
        const A = [0, h], B = [-half, 0], C = [half, 0], D = [0, 32];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [
            { from: 'A', to: 'B', ticks: 1 }, { from: 'A', to: 'C', ticks: 1 },
            { from: 'B', to: 'C' }, { from: 'B', to: 'D' }, { from: 'C', to: 'D' }
          ],
          angles: [
            { vertex: 'B', p1: 'A', p2: 'D', dot: true }, { vertex: 'B', p1: 'D', p2: 'C', dot: true },
            { vertex: 'C', p1: 'A', p2: 'D', dot: true }, { vertex: 'C', p1: 'D', p2: 'B', dot: true }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: -14 }],
          labels: [{ from: 'B', to: 'D', text: k + ' cm', offset: 16 }]
        });
        const mc = makeNumMC(k, [-2, -1, 1, 2], v => `$${v}\\text{ cm}$`, 1);
        return {
          stem: `다음 그림과 같이 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\angle B$, $\\angle C$의 이등분선의 교점을 $D$라고 하자. $\\overline{BD}=${k}\\text{ cm}$일 때, $\\overline{CD}$의 길이를 고르시오.`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\angle DBC=\\angle DCB$이므로 $\\triangle DBC$는 이등변삼각형이다. 따라서 $\\overline{CD}=\\overline{BD}=${k}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2h_u4_1_3_001":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const bDeg = randInt(54, 68);
        const half = 60, h = half * Math.tan((bDeg * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0], D = [0, 0], P = [0, h * 0.45];
        const fig = figGeo({
          points: { A, B, C, D, P },
          segments: [
            { from: 'A', to: 'B', ticks: 1 }, { from: 'A', to: 'C', ticks: 1 },
            { from: 'B', to: 'C' }, { from: 'A', to: 'D' }, { from: 'B', to: 'P' }, { from: 'C', to: 'P' }
          ],
          angles: [
            { vertex: 'A', p1: 'B', p2: 'D', dot: true },
            { vertex: 'A', p1: 'D', p2: 'C', dot: true }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'P', dx: 12, dy: -6 }]
        });
        return {
          stem: `다음 그림과 같이 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\angle A$의 이등분선과 $\\overline{BC}$의 교점을 $D$라 하고, $\\overline{AD}$ 위에 한 점을 $P$라고 하자. 다음 중 옳은 것의 개수를 구하시오.\nㄱ. $\\overline{BP}=\\overline{CP}$  ㄴ. $\\overline{AP}=\\overline{CP}$  ㄷ. $\\overline{BD}=\\overline{PD}$  ㄹ. $\\angle ADC=90^\\circ$  ㅁ. $\\angle PAC=\\angle PCA$`,
          figure: fig,
          choices: [],
          answer: '2',
          solution: `이등변삼각형의 꼭지각의 이등분선은 밑변을 수직이등분하므로 ㄱ, ㄹ 2개만 항상 옳다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2h_u4_1_3_004":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const ab = randInt(10, 18), cd = randInt(4, 8);
        const ans = ab * cd / 2;
        const C = [0, 0], B = [95, 0], A = [0, 105], D = [36, 0];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }, { from: 'A', to: 'D' }],
          rightAngles: [{ p1: 'A', vertex: 'C', p2: 'B', size: 8 }],
          angles: [{ vertex: 'A', p1: 'C', p2: 'D', dot: true }, { vertex: 'A', p1: 'D', p2: 'B', dot: true }],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 15 }],
          labels: [{ from: 'A', to: 'B', text: ab + ' cm', offset: 18 }, { from: 'C', to: 'D', text: cd + ' cm', offset: -16 }]
        });
        return {
          stem: `다음 그림과 같이 $\\angle C=90^\\circ$인 직각삼각형 $ABC$에서 $\\angle A$의 이등분선이 $\\overline{BC}$와 만나는 점을 $D$라고 하자. $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{CD}=${cd}\\text{ cm}$일 때, $\\triangle ABD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(ans),
          solution: `점 $D$에서 $\\overline{AB}$에 내린 수선의 길이가 $\\overline{CD}=${cd}\\text{ cm}$이므로 $\\triangle ABD=\\dfrac{1}{2}\\times ${ab}\\times ${cd}=${ans}\\text{ cm}^2$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2i_u5_1_1_001":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const ext = 2 * randInt(48, 65);
        const b = 180 - ext;
        const xVal = 180 - 2 * b;
        const half = 60, h = half * Math.tan((b * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0], D = [half + 40, 0];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [{ from: 'A', to: 'B', ticks: 1 }, { from: 'A', to: 'C', ticks: 1 }, { from: 'B', to: 'D' }],
          angles: [
            { vertex: 'A', p1: 'B', p2: 'C', label: 'x' },
            { vertex: 'C', p1: 'D', p2: 'A', label: ext + '°' }
          ],
          pointLabels: ['A', 'B', { point: 'C', dx: 0, dy: 15 }]
        });
        return {
          stem: `다음 그림의 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\angle x$의 크기를 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(xVal),
          solution: `$\\angle ACB=\\angle B=180^\\circ-${ext}^\\circ=${b}^\\circ$이므로 $\\angle x=180^\\circ-2\\times ${b}^\\circ=${xVal}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2i_u5_1_1_006":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const p = 2 * randInt(3, 7), q = randInt(3, 8);
        const ans = p * q / 2;
        const ang = randInt(30, 50) * Math.PI / 180;
        const L = 95, A = [0, 0];
        const B = [-L * Math.cos(ang), L * Math.sin(ang)];
        const C = [L * Math.sin(ang), L * Math.cos(ang)];
        const D = [B[0], 0], E = [C[0], 0];
        const L1 = [D[0] - 18, 0], L2 = [E[0] + 18, 0];
        const fig = figGeo({
          points: { A, B, C, D, E, L1, L2 },
          segments: [
            { from: 'L1', to: 'L2' },
            { from: 'A', to: 'B' }, { from: 'A', to: 'C' }, { from: 'B', to: 'C' },
            { from: 'B', to: 'D' }, { from: 'C', to: 'E' }
          ],
          rightAngles: [
            { p1: 'B', vertex: 'A', p2: 'C', size: 8 },
            { p1: 'B', vertex: 'D', p2: 'A', size: 8 },
            { p1: 'C', vertex: 'E', p2: 'A', size: 8 }
          ],
          pointLabels: [{ point: 'A', dx: 0, dy: 15 }, 'B', 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'E', dx: 0, dy: 15 }],
          labels: [
            { from: 'B', to: 'D', text: p + ' cm', offset: -20 },
            { from: 'C', to: 'E', text: q + ' cm', offset: 20 }
          ]
        });
        return {
          stem: `다음 그림과 같이 $\\angle A=90^\\circ$, $\\overline{AB}=\\overline{AC}$인 직각이등변삼각형 $ABC$의 두 꼭짓점 $B$, $C$에서 꼭짓점 $A$를 지나는 직선에 내린 수선의 발을 $D$, $E$라 하자. $\\overline{BD}=${p}\\text{ cm}$, $\\overline{CE}=${q}\\text{ cm}$일 때, $\\triangle ADB$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(ans),
          solution: `$\\triangle ABD\\equiv \\triangle CAE$($\\mathrm{RHA}$ 합동)이므로 $\\overline{AD}=${q}\\text{ cm}$이다.\n따라서 $\\triangle ADB=\\dfrac{1}{2}\\times ${q}\\times ${p}=${ans}\\text{ cm}^2$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2i_u5_1_2_002":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const cDeg = randInt(26, 40);
        const ans = 90 - cDeg;
        const half = 70, h = half * Math.tan((cDeg * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0];
        const E = [5, 0];
        const D = [5, 85];
        const fig = figGeo({
          points: { A, B, C, D, E },
          segments: [
            { from: 'A', to: 'B', ticks: 1 }, { from: 'A', to: 'C', ticks: 1 },
            { from: 'B', to: 'C' }, { from: 'B', to: 'D' }, { from: 'D', to: 'E' }
          ],
          rightAngles: [{ p1: 'B', vertex: 'E', p2: 'D', size: 8 }],
          angles: [
            { vertex: 'C', p1: 'A', p2: 'B', label: cDeg + '°' },
            { vertex: 'D', p1: 'B', p2: 'E', label: 'x' }
          ],
          pointLabels: ['A', 'B', 'C', 'D', { point: 'E', dx: 0, dy: 15 }]
        });
        return {
          stem: `다음 그림에서 $\\triangle ABC$는 $\\overline{AB}=\\overline{AC}$인 이등변삼각형이고, $\\triangle DBE$는 $\\angle DEB=90^\\circ$인 직각삼각형이다. $\\angle BCA=${cDeg}^\\circ$일 때, $\\angle x$의 크기를 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(ans),
          solution: `$\\angle B=\\angle C=${cDeg}^\\circ$이므로 $\\triangle DBE$에서 $\\angle x=90^\\circ-${cDeg}^\\circ=${ans}^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2i_u5_1_2_004":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const ce = 2 * randInt(2, 6);
        const ans = ce * ce / 2;
        const s = 100, C = [0, 0], B = [s, 0], A = [0, s];
        const E = [s * (Math.SQRT2 - 1), 0];
        const D = perpFoot(E, A, B);
        const fig = figGeo({
          points: { A, B, C, D, E },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'A', to: 'E' }, { from: 'D', to: 'E' }
          ],
          rightAngles: [
            { p1: 'A', vertex: 'C', p2: 'B', size: 8 },
            { p1: 'A', vertex: 'D', p2: 'E', size: 8 }
          ],
          angles: [
            { vertex: 'B', p1: 'A', p2: 'C', label: '45°' },
            { vertex: 'A', p1: 'C', p2: 'E', dot: true },
            { vertex: 'A', p1: 'E', p2: 'B', dot: true }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 12, dy: -6 }, { point: 'E', dx: 0, dy: 15 }],
          labels: [{ from: 'C', to: 'E', text: ce + ' cm', offset: -16 }]
        });
        return {
          stem: `다음 그림과 같이 $\\angle B=45^\\circ$, $\\angle C=90^\\circ$인 직각삼각형 $ABC$에서 $\\overline{AE}$는 $\\angle A$의 이등분선이고 $\\overline{AB}\\perp\\overline{DE}$, $\\overline{CE}=${ce}\\text{ cm}$일 때, $\\triangle BED$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(ans),
          solution: `$\\triangle ACE\\equiv \\triangle ADE$($\\mathrm{RHA}$ 합동)이므로 $\\overline{DE}=${ce}\\text{ cm}$이고, $\\triangle BED$는 직각이등변삼각형이므로 $\\overline{BD}=${ce}\\text{ cm}$이다.\n따라서 $\\triangle BED=\\dfrac{1}{2}\\times ${ce}\\times ${ce}=${ans}\\text{ cm}^2$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2i_u5_1_3_002":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const triples = [[5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]];
        const [a, b, c] = pick(triples);
        const ans = c - a + b; // (c - a) + b = c + b - a
        const sc = 90 / b;
        const C = [0, 0], B = [b * sc, 0], A = [0, a * sc];
        const D = [b * sc * (a / (a + c)), 0];
        const E = perpFoot(D, A, B);
        const fig = figGeo({
          points: { A, B, C, D, E },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'A', to: 'D' }, { from: 'D', to: 'E' }
          ],
          rightAngles: [
            { p1: 'A', vertex: 'C', p2: 'B', size: 8 },
            { p1: 'A', vertex: 'E', p2: 'D', size: 8 }
          ],
          angles: [
            { vertex: 'A', p1: 'C', p2: 'D', dot: true },
            { vertex: 'A', p1: 'D', p2: 'B', dot: true }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'E', dx: 10, dy: -6 }],
          labels: [
            { from: 'A', to: 'B', text: c + ' cm', offset: 18 },
            { from: 'B', to: 'C', text: b + ' cm', offset: -16 },
            { from: 'A', to: 'C', text: a + ' cm', offset: -18 }
          ]
        });
        const mc = makeNumMC(ans, [-2, -1, 1, 2], v => `$${v}\\text{ cm}$`, 1);
        return {
          stem: `다음 그림과 같이 $\\angle C=90^\\circ$인 직각삼각형 $ABC$에서 $\\angle A$의 이등분선이 $\\overline{BC}$와 만나는 점을 $D$, 점 $D$에서 변 $AB$에 내린 수선의 발을 $E$라 할 때, $\\triangle EBD$의 둘레의 길이를 고르시오.`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\triangle ACD\\equiv \\triangle AED$($\\mathrm{RHA}$ 합동)이므로 $\\overline{AE}=${a}\\text{ cm}$, $\\overline{DE}=\\overline{CD}$이다.\n따라서 $\\triangle EBD$의 둘레는 $(\\overline{AB}-\\overline{AE})+\\overline{BC}=${c}-${a}+${b}=${ans}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2i_u5_1_3_003":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const p = randInt(7, 13), q = randInt(3, p - 2);
        const ans = p - q;
        const L = 95, A = [0, 0];
        const ang = 35 * Math.PI / 180;
        const B = [L * Math.cos(ang), L * Math.sin(ang)];
        const C = [L * Math.sin(ang), -L * Math.cos(ang)];
        const D = [B[0], 0], E = [C[0], 0];
        const L1 = [-20, 0], L2 = [Math.max(D[0], E[0]) + 20, 0];
        const fig = figGeo({
          points: { A, B, C, D, E, L1, L2 },
          segments: [
            { from: 'L1', to: 'L2' },
            { from: 'A', to: 'B' }, { from: 'A', to: 'C' }, { from: 'B', to: 'C' },
            { from: 'B', to: 'D' }, { from: 'C', to: 'E' }
          ],
          rightAngles: [
            { p1: 'B', vertex: 'A', p2: 'C', size: 8 },
            { p1: 'B', vertex: 'D', p2: 'A', size: 8 },
            { p1: 'C', vertex: 'E', p2: 'A', size: 8 }
          ],
          pointLabels: [{ point: 'A', dx: -12, dy: 0 }, 'B', 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'E', dx: 0, dy: -12 }],
          labels: [
            { from: 'B', to: 'D', text: p + ' cm', offset: 18 },
            { from: 'C', to: 'E', text: q + ' cm', offset: -18 }
          ]
        });
        const mc = makeNumMC(ans, [-1, 1, 2, 3], v => `$${v}\\text{ cm}$`, 1);
        return {
          stem: `다음 그림과 같이 $\\angle A=90^\\circ$, $\\overline{AB}=\\overline{AC}$인 직각이등변삼각형 $ABC$에서 꼭짓점 $A$를 지나는 직선 $l$을 긋고, 두 꼭짓점 $B$, $C$에서 직선 $l$에 내린 수선의 발을 $D$, $E$라 하자. $\\overline{BD}=${p}\\text{ cm}$, $\\overline{CE}=${q}\\text{ cm}$일 때, $\\overline{DE}$의 길이를 고르시오.`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\triangle ABD\\equiv \\triangle CAE$($\\mathrm{RHA}$ 합동)이므로 $\\overline{AE}=${p}\\text{ cm}$, $\\overline{AD}=${q}\\text{ cm}$이다.\n따라서 $\\overline{DE}=${p}-${q}=${ans}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2i_u5_1_3_004":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const p = randInt(6, 11), q = p + 2 * randInt(1, 2);
        const s = p + q, area = s * s / 2;
        const ang = randInt(30, 50) * Math.PI / 180;
        const L = 95, A = [0, 0];
        const B = [-L * Math.cos(ang), L * Math.sin(ang)];
        const C = [L * Math.sin(ang), L * Math.cos(ang)];
        const D = [B[0], 0], E = [C[0], 0];
        const L1 = [D[0] - 18, 0], L2 = [E[0] + 18, 0];
        const fig = figGeo({
          points: { A, B, C, D, E, L1, L2 },
          segments: [
            { from: 'L1', to: 'L2' },
            { from: 'A', to: 'B' }, { from: 'A', to: 'C' }, { from: 'B', to: 'C' },
            { from: 'B', to: 'D' }, { from: 'C', to: 'E' }
          ],
          rightAngles: [
            { p1: 'B', vertex: 'A', p2: 'C', size: 8 },
            { p1: 'B', vertex: 'D', p2: 'A', size: 8 },
            { p1: 'C', vertex: 'E', p2: 'A', size: 8 }
          ],
          pointLabels: [{ point: 'A', dx: 0, dy: 15 }, 'B', 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'E', dx: 0, dy: 15 }],
          labels: [
            { from: 'B', to: 'D', text: p + ' cm', offset: -20 },
            { from: 'C', to: 'E', text: q + ' cm', offset: 20 }
          ]
        });
        const mc = makeNumMC(area, [-8, -4, 4, 8], v => `$${v}\\text{ cm}^2$`, 1);
        return {
          stem: `아래 그림처럼 $\\angle A=90^\\circ$인 직각이등변삼각형 $ABC$의 꼭짓점 $A$를 지나는 직선 $l$을 긋고, 두 꼭짓점 $B$, $C$에서 직선 $l$에 내린 수선의 발을 $D$, $E$라고 한다고 할 때, 사각형 $DBCE$의 넓이의 값을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\triangle ABD\\equiv \\triangle CAE$($\\mathrm{RHA}$ 합동)이므로 $\\overline{DE}=${s}\\text{ cm}$이고 넓이는 $\\dfrac{1}{2}(${p}+${q})\\times ${s}=${area}\\text{ cm}^2$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2j_u4_1_1_002":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const k = randInt(5, 13);
        const bDeg = 72, half = 55, h = half * Math.tan((bDeg * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0];
        const angC = Math.atan2(A[1] - C[1], A[0] - C[0]);
        const cd = 2 * (2 * half) * Math.cos((bDeg * Math.PI) / 180);
        const D = [C[0] + cd * Math.cos(angC), C[1] + cd * Math.sin(angC)];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }, { from: 'B', to: 'D' }],
          angles: [
            { vertex: 'A', p1: 'B', p2: 'C', label: '36°' },
            { vertex: 'B', p1: 'A', p2: 'D', dot: true }, { vertex: 'B', p1: 'D', p2: 'C', dot: true }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 13, dy: -4 }],
          labels: [{ from: 'A', to: 'D', text: k + ' cm', offset: 18 }]
        });
        return {
          stem: `다음 그림과 같이 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\angle B$의 이등분선과 변 $AC$의 교점을 $D$라 하자. $\\angle A=36^\\circ$, $\\overline{AD}=${k}\\text{ cm}$일 때, $\\overline{BC}$의 길이는 몇 $\\text{cm}$인지 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(k),
          solution: `$\\triangle ABD$와 $\\triangle BDC$가 모두 이등변삼각형이므로 $\\overline{BC}=\\overline{BD}=\\overline{AD}=${k}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2j_u4_1_1_004":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const p = randInt(6, 12), q = randInt(5, 11);
        const ans = p + q;
        const ang = randInt(30, 50) * Math.PI / 180;
        const L = 95, A = [0, 0];
        const B = [-L * Math.cos(ang), L * Math.sin(ang)];
        const C = [L * Math.sin(ang), L * Math.cos(ang)];
        const D = [B[0], 0], E = [C[0], 0];
        const L1 = [D[0] - 18, 0], L2 = [E[0] + 18, 0];
        const fig = figGeo({
          points: { A, B, C, D, E, L1, L2 },
          segments: [
            { from: 'L1', to: 'L2' },
            { from: 'A', to: 'B' }, { from: 'A', to: 'C' }, { from: 'B', to: 'C' },
            { from: 'B', to: 'D' }, { from: 'C', to: 'E' }
          ],
          rightAngles: [
            { p1: 'B', vertex: 'A', p2: 'C', size: 8 },
            { p1: 'B', vertex: 'D', p2: 'A', size: 8 },
            { p1: 'C', vertex: 'E', p2: 'A', size: 8 }
          ],
          pointLabels: [{ point: 'A', dx: 0, dy: 15 }, 'B', 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'E', dx: 0, dy: 15 }],
          labels: [
            { from: 'B', to: 'D', text: p + ' cm', offset: -20 },
            { from: 'C', to: 'E', text: q + ' cm', offset: 20 }
          ]
        });
        const mc = makeNumMC(ans, [-2, -1, 1, 2], v => `$${v}\\text{ cm}$`, 1);
        return {
          stem: `다음 그림과 같이 $\\angle A=90^\\circ$, $\\overline{AB}=\\overline{AC}$인 직각이등변삼각형 $ABC$에서 꼭짓점 $A$를 지나는 직선 $l$을 긋고 점 $B$에서 직선 $l$에 내린 수선의 발을 $D$, 점 $C$에서 직선 $l$에 내린 수선의 발을 $E$라고 한다. $\\overline{BD}=${p}\\text{ cm}$, $\\overline{CE}=${q}\\text{ cm}$일 때, $\\overline{DE}$의 길이를 고르시오.`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\triangle ABD\\equiv \\triangle CAE$($\\mathrm{RHA}$ 합동)이므로 $\\overline{DE}=${p}+${q}=${ans}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2j_u4_1_1_005":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const ab = randInt(8, 14);
        const cd = randInt(3, 6);
        const area = ab * cd / 2;
        const C = [0, 0], B = [95, 0], A = [0, 105], D = [36, 0];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }, { from: 'A', to: 'D' }],
          rightAngles: [{ p1: 'A', vertex: 'C', p2: 'B', size: 8 }],
          angles: [{ vertex: 'A', p1: 'C', p2: 'D', dot: true }, { vertex: 'A', p1: 'D', p2: 'B', dot: true }],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 15 }],
          labels: [{ from: 'A', to: 'B', text: ab + ' cm', offset: 18 }]
        });
        const mc = makeNumMC(cd, [-1, -0.5, 0.5, 1], v => `$${v}\\text{ cm}$`, 1);
        return {
          stem: `아래 그림처럼 $\\angle C=90^\\circ$인 직각삼각형 $ABC$에서 $\\angle A$의 이등분선이 $\\overline{BC}$와 만나는 점을 $D$라고 한다. $\\overline{AB}=${ab}\\text{ cm}$이고, $\\triangle ABD$의 넓이가 $${area}\\text{ cm}^2$일 때, $\\overline{CD}$의 길이의 값을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\triangle ABD=\\dfrac{1}{2}\\times ${ab}\\times \\overline{CD}=${area}$이므로 $\\overline{CD}=${cd}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2j_u4_1_2_001":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const half = 60, h = 95;
        const A = [0, h], B = [-half, 0], C = [half, 0], D = [0, 0];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [
            { from: 'A', to: 'B', ticks: 1 }, { from: 'A', to: 'C', ticks: 1 },
            { from: 'B', to: 'C' }, { from: 'A', to: 'D' }
          ],
          angles: [{ vertex: 'A', p1: 'B', p2: 'D', dot: true }, { vertex: 'A', p1: 'D', p2: 'C', dot: true }],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 15 }]
        });
        const ansStr = '$\\angle ADC=90^\\circ$';
        const mc = makeMC(ansStr, [
          '$\\overline{AB}=\\overline{BC}$',
          '$\\overline{AD}=\\overline{BD}$',
          '$\\angle A=\\angle B$',
          '$\\overline{AD}=\\overline{BC}$'
        ]);
        return {
          stem: `아래 그림처럼 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\angle BAD=\\angle CAD$인 경우에 아래 보기 가운데 항상 옳은 것을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `이등변삼각형의 꼭지각의 이등분선은 밑변을 수직이등분하므로 $\\angle ADC=90^\\circ$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2j_u4_1_2_002":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const k = randInt(5, 11);
        const bDeg = 72, half = 55, h = half * Math.tan((bDeg * Math.PI) / 180);
        const A = [0, h], B = [-half, 0], C = [half, 0];
        const angC = Math.atan2(A[1] - C[1], A[0] - C[0]);
        const cd = 2 * (2 * half) * Math.cos((bDeg * Math.PI) / 180);
        const D = [C[0] + cd * Math.cos(angC), C[1] + cd * Math.sin(angC)];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }, { from: 'B', to: 'D' }],
          angles: [
            { vertex: 'A', p1: 'B', p2: 'C', label: '36°' },
            { vertex: 'B', p1: 'A', p2: 'D', dot: true }, { vertex: 'B', p1: 'D', p2: 'C', dot: true }
          ],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 13, dy: -4 }],
          labels: [{ from: 'A', to: 'D', text: k + ' cm', offset: 18 }]
        });
        const mc = makeNumMC(k, [-1, -0.5, 0.5, 1], v => `$${v}\\text{ cm}$`, 1);
        return {
          stem: `다음 그림과 같이 $\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$에서 $\\angle B$의 이등분선과 변 $AC$의 교점을 $D$라고 한다. $\\angle A=36^\\circ$, $\\overline{AD}=${k}\\text{ cm}$일 때, $\\overline{BC}$의 길이를 고르시오.`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\triangle ABD$와 $\\triangle BDC$가 모두 이등변삼각형이므로 $\\overline{BC}=\\overline{BD}=\\overline{AD}=${k}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2j_u4_1_2_005":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const ab = randInt(5, 9), ac = ab + randInt(3, 6);
        const ans = ac - ab;
        const B = [0, 0], C = [95, 0], A = [0, 85], D = [36, 0];
        const E = perpFoot(D, A, C);
        const fig = figGeo({
          points: { A, B, C, D, E },
          segments: [
            { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
            { from: 'A', to: 'D' }, { from: 'D', to: 'E' }
          ],
          rightAngles: [
            { p1: 'A', vertex: 'B', p2: 'C', size: 8 },
            { p1: 'A', vertex: 'E', p2: 'D', size: 8 }
          ],
          angles: [{ vertex: 'A', p1: 'B', p2: 'D', dot: true }, { vertex: 'A', p1: 'D', p2: 'E', dot: true }],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 15 }, { point: 'E', dx: 10, dy: -6 }],
          labels: [
            { from: 'A', to: 'B', text: ab + ' cm', offset: -18 },
            { from: 'A', to: 'C', text: ac + ' cm', offset: 18 }
          ]
        });
        const mc = makeNumMC(ans, [-1, -0.5, 0.5, 1], v => `$${v}\\text{ cm}$`, 1);
        return {
          stem: `아래 그림처럼 $\\angle B=90^\\circ$인 직각삼각형 $ABC$에서 $\\overline{AD}$는 $\\angle A$의 이등분선이고 $\\overline{DE}\\perp\\overline{AC}$이다. $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{AC}=${ac}\\text{ cm}$일 때, $\\overline{EC}$의 길이의 값을 찾으면?`,
          figure: fig,
          choices: mc.choices,
          answer: mc.answer,
          solution: `$\\triangle ABD\\equiv \\triangle AED$($\\mathrm{RHA}$ 합동)이므로 $\\overline{AE}=${ab}\\text{ cm}$이다.\n따라서 $\\overline{EC}=${ac}-${ab}=${ans}\\text{ cm}$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_01_m2_f2j_u4_1_3_003":function() {
/* _localize_wrapped */
const _l_res = (function() {

        const ab = 2 * randInt(6, 10), dc = randInt(4, 8);
        const ans = ab * dc / 2;
        const C = [0, 0], B = [95, 0], A = [0, 105], D = [36, 0];
        const fig = figGeo({
          points: { A, B, C, D },
          segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }, { from: 'A', to: 'D' }],
          rightAngles: [{ p1: 'A', vertex: 'C', p2: 'B', size: 8 }],
          angles: [{ vertex: 'A', p1: 'C', p2: 'D', dot: true }, { vertex: 'A', p1: 'D', p2: 'B', dot: true }],
          pointLabels: ['A', 'B', 'C', { point: 'D', dx: 0, dy: 15 }],
          labels: [{ from: 'A', to: 'B', text: ab + ' cm', offset: 18 }, { from: 'C', to: 'D', text: dc + ' cm', offset: -16 }]
        });
        return {
          stem: `다음 그림과 같이 $\\angle C=90^\\circ$인 직각삼각형 $ABC$에서 $\\overline{AD}$는 $\\angle A$의 이등분선이고, $\\overline{AD}$와 $\\overline{BC}$의 교점을 $D$라고 하자. $\\overline{AB}=${ab}\\text{ cm}$, $\\overline{DC}=${dc}\\text{ cm}$일 때, $\\triangle ABD$의 넓이는 몇 $\\text{cm}^2$인지 구하시오.`,
          figure: fig,
          choices: [],
          answer: String(ans),
          solution: `점 $D$에서 $\\overline{AB}$에 내린 수선의 길이는 $\\overline{DC}=${dc}\\text{ cm}$이므로 $\\triangle ABD=\\dfrac{1}{2}\\times ${ab}\\times ${dc}=${ans}\\text{ cm}^2$이다.`
        };
      
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_82_01_01_m2_f2a_u4_1_1_003": 4, "f1_82_01_01_m2_f2a_u4_1_1_006": 3, "f1_82_01_01_m2_f2a_u4_1_2_003": 3, "f1_82_01_01_m2_f2a_u4_1_2_006": 2, "f1_82_01_01_m2_f2a_u4_1_3_004": 4, "f1_82_01_01_m2_f2a_u4_1_3_005": 4, "f1_82_01_01_m2_f2a_u4_1_3_006": 4, "f1_82_01_01_m2_f2b_u4_1_3_005": 2, "f1_82_01_01_m2_f2b_u4_1_3_006": 4, "f1_82_01_01_m2_f2b_u4_1_3_007": 4, "f1_82_01_01_m2_f2b_u4_1_3_008": 4, "f1_82_01_01_m2_f2b_u4_1_3_013": 4, "f1_82_01_01_m2_f2c_u6_1_1_002": 3, "f1_82_01_01_m2_f2c_u6_1_1_003": 4, "f1_82_01_01_m2_f2c_u6_1_1_018": 3, "f1_82_01_01_m2_f2c_u6_1_1_019": 2, "f1_82_01_01_m2_f2c_u6_1_2_005": 4, "f1_82_01_01_m2_f2c_u6_1_2_007": 4, "f1_82_01_01_m2_f2c_u6_1_2_020": 4, "f1_82_01_01_m2_f2c_u6_1_3_004": 4, "f1_82_01_01_m2_f2c_u6_1_3_005": 4, "f1_82_01_01_m2_f2d_u4_1_1_005": 4, "f1_82_01_01_m2_f2d_u4_1_2_002": 2, "f1_82_01_01_m2_f2d_u4_1_2_005": 4, "f1_82_01_01_m2_f2d_u4_1_3_001": 3, "f1_82_01_01_m2_f2d_u4_1_3_002": 4, "f1_82_01_01_m2_f2d_u4_1_3_004": 4, "f1_82_01_01_m2_f2d_u4_1_3_005": 2, "f1_82_01_01_m2_f2e_u4_1_1_001": 3, "f1_82_01_01_m2_f2e_u4_1_1_002": 4, "f1_82_01_01_m2_f2e_u4_1_1_003": 4, "f1_82_01_01_m2_f2e_u4_1_1_004": 2, "f1_82_01_01_m2_f2e_u4_1_1_005": 4, "f1_82_01_01_m2_f2e_u4_1_2_001": 3, "f1_82_01_01_m2_f2e_u4_1_2_002": 2, "f1_82_01_01_m2_f2e_u4_1_2_003": 4, "f1_82_01_01_m2_f2e_u4_1_2_006": 4, "f1_82_01_01_m2_f2e_u4_1_3_001": 3, "f1_82_01_01_m2_f2e_u4_1_3_002": 3, "f1_82_01_01_m2_f2f_u4_1_1_004": 3, "f1_82_01_01_m2_f2f_u4_1_1_005": 2, "f1_82_01_01_m2_f2f_u4_1_1_007": 2, "f1_82_01_01_m2_f2f_u4_1_2_001": 3, "f1_82_01_01_m2_f2f_u4_1_2_003": 4, "f1_82_01_01_m2_f2f_u4_1_2_006": 2, "f1_82_01_01_m2_f2f_u4_1_3_001": 4, "f1_82_01_01_m2_f2f_u4_1_3_003": 4, "f1_82_01_01_m2_f2f_u4_1_3_004": 4, "f1_82_01_01_m2_f2f_u4_1_3_005": 3, "f1_82_01_01_m2_f2g_u5_1_1_001": 3, "f1_82_01_01_m2_f2g_u5_1_1_002": 4, "f1_82_01_01_m2_f2g_u5_1_1_003": 3, "f1_82_01_01_m2_f2g_u5_1_1_004": 4, "f1_82_01_01_m2_f2g_u5_1_2_001": 3, "f1_82_01_01_m2_f2g_u5_1_2_002": 2, "f1_82_01_01_m2_f2g_u5_1_2_005": 4, "f1_82_01_01_m2_f2g_u5_1_3_001": 4, "f1_82_01_01_m2_f2g_u5_1_3_003": 3, "f1_82_01_01_m2_f2h_u4_1_1_001": 2, "f1_82_01_01_m2_f2h_u4_1_1_002": 3, "f1_82_01_01_m2_f2h_u4_1_1_003": 4, "f1_82_01_01_m2_f2h_u4_1_1_006": 4, "f1_82_01_01_m2_f2h_u4_1_2_001": 3, "f1_82_01_01_m2_f2h_u4_1_3_001": 3, "f1_82_01_01_m2_f2h_u4_1_3_004": 4, "f1_82_01_01_m2_f2i_u5_1_1_001": 3, "f1_82_01_01_m2_f2i_u5_1_1_006": 4, "f1_82_01_01_m2_f2i_u5_1_2_002": 3, "f1_82_01_01_m2_f2i_u5_1_2_004": 4, "f1_82_01_01_m2_f2i_u5_1_3_002": 4, "f1_82_01_01_m2_f2i_u5_1_3_003": 4, "f1_82_01_01_m2_f2i_u5_1_3_004": 4, "f1_82_01_01_m2_f2j_u4_1_1_002": 3, "f1_82_01_01_m2_f2j_u4_1_1_004": 4, "f1_82_01_01_m2_f2j_u4_1_1_005": 4, "f1_82_01_01_m2_f2j_u4_1_2_001": 2, "f1_82_01_01_m2_f2j_u4_1_2_002": 3, "f1_82_01_01_m2_f2j_u4_1_2_005": 4, "f1_82_01_01_m2_f2j_u4_1_3_003": 4};
const __F1_NAMES={"f1_82_01_01_m2_f2a_u4_1_1_003": "추가 변형 f1_82_01_01_m2_f2a_u4_1_1_003", "f1_82_01_01_m2_f2a_u4_1_1_006": "추가 변형 f1_82_01_01_m2_f2a_u4_1_1_006", "f1_82_01_01_m2_f2a_u4_1_2_003": "추가 변형 f1_82_01_01_m2_f2a_u4_1_2_003", "f1_82_01_01_m2_f2a_u4_1_2_006": "추가 변형 f1_82_01_01_m2_f2a_u4_1_2_006", "f1_82_01_01_m2_f2a_u4_1_3_004": "추가 변형 f1_82_01_01_m2_f2a_u4_1_3_004", "f1_82_01_01_m2_f2a_u4_1_3_005": "추가 변형 f1_82_01_01_m2_f2a_u4_1_3_005", "f1_82_01_01_m2_f2a_u4_1_3_006": "추가 변형 f1_82_01_01_m2_f2a_u4_1_3_006", "f1_82_01_01_m2_f2b_u4_1_3_005": "추가 변형 f1_82_01_01_m2_f2b_u4_1_3_005", "f1_82_01_01_m2_f2b_u4_1_3_006": "추가 변형 f1_82_01_01_m2_f2b_u4_1_3_006", "f1_82_01_01_m2_f2b_u4_1_3_007": "추가 변형 f1_82_01_01_m2_f2b_u4_1_3_007", "f1_82_01_01_m2_f2b_u4_1_3_008": "추가 변형 f1_82_01_01_m2_f2b_u4_1_3_008", "f1_82_01_01_m2_f2b_u4_1_3_013": "추가 변형 f1_82_01_01_m2_f2b_u4_1_3_013", "f1_82_01_01_m2_f2c_u6_1_1_002": "추가 변형 f1_82_01_01_m2_f2c_u6_1_1_002", "f1_82_01_01_m2_f2c_u6_1_1_003": "추가 변형 f1_82_01_01_m2_f2c_u6_1_1_003", "f1_82_01_01_m2_f2c_u6_1_1_018": "추가 변형 f1_82_01_01_m2_f2c_u6_1_1_018", "f1_82_01_01_m2_f2c_u6_1_1_019": "추가 변형 f1_82_01_01_m2_f2c_u6_1_1_019", "f1_82_01_01_m2_f2c_u6_1_2_005": "추가 변형 f1_82_01_01_m2_f2c_u6_1_2_005", "f1_82_01_01_m2_f2c_u6_1_2_007": "추가 변형 f1_82_01_01_m2_f2c_u6_1_2_007", "f1_82_01_01_m2_f2c_u6_1_2_020": "추가 변형 f1_82_01_01_m2_f2c_u6_1_2_020", "f1_82_01_01_m2_f2c_u6_1_3_004": "추가 변형 f1_82_01_01_m2_f2c_u6_1_3_004", "f1_82_01_01_m2_f2c_u6_1_3_005": "추가 변형 f1_82_01_01_m2_f2c_u6_1_3_005", "f1_82_01_01_m2_f2d_u4_1_1_005": "추가 변형 f1_82_01_01_m2_f2d_u4_1_1_005", "f1_82_01_01_m2_f2d_u4_1_2_002": "추가 변형 f1_82_01_01_m2_f2d_u4_1_2_002", "f1_82_01_01_m2_f2d_u4_1_2_005": "추가 변형 f1_82_01_01_m2_f2d_u4_1_2_005", "f1_82_01_01_m2_f2d_u4_1_3_001": "추가 변형 f1_82_01_01_m2_f2d_u4_1_3_001", "f1_82_01_01_m2_f2d_u4_1_3_002": "추가 변형 f1_82_01_01_m2_f2d_u4_1_3_002", "f1_82_01_01_m2_f2d_u4_1_3_004": "추가 변형 f1_82_01_01_m2_f2d_u4_1_3_004", "f1_82_01_01_m2_f2d_u4_1_3_005": "추가 변형 f1_82_01_01_m2_f2d_u4_1_3_005", "f1_82_01_01_m2_f2e_u4_1_1_001": "추가 변형 f1_82_01_01_m2_f2e_u4_1_1_001", "f1_82_01_01_m2_f2e_u4_1_1_002": "추가 변형 f1_82_01_01_m2_f2e_u4_1_1_002", "f1_82_01_01_m2_f2e_u4_1_1_003": "추가 변형 f1_82_01_01_m2_f2e_u4_1_1_003", "f1_82_01_01_m2_f2e_u4_1_1_004": "추가 변형 f1_82_01_01_m2_f2e_u4_1_1_004", "f1_82_01_01_m2_f2e_u4_1_1_005": "추가 변형 f1_82_01_01_m2_f2e_u4_1_1_005", "f1_82_01_01_m2_f2e_u4_1_2_001": "추가 변형 f1_82_01_01_m2_f2e_u4_1_2_001", "f1_82_01_01_m2_f2e_u4_1_2_002": "추가 변형 f1_82_01_01_m2_f2e_u4_1_2_002", "f1_82_01_01_m2_f2e_u4_1_2_003": "추가 변형 f1_82_01_01_m2_f2e_u4_1_2_003", "f1_82_01_01_m2_f2e_u4_1_2_006": "추가 변형 f1_82_01_01_m2_f2e_u4_1_2_006", "f1_82_01_01_m2_f2e_u4_1_3_001": "추가 변형 f1_82_01_01_m2_f2e_u4_1_3_001", "f1_82_01_01_m2_f2e_u4_1_3_002": "추가 변형 f1_82_01_01_m2_f2e_u4_1_3_002", "f1_82_01_01_m2_f2f_u4_1_1_004": "추가 변형 f1_82_01_01_m2_f2f_u4_1_1_004", "f1_82_01_01_m2_f2f_u4_1_1_005": "추가 변형 f1_82_01_01_m2_f2f_u4_1_1_005", "f1_82_01_01_m2_f2f_u4_1_1_007": "추가 변형 f1_82_01_01_m2_f2f_u4_1_1_007", "f1_82_01_01_m2_f2f_u4_1_2_001": "추가 변형 f1_82_01_01_m2_f2f_u4_1_2_001", "f1_82_01_01_m2_f2f_u4_1_2_003": "추가 변형 f1_82_01_01_m2_f2f_u4_1_2_003", "f1_82_01_01_m2_f2f_u4_1_2_006": "추가 변형 f1_82_01_01_m2_f2f_u4_1_2_006", "f1_82_01_01_m2_f2f_u4_1_3_001": "추가 변형 f1_82_01_01_m2_f2f_u4_1_3_001", "f1_82_01_01_m2_f2f_u4_1_3_003": "추가 변형 f1_82_01_01_m2_f2f_u4_1_3_003", "f1_82_01_01_m2_f2f_u4_1_3_004": "추가 변형 f1_82_01_01_m2_f2f_u4_1_3_004", "f1_82_01_01_m2_f2f_u4_1_3_005": "추가 변형 f1_82_01_01_m2_f2f_u4_1_3_005", "f1_82_01_01_m2_f2g_u5_1_1_001": "추가 변형 f1_82_01_01_m2_f2g_u5_1_1_001", "f1_82_01_01_m2_f2g_u5_1_1_002": "추가 변형 f1_82_01_01_m2_f2g_u5_1_1_002", "f1_82_01_01_m2_f2g_u5_1_1_003": "추가 변형 f1_82_01_01_m2_f2g_u5_1_1_003", "f1_82_01_01_m2_f2g_u5_1_1_004": "추가 변형 f1_82_01_01_m2_f2g_u5_1_1_004", "f1_82_01_01_m2_f2g_u5_1_2_001": "추가 변형 f1_82_01_01_m2_f2g_u5_1_2_001", "f1_82_01_01_m2_f2g_u5_1_2_002": "추가 변형 f1_82_01_01_m2_f2g_u5_1_2_002", "f1_82_01_01_m2_f2g_u5_1_2_005": "추가 변형 f1_82_01_01_m2_f2g_u5_1_2_005", "f1_82_01_01_m2_f2g_u5_1_3_001": "추가 변형 f1_82_01_01_m2_f2g_u5_1_3_001", "f1_82_01_01_m2_f2g_u5_1_3_003": "추가 변형 f1_82_01_01_m2_f2g_u5_1_3_003", "f1_82_01_01_m2_f2h_u4_1_1_001": "추가 변형 f1_82_01_01_m2_f2h_u4_1_1_001", "f1_82_01_01_m2_f2h_u4_1_1_002": "추가 변형 f1_82_01_01_m2_f2h_u4_1_1_002", "f1_82_01_01_m2_f2h_u4_1_1_003": "추가 변형 f1_82_01_01_m2_f2h_u4_1_1_003", "f1_82_01_01_m2_f2h_u4_1_1_006": "추가 변형 f1_82_01_01_m2_f2h_u4_1_1_006", "f1_82_01_01_m2_f2h_u4_1_2_001": "추가 변형 f1_82_01_01_m2_f2h_u4_1_2_001", "f1_82_01_01_m2_f2h_u4_1_3_001": "추가 변형 f1_82_01_01_m2_f2h_u4_1_3_001", "f1_82_01_01_m2_f2h_u4_1_3_004": "추가 변형 f1_82_01_01_m2_f2h_u4_1_3_004", "f1_82_01_01_m2_f2i_u5_1_1_001": "추가 변형 f1_82_01_01_m2_f2i_u5_1_1_001", "f1_82_01_01_m2_f2i_u5_1_1_006": "추가 변형 f1_82_01_01_m2_f2i_u5_1_1_006", "f1_82_01_01_m2_f2i_u5_1_2_002": "추가 변형 f1_82_01_01_m2_f2i_u5_1_2_002", "f1_82_01_01_m2_f2i_u5_1_2_004": "추가 변형 f1_82_01_01_m2_f2i_u5_1_2_004", "f1_82_01_01_m2_f2i_u5_1_3_002": "추가 변형 f1_82_01_01_m2_f2i_u5_1_3_002", "f1_82_01_01_m2_f2i_u5_1_3_003": "추가 변형 f1_82_01_01_m2_f2i_u5_1_3_003", "f1_82_01_01_m2_f2i_u5_1_3_004": "추가 변형 f1_82_01_01_m2_f2i_u5_1_3_004", "f1_82_01_01_m2_f2j_u4_1_1_002": "추가 변형 f1_82_01_01_m2_f2j_u4_1_1_002", "f1_82_01_01_m2_f2j_u4_1_1_004": "추가 변형 f1_82_01_01_m2_f2j_u4_1_1_004", "f1_82_01_01_m2_f2j_u4_1_1_005": "추가 변형 f1_82_01_01_m2_f2j_u4_1_1_005", "f1_82_01_01_m2_f2j_u4_1_2_001": "추가 변형 f1_82_01_01_m2_f2j_u4_1_2_001", "f1_82_01_01_m2_f2j_u4_1_2_002": "추가 변형 f1_82_01_01_m2_f2j_u4_1_2_002", "f1_82_01_01_m2_f2j_u4_1_2_005": "추가 변형 f1_82_01_01_m2_f2j_u4_1_2_005", "f1_82_01_01_m2_f2j_u4_1_3_003": "추가 변형 f1_82_01_01_m2_f2j_u4_1_3_003"};
const __F1_IDS=["f1_82_01_01_m2_f2a_u4_1_1_003", "f1_82_01_01_m2_f2a_u4_1_1_006", "f1_82_01_01_m2_f2a_u4_1_2_003", "f1_82_01_01_m2_f2a_u4_1_2_006", "f1_82_01_01_m2_f2a_u4_1_3_004", "f1_82_01_01_m2_f2a_u4_1_3_005", "f1_82_01_01_m2_f2a_u4_1_3_006", "f1_82_01_01_m2_f2b_u4_1_3_005", "f1_82_01_01_m2_f2b_u4_1_3_006", "f1_82_01_01_m2_f2b_u4_1_3_007", "f1_82_01_01_m2_f2b_u4_1_3_008", "f1_82_01_01_m2_f2b_u4_1_3_013", "f1_82_01_01_m2_f2c_u6_1_1_002", "f1_82_01_01_m2_f2c_u6_1_1_003", "f1_82_01_01_m2_f2c_u6_1_1_018", "f1_82_01_01_m2_f2c_u6_1_1_019", "f1_82_01_01_m2_f2c_u6_1_2_005", "f1_82_01_01_m2_f2c_u6_1_2_007", "f1_82_01_01_m2_f2c_u6_1_2_020", "f1_82_01_01_m2_f2c_u6_1_3_004", "f1_82_01_01_m2_f2c_u6_1_3_005", "f1_82_01_01_m2_f2d_u4_1_1_005", "f1_82_01_01_m2_f2d_u4_1_2_002", "f1_82_01_01_m2_f2d_u4_1_2_005", "f1_82_01_01_m2_f2d_u4_1_3_001", "f1_82_01_01_m2_f2d_u4_1_3_002", "f1_82_01_01_m2_f2d_u4_1_3_004", "f1_82_01_01_m2_f2d_u4_1_3_005", "f1_82_01_01_m2_f2e_u4_1_1_001", "f1_82_01_01_m2_f2e_u4_1_1_002", "f1_82_01_01_m2_f2e_u4_1_1_003", "f1_82_01_01_m2_f2e_u4_1_1_004", "f1_82_01_01_m2_f2e_u4_1_1_005", "f1_82_01_01_m2_f2e_u4_1_2_001", "f1_82_01_01_m2_f2e_u4_1_2_002", "f1_82_01_01_m2_f2e_u4_1_2_003", "f1_82_01_01_m2_f2e_u4_1_2_006", "f1_82_01_01_m2_f2e_u4_1_3_001", "f1_82_01_01_m2_f2e_u4_1_3_002", "f1_82_01_01_m2_f2f_u4_1_1_004", "f1_82_01_01_m2_f2f_u4_1_1_005", "f1_82_01_01_m2_f2f_u4_1_1_007", "f1_82_01_01_m2_f2f_u4_1_2_001", "f1_82_01_01_m2_f2f_u4_1_2_003", "f1_82_01_01_m2_f2f_u4_1_2_006", "f1_82_01_01_m2_f2f_u4_1_3_001", "f1_82_01_01_m2_f2f_u4_1_3_003", "f1_82_01_01_m2_f2f_u4_1_3_004", "f1_82_01_01_m2_f2f_u4_1_3_005", "f1_82_01_01_m2_f2g_u5_1_1_001", "f1_82_01_01_m2_f2g_u5_1_1_002", "f1_82_01_01_m2_f2g_u5_1_1_003", "f1_82_01_01_m2_f2g_u5_1_1_004", "f1_82_01_01_m2_f2g_u5_1_2_001", "f1_82_01_01_m2_f2g_u5_1_2_002", "f1_82_01_01_m2_f2g_u5_1_2_005", "f1_82_01_01_m2_f2g_u5_1_3_001", "f1_82_01_01_m2_f2g_u5_1_3_003", "f1_82_01_01_m2_f2h_u4_1_1_001", "f1_82_01_01_m2_f2h_u4_1_1_002", "f1_82_01_01_m2_f2h_u4_1_1_003", "f1_82_01_01_m2_f2h_u4_1_1_006", "f1_82_01_01_m2_f2h_u4_1_2_001", "f1_82_01_01_m2_f2h_u4_1_3_001", "f1_82_01_01_m2_f2h_u4_1_3_004", "f1_82_01_01_m2_f2i_u5_1_1_001", "f1_82_01_01_m2_f2i_u5_1_1_006", "f1_82_01_01_m2_f2i_u5_1_2_002", "f1_82_01_01_m2_f2i_u5_1_2_004", "f1_82_01_01_m2_f2i_u5_1_3_002", "f1_82_01_01_m2_f2i_u5_1_3_003", "f1_82_01_01_m2_f2i_u5_1_3_004", "f1_82_01_01_m2_f2j_u4_1_1_002", "f1_82_01_01_m2_f2j_u4_1_1_004", "f1_82_01_01_m2_f2j_u4_1_1_005", "f1_82_01_01_m2_f2j_u4_1_2_001", "f1_82_01_01_m2_f2j_u4_1_2_002", "f1_82_01_01_m2_f2j_u4_1_2_005", "f1_82_01_01_m2_f2j_u4_1_3_003"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m2_triangle",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();
(function(){
let __F1_R;
const __F1_RESETS=[];
const Math=Object.create(globalThis.Math);Object.defineProperty(Math,"random",{value:()=>__F1_R.next()});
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
      if ((a1 == null || a2 == null) && ang.p1 != null && ang.p2 != null) {
        const q1 = toSvg(resolvePt(ang.p1));
        const q2 = toSvg(resolvePt(ang.p2));
        a1 = (Math.atan2(v[1] - q1[1], q1[0] - v[0]) * 180) / Math.PI;
        a2 = (Math.atan2(v[1] - q2[1], q2[0] - v[0]) * 180) / Math.PI;
        let sw0 = ((a2 - a1) % 360 + 360) % 360;
        if (sw0 > 180) { const tmp = a1; a1 = a2; a2 = tmp; }
      }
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


function rFix(x, d = 2) {
  return Number(Number(x).toFixed(d));
}

function makeMC(ansStr, distractors) {
  const pool = [ansStr];
  for (const d of distractors) {
    if (d !== undefined && d !== null && !pool.includes(d)) {
      pool.push(d);
      if (pool.length === 5) break;
    }
  }
  let k = 1;
  while (pool.length < 5) {
    const fallback = ansStr + ' (' + k + ')';
    if (!pool.includes(fallback)) pool.push(fallback);
    k++;
  }
  const sh = shuffle(pool);
  const idx = sh.indexOf(ansStr);
  return { choices: sh, answer: CIRCLED[idx] };
}

function makeNumMC(ansVal, offsets, fmtFn, minVal = 0) {
  const ansStr = fmtFn(ansVal);
  const dist = [];
  for (const off of offsets) {
    const v = rFix(ansVal + off, 4);
    if (v >= minVal) {
      const s = fmtFn(v);
      if (s !== ansStr && !dist.includes(s)) dist.push(s);
    }
  }
  let step = Math.abs(offsets[0] || 1);
  if (step === 0) step = 1;
  let mult = 1;
  while (dist.length < 4) {
    for (const sgn of [1, -1]) {
      const v = rFix(ansVal + sgn * mult * step, 4);
      if (v >= minVal) {
        const s = fmtFn(v);
        if (s !== ansStr && !dist.includes(s)) dist.push(s);
      }
      if (dist.length >= 4) break;
    }
    mult++;
  }
  return makeMC(ansStr, dist);
}

function figStemLeaf(title, rows, keyNote) {
  const maxLeaves = Math.max(...rows.map(r => r.leaves.length), 4);
  const stemX = 36, divX = 60, leafStart = 78, leafGap = 16;
  const W = Math.max(220, leafStart + maxLeaves * leafGap + 18);
  const topY = title ? 28 : 8;
  const rowH = 25;
  const bodyTop = topY + 28;
  const botY = bodyTop + rows.length * rowH + 6;
  const H = botY + (keyNote ? 26 : 10);

  let s = `<rect width="${W}" height="${H}" fill="#fff"/>`;
  if (title) {
    s += `<text x="${W / 2}" y="20" text-anchor="middle" font-size="14" font-weight="bold" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">${title}</text>`;
  }
  s += `<line x1="10" y1="${topY}" x2="${W - 10}" y2="${topY}" stroke="#111" stroke-width="1.4"/>`;
  s += `<text x="${stemX}" y="${topY + 19}" text-anchor="middle" font-size="13.5" font-weight="bold" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">줄기</text>`;
  s += `<text x="${(divX + W - 10) / 2}" y="${topY + 19}" text-anchor="middle" font-size="13.5" font-weight="bold" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">잎</text>`;
  s += `<line x1="10" y1="${bodyTop}" x2="${W - 10}" y2="${bodyTop}" stroke="#111" stroke-width="1"/>`;
  s += `<line x1="${divX}" y1="${topY}" x2="${divX}" y2="${botY}" stroke="#111" stroke-width="1.2"/>`;

  rows.forEach((r, idx) => {
    const y = bodyTop + 19 + idx * rowH;
    s += `<text x="${stemX}" y="${y}" text-anchor="middle" font-size="14.5" font-family="Times New Roman, serif" fill="#111">${r.stem}</text>`;
    r.leaves.forEach((lf, li) => {
      s += `<text x="${leafStart + li * leafGap}" y="${y}" text-anchor="middle" font-size="14.5" font-family="Times New Roman, serif" fill="#111">${lf}</text>`;
    });
  });

  s += `<line x1="10" y1="${botY}" x2="${W - 10}" y2="${botY}" stroke="#111" stroke-width="1.4"/>`;
  if (keyNote) {
    s += `<text x="${W - 12}" y="${botY + 19}" text-anchor="end" font-size="12.5" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#334155">${keyNote}</text>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;
}

function figDualStemLeaf(title, leftTitle, rightTitle, rows, keyNote) {
  const maxL = Math.max(...rows.map(r => (r.left || []).length), 4);
  const maxR = Math.max(...rows.map(r => (r.right || []).length), 4);
  const leafGap = 16, stemW = 46;
  const sideL = Math.max(85, maxL * leafGap + 24);
  const sideR = Math.max(85, maxR * leafGap + 24);
  const W = sideL + stemW + sideR + 20;
  const divL = 10 + sideL;
  const divR = divL + stemW;
  const stemX = (divL + divR) / 2;

  const topY = title ? 28 : 8;
  const rowH = 25;
  const bodyTop = topY + 28;
  const botY = bodyTop + rows.length * rowH + 6;
  const H = botY + (keyNote ? 26 : 10);

  let s = `<rect width="${W}" height="${H}" fill="#fff"/>`;
  if (title) {
    s += `<text x="${W / 2}" y="20" text-anchor="middle" font-size="14" font-weight="bold" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">${title}</text>`;
  }
  s += `<line x1="10" y1="${topY}" x2="${W - 10}" y2="${topY}" stroke="#111" stroke-width="1.4"/>`;
  s += `<text x="${(10 + divL) / 2}" y="${topY + 19}" text-anchor="middle" font-size="13" font-weight="bold" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">${leftTitle}</text>`;
  s += `<text x="${stemX}" y="${topY + 19}" text-anchor="middle" font-size="13" font-weight="bold" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">줄기</text>`;
  s += `<text x="${(divR + W - 10) / 2}" y="${topY + 19}" text-anchor="middle" font-size="13" font-weight="bold" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">${rightTitle}</text>`;
  s += `<line x1="10" y1="${bodyTop}" x2="${W - 10}" y2="${bodyTop}" stroke="#111" stroke-width="1"/>`;
  s += `<line x1="${divL}" y1="${topY}" x2="${divL}" y2="${botY}" stroke="#111" stroke-width="1.2"/>`;
  s += `<line x1="${divR}" y1="${topY}" x2="${divR}" y2="${botY}" stroke="#111" stroke-width="1.2"/>`;

  rows.forEach((r, idx) => {
    const y = bodyTop + 19 + idx * rowH;
    s += `<text x="${stemX}" y="${y}" text-anchor="middle" font-size="14.5" font-family="Times New Roman, serif" fill="#111">${r.stem}</text>`;
    (r.left || []).forEach((lf, li) => {
      s += `<text x="${divL - 16 - li * leafGap}" y="${y}" text-anchor="middle" font-size="14.5" font-family="Times New Roman, serif" fill="#111">${lf}</text>`;
    });
    (r.right || []).forEach((lf, ri) => {
      s += `<text x="${divR + 16 + ri * leafGap}" y="${y}" text-anchor="middle" font-size="14.5" font-family="Times New Roman, serif" fill="#111">${lf}</text>`;
    });
  });

  s += `<line x1="10" y1="${botY}" x2="${W - 10}" y2="${botY}" stroke="#111" stroke-width="1.4"/>`;
  if (keyNote) {
    s += `<text x="${W - 12}" y="${botY + 19}" text-anchor="end" font-size="12.5" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#334155">${keyNote}</text>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;
}

function figDataBox(vals, cols = 5, title = '') {
  const cellW = 46, cellH = 26, padX = 12, padY = title ? 30 : 10;
  const rowsCnt = Math.ceil(vals.length / cols);
  const boxW = cols * cellW;
  const boxH = rowsCnt * cellH;
  const W = boxW + padX * 2;
  const H = boxH + padY + 12;
  let s = `<rect width="${W}" height="${H}" fill="#fff"/>`;
  if (title) {
    s += `<text x="${W / 2}" y="20" text-anchor="middle" font-size="13.5" font-weight="bold" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">${title}</text>`;
  }
  s += `<rect x="${padX}" y="${padY}" width="${boxW}" height="${boxH}" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="1.3"/>`;
  vals.forEach((v, idx) => {
    const r = Math.floor(idx / cols), c = idx % cols;
    const x = padX + c * cellW + cellW / 2;
    const y = padY + r * cellH + 18;
    s += `<text x="${x}" y="${y}" text-anchor="middle" font-size="14" font-family="Times New Roman, serif" fill="#111">${v}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;
}

function _renderTableInner(headers, rows, ox, oy, opts = {}) {
  const nCols = headers.length;
  const defaultW = (idx) => {
    const maxLen = Math.max(
      String(headers[idx]).length,
      ...rows.map(r => String(r[idx] === undefined ? '' : r[idx]).length)
    );
    if (idx === 0) return Math.max(106, maxLen * 9.5 + 22);
    return Math.max(76, maxLen * 9.5 + 20);
  };
  const colW = opts.colWidths || headers.map((_, i) => defaultW(i));
  const totalW = colW.reduce((a, b) => a + b, 0);
  const rowH = opts.rowH || 27;
  const headH = opts.headH || 30;
  const totalH = headH + rows.length * rowH;

  let s = '';
  // Header bg
  s += `<rect x="${ox}" y="${oy}" width="${totalW}" height="${headH}" fill="#f1f5f9" stroke="#334155" stroke-width="1.2"/>`;
  let cx = ox;
  headers.forEach((h, i) => {
    if (i > 0) s += `<line x1="${cx}" y1="${oy}" x2="${cx}" y2="${oy + totalH}" stroke="#334155" stroke-width="1"/>`;
    s += `<text x="${cx + colW[i] / 2}" y="${oy + headH / 2 + 5}" text-anchor="middle" font-size="12.5" font-weight="bold" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">${h}</text>`;
    cx += colW[i];
  });

  rows.forEach((r, ri) => {
    const ry = oy + headH + ri * rowH;
    const isTotal = String(r[0]).includes('합계');
    if (isTotal) {
      s += `<rect x="${ox}" y="${ry}" width="${totalW}" height="${rowH}" fill="#f8fafc"/>`;
    }
    s += `<line x1="${ox}" y1="${ry}" x2="${ox + totalW}" y2="${ry}" stroke="#334155" stroke-width="${isTotal ? 1.4 : 0.9}"/>`;
    let rx = ox;
    r.forEach((cell, ci) => {
      const txt = cell === null || cell === undefined ? '' : String(cell);
      const isVar = ['A', 'B', 'C', 'D', 'E', 'a', 'b', 'c', '?'].includes(txt.trim());
      s += `<text x="${rx + colW[ci] / 2}" y="${ry + rowH / 2 + 5}" text-anchor="middle" font-size="13" font-family="${isVar ? 'Times New Roman, serif' : 'Pretendard, Malgun Gothic, sans-serif'}" ${isVar ? 'font-style="italic" font-weight="bold" fill="#1d4ed8"' : 'fill="#111"'}>${txt}</text>`;
      rx += colW[ci];
    });
  });

  s += `<rect x="${ox}" y="${oy}" width="${totalW}" height="${totalH}" fill="none" stroke="#334155" stroke-width="1.3"/>`;

  if (opts.torn) {
    const ty = oy + headH + (opts.tornRow !== undefined ? opts.tornRow * rowH : totalH * 0.45);
    const pts = [];
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
      const px = ox - 4 + ((totalW + 8) * i) / steps;
      const py = ty + (i % 2 === 0 ? -5 : 5);
      pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
    }
    pts.push(`${ox + totalW + 4},${oy + totalH + 6}`);
    pts.push(`${ox - 4},${oy + totalH + 6}`);
    s += `<polygon points="${pts.join(' ')}" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>`;
  }

  let extraH = 0;
  if (opts.note) {
    extraH = 20;
    s += `<text x="${ox + totalW}" y="${oy + totalH + 16}" text-anchor="end" font-size="11.5" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#475569">${opts.note}</text>`;
  }
  return { svg: s, w: totalW, h: totalH + extraH };
}

function figTable(headers, rows, opts = {}) {
  const pad = 10;
  const res = _renderTableInner(headers, rows, pad, pad, opts);
  const W = res.w + pad * 2;
  const H = res.h + pad * 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${res.svg}</svg>`;
}

function figDataAndTable(vals, cols, headers, rows, note = '') {
  const boxW = cols * 44;
  const boxH = Math.ceil(vals.length / cols) * 25;
  const pad = 10, gap = 16;
  const tbl = _renderTableInner(headers, rows, pad + boxW + gap, pad, { note });
  const W = pad * 2 + boxW + gap + tbl.w;
  const H = Math.max(boxH + pad * 2, tbl.h + pad * 2);
  let s = `<rect width="${W}" height="${H}" fill="#fff"/>`;
  s += `<rect x="${pad}" y="${pad}" width="${boxW}" height="${boxH}" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="1.2"/>`;
  vals.forEach((v, idx) => {
    const r = Math.floor(idx / cols), c = idx % cols;
    s += `<text x="${pad + c * 44 + 22}" y="${pad + r * 25 + 17}" text-anchor="middle" font-size="13.5" font-family="Times New Roman, serif" fill="#111">${v}</text>`;
  });
  s += tbl.svg;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;
}

function _renderDistGraphInner(edges, counts, ox, oy, opts = {}) {
  const N = edges.length - 1;
  const cw = opts.cw || (N <= 6 ? 38 : 34);
  const padL = opts.showPoly ? Math.round(cw * 0.7) : 12;
  const padR = opts.showPoly ? Math.round(cw * 0.7) : 16;
  const plotW = padL + N * cw + padR;
  const plotH = opts.plotH || 155;

  const allVals = counts.filter(v => v !== null && v !== undefined);
  if (opts.counts2) {
    opts.counts2.forEach(v => { if (v !== null && v !== undefined) allVals.push(v); });
  }
  const rawMax = Math.max(...allVals, opts.isRel ? 0.2 : 4);
  let yStep = opts.yStep;
  if (!yStep) {
    if (opts.isRel) yStep = rawMax <= 0.35 ? 0.05 : 0.1;
    else yStep = rawMax <= 10 ? 2 : (rawMax <= 20 ? 4 : 5);
  }
  let yMax = opts.yMax;
  if (!yMax) {
    yMax = Math.ceil((rawMax + yStep * 0.4) / yStep) * yStep;
    if (opts.isRel) yMax = rFix(yMax, 3);
  }

  const axisX = ox + 46;
  const axisY = oy + 26 + plotH;
  const topY = oy + 26;
  const sy = plotH / yMax;

  let s = '';
  if (opts.title) {
    s += `<text x="${axisX + plotW / 2}" y="${oy + 14}" text-anchor="middle" font-size="13" font-weight="bold" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">${opts.title}</text>`;
  }

  // Grid & Y ticks
  const numTicks = Math.round(yMax / yStep);
  for (let i = 0; i <= numTicks; i++) {
    const val = opts.isRel ? rFix(i * yStep, 3) : i * yStep;
    const py = (axisY - val * sy).toFixed(1);
    s += `<line x1="${axisX}" y1="${py}" x2="${axisX + plotW}" y2="${py}" stroke="${i === 0 ? '#111' : '#e2e8f0'}" stroke-width="${i === 0 ? 1.5 : 1}"/>`;
    if (i > 0) {
      s += `<text x="${axisX - 6}" y="${Number(py) + 4}" text-anchor="end" font-size="11.5" font-family="Times New Roman, serif" fill="#334155">${val}</text>`;
    }
  }
  if (!opts.originO) {
    s += `<text x="${axisX - 6}" y="${axisY + 4}" text-anchor="end" font-size="11.5" font-family="Times New Roman, serif" fill="#334155">0</text>`;
  } else {
    s += `<text x="${axisX - 8}" y="${axisY + 13}" text-anchor="end" font-size="12" font-family="Times New Roman, serif" font-style="italic" fill="#111">O</text>`;
  }

  // Vertical grid lines at bin edges
  for (let i = 0; i <= N; i++) {
    const px = (axisX + padL + i * cw).toFixed(1);
    s += `<line x1="${px}" y1="${topY}" x2="${px}" y2="${axisY}" stroke="#e2e8f0" stroke-width="1"/>`;
    s += `<line x1="${px}" y1="${axisY}" x2="${px}" y2="${axisY + 4}" stroke="#111" stroke-width="1.2"/>`;
    s += `<text x="${px}" y="${axisY + 17}" text-anchor="middle" font-size="11.5" font-family="Times New Roman, serif" fill="#111">${edges[i]}</text>`;
  }
  if (opts.showPoly) {
    // Midpoint vertical guide lines (faint)
    for (let i = 0; i < N; i++) {
      const mx = (axisX + padL + (i + 0.5) * cw).toFixed(1);
      s += `<line x1="${mx}" y1="${topY}" x2="${mx}" y2="${axisY}" stroke="#f1f5f9" stroke-width="1"/>`;
    }
  }

  // Axes
  s += `<line x1="${axisX}" y1="${axisY}" x2="${axisX + plotW}" y2="${axisY}" stroke="#111" stroke-width="1.6"/>`;
  s += `<line x1="${axisX}" y1="${axisY}" x2="${axisX}" y2="${topY - 6}" stroke="#111" stroke-width="1.6"/>`;

  // Y label & X label
  if (opts.yLabel) {
    s += `<text x="${axisX - 6}" y="${topY - 12}" text-anchor="end" font-size="11.5" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#334155">${opts.yLabel}</text>`;
  }
  if (opts.xLabel) {
    s += `<text x="${axisX + plotW / 2}" y="${axisY + 35}" text-anchor="middle" font-size="12" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">${opts.xLabel}</text>`;
  }

  // Histogram bars
  if (opts.showHist) {
    counts.forEach((c, i) => {
      if (c === null || c === undefined) return;
      const bx = axisX + padL + i * cw;
      const bh = c * sy;
      const by = axisY - bh;
      s += `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${cw}" height="${bh.toFixed(1)}" fill="rgba(59,130,246,0.22)" stroke="#1e3a8a" stroke-width="1.4"/>`;
    });
  }

  // Polygon helper
  const drawPoly = (arr, strokeCol, dotShape, dashed) => {
    const pts = [];
    pts.push([axisX + padL - 0.5 * cw, axisY]);
    for (let i = 0; i < N; i++) {
      const v = arr[i];
      if (v === null || v === undefined) continue;
      pts.push([axisX + padL + (i + 0.5) * cw, axisY - v * sy]);
    }
    pts.push([axisX + padL + (N + 0.5) * cw, axisY]);
    const ptStr = pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    s += `<polyline points="${ptStr}" fill="none" stroke="${strokeCol}" stroke-width="2" ${dashed ? 'stroke-dasharray="5,3"' : ''}/>`;
    pts.slice(1, -1).forEach(p => {
      if (dotShape === 'square') {
        s += `<rect x="${(p[0] - 3.5).toFixed(1)}" y="${(p[1] - 3.5).toFixed(1)}" width="7" height="7" fill="#fff" stroke="${strokeCol}" stroke-width="1.8"/>`;
      } else {
        s += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.8" fill="${strokeCol}"/>`;
      }
    });
  };

  if (opts.showPoly) {
    drawPoly(counts, '#1d4ed8', 'circle', false);
    if (opts.counts2) {
      drawPoly(opts.counts2, '#dc2626', 'square', true);
    }
  }

  // Torn/obscured overlay
  if (opts.tear && Array.isArray(opts.tear)) {
    const [t0, t1] = opts.tear;
    const tx1 = axisX + padL + t0 * cw - 4;
    const tx2 = axisX + padL + (t1 + 1) * cw + 4;
    const ty1 = topY + 6;
    const ty2 = axisY - 1;
    const zig = [];
    const steps = 8;
    for (let i = 0; i <= steps; i++) {
      const py = ty1 + ((ty2 - ty1) * i) / steps;
      const px = tx1 + (i % 2 === 0 ? -4 : 4);
      zig.push(`${px.toFixed(1)},${py.toFixed(1)}`);
    }
    for (let i = steps; i >= 0; i--) {
      const py = ty1 + ((ty2 - ty1) * i) / steps;
      const px = tx2 + (i % 2 === 0 ? 4 : -4);
      zig.push(`${px.toFixed(1)},${py.toFixed(1)}`);
    }
    s += `<polygon points="${zig.join(' ')}" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,3"/>`;
    s += `<text x="${((tx1 + tx2) / 2).toFixed(1)}" y="${((ty1 + ty2) / 2 + 4).toFixed(1)}" text-anchor="middle" font-size="12" fill="#64748b" font-family="Pretendard, Malgun Gothic, sans-serif">(일부 훼손)</text>`;
  }

  // Legend for dual series
  if (opts.counts2 && (opts.label1 || opts.label2)) {
    const lx = axisX + plotW - 76, ly = topY + 2;
    s += `<rect x="${lx}" y="${ly}" width="74" height="36" rx="4" fill="#fff" stroke="#cbd5e1" stroke-width="1"/>`;
    s += `<circle cx="${lx + 12}" cy="${ly + 11}" r="3.5" fill="#1d4ed8"/>`;
    s += `<text x="${lx + 21}" y="${ly + 15}" font-size="11" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">${opts.label1 || 'A'}</text>`;
    s += `<rect x="${lx + 8.5}" y="${ly + 22.5}" width="7" height="7" fill="#fff" stroke="#dc2626" stroke-width="1.6"/>`;
    s += `<text x="${lx + 21}" y="${ly + 30}" font-size="11" font-family="Pretendard, Malgun Gothic, sans-serif" fill="#111">${opts.label2 || 'B'}</text>`;
  }

  return { svg: s, w: 46 + plotW + 14, h: 26 + plotH + 44 };
}

function figDistGraph(edges, counts, opts = {}) {
  const res = _renderDistGraphInner(edges, counts, 6, 6, opts);
  const W = res.w + 12;
  const H = res.h + 12;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${res.svg}</svg>`;
}

function figHistAndTable(edges, counts, gOpts, headers, rows, tOpts = {}) {
  const g = _renderDistGraphInner(edges, counts, 6, 6, gOpts);
  const tbl = _renderTableInner(headers, rows, 6 + g.w + 14, 14, tOpts);
  const W = 6 + g.w + 14 + tbl.w + 12;
  const H = Math.max(g.h + 12, tbl.h + 24);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${g.svg}${tbl.svg}</svg>`;
}

function figTwoTables(h1, r1, h2, r2, opts = {}) {
  const pad = 10, gap = 16;
  const t1 = _renderTableInner(h1, r1, pad, pad, opts);
  const t2 = _renderTableInner(h2, r2, pad + t1.w + gap, pad, opts);
  const W = pad * 2 + t1.w + gap + t2.w;
  const H = Math.max(t1.h, t2.h) + pad * 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${t1.svg}${t2.svg}</svg>`;
}

// ===== M2 Extra Helpers (Linear Equations & Dynamic Geometry SVG) =====
function texFrac(num, den) {
  if (den < 0) { num = -num; den = -den; }
  const g = gcd(num, den);
  num /= g; den /= g;
  if (den === 1) return String(num);
  const sign = num < 0 ? '-' : '';
  return `${sign}\\frac{${Math.abs(num)}}{${den}}`;
}

function fmtStdEq(a, b, c, rhsZero = true) {
  // ax + by + c = 0 (if rhsZero) or ax + by = c
  const parts = [];
  if (a !== 0) {
    if (a === 1) parts.push('x');
    else if (a === -1) parts.push('-x');
    else parts.push(a + 'x');
  }
  if (b !== 0) {
    const absB = Math.abs(b);
    const termB = absB === 1 ? 'y' : absB + 'y';
    if (parts.length === 0) parts.push(b < 0 ? '-' + termB : termB);
    else parts.push((b > 0 ? '+' : '-') + termB);
  }
  if (rhsZero) {
    if (c > 0) parts.push('+' + c);
    else if (c < 0) parts.push(String(c));
    return (parts.join('') || '0') + '=0';
  }
  return (parts.join('') || '0') + '=' + c;
}

function fmtSlopeInt(mNum, mDen, bNum, bDen) {
  if (mDen < 0) { mNum = -mNum; mDen = -mDen; }
  const gm = gcd(mNum, mDen);
  mNum /= gm; mDen /= gm;
  if (bDen < 0) { bNum = -bNum; bDen = -bDen; }
  const gb = gcd(bNum, bDen);
  bNum /= gb; bDen /= gb;

  let xPart = '';
  if (mNum !== 0) {
    if (mDen === 1) {
      if (mNum === 1) xPart = 'x';
      else if (mNum === -1) xPart = '-x';
      else xPart = mNum + 'x';
    } else {
      const sgn = mNum < 0 ? '-' : '';
      xPart = `${sgn}\\frac{${Math.abs(mNum)}}{${mDen}}x`;
    }
  }
  let bPart = '';
  if (bNum !== 0) {
    const sgn = bNum > 0 ? (xPart ? '+' : '') : '-';
    if (bDen === 1) bPart = sgn + Math.abs(bNum);
    else bPart = `${sgn}\\frac{${Math.abs(bNum)}}{${bDen}}`;
  }
  return 'y=' + (xPart + bPart || '0');
}

function figLinearGraph(opts = {}) {
  const xMin = opts.xMin !== undefined ? opts.xMin : -6;
  const xMax = opts.xMax !== undefined ? opts.xMax : 6;
  const yMin = opts.yMin !== undefined ? opts.yMin : -6;
  const yMax = opts.yMax !== undefined ? opts.yMax : 6;
  const W = opts.width || 270;
  const H = opts.height || 270;
  const pad = 28;
  const mapX = x => pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad);
  const mapY = y => H - pad - ((y - yMin) / (yMax - yMin)) * (H - 2 * pad);

  let s = `<rect width="${W}" height="${H}" fill="#fff"/>`;
  if (opts.grid !== false) {
    const step = opts.gridStep || 1;
    for (let x = Math.ceil(xMin / step) * step; x <= xMax; x += step) {
      const px = mapX(x).toFixed(1);
      s += `<line x1="${px}" y1="${pad}" x2="${px}" y2="${H - pad}" stroke="#e2e8f0" stroke-width="0.9"/>`;
    }
    for (let y = Math.ceil(yMin / step) * step; y <= yMax; y += step) {
      const py = mapY(y).toFixed(1);
      s += `<line x1="${pad}" y1="${py}" x2="${W - pad}" y2="${py}" stroke="#e2e8f0" stroke-width="0.9"/>`;
    }
  }

  const ox = mapX(0), oy = mapY(0);
  // Axes
  s += `<line x1="${pad - 10}" y1="${oy.toFixed(1)}" x2="${W - pad + 10}" y2="${oy.toFixed(1)}" stroke="#111" stroke-width="1.5"/>`;
  s += `<polygon points="${W - pad + 14},${oy.toFixed(1)} ${W - pad + 7},${(oy - 3.5).toFixed(1)} ${W - pad + 7},${(oy + 3.5).toFixed(1)}" fill="#111"/>`;
  s += `<line x1="${ox.toFixed(1)}" y1="${H - pad + 10}" x2="${ox.toFixed(1)}" y2="${pad - 10}" stroke="#111" stroke-width="1.5"/>`;
  s += `<polygon points="${ox.toFixed(1)},${pad - 14} ${(ox - 3.5).toFixed(1)},${pad - 7} ${(ox + 3.5).toFixed(1)},${pad - 7}" fill="#111"/>`;
  s += `<text x="${W - pad + 16}" y="${(oy + 4).toFixed(1)}" font-family="Times New Roman,serif" font-style="italic" font-size="14" fill="#111">x</text>`;
  s += `<text x="${(ox + 7).toFixed(1)}" y="${pad - 10}" font-family="Times New Roman,serif" font-style="italic" font-size="14" fill="#111">y</text>`;
  s += `<text x="${(ox - 10).toFixed(1)}" y="${(oy + 13).toFixed(1)}" font-family="Times New Roman,serif" font-style="italic" font-size="13" fill="#111">O</text>`;

  // Shaded polygons
  (opts.polygons || []).forEach(pg => {
    const pts = pg.points.map(p => `${mapX(p[0]).toFixed(1)},${mapY(p[1]).toFixed(1)}`).join(' ');
    s += `<polygon points="${pts}" fill="${pg.fill || 'rgba(37,99,235,0.16)'}" stroke="${pg.stroke || 'none'}" stroke-width="1"/>`;
  });

  // Axis ticks
  (opts.xTicks || []).forEach(t => {
    const v = typeof t === 'object' ? t.v : t;
    const lbl = typeof t === 'object' ? t.label : String(t);
    const px = mapX(v).toFixed(1);
    s += `<line x1="${px}" y1="${(oy - 3).toFixed(1)}" x2="${px}" y2="${(oy + 3).toFixed(1)}" stroke="#111" stroke-width="1.2"/>`;
    s += `<text x="${px}" y="${(oy + 15).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="12" fill="#111">${lbl}</text>`;
  });
  (opts.yTicks || []).forEach(t => {
    const v = typeof t === 'object' ? t.v : t;
    const lbl = typeof t === 'object' ? t.label : String(t);
    const py = mapY(v).toFixed(1);
    s += `<line x1="${(ox - 3).toFixed(1)}" y1="${py}" x2="${(ox + 3).toFixed(1)}" y2="${py}" stroke="#111" stroke-width="1.2"/>`;
    s += `<text x="${(ox - 7).toFixed(1)}" y="${(Number(py) + 4).toFixed(1)}" text-anchor="end" font-family="Times New Roman,serif" font-size="12" fill="#111">${lbl}</text>`;
  });

  // Lines: { a, b, c, color, dashed, label, labelAt } representing ax + by + c = 0
  (opts.lines || []).forEach(ln => {
    const pts = [];
    if (Math.abs(ln.b) > 1e-9) {
      const yL = (-ln.a * xMin - ln.c) / ln.b;
      const yR = (-ln.a * xMax - ln.c) / ln.b;
      if (yL >= yMin - 1e-6 && yL <= yMax + 1e-6) pts.push([xMin, yL]);
      if (yR >= yMin - 1e-6 && yR <= yMax + 1e-6) pts.push([xMax, yR]);
    }
    if (Math.abs(ln.a) > 1e-9) {
      const xB = (-ln.b * yMin - ln.c) / ln.a;
      const xT = (-ln.b * yMax - ln.c) / ln.a;
      if (xB > xMin + 1e-6 && xB < xMax - 1e-6) pts.push([xB, yMin]);
      if (xT > xMin + 1e-6 && xT < xMax - 1e-6) pts.push([xT, yMax]);
    }
    if (pts.length >= 2) {
      // deduplicate and pick farthest 2
      let p1 = pts[0], p2 = pts[pts.length - 1];
      let bestD = -1;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
          if (d > bestD) { bestD = d; p1 = pts[i]; p2 = pts[j]; }
        }
      }
      const dash = ln.dashed ? ' stroke-dasharray="5,4"' : '';
      s += `<line x1="${mapX(p1[0]).toFixed(1)}" y1="${mapY(p1[1]).toFixed(1)}" x2="${mapX(p2[0]).toFixed(1)}" y2="${mapY(p2[1]).toFixed(1)}" stroke="${ln.color || '#1d4ed8'}" stroke-width="2"${dash}/>`;
      if (ln.label) {
        const lp = ln.labelAt || (p2[1] >= p1[1] ? p2 : p1);
        const lx = mapX(lp[0]) + (ln.dx || 8);
        const ly = mapY(lp[1]) + (ln.dy || -4);
        s += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" font-family="Times New Roman,serif" font-style="italic" font-size="13.5" fill="${ln.color || '#1d4ed8'}">${escP22(ln.label)}</text>`;
      }
    }
  });

  // Dashed helper segments
  (opts.segments || []).forEach(sg => {
    const dash = sg.dashed ? ' stroke-dasharray="4,3"' : '';
    s += `<line x1="${mapX(sg.x1).toFixed(1)}" y1="${mapY(sg.y1).toFixed(1)}" x2="${mapX(sg.x2).toFixed(1)}" y2="${mapY(sg.y2).toFixed(1)}" stroke="${sg.color || '#475569'}" stroke-width="${sg.width || 1.2}"${dash}/>`;
  });

  // Points
  (opts.points || []).forEach(pt => {
    const px = mapX(pt.x), py = mapY(pt.y);
    if (pt.dot !== false) {
      s += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${pt.r || 3.8}" fill="${pt.open ? '#fff' : (pt.color || '#111')}" stroke="${pt.color || '#111'}" stroke-width="1.5"/>`;
    }
    if (pt.label) {
      const lx = px + (pt.dx !== undefined ? pt.dx : 7);
      const ly = py + (pt.dy !== undefined ? pt.dy : -6);
      s += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${pt.anchor || 'start'}" font-family="Times New Roman,serif" font-style="${pt.italic === false ? 'normal' : 'italic'}" font-size="13" fill="#111">${escP22(pt.label)}</text>`;
    }
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;
}

function figGeo(input) {
  // Math coordinates (y-up) -> auto-scaled SVG (y-down)
  const pts = input.points || {};
  const resolve = ref => Array.isArray(ref) ? ref : pts[ref];

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  const exp = (x, y) => {
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
  };
  Object.values(pts).forEach(p => exp(p[0], p[1]));
  (input.circles || []).forEach(c => {
    const o = resolve(c.center);
    exp(o[0] - c.r, o[1] - c.r);
    exp(o[0] + c.r, o[1] + c.r);
  });
  (input.segments || []).forEach(sg => {
    const a = resolve(sg.from), b = resolve(sg.to);
    exp(a[0], a[1]); exp(b[0], b[1]);
  });
  (input.polygons || []).forEach(pg => {
    pg.points.forEach(p => { const q = resolve(p); exp(q[0], q[1]); });
  });

  const targetSpan = input.targetSpan || 220;
  const span = Math.max(maxX - minX, maxY - minY, 1);
  const scale = targetSpan / span;
  const pad = input.pad || 36;
  const toSvg = ([x, y]) => [pad + (x - minX) * scale, pad + (maxY - y) * scale];

  const parts = [];
  const svgSegs = [];
  const placedBoxes = [];

  // Polygons
  (input.polygons || []).forEach(pg => {
    const str = pg.points.map(p => toSvg(resolve(p)).map(v => v.toFixed(1)).join(',')).join(' ');
    parts.push(`<polygon points="${str}" fill="${pg.fill || 'none'}" stroke="${pg.stroke || 'none'}" stroke-width="${pg.strokeWidth || 1.6}"/>`);
  });

  // Circles
  (input.circles || []).forEach(c => {
    const o = toSvg(resolve(c.center));
    const r = (c.r * scale).toFixed(1);
    const dash = c.dashed ? ' stroke-dasharray="4,3"' : '';
    parts.push(`<circle cx="${o[0].toFixed(1)}" cy="${o[1].toFixed(1)}" r="${r}" fill="none" stroke="${c.stroke || '#334155'}" stroke-width="${c.width || 1.3}"${dash}/>`);
  });

  // Segments + equal-length ticks
  (input.segments || []).forEach(sg => {
    const a = toSvg(resolve(sg.from)), b = toSvg(resolve(sg.to));
    const dash = sg.dashed ? ' stroke-dasharray="5,4"' : '';
    parts.push(`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${sg.color || '#111'}" stroke-width="${sg.width || 1.7}" stroke-linecap="round"${dash}/>`);
    svgSegs.push([a[0], a[1], b[0], b[1]]);
    if (sg.ticks) {
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len, uy = dy / len;
      const nx = -uy, ny = ux;
      const n = sg.ticks;
      for (let i = 0; i < n; i++) {
        const off = (i - (n - 1) / 2) * 4.5;
        const cx = mx + ux * off, cy = my + uy * off;
        parts.push(`<line x1="${(cx - nx * 4.5).toFixed(1)}" y1="${(cy - ny * 4.5).toFixed(1)}" x2="${(cx + nx * 4.5).toFixed(1)}" y2="${(cy + ny * 4.5).toFixed(1)}" stroke="#111" stroke-width="1.3"/>`);
      }
    }
  });

  // Right angle marks: { p1, vertex, p2, size }
  (input.rightAngles || []).forEach(ra => {
    const V = toSvg(resolve(ra.vertex));
    const P1 = toSvg(resolve(ra.p1));
    const P2 = toSvg(resolve(ra.p2));
    const sz = ra.size || 9;
    const d1 = Math.hypot(P1[0] - V[0], P1[1] - V[1]) || 1;
    const d2 = Math.hypot(P2[0] - V[0], P2[1] - V[1]) || 1;
    const u1 = [(P1[0] - V[0]) / d1 * sz, (P1[1] - V[1]) / d1 * sz];
    const u2 = [(P2[0] - V[0]) / d2 * sz, (P2[1] - V[1]) / d2 * sz];
    const q1 = [V[0] + u1[0], V[1] + u1[1]];
    const q2 = [V[0] + u1[0] + u2[0], V[1] + u1[1] + u2[1]];
    const q3 = [V[0] + u2[0], V[1] + u2[1]];
    parts.push(`<polyline points="${q1[0].toFixed(1)},${q1[1].toFixed(1)} ${q2[0].toFixed(1)},${q2[1].toFixed(1)} ${q3[0].toFixed(1)},${q3[1].toFixed(1)}" fill="none" stroke="#111" stroke-width="1.2"/>`);
  });

  // Angles with staggered radii per vertex!
  const angList = (input.angles || []).map(a => ({ ...a }));
  const byV = {};
  angList.forEach(a => {
    const k = Array.isArray(a.vertex) ? a.vertex.join(',') : String(a.vertex);
    if (!byV[k]) byV[k] = [];
    byV[k].push(a);
  });
  Object.values(byV).forEach(grp => {
    if (grp.length > 1) {
      const pat = [18, 27, 21, 30];
      grp.forEach((a, i) => { if (!a.fixedRadius) a.radius = pat[i % pat.length]; });
    }
  });

  angList.forEach(ang => {
    const mV = resolve(ang.vertex);
    const v = toSvg(mV);
    let a1, a2;
    if (ang.p1 && ang.p2) {
      a1 = rayDeg(mV, resolve(ang.p1));
      a2 = rayDeg(mV, resolve(ang.p2));
    } else {
      a1 = ang.ray1; a2 = ang.ray2;
    }
    let sweep = ((a2 - a1) % 360 + 360) % 360;
    if (sweep > 180 && !ang.reflex) {
      const tmp = a1; a1 = a2; a2 = tmp;
      sweep = 360 - sweep;
    }
    const r = ang.radius || 20;
    const rad1 = (a1 * Math.PI) / 180;
    const rad2 = ((a1 + sweep) * Math.PI) / 180;
    const p1 = [v[0] + r * Math.cos(rad1), v[1] - r * Math.sin(rad1)];
    const p2 = [v[0] + r * Math.cos(rad2), v[1] - r * Math.sin(rad2)];
    const largeArc = sweep > 180 ? 1 : 0;
    parts.push(`<path d="M ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A ${r} ${r} 0 ${largeArc} 0 ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}" fill="none" stroke="${ang.color || '#111'}" stroke-width="1.2"/>`);
    if (ang.doubleArc) {
      const r2 = r + 3.5;
      const q1 = [v[0] + r2 * Math.cos(rad1), v[1] - r2 * Math.sin(rad1)];
      const q2 = [v[0] + r2 * Math.cos(rad2), v[1] - r2 * Math.sin(rad2)];
      parts.push(`<path d="M ${q1[0].toFixed(1)} ${q1[1].toFixed(1)} A ${r2} ${r2} 0 ${largeArc} 0 ${q2[0].toFixed(1)} ${q2[1].toFixed(1)}" fill="none" stroke="${ang.color || '#111'}" stroke-width="1.1"/>`);
    }
    if (ang.dot) {
      const mr = ((a1 + sweep / 2) * Math.PI) / 180;
      parts.push(`<circle cx="${(v[0] + (r * 0.6) * Math.cos(mr)).toFixed(1)}" cy="${(v[1] - (r * 0.6) * Math.sin(mr)).toFixed(1)}" r="2.2" fill="#111"/>`);
    }
    if (ang.label) {
      const midDeg = a1 + sweep / 2;
      const midRad = (midDeg * Math.PI) / 180;
      let cx = v[0] + (r + 14) * Math.cos(midRad);
      let cy = v[1] - (r + 14) * Math.sin(midRad);
      if (ang.dx !== undefined || ang.dy !== undefined) {
        cx += ang.dx || 0; cy += ang.dy || 0;
      } else {
        const steps = [r + 14, r + 20, r + 26, r + 32, r + 38];
        const offs = [0, 7, -7, 14, -14];
        let found = false;
        for (const d of steps) {
          for (const ao of offs) {
            const tr = ((midDeg + ao) * Math.PI) / 180;
            const tx = v[0] + d * Math.cos(tr);
            const ty = v[1] - d * Math.sin(tr);
            const tb = estimateTextBoxP22(tx, ty, ang.label);
            if (!boxHitsAnySegP22(tb, svgSegs, 2.5) && !boxOverlapsAnyP22(tb, placedBoxes)) {
              cx = tx; cy = ty; found = true; break;
            }
          }
          if (found) break;
        }
      }
      placedBoxes.push(estimateTextBoxP22(cx, cy, ang.label));
      const it = isItalicVarP22(ang.label) ? ' font-style="italic"' : '';
      parts.push(`<text x="${cx.toFixed(1)}" y="${(cy + 4.5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif"${it} font-size="13.5" fill="#111">${escP22(ang.label)}</text>`);
    }
  });

  // Point dots & labels
  let bMinX = 0, bMinY = 0;
  let bMaxX = (maxX - minX) * scale + 2 * pad;
  let bMaxY = (maxY - minY) * scale + 2 * pad;
  const track = box => {
    placedBoxes.push(box);
    bMinX = Math.min(bMinX, box.x1 - 6); bMinY = Math.min(bMinY, box.y1 - 6);
    bMaxX = Math.max(bMaxX, box.x2 + 6); bMaxY = Math.max(bMaxY, box.y2 + 6);
  };

  (input.pointLabels || []).forEach(pl => {
    const name = typeof pl === 'string' ? pl : pl.point;
    const text = typeof pl === 'string' ? pl : (pl.text || pl.point);
    const p = toSvg(resolve(name));
    if (typeof pl === 'object' && pl.dot) {
      parts.push(`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.2" fill="#111"/>`);
    }
    let cx, cy;
    if (typeof pl === 'object' && (pl.dx !== undefined || pl.dy !== undefined)) {
      cx = p[0] + (pl.dx || 0); cy = p[1] + (pl.dy || 0);
    } else {
      cx = p[0]; cy = p[1] - 13;
      const dirs = [-90, 90, 180, 0, -135, -45, 135, 45];
      for (const deg of dirs) {
        const tr = (deg * Math.PI) / 180;
        const tx = p[0] + 15 * Math.cos(tr);
        const ty = p[1] + 15 * Math.sin(tr);
        const tb = estimateTextBoxP22(tx, ty, text);
        if (!boxHitsAnySegP22(tb, svgSegs, 2.5) && !boxOverlapsAnyP22(tb, placedBoxes)) {
          cx = tx; cy = ty; break;
        }
      }
    }
    track(estimateTextBoxP22(cx, cy, text));
    const it = isItalicVarP22(text) ? ' font-style="italic"' : '';
    parts.push(`<text x="${cx.toFixed(1)}" y="${(cy + 4.5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif"${it} font-size="14" fill="#111">${escP22(text)}</text>`);
  });

  // Extra edge/text labels: { from, to, text, offset } or { pos, text, dx, dy }
  (input.labels || []).forEach(lb => {
    let cx, cy;
    if (lb.from && lb.to) {
      const a = toSvg(resolve(lb.from)), b = toSvg(resolve(lb.to));
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len, ny = dx / len;
      const off = lb.offset !== undefined ? lb.offset : 14;
      cx = mx + nx * off + (lb.dx || 0);
      cy = my + ny * off + (lb.dy || 0);
    } else {
      const p = toSvg(resolve(lb.pos));
      cx = p[0] + (lb.dx || 0);
      cy = p[1] + (lb.dy || 0);
    }
    track(estimateTextBoxP22(cx, cy, lb.text));
    const it = isItalicVarP22(lb.text) ? ' font-style="italic"' : '';
    parts.push(`<text x="${cx.toFixed(1)}" y="${(cy + 4.5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif"${it} font-size="13.5" fill="#111">${escP22(lb.text)}</text>`);
  });

  const vw = Math.round(bMaxX - bMinX);
  const vh = Math.round(bMaxY - bMinY);
  const bg = `<rect x="${bMinX.toFixed(1)}" y="${bMinY.toFixed(1)}" width="${vw}" height="${vh}" fill="#fff"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${vw}" height="${vh}" viewBox="${bMinX.toFixed(1)} ${bMinY.toFixed(1)} ${vw} ${vh}">${bg}${parts.join('')}</svg>`;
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
"f1_82_01_02_m2_f2g_u5_1_2_004":function() {
/* _localize_wrapped */
const _l_res = (function() {

      const baseHalf = 95;
      const apexDeg = randInt(48, 72);
      const baseDeg = (180 - apexDeg) / 2;
      const h = baseHalf * Math.tan((baseDeg * Math.PI) / 180);
      const A = [0, h], B = [-baseHalf, 0], C = [baseHalf, 0], M = [0, 0];
      // Foot of perpendicular from M(0,0) to AB and AC
      const abx = B[0] - A[0], aby = B[1] - A[1];
      const t = ((M[0] - A[0]) * abx + (M[1] - A[1]) * aby) / (abx * abx + aby * aby);
      const D = [A[0] + t * abx, A[1] + t * aby];
      const E = [-D[0], D[1]];
      const fig = figGeo({
        targetSpan: 220,
        points: { A, B, C, M, D, E },
        segments: [
          { from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' },
          { from: 'M', to: 'D' }, { from: 'M', to: 'E' },
          { from: 'B', to: 'M', ticks: 1 }, { from: 'M', to: 'C', ticks: 1 }
        ],
        rightAngles: [
          { p1: 'B', vertex: 'D', p2: 'M', size: 8 },
          { p1: 'C', vertex: 'E', p2: 'M', size: 8 }
        ],
        pointLabels: [
          { point: 'A', dx: 0, dy: -12 },
          { point: 'B', dx: -12, dy: 6 },
          { point: 'C', dx: 12, dy: 6 },
          { point: 'M', dx: 0, dy: 16 },
          { point: 'D', dx: -13, dy: -4 },
          { point: 'E', dx: 13, dy: -4 }
        ]
      });
      const wrongMode = randInt(0, 2);
      let wrongChoice, solText;
      if (wrongMode === 0) {
        const w = pick([45, 60]);
        wrongChoice = `(가): $${w}$`;
        solText = `$\\overline{MD}\\perp\\overline{AB}$, $\\overline{ME}\\perp\\overline{AC}$이므로 $\\angle MDB=\\angle MEC=90^\\circ$이다. 따라서 (가)에 알맞은 수는 $90$이다.`;
      } else if (wrongMode === 1) {
        wrongChoice = `(라): $\\mathrm{RHA}$`;
        solText = `빗변의 길이($\\overline{MB}=\\overline{MC}$)와 다른 한 변의 길이($\\overline{MD}=\\overline{ME}$)가 각각 같으므로 $\\mathrm{RHS}$ 합동이다.`;
      } else {
        wrongChoice = `(나): $\\overline{BD}$`;
        solText = `점 $M$이 $\\overline{BC}$의 중점이므로 $\\overline{MB}=\\overline{MC}$이다.`;
      }
      const pool = ['(가): $90$', '(나): $\\overline{MC}$', '(다): $\\overline{ME}$', '(라): $\\mathrm{RHS}$', '(마): $\\angle C$'];
      const replaceIdx = wrongMode === 0 ? 0 : (wrongMode === 1 ? 3 : 1);
      pool[replaceIdx] = wrongChoice;
      const sh = shuffle(pool);
      const ans = CIRCLED[sh.indexOf(wrongChoice)];
      return {
        stem: `다음 그림과 같이 $\\triangle ABC$의 변 $BC$의 중점 $M$에서 $\\overline{AB}$, $\\overline{AC}$에 내린 수선의 발을 각각 $D$, $E$라 할 때, $\\overline{DM}=\\overline{EM}$이면 $\\triangle ABC$가 이등변삼각형임을 설명하는 과정이다.\n$\\triangle DBM$과 $\\triangle ECM$에서 $\\angle MDB=\\angle MEC=(\\text{가})^{\\circ}$, $\\overline{MB}=(\\text{나})$, $\\overline{MD}=(\\text{다})$이므로 $\\triangle DBM\\equiv\\triangle ECM$($(\\text{라})$ 합동)이다. 따라서 $\\angle B=(\\text{마})$이므로 $\\triangle ABC$는 이등변삼각형이다.\n(가)~(마)에 알맞은 것으로 옳지 않은 것을 고르시오.`,
        figure: fig,
        choices: sh,
        answer: ans,
        solution: solText
      };
    
})();
return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_82_01_02_m2_f2g_u5_1_2_004": 2};
const __F1_NAMES={"f1_82_01_02_m2_f2g_u5_1_2_004": "추가 변형 f1_82_01_02_m2_f2g_u5_1_2_004"};
const __F1_IDS=["f1_82_01_02_m2_f2g_u5_1_2_004"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m2_triangle",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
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
"f1_82_01_03_m2_f2a_u4_1_1_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2a_u4_1_1_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2a_u4_1_1_010":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2a_u4_1_2_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2a_u4_1_2_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2a_u4_1_3_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2a_u4_1_3_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2a_u4_1_3_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2b_u4_1_1_006":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2b_u4_1_1_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2b_u4_1_1_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2b_u4_1_1_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2b_u4_1_1_010":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2b_u4_1_2_006":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2b_u4_1_2_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2b_u4_1_2_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2b_u4_1_2_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2b_u4_1_3_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2b_u4_1_3_010":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2b_u4_1_3_011":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2b_u4_1_3_012":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2c_u6_1_1_006":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2c_u6_1_1_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2c_u6_1_1_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2c_u6_1_1_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2c_u6_1_1_010":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2c_u6_1_2_006":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2c_u6_1_2_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2c_u6_1_2_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2c_u6_1_2_010":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2c_u6_1_3_006":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2c_u6_1_3_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2c_u6_1_3_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2d_u4_1_1_006":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2d_u4_1_1_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2d_u4_1_1_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2d_u4_1_1_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2d_u4_1_1_010":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2d_u4_1_2_006":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2d_u4_1_2_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2d_u4_1_2_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2d_u4_1_2_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2d_u4_1_2_010":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2d_u4_1_3_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2d_u4_1_3_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2d_u4_1_3_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2d_u4_1_3_010":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2e_u4_1_1_006":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2e_u4_1_1_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2e_u4_1_1_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2e_u4_1_2_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2e_u4_1_3_006":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2e_u4_1_3_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2e_u4_1_3_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2f_u4_1_1_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2f_u4_1_1_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2f_u4_1_1_010":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2f_u4_1_1_011":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2f_u4_1_1_012":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2f_u4_1_1_013":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2f_u4_1_2_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2f_u4_1_2_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2f_u4_1_2_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2f_u4_1_2_010":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2f_u4_1_2_011":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2f_u4_1_3_006":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2f_u4_1_3_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2f_u4_1_3_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2f_u4_1_3_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2f_u4_1_3_010":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2g_u5_1_1_005":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2g_u5_1_1_006":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2g_u5_1_1_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2g_u5_1_1_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2g_u5_1_1_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2g_u5_1_1_010":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2g_u5_1_2_006":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2g_u5_1_2_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2g_u5_1_2_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2g_u5_1_2_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2g_u5_1_2_010":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2g_u5_1_3_006":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2g_u5_1_3_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2h_u4_1_1_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2h_u4_1_1_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2h_u4_1_1_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2h_u4_1_1_010":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2h_u4_1_2_005":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2h_u4_1_2_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2h_u4_1_2_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2h_u4_1_2_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2h_u4_1_2_010":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2h_u4_1_3_005":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2h_u4_1_3_006":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2h_u4_1_3_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2i_u5_1_1_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2i_u5_1_1_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2i_u5_1_1_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2i_u5_1_1_010":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2i_u5_1_1_011":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2i_u5_1_2_005":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2i_u5_1_2_006":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2i_u5_1_2_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2i_u5_1_2_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2i_u5_1_3_005":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2i_u5_1_3_006":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2i_u5_1_3_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2i_u5_1_3_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2j_u4_1_1_006":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2j_u4_1_1_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2j_u4_1_1_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2j_u4_1_1_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2j_u4_1_2_006":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2j_u4_1_2_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2j_u4_1_2_008":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2j_u4_1_2_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2j_u4_1_2_010":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2j_u4_1_2_011":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2j_u4_1_3_004":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2j_u4_1_3_005":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (true) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2j_u4_1_3_006":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2j_u4_1_3_007":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_82_01_03_m2_f2j_u4_1_3_009":function() {
  const _l_res = (function() {
  const isOut = randInt(0, 1) === 0;
  if (isOut) {
    const angA = randInt(20, 40) * 2; // 40 ~ 80
    const angBOC = 2 * angA;
    const fig = drawCenterTriSvg('O', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBOC}°$`, [`$${angBOC+4}°$`, `$${angBOC-4}°$`, `$${90+angA/2}°$`, `$${angA+40}°$`, `$${angBOC+8}°$`]);
      return {
        stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 외심의 성질에 의하여 $\\angle BOC=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $O$가 $\\triangle ABC$의 외심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBOC),
      solution: `$\\angle x=2\\angle A=2\\times ${angA}°=${angBOC}°$이다.`,
      figure: fig
    };
  } else {
    const angA = randInt(20, 42) * 2; // 40 ~ 84 even
    const angBIC = 90 + angA / 2;
    const fig = drawCenterTriSvg('I', angA, { angA: `${angA}°`, angP: 'x', connectA: false });
    if (false) {
      const { choices, answer } = makeChoices5(`$${angBIC}°$`, [`$${2*angA}°$`, `$${angBIC+3}°$`, `$${angBIC-3}°$`, `$${angBIC+5}°$`, `$${180-angA}°$`]);
      return {
        stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 고르시오.`,
        choices, answer,
        solution: `삼각형의 내심의 성질에 의하여 $\\angle BIC=90°+\\dfrac{1}{2}\\angle A=90°+${angA/2}°=${angBIC}°$이다.`,
        figure: fig
      };
    }
    return {
      stem: `다음 그림에서 점 $I$가 $\\triangle ABC$의 내심이고 $\\angle A=${angA}°$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 ° 제외)`,
      choices: [],
      answer: String(angBIC),
      solution: `$\\angle x=90°+\\dfrac{1}{2}\\times ${angA}°=${angBIC}°$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_82_01_03_m2_f2a_u4_1_1_008": 3, "f1_82_01_03_m2_f2a_u4_1_1_009": 3, "f1_82_01_03_m2_f2a_u4_1_1_010": 4, "f1_82_01_03_m2_f2a_u4_1_2_007": 2, "f1_82_01_03_m2_f2a_u4_1_2_009": 4, "f1_82_01_03_m2_f2a_u4_1_3_007": 3, "f1_82_01_03_m2_f2a_u4_1_3_008": 4, "f1_82_01_03_m2_f2a_u4_1_3_009": 4, "f1_82_01_03_m2_f2b_u4_1_1_006": 3, "f1_82_01_03_m2_f2b_u4_1_1_007": 3, "f1_82_01_03_m2_f2b_u4_1_1_008": 3, "f1_82_01_03_m2_f2b_u4_1_1_009": 4, "f1_82_01_03_m2_f2b_u4_1_1_010": 3, "f1_82_01_03_m2_f2b_u4_1_2_006": 3, "f1_82_01_03_m2_f2b_u4_1_2_007": 3, "f1_82_01_03_m2_f2b_u4_1_2_008": 3, "f1_82_01_03_m2_f2b_u4_1_2_009": 3, "f1_82_01_03_m2_f2b_u4_1_3_009": 2, "f1_82_01_03_m2_f2b_u4_1_3_010": 3, "f1_82_01_03_m2_f2b_u4_1_3_011": 3, "f1_82_01_03_m2_f2b_u4_1_3_012": 3, "f1_82_01_03_m2_f2c_u6_1_1_006": 4, "f1_82_01_03_m2_f2c_u6_1_1_007": 4, "f1_82_01_03_m2_f2c_u6_1_1_008": 4, "f1_82_01_03_m2_f2c_u6_1_1_009": 4, "f1_82_01_03_m2_f2c_u6_1_1_010": 4, "f1_82_01_03_m2_f2c_u6_1_2_006": 4, "f1_82_01_03_m2_f2c_u6_1_2_008": 3, "f1_82_01_03_m2_f2c_u6_1_2_009": 3, "f1_82_01_03_m2_f2c_u6_1_2_010": 4, "f1_82_01_03_m2_f2c_u6_1_3_006": 4, "f1_82_01_03_m2_f2c_u6_1_3_007": 4, "f1_82_01_03_m2_f2c_u6_1_3_008": 3, "f1_82_01_03_m2_f2d_u4_1_1_006": 3, "f1_82_01_03_m2_f2d_u4_1_1_007": 3, "f1_82_01_03_m2_f2d_u4_1_1_008": 3, "f1_82_01_03_m2_f2d_u4_1_1_009": 3, "f1_82_01_03_m2_f2d_u4_1_1_010": 4, "f1_82_01_03_m2_f2d_u4_1_2_006": 3, "f1_82_01_03_m2_f2d_u4_1_2_007": 4, "f1_82_01_03_m2_f2d_u4_1_2_008": 3, "f1_82_01_03_m2_f2d_u4_1_2_009": 4, "f1_82_01_03_m2_f2d_u4_1_2_010": 4, "f1_82_01_03_m2_f2d_u4_1_3_007": 2, "f1_82_01_03_m2_f2d_u4_1_3_008": 3, "f1_82_01_03_m2_f2d_u4_1_3_009": 4, "f1_82_01_03_m2_f2d_u4_1_3_010": 4, "f1_82_01_03_m2_f2e_u4_1_1_006": 3, "f1_82_01_03_m2_f2e_u4_1_1_007": 3, "f1_82_01_03_m2_f2e_u4_1_1_008": 3, "f1_82_01_03_m2_f2e_u4_1_2_007": 3, "f1_82_01_03_m2_f2e_u4_1_3_006": 4, "f1_82_01_03_m2_f2e_u4_1_3_007": 3, "f1_82_01_03_m2_f2e_u4_1_3_008": 4, "f1_82_01_03_m2_f2f_u4_1_1_008": 3, "f1_82_01_03_m2_f2f_u4_1_1_009": 3, "f1_82_01_03_m2_f2f_u4_1_1_010": 2, "f1_82_01_03_m2_f2f_u4_1_1_011": 4, "f1_82_01_03_m2_f2f_u4_1_1_012": 3, "f1_82_01_03_m2_f2f_u4_1_1_013": 3, "f1_82_01_03_m2_f2f_u4_1_2_007": 3, "f1_82_01_03_m2_f2f_u4_1_2_008": 3, "f1_82_01_03_m2_f2f_u4_1_2_009": 3, "f1_82_01_03_m2_f2f_u4_1_2_010": 2, "f1_82_01_03_m2_f2f_u4_1_2_011": 3, "f1_82_01_03_m2_f2f_u4_1_3_006": 3, "f1_82_01_03_m2_f2f_u4_1_3_007": 4, "f1_82_01_03_m2_f2f_u4_1_3_008": 3, "f1_82_01_03_m2_f2f_u4_1_3_009": 4, "f1_82_01_03_m2_f2f_u4_1_3_010": 4, "f1_82_01_03_m2_f2g_u5_1_1_005": 3, "f1_82_01_03_m2_f2g_u5_1_1_006": 3, "f1_82_01_03_m2_f2g_u5_1_1_007": 2, "f1_82_01_03_m2_f2g_u5_1_1_008": 3, "f1_82_01_03_m2_f2g_u5_1_1_009": 3, "f1_82_01_03_m2_f2g_u5_1_1_010": 4, "f1_82_01_03_m2_f2g_u5_1_2_006": 3, "f1_82_01_03_m2_f2g_u5_1_2_007": 3, "f1_82_01_03_m2_f2g_u5_1_2_008": 3, "f1_82_01_03_m2_f2g_u5_1_2_009": 4, "f1_82_01_03_m2_f2g_u5_1_2_010": 4, "f1_82_01_03_m2_f2g_u5_1_3_006": 3, "f1_82_01_03_m2_f2g_u5_1_3_008": 3, "f1_82_01_03_m2_f2h_u4_1_1_007": 3, "f1_82_01_03_m2_f2h_u4_1_1_008": 2, "f1_82_01_03_m2_f2h_u4_1_1_009": 3, "f1_82_01_03_m2_f2h_u4_1_1_010": 4, "f1_82_01_03_m2_f2h_u4_1_2_005": 4, "f1_82_01_03_m2_f2h_u4_1_2_007": 4, "f1_82_01_03_m2_f2h_u4_1_2_008": 3, "f1_82_01_03_m2_f2h_u4_1_2_009": 4, "f1_82_01_03_m2_f2h_u4_1_2_010": 4, "f1_82_01_03_m2_f2h_u4_1_3_005": 4, "f1_82_01_03_m2_f2h_u4_1_3_006": 4, "f1_82_01_03_m2_f2h_u4_1_3_007": 4, "f1_82_01_03_m2_f2i_u5_1_1_007": 3, "f1_82_01_03_m2_f2i_u5_1_1_008": 3, "f1_82_01_03_m2_f2i_u5_1_1_009": 2, "f1_82_01_03_m2_f2i_u5_1_1_010": 3, "f1_82_01_03_m2_f2i_u5_1_1_011": 4, "f1_82_01_03_m2_f2i_u5_1_2_005": 3, "f1_82_01_03_m2_f2i_u5_1_2_006": 2, "f1_82_01_03_m2_f2i_u5_1_2_008": 3, "f1_82_01_03_m2_f2i_u5_1_2_009": 3, "f1_82_01_03_m2_f2i_u5_1_3_005": 3, "f1_82_01_03_m2_f2i_u5_1_3_006": 3, "f1_82_01_03_m2_f2i_u5_1_3_008": 3, "f1_82_01_03_m2_f2i_u5_1_3_009": 4, "f1_82_01_03_m2_f2j_u4_1_1_006": 2, "f1_82_01_03_m2_f2j_u4_1_1_007": 3, "f1_82_01_03_m2_f2j_u4_1_1_008": 3, "f1_82_01_03_m2_f2j_u4_1_1_009": 4, "f1_82_01_03_m2_f2j_u4_1_2_006": 3, "f1_82_01_03_m2_f2j_u4_1_2_007": 3, "f1_82_01_03_m2_f2j_u4_1_2_008": 3, "f1_82_01_03_m2_f2j_u4_1_2_009": 2, "f1_82_01_03_m2_f2j_u4_1_2_010": 4, "f1_82_01_03_m2_f2j_u4_1_2_011": 3, "f1_82_01_03_m2_f2j_u4_1_3_004": 3, "f1_82_01_03_m2_f2j_u4_1_3_005": 3, "f1_82_01_03_m2_f2j_u4_1_3_006": 2, "f1_82_01_03_m2_f2j_u4_1_3_007": 4, "f1_82_01_03_m2_f2j_u4_1_3_009": 4};
const __F1_NAMES={"f1_82_01_03_m2_f2a_u4_1_1_008": "추가 변형 f1_82_01_03_m2_f2a_u4_1_1_008", "f1_82_01_03_m2_f2a_u4_1_1_009": "추가 변형 f1_82_01_03_m2_f2a_u4_1_1_009", "f1_82_01_03_m2_f2a_u4_1_1_010": "추가 변형 f1_82_01_03_m2_f2a_u4_1_1_010", "f1_82_01_03_m2_f2a_u4_1_2_007": "추가 변형 f1_82_01_03_m2_f2a_u4_1_2_007", "f1_82_01_03_m2_f2a_u4_1_2_009": "추가 변형 f1_82_01_03_m2_f2a_u4_1_2_009", "f1_82_01_03_m2_f2a_u4_1_3_007": "추가 변형 f1_82_01_03_m2_f2a_u4_1_3_007", "f1_82_01_03_m2_f2a_u4_1_3_008": "추가 변형 f1_82_01_03_m2_f2a_u4_1_3_008", "f1_82_01_03_m2_f2a_u4_1_3_009": "추가 변형 f1_82_01_03_m2_f2a_u4_1_3_009", "f1_82_01_03_m2_f2b_u4_1_1_006": "추가 변형 f1_82_01_03_m2_f2b_u4_1_1_006", "f1_82_01_03_m2_f2b_u4_1_1_007": "추가 변형 f1_82_01_03_m2_f2b_u4_1_1_007", "f1_82_01_03_m2_f2b_u4_1_1_008": "추가 변형 f1_82_01_03_m2_f2b_u4_1_1_008", "f1_82_01_03_m2_f2b_u4_1_1_009": "추가 변형 f1_82_01_03_m2_f2b_u4_1_1_009", "f1_82_01_03_m2_f2b_u4_1_1_010": "추가 변형 f1_82_01_03_m2_f2b_u4_1_1_010", "f1_82_01_03_m2_f2b_u4_1_2_006": "추가 변형 f1_82_01_03_m2_f2b_u4_1_2_006", "f1_82_01_03_m2_f2b_u4_1_2_007": "추가 변형 f1_82_01_03_m2_f2b_u4_1_2_007", "f1_82_01_03_m2_f2b_u4_1_2_008": "추가 변형 f1_82_01_03_m2_f2b_u4_1_2_008", "f1_82_01_03_m2_f2b_u4_1_2_009": "추가 변형 f1_82_01_03_m2_f2b_u4_1_2_009", "f1_82_01_03_m2_f2b_u4_1_3_009": "추가 변형 f1_82_01_03_m2_f2b_u4_1_3_009", "f1_82_01_03_m2_f2b_u4_1_3_010": "추가 변형 f1_82_01_03_m2_f2b_u4_1_3_010", "f1_82_01_03_m2_f2b_u4_1_3_011": "추가 변형 f1_82_01_03_m2_f2b_u4_1_3_011", "f1_82_01_03_m2_f2b_u4_1_3_012": "추가 변형 f1_82_01_03_m2_f2b_u4_1_3_012", "f1_82_01_03_m2_f2c_u6_1_1_006": "추가 변형 f1_82_01_03_m2_f2c_u6_1_1_006", "f1_82_01_03_m2_f2c_u6_1_1_007": "추가 변형 f1_82_01_03_m2_f2c_u6_1_1_007", "f1_82_01_03_m2_f2c_u6_1_1_008": "추가 변형 f1_82_01_03_m2_f2c_u6_1_1_008", "f1_82_01_03_m2_f2c_u6_1_1_009": "추가 변형 f1_82_01_03_m2_f2c_u6_1_1_009", "f1_82_01_03_m2_f2c_u6_1_1_010": "추가 변형 f1_82_01_03_m2_f2c_u6_1_1_010", "f1_82_01_03_m2_f2c_u6_1_2_006": "추가 변형 f1_82_01_03_m2_f2c_u6_1_2_006", "f1_82_01_03_m2_f2c_u6_1_2_008": "추가 변형 f1_82_01_03_m2_f2c_u6_1_2_008", "f1_82_01_03_m2_f2c_u6_1_2_009": "추가 변형 f1_82_01_03_m2_f2c_u6_1_2_009", "f1_82_01_03_m2_f2c_u6_1_2_010": "추가 변형 f1_82_01_03_m2_f2c_u6_1_2_010", "f1_82_01_03_m2_f2c_u6_1_3_006": "추가 변형 f1_82_01_03_m2_f2c_u6_1_3_006", "f1_82_01_03_m2_f2c_u6_1_3_007": "추가 변형 f1_82_01_03_m2_f2c_u6_1_3_007", "f1_82_01_03_m2_f2c_u6_1_3_008": "추가 변형 f1_82_01_03_m2_f2c_u6_1_3_008", "f1_82_01_03_m2_f2d_u4_1_1_006": "추가 변형 f1_82_01_03_m2_f2d_u4_1_1_006", "f1_82_01_03_m2_f2d_u4_1_1_007": "추가 변형 f1_82_01_03_m2_f2d_u4_1_1_007", "f1_82_01_03_m2_f2d_u4_1_1_008": "추가 변형 f1_82_01_03_m2_f2d_u4_1_1_008", "f1_82_01_03_m2_f2d_u4_1_1_009": "추가 변형 f1_82_01_03_m2_f2d_u4_1_1_009", "f1_82_01_03_m2_f2d_u4_1_1_010": "추가 변형 f1_82_01_03_m2_f2d_u4_1_1_010", "f1_82_01_03_m2_f2d_u4_1_2_006": "추가 변형 f1_82_01_03_m2_f2d_u4_1_2_006", "f1_82_01_03_m2_f2d_u4_1_2_007": "추가 변형 f1_82_01_03_m2_f2d_u4_1_2_007", "f1_82_01_03_m2_f2d_u4_1_2_008": "추가 변형 f1_82_01_03_m2_f2d_u4_1_2_008", "f1_82_01_03_m2_f2d_u4_1_2_009": "추가 변형 f1_82_01_03_m2_f2d_u4_1_2_009", "f1_82_01_03_m2_f2d_u4_1_2_010": "추가 변형 f1_82_01_03_m2_f2d_u4_1_2_010", "f1_82_01_03_m2_f2d_u4_1_3_007": "추가 변형 f1_82_01_03_m2_f2d_u4_1_3_007", "f1_82_01_03_m2_f2d_u4_1_3_008": "추가 변형 f1_82_01_03_m2_f2d_u4_1_3_008", "f1_82_01_03_m2_f2d_u4_1_3_009": "추가 변형 f1_82_01_03_m2_f2d_u4_1_3_009", "f1_82_01_03_m2_f2d_u4_1_3_010": "추가 변형 f1_82_01_03_m2_f2d_u4_1_3_010", "f1_82_01_03_m2_f2e_u4_1_1_006": "추가 변형 f1_82_01_03_m2_f2e_u4_1_1_006", "f1_82_01_03_m2_f2e_u4_1_1_007": "추가 변형 f1_82_01_03_m2_f2e_u4_1_1_007", "f1_82_01_03_m2_f2e_u4_1_1_008": "추가 변형 f1_82_01_03_m2_f2e_u4_1_1_008", "f1_82_01_03_m2_f2e_u4_1_2_007": "추가 변형 f1_82_01_03_m2_f2e_u4_1_2_007", "f1_82_01_03_m2_f2e_u4_1_3_006": "추가 변형 f1_82_01_03_m2_f2e_u4_1_3_006", "f1_82_01_03_m2_f2e_u4_1_3_007": "추가 변형 f1_82_01_03_m2_f2e_u4_1_3_007", "f1_82_01_03_m2_f2e_u4_1_3_008": "추가 변형 f1_82_01_03_m2_f2e_u4_1_3_008", "f1_82_01_03_m2_f2f_u4_1_1_008": "추가 변형 f1_82_01_03_m2_f2f_u4_1_1_008", "f1_82_01_03_m2_f2f_u4_1_1_009": "추가 변형 f1_82_01_03_m2_f2f_u4_1_1_009", "f1_82_01_03_m2_f2f_u4_1_1_010": "추가 변형 f1_82_01_03_m2_f2f_u4_1_1_010", "f1_82_01_03_m2_f2f_u4_1_1_011": "추가 변형 f1_82_01_03_m2_f2f_u4_1_1_011", "f1_82_01_03_m2_f2f_u4_1_1_012": "추가 변형 f1_82_01_03_m2_f2f_u4_1_1_012", "f1_82_01_03_m2_f2f_u4_1_1_013": "추가 변형 f1_82_01_03_m2_f2f_u4_1_1_013", "f1_82_01_03_m2_f2f_u4_1_2_007": "추가 변형 f1_82_01_03_m2_f2f_u4_1_2_007", "f1_82_01_03_m2_f2f_u4_1_2_008": "추가 변형 f1_82_01_03_m2_f2f_u4_1_2_008", "f1_82_01_03_m2_f2f_u4_1_2_009": "추가 변형 f1_82_01_03_m2_f2f_u4_1_2_009", "f1_82_01_03_m2_f2f_u4_1_2_010": "추가 변형 f1_82_01_03_m2_f2f_u4_1_2_010", "f1_82_01_03_m2_f2f_u4_1_2_011": "추가 변형 f1_82_01_03_m2_f2f_u4_1_2_011", "f1_82_01_03_m2_f2f_u4_1_3_006": "추가 변형 f1_82_01_03_m2_f2f_u4_1_3_006", "f1_82_01_03_m2_f2f_u4_1_3_007": "추가 변형 f1_82_01_03_m2_f2f_u4_1_3_007", "f1_82_01_03_m2_f2f_u4_1_3_008": "추가 변형 f1_82_01_03_m2_f2f_u4_1_3_008", "f1_82_01_03_m2_f2f_u4_1_3_009": "추가 변형 f1_82_01_03_m2_f2f_u4_1_3_009", "f1_82_01_03_m2_f2f_u4_1_3_010": "추가 변형 f1_82_01_03_m2_f2f_u4_1_3_010", "f1_82_01_03_m2_f2g_u5_1_1_005": "추가 변형 f1_82_01_03_m2_f2g_u5_1_1_005", "f1_82_01_03_m2_f2g_u5_1_1_006": "추가 변형 f1_82_01_03_m2_f2g_u5_1_1_006", "f1_82_01_03_m2_f2g_u5_1_1_007": "추가 변형 f1_82_01_03_m2_f2g_u5_1_1_007", "f1_82_01_03_m2_f2g_u5_1_1_008": "추가 변형 f1_82_01_03_m2_f2g_u5_1_1_008", "f1_82_01_03_m2_f2g_u5_1_1_009": "추가 변형 f1_82_01_03_m2_f2g_u5_1_1_009", "f1_82_01_03_m2_f2g_u5_1_1_010": "추가 변형 f1_82_01_03_m2_f2g_u5_1_1_010", "f1_82_01_03_m2_f2g_u5_1_2_006": "추가 변형 f1_82_01_03_m2_f2g_u5_1_2_006", "f1_82_01_03_m2_f2g_u5_1_2_007": "추가 변형 f1_82_01_03_m2_f2g_u5_1_2_007", "f1_82_01_03_m2_f2g_u5_1_2_008": "추가 변형 f1_82_01_03_m2_f2g_u5_1_2_008", "f1_82_01_03_m2_f2g_u5_1_2_009": "추가 변형 f1_82_01_03_m2_f2g_u5_1_2_009", "f1_82_01_03_m2_f2g_u5_1_2_010": "추가 변형 f1_82_01_03_m2_f2g_u5_1_2_010", "f1_82_01_03_m2_f2g_u5_1_3_006": "추가 변형 f1_82_01_03_m2_f2g_u5_1_3_006", "f1_82_01_03_m2_f2g_u5_1_3_008": "추가 변형 f1_82_01_03_m2_f2g_u5_1_3_008", "f1_82_01_03_m2_f2h_u4_1_1_007": "추가 변형 f1_82_01_03_m2_f2h_u4_1_1_007", "f1_82_01_03_m2_f2h_u4_1_1_008": "추가 변형 f1_82_01_03_m2_f2h_u4_1_1_008", "f1_82_01_03_m2_f2h_u4_1_1_009": "추가 변형 f1_82_01_03_m2_f2h_u4_1_1_009", "f1_82_01_03_m2_f2h_u4_1_1_010": "추가 변형 f1_82_01_03_m2_f2h_u4_1_1_010", "f1_82_01_03_m2_f2h_u4_1_2_005": "추가 변형 f1_82_01_03_m2_f2h_u4_1_2_005", "f1_82_01_03_m2_f2h_u4_1_2_007": "추가 변형 f1_82_01_03_m2_f2h_u4_1_2_007", "f1_82_01_03_m2_f2h_u4_1_2_008": "추가 변형 f1_82_01_03_m2_f2h_u4_1_2_008", "f1_82_01_03_m2_f2h_u4_1_2_009": "추가 변형 f1_82_01_03_m2_f2h_u4_1_2_009", "f1_82_01_03_m2_f2h_u4_1_2_010": "추가 변형 f1_82_01_03_m2_f2h_u4_1_2_010", "f1_82_01_03_m2_f2h_u4_1_3_005": "추가 변형 f1_82_01_03_m2_f2h_u4_1_3_005", "f1_82_01_03_m2_f2h_u4_1_3_006": "추가 변형 f1_82_01_03_m2_f2h_u4_1_3_006", "f1_82_01_03_m2_f2h_u4_1_3_007": "추가 변형 f1_82_01_03_m2_f2h_u4_1_3_007", "f1_82_01_03_m2_f2i_u5_1_1_007": "추가 변형 f1_82_01_03_m2_f2i_u5_1_1_007", "f1_82_01_03_m2_f2i_u5_1_1_008": "추가 변형 f1_82_01_03_m2_f2i_u5_1_1_008", "f1_82_01_03_m2_f2i_u5_1_1_009": "추가 변형 f1_82_01_03_m2_f2i_u5_1_1_009", "f1_82_01_03_m2_f2i_u5_1_1_010": "추가 변형 f1_82_01_03_m2_f2i_u5_1_1_010", "f1_82_01_03_m2_f2i_u5_1_1_011": "추가 변형 f1_82_01_03_m2_f2i_u5_1_1_011", "f1_82_01_03_m2_f2i_u5_1_2_005": "추가 변형 f1_82_01_03_m2_f2i_u5_1_2_005", "f1_82_01_03_m2_f2i_u5_1_2_006": "추가 변형 f1_82_01_03_m2_f2i_u5_1_2_006", "f1_82_01_03_m2_f2i_u5_1_2_008": "추가 변형 f1_82_01_03_m2_f2i_u5_1_2_008", "f1_82_01_03_m2_f2i_u5_1_2_009": "추가 변형 f1_82_01_03_m2_f2i_u5_1_2_009", "f1_82_01_03_m2_f2i_u5_1_3_005": "추가 변형 f1_82_01_03_m2_f2i_u5_1_3_005", "f1_82_01_03_m2_f2i_u5_1_3_006": "추가 변형 f1_82_01_03_m2_f2i_u5_1_3_006", "f1_82_01_03_m2_f2i_u5_1_3_008": "추가 변형 f1_82_01_03_m2_f2i_u5_1_3_008", "f1_82_01_03_m2_f2i_u5_1_3_009": "추가 변형 f1_82_01_03_m2_f2i_u5_1_3_009", "f1_82_01_03_m2_f2j_u4_1_1_006": "추가 변형 f1_82_01_03_m2_f2j_u4_1_1_006", "f1_82_01_03_m2_f2j_u4_1_1_007": "추가 변형 f1_82_01_03_m2_f2j_u4_1_1_007", "f1_82_01_03_m2_f2j_u4_1_1_008": "추가 변형 f1_82_01_03_m2_f2j_u4_1_1_008", "f1_82_01_03_m2_f2j_u4_1_1_009": "추가 변형 f1_82_01_03_m2_f2j_u4_1_1_009", "f1_82_01_03_m2_f2j_u4_1_2_006": "추가 변형 f1_82_01_03_m2_f2j_u4_1_2_006", "f1_82_01_03_m2_f2j_u4_1_2_007": "추가 변형 f1_82_01_03_m2_f2j_u4_1_2_007", "f1_82_01_03_m2_f2j_u4_1_2_008": "추가 변형 f1_82_01_03_m2_f2j_u4_1_2_008", "f1_82_01_03_m2_f2j_u4_1_2_009": "추가 변형 f1_82_01_03_m2_f2j_u4_1_2_009", "f1_82_01_03_m2_f2j_u4_1_2_010": "추가 변형 f1_82_01_03_m2_f2j_u4_1_2_010", "f1_82_01_03_m2_f2j_u4_1_2_011": "추가 변형 f1_82_01_03_m2_f2j_u4_1_2_011", "f1_82_01_03_m2_f2j_u4_1_3_004": "추가 변형 f1_82_01_03_m2_f2j_u4_1_3_004", "f1_82_01_03_m2_f2j_u4_1_3_005": "추가 변형 f1_82_01_03_m2_f2j_u4_1_3_005", "f1_82_01_03_m2_f2j_u4_1_3_006": "추가 변형 f1_82_01_03_m2_f2j_u4_1_3_006", "f1_82_01_03_m2_f2j_u4_1_3_007": "추가 변형 f1_82_01_03_m2_f2j_u4_1_3_007", "f1_82_01_03_m2_f2j_u4_1_3_009": "추가 변형 f1_82_01_03_m2_f2j_u4_1_3_009"};
const __F1_IDS=["f1_82_01_03_m2_f2a_u4_1_1_008", "f1_82_01_03_m2_f2a_u4_1_1_009", "f1_82_01_03_m2_f2a_u4_1_1_010", "f1_82_01_03_m2_f2a_u4_1_2_007", "f1_82_01_03_m2_f2a_u4_1_2_009", "f1_82_01_03_m2_f2a_u4_1_3_007", "f1_82_01_03_m2_f2a_u4_1_3_008", "f1_82_01_03_m2_f2a_u4_1_3_009", "f1_82_01_03_m2_f2b_u4_1_1_006", "f1_82_01_03_m2_f2b_u4_1_1_007", "f1_82_01_03_m2_f2b_u4_1_1_008", "f1_82_01_03_m2_f2b_u4_1_1_009", "f1_82_01_03_m2_f2b_u4_1_1_010", "f1_82_01_03_m2_f2b_u4_1_2_006", "f1_82_01_03_m2_f2b_u4_1_2_007", "f1_82_01_03_m2_f2b_u4_1_2_008", "f1_82_01_03_m2_f2b_u4_1_2_009", "f1_82_01_03_m2_f2b_u4_1_3_009", "f1_82_01_03_m2_f2b_u4_1_3_010", "f1_82_01_03_m2_f2b_u4_1_3_011", "f1_82_01_03_m2_f2b_u4_1_3_012", "f1_82_01_03_m2_f2c_u6_1_1_006", "f1_82_01_03_m2_f2c_u6_1_1_007", "f1_82_01_03_m2_f2c_u6_1_1_008", "f1_82_01_03_m2_f2c_u6_1_1_009", "f1_82_01_03_m2_f2c_u6_1_1_010", "f1_82_01_03_m2_f2c_u6_1_2_006", "f1_82_01_03_m2_f2c_u6_1_2_008", "f1_82_01_03_m2_f2c_u6_1_2_009", "f1_82_01_03_m2_f2c_u6_1_2_010", "f1_82_01_03_m2_f2c_u6_1_3_006", "f1_82_01_03_m2_f2c_u6_1_3_007", "f1_82_01_03_m2_f2c_u6_1_3_008", "f1_82_01_03_m2_f2d_u4_1_1_006", "f1_82_01_03_m2_f2d_u4_1_1_007", "f1_82_01_03_m2_f2d_u4_1_1_008", "f1_82_01_03_m2_f2d_u4_1_1_009", "f1_82_01_03_m2_f2d_u4_1_1_010", "f1_82_01_03_m2_f2d_u4_1_2_006", "f1_82_01_03_m2_f2d_u4_1_2_007", "f1_82_01_03_m2_f2d_u4_1_2_008", "f1_82_01_03_m2_f2d_u4_1_2_009", "f1_82_01_03_m2_f2d_u4_1_2_010", "f1_82_01_03_m2_f2d_u4_1_3_007", "f1_82_01_03_m2_f2d_u4_1_3_008", "f1_82_01_03_m2_f2d_u4_1_3_009", "f1_82_01_03_m2_f2d_u4_1_3_010", "f1_82_01_03_m2_f2e_u4_1_1_006", "f1_82_01_03_m2_f2e_u4_1_1_007", "f1_82_01_03_m2_f2e_u4_1_1_008", "f1_82_01_03_m2_f2e_u4_1_2_007", "f1_82_01_03_m2_f2e_u4_1_3_006", "f1_82_01_03_m2_f2e_u4_1_3_007", "f1_82_01_03_m2_f2e_u4_1_3_008", "f1_82_01_03_m2_f2f_u4_1_1_008", "f1_82_01_03_m2_f2f_u4_1_1_009", "f1_82_01_03_m2_f2f_u4_1_1_010", "f1_82_01_03_m2_f2f_u4_1_1_011", "f1_82_01_03_m2_f2f_u4_1_1_012", "f1_82_01_03_m2_f2f_u4_1_1_013", "f1_82_01_03_m2_f2f_u4_1_2_007", "f1_82_01_03_m2_f2f_u4_1_2_008", "f1_82_01_03_m2_f2f_u4_1_2_009", "f1_82_01_03_m2_f2f_u4_1_2_010", "f1_82_01_03_m2_f2f_u4_1_2_011", "f1_82_01_03_m2_f2f_u4_1_3_006", "f1_82_01_03_m2_f2f_u4_1_3_007", "f1_82_01_03_m2_f2f_u4_1_3_008", "f1_82_01_03_m2_f2f_u4_1_3_009", "f1_82_01_03_m2_f2f_u4_1_3_010", "f1_82_01_03_m2_f2g_u5_1_1_005", "f1_82_01_03_m2_f2g_u5_1_1_006", "f1_82_01_03_m2_f2g_u5_1_1_007", "f1_82_01_03_m2_f2g_u5_1_1_008", "f1_82_01_03_m2_f2g_u5_1_1_009", "f1_82_01_03_m2_f2g_u5_1_1_010", "f1_82_01_03_m2_f2g_u5_1_2_006", "f1_82_01_03_m2_f2g_u5_1_2_007", "f1_82_01_03_m2_f2g_u5_1_2_008", "f1_82_01_03_m2_f2g_u5_1_2_009", "f1_82_01_03_m2_f2g_u5_1_2_010", "f1_82_01_03_m2_f2g_u5_1_3_006", "f1_82_01_03_m2_f2g_u5_1_3_008", "f1_82_01_03_m2_f2h_u4_1_1_007", "f1_82_01_03_m2_f2h_u4_1_1_008", "f1_82_01_03_m2_f2h_u4_1_1_009", "f1_82_01_03_m2_f2h_u4_1_1_010", "f1_82_01_03_m2_f2h_u4_1_2_005", "f1_82_01_03_m2_f2h_u4_1_2_007", "f1_82_01_03_m2_f2h_u4_1_2_008", "f1_82_01_03_m2_f2h_u4_1_2_009", "f1_82_01_03_m2_f2h_u4_1_2_010", "f1_82_01_03_m2_f2h_u4_1_3_005", "f1_82_01_03_m2_f2h_u4_1_3_006", "f1_82_01_03_m2_f2h_u4_1_3_007", "f1_82_01_03_m2_f2i_u5_1_1_007", "f1_82_01_03_m2_f2i_u5_1_1_008", "f1_82_01_03_m2_f2i_u5_1_1_009", "f1_82_01_03_m2_f2i_u5_1_1_010", "f1_82_01_03_m2_f2i_u5_1_1_011", "f1_82_01_03_m2_f2i_u5_1_2_005", "f1_82_01_03_m2_f2i_u5_1_2_006", "f1_82_01_03_m2_f2i_u5_1_2_008", "f1_82_01_03_m2_f2i_u5_1_2_009", "f1_82_01_03_m2_f2i_u5_1_3_005", "f1_82_01_03_m2_f2i_u5_1_3_006", "f1_82_01_03_m2_f2i_u5_1_3_008", "f1_82_01_03_m2_f2i_u5_1_3_009", "f1_82_01_03_m2_f2j_u4_1_1_006", "f1_82_01_03_m2_f2j_u4_1_1_007", "f1_82_01_03_m2_f2j_u4_1_1_008", "f1_82_01_03_m2_f2j_u4_1_1_009", "f1_82_01_03_m2_f2j_u4_1_2_006", "f1_82_01_03_m2_f2j_u4_1_2_007", "f1_82_01_03_m2_f2j_u4_1_2_008", "f1_82_01_03_m2_f2j_u4_1_2_009", "f1_82_01_03_m2_f2j_u4_1_2_010", "f1_82_01_03_m2_f2j_u4_1_2_011", "f1_82_01_03_m2_f2j_u4_1_3_004", "f1_82_01_03_m2_f2j_u4_1_3_005", "f1_82_01_03_m2_f2j_u4_1_3_006", "f1_82_01_03_m2_f2j_u4_1_3_007", "f1_82_01_03_m2_f2j_u4_1_3_009"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m2_triangle",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();

})(R,H);
})(REGISTER,H);
