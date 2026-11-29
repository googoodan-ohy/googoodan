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
  ;
  T.push({
    id: 'circle01',
    gen(R) {
      const mode = R.int(0, 2);
      const ptsList = [['A', 'B', 'C', 'D'], ['P', 'Q', 'R', 'S'], ['A', 'B', 'P', 'Q'], ['C', 'D', 'E', 'F'], ['M', 'N', 'P', 'Q']];
      const [A, B, C, D] = R.pick(ptsList);
      if (mode === 0) {
        const rot = R.pick([-15, -5, 0, 10, 20]);
        const aA = -135 + rot, aB = -25 + rot, aC = 180 + rot, aD = 0 + rot;
        const askIdx = R.int(0, 2);
        const figure = {
          tool: 'drawCircleFigure',
          input: {
            radius: 68,
            pointsOnCircle: [
              { name: A, angle: aA },
              { name: B, angle: aB },
              { name: C, angle: aC },
              { name: D, angle: aD }
            ],
            chords: [
              { from: A, to: B, label: askIdx === 1 ? '㉠' : '' },
              { from: C, to: D, label: askIdx === 2 ? '㉠' : '' }
            ],
            arcDimensions: askIdx === 0 ? [{ from: A, to: B, label: '㉠', offset: 12 }] : [],
            labels: [A, B, C, D, 'O']
          }
        };
        const items = [
          {
            q: `다음 그림의 원 $\\mathrm{O}$에서 원 위의 두 점 $\\mathrm{${A}}$, $\\mathrm{${B}}$를 양 끝 점으로 하는 원의 일부분 ㉠을 무엇이라 하는지 고르세요.`,
            ans: `호 $\\mathrm{${A}${B}}$`,
            wrongs: [`현 $\\mathrm{${A}${B}}$`, `지름 $\\mathrm{${C}${D}}$`, `부채꼴 $\\mathrm{O${A}${B}}$`, `활꼴`],
            sol: `원 위의 두 점 $\\mathrm{${A}}$, $\\mathrm{${B}}$를 양 끝 점으로 하는 원의 일부분을 호 $\\mathrm{${A}${B}}$라 한다.`
          },
          {
            q: `다음 그림의 원 $\\mathrm{O}$에서 원 위의 두 점 $\\mathrm{${A}}$, $\\mathrm{${B}}$를 이은 선분 ㉠을 무엇이라 하는지 고르세요.`,
            ans: `현 $\\mathrm{${A}${B}}$`,
            wrongs: [`호 $\\mathrm{${A}${B}}$`, `반지름 $\\mathrm{O${A}}$`, `부채꼴 $\\mathrm{O${A}${B}}$`, `활꼴`],
            sol: `원 위의 두 점 $\\mathrm{${A}}$, $\\mathrm{${B}}$를 이은 선분을 현 $\\mathrm{${A}${B}}$라 한다.`
          },
          {
            q: `다음 그림의 원 $\\mathrm{O}$에서 원의 중심 $\\mathrm{O}$를 지나는 현 $\\mathrm{${C}${D}}$(㉠)를 무엇이라 하는지 고르세요.`,
            ans: '지름',
            wrongs: ['반지름', '호', '부채꼴', '활꼴'],
            sol: `원의 중심 $\\mathrm{O}$를 지나는 현 $\\mathrm{${C}${D}}$는 그 원의 지름이다.`
          }
        ][askIdx];
        const ch = H.choices(R, items.ans, items.wrongs);
        return { question: items.q, figure, choices: ch.choices, answer: ch.answer, solution: items.sol };
      }
      if (mode === 1) {
        const sub = R.int(0, 1);
        const rot = R.pick([-20, -10, 0, 15, 25]);
        if (sub === 0) {
          const aA = -150 + rot, aB = -30 + rot;
          const figure = {
            tool: 'drawCircleFigure',
            input: {
              radius: 68,
              pointsOnCircle: [{ name: A, angle: aA }, { name: B, angle: aB }],
              radii: [A, B],
              sectors: [{ from: A, to: B, shade: 'gray' }],
              labels: [A, B, 'O']
            }
          };
          const ans = `부채꼴 $\\mathrm{${A}O${B}}$`;
          const wrongs = ['활꼴', `현 $\\mathrm{${A}${B}}$`, `호 $\\mathrm{${A}${B}}$`, '할선'];
          const ch = H.choices(R, ans, wrongs);
          return {
            question: `다음 그림의 원 $\\mathrm{O}$에서 두 반지름 $\\mathrm{O${A}}$, $\\mathrm{O${B}}$와 호 $\\mathrm{${A}${B}}$로 이루어진 색칠한 도형의 이름을 고르세요.`,
            figure,
            choices: ch.choices,
            answer: ch.answer,
            solution: `원의 두 반지름 $\\mathrm{O${A}}$, $\\mathrm{O${B}}$와 호 $\\mathrm{${A}${B}}$로 이루어진 도형은 부채꼴 $\\mathrm{${A}O${B}}$이다.`
          };
        } else {
          const aA = -140 + rot, aB = -20 + rot;
          const figure = {
            tool: 'drawCircleFigure',
            input: {
              radius: 68,
              pointsOnCircle: [{ name: A, angle: aA }, { name: B, angle: aB }],
              chords: [{ from: A, to: B, label: '현' }],
              arcDimensions: [{ from: A, to: B, label: '호', offset: 12 }],
              labels: [A, B, 'O']
            }
          };
          const ans = '활꼴';
          const wrongs = [`부채꼴 $\\mathrm{${A}O${B}}$`, `삼각형 $\\mathrm{O${A}${B}}$`, '중심각', '할선'];
          const ch = H.choices(R, ans, wrongs);
          return {
            question: `다음 그림의 원 $\\mathrm{O}$에서 현 $\\mathrm{${A}${B}}$와 호 $\\mathrm{${A}${B}}$로 이루어진 도형의 이름을 고르세요.`,
            figure,
            choices: ch.choices,
            answer: ch.answer,
            solution: `현과 호로 이루어진 도형은 활꼴이다.`
          };
        }
      }
      const rot = R.pick([-15, 0, 15, 30]);
      const aA = -60 + rot, aB = 0 + rot, aC = 120 + rot, aD = -140 + rot;
      const askType = R.int(0, 1);
      const figure = {
        tool: 'drawCircleFigure',
        input: {
          radius: 68,
          pointsOnCircle: [
            { name: A, angle: aA },
            { name: B, angle: aB },
            { name: C, angle: aC },
            { name: D, angle: aD }
          ],
          radii: [A, B],
          chords: [{ from: C, to: D }],
          angles: [{ vertex: 'O', from: A, to: B, label: askType === 0 ? '㉠' : '', radius: 18, labelDistance: 30 }],
          arcDimensions: askType === 1 ? [{ from: A, to: B, label: '㉠', offset: 12 }] : [],
          labels: [A, B, C, D, 'O']
        }
      };
      if (askType === 0) {
        const ans = '중심각';
        const wrongs = ['외각', '맞꼭지각', '엇각', '동위각'];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `다음 그림의 원 $\\mathrm{O}$에서 두 반지름 $\\mathrm{O${A}}$, $\\mathrm{O${B}}$가 이루는 각 $\\angle\\mathrm{${A}O${B}}$(㉠)를 호 $\\mathrm{${A}${B}}$에 대한 무엇이라 하는지 고르세요.`,
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: `부채꼴 $\\mathrm{${A}O${B}}$에서 두 반지름 $\\mathrm{O${A}}$, $\\mathrm{O${B}}$가 이루는 $\\angle\\mathrm{${A}O${B}}$를 호 $\\mathrm{${A}${B}}$에 대한 중심각이라 한다.`
        };
      } else {
        const ans = `호 $\\mathrm{${A}${B}}$`;
        const wrongs = [`현 $\\mathrm{${A}${B}}$`, `현 $\\mathrm{${C}${D}}$`, `반지름 $\\mathrm{O${A}}$`, `반지름 $\\mathrm{O${B}}$`];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `다음 그림의 원 $\\mathrm{O}$에서 중심각 $\\angle\\mathrm{${A}O${B}}$에 대한 호(㉠)를 고르세요.`,
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\angle\\mathrm{${A}O${B}}$를 중심각으로 하는 호는 호 $\\mathrm{${A}${B}}$이다.`
        };
      }
    }
  });
  T.push({
    id: 'circle02',
    gen(R) {
      const truePool = [
        '한 원에서 길이가 가장 긴 현은 지름이다.',
        '원과 두 점에서 만나는 직선은 할선이다.',
        '한 원 위의 두 점 $\\mathrm{A}$, $\\mathrm{B}$에 대하여 호 $\\mathrm{AB}$와 현 $\\mathrm{AB}$에 대한 중심각의 크기는 같다.',
        '중심각의 크기가 $180^\\circ$인 부채꼴은 반원이다.',
        '한 원에서 부채꼴과 활꼴이 같을 때, 그 중심각의 크기는 $180^\\circ$이다.',
        '부채꼴은 원의 두 반지름과 호로 이루어진 도형이다.',
        '활꼴은 현과 호로 이루어진 도형이다.',
        '원의 중심을 지나는 현은 그 원의 지름이다.',
        '한 원에서 모든 지름의 길이는 반지름의 길이의 $2$배이다.',
        '중심각의 크기가 $180^\\circ$인 활꼴은 반원이다.'
      ];
      const falsePool = [
        { s: '부채꼴은 현과 호로 이루어진 도형이다.', r: '부채꼴은 두 반지름과 호로 이루어진 도형이고, 현과 호로 이루어진 도형은 활꼴이다.' },
        { s: '활꼴은 두 반지름과 호로 이루어진 도형이다.', r: '활꼴은 현과 호로 이루어진 도형이고, 두 반지름과 호로 이루어진 도형은 부채꼴이다.' },
        { s: '한 원에서 부채꼴과 활꼴이 같을 때, 중심각의 크기는 $90^\\circ$이다.', r: '한 원에서 부채꼴과 활꼴이 같을 때는 반원일 때이므로 중심각의 크기는 $180^\\circ$이다.' },
        { s: '한 원에서 길이가 가장 긴 현은 반지름이다.', r: '한 원에서 길이가 가장 긴 현은 원의 중심을 지나는 지름이다.' },
        { s: '중심각의 크기가 $90^\\circ$인 부채꼴은 반원이다.', r: '반원은 중심각의 크기가 $180^\\circ$인 부채꼴이다.' },
        { s: '원과 한 점에서 만나는 직선은 할선이다.', r: '할선은 원과 두 점에서 만나는 직선이다.' },
        { s: '한 원 위의 두 점 $\\mathrm{A}$, $\\mathrm{B}$를 이은 선분을 호 $\\mathrm{AB}$라 한다.', r: '원 위의 두 점을 이은 선분은 현 $\\mathrm{AB}$이다.' },
        { s: '원 위의 두 점을 양 끝 점으로 하는 원의 일부분을 현이라 한다.', r: '원 위의 두 점을 양 끝 점으로 하는 원의 일부분은 호이다.' },
        { s: '한 원에서 부채꼴과 활꼴이 같을 때, 현은 반지름이 된다.', r: '부채꼴과 활꼴이 같을 때는 반원이므로 현은 지름이 된다.' },
        { s: '중심각의 크기가 $360^\\circ$인 부채꼴은 반원이다.', r: '중심각의 크기가 $180^\\circ$인 부채꼴이 반원이다.' }
      ];
      const askTrue = R.int(0, 1) === 0;
      if (askTrue) {
        const correct = R.pick(truePool);
        const wrongsObjs = R.sample(falsePool, 4);
        const ch = H.choices(R, correct, wrongsObjs.map(x => x.s));
        return {
          question: '원과 부채꼴에 대한 설명으로 옳은 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: `${correct} 나머지는 옳지 않은 설명이다.`
        };
      } else {
        const wrongObj = R.pick(falsePool);
        const trues = R.sample(truePool, 4);
        const ch = H.choices(R, wrongObj.s, trues);
        return {
          question: '원과 부채꼴에 대한 설명으로 옳지 않은 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: wrongObj.r
        };
      }
    }
  });
  ;
  ;
  T.push({
    id: 'circle05',
    gen(R) {
      const ratiosPool = [
        [2, 3, 4], [2, 4, 3], [3, 4, 5], [1, 2, 3], [3, 5, 4],
        [4, 5, 6], [2, 3, 5], [3, 4, 3], [5, 1, 3], [5, 3, 4],
        [4, 5, 9], [3, 7, 8], [5, 6, 7], [7, 8, 9], [8, 9, 13],
        [11, 2, 3], [3, 5, 10], [4, 7, 9], [2, 5, 5], [1, 3, 5]
      ];
      const [r1, r2, r3] = R.pick(ratiosPool);
      const sum = r1 + r2 + r3;
      const ang1 = 360 * r1 / sum;
      const ang2 = 360 * r2 / sum;
      const ang3 = 360 * r3 / sum;
      const askIdx = R.int(0, 2);
      const rot = R.pick([-130, -110, -90, -70]);
      const aA = rot;
      const aB = rot + ang1;
      const aC = aB + ang2;
      const useP = R.int(0, 3) === 0;
      const pAngle = aA + Math.round(ang1 / 2);
      const pts = [
        { name: 'A', angle: aA },
        { name: 'B', angle: aB },
        { name: 'C', angle: aC }
      ];
      if (useP) pts.push({ name: 'P', angle: pAngle });
      const targetFrom = ['A', 'B', 'C'][askIdx];
      const targetTo = ['B', 'C', 'A'][askIdx];
      const targetAngle = [ang1, ang2, ang3][askIdx];
      const targetRatio = [r1, r2, r3][askIdx];
      const targetName = ['\\angle\\mathrm{AOB}', '\\angle\\mathrm{BOC}', '\\angle\\mathrm{COA}'][askIdx];
      const targetArc = [useP ? '호 $\\mathrm{APB}$' : '호 $\\mathrm{AB}$', '호 $\\mathrm{BC}$', '호 $\\mathrm{CA}$'][askIdx];
      const figure = {
        tool: 'drawCircleFigure',
        input: {
          radius: 68,
          pointsOnCircle: pts,
          radii: ['A', 'B', 'C'],
          angles: [
            { vertex: 'O', from: targetFrom, to: targetTo, radius: 18, reflex: targetAngle > 180 }
          ],
          labels: useP ? ['A', 'B', 'C', 'P', 'O'] : ['A', 'B', 'C', 'O']
        }
      };
      const arc1Tex = useP ? '\\text{호 }\\mathrm{APB}' : '\\text{호 }\\mathrm{AB}';
      const askStyle = R.int(0, 1);
      const askPhrase = askStyle === 0
        ? `$${targetName}$의 크기를 구하세요.`
        : `${targetArc}에 대한 중심각의 크기를 구하세요.`;
      const note = ang1 > 180 && !useP ? ' (단, 호 $\\mathrm{AB}$는 중심각이 큰 쪽의 호입니다.)' : '';
      return {
        question: `다음 그림의 원 $\\mathrm{O}$에서 ${useP ? '호 $\\mathrm{APB}$' : '호 $\\mathrm{AB}$'} $:$ 호 $\\mathrm{BC} :$ 호 $\\mathrm{CA} = ${r1} : ${r2} : ${r3}$일 때, ${askPhrase}${note}`,
        figure,
        answer: targetAngle,
        solution: `부채꼴의 중심각의 크기는 호의 길이에 정비례하므로 구하는 중심각의 크기는 $360^\\circ \\times \\frac{${targetRatio}}{${r1}+${r2}+${r3}} = 360^\\circ \\times \\frac{${targetRatio}}{${sum}} = ${targetAngle}^\\circ$이다.`
      };
    }
  });
  ;
  ;
  ;
  T.push({
    id: 'circle09',
    gen(R) {
      const askAngle = R.int(0, 2) === 0;
      const baseAngle = R.pick([20, 25, 30, 35, 40, 45, 48, 50, 60]);
      const mult = R.pick([1, 2, 3, 4]);
      const ang1 = baseAngle;
      const ang2 = baseAngle * mult;
      if (ang1 + ang2 >= 300) return this.gen(R);
      const area1 = R.int(4, 24);
      const area2 = area1 * mult;
      const swap = R.int(0, 1) === 1;
      const aA = swap ? ang2 : ang1;
      const aB = swap ? ang1 : ang2;
      const sA = swap ? area2 : area1;
      const sB = swap ? area1 : area2;
      const p1 = 180 - Math.round(aA / 2);
      const p2 = p1 + aA;
      const p3 = -Math.round(aB / 2);
      const p4 = p3 + aB;
      const figure = {
        tool: 'drawCircleFigure',
        input: {
          radius: 68,
          pointsOnCircle: [
            { name: 'A', angle: p1 },
            { name: 'B', angle: p2 },
            { name: 'C', angle: p3 },
            { name: 'D', angle: p4 }
          ],
          radii: ['A', 'B', 'C', 'D'],
          sectors: [
            { from: 'A', to: 'B', shade: 'gray', label: `${sA} cm²` },
            { from: 'C', to: 'D', shade: 'gray', label: askAngle ? `${sB} cm²` : 'x cm²' }
          ],
          angles: [
            { vertex: 'O', from: 'A', to: 'B', label: `${aA}°`, radius: 18, labelDistance: 32 },
            { vertex: 'O', from: 'C', to: 'D', label: askAngle ? 'x°' : `${aB}°`, radius: 18, labelDistance: 32 }
          ],
          labels: ['A', 'B', 'C', 'D', 'O']
        }
      };
      const ans = askAngle ? aB : sB;
      const question = askAngle
        ? `다음 그림의 원 $\\mathrm{O}$에서 중심각의 크기가 $${aA}^\\circ$인 부채꼴 $\\mathrm{OAB}$의 넓이가 $${sA}\\text{ cm}^{2}$이고, 중심각의 크기가 $x^\\circ$인 부채꼴 $\\mathrm{OCD}$의 넓이가 $${sB}\\text{ cm}^{2}$일 때, $x$의 값을 구하세요.`
        : `다음 그림의 원 $\\mathrm{O}$에서 중심각의 크기가 $${aA}^\\circ$인 부채꼴 $\\mathrm{OAB}$의 넓이가 $${sA}\\text{ cm}^{2}$이고, 중심각의 크기가 $${aB}^\\circ$인 부채꼴 $\\mathrm{OCD}$의 넓이가 $x\\text{ cm}^{2}$일 때, $x$의 값을 구하세요.`;
      const solution = askAngle
        ? `한 원에서 부채꼴의 넓이는 중심각의 크기에 정비례하므로 $${aA} : x = ${sA} : ${sB}$에서 $x = ${aB}$이다.`
        : `한 원에서 부채꼴의 넓이는 중심각의 크기에 정비례하므로 $${aA} : ${aB} = ${sA} : x$에서 $x = ${sB}$이다.`;
      return { question, figure, answer: ans, solution };
    }
  });
  T.push({
    id: 'circle10',
    gen(R) {
      const pairs = [
        [2, 1], [3, 1], [4, 1], [5, 1], [3, 2], [5, 2], [5, 3],
        [7, 3], [7, 4], [9, 7], [8, 3], [9, 4], [7, 2], [8, 5]
      ];
      const [r1, r2] = R.pick(pairs);
      const mult = R.int(2, 8);
      const areaAOB = r1 * mult;
      const areaCOD = r2 * mult;
      const askAOB = R.int(0, 1) === 0;
      const givenArea = askAOB ? areaCOD : areaAOB;
      const ans = askAOB ? areaAOB : areaCOD;
      const unitDeg = Math.floor(240 / (r1 + r2));
      const ang1 = Math.max(25, r1 * unitDeg);
      const ang2 = Math.max(20, r2 * unitDeg);
      const pA = 180 - Math.round(ang1 / 2);
      const pB = pA + ang1;
      const pC = -Math.round(ang2 / 2);
      const pD = pC + ang2;
      const figure = {
        tool: 'drawCircleFigure',
        input: {
          radius: 68,
          pointsOnCircle: [
            { name: 'A', angle: pA },
            { name: 'B', angle: pB },
            { name: 'C', angle: pC },
            { name: 'D', angle: pD }
          ],
          radii: ['A', 'B', 'C', 'D'],
          sectors: [
            { from: 'A', to: 'B', shade: 'gray', label: askAOB ? '' : `${areaAOB} cm²` },
            { from: 'C', to: 'D', shade: 'gray', label: askAOB ? `${areaCOD} cm²` : '' }
          ],
          labels: ['A', 'B', 'C', 'D', 'O']
        }
      };
      const givenName = askAOB ? '부채꼴 $\\mathrm{COD}$' : '부채꼴 $\\mathrm{OAB}$';
      const askName = askAOB ? '부채꼴 $\\mathrm{AOB}$' : '부채꼴 $\\mathrm{OCD}$';
      return {
        question: `다음 그림의 원 $\\mathrm{O}$에서 호 $\\mathrm{AB} :$ 호 $\\mathrm{CD} = ${r1} : ${r2}$이고 ${givenName}의 넓이가 $${givenArea}\\text{ cm}^{2}$일 때, ${askName}의 넓이는 몇 $\\text{cm}^{2}$인지 구하세요.`,
        figure,
        answer: ans,
        solution: `한 원에서 부채꼴의 호의 길이와 넓이는 각각 중심각의 크기에 정비례하므로 부채꼴의 넓이의 비는 호의 길이의 비와 같다. 따라서 $($부채꼴 $\\mathrm{OAB}$의 넓이$) : ($부채꼴 $\\mathrm{OCD}$의 넓이$) = ${r1} : ${r2}$이므로 구하는 넓이는 $${ans}\\text{ cm}^{2}$이다.`
      };
    }
  });
  T.push({
    id: 'circle11',
    gen(R) {
      const style = R.int(0, 1);
      const ptsSets = [['A', 'B', 'C', 'D'], ['E', 'H', 'F', 'G'], ['P', 'Q', 'R', 'S']];
      const [A, B, C, D] = R.pick(ptsSets);
      if (style === 0) {
        const askAngle = R.int(0, 1) === 0;
        const ang = R.pick([25, 30, 35, 40, 45, 50, 55, 60, 65]);
        const chordLen = R.int(3, 12);
        const p1 = -180, p2 = -180 + ang;
        const p3 = -ang, p4 = 0;
        const figure = {
          tool: 'drawCircleFigure',
          input: {
            radius: 68,
            pointsOnCircle: [
              { name: A, angle: p1 },
              { name: B, angle: p2 },
              { name: C, angle: p3 },
              { name: D, angle: p4 }
            ],
            radii: [A, B, C, D],
            chords: [
              { from: A, to: B, label: `${chordLen} cm` },
              { from: C, to: D, label: askAngle ? `${chordLen} cm` : 'x cm' }
            ],
            angles: [
              { vertex: 'O', from: A, to: B, label: `${ang}°`, radius: 18, labelDistance: 32 },
              { vertex: 'O', from: C, to: D, label: askAngle ? 'x°' : `${ang}°`, radius: 18, labelDistance: 32 }
            ],
            labels: [A, B, C, D, 'O']
          }
        };
        const ans = askAngle ? ang : chordLen;
        const question = askAngle
          ? `다음 그림의 원 $\\mathrm{O}$에서 $\\overline{\\mathrm{${A}${B}}} = \\overline{\\mathrm{${C}${D}}} = ${chordLen}$ cm이고 $\\angle\\mathrm{${A}O${B}} = ${ang}^\\circ$, $\\angle\\mathrm{${C}O${D}} = x^\\circ$일 때, $x$의 값을 구하세요.`
          : `다음 그림의 원 $\\mathrm{O}$에서 $\\angle\\mathrm{${A}O${B}} = \\angle\\mathrm{${C}O${D}} = ${ang}^\\circ$이고 $\\overline{\\mathrm{${A}${B}}} = ${chordLen}$ cm, $\\overline{\\mathrm{${C}${D}}} = x$ cm일 때, $x$의 값을 구하세요.`;
        const solution = askAngle
          ? `한 원에서 길이가 같은 두 현에 대한 중심각의 크기는 같으므로 $x = ${ang}$이다.`
          : `한 원에서 크기가 같은 두 중심각에 대한 현의 길이는 같으므로 $x = ${chordLen}$이다.`;
        return { question, figure, answer: ans, solution };
      } else {
        const radLen = R.int(4, 10);
        const chordLen = R.int(3, 2 * radLen - 2);
        const ang = R.pick([40, 45, 50, 55, 60]);
        const p1 = -135, p2 = -135 + ang;
        const p3 = 45, p4 = 45 + ang;
        const figure = {
          tool: 'drawCircleFigure',
          input: {
            radius: 68,
            pointsOnCircle: [
              { name: A, angle: p1 },
              { name: B, angle: p2 },
              { name: C, angle: p3 },
              { name: D, angle: p4 }
            ],
            radii: [
              A,
              { to: B, label: `${radLen} cm` },
              C,
              D
            ],
            chords: [
              { from: A, to: B, label: `${chordLen} cm` },
              { from: C, to: D }
            ],
            angles: [
              { vertex: 'O', from: A, to: B, mark: 'dot', radius: 16 },
              { vertex: 'O', from: C, to: D, mark: 'dot', radius: 16 }
            ],
            labels: [A, B, C, D, 'O']
          }
        };
        return {
          question: `다음 그림과 같이 반지름의 길이가 $${radLen}$ cm인 원 $\\mathrm{O}$에서 $\\angle\\mathrm{${A}O${B}} = \\angle\\mathrm{${C}O${D}}$이고 $\\overline{\\mathrm{${A}${B}}} = ${chordLen}$ cm일 때, $\\overline{\\mathrm{${C}${D}}}$의 길이는 몇 cm인지 구하세요.`,
          figure,
          answer: chordLen,
          solution: `한 원에서 크기가 같은 두 중심각에 대한 현의 길이는 같으므로 $\\angle\\mathrm{${A}O${B}} = \\angle\\mathrm{${C}O${D}}$에서 $\\overline{\\mathrm{${C}${D}}} = \\overline{\\mathrm{${A}${B}}} = ${chordLen}$ cm이다.`
        };
      }
    }
  });
  T.push({
    id: 'circle12',
    gen(R) {
      const mode = R.int(0, 2);
      const unitAng = R.pick([15, 18, 20, 22, 24, 25, 28, 30, 32, 35, 36, 40]);
      if (mode === 0) {
        const aA = -165, aB = -165 + unitAng;
        const aC = 35, aD = 35 - unitAng, aE = 35 - 2 * unitAng;
        const figure = {
          tool: 'drawCircleFigure',
          input: {
            radius: 68,
            pointsOnCircle: [
              { name: 'A', angle: aA },
              { name: 'B', angle: aB },
              { name: 'C', angle: aC },
              { name: 'D', angle: aD },
              { name: 'E', angle: aE }
            ],
            radii: ['A', 'B', 'C', 'D', 'E'],
            chords: [
              { from: 'A', to: 'B', ticks: 1 },
              { from: 'C', to: 'D', ticks: 1 },
              { from: 'D', to: 'E', ticks: 1 }
            ],
            angles: [
              { vertex: 'O', from: 'A', to: 'B', label: `${unitAng}°`, radius: 22, labelDistance: 36 }
            ],
            labels: ['A', 'B', 'C', 'D', 'E', 'O']
          }
        };
        const ans = 2 * unitAng;
        return {
          question: `다음 그림과 같이 원 $\\mathrm{O}$에서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CD}} = \\overline{\\mathrm{DE}}$이고 $\\angle\\mathrm{AOB} = ${unitAng}^\\circ$일 때, $\\angle\\mathrm{COE}$의 크기는 몇 도인지 구하세요.`,
          figure,
          answer: ans,
          solution: `한 원에서 길이가 같은 현에 대한 중심각의 크기는 같으므로 $\\angle\\mathrm{COD} = \\angle\\mathrm{DOE} = \\angle\\mathrm{AOB} = ${unitAng}^\\circ$이다. 따라서 $\\angle\\mathrm{COE} = \\angle\\mathrm{COD} + \\angle\\mathrm{DOE} = 2 \\times ${unitAng}^\\circ = ${ans}^\\circ$이다.`
        };
      } else if (mode === 1) {
        if (unitAng > 32) return this.gen(R);
        const aA = -110, aB = -110 + unitAng;
        const aC = 30, aD = 30 + unitAng, aE = 30 + 2 * unitAng, aF = 30 + 3 * unitAng;
        const figure = {
          tool: 'drawCircleFigure',
          input: {
            radius: 68,
            pointsOnCircle: [
              { name: 'A', angle: aA },
              { name: 'B', angle: aB },
              { name: 'C', angle: aC },
              { name: 'D', angle: aD },
              { name: 'E', angle: aE },
              { name: 'F', angle: aF }
            ],
            radii: ['A', 'B', 'C', 'D', 'E', 'F'],
            chords: [
              { from: 'A', to: 'B', ticks: 2 },
              { from: 'C', to: 'D', ticks: 2 },
              { from: 'D', to: 'E', ticks: 2 },
              { from: 'E', to: 'F', ticks: 2 }
            ],
            angles: [
              { vertex: 'O', from: 'A', to: 'B', label: `${unitAng}°`, radius: 22, labelDistance: 36 }
            ],
            labels: ['A', 'B', 'C', 'D', 'E', 'F', 'O']
          }
        };
        const ans = 3 * unitAng;
        return {
          question: `다음 그림의 원 $\\mathrm{O}$에서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CD}} = \\overline{\\mathrm{DE}} = \\overline{\\mathrm{EF}}$이고 $\\angle\\mathrm{AOB} = ${unitAng}^\\circ$일 때, $\\angle\\mathrm{COF}$의 크기는 몇 도인지 구하세요.`,
          figure,
          answer: ans,
          solution: `한 원에서 길이가 같은 현에 대한 중심각의 크기는 같으므로 $\\angle\\mathrm{COD} = \\angle\\mathrm{DOE} = \\angle\\mathrm{EOF} = \\angle\\mathrm{AOB} = ${unitAng}^\\circ$이다. 따라서 $\\angle\\mathrm{COF} = 3 \\times ${unitAng}^\\circ = ${ans}^\\circ$이다.`
        };
      } else {
        if (unitAng > 36) return this.gen(R);
        const aE = -75, aF = -75 - unitAng;
        const aA = 165, aB = 165 - unitAng, aC = 165 - 2 * unitAng, aD = 165 - 3 * unitAng;
        const figure = {
          tool: 'drawCircleFigure',
          input: {
            radius: 68,
            pointsOnCircle: [
              { name: 'A', angle: aA },
              { name: 'B', angle: aB },
              { name: 'C', angle: aC },
              { name: 'D', angle: aD },
              { name: 'E', angle: aE },
              { name: 'F', angle: aF }
            ],
            radii: ['A', 'B', 'C', 'D', 'E', 'F'],
            chords: [
              { from: 'A', to: 'B', ticks: 2 },
              { from: 'B', to: 'C', ticks: 2 },
              { from: 'C', to: 'D', ticks: 2 },
              { from: 'E', to: 'F', ticks: 2 }
            ],
            angles: [
              { vertex: 'O', from: 'E', to: 'F', label: `${unitAng}°`, radius: 22, labelDistance: 36 }
            ],
            labels: ['A', 'B', 'C', 'D', 'E', 'F', 'O']
          }
        };
        const ans = 3 * unitAng;
        return {
          question: `다음 그림과 같이 원 $\\mathrm{O}$에서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}} = \\overline{\\mathrm{CD}} = \\overline{\\mathrm{EF}}$이고 $\\angle\\mathrm{EOF} = ${unitAng}^\\circ$일 때, $\\angle\\mathrm{AOD}$의 크기는 몇 도인지 구하세요.`,
          figure,
          answer: ans,
          solution: `한 원에서 길이가 같은 현에 대한 중심각의 크기는 같으므로 $\\angle\\mathrm{AOB} = \\angle\\mathrm{BOC} = \\angle\\mathrm{COD} = \\angle\\mathrm{EOF} = ${unitAng}^\\circ$이다. 따라서 $\\angle\\mathrm{AOD} = 3 \\times ${unitAng}^\\circ = ${ans}^\\circ$이다.`
        };
      }
    }
  });
  T.push({
    id: 'circle13',
    gen(R) {
      const mode = R.int(0, 3);
      const r = R.int(2, 16);
      const d = 2 * r;
      const circ = 2 * r;
      const area = r * r;
      if (mode === 0) {
        const askArea = R.int(0, 1) === 1;
        const figure = {
          tool: 'drawCircleFigure',
          input: {
            radius: 62,
            pointsOnCircle: [{ name: 'P', angle: 0 }],
            radii: [{ to: 'P', dashed: true, label: `${r} cm` }],
            sectors: askArea ? [{ from: 'P', to: 'P', shade: 'gray' }] : [],
            labels: []
          }
        };
        if (!askArea) {
          const correct = `$${circ}\\pi$ cm`;
          const wrongs = [
            `$${r}\\pi$ cm`,
            `$${area}\\pi$ cm`,
            `$${4 * r}\\pi$ cm`,
            `$${area * 2}\\pi$ cm`,
            `$${circ + 2}\\pi$ cm`
          ];
          const ch = H.choices(R, correct, wrongs);
          return {
            question: `다음 그림과 같이 반지름의 길이가 $${r}$ cm인 원의 둘레의 길이를 고르세요.`,
            figure,
            choices: ch.choices,
            answer: ch.answer,
            solution: `반지름의 길이가 $r$인 원의 둘레의 길이는 $2\\pi r$이므로 $2 \\times \\pi \\times ${r} = ${circ}\\pi$ (cm)이다.`
          };
        } else {
          const correct = `$${area}\\pi\\text{ cm}^{2}$`;
          const wrongs = [
            `$${circ}\\pi\\text{ cm}^{2}$`,
            `$${r}\\pi\\text{ cm}^{2}$`,
            `$${d * d}\\pi\\text{ cm}^{2}$`,
            `$${2 * area}\\pi\\text{ cm}^{2}$`,
            `$${area + r}\\pi\\text{ cm}^{2}$`
          ];
          const ch = H.choices(R, correct, wrongs);
          return {
            question: `다음 그림과 같이 반지름의 길이가 $${r}$ cm인 원의 넓이를 고르세요.`,
            figure,
            choices: ch.choices,
            answer: ch.answer,
            solution: `반지름의 길이가 $r$인 원의 넓이는 $\\pi r^{2}$이므로 $\\pi \\times ${r}^{2} = ${area}\\pi$ ($\\text{cm}^{2}$)이다.`
          };
        }
      } else if (mode === 1) {
        const figure = {
          tool: 'drawCircleFigure',
          input: {
            radius: 62,
            pointsOnCircle: [
              { name: 'A', angle: 180 },
              { name: 'B', angle: 0 }
            ],
            chords: [{ from: 'A', to: 'B', dashed: true, label: `${d} cm` }],
            showCenter: true,
            labels: []
          }
        };
        const correct = `둘레의 길이: $${circ}\\pi$ cm, 넓이: $${area}\\pi\\text{ cm}^{2}$`;
        const wrongs = [
          `둘레의 길이: $${2 * d}\\pi$ cm, 넓이: $${d * d}\\pi\\text{ cm}^{2}$`,
          `둘레의 길이: $${r}\\pi$ cm, 넓이: $${area}\\pi\\text{ cm}^{2}$`,
          `둘레의 길이: $${circ}\\pi$ cm, 넓이: $${d * d}\\pi\\text{ cm}^{2}$`,
          `둘레의 길이: $${area}\\pi$ cm, 넓이: $${circ}\\pi\\text{ cm}^{2}$`,
          `둘레의 길이: $${2 * d}\\pi$ cm, 넓이: $${area}\\pi\\text{ cm}^{2}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 그림과 같이 지름의 길이가 $${d}$ cm인 원의 둘레의 길이와 넓이를 바르게 짝 지은 것을 고르세요.`,
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: `지름의 길이가 $${d}$ cm이므로 반지름의 길이는 $${r}$ cm이다. 따라서 원의 둘레의 길이는 $2\\pi \\times ${r} = ${circ}\\pi$ (cm)이고, 원의 넓이는 $\\pi \\times ${r}^{2} = ${area}\\pi$ ($\\text{cm}^{2}$)이다.`
        };
      } else if (mode === 2) {
        return {
          question: `둘레의 길이가 $${circ}\\pi$ cm인 원의 반지름의 길이는 몇 cm인지 구하세요.`,
          answer: r,
          solution: `원의 반지름의 길이를 $r$ cm라 하면 $2\\pi r = ${circ}\\pi$에서 $r = ${r}$이다. 따라서 반지름의 길이는 $${r}$ cm이다.`
        };
      } else {
        return {
          question: `넓이가 $${area}\\pi\\text{ cm}^{2}$인 원의 반지름의 길이는 몇 cm인지 구하세요.`,
          answer: r,
          solution: `원의 반지름의 길이를 $r$ cm라 하면 $\\pi r^{2} = ${area}\\pi$에서 $r^{2} = ${area}$이고, $r > 0$이므로 $r = ${r}$이다. 따라서 반지름의 길이는 $${r}$ cm이다.`
        };
      }
    }
  });
  return {
    unit: 'm1_circle',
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
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  T.push({
    id: 'circle67',
    gen(R) {
      const sub = R.int(0, 1);
      if (sub === 0) {
        const half = R.int(2, 15);
        const a = 2 * half;
        const ans = 2 * half * half;
        const figure = {
          tool: 'drawShadedCircleC11b',
          input: { kind: 'squareSemicircleQuarter', a }
        };
        const question = `다음 그림과 같이 한 변의 길이가 $${a}$ cm인 정사각형 $\\text{ABCD}$에서 색칠한 부분의 넓이는 몇 $\\text{cm}^{2}$인지 구하세요.`;
        const solution = `색칠한 부분을 세로로 이등분하여 양쪽으로 옮기면 정사각형 $\\text{ABCD}$의 넓이의 절반인 직사각형의 넓이와 같으므로 $\\frac{1}{2}\\times ${a}\\times ${a}=${ans}$($\\text{cm}^{2}$)이다.`;
        return { question, figure, answer: ans, solution };
      } else {
        const half = R.int(2, 15);
        const a = 2 * half;
        const ans = 2 * half * half;
        const figure = {
          tool: 'drawShadedCircleC11b',
          input: { kind: 'squarePinwheel', a }
        };
        const question = `다음 그림과 같이 한 변의 길이가 $${a}$ cm인 정사각형에서 색칠한 부분의 넓이는 몇 $\\text{cm}^{2}$인지 구하세요.`;
        const solution = `색칠한 부분의 볼록 나온 반원들을 오목 들어간 반원 자리로 옮기면 한 변의 길이가 $${a}$ cm인 정사각형의 넓이의 절반과 같으므로 $\\frac{1}{2}\\times ${a}\\times ${a}=${ans}$($\\text{cm}^{2}$)이다.`;
        return { question, figure, answer: ans, solution };
      }
    }
  });
  ;
  return {
    unit: 'm1_circle',
    types: T,
    make(typeId, seed) {
      const t = T.find((x) => x.id === typeId);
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
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = TX(r.question); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(TX); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];
  const piF = (n, d = 1) => {
    const g = H.gcd(n, d); n /= g; d /= g;
    if (d < 0) { n = -n; d = -d; }
    if (n === 0) return '0';
    if (d === 1) return (n === 1 ? '' : n === -1 ? '-' : String(n)) + '\\pi';
    return (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}\\pi';
  };
  ;
  ;
  const VSETS = [['O', 'A', 'B'], ['O', 'C', 'D'], ['O', 'P', 'Q'], ['O', 'E', 'F'], ['O', 'M', 'N']];


  T.push({
    id: 'circleb01', gen(R) {
      const r = R.int(2, 25), area = r * r, circ = 2 * r;
      const mode = R.int(0, 2);
      if (mode === 0) {
        return {
          question: `넓이가 $${area}\\pi$ cm$^{2}$인 원의 반지름의 길이는 몇 cm인지 구하세요.`,
          answer: r,
          solution: `원의 반지름의 길이를 $r$ cm라 하면 $\\pi r^{2}=${area}\\pi$이므로 $r^{2}=${area}$에서 $r=${r}$이다.`
        };
      } else if (mode === 1) {
        const ans = `${circ}\\pi`;
        const wr = [`${r}\\pi`, `${area}\\pi`, `${circ + 2}\\pi`, `${circ - 2}\\pi`, `${4 * r}\\pi`, `${r + 2}\\pi`];
        const ch = H.choices(R, `$${ans}$ cm`, wr.map(w => `$${w}$ cm`));
        return {
          question: `넓이가 $${area}\\pi$ cm$^{2}$인 원의 둘레의 길이를 구하세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `원의 반지름의 길이를 $r$ cm라 하면 $\\pi r^{2}=${area}\\pi$에서 $r=${r}$이다. 따라서 원의 둘레의 길이는 $2\\pi\\times ${r}=${circ}\\pi$(cm)이다.`
        };
      } else {
        return {
          question: `넓이가 $${area}\\pi$ cm$^{2}$인 원의 둘레의 길이가 $a\\pi$ cm일 때, $a$의 값을 구하세요.`,
          answer: circ,
          solution: `원의 반지름의 길이를 $r$ cm라 하면 $\\pi r^{2}=${area}\\pi$에서 $r=${r}$이다. 따라서 둘레의 길이는 $2\\pi\\times ${r}=${circ}\\pi$(cm)이므로 $a=${circ}$이다.`
        };
      }
    }
  });


  ;


  T.push({
    id: 'circleb03', gen(R) {
      const angles = [20, 30, 36, 40, 45, 50, 60, 72, 75, 80, 90, 100, 108, 120, 135, 140, 144, 150, 160];
      const x = R.pick(angles), r = R.int(2, 20);
      const n = 2 * r * x, d = 360, g = H.gcd(n, d);
      const ln = n / g, ld = d / g;
      const ansTex = piF(ln, ld);
      const wr = [
        piF(r * x, 360), piF(r * r * x, 360), piF(ln + ld, ld),
        piF(Math.max(1, ln - ld), ld), piF(ln * 2, ld), piF(ln, ld * 2)
      ];
      const ch = H.choices(R, `$${ansTex}$ cm`, wr.map(w => `$${w}$ cm`));
      const vn = R.pick(VSETS);
      const startA = R.pick([-90, -75, -60, -45, -30, 0]);
      const mode = R.int(0, 2);
      if (mode < 2) {
        return {
          question: `다음 그림과 같이 반지름의 길이가 $${r}$ cm이고 중심각의 크기가 $${x}^{\\circ}$인 부채꼴의 호의 길이를 구하세요.`,
          figure: { tool: 'drawSector', input: { radius: 86, angle: x, startAngle: startA, radiusLabel: `${r} cm`, angleLabel: `${x}°`, vertexNames: vn } },
          choices: ch.choices, answer: ch.answer,
          solution: `부채꼴의 호의 길이는 $2\\pi\\times ${r}\\times\\frac{${x}}{360}=${ansTex}$(cm)이다.`
        };
      } else {
        return {
          question: `반지름의 길이가 $${r}$ cm이고 중심각의 크기가 $${x}^{\\circ}$인 부채꼴의 호의 길이를 구하세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `부채꼴의 호의 길이는 $2\\pi\\times ${r}\\times\\frac{${x}}{360}=${ansTex}$(cm)이다.`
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


  ;


  ;


  ;


  ;


  ;


  ;


  ;


  ;

  return {
    unit: 'm1_circle',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["circleb01","circleb03"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); R(g); }; })(REGISTER), H);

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
    id: 'h11circle01',
    gen(R) {
      const askAngle = R.int(0, 1) === 1;
      const baseAngle = R.pick([20, 25, 30, 35, 40, 45]);
      const mult = R.pick([2, 3, 4]);
      const ang1 = baseAngle;
      const ang2 = baseAngle * mult;
      const arc1 = R.int(2, 9);
      const arc2 = arc1 * mult;

      const swapOrder = R.int(0, 1) === 1;
      const aA = swapOrder ? ang2 : ang1;
      const aB = swapOrder ? ang1 : ang2;
      const lA = swapOrder ? arc2 : arc1;
      const lB = swapOrder ? arc1 : arc2;

      const rot = R.pick([-150, -140, -130, -120, -110]);
      const p1 = rot;
      const p2 = p1 + aA;
      const gap = R.pick([30, 35, 40]);
      const p3 = p2 + gap;
      const p4 = p3 + aB;

      const labelAng2 = askAngle ? 'x°' : `${aB}°`;
      const labelArc2 = askAngle ? `${lB} cm` : 'x cm';

      const figure = {
        tool: 'drawCircleFigure',
        input: {
          radius: 70,
          pointsOnCircle: [
            { name: 'A', angle: p1 },
            { name: 'B', angle: p2 },
            { name: 'C', angle: p3 },
            { name: 'D', angle: p4 }
          ],
          radii: ['A', 'B', 'C', 'D'],
          angles: [
            { vertex: 'O', from: 'A', to: 'B', label: `${aA}°`, radius: 18, labelDistance: 34 },
            { vertex: 'O', from: 'C', to: 'D', label: labelAng2, radius: 18, labelDistance: 34 }
          ],
          arcDimensions: [
            { from: 'A', to: 'B', label: `${lA} cm`, offset: 14 },
            { from: 'C', to: 'D', label: labelArc2, offset: 14 }
          ],
          labels: ['A', 'B', 'C', 'D', 'O']
        }
      };

      const ans = askAngle ? aB : lB;
      const question = askAngle
        ? `다음 그림의 원 $O$에서 $\\angle AOB=${aA}^{\\circ}$, $\\angle COD=x^{\\circ}$이고 호 $AB$의 길이는 $${lA}$ cm, 호 $CD$의 길이는 $${lB}$ cm입니다. $x$의 값을 구하세요.`
        : `다음 그림의 원 $O$에서 $\\angle AOB=${aA}^{\\circ}$, $\\angle COD=${aB}^{\\circ}$이고 호 $AB$의 길이는 $${lA}$ cm, 호 $CD$의 길이는 $x$ cm입니다. $x$의 값을 구하세요.`;
      const solution = askAngle
        ? `한 원에서 부채꼴의 호의 길이는 중심각의 크기에 정비례하므로 $${aA} : x = ${lA} : ${lB}$에서 $x = ${aB}$이다.`
        : `한 원에서 부채꼴의 호의 길이는 중심각의 크기에 정비례하므로 $${aA} : ${aB} = ${lA} : x$에서 $x = ${lB}$이다.`;

      return { question, figure, answer: ans, solution };
    }
  });

  ;

  ;

  T.push({
    id: 'h11circle04',
    gen(R) {
      const form = R.int(0, 2);
      if (form === 0) {
        const ang1 = R.int(32, 75);
        const len = R.int(3, 12);
        const askLen = R.int(0, 1) === 0;
        const ans = askLen ? len : ang1;

        const aA = -155, aB = aA + ang1;
        const aC = -25, aD = aC + ang1;

        const figure = {
          tool: 'drawCircleFigure',
          input: {
            radius: 70,
            pointsOnCircle: [
              { name: 'A', angle: aA },
              { name: 'B', angle: aB },
              { name: 'C', angle: aC },
              { name: 'D', angle: aD }
            ],
            radii: ['A', 'B', 'C', 'D'],
            chords: [
              { from: 'A', to: 'B', label: `${len} cm`, labelOffset: -14 },
              { from: 'C', to: 'D', label: askLen ? 'x cm' : `${len} cm`, labelOffset: 14 }
            ],
            angles: [
              { vertex: 'O', from: 'A', to: 'B', label: `${ang1}°`, radius: 18, labelDistance: 34 },
              { vertex: 'O', from: 'C', to: 'D', label: askLen ? `${ang1}°` : 'x°', radius: 18, labelDistance: 34 }
            ],
            labels: ['A', 'B', 'C', 'D', 'O']
          }
        };

        const question = askLen
          ? `다음 그림의 원 $O$에서 $\\angle AOB = \\angle COD = ${ang1}^{\\circ}$이고 $\\overline{AB} = ${len}$ cm, $\\overline{CD} = x$ cm일 때, $x$의 값을 구하세요.`
          : `다음 그림의 원 $O$에서 $\\overline{AB} = \\overline{CD} = ${len}$ cm이고 $\\angle AOB = ${ang1}^{\\circ}$, $\\angle COD = x^{\\circ}$일 때, $x$의 값을 구하세요.`;
        const solution = askLen
          ? `한 원에서 크기가 같은 중심각에 대한 현의 길이는 같으므로 $\\overline{CD} = \\overline{AB} = ${len}$ cm이다. 따라서 $x = ${len}$이다.`
          : `한 원에서 길이가 같은 두 현에 대한 중심각의 크기는 같으므로 $\\angle COD = \\angle AOB = ${ang1}^{\\circ}$이다. 따라서 $x = ${ang1}$이다.`;

        return { question, figure, answer: ans, solution };
      } else if (form === 1) {
        const baseAng = R.int(25, 65);
        const centerAng = 180 - 2 * baseAng;
        const askBase = R.int(0, 1) === 0;
        const ans = askBase ? baseAng : centerAng;

        const aA = -160, aB = aA + centerAng;
        const aC = -20, aD = aC + centerAng;

        const figure = {
          tool: 'drawCircleFigure',
          input: {
            radius: 70,
            pointsOnCircle: [
              { name: 'A', angle: aA },
              { name: 'B', angle: aB },
              { name: 'C', angle: aC },
              { name: 'D', angle: aD }
            ],
            radii: ['A', 'B', 'C', 'D'],
            chords: [
              { from: 'A', to: 'B', ticks: 1 },
              { from: 'C', to: 'D', ticks: 1 }
            ],
            angles: [
              { vertex: 'O', from: 'A', to: 'B', label: askBase ? `${centerAng}°` : 'x°', radius: 18, labelDistance: 34 },
              { vertex: 'C', from: 'O', to: 'D', label: askBase ? 'x°' : `${baseAng}°`, radius: 16, labelDistance: 28 }
            ],
            labels: ['A', 'B', 'C', 'D', 'O']
          }
        };

        const question = askBase
          ? `다음 그림의 원 $O$에서 $\\overline{AB} = \\overline{CD}$이고 $\\angle AOB = ${centerAng}^{\\circ}$, $\\angle OCD = x^{\\circ}$일 때, $x$의 값을 구하세요.`
          : `다음 그림의 원 $O$에서 $\\overline{AB} = \\overline{CD}$이고 $\\angle OCD = ${baseAng}^{\\circ}$, $\\angle AOB = x^{\\circ}$일 때, $x$의 값을 구하세요.`;
        const solution = askBase
          ? `한 원에서 길이가 같은 두 현에 대한 중심각의 크기는 같으므로 $\\angle COD = \\angle AOB = ${centerAng}^{\\circ}$이다. $\\triangle OCD$는 $\\overline{OC} = \\overline{OD}$인 이등변삼각형이므로 $x = \\frac{180 - ${centerAng}}{2} = ${baseAng}$이다.`
          : `$\\triangle OCD$는 $\\overline{OC} = \\overline{OD}$인 이등변삼각형이므로 $\\angle COD = 180^{\\circ} - 2 \\times ${baseAng}^{\\circ} = ${centerAng}^{\\circ}$이다. 길이가 같은 현에 대한 중심각의 크기는 같으므로 $x = ${centerAng}$이다.`;

        return { question, figure, answer: ans, solution };
      } else {
        const mult = R.pick([2, 3]);
        const unitAng = R.int(22, 42);
        const totalAng = mult * unitAng;
        const askTotal = R.int(0, 1) === 0;
        const ans = askTotal ? totalAng : unitAng;

        const aA = -165, aB = aA + unitAng;
        const aC = -25;
        const pts = [
          { name: 'A', angle: aA },
          { name: 'B', angle: aB },
          { name: 'C', angle: aC },
          { name: 'D', angle: aC + unitAng },
          { name: 'E', angle: aC + 2 * unitAng }
        ];
        const chords = [
          { from: 'A', to: 'B', ticks: 1 },
          { from: 'C', to: 'D', ticks: 1 },
          { from: 'D', to: 'E', ticks: 1 }
        ];
        const radii = ['A', 'B', 'C'];
        const labels = ['A', 'B', 'C', 'D', 'E', 'O'];
        let endName = 'E';
        if (mult === 3) {
          pts.push({ name: 'F', angle: aC + 3 * unitAng });
          chords.push({ from: 'E', to: 'F', ticks: 1 });
          radii.push('F');
          labels.push('F');
          endName = 'F';
        } else {
          radii.push('E');
        }

        const figure = {
          tool: 'drawCircleFigure',
          input: {
            radius: 72,
            pointsOnCircle: pts,
            radii,
            chords,
            angles: [
              { vertex: 'O', from: 'A', to: 'B', label: askTotal ? `${unitAng}°` : 'x°', radius: 18, labelDistance: 34 },
              { vertex: 'O', from: 'C', to: endName, label: askTotal ? 'x°' : `${totalAng}°`, radius: 22, labelDistance: 38 }
            ],
            labels
          }
        };

        const eqChain = mult === 2 ? '\\overline{AB} = \\overline{CD} = \\overline{DE}' : '\\overline{AB} = \\overline{CD} = \\overline{DE} = \\overline{EF}';
        const question = askTotal
          ? `다음 그림의 원 $O$에서 $${eqChain}$이고 $\\angle AOB = ${unitAng}^{\\circ}$, $\\angle CO${endName} = x^{\\circ}$일 때, $x$의 값을 구하세요.`
          : `다음 그림의 원 $O$에서 $${eqChain}$이고 $\\angle CO${endName} = ${totalAng}^{\\circ}$, $\\angle AOB = x^{\\circ}$일 때, $x$의 값을 구하세요.`;
        const solution = askTotal
          ? `한 원에서 길이가 같은 현에 대한 중심각의 크기는 모두 같으므로 $\\angle CO${endName} = ${mult} \\times \\angle AOB = ${mult} \\times ${unitAng}^{\\circ} = ${totalAng}^{\\circ}$이다. 따라서 $x = ${totalAng}$이다.`
          : `한 원에서 길이가 같은 현에 대한 중심각의 크기는 모두 같으므로 $\\angle CO${endName} = ${mult} \\times \\angle AOB$에서 $${totalAng} = ${mult}x$, $x = ${unitAng}$이다.`;

        return { question, figure, answer: ans, solution };
      }
    }
  });

  T.push({
    id: 'h11circle05',
    gen(R) {
      const form = R.int(0, 1);
      const pairs = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5]];
      const [r1, r2] = R.pick(pairs);
      const mult = R.int(1, 4);
      const L1 = r1 * mult;
      const L2 = r2 * mult;

      if (form === 0) {
        const unit = R.pick([15, 18, 20, 22, 24, 25]);
        const ang1 = r1 * unit;
        const ang2 = r2 * unit;
        const x = ang1;
        const mList = [2, 3].filter(v => v * r1 !== r2 && ang2 - v * x !== 0);
        const m = R.pick(mList);
        const k = ang2 - m * x;
        const expr2 = H.poly([[m, 'x'], [k, '']]);

        const aA = -165, aB = aA + ang1;
        const aD = -Math.round(ang2 / 2), aC = aD + ang2;

        const figure = {
          tool: 'drawCircleFigure',
          input: {
            radius: 72,
            pointsOnCircle: [
              { name: 'A', angle: aA },
              { name: 'B', angle: aB },
              { name: 'D', angle: aD },
              { name: 'C', angle: aC }
            ],
            radii: ['A', 'B', 'C', 'D'],
            angles: [
              { vertex: 'O', from: 'A', to: 'B', label: 'x°', radius: 16, labelDistance: 36 },
              { vertex: 'O', from: 'D', to: 'C', label: `(${expr2})°`, radius: 16, labelDistance: 40 }
            ],
            arcDimensions: [
              { from: 'A', to: 'B', label: `${L1} cm`, offset: 14 },
              { from: 'D', to: 'C', label: `${L2} cm`, offset: 14 }
            ],
            labels: ['A', 'B', 'C', 'D', 'O']
          }
        };

        const askBigAng = R.int(0, 1) === 0;
        const ans = askBigAng ? ang2 : x;
        const question = askBigAng
          ? `다음 그림의 원 $O$에서 $\\angle AOB=x^{\\circ}$, $\\angle COD=\\left(${expr2}\\right)^{\\circ}$이고 호 $AB$의 길이가 $${L1}$ cm, 호 $CD$의 길이가 $${L2}$ cm일 때, $\\angle COD$의 크기는 몇 도인지 구하세요.`
          : `다음 그림의 원 $O$에서 $\\angle AOB=x^{\\circ}$, $\\angle COD=\\left(${expr2}\\right)^{\\circ}$이고 호 $AB$의 길이가 $${L1}$ cm, 호 $CD$의 길이가 $${L2}$ cm일 때, $x$의 값을 구하세요.`;
        const solution = `한 원에서 호의 길이는 중심각의 크기에 정비례하므로 $x : \\left(${expr2}\\right) = ${L1} : ${L2}$이다. 비례식을 풀면 $${r2}x = ${r1}\\left(${expr2}\\right)$에서 $x = ${x}$이고, $\\angle COD = ${ang2}^{\\circ}$이다. 따라서 구하는 값은 $${ans}$이다.`;

        return { question, figure, answer: ans, solution };
      } else {
        const unit = R.pick([16, 18, 20, 22, 24]);
        const ang1 = r1 * unit;
        const ang2 = r2 * unit;
        let x = R.int(12, 35);
        if (ang2 - x === 0) x += 2;
        const c1 = ang1 + x;
        const c2 = ang2 - x;
        const expr2 = H.poly([[1, 'x'], [c2, '']]);

        const aA = -165, aB = aA + ang1;
        const aD = -Math.round(ang2 / 2), aC = aD + ang2;

        const figure = {
          tool: 'drawCircleFigure',
          input: {
            radius: 72,
            pointsOnCircle: [
              { name: 'A', angle: aA },
              { name: 'B', angle: aB },
              { name: 'D', angle: aD },
              { name: 'C', angle: aC }
            ],
            radii: ['A', 'B', 'C', 'D'],
            angles: [
              { vertex: 'O', from: 'A', to: 'B', label: `(${c1}-x)°`, radius: 16, labelDistance: 38 },
              { vertex: 'O', from: 'D', to: 'C', label: `(${expr2})°`, radius: 16, labelDistance: 38 }
            ],
            arcDimensions: [
              { from: 'A', to: 'B', label: `${L1} cm`, offset: 14 },
              { from: 'D', to: 'C', label: `${L2} cm`, offset: 14 }
            ],
            labels: ['A', 'B', 'C', 'D', 'O']
          }
        };

        const askAng1 = R.int(0, 1) === 0;
        const ans = askAng1 ? ang1 : x;
        const question = askAng1
          ? `다음 그림의 원 $O$에서 $\\angle AOB=\\left(${c1}-x\\right)^{\\circ}$, $\\angle COD=\\left(${expr2}\\right)^{\\circ}$이고 호 $AB$의 길이가 $${L1}$ cm, 호 $CD$의 길이가 $${L2}$ cm일 때, $\\angle AOB$의 크기는 몇 도인지 구하세요.`
          : `다음 그림의 원 $O$에서 $\\angle AOB=\\left(${c1}-x\\right)^{\\circ}$, $\\angle COD=\\left(${expr2}\\right)^{\\circ}$이고 호 $AB$의 길이가 $${L1}$ cm, 호 $CD$의 길이가 $${L2}$ cm일 때, $x$의 값을 구하세요.`;
        const solution = `한 원에서 호의 길이는 중심각의 크기에 정비례하므로 $\\left(${c1}-x\\right) : \\left(${expr2}\\right) = ${L1} : ${L2}$이다. 비례식을 풀면 $${r2}\\left(${c1}-x\\right) = ${r1}\\left(${expr2}\\right)$에서 $x = ${x}$이고, $\\angle AOB = ${ang1}^{\\circ}$이다. 따라서 구하는 값은 $${ans}$이다.`;

        return { question, figure, answer: ans, solution };
      }
    }
  });

  T.push({
    id: 'h11circle06',
    gen(R) {
      const form = R.int(0, 2);
      const r1 = R.int(2, 7);
      const diff = R.int(2, 6);
      const r2 = r1 + diff;

      if (form === 0) {
        const angle = R.pick([45, 60, 72, 90, 120, 150]);
        const num = (r2 * r2 - r1 * r1) * angle;
        const den = 360;
        const g = H.gcd(num, den);
        const p = num / g, q = den / g;
        if (q !== 1) {
          const r1b = 3, r2b = 6, angB = R.pick([40, 60, 80, 120, 160]);
          const kVal = ((r2b * r2b - r1b * r1b) * angB) / 360;
          const figure = {
            tool: 'drawShadedCircleC11b',
            input: { kind: 'annularSector', r1: r1b, r2: r2b, angle: angB, showVertexLabels: true }
          };
          return {
            question: `다음 그림과 같이 중심이 $O$이고 반지름의 길이가 각각 $${r2b}$ cm, $${r1b}$ cm인 두 부채꼴에서 중심각의 크기가 $${angB}^{\\circ}$일 때, 색칠한 부분의 넓이는 $k\\pi$ $\\text{cm}^{2}$입니다. $k$의 값을 구하세요.`,
            figure,
            answer: kVal,
            solution: `색칠한 부분의 넓이는 큰 부채꼴의 넓이에서 작은 부채꼴의 넓이를 뺀 것과 같으므로 $\\pi \\times \\left(${r2b}^{2} - ${r1b}^{2}\\right) \\times \\frac{${angB}}{360} = ${kVal}\\pi$ ($\\text{cm}^{2}$)이다. 따라서 $k = ${kVal}$이다.`
          };
        }
        const figure = {
          tool: 'drawShadedCircleC11b',
          input: { kind: 'annularSector', r1, r2, angle, showVertexLabels: true }
        };
        return {
          question: `다음 그림과 같이 중심이 $O$이고 반지름의 길이가 각각 $${r2}$ cm, $${r1}$ cm인 두 부채꼴에서 중심각의 크기가 $${angle}^{\\circ}$일 때, 색칠한 부분의 넓이는 $k\\pi$ $\\text{cm}^{2}$입니다. $k$의 값을 구하세요.`,
          figure,
          answer: p,
          solution: `색칠한 부분의 넓이는 큰 부채꼴의 넓이에서 작은 부채꼴의 넓이를 뺀 것과 같으므로 $\\pi \\times \\left(${r2}^{2} - ${r1}^{2}\\right) \\times \\frac{${angle}}{360} = ${p}\\pi$ ($\\text{cm}^{2}$)이다. 따라서 $k = ${p}$이다.`
        };
      } else if (form === 1) {
        const angle = R.pick([60, 90, 120]);
        const rScale = angle === 60 ? 3 : angle === 90 ? 2 : 3;
        const ra = R.int(1, 3) * rScale;
        const rb = ra + R.int(1, 3) * rScale;
        const aVal = (2 * (rb + ra) * angle) / 360;
        const bVal = 2 * (rb - ra);
        const ans = aVal + bVal;
        const figure = {
          tool: 'drawShadedCircleC11b',
          input: { kind: 'annularSector', r1: ra, r2: rb, angle, labelStyle: 'innerDiff', showVertexLabels: true }
        };
        return {
          question: `다음 그림과 같이 중심각의 크기가 $${angle}^{\\circ}$인 두 부채꼴에서 $\\overline{OC} = ${ra}$ cm, $\\overline{AC} = ${rb - ra}$ cm일 때, 색칠한 부분의 둘레의 길이는 $\\left(a\\pi + b\\right)$ cm입니다. 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하세요.`,
          figure,
          answer: ans,
          solution: `큰 부채꼴의 반지름의 길이는 $${ra} + ${rb - ra} = ${rb}$ (cm)이므로 두 호의 길이의 합은 $2\\pi \\times \\left(${rb} + ${ra}\\right) \\times \\frac{${angle}}{360} = ${aVal}\\pi$ (cm)이고, 두 선분의 길이의 합은 $2 \\times ${rb - ra} = ${bVal}$ (cm)이다. 따라서 $a = ${aVal}$, $b = ${bVal}$이므로 $a+b = ${ans}$이다.`
        };
      } else {
        const unshadedAngle = R.pick([60, 90, 120]);
        const shadedAngle = 360 - unshadedAngle;
        const mult = unshadedAngle === 90 ? 2 : 3;
        const ra = R.int(1, 3) * mult;
        const rb = ra + R.int(1, 2) * mult;
        const kVal = ((rb * rb - ra * ra) * shadedAngle) / 360;
        const figure = {
          tool: 'drawShadedCircleC11b',
          input: { kind: 'annularSector', r1: ra, r2: rb, angle: unshadedAngle, fullCircles: true }
        };
        return {
          question: `다음 그림과 같이 중심이 같고 반지름의 길이가 각각 $${rb}$ cm, $${ra}$ cm인 두 원에서 색칠하지 않은 부채꼴의 중심각의 크기가 $${unshadedAngle}^{\\circ}$일 때, 색칠한 부분의 넓이는 $k\\pi$ $\\text{cm}^{2}$입니다. $k$의 값을 구하세요.`,
          figure,
          answer: kVal,
          solution: `색칠한 부분의 중심각의 크기는 $360^{\\circ} - ${unshadedAngle}^{\\circ} = ${shadedAngle}^{\\circ}$이므로 색칠한 부분의 넓이는 $\\pi \\times \\left(${rb}^{2} - ${ra}^{2}\\right) \\times \\frac{${shadedAngle}}{360} = ${kVal}\\pi$ ($\\text{cm}^{2}$)이다. 따라서 $k = ${kVal}$이다.`
        };
      }
    }
  });

  ;

  T.push({
    id: 'h11circle08',
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const r1 = R.int(2, 9);
        const r2 = r1 + R.int(2, 8);
        const tot = 2 * (r1 + r2);
        const ans = `${tot}\\pi`;
        const wr = [
          `${2 * (r2 - r1)}\\pi`,
          `${r1 + r2}\\pi`,
          `${2 * r2}\\pi`,
          `${r2 * r2 - r1 * r1}\\pi`,
          `${tot + 2}\\pi`,
          `${tot - 2}\\pi`,
          `${tot + 4}\\pi`
        ];
        const ch = H.choices(R, `$${ans}$ cm`, wr.map(w => `$${w}$ cm`));
        return {
          question: `다음 그림과 같이 반지름의 길이가 각각 $${r2}$ cm, $${r1}$ cm인 두 원 $O$, $O'$에서 색칠한 부분의 둘레의 길이를 구하세요.`,
          figure: { tool: 'drawShadedCircleC11b', input: { kind: 'inscribedCircle', r1, r2 } },
          choices: ch.choices,
          answer: ch.answer,
          solution: `색칠한 부분의 둘레의 길이는 두 원 $O$, $O'$의 둘레의 길이의 합과 같으므로 $2\\pi \\times ${r2} + 2\\pi \\times ${r1} = ${ans}$ (cm)이다.`
        };
      } else {
        const d1 = 2 * R.int(2, 10);
        const d2 = 2 * R.int(2, 10);
        const tot = d1 + d2;
        const ans = `${tot}\\pi`;
        const wr = [
          `${tot / 2}\\pi`,
          `${2 * tot}\\pi`,
          `${Math.abs(d1 - d2) || 2}\\pi`,
          `${tot}\\pi+${tot}`,
          `${tot + 4}\\pi`,
          `${tot - 2}\\pi`,
          `${tot + 6}\\pi`
        ];
        const ch = H.choices(R, `$${ans}$ cm`, wr.map(w => `$${w}$ cm`));
        return {
          question: `다음 그림과 같이 지름의 길이가 각각 $${d1}$ cm, $${d2}$ cm, $${tot}$ cm인 세 반원으로 이루어진 색칠한 부분의 둘레의 길이를 구하세요.`,
          figure: { tool: 'drawShadedCircleC11b', input: { kind: 'threeSemicircles', d1, d2 } },
          choices: ch.choices,
          answer: ch.answer,
          solution: `색칠한 부분의 둘레의 길이는 세 반원의 호의 길이의 합이므로 $\\frac{1}{2} \\times \\pi \\times ${tot} + \\frac{1}{2} \\times \\pi \\times ${d1} + \\frac{1}{2} \\times \\pi \\times ${d2} = ${ans}$ (cm)이다.`
        };
      }
    }
  });

  return {
    unit: 'm1_circle',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h11circle01","h11circle04","h11circle05"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

;

(function (REGISTER, H) {

(function (REGISTER0, H0) {
const J = (x, p) => { try { return H0.josa(x, p); } catch (e) { return p; } };
const H = Object.assign({}, H0, { josa: J, m: (x, p) => '$' + x + '$' + (p ? J(x, p) : '') });
const TX = (s) => typeof s !== 'string' ? s : s.replace(/\$\$/g, '$').replace(/\\[;,]/g, ' ').replace(/(건우|윤서|진수|병호|민호|시우|지수|연우|서아|윤아|수아|지호|준우|은서|예서|태호|민서|현우|재호|승우|지우|서우|민지)이(?=가|네|는|의)/g, '$1').replace(/ \/\/ /g, ' \\parallel ').replace(/\\therefore\s*/g, '').replace(/\\(max|min)/g, '\\mathrm{$1}');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = TX(r.question); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(TX); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];


  ;


  ;


  ;


  ;


  ;


  ;
  ;


  ;


  ;


  ;


  const SCENE10 = [
    ['원형 시계', '테두리 둘레'], ['원형 식탁', '둘레'], ['맨홀 뚜껑', '둘레'],
    ['원형 화단', '둘레'], ['자전거 바퀴', '바깥 둘레'], ['피자 판', '둘레'],
    ['원형 거울', '테두리 둘레'], ['냄비 뚜껑', '둘레'], ['원형 방석', '둘레'],
    ['트램펄린', '원형 테두리 둘레'], ['원형 연못', '둘레'], ['원형 무대', '둘레'],
    ['다트 판', '둘레'], ['원형 코스터', '둘레'], ['원형 접시', '테두리 둘레'],
    ['훌라후프', '둘레'], ['원형 쟁반', '둘레'], ['탬버린', '원형 테두리 둘레'],
    ['큰북 면', '둘레'], ['원형 창문', '틀의 둘레'], ['원형 분수대', '둘레'],
    ['원형 잔디밭', '둘레'], ['수레바퀴', '둘레'], ['원형 표지판', '둘레'],
    ['원형 매트', '둘레'], ['원반 모형', '둘레'], ['원형 액자', '둘레'],
    ['동전 모형', '둘레'], ['원형 케이크 판', '둘레'], ['관람차 바퀴', '둘레']
  ];
  T.push({
    id: 'circlex10',
    gen(R) {
      const form = R.int(0, 2);
      const sc = R.pick(SCENE10);
      if (form === 0) {
        const r = R.int(3, 18);
        const area = r * r;
        const peri = 2 * r;
        const askPeri = R.int(0, 1) === 0;
        const ans = askPeri ? peri : area;
        const question = askPeri
          ? `넓이가 $${area}\\pi$ $\\text{cm}^{2}$인 ${sc[0]}의 ${sc[1]}의 길이가 $k\\pi$ cm일 때, $k$의 값을 구하세요.`
          : `${sc[1]}의 길이가 $${peri}\\pi$ cm인 ${sc[0]}의 넓이가 $k\\pi$ $\\text{cm}^{2}$일 때, $k$의 값을 구하세요.`;
        const solution = `원의 반지름의 길이를 $r$ cm라 하면 $\\pi r^{2} = ${area}\\pi$에서 $r = ${r}$이고, 둘레의 길이는 $2\\pi \\times ${r} = ${peri}\\pi$ (cm)이다. 따라서 $k = ${ans}$이다.`;
        return { question, answer: ans, solution, scene: sc[0] };
      } else if (form === 1) {
        const r = R.int(2, 15);
        const d = 2 * r;
        const pCoef = r;
        const lineCoef = d;
        const askBack = R.int(0, 1) === 0;
        const figure = {
          tool: 'drawCircleFigure',
          input: {
            radius: 65,
            semicircle: true,
            pointsOnCircle: [{ name: 'A', angle: 180 }, { name: 'B', angle: 0 }],
            chords: [{ from: 'A', to: 'B', label: askBack ? '2r cm' : `${d} cm` }]
          }
        };
        if (askBack) {
          const question = `다음 그림과 같이 반지름의 길이가 $r$ cm인 반원의 둘레의 길이가 $(${pCoef}\\pi + ${lineCoef})$ cm일 때, 이 반원의 넓이는 몇 $\\pi$ $\\text{cm}^{2}$인지 기약분수로 나타낸 값을 고르세요.`;
          const correct = `$${H.frac(r * r, 2)}\\pi$ $\\text{cm}^{2}$`;
          const wrongs = [
            `$${r * r}\\pi$ $\\text{cm}^{2}$`,
            `$${H.frac(r * r, 4)}\\pi$ $\\text{cm}^{2}$`,
            `$${2 * r}\\pi$ $\\text{cm}^{2}$`,
            `$${r * r * 2}\\pi$ $\\text{cm}^{2}$`
          ];
          const ch = H.choices(R, correct, wrongs);
          const solution = `반원의 둘레의 길이는 $\\pi r + 2r = (${pCoef}\\pi + ${lineCoef})$ (cm)이므로 $r = ${r}$이다. 따라서 반원의 넓이는 $\\frac{1}{2} \\times \\pi \\times ${r}^{2} = ${H.frac(r * r, 2)}\\pi$ ($\\text{cm}^{2}$)이다.`;
          return { question, figure, choices: ch.choices, answer: ch.answer, solution };
        } else {
          const ans = pCoef + lineCoef;
          const question = `다음 그림과 같이 지름의 길이가 $${d}$ cm인 반원의 둘레의 길이를 $(a\\pi + b)$ cm라 할 때, $a+b$의 값을 구하세요. (단, $a$, $b$는 자연수)`;
          const solution = `반원의 호의 길이는 $2\\pi \\times ${r} \\times \\frac{1}{2} = ${pCoef}\\pi$ (cm)이고 지름의 길이는 $${lineCoef}$ cm이므로 반원의 둘레의 길이는 $(${pCoef}\\pi + ${lineCoef})$ cm이다. 따라서 $a=${pCoef}$, $b=${lineCoef}$이므로 $a+b=${ans}$이다.`;
          return { question, figure, answer: ans, solution };
        }
      } else {
        const r = R.int(3, 12);
        const k = R.int(2, 5);
        const r2 = r * k;
        const diffArea = r2 * r2 - r * r;
        const question = `두 원 $\\text{A}$, $\\text{B}$에서 원 $\\text{B}$의 둘레의 길이는 원 $\\text{A}$의 둘레의 길이의 $${k}$배이다. 원 $\\text{A}$의 반지름의 길이가 $${r}$ cm일 때, 두 원의 넓이의 차는 몇 $\\pi$ $\\text{cm}^{2}$인지 구하세요. (단, $\\pi$를 제외한 수만 답하세요.)`;
        const solution = `원 $\\text{B}$의 둘레의 길이가 원 $\\text{A}$의 $${k}$배이므로 반지름의 길이도 $${k}$배인 $${r} \\times ${k} = ${r2}$ (cm)이다. 따라서 두 원의 넓이의 차는 $\\pi \\times ${r2}^{2} - \\pi \\times ${r}^{2} = ${diffArea}\\pi$ ($\\text{cm}^{2}$)이므로 구하는 값은 $${diffArea}$이다.`;
        return { question, answer: diffArea, solution };
      }
    }
  });


  T.push({
    id: 'circlex11',
    gen(R) {
      const truePool = [
        '한 원에서 길이가 가장 긴 현은 지름이다.',
        '원과 두 점에서 만나는 직선은 할선이다.',
        '중심각의 크기가 $180^{°}$인 부채꼴은 반원이다.',
        '한 원에서 부채꼴과 활꼴이 같을 때, 중심각의 크기는 $180^{°}$이다.',
        '부채꼴은 두 반지름과 호로 이루어진 도형이다.',
        '활꼴은 현과 호로 이루어진 도형이다.',
        '한 원에서 지름의 길이는 반지름의 길이의 $2$배이다.',
        '원 위의 두 점을 이은 선분을 현이라 한다.',
        '원의 중심을 지나는 현은 그 원의 지름이다.',
        '한 원에서 중심각의 크기가 같은 두 부채꼴의 넓이는 같다.'
      ];
      const falsePool = [
        '한 원에서 부채꼴과 활꼴이 같을 때, 중심각의 크기는 $90^{°}$이다.',
        '부채꼴은 현과 호로 이루어진 도형이다.',
        '활꼴은 두 반지름과 호로 이루어진 도형이다.',
        '한 원에서 현의 길이는 중심각의 크기에 정비례한다.',
        '중심각의 크기가 $90^{°}$인 부채꼴은 반원이다.',
        '원의 중심과 원 위의 한 점을 이은 선분을 현이라 한다.',
        '한 원에서 중심각의 크기가 $2$배가 되면 현의 길이도 $2$배가 된다.',
        '원과 한 점에서 만나는 직선을 할선이라 한다.',
        '한 원에서 가장 긴 현의 길이는 반지름의 길이와 같다.',
        '호의 길이는 그 호에 대한 현의 길이에 정비례한다.'
      ];
      const askTrue = R.int(0, 1) === 0;
      if (askTrue) {
        const correct = R.pick(truePool);
        const wrongs = R.sample(falsePool, 4);
        const ch = H.choices(R, correct, wrongs);
        const question = `다음 중 원과 부채꼴에 대한 설명으로 옳은 것을 고르세요.`;
        const solution = `${correct} 나머지 보기는 부채꼴과 활꼴의 뜻 또는 현의 성질을 잘못 설명한 것이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution };
      } else {
        const correct = R.pick(falsePool);
        const wrongs = R.sample(truePool, 4);
        const ch = H.choices(R, correct, wrongs);
        const question = `다음 중 원과 부채꼴에 대한 설명으로 옳지 않은 것을 고르세요.`;
        const solution = `부채꼴은 두 반지름과 호로 이루어진 도형이고 활꼴은 현과 호로 이루어진 도형이며, 부채꼴과 활꼴이 같을 때의 중심각의 크기는 $180^{°}$이다. 또한 현의 길이는 중심각의 크기에 정비례하지 않는다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution };
      }
    }
  });


  ;


  T.push({
    id: 'circlex13',
    gen(R) {
      const form = R.int(0, 2);
      if (form === 0) {
        const deg1 = R.pick([30, 36, 40, 45, 60, 72]);
        const mult = R.int(2, 4);
        const deg2 = deg1 * mult;
        const unitS = R.int(2, 8);
        const s1 = unitS * (deg1 / H.gcd(deg1, 360));
        const s2 = s1 * mult;
        const totalCircle = (s1 * 360) / deg1;
        const askTotal = R.int(0, 1) === 0;
        const ans = askTotal ? totalCircle : s1 + s2;
        const figure = {
          tool: 'drawCircleFigure',
          input: {
            radius: 68,
            pointsOnCircle: [
              { name: 'A', angle: -150 },
              { name: 'B', angle: -150 + deg1 },
              { name: 'C', angle: 10 },
              { name: 'D', angle: 10 + deg2 }
            ],
            sectors: [
              { from: 'A', to: 'B', shade: 'gray', label: `${s1} cm²` },
              { from: 'C', to: 'D', shade: 'gray' }
            ],
            radii: ['A', 'B', 'C', 'D'],
            angles: [
              { vertex: 'O', from: 'A', to: 'B', label: `${deg1}°`, radius: 18, labelDistance: 32 },
              { vertex: 'O', from: 'C', to: 'D', label: `${deg2}°`, radius: 18, labelDistance: 32 }
            ],
            labels: ['A', 'B', 'C', 'D', 'O']
          }
        };
        const question = askTotal
          ? `다음 그림의 원 $\\text{O}$에서 중심각의 크기가 $${deg1}^{°}$인 부채꼴 $\\text{OAB}$의 넓이가 $${s1}$ $\\text{cm}^{2}$일 때, 원 $\\text{O}$ 전체의 넓이는 몇 $\\text{cm}^{2}$인지 구하세요.`
          : `다음 그림의 원 $\\text{O}$에서 중심각의 크기가 $${deg1}^{°}$인 부채꼴 $\\text{OAB}$의 넓이가 $${s1}$ $\\text{cm}^{2}$이고 $\\angle\\text{COD}=${deg2}^{°}$일 때, 두 부채꼴 $\\text{OAB}$와 $\\text{OCD}$의 넓이의 합은 몇 $\\text{cm}^{2}$인지 구하세요.`;
        const solution = `부채꼴의 넓이는 중심각의 크기에 정비례하므로 부채꼴 $\\text{OCD}$의 넓이는 $${s1} \\times \\frac{${deg2}}{${deg1}} = ${s2}$ ($\\text{cm}^{2}$)이고, 원 전체의 넓이는 $${s1} \\times \\frac{360}{${deg1}} = ${totalCircle}$ ($\\text{cm}^{2}$)이다. 따라서 구하는 값은 $${ans}$이다.`;
        return { question, figure, answer: ans, solution };
      } else {
        const pairs = R.pick([[2, 1], [3, 1], [3, 2], [4, 1], [4, 3], [5, 2], [5, 3], [7, 3], [9, 7]]);
        const [a, b] = pairs;
        const k = R.int(3, 10);
        const sA = a * k, sB = b * k;
        const diff = sA - sB;
        const sum = sA + sB;
        const askSum = R.int(0, 1) === 0;
        const figure = {
          tool: 'drawCircleFigure',
          input: {
            radius: 68,
            pointsOnCircle: [
              { name: 'A', angle: 120 },
              { name: 'B', angle: -110 },
              { name: 'C', angle: -40 },
              { name: 'D', angle: 35 }
            ],
            sectors: [
              { from: 'A', to: 'B', shade: 'gray' },
              { from: 'C', to: 'D', shade: 'gray' }
            ],
            radii: ['A', 'B', 'C', 'D'],
            labels: ['A', 'B', 'C', 'D', 'O']
          }
        };
        if (askSum) {
          const question = `다음 그림의 원 $\\text{O}$에서 호 $\\text{AB}$와 호 $\\text{CD}$의 길이의 비가 $${a} : ${b}$이고 두 부채꼴 $\\text{AOB}$와 $\\text{COD}$의 넓이의 차가 $${diff}$ $\\text{cm}^{2}$일 때, 두 부채꼴의 넓이의 합은 몇 $\\text{cm}^{2}$인지 구하세요.`;
          const solution = `한 원에서 부채꼴의 넓이의 비는 호의 길이의 비와 같으므로 두 부채꼴의 넓이를 각각 $${a}k$ $\\text{cm}^{2}$, $${b}k$ $\\text{cm}^{2}$라 하면 $(${a}-${b})k = ${diff}$에서 $k = ${k}$이다. 따라서 두 부채꼴의 넓이의 합은 $(${a}+${b}) \\times ${k} = ${sum}$ ($\\text{cm}^{2}$)이다.`;
          return { question, figure, answer: sum, solution };
        } else {
          const question = `다음 그림의 원 $\\text{O}$에서 호 $\\text{AB}$와 호 $\\text{CD}$의 길이의 비가 $${a} : ${b}$이고 두 부채꼴 $\\text{AOB}$와 $\\text{COD}$의 넓이의 합이 $${sum}$ $\\text{cm}^{2}$일 때, 부채꼴 $\\text{AOB}$의 넓이는 몇 $\\text{cm}^{2}$인지 구하세요.`;
          const solution = `부채꼴의 넓이는 호의 길이에 정비례하므로 두 부채꼴의 넓이의 비도 $${a} : ${b}$이다. 따라서 부채꼴 $\\text{AOB}$의 넓이는 $${sum} \\times \\frac{${a}}{${a + b}} = ${sA}$ ($\\text{cm}^{2}$)이다.`;
          return { question, figure, answer: sA, solution };
        }
      }
    }
  });


  ;

  return {
    unit: 'm1_circle',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["circlex10","circlex11","circlex13"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); R(g); }; })(REGISTER), H);

