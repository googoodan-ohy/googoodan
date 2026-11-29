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
            A: { type: 'origin', x: 6.22, y: 6.50 }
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

