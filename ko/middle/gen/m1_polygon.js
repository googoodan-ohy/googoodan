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
  const KOR_N = {
    3:'삼각형', 4:'사각형', 5:'오각형', 6:'육각형', 7:'칠각형', 8:'팔각형', 9:'구각형', 10:'십각형',
    11:'십일각형', 12:'십이각형', 13:'십삼각형', 14:'십사각형', 15:'십오각형', 16:'십육각형',
    17:'십칠각형', 18:'십팔각형', 19:'십구각형', 20:'이십각형'
  };
  function triByAngles(degB, degC, xB, xC, yBase) {
    const rB = degB * Math.PI / 180, rC = degC * Math.PI / 180;
    const L = xC - xB;
    const c = L * Math.sin(rC) / Math.sin(rB + rC);
    const xA = Math.round(xB + c * Math.cos(rB));
    const yA = Math.round(yBase - c * Math.sin(rB));
    return { xA, yA };
  }
  T.push({
    id: 'polygon01',
    gen(R) {
      const polyPool = [
        ['세 선분으로 둘러싸인 평면도형(삼각형)', '정삼각형'],
        ['네 선분으로 둘러싸인 평면도형(사각형)', '마름모'],
        ['다섯 개의 선분으로 둘러싸인 평면도형(오각형)', '오각형'],
        ['여섯 개의 선분으로 둘러싸인 평면도형(육각형)', '정육각형'],
        ['일곱 개의 선분으로 둘러싸인 평면도형(칠각형)', '칠각형'],
        ['여덟 개의 선분으로 둘러싸인 평면도형(팔각형)', '정팔각형'],
        ['열 개의 선분으로 둘러싸인 별 모양 평면도형', '별 모양 십각형'],
        ['열두 개의 선분으로 둘러싸인 십자 모양 평면도형', '십자 모양 십이각형'],
        ['네 선분으로 둘러싸인 사다리꼴', '사다리꼴'],
        ['다섯 개의 선분으로 둘러싸인 화살표 모양 평면도형', '화살표 모양 오각형']
      ];
      const nonPolyPool = [
        ['원', '곡선으로 둘러싸여 있으므로 다각형이 아니다'],
        ['부채꼴', '호(곡선)가 포함되어 있으므로 다각형이 아니다'],
        ['반원', '곡선이 포함되어 있으므로 다각형이 아니다'],
        ['하트 모양 도형', '곡선으로 둘러싸여 있으므로 다각형이 아니다'],
        ['구', '입체도형이므로 다각형이 아니다'],
        ['원기둥', '입체도형이므로 다각형이 아니다'],
        ['원뿔', '입체도형이므로 다각형이 아니다'],
        ['삼각뿔', '입체도형이므로 다각형이 아니다'],
        ['정육면체', '입체도형이므로 다각형이 아니다'],
        ['사각기둥', '입체도형이므로 다각형이 아니다'],
        ['선분 $3$개로만 이루어진 닫히지 않은 꺾인 선', '선분으로 둘러싸여 있지 않으므로 다각형이 아니다'],
        ['선분 $4$개로만 이루어진 한쪽이 열린 도형', '선분으로 둘러싸여 있지 않으므로 다각형이 아니다']
      ];
      const form = R.int(0, 2);
      if (form === 0) {
        const p = R.pick(polyPool);
        const np = R.sample(nonPolyPool, 4);
        const correct = p[R.int(0, 1)];
        const wrongs = np.map(x => x[0]);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '다음 중 다각형인 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: `다각형은 $3$개 이상의 선분으로 둘러싸인 평면도형이므로 다각형인 것은 '${correct}'이다.`
        };
      } else if (form === 1) {
        const p = R.sample(polyPool, 4);
        const np = R.pick(nonPolyPool);
        const idx = R.int(0, 1);
        const correct = np[0];
        const wrongs = p.map(x => x[idx]);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '다음 중 다각형이 아닌 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: `'${correct}'${H.josa(correct, '은는')} ${np[1]}.`
        };
      } else {
        const k = R.int(1, 4);
        const p = R.sample(polyPool, k).map(x => x[1]);
        const np = R.sample(nonPolyPool, 6 - k).map(x => x[0]);
        const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'];
        const items = R.shuffle([...p.map(x => [x, true]), ...np.map(x => [x, false])]);
        const lines = items.map((x, i) => `${labels[i]}. ${x[0]}`).join('\n');
        const ansLabels = items.map((x, i) => x[1] ? labels[i] : null).filter(Boolean).join(', ');
        return {
          question: `다음 보기 중에서 다각형은 모두 몇 개인지 구하세요.\n${lines}`,
          answer: k,
          solution: `다각형은 선분으로만 둘러싸인 평면도형이므로 ${ansLabels}의 $${k}$개이다.`
        };
      }
    }
  });
  T.push({
    id: 'polygon02',
    gen(R) {
      const form = R.int(0, 2);
      if (form === 0) {
        const n = R.int(3, 20);
        const target = R.pick(['꼭짓점', '변', '내각']);
        return {
          question: `${KOR_N[n]}의 ${target}의 개수를 구하세요.`,
          answer: n,
          solution: `$n$각형의 ${target}의 개수는 $n$이므로 ${KOR_N[n]}의 ${target}의 개수는 $${n}$이다.`
        };
      } else if (form === 1) {
        const [n1, n2] = R.sample([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 20], 2);
        const t1 = R.pick(['꼭짓점', '변']);
        const t2 = t1 === '꼭짓점' ? '변' : '꼭짓점';
        const op = R.pick(['+', '-']);
        const ans = op === '+' ? n1 + n2 : Math.abs(n1 - n2);
        const [a, b] = op === '-' && n1 < n2 ? [n2, n1] : [n1, n2];
        const word = op === '+' ? '합을' : '차를';
        return {
          question: `${KOR_N[a]}의 ${t1}의 개수와 ${KOR_N[b]}의 ${t2}의 개수의 ${word} 구하세요.`,
          answer: ans,
          solution: `${KOR_N[a]}의 ${t1}의 개수는 $${a}$이고 ${KOR_N[b]}의 ${t2}의 개수는 $${b}$이므로 구하는 값은 $${a}${op}${b}=${ans}$이다.`
        };
      } else {
        const [n1, n2] = R.sample([3, 5, 6, 7, 8, 9, 10, 12, 15, 20], 2);
        const t1 = R.pick(['꼭짓점', '변']);
        const t2 = R.pick(['꼭짓점', '변']);
        return {
          question: `다음에서 $a+b$의 값을 구하세요.\n(1) ${KOR_N[n1]}의 ${t1}의 개수는 $a$이다.\n(2) ${KOR_N[n2]}의 ${t2}의 개수는 $b$이다.`,
          answer: n1 + n2,
          solution: `$a=${n1}$, $b=${n2}$이므로 $a+b=${n1}+${n2}=${n1 + n2}$이다.`
        };
      }
    }
  });
  T.push({
    id: 'polygon03',
    gen(R) {
      const shape = R.int(0, 2);
      const askType = R.int(0, 1);
      const vSets = [
        ['A', 'B', 'C', 'D', 'E', 'F'],
        ['M', 'N', 'O', 'P', 'Q', 'R'],
        ['E', 'F', 'G', 'H', 'I', 'J']
      ];
      const vs = R.pick(vSets);
      if (shape === 0) {
        const A = vs[0], B = vs[1], C = vs[2], D = vs[3];
        const intB = R.int(42, 128);
        const extB = 180 - intB;
        const intC = R.int(25, Math.min(70, 160 - intB));
        const { xA, yA } = triByAngles(intB, intC, 90, 200, 162);
        const ans = askType === 0 ? extB : intB;
        const angles = askType === 0
          ? [
              { vertex: B, from: A, to: C, label: `${intB}°`, radius: 20, labelDistance: 34 },
              { vertex: B, from: A, to: D, label: 'x', radius: 18, labelDistance: 30 }
            ]
          : [
              { vertex: B, from: A, to: D, label: `${extB}°`, radius: 20, labelDistance: 34 },
              { vertex: B, from: A, to: C, label: 'x', radius: 18, labelDistance: 30 }
            ];
        const qText = askType === 0
          ? `다음 삼각형 $\\text{${A}${B}${C}}$에서 꼭짓점 $\\text{${B}}$의 내각의 크기가 $${intB}^\\circ$일 때, 외각 $\\angle x$의 크기를 구하세요.`
          : `다음 삼각형 $\\text{${A}${B}${C}}$에서 $\\angle\\text{${B}}$의 외각의 크기가 $${extB}^\\circ$일 때, 내각 $\\angle x$의 크기를 구하세요.`;
        return {
          question: qText,
          figure: {
            tool: 'drawTriangle',
            input: {
              vertices: [{ name: A, x: xA, y: yA }, { name: B, x: 90, y: 162 }, { name: C, x: 200, y: 162 }],
              extensions: [{ from: C, through: B, length: 48, name: D }],
              angles,
              labels: [A, { point: B, x: 90, y: 178 }, C]
            }
          },
          answer: ans,
          solution: `다각형의 한 꼭짓점에서 내각과 외각의 크기의 합은 $180^\\circ$이므로 $\\angle x=180^\\circ-${180 - ans}^\\circ=${ans}^\\circ$이다.`
        };
      } else if (shape === 1) {
        const A = vs[0], B = vs[1], C = vs[2], D = vs[3], E = vs[4];
        const intB = R.int(55, 125);
        const extB = 180 - intB;
        const rB = intB * Math.PI / 180;
        const xB = 85, yB = 160, xC = 195, yC = 160;
        const xA = Math.round(xB + 85 * Math.cos(rB));
        const yA = Math.round(yB - 85 * Math.sin(rB));
        const xD = 185, yD = 68;
        const ans = askType === 0 ? extB : intB;
        const angles = askType === 0
          ? [
              { vertex: B, from: A, to: C, label: `${intB}°`, radius: 20, labelDistance: 34 },
              { vertex: B, from: A, to: E, label: 'x', radius: 18, labelDistance: 30 }
            ]
          : [
              { vertex: B, from: A, to: E, label: `${extB}°`, radius: 20, labelDistance: 34 },
              { vertex: B, from: A, to: C, label: 'x', radius: 18, labelDistance: 30 }
            ];
        const qText = askType === 0
          ? `다음 그림과 같은 사각형 $\\text{${A}${B}${C}${D}}$에서 꼭짓점 $\\text{${B}}$의 내각의 크기가 $${intB}^\\circ$일 때, 외각 $\\angle x$의 크기를 구하세요.`
          : `다음 그림과 같은 사각형 $\\text{${A}${B}${C}${D}}$에서 꼭짓점 $\\text{${B}}$의 외각의 크기가 $${extB}^\\circ$일 때, 내각 $\\angle x$의 크기를 구하세요.`;
        return {
          question: qText,
          figure: {
            tool: 'drawPolygon',
            input: {
              vertices: [{ name: A, x: xA, y: yA }, { name: B, x: xB, y: yB }, { name: C, x: xC, y: yC }, { name: D, x: xD, y: yD }],
              extensions: [{ from: C, through: B, length: 48, name: E }],
              angles,
              labels: [A, { point: B, x: xB, y: yB + 16 }, C, D]
            }
          },
          answer: ans,
          solution: `한 꼭짓점에서 내각과 외각의 크기의 합은 $180^\\circ$이므로 $\\angle x=180^\\circ-${180 - ans}^\\circ=${ans}^\\circ$이다.`
        };
      } else {
        const A = 'A', B = 'B', C = 'C', D = 'D', E = 'E', F = 'F';
        const intD = R.int(95, 135);
        const extD = 180 - intD;
        const rE = (180 - intD) * Math.PI / 180;
        const xD = 175, yD = 158, xC = 95, yC = 158;
        const xE = Math.round(xD + 68 * Math.cos(rE));
        const yE = Math.round(yD - 68 * Math.sin(rE));
        const ans = askType === 0 ? extD : intD;
        const angles = askType === 0
          ? [
              { vertex: D, from: C, to: E, label: `${intD}°`, radius: 20, labelDistance: 34 },
              { vertex: D, from: E, to: F, label: 'x', radius: 18, labelDistance: 30 }
            ]
          : [
              { vertex: D, from: E, to: F, label: `${extD}°`, radius: 20, labelDistance: 34 },
              { vertex: D, from: C, to: E, label: 'x', radius: 18, labelDistance: 30 }
            ];
        const qText = askType === 0
          ? `다음 그림과 같은 오각형 $\\text{ABCDE}$에서 꼭짓점 $\\text{D}$의 내각의 크기가 $${intD}^\\circ$일 때, 외각 $\\angle x$의 크기를 구하세요.`
          : `다음 그림과 같은 오각형 $\\text{ABCDE}$에서 꼭짓점 $\\text{D}$의 외각의 크기가 $${extD}^\\circ$일 때, 내각 $\\angle x$의 크기를 구하세요.`;
        return {
          question: qText,
          figure: {
            tool: 'drawPolygon',
            input: {
              vertices: [
                { name: A, x: 135, y: 48 },
                { name: B, x: 72, y: 98 },
                { name: C, x: xC, y: yC },
                { name: D, x: xD, y: yD },
                { name: E, x: xE, y: yE }
              ],
              extensions: [{ from: C, through: D, length: 46, name: F }],
              angles,
              labels: [A, B, C, { point: D, x: xD, y: yD + 16 }, E]
            }
          },
          answer: ans,
          solution: `오각형의 꼭짓점 $\\text{D}$에서 내각과 외각의 크기의 합은 $180^\\circ$이므로 $\\angle x=180^\\circ-${180 - ans}^\\circ=${ans}^\\circ$이다.`
        };
      }
    }
  });
  T.push({
    id: 'polygon04',
    gen(R) {
      const extD = R.int(65, 118);
      const intD = 180 - extD;
      const intB = R.int(58, 84);
      const form = R.int(0, 1);
      const rB = intB * Math.PI / 180;
      const xB = 78, yB = 160, xC = 178, yC = 160;
      const xA = Math.round(xB + 82 * Math.cos(rB));
      const yA = Math.round(yB - 82 * Math.sin(rB));
      const rD = intD * Math.PI / 180;
      const xD = 178, yD = 68;
      const ans = form === 0 ? intD : intD + (180 - intB);
      const qText = form === 0
        ? `다음 그림의 사각형 $\\text{ABCD}$에서 꼭짓점 $\\text{D}$의 외각의 크기가 $${extD}^\\circ$일 때, 꼭짓점 $\\text{D}$의 내각의 크기를 구하세요.`
        : `다음 그림의 사각형 $\\text{ABCD}$에서 꼭짓점 $\\text{D}$의 내각의 크기와 꼭짓점 $\\text{B}$의 외각의 크기의 합을 구하세요.`;
      const sol = form === 0
        ? `한 꼭짓점에서 내각과 외각의 크기의 합은 $180^\\circ$이므로 꼭짓점 $\\text{D}$의 내각의 크기는 $180^\\circ-${extD}^\\circ=${intD}^\\circ$이다.`
        : `꼭짓점 $\\text{D}$의 내각의 크기는 $180^\\circ-${extD}^\\circ=${intD}^\\circ$이고 꼭짓점 $\\text{B}$의 외각의 크기는 $180^\\circ-${intB}^\\circ=${180 - intB}^\\circ$이므로 합은 $${intD}^\\circ+${180 - intB}^\\circ=${ans}^\\circ$이다.`;
      return {
        question: qText,
        figure: {
          tool: 'drawPolygon',
          input: {
            vertices: [{ name: 'A', x: xA, y: yA }, { name: 'B', x: xB, y: yB }, { name: 'C', x: xC, y: yC }, { name: 'D', x: xD, y: yD }],
            extensions: [
              { from: 'C', through: 'D', length: 34, name: 'E' },
              { from: 'C', through: 'B', length: 32, name: 'F' }
            ],
            angles: [
              { vertex: 'B', from: 'A', to: 'C', label: `${intB}°`, radius: 18, labelDistance: 32 },
              { vertex: 'C', from: 'B', to: 'D', type: 'right', radius: 12 },
              { vertex: 'D', from: 'A', to: 'E', label: `${extD}°`, radius: 16, labelDistance: 28 }
            ],
            labels: ['A', { point: 'B', x: xB, y: yB + 16 }, 'C', { point: 'D', x: xD + 14, y: yD }]
          }
        },
        answer: ans,
        solution: sol
      };
    }
  });
  T.push({
    id: 'polygon05',
    gen(R) {
      const form = R.int(0, 2);
      if (form === 0) {
        const n = R.int(3, 15);
        const condType = R.pick(['꼭짓점의 개수가', '변의 개수가', '내각의 개수가']);
        const correct = '정' + KOR_N[n];
        const otherNs = R.sample([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].filter(x => x !== n), 4);
        const wrongs = otherNs.map(x => '정' + KOR_N[x]);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 조건을 모두 만족시키는 다각형을 고르세요.\n(가) 모든 변의 길이가 같다.\n(나) 모든 내각의 크기가 같다.\n(다) ${condType} $${n}$이다.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `모든 변의 길이가 같고 모든 내각의 크기가 같은 다각형은 정다각형이고, ${condType} $${n}$이므로 ${correct}이다.`
        };
      } else if (form === 1) {
        const trueStmts = [
          '정다각형의 모든 변의 길이는 같다.',
          '정다각형의 모든 내각의 크기는 같다.',
          '정다각형의 모든 외각의 크기는 같다.',
          '세 변의 길이가 같은 삼각형은 정삼각형이다.',
          '세 내각의 크기가 같은 삼각형은 정삼각형이다.',
          '네 변의 길이가 같고 네 내각의 크기가 같은 사각형은 정사각형이다.'
        ];
        const falseStmts = [
          ['네 변의 길이가 같은 사각형은 정사각형이다.', '마름모는 네 변의 길이가 같지만 네 내각의 크기가 같지 않을 수 있으므로 정사각형이 아니다'],
          ['네 내각의 크기가 같은 사각형은 정사각형이다.', '직사각형은 네 내각의 크기가 같지만 네 변의 길이가 같지 않을 수 있으므로 정사각형이 아니다'],
          ['모든 변의 길이가 같은 다각형은 항상 정다각형이다.', '모든 변의 길이뿐만 아니라 모든 내각의 크기도 같아야 정다각형이다'],
          ['모든 내각의 크기가 같은 다각형은 항상 정다각형이다.', '모든 내각의 크기뿐만 아니라 모든 변의 길이도 같아야 정다각형이다'],
          ['다섯 개의 변의 길이가 같은 오각형은 항상 정오각형이다.', '변의 길이가 모두 같아도 내각의 크기가 다를 수 있으므로 정오각형이 아니다'],
          ['여섯 개의 내각의 크기가 같은 육각형은 항상 정육각형이다.', '내각의 크기가 모두 같아도 변의 길이가 다를 수 있으므로 정육각형이 아니다'],
          ['정다각형은 변의 개수에 따라 내각의 크기가 다른 꼭짓점이 있다.', '정다각형의 모든 내각의 크기는 서로 같다'],
          ['이등변삼각형은 항상 정다각형이다.', '이등변삼각형은 세 변의 길이가 모두 같지 않을 수 있으므로 정다각형이 아니다']
        ];
        const askTrue = R.int(0, 1) === 0;
        if (askTrue) {
          const correct = R.pick(trueStmts);
          const wrongs = R.sample(falseStmts, 4).map(x => x[0]);
          const ch = H.choices(R, correct, wrongs);
          return {
            question: '다음 중 정다각형에 대한 설명으로 옳은 것을 고르세요.',
            choices: ch.choices,
            answer: ch.answer,
            solution: `정다각형은 모든 변의 길이가 같고 모든 내각의 크기가 같은 다각형이므로 옳은 것은 '${correct}'이다.`
          };
        } else {
          const pickedF = R.pick(falseStmts);
          const correct = pickedF[0];
          const wrongs = R.sample(trueStmts, 4);
          const ch = H.choices(R, correct, wrongs);
          return {
            question: '다음 중 정다각형에 대한 설명으로 옳지 않은 것을 고르세요.',
            choices: ch.choices,
            answer: ch.answer,
            solution: `${pickedF[1]}.`
          };
        }
      } else {
        const n1 = R.int(4, 12);
        const n2 = R.int(4, 12);
        return {
          question: `모든 변의 길이가 같고 모든 내각의 크기가 같은 두 다각형 $\\text{A}$, $\\text{B}$가 있습니다. $\\text{A}$는 꼭짓점이 $${n1}$개이고 $\\text{B}$는 각이 $${n2}$개일 때, 두 정다각형의 변의 개수의 합을 구하세요.`,
          answer: n1 + n2,
          solution: `$\\text{A}$는 정${KOR_N[n1]}이므로 변이 $${n1}$개이고, $\\text{B}$는 정${KOR_N[n2]}이므로 변이 $${n2}$개이다. 따라서 합은 $${n1}+${n2}=${n1 + n2}$이다.`
        };
      }
    }
  });
  ;
  T.push({
    id: 'polygon07',
    gen(R) {
      const form = R.int(0, 2);
      if (form === 0) {
        const a = R.int(22, 85);
        const b = R.int(22, 145 - a);
        const x = 180 - a - b;
        const pos = R.int(0, 2);
        const { xA, yA } = triByAngles(b, x, 75, 205, 162);
        const angles = pos === 0
          ? [
              { vertex: 'A', from: 'B', to: 'C', label: `${a}°`, radius: 18, labelDistance: 32 },
              { vertex: 'B', from: 'A', to: 'C', label: `${b}°`, radius: 18, labelDistance: 32 },
              { vertex: 'C', from: 'A', to: 'B', label: 'x', radius: 18, labelDistance: 30 }
            ]
          : pos === 1
          ? [
              { vertex: 'A', from: 'B', to: 'C', label: 'x', radius: 18, labelDistance: 30 },
              { vertex: 'B', from: 'A', to: 'C', label: `${a}°`, radius: 18, labelDistance: 32 },
              { vertex: 'C', from: 'A', to: 'B', label: `${b}°`, radius: 18, labelDistance: 32 }
            ]
          : [
              { vertex: 'A', from: 'B', to: 'C', label: `${a}°`, radius: 18, labelDistance: 32 },
              { vertex: 'B', from: 'A', to: 'C', label: 'x', radius: 18, labelDistance: 30 },
              { vertex: 'C', from: 'A', to: 'B', label: `${b}°`, radius: 18, labelDistance: 32 }
            ];
        return {
          question: '다음 그림의 삼각형에서 $\\angle x$의 크기를 구하세요.',
          figure: {
            tool: 'drawTriangle',
            input: {
              vertices: [{ name: 'A', x: xA, y: yA }, { name: 'B', x: 75, y: 162 }, { name: 'C', x: 205, y: 162 }],
              angles
            }
          },
          answer: x,
          solution: `삼각형의 세 내각의 크기의 합은 $180^\\circ$이므로 $\\angle x+${a}^\\circ+${b}^\\circ=180^\\circ$에서 $\\angle x=${x}^\\circ$이다.`
        };
      } else if (form === 1) {
        const a = R.int(18, 72);
        const x = 90 - a;
        const rC = a * Math.PI / 180;
        const xB = 75, yB = 160, xC = 215, yC = 160;
        const yA = Math.round(yB - Math.min(115, (xC - xB) * Math.tan(rC)));
        const swap = R.int(0, 1);
        return {
          question: '다음 직각삼각형에서 $\\angle x$의 크기를 구하세요.',
          figure: {
            tool: 'drawTriangle',
            input: {
              vertices: [{ name: 'A', x: xB, y: yA }, { name: 'B', x: xB, y: yB }, { name: 'C', x: xC, y: yC }],
              angles: [
                { vertex: 'B', from: 'A', to: 'C', type: 'right', radius: 13 },
                { vertex: 'A', from: 'B', to: 'C', label: swap ? `${a}°` : 'x', radius: 18, labelDistance: 32 },
                { vertex: 'C', from: 'A', to: 'B', label: swap ? 'x' : `${a}°`, radius: 20, labelDistance: 34 }
              ]
            }
          },
          answer: x,
          solution: `삼각형의 세 내각의 크기의 합은 $180^\\circ$이므로 $\\angle x+90^\\circ+${a}^\\circ=180^\\circ$에서 $\\angle x=${x}^\\circ$이다.`
        };
      } else {
        const pairs = [
          [2, 3], [1, 2], [3, 2], [1, 3], [3, 4], [2, 1], [4, 5]
        ];
        const [p, q] = R.pick(pairs);
        const sumPQ = p + q;
        const kMin = Math.ceil(25 / Math.max(p, q));
        const kMax = Math.floor(135 / sumPQ);
        const k = R.int(kMin, kMax);
        const x = q * k;
        const cAngle = p * k;
        const aAngle = 180 - (p + q) * k;
        const { xA, yA } = triByAngles(x, cAngle, 78, 202, 164);
        const cTex = q === 1 ? `${p}\\angle x` : `\\frac{${p}}{${q}}\\angle x`;
        const cFigLabel = q === 1 ? `${p}x` : `(${p}/${q})x`;
        return {
          question: `다음 그림의 삼각형에서 세 내각의 크기가 각각 $${aAngle}^\\circ$, $\\angle x$, $${cTex}$일 때, $\\angle x$의 크기를 구하세요.`,
          figure: {
            tool: 'drawTriangle',
            input: {
              vertices: [{ name: 'A', x: xA, y: yA }, { name: 'B', x: 78, y: 164 }, { name: 'C', x: 202, y: 164 }],
              angles: [
                { vertex: 'A', from: 'B', to: 'C', label: `${aAngle}°`, radius: 18, labelDistance: 32 },
                { vertex: 'B', from: 'A', to: 'C', label: 'x', radius: 18, labelDistance: 30 },
                { vertex: 'C', from: 'A', to: 'B', label: cFigLabel, radius: 18, labelDistance: 36 }
              ]
            }
          },
          answer: x,
          solution: `삼각형의 세 내각의 크기의 합은 $180^\\circ$이므로 $${aAngle}^\\circ+\\angle x+${cTex}=180^\\circ$에서 $\\angle x=${x}^\\circ$이다.`
        };
      }
    }
  });
  T.push({
    id: 'polygon08',
    gen(R) {
      const a = R.int(35, 78);
      const b = R.int(35, 78);
      const sum = a + b;
      const c = R.int(Math.max(28, sum - 82), Math.min(85, sum - 25));
      const d = sum - c;
      const askWhich = R.int(0, 1);
      const ans = askWhich === 0 ? d : c;
      const lblC = askWhich === 0 ? `${c}°` : 'x';
      const lblD = askWhich === 0 ? 'x' : `${d}°`;
      return {
        question: '다음 그림에서 $\\angle x$의 크기를 구하세요.',
        figure: {
          tool: 'drawIntersectingLines',
          input: {
            points: {
              A: { x: 72, y: 62 },
              B: { x: 86, y: 172 },
              C: { x: 140, y: 118 },
              D: { x: 208, y: 58 },
              E: { x: 202, y: 172 }
            },
            lines: [
              { from: 'A', to: 'B' },
              { from: 'A', to: 'E' },
              { from: 'B', to: 'D' },
              { from: 'D', to: 'E' }
            ],
            angles: [
              { vertex: 'A', from: 'B', to: 'E', label: `${a}°`, radius: 18, labelDistance: 32 },
              { vertex: 'B', from: 'A', to: 'D', label: `${b}°`, radius: 18, labelDistance: 32 },
              { vertex: 'D', from: 'B', to: 'E', label: lblC, radius: 18, labelDistance: 32 },
              { vertex: 'E', from: 'A', to: 'D', label: lblD, radius: 18, labelDistance: 32 }
            ],
            labels: ['A', 'B', { point: 'C', x: 140, y: 102 }, 'D', 'E']
          }
        },
        answer: ans,
        solution: `맞꼭지각의 크기는 서로 같으므로 $\\triangle\\text{ABC}$와 $\\triangle\\text{DEC}$에서 $${a}^\\circ+${b}^\\circ=\\angle x+${sum - ans}^\\circ$이다. 따라서 $\\angle x=${ans}^\\circ$이다.`
      };
    }
  });
  T.push({
    id: 'polygon09',
    gen(R) {
      const halfB = R.int(16, 36);
      const angB = 2 * halfB;
      const angA = R.int(44, 145 - angB);
      const angC = 180 - angA - angB;
      const adc = angA + halfB;
      const adb = 180 - adc;
      const askMode = R.int(0, 1);
      const ans = askMode === 0 ? adb : adc;
      const { xA, yA } = triByAngles(angB, angC, 72, 208, 165);
      const t = 0.48;
      const xD = Math.round(xA + (208 - xA) * t);
      const yD = Math.round(yA + (165 - yA) * t);
      const xAngle = askMode === 0
        ? { vertex: 'D', from: 'A', to: 'B', label: 'x', radius: 16, labelDistance: 28 }
        : { vertex: 'D', from: 'B', to: 'C', label: 'x', radius: 16, labelDistance: 28 };
      return {
        question: `다음 그림과 같은 $\\triangle\\text{ABC}$에서 $\\angle\\text{ABD}=\\angle\\text{DBC}$이고 $\\angle\\text{BAD}=${angA}^\\circ$, $\\angle\\text{BCD}=${angC}^\\circ$일 때, $\\angle x$의 크기를 구하세요.`,
        figure: {
          tool: 'drawTriangle',
          input: {
            vertices: [{ name: 'A', x: xA, y: yA }, { name: 'B', x: 72, y: 165 }, { name: 'C', x: 208, y: 165 }],
            points: { D: { x: xD, y: yD } },
            segments: [{ from: 'B', to: 'D' }],
            angles: [
              { vertex: 'A', from: 'B', to: 'C', label: `${angA}°`, radius: 18, labelDistance: 32 },
              { vertex: 'C', from: 'A', to: 'B', label: `${angC}°`, radius: 18, labelDistance: 32 },
              { vertex: 'B', from: 'A', to: 'D', mark: 'dot', showArc: false, radius: 22 },
              { vertex: 'B', from: 'D', to: 'C', mark: 'dot', showArc: false, radius: 22 },
              xAngle
            ],
            labels: ['A', 'B', 'C', { point: 'D', x: xD + 12, y: yD - 4 }]
          }
        },
        answer: ans,
        solution: `$\\triangle\\text{ABC}$에서 $\\angle\\text{B}=180^\\circ-\\left(${angA}^\\circ+${angC}^\\circ\\right)=${angB}^\\circ$이므로 $\\angle\\text{ABD}=\\angle\\text{DBC}=${halfB}^\\circ$이다. 따라서 $\\angle x=${ans}^\\circ$이다.`
      };
    }
  });
  T.push({
    id: 'polygon10',
    gen(R) {
      const ratios = [
        [1, 2, 3], [1, 2, 6], [1, 3, 5], [1, 3, 6], [1, 4, 4], [1, 4, 5],
        [2, 3, 4], [2, 3, 5], [2, 3, 7], [2, 5, 5], [2, 7, 9],
        [3, 4, 5], [3, 5, 7], [3, 5, 10], [3, 7, 8],
        [4, 5, 6], [4, 5, 9], [4, 7, 7], [5, 6, 7], [5, 7, 8]
      ];
      const r = R.shuffle(R.pick(ratios));
      const sum = r[0] + r[1] + r[2];
      const unit = 180 / sum;
      const angs = r.map(v => v * unit);
      const sorted = angs.slice().sort((a, b) => a - b);
      const mode = R.int(0, 3);
      let qText, ans, solTail;
      if (mode === 0) {
        ans = sorted[0];
        qText = `삼각형의 세 내각의 크기의 비가 $${r[0]}:${r[1]}:${r[2]}$일 때, 가장 작은 내각의 크기를 구하세요.`;
        solTail = `가장 작은 내각의 크기는 $180^\\circ\\times\\frac{${Math.min(...r)}}{${sum}}=${ans}^\\circ$이다.`;
      } else if (mode === 1) {
        ans = sorted[2];
        qText = `삼각형 $\\text{ABC}$의 세 내각의 크기의 비가 $\\angle\\text{A}:\\angle\\text{B}:\\angle\\text{C}=${r[0]}:${r[1]}:${r[2]}$일 때, 이 삼각형의 가장 큰 내각의 크기를 구하세요.`;
        solTail = `가장 큰 내각의 크기는 $180^\\circ\\times\\frac{${Math.max(...r)}}{${sum}}=${ans}^\\circ$이다.`;
      } else if (mode === 2) {
        const idx = R.int(0, 2);
        const vName = ['A', 'B', 'C'][idx];
        ans = angs[idx];
        qText = `삼각형 $\\text{ABC}$에서 $\\angle\\text{A}:\\angle\\text{B}:\\angle\\text{C}=${r[0]}:${r[1]}:${r[2]}$일 때, $\\angle\\text{${vName}}$의 크기를 구하세요.`;
        solTail = `$\\angle\\text{${vName}}=180^\\circ\\times\\frac{${r[idx]}}{${sum}}=${ans}^\\circ$이다.`;
      } else {
        ans = sorted[2] - sorted[0];
        qText = `삼각형의 세 내각의 크기의 비가 $${r[0]}:${r[1]}:${r[2]}$일 때, 가장 큰 내각과 가장 작은 내각의 크기의 차를 구하세요.`;
        solTail = `가장 큰 내각은 $${sorted[2]}^\\circ$이고 가장 작은 내각은 $${sorted[0]}^\\circ$이므로 차는 $${sorted[2]}^\\circ-${sorted[0]}^\\circ=${ans}^\\circ$이다.`;
      }
      return {
        question: qText,
        answer: ans,
        solution: `삼각형의 세 내각의 크기의 합은 $180^\\circ$이고 비의 합은 $${r[0]}+${r[1]}+${r[2]}=${sum}$이므로 ${solTail}`
      };
    }
  });
  T.push({
    id: 'polygon11',
    gen(R) {
      const form = R.int(0, 2);
      const angA = R.int(32, 78);
      const angB = R.int(32, 78);
      const extC = angA + angB;
      const angC = 180 - extC;
      const { xA, yA } = triByAngles(angB, angC, 72, 185, 162);
      if (form === 0) {
        const askExt = R.int(0, 1) === 0;
        const ans = askExt ? extC : angB;
        const angles = askExt
          ? [
              { vertex: 'A', from: 'B', to: 'C', label: `${angA}°`, radius: 18, labelDistance: 32 },
              { vertex: 'B', from: 'A', to: 'C', label: `${angB}°`, radius: 18, labelDistance: 32 },
              { vertex: 'C', from: 'A', to: 'D', label: 'x', radius: 18, labelDistance: 30 }
            ]
          : [
              { vertex: 'A', from: 'B', to: 'C', label: `${angA}°`, radius: 18, labelDistance: 32 },
              { vertex: 'B', from: 'A', to: 'C', label: 'x', radius: 18, labelDistance: 30 },
              { vertex: 'C', from: 'A', to: 'D', label: `${extC}°`, radius: 18, labelDistance: 34 }
            ];
        const sol = askExt
          ? `삼각형의 한 외각의 크기는 그와 이웃하지 않는 두 내각의 크기의 합과 같으므로 $\\angle x=${angA}^\\circ+${angB}^\\circ=${extC}^\\circ$이다.`
          : `삼각형의 내각과 외각의 관계에 의하여 $\\angle x+${angA}^\\circ=${extC}^\\circ$이므로 $\\angle x=${angB}^\\circ$이다.`;
        return {
          question: '다음 삼각형에서 $\\angle x$의 크기를 구하세요.',
          figure: {
            tool: 'drawTriangle',
            input: {
              vertices: [{ name: 'A', x: xA, y: yA }, { name: 'B', x: 72, y: 162 }, { name: 'C', x: 185, y: 162 }],
              extensions: [{ from: 'B', through: 'C', length: 46, name: 'D' }],
              angles
            }
          },
          answer: ans,
          solution: sol
        };
      } else if (form === 1) {
        const extA = 180 - angA;
        return {
          question: '다음 그림에서 $\\angle x$의 크기를 구하세요.',
          figure: {
            tool: 'drawTriangle',
            input: {
              vertices: [{ name: 'A', x: xA, y: yA }, { name: 'B', x: 72, y: 162 }, { name: 'C', x: 185, y: 162 }],
              extensions: [{ from: 'B', through: 'A', length: 42, name: 'D' }],
              angles: [
                { vertex: 'A', from: 'C', to: 'D', label: `${extA}°`, radius: 18, labelDistance: 34 },
                { vertex: 'B', from: 'A', to: 'C', label: `${angB}°`, radius: 18, labelDistance: 32 },
                { vertex: 'C', from: 'A', to: 'B', label: 'x', radius: 18, labelDistance: 30 }
              ]
            }
          },
          answer: angC,
          solution: `삼각형의 한 외각의 크기는 이웃하지 않는 두 내각의 크기의 합과 같으므로 $${angB}^\\circ+\\angle x=${extA}^\\circ$에서 $\\angle x=${angC}^\\circ$이다.`
        };
      } else {
        const extB = 180 - angB;
        return {
          question: '다음 그림에서 $\\angle x$의 크기를 구하세요.',
          figure: {
            tool: 'drawTriangle',
            input: {
              vertices: [{ name: 'A', x: xA, y: yA }, { name: 'B', x: 88, y: 162 }, { name: 'C', x: 192, y: 162 }],
              extensions: [
                { from: 'C', through: 'B', length: 42, name: 'D' },
                { from: 'A', through: 'C', length: 42, name: 'E' }
              ],
              angles: [
                { vertex: 'A', from: 'B', to: 'C', label: 'x', radius: 18, labelDistance: 30 },
                { vertex: 'B', from: 'A', to: 'D', label: `${extB}°`, radius: 18, labelDistance: 34 },
                { vertex: 'C', from: 'B', to: 'E', label: `${extC}°`, radius: 18, labelDistance: 34 }
              ]
            }
          },
          answer: angA,
          solution: `$\\angle\\text{ABC}=180^\\circ-${extB}^\\circ=${angB}^\\circ$이고, 삼각형의 외각의 성질에 의하여 $\\angle x+${angB}^\\circ=${extC}^\\circ$이므로 $\\angle x=${angA}^\\circ$이다.`
        };
      }
    }
  });
  ;
  T.push({
    id: 'polygon13',
    gen(R) {
      const form = R.int(0, 1);
      if (form === 0) {
        const halfA = R.int(22, 42);
        const angA = 2 * halfA;
        const angB = R.int(32, 130 - angA);
        const extC = angA + angB;
        const angC = 180 - extC;
        const x = 180 - (angB + halfA);
        const { xA, yA } = triByAngles(angB, angC, 72, 195, 162);
        const xD = Math.round(72 + (195 - 72) * 0.42);
        return {
          question: `다음 그림에서 $\\angle\\text{BAD}=\\angle\\text{CAD}$이고 $\\angle\\text{B}=${angB}^\\circ$, $\\angle\\text{C}$의 외각의 크기가 $${extC}^\\circ$일 때, $\\angle x$의 크기를 구하세요.`,
          figure: {
            tool: 'drawTriangle',
            input: {
              vertices: [{ name: 'A', x: xA, y: yA }, { name: 'B', x: 72, y: 162 }, { name: 'C', x: 195, y: 162 }],
              points: { D: { x: xD, y: 162 } },
              extensions: [{ from: 'B', through: 'C', length: 45, name: 'E' }],
              segments: [{ from: 'A', to: 'D' }],
              angles: [
                { vertex: 'A', from: 'B', to: 'D', mark: 'dot', showArc: false, radius: 18 },
                { vertex: 'A', from: 'D', to: 'C', mark: 'dot', showArc: false, radius: 18 },
                { vertex: 'B', from: 'A', to: 'C', label: `${angB}°`, radius: 18, labelDistance: 32 },
                { vertex: 'D', from: 'A', to: 'B', label: 'x', radius: 16, labelDistance: 26 },
                { vertex: 'C', from: 'A', to: 'E', label: `${extC}°`, radius: 18, labelDistance: 34 }
              ],
              labels: ['A', 'B', { point: 'D', x: xD, y: 178 }, { point: 'C', x: 195, y: 178 }]
            }
          },
          answer: x,
          solution: `$\\triangle\\text{ABC}$에서 $\\angle\\text{BAC}+${angB}^\\circ=${extC}^\\circ$이므로 $\\angle\\text{BAC}=${angA}^\\circ$이고 $\\angle\\text{BAD}=${halfA}^\\circ$이다. $\\triangle\\text{ABD}$에서 $\\angle x=180^\\circ-\\left(${angB}^\\circ+${halfA}^\\circ\\right)=${x}^\\circ$이다.`
        };
      } else {
        const angB = R.int(28, 52);
        const halfA = R.int(22, 42);
        const adc = angB + halfA;
        const extC = angB + 2 * halfA;
        const angC = 180 - extC;
        const { xA, yA } = triByAngles(angB, angC, 68, 200, 162);
        const xD = Math.round(68 + (200 - 68) * 0.38);
        return {
          question: `다음 그림에서 $\\angle\\text{BAD}=\\angle\\text{CAD}$이고 $\\angle\\text{B}=${angB}^\\circ$, $\\angle\\text{ADC}=${adc}^\\circ$일 때, $\\angle x$의 크기를 구하세요.`,
          figure: {
            tool: 'drawTriangle',
            input: {
              vertices: [{ name: 'A', x: xA, y: yA }, { name: 'B', x: 68, y: 162 }, { name: 'C', x: 200, y: 162 }],
              points: { D: { x: xD, y: 162 } },
              extensions: [{ from: 'B', through: 'C', length: 45, name: 'E' }],
              segments: [{ from: 'A', to: 'D' }],
              angles: [
                { vertex: 'A', from: 'B', to: 'D', mark: 'dot', showArc: false, radius: 18 },
                { vertex: 'A', from: 'D', to: 'C', mark: 'dot', showArc: false, radius: 18 },
                { vertex: 'B', from: 'A', to: 'C', label: `${angB}°`, radius: 18, labelDistance: 32 },
                { vertex: 'D', from: 'A', to: 'C', label: `${adc}°`, radius: 16, labelDistance: 30 },
                { vertex: 'C', from: 'A', to: 'E', label: 'x', radius: 18, labelDistance: 30 }
              ],
              labels: ['A', 'B', { point: 'D', x: xD, y: 178 }, { point: 'C', x: 200, y: 178 }]
            }
          },
          answer: extC,
          solution: `$\\triangle\\text{ABD}$에서 $\\angle\\text{BAD}=${adc}^\\circ-${angB}^\\circ=${halfA}^\\circ$이므로 $\\angle\\text{DAC}=${halfA}^\\circ$이다. $\\triangle\\text{ADC}$에서 $\\angle x=${adc}^\\circ+${halfA}^\\circ=${extC}^\\circ$이다.`
        };
      }
    }
  });
  T.push({
    id: 'polygon14',
    gen(R) {
      const a = R.int(35, 78);
      const b = R.int(18, 45);
      const c = R.int(18, 45);
      const d = a + b + c;
      const askWhich = R.int(0, 2);
      const ans = askWhich === 0 ? d : askWhich === 1 ? a : b;
      const lblA = askWhich === 1 ? 'x' : `${a}°`;
      const lblB = askWhich === 2 ? 'x' : `${b}°`;
      const lblC = `${c}°`;
      const lblD = askWhich === 0 ? 'x' : `${d}°`;
      return {
        question: '다음 그림에서 $\\angle x$의 크기를 구하세요.',
        figure: {
          tool: 'drawPolygon',
          input: {
            vertices: [
              { name: 'A', x: 140, y: 46 },
              { name: 'B', x: 74, y: 174 },
              { name: 'D', x: 138, y: 130 },
              { name: 'C', x: 210, y: 174 }
            ],
            angles: [
              { vertex: 'A', from: 'B', to: 'C', label: lblA, radius: 18, labelDistance: 32 },
              { vertex: 'B', from: 'A', to: 'D', label: lblB, radius: 22, labelDistance: 38 },
              { vertex: 'C', from: 'A', to: 'D', label: lblC, radius: 22, labelDistance: 38 },
              { vertex: 'D', from: 'B', to: 'C', label: lblD, radius: 16, labelDistance: 28 }
            ],
            labels: ['A', 'B', 'C', { point: 'D', x: 138, y: 112 }]
          }
        },
        answer: ans,
        solution: `선분 $\\text{AD}$의 연장선을 그어 삼각형의 외각의 성질을 이용하면 $\\angle\\text{BDC}=\\angle\\text{A}+\\angle\\text{B}+\\angle\\text{C}$이므로 $${lblD.replace('°', '^\\circ')}=${lblA.replace('°', '^\\circ')}+${lblB.replace('°', '^\\circ')}+${lblC.replace('°', '^\\circ')}$에서 $\\angle x=${ans}^\\circ$이다.`
      };
    }
  });
  ;
  ;
  ;
  return {
    unit: 'm1_polygon',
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
  const K_NUM = {
    3:'삼', 4:'사', 5:'오', 6:'육', 7:'칠', 8:'팔', 9:'구', 10:'십',
    11:'십일', 12:'십이', 13:'십삼', 14:'십사', 15:'십오', 16:'십육', 17:'십칠', 18:'십팔', 19:'십구', 20:'이십',
    24:'이십사', 30:'삼십', 36:'삼십육', 40:'사십', 45:'사십오'
  };
  const polyName = (n, reg = false) => (reg ? '정' : '') + K_NUM[n] + '각형';
  const polyChoices = (R, n, reg = false, pool = [5,6,7,8,9,10,11,12,13,14,15,16,18,20]) => {
    const corr = polyName(n, reg);
    const wrongs = R.shuffle(pool.filter(x => x !== n)).map(x => polyName(x, reg));
    return H.choices(R, corr, wrongs);
  };
  function intersectLines(p1, p2, p3, p4) {
    const a1 = p2.y - p1.y, b1 = p1.x - p2.x, c1 = a1 * p1.x + b1 * p1.y;
    const a2 = p4.y - p3.y, b2 = p3.x - p4.x, c2 = a2 * p3.x + b2 * p3.y;
    const det = a1 * b2 - a2 * b1;
    return { x: Math.round((b2 * c1 - b1 * c2) / det), y: Math.round((a1 * c2 - a2 * c1) / det) };
  }
  function makeStar5(cx, cy, r, rotDeg, jitter = [0, 0, 0, 0, 0]) {
    const names = ['A', 'B', 'C', 'D', 'E'];
    const angs = [-90, -162, -234, -306, -18].map((a, i) => (a + rotDeg + jitter[i]) * Math.PI / 180);
    const P = {};
    names.forEach((nm, i) => {
      P[nm] = { x: Math.round(cx + r * Math.cos(angs[i])), y: Math.round(cy + r * Math.sin(angs[i])) };
    });
    const cyc = ['A', 'C', 'E', 'B', 'D'];
    const lines = cyc.map((u, i) => ({ from: u, to: cyc[(i + 1) % 5] }));
    const neighbors = { A: ['C', 'D'], B: ['D', 'E'], C: ['A', 'E'], D: ['A', 'B'], E: ['B', 'C'] };
    const I = {
      AC_BE: intersectLines(P.A, P.C, P.B, P.E),
      AC_BD: intersectLines(P.A, P.C, P.B, P.D),
      CE_BD: intersectLines(P.C, P.E, P.B, P.D),
      CE_AD: intersectLines(P.C, P.E, P.A, P.D),
      AD_BE: intersectLines(P.A, P.D, P.B, P.E)
    };
    return { P, I, lines, neighbors, names };
  }
  function convexVerts(cx, cy, r, rads) {
    return rads.map((deg, i) => {
      const a = deg * Math.PI / 180;
      return { name: String.fromCharCode(65 + i), x: Math.round(cx + r * Math.cos(a)), y: Math.round(cy + r * Math.sin(a)) };
    });
  }
  ;
  T.push({
    id: 'polygon52',
    gen(R) {
      let a = R.int(22, 48), b = R.int(22, 45), c = R.int(22, 45), d = R.int(22, 42);
      while (a + b + c + d >= 160 || a + b + c + d <= 125) {
        a = R.int(22, 48); b = R.int(22, 45); c = R.int(22, 45); d = R.int(22, 42);
      }
      const e = 180 - (a + b + c + d);
      const vals = [a, b, c, d, e];
      const askIdx = R.int(0, 4);
      const ans = vals[askIdx];
      const rot = R.pick([-12, -6, 0, 6, 12]);
      const st = makeStar5(145, 115, 76, rot, [0, -4, 3, -3, 4]);
      const form = R.int(0, 2);
      if (form === 0) {
        const askName = st.names[askIdx];
        const conds = st.names.map((nm, i) => i === askIdx ? null : `\\angle \\text{${nm}}=${vals[i]}^\\circ`).filter(Boolean).join(', ');
        const fig = {
          tool: 'drawGeometryScene',
          input: {
            points: st.P,
            lines: st.lines,
            labels: st.names
          }
        };
        return {
          question: `다음 그림에서 $${conds}$일 때, $\\angle \\text{${askName}}$의 크기를 구하세요. (단, 단위는 생략하고 숫자만 쓰세요.)`,
          figure: fig,
          answer: ans,
          solution: `별 모양 도형에서 다섯 꼭짓점의 각의 크기의 합은 $180^\\circ$이므로 $\\angle \\text{${askName}}=180^\\circ-\\left(${vals.filter((_, i) => i !== askIdx).map(v => v + '^\\circ').join('+')}\\right)=${ans}^\\circ$이다.`
        };
      } else {
        const angles = st.names.map((nm, i) => ({
          vertex: nm,
          from: st.neighbors[nm][0],
          to: st.neighbors[nm][1],
          label: i === askIdx ? 'x' : vals[i] + '°',
          radius: 18,
          labelDistance: 32
        }));
        const fig = {
          tool: 'drawGeometryScene',
          input: {
            points: st.P,
            lines: st.lines,
            angles,
            labels: form === 2 ? st.names : []
          }
        };
        const sumOthers = vals.filter((_, i) => i !== askIdx).map(v => v + '^\\circ').join('+');
        return {
          question: `다음 그림에서 $\\angle x$의 크기를 구하세요. (단, 단위는 생략하고 숫자만 쓰세요.)`,
          figure: fig,
          answer: ans,
          solution: `삼각형의 내각과 외각의 성질에 의하여 다섯 꼭짓점의 각의 크기의 합은 $180^\\circ$이다. 따라서 $\\angle x=180^\\circ-\\left(${sumOthers}\\right)=${ans}^\\circ$이다.`
        };
      }
    }
  });
  ;
  T.push({
    id: 'polygon54',
    gen(R) {
      const mode = R.int(0, 4);
      if (mode === 0) {
        const n = R.pick([6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
        const name = polyName(n, R.int(0, 2) === 0);
        const ans = n - 3;
        return {
          question: `${name}의 한 꼭짓점에서 그을 수 있는 대각선의 개수를 구하세요.`,
          answer: ans,
          solution: `$n$각형의 한 꼭짓점에서 그을 수 있는 대각선의 개수는 $n-3$이므로 $${n}-3=${ans}$이다.`
        };
      } else if (mode === 1) {
        const n = R.pick([5, 6, 7, 8, 9, 10, 12]);
        const ans = n - 3;
        const fig = {
          tool: 'drawPolygon',
          input: { sides: n, radius: 64, startAngle: -90 }
        };
        return {
          question: `다음 그림과 같은 다각형의 한 꼭짓점에서 그을 수 있는 대각선의 개수를 구하세요.`,
          figure: fig,
          answer: ans,
          solution: `주어진 다각형은 ${polyName(n)}이므로 한 꼭짓점에서 그을 수 있는 대각선의 개수는 $${n}-3=${ans}$이다.`
        };
      } else if (mode === 2) {
        const n = R.int(7, 20);
        const k = n - 3;
        const target = R.pick(['꼭짓점의 개수', '변의 개수', '내각의 개수']);
        return {
          question: `어떤 다각형의 한 꼭짓점에서 그을 수 있는 대각선의 개수가 $${k}$개일 때, 이 다각형의 ${H.m(target, '을를')} 구하세요.`,
          answer: n,
          solution: `구하는 다각형을 $n$각형이라 하면 $n-3=${k}$에서 $n=${n}$이다. 따라서 이 다각형의 ${target}는 $${n}$이다.`
        };
      } else if (mode === 3) {
        const n = R.int(6, 19);
        const k = n - 3;
        const ch = polyChoices(R, n, false, [5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]);
        return {
          question: `한 꼭짓점에서 그을 수 있는 대각선의 개수가 $${k}$인 다각형을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `구하는 다각형을 $n$각형이라 하면 $n-3=${k}$에서 $n=${n}$이므로 ${polyName(n)}이다.`
        };
      } else {
        const n = R.int(6, 20);
        const name = polyName(n, R.int(0, 2) === 0);
        const ans = n - 2;
        return {
          question: `${name}의 한 꼭짓점에서 대각선을 모두 그었을 때 생기는 삼각형의 개수를 구하세요.`,
          answer: ans,
          solution: `$n$각형의 한 꼭짓점에서 대각선을 모두 그었을 때 생기는 삼각형의 개수는 $n-2$이므로 $${n}-2=${ans}$이다.`
        };
      }
    }
  });
  T.push({
    id: 'polygon55',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode < 2) {
        const n = R.int(5, 20);
        const reg = R.int(0, 2) === 0;
        const name = polyName(n, reg);
        const ans = n * (n - 3) / 2;
        return {
          question: `${name}의 대각선의 개수를 구하세요.`,
          answer: ans,
          solution: `$n$각형의 대각선의 개수는 $\\frac{n(n-3)}{2}$이므로 ${name}의 대각선의 개수는 $\\frac{${n}\\times(${n}-3)}{2}=${ans}$이다.`
        };
      } else {
        const n = R.int(6, 18);
        const k = n - 3;
        const ans = n * (n - 3) / 2;
        const qForm = R.int(0, 1);
        const q = qForm === 0
          ? `한 꼭짓점에서 그을 수 있는 대각선의 개수가 $${k}$인 다각형의 대각선의 개수를 구하세요.`
          : `한 꼭짓점에서 $${k}$개의 대각선을 그을 수 있는 다각형의 대각선의 총 개수를 구하세요.`;
        return {
          question: q,
          answer: ans,
          solution: `다각형을 $n$각형이라 하면 $n-3=${k}$에서 $n=${n}$이다. 따라서 ${polyName(n)}의 대각선의 총 개수는 $\\frac{${n}\\times(${n}-3)}{2}=${ans}$이다.`
        };
      }
    }
  });
  T.push({
    id: 'polygon56',
    gen(R) {
      const n = R.int(5, 18);
      const d = n * (n - 3) / 2;
      const twoD = 2 * d;
      const mode = R.int(0, 1);
      if (mode === 0) {
        return {
          question: `다음은 대각선이 $${d}$개인 다각형을 구하는 과정입니다. $\\text{(다)}$에 알맞은 수를 구하세요.\n대각선이 $${d}$개인 다각형을 $n$각형이라 하면\n$\\frac{n(n-3)}{2}=\\text{(가)}$\n즉, $n(n-3)=\\text{(나)}=\\text{(다)}\\times ${n - 3}$이므로 $n=\\text{(다)}$`,
          answer: n,
          solution: `$\\frac{n(n-3)}{2}=${d}$에서 $n(n-3)=${twoD}=${n}\\times ${n - 3}$이므로 $n=${n}$이다. 따라서 $\\text{(다)}$에 알맞은 수는 $${n}$이다.`
        };
      } else {
        const ch = polyChoices(R, n, false, [5,6,7,8,9,10,11,12,13,14,15,16,17,18]);
        return {
          question: `대각선의 총 개수가 $${d}$개인 다각형을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `구하는 다각형을 $n$각형이라 하면 $\\frac{n(n-3)}{2}=${d}$에서 $n(n-3)=${twoD}=${n}\\times ${n - 3}$이므로 $n=${n}$, 즉 ${polyName(n)}이다.`
        };
      }
    }
  });
  T.push({
    id: 'polygon57',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const n = R.pick([5, 6, 7, 8, 9, 10, 12]);
        const name = polyName(n);
        const ans = 180 * (n - 2);
        const cx = 145, cy = 105, r = 64;
        const vertices = [];
        const segments = [];
        for (let i = 0; i < n; i++) {
          const a = (-90 + i * 360 / n) * Math.PI / 180;
          const nm = 'V' + i;
          vertices.push({ name: nm, x: Math.round(cx + r * Math.cos(a)), y: Math.round(cy + r * Math.sin(a)) });
          segments.push({ from: 'O', to: nm });
        }
        const fig = {
          tool: 'drawPolygon',
          input: {
            vertices,
            points: { O: { x: cx, y: cy } },
            segments
          }
        };
        return {
          question: `다음은 ${name}의 내각의 크기의 합을 구하는 과정입니다. $\\text{(다)}$에 알맞은 수를 구하세요.\n그림과 같이 ${name}의 내부의 한 점에서 각 꼭짓점에 선분을 그으면 $\\text{(가)}$개의 삼각형이 생긴다.\n이때 내부의 한 점에 모인 각의 크기의 합은 $\\text{(나)}^\\circ$이다.\n따라서 ${name}의 내각의 크기의 합은 $180^\\circ\\times\\text{(가)}-\\text{(나)}^\\circ=\\text{(다)}^\\circ$이다.`,
          figure: fig,
          answer: ans,
          solution: `내부의 한 점에서 각 꼭짓점에 선분을 그으면 $${n}$개의 삼각형이 생기고 내부의 한 점에 모인 각의 크기의 합은 $360^\\circ$이므로 내각의 크기의 합은 $180^\\circ\\times ${n}-360^\\circ=${ans}^\\circ$이다.`
        };
      } else if (mode === 1) {
        const n = R.int(5, 20);
        const name = polyName(n, R.int(0, 3) === 0);
        const ans = 180 * (n - 2);
        return {
          question: `${name}의 내각의 크기의 합을 구하세요. (단, 단위는 생략하고 숫자만 쓰세요.)`,
          answer: ans,
          solution: `$n$각형의 내각의 크기의 합은 $180^\\circ\\times(n-2)$이므로 ${name}의 내각의 크기의 합은 $180^\\circ\\times(${n}-2)=${ans}^\\circ$이다.`
        };
      } else {
        const n = R.int(5, 18);
        const sum = 180 * (n - 2);
        const ch = polyChoices(R, n, false, [5,6,7,8,9,10,11,12,13,14,15,16,17,18]);
        return {
          question: `내각의 크기의 합이 $${sum}^\\circ$인 다각형을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `구하는 다각형을 $n$각형이라 하면 $180^\\circ\\times(n-2)=${sum}^\\circ$에서 $n-2=${n - 2}$, $n=${n}$이므로 ${polyName(n)}이다.`
        };
      }
    }
  });
  T.push({
    id: 'polygon58',
    gen(R) {
      const variant = R.int(0, 3);
      if (variant === 0) {
        const a1 = R.int(72, 115), a2 = R.int(75, 115), a3 = R.int(70, 120);
        const ans = 360 - (a1 + a2 + a3);
        const v = [
          { name: 'A', x: 88, y: 65 },
          { name: 'B', x: 72, y: 162 },
          { name: 'C', x: 205, y: 162 },
          { name: 'D', x: 185, y: 58 }
        ];
        const useName = R.int(0, 1) === 0;
        const angles = [
          { vertex: 'A', from: 'B', to: 'D', label: a1 + '°', radius: 18, labelDistance: 32 },
          { vertex: 'B', from: 'A', to: 'C', label: a2 + '°', radius: 18, labelDistance: 32 },
          { vertex: 'D', from: 'A', to: 'C', label: a3 + '°', radius: 18, labelDistance: 32 },
          { vertex: 'C', from: 'B', to: 'D', label: useName ? '' : 'x', radius: 18, labelDistance: 30 }
        ];
        return {
          question: useName
            ? `다음 그림에서 $\\angle \\text{C}$의 크기를 구하세요. (단, 단위는 생략하고 숫자만 쓰세요.)`
            : `다음 그림에서 $\\angle x$의 크기를 구하세요. (단, 단위는 생략하고 숫자만 쓰세요.)`,
          figure: { tool: 'drawPolygon', input: { vertices: v, angles, labels: useName ? ['A', 'B', 'C', 'D'] : [] } },
          answer: ans,
          solution: `사각형의 내각의 크기의 합은 $360^\\circ$이므로 구하는 각의 크기는 $360^\\circ-\\left(${a1}^\\circ+${a2}^\\circ+${a3}^\\circ\\right)=${ans}^\\circ$이다.`
        };
      } else if (variant === 1) {
        const isPent = R.int(0, 1) === 0;
        if (!isPent) {
          const k = R.pick([[1, 2, 1, 2], [1, 3, 1, 3], [1, 2, 2, 3], [1, 1, 2, 2], [1, 2, 3, 3]]);
          const sumK = k[0] + k[1] + k[2] + k[3];
          const x = 360 / sumK;
          const v = [
            { name: 'A', x: 145, y: 58 },
            { name: 'B', x: 65, y: 110 },
            { name: 'C', x: 145, y: 162 },
            { name: 'D', x: 225, y: 110 }
          ];
          const lbl = (c) => c === 1 ? 'x' : c + 'x';
          const angles = [
            { vertex: 'A', from: 'B', to: 'D', label: lbl(k[1]), radius: 16, labelDistance: 28 },
            { vertex: 'B', from: 'A', to: 'C', label: lbl(k[0]), radius: 18, labelDistance: 30 },
            { vertex: 'C', from: 'B', to: 'D', label: lbl(k[3]), radius: 16, labelDistance: 28 },
            { vertex: 'D', from: 'A', to: 'C', label: lbl(k[2]), radius: 18, labelDistance: 30 }
          ];
          const eqStr = k.map(c => c === 1 ? '\\angle x' : c + '\\angle x').join('+');
          return {
            question: `다음 그림의 사각형에서 $\\angle x$의 크기를 구하세요. (단, 단위는 생략하고 숫자만 쓰세요.)`,
            figure: { tool: 'drawPolygon', input: { vertices: v, angles } },
            answer: x,
            solution: `사각형의 내각의 크기의 합은 $360^\\circ$이므로 $${eqStr}=360^\\circ$, $${sumK}\\angle x=360^\\circ$에서 $\\angle x=${x}^\\circ$이다.`
          };
        } else {
          const x = R.int(26, 42);
          const sum3 = 540 - 5 * x;
          const a1 = R.int(100, 125);
          const a2 = R.int(105, 130);
          const a3 = sum3 - a1 - a2;
          const v = convexVerts(145, 115, 68, [-75, -155, 145, 85, 15]);
          const angles = [
            { vertex: 'A', from: 'E', to: 'B', label: 'x', radius: 16, labelDistance: 28 },
            { vertex: 'B', from: 'A', to: 'C', label: a1 + '°', radius: 16, labelDistance: 30 },
            { vertex: 'C', from: 'B', to: 'D', label: '2x', radius: 16, labelDistance: 28 },
            { vertex: 'D', from: 'C', to: 'E', label: '2x', radius: 16, labelDistance: 28 },
            { vertex: 'E', from: 'D', to: 'A', label: a2 + '°', radius: 16, labelDistance: 30 }
          ];
          const x6 = R.int(55, 78);
          const rem6 = 720 - 5 * x6;
          const b1 = R.int(105, 125), b2 = R.int(110, 130), b3 = rem6 - b1 - b2;
          const v6 = convexVerts(145, 115, 68, [-70, -145, 165, 110, 55, -5]);
          const ang6 = [
            { vertex: 'A', from: 'F', to: 'B', label: 'x', radius: 15, labelDistance: 27 },
            { vertex: 'B', from: 'A', to: 'C', label: b1 + '°', radius: 15, labelDistance: 29 },
            { vertex: 'C', from: 'B', to: 'D', label: '2x', radius: 15, labelDistance: 28 },
            { vertex: 'D', from: 'C', to: 'E', label: '2x', radius: 15, labelDistance: 28 },
            { vertex: 'E', from: 'D', to: 'F', label: b2 + '°', radius: 15, labelDistance: 29 },
            { vertex: 'F', from: 'E', to: 'A', label: b3 + '°', radius: 15, labelDistance: 29 }
          ];
          return {
            question: `다음 그림의 육각형에서 $\\angle x$의 크기를 구하세요. (단, 단위는 생략하고 숫자만 쓰세요.)`,
            figure: { tool: 'drawPolygon', input: { vertices: v6, angles: ang6 } },
            answer: x6,
            solution: `육각형의 내각의 크기의 합은 $720^\\circ$이므로 $\\angle x+${b1}^\\circ+2\\angle x+2\\angle x+${b2}^\\circ+${b3}^\\circ=720^\\circ$에서 $5\\angle x=${5 * x6}^\\circ$, $\\angle x=${x6}^\\circ$이다.`
          };
        }
      } else if (variant === 2) {
        const ext = R.int(75, 115);
        const intC = 180 - ext;
        const a1 = R.int(75, 110), a2 = R.int(100, 135);
        const ans = 360 - (a1 + a2 + intC);
        const v = [
          { name: 'A', x: 118, y: 55 },
          { name: 'B', x: 75, y: 92 },
          { name: 'C', x: 68, y: 162 },
          { name: 'D', x: 185, y: 162 }
        ];
        const fig = {
          tool: 'drawPolygon',
          input: {
            vertices: v,
            extensions: [{ from: 'C', through: 'D', length: 42, name: 'E' }],
            angles: [
              { vertex: 'A', from: 'B', to: 'D', label: a1 + '°', radius: 16, labelDistance: 29 },
              { vertex: 'B', from: 'A', to: 'C', label: a2 + '°', radius: 16, labelDistance: 30 },
              { vertex: 'C', from: 'B', to: 'D', label: 'x', radius: 16, labelDistance: 28 },
              { vertex: 'D', from: 'A', to: 'E', label: ext + '°', radius: 16, labelDistance: 31 }
            ]
          }
        };
        return {
          question: `다음 그림에서 $\\angle x$의 크기를 구하세요. (단, 단위는 생략하고 숫자만 쓰세요.)`,
          figure: fig,
          answer: ans,
          solution: `외각이 $${ext}^\\circ$인 꼭짓점의 내각의 크기는 $180^\\circ-${ext}^\\circ=${intC}^\\circ$이고, 사각형의 내각의 크기의 합은 $360^\\circ$이므로 $\\angle x=360^\\circ-\\left(${a1}^\\circ+${a2}^\\circ+${intC}^\\circ\\right)=${ans}^\\circ$이다.`
        };
      } else {
        const n = R.pick([5, 6]);
        const sumTotal = 180 * (n - 2);
        const known = [];
        for (let i = 0; i < n - 2; i++) known.push(R.int(n === 5 ? 95 : 108, n === 5 ? 120 : 132));
        const lastKnown = R.int(n === 5 ? 95 : 108, n === 5 ? 120 : 132);
        known.push(lastKnown);
        const ans = sumTotal - known.reduce((s, v) => s + v, 0);
        const degs = n === 5 ? [-90, -162, 126, 54, -18] : [-115, -65, -10, 65, 130, 175];
        const v = convexVerts(145, 115, 68, degs);
        const angles = v.map((pt, i) => ({
          vertex: pt.name,
          from: v[(i + n - 1) % n].name,
          to: v[(i + 1) % n].name,
          label: i === n - 1 ? 'x' : known[i] + '°',
          radius: 15,
          labelDistance: 28
        }));
        return {
          question: `다음 그림의 ${polyName(n)}에서 $\\angle x$의 크기를 구하세요. (단, 단위는 생략하고 숫자만 쓰세요.)`,
          figure: { tool: 'drawPolygon', input: { vertices: v, angles } },
          answer: ans,
          solution: `${polyName(n)}의 내각의 크기의 합은 $${sumTotal}^\\circ$이므로 $\\angle x=${sumTotal}^\\circ-\\left(${known.map(k => k + '^\\circ').join('+')}\\right)=${ans}^\\circ$이다.`
        };
      }
    }
  });
  ;
  T.push({
    id: 'polygon60',
    gen(R) {
      const variant = R.int(0, 4);
      if (variant === 0) {
        const n = R.int(4, 20);
        const name = polyName(n, R.int(0, 2) === 0);
        return {
          question: `${name}의 외각의 크기의 합을 구하세요. (단, 단위는 생략하고 숫자만 쓰세요.)`,
          answer: 360,
          solution: `모든 다각형의 외각의 크기의 합은 항상 $360^\\circ$이므로 ${name}의 외각의 크기의 합은 $360^\\circ$이다.`
        };
      } else if (variant === 1) {
        const sub = R.int(0, 1);
        const v = [
          { name: 'A', x: 142, y: 68 },
          { name: 'B', x: 88, y: 155 },
          { name: 'C', x: 198, y: 155 }
        ];
        if (sub === 0) {
          const e1 = R.int(105, 140), e2 = R.int(105, 140);
          const ans = 360 - (e1 + e2);
          const fig = {
            tool: 'drawTriangle',
            input: {
              vertices: v,
              extensions: [
                { from: 'C', through: 'A', length: 36, name: 'D' },
                { from: 'A', through: 'B', length: 36, name: 'E' },
                { from: 'B', through: 'C', length: 36, name: 'F' }
              ],
              angles: [
                { vertex: 'A', from: 'D', to: 'B', label: 'x', radius: 16, labelDistance: 28 },
                { vertex: 'B', from: 'E', to: 'C', label: e1 + '°', radius: 16, labelDistance: 31 },
                { vertex: 'C', from: 'A', to: 'F', label: e2 + '°', radius: 16, labelDistance: 31 }
              ]
            }
          };
          return {
            question: `다음 그림에서 $\\angle x$의 크기를 구하세요. (단, 단위는 생략하고 숫자만 쓰세요.)`,
            figure: fig,
            answer: ans,
            solution: `다각형의 외각의 크기의 합은 $360^\\circ$이므로 $\\angle x+${e1}^\\circ+${e2}^\\circ=360^\\circ$에서 $\\angle x=${ans}^\\circ$이다.`
          };
        } else {
          const intA = R.int(55, 85);
          const extA = 180 - intA;
          const extB = R.int(115, 148);
          const ans = 360 - (extA + extB);
          const fig = {
            tool: 'drawTriangle',
            input: {
              vertices: v,
              extensions: [
                { from: 'C', through: 'A', length: 36, name: 'D' },
                { from: 'A', through: 'B', length: 36, name: 'E' },
                { from: 'B', through: 'C', length: 36, name: 'F' }
              ],
              angles: [
                { vertex: 'A', from: 'B', to: 'C', label: intA + '°', radius: 16, labelDistance: 30 },
                { vertex: 'B', from: 'E', to: 'C', label: extB + '°', radius: 16, labelDistance: 31 },
                { vertex: 'C', from: 'A', to: 'F', label: 'x', radius: 16, labelDistance: 28 }
              ],
              labels: ['A', 'B', 'C']
            }
          };
          return {
            question: `다음 그림에서 $\\angle x$의 크기를 구하세요. (단, 단위는 생략하고 숫자만 쓰세요.)`,
            figure: fig,
            answer: ans,
            solution: `$\\angle \\text{A}$의 외각의 크기는 $180^\\circ-${intA}^\\circ=${extA}^\\circ$이고 외각의 크기의 합은 $360^\\circ$이므로 $${extA}^\\circ+${extB}^\\circ+\\angle x=360^\\circ$에서 $\\angle x=${ans}^\\circ$이다.`
          };
        }
      } else if (variant === 2) {
        const hasRight = R.int(0, 1) === 0;
        const e1 = R.int(60, 90), e2 = R.int(75, 105), e3 = hasRight ? 90 : R.int(75, 105);
        const ans = 360 - (e1 + e2 + e3);
        const v = [
          { name: 'A', x: 88, y: 68 },
          { name: 'B', x: 75, y: 158 },
          { name: 'C', x: 192, y: 158 },
          { name: 'D', x: 178, y: 74 }
        ];
        const ext = [
          { from: 'B', through: 'A', length: 34, name: 'E1' },
          { from: 'C', through: 'B', length: 34, name: 'E2' },
          { from: 'D', through: 'C', length: 34, name: 'E3' },
          { from: 'A', through: 'D', length: 34, name: 'E4' }
        ];
        const angles = [
          { vertex: 'A', from: 'E1', to: 'D', label: e1 + '°', radius: 15, labelDistance: 28 },
          { vertex: 'B', from: 'E2', to: 'A', label: hasRight ? '' : e3 + '°', type: hasRight ? 'right' : 'arc', radius: 14, labelDistance: 28 },
          { vertex: 'C', from: 'E3', to: 'B', label: 'x', radius: 15, labelDistance: 26 },
          { vertex: 'D', from: 'E4', to: 'C', label: e2 + '°', radius: 15, labelDistance: 28 }
        ];
        return {
          question: `다음 그림에서 $\\angle x$의 크기를 구하세요. (단, 단위는 생략하고 숫자만 쓰세요.)`,
          figure: { tool: 'drawPolygon', input: { vertices: v, extensions: ext, angles } },
          answer: ans,
          solution: `사각형의 외각의 크기의 합은 $360^\\circ$이므로 $${e1}^\\circ+${e2}^\\circ+${e3}^\\circ+\\angle x=360^\\circ$에서 $\\angle x=${ans}^\\circ$이다.`
        };
      } else {
        const n = R.pick([5, 6]);
        const exts = [];
        for (let i = 0; i < n - 1; i++) exts.push(R.int(n === 5 ? 52 : 42, n === 5 ? 82 : 70));
        const ans = 360 - exts.reduce((s, v) => s + v, 0);
        const degs = n === 5 ? [-90, -162, 126, 54, -18] : [-90, -150, 150, 90, 30, -30];
        const v = convexVerts(145, 115, 60, degs);
        const extensions = v.map((pt, i) => ({
          from: v[(i + n - 1) % n].name,
          through: pt.name,
          length: 32,
          name: 'E' + i
        }));
        const angles = v.map((pt, i) => ({
          vertex: pt.name,
          from: 'E' + i,
          to: v[(i + 1) % n].name,
          label: i === 0 ? 'x' : exts[i - 1] + '°',
          radius: 14,
          labelDistance: 26
        }));
        return {
          question: `다음 그림과 같은 ${polyName(n)}에서 $\\angle x$의 크기를 구하세요. (단, 단위는 생략하고 숫자만 쓰세요.)`,
          figure: { tool: 'drawPolygon', input: { vertices: v, extensions, angles } },
          answer: ans,
          solution: `다각형의 외각의 크기의 합은 $360^\\circ$이므로 $\\angle x+${exts.map(e => e + '^\\circ').join('+')}=360^\\circ$에서 $\\angle x=${ans}^\\circ$이다.`
        };
      }
    }
  });
  ;
  ;
  ;
  ;
  return {
    unit: 'm1_polygon',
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

  function triByAngles(angB, angC, xB, xC, yBase) {
    const bRad = angB * Math.PI / 180;
    const cRad = angC * Math.PI / 180;
    const L = xC - xB;
    const sinA = Math.sin(bRad + cRad);
    const cLen = L * Math.sin(cRad) / (sinA || 0.5);
    const xA = Math.round(xB + cLen * Math.cos(bRad));
    const yA = Math.round(yBase - cLen * Math.sin(bRad));
    return { xA: Math.max(40, Math.min(240, xA)), yA: Math.max(35, Math.min(130, yA)) };
  }

  ;

  ;


  T.push({
    id: 'h10polygon01',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const ratios = R.pick([
          [2, 3, 4], [2, 3, 5], [3, 4, 5], [1, 2, 3], [3, 5, 7],
          [4, 5, 9], [2, 4, 9], [3, 4, 8], [1, 3, 5], [2, 5, 8], [3, 5, 10], [4, 7, 9]
        ]);
        const s = ratios[0] + ratios[1] + ratios[2];
        const unit = 180 / s;
        const a1 = ratios[0] * unit, a2 = ratios[1] * unit, a3 = ratios[2] * unit;
        const ask = R.int(1, 3);
        const ans = ask === 1 ? a3 - a1 : ask === 2 ? 180 - a1 : 180 - a3;
        const askStr = ask === 1 ? '가장 큰 내각의 크기에서 가장 작은 내각의 크기를 뺀 값' :
                       ask === 2 ? '이 삼각형의 외각 중 가장 큰 외각의 크기' :
                       '이 삼각형의 외각 중 가장 작은 외각의 크기';
        return {
          question: `삼각형 $ABC$의 세 내각의 크기의 비가 $\\angle A:\\angle B:\\angle C=${ratios[0]}:${ratios[1]}:${ratios[2]}$일 때, ${askStr}${H.josa(askStr, '은는')} 몇 도인지 구하세요.`,
          answer: ans,
          solution: `삼각형의 세 내각의 크기의 합은 $180^{\\circ}$이므로 세 내각의 크기는 각각 $${a1}^{\\circ}$, $${a2}^{\\circ}$, $${a3}^{\\circ}$이다. 따라서 구하는 각의 크기는 $${ans}^{\\circ}$이므로 $${ans}$이다.`
        };
      }
      if (mode === 2) {
        const dot = R.int(15, 28);
        const bad = R.int(48, 76);
        const bcd = 180 - bad - 2 * dot;
        const bdc = 180 - dot - bcd;
        return {
          question: `다음 그림과 같은 $\\triangle ABC$에서 $\\angle ABD=\\angle DBC$이고 $\\angle BDC=${bdc}^{\\circ}$, $\\angle BCD=${bcd}^{\\circ}$일 때, $\\angle BAD$의 크기는 몇 도인지 구하세요.`,
          figure: {
            tool: 'drawTriangle',
            input: {
              vertices: [{ name: 'A', x: 145, y: 48 }, { name: 'B', x: 68, y: 162 }, { name: 'C', x: 192, y: 162 }],
              points: { D: { x: 170, y: 108 } },
              segments: [{ from: 'B', to: 'D' }],
              angles: [
                { vertex: 'B', from: 'A', to: 'D', mark: 'dot', showArc: false, radius: 22 },
                { vertex: 'B', from: 'D', to: 'C', mark: 'dot', showArc: false, radius: 22 },
                { vertex: 'D', from: 'B', to: 'C', label: `${bdc}°`, radius: 16, labelDistance: 28 },
                { vertex: 'C', from: 'A', to: 'B', label: `${bcd}°`, radius: 18, labelDistance: 30 }
              ],
              labels: ['A', 'B', 'C', 'D']
            }
          },
          answer: bad,
          solution: `$\\triangle DBC$에서 $\\angle DBC=180^{\\circ}-(${bdc}^{\\circ}+${bcd}^{\\circ})=${dot}^{\\circ}$이므로 $\\angle ABC=2\\times${dot}^{\\circ}=${2 * dot}^{\\circ}$이다. 따라서 $\\triangle ABC$에서 $\\angle BAD=180^{\\circ}-(${2 * dot}^{\\circ}+${bcd}^{\\circ})=${bad}^{\\circ}$이므로 $${bad}$이다.`
        };
      }
      const x = R.int(18, 32);
      const c1 = R.int(1, 2), d1 = R.int(5, 25);
      const c2 = R.int(2, 3), d2 = R.int(-15, 15);
      const a1 = c1 * x + d1, a2 = c2 * x + d2, a3 = 180 - a1 - a2;
      const e1 = H.poly([[c1, 'x'], [d1, '']]);
      const e2 = H.poly([[c2, 'x'], [d2, '']]);
      return {
        question: `다음 그림과 같은 $\\triangle ABC$에서 $\\angle A=\\left(${e1}\\right)^{\\circ}$, $\\angle B=\\left(${e2}\\right)^{\\circ}$, $\\angle C=${a3}^{\\circ}$일 때, $x$의 값을 구하세요.`,
        figure: {
          tool: 'drawTriangle',
          input: {
            vertices: [{ name: 'A', x: 135, y: 48 }, { name: 'B', x: 70, y: 162 }, { name: 'C', x: 205, y: 162 }],
            angles: [
              { vertex: 'A', from: 'B', to: 'C', label: `${e1}°`, radius: 18, labelDistance: 32 },
              { vertex: 'B', from: 'A', to: 'C', label: `${e2}°`, radius: 18, labelDistance: 34 },
              { vertex: 'C', from: 'A', to: 'B', label: `${a3}°`, radius: 18, labelDistance: 30 }
            ],
            labels: ['A', 'B', 'C']
          }
        },
        answer: x,
        solution: `삼각형의 세 내각의 크기의 합은 $180^{\\circ}$이므로 $\\left(${e1}\\right)+\\left(${e2}\\right)+${a3}=180$이다. 정리하면 $${c1 + c2}x=${(c1 + c2) * x}$이므로 $x=${x}$이다.`
      };
    }
  });


  T.push({
    id: 'h10polygon02',
    gen(R) {
      const mode = R.int(1, 3);
      const fig = (la, lb, lc, ld) => ({
        tool: 'drawPolygon',
        input: {
          vertices: [
            { name: 'A', x: 140, y: 48 },
            { name: 'B', x: 72, y: 172 },
            { name: 'D', x: 138, y: 128 },
            { name: 'C', x: 208, y: 172 }
          ],
          angles: [
            { vertex: 'A', from: 'B', to: 'C', label: la, radius: 18, labelDistance: 32 },
            { vertex: 'B', from: 'A', to: 'D', label: lb, radius: 22, labelDistance: 38 },
            { vertex: 'C', from: 'A', to: 'D', label: lc, radius: 22, labelDistance: 38 },
            { vertex: 'D', from: 'B', to: 'C', label: ld, radius: 16, labelDistance: 28 }
          ],
          labels: ['A', 'B', 'C', { point: 'D', x: 138, y: 112 }]
        }
      });

      if (mode === 1) {
        const x = R.int(15, 32);
        const c1 = R.int(1, 2), d1 = R.int(5, 20);
        const c2 = R.int(1, 2), d2 = R.int(5, 18);
        const b = R.int(20, 42);
        const aVal = c1 * x + d1, cVal = c2 * x + d2;
        const dVal = aVal + b + cVal;
        const p1 = H.poly([[c1, 'x'], [d1, '']]);
        const p2 = H.poly([[c2, 'x'], [d2, '']]);
        return {
          question: `다음 그림에서 $\\angle A=\\left(${p1}\\right)^{\\circ}$, $\\angle B=${b}^{\\circ}$, $\\angle C=\\left(${p2}\\right)^{\\circ}$이고 $\\angle BDC=${dVal}^{\\circ}$일 때, $x$의 값을 구하세요.`,
          figure: fig(`${p1}°`, `${b}°`, `${p2}°`, `${dVal}°`),
          answer: x,
          solution: `오목사각형의 성질에 의하여 $\\left(${p1}\\right)+${b}+\\left(${p2}\\right)=${dVal}$이다. 정리하면 $${c1 + c2}x=${(c1 + c2) * x}$이므로 $x=${x}$이다.`
        };
      }

      if (mode === 2) {
        const ratioPool = [
          [3, 1, 2], [4, 2, 3], [5, 2, 3], [3, 2, 4], [4, 1, 3],
          [5, 3, 2], [4, 3, 2], [5, 2, 4], [3, 1, 4], [5, 3, 4]
        ];
        const [r1, r2, r3] = R.pick(ratioPool);
        const k = R.int(10, 16);
        const a = r1 * k, b = r2 * k, c = r3 * k;
        const d = a + b + c;
        const ans = a - b;
        return {
          question: `다음 그림에서 $\\angle A:\\angle B:\\angle C=${r1}:${r2}:${r3}$이고 $\\angle BDC=${d}^{\\circ}$일 때, $\\angle A-\\angle B$의 크기는 몇 도인지 구하세요.`,
          figure: fig('', '', '', `${d}°`),
          answer: ans,
          solution: `$\\angle A+\\angle B+\\angle C=\\angle BDC=${d}^{\\circ}$이므로 비례배분하면 $\\angle A=${a}^{\\circ}$, $\\angle B=${b}^{\\circ}$, $\\angle C=${c}^{\\circ}$이다. 따라서 $\\angle A-\\angle B=${a}^{\\circ}-${b}^{\\circ}=${ans}^{\\circ}$이므로 $${ans}$이다.`
        };
      }

      const a = R.int(35, 65), b = R.int(22, 42), c = R.int(22, 42);
      const d = a + b + c;
      const ask = R.int(0, 1);
      const ans = ask === 0 ? d : b + c;
      if (ask === 0) {
        return {
          question: `다음 그림에서 $\\angle A=${a}^{\\circ}$, $\\angle B=${b}^{\\circ}$, $\\angle C=${c}^{\\circ}$일 때, $\\angle BDC$의 크기는 몇 도인지 구하세요.`,
          figure: fig(`${a}°`, `${b}°`, `${c}°`, 'x'),
          answer: ans,
          solution: `직선 $AD$를 그어 삼각형의 외각의 성질을 이용하면 $\\angle BDC=\\angle A+\\angle B+\\angle C=${a}^{\\circ}+${b}^{\\circ}+${c}^{\\circ}=${ans}^{\\circ}$이므로 $${ans}$이다.`
        };
      }
      return {
        question: `다음 그림에서 $\\angle A=${a}^{\\circ}$, $\\angle BDC=${d}^{\\circ}$일 때, $\\angle B+\\angle C$의 크기는 몇 도인지 구하세요.`,
        figure: fig(`${a}°`, '', '', `${d}°`),
        answer: ans,
        solution: `$\\angle A+\\angle B+\\angle C=\\angle BDC$이므로 $\\angle B+\\angle C=${d}^{\\circ}-${a}^{\\circ}=${ans}^{\\circ}$이다. 따라서 $${ans}$이다.`
      };
    }
  });


  ;


  T.push({
    id: 'h10polygon04',
    gen(R) {
      const form = R.int(0, 2);
      if (form === 0) {
        const x = R.int(22, 40);
        const c = R.int(15, 38);
        const b = x + c;
        const { xA, yA } = triByAngles(x, b, 70, 195, 162);
        return {
          question: `다음 그림의 삼각형 $ABC$에서 $\\angle B=x^{\\circ}$, $\\angle C=${b}^{\\circ}$이고 $\\angle A$의 외각의 크기가 $\\left(2x+${c}\\right)^{\\circ}$일 때, $x$의 값을 구하세요.`,
          figure: {
            tool: 'drawTriangle',
            input: {
              vertices: [{ name: 'A', x: xA, y: yA }, { name: 'B', x: 70, y: 162 }, { name: 'C', x: 195, y: 162 }],
              extensions: [{ from: 'B', through: 'A', length: 44, name: 'D' }],
              angles: [
                { vertex: 'B', from: 'A', to: 'C', label: 'x°', radius: 18, labelDistance: 32 },
                { vertex: 'C', from: 'A', to: 'B', label: `${b}°`, radius: 18, labelDistance: 32 },
                { vertex: 'A', from: 'C', to: 'D', label: `2x+${c}°`, radius: 15, labelDistance: 38, dx: 12, dy: -4 }
              ],
              labels: [
                { point: 'A', x: xA - 16, y: yA + 2 },
                { point: 'B', x: 56, y: 166 },
                { point: 'C', x: 208, y: 166 }
              ]
            }
          },
          answer: x,
          solution: `삼각형의 한 외각의 크기는 그와 이웃하지 않는 두 내각의 크기의 합과 같으므로 $x+${b}=2x+${c}$에서 $x=${x}$이다.`
        };
      }
      if (form === 1) {
        const k = R.pick([2, 3]);
        const x = R.int(16, 32);
        const c = R.int(12, 38);
        const extC = (k + 1) * x + c;
        const angB = x + c, angC = Math.max(30, 180 - extC);
        const { xA, yA } = triByAngles(angB, angC, 75, 185, 165);
        return {
          question: `다음 그림의 삼각형 $ABC$에서 $\\angle A=${k}x^{\\circ}$, $\\angle B=\\left(x+${c}\\right)^{\\circ}$이고 $\\angle C$의 외각의 크기가 $${extC}^{\\circ}$일 때, $x$의 값을 구하세요.`,
          figure: {
            tool: 'drawTriangle',
            input: {
              vertices: [{ name: 'A', x: xA, y: yA }, { name: 'B', x: 75, y: 165 }, { name: 'C', x: 185, y: 165 }],
              extensions: [{ from: 'B', through: 'C', length: 48, name: 'D' }],
              angles: [
                { vertex: 'A', from: 'B', to: 'C', label: `${k}x°`, radius: 16, labelDistance: 32 },
                { vertex: 'B', from: 'A', to: 'C', label: `x+${c}°`, radius: 16, labelDistance: 38, dx: 4, dy: -4 },
                { vertex: 'C', from: 'A', to: 'D', label: `${extC}°`, radius: 16, labelDistance: 34, dx: 6, dy: -4 }
              ],
              labels: [
                { point: 'A', x: xA, y: yA - 14 },
                { point: 'B', x: 60, y: 168 },
                { point: 'C', x: 185, y: 182 }
              ]
            }
          },
          answer: x,
          solution: `삼각형의 외각의 성질에 의하여 $${k}x+\\left(x+${c}\\right)=${extC}$이므로 $${k + 1}x=${(k + 1) * x}$에서 $x=${x}$이다.`
        };
      }
      const x = R.int(22, 36);
      const d1 = R.int(10, 25);
      const d2 = R.int(15, 35);
      const a = x + d1;
      const extC = 3 * x - d2;
      const b = extC - a;
      const { xA, yA } = triByAngles(Math.max(25, b), Math.max(25, 180 - extC), 75, 185, 165);
      return {
        question: `다음 그림의 삼각형 $ABC$에서 $\\angle A=\\left(x+${d1}\\right)^{\\circ}$, $\\angle B=${b}^{\\circ}$이고 $\\angle C$의 외각의 크기가 $\\left(3x-${d2}\\right)^{\\circ}$일 때, $x$의 값을 구하세요.`,
        figure: {
          tool: 'drawTriangle',
          input: {
            vertices: [{ name: 'A', x: xA, y: yA }, { name: 'B', x: 75, y: 165 }, { name: 'C', x: 185, y: 165 }],
            extensions: [{ from: 'B', through: 'C', length: 48, name: 'D' }],
            angles: [
              { vertex: 'A', from: 'B', to: 'C', label: `x+${d1}°`, radius: 16, labelDistance: 34 },
              { vertex: 'B', from: 'A', to: 'C', label: `${b}°`, radius: 16, labelDistance: 32 },
              { vertex: 'C', from: 'A', to: 'D', label: `3x-${d2}°`, radius: 15, labelDistance: 38, dx: 12, dy: -4 }
            ],
            labels: [
              { point: 'A', x: xA, y: yA - 14 },
              { point: 'B', x: 60, y: 168 },
              { point: 'C', x: 185, y: 182 }
            ]
          }
        },
        answer: x,
        solution: `삼각형의 외각의 성질에 의하여 $\\left(x+${d1}\\right)+${b}=3x-${d2}$이므로 $2x=${2 * x}$에서 $x=${x}$이다.`
      };
    }
  });


  ;


  ;


  ;


  ;

  return { unit:'m1_polygon', types:T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h10polygon01","h10polygon02","h10polygon04"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const PN = {3:'삼각형',4:'사각형',5:'오각형',6:'육각형',7:'칠각형',8:'팔각형',9:'구각형',10:'십각형',11:'십일각형',12:'십이각형',13:'십삼각형',14:'십사각형',15:'십오각형',16:'십육각형',17:'십칠각형',18:'십팔각형',19:'십구각형',20:'이십각형',24:'이십사각형',30:'삼십각형',36:'삼십육각형',40:'사십각형',45:'사십오각형'};
  const RPN = (n) => '정' + PN[n];


  ;


  T.push({
    id: 'polygonx02',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {



        const a = R.int(85, 115), d = R.int(80, 115), b = R.int(30, 52), c = R.int(30, 52);
        const x = a + b + c + d - 180;
        const k = R.int(10, 40);
        const sumBD = b + c;
        return {
          question: `다음 그림에서 $\\angle \\mathrm{A}=${a}^\\circ$, $\\angle \\mathrm{D}=${d}^\\circ$, $\\angle \\mathrm{E}=${x}^\\circ$일 때, $\\angle \\mathrm{B}+\\angle \\mathrm{C}$의 크기는 몇 도인지 구하세요.`,
          figure: {
            tool: 'drawPolygon',
            input: {
              vertices: [
                { name: 'A', x: 92, y: 58 },
                { name: 'B', x: 70, y: 170 },
                { name: 'E', x: 135, y: 128 },
                { name: 'C', x: 198, y: 170 },
                { name: 'D', x: 185, y: 52 }
              ],
              angles: [
                { vertex: 'A', from: 'B', to: 'D', label: `${a}°`, radius: 18, labelDistance: 32 },
                { vertex: 'D', from: 'A', to: 'C', label: `${d}°`, radius: 18, labelDistance: 32 },
                { vertex: 'E', from: 'B', to: 'C', label: `${x}°`, radius: 16, labelDistance: 28 },
                { vertex: 'B', from: 'A', to: 'E', radius: 18 },
                { vertex: 'C', from: 'E', to: 'D', radius: 18 }
              ],
              labels: ['A', 'B', 'C', 'D', { point: 'E', x: 135, y: 112 }]
            }
          },
          answer: sumBD,
          solution: `두 점 $\\mathrm{B}$, $\\mathrm{C}$를 이으면 사각형 $\\mathrm{ABCD}$의 내각의 크기의 합은 $360^\\circ$이고 $\\triangle \\mathrm{EBC}$에서 $\\angle \\mathrm{EBC}+\\angle \\mathrm{ECB}=180^\\circ-${x}^\\circ=${180 - x}^\\circ$이다. 따라서 ${a}^\\circ+${d}^\\circ+\\angle \\mathrm{B}+\\angle \\mathrm{C}+${180 - x}^\\circ=360^\\circ$에서 $\\angle \\mathrm{B}+\\angle \\mathrm{C}=${sumBD}^\\circ$이므로 $${sumBD}$이다.`
        };
      }
      if (mode === 2) {

        const a = R.int(95, 125), b = R.int(95, 125), f = R.int(90, 120), c = R.int(55, 80), e = R.int(50, 75);
        const x = a + b + f + c + e - 360;
        const ans = a + f;
        return {
          question: `다음 그림에서 $\\angle \\mathrm{B}=${b}^\\circ$, $\\angle \\mathrm{C}=${c}^\\circ$, $\\angle \\mathrm{D}=${x}^\\circ$, $\\angle \\mathrm{E}=${e}^\\circ$일 때, $\\angle \\mathrm{A}+\\angle \\mathrm{F}$의 크기는 몇 도인지 구하세요.`,
          figure: {
            tool: 'drawPolygon',
            input: {
              vertices: [
                { name: 'A', x: 135, y: 45 },
                { name: 'B', x: 75, y: 92 },
                { name: 'C', x: 92, y: 172 },
                { name: 'D', x: 138, y: 135 },
                { name: 'E', x: 180, y: 172 },
                { name: 'F', x: 198, y: 88 }
              ],
              angles: [
                { vertex: 'B', from: 'A', to: 'C', label: `${b}°`, radius: 16, labelDistance: 30 },
                { vertex: 'C', from: 'B', to: 'D', label: `${c}°`, radius: 16, labelDistance: 28 },
                { vertex: 'D', from: 'C', to: 'E', label: `${x}°`, radius: 15, labelDistance: 26 },
                { vertex: 'E', from: 'D', to: 'F', label: `${e}°`, radius: 16, labelDistance: 28 },
                { vertex: 'A', from: 'B', to: 'F', radius: 16 },
                { vertex: 'F', from: 'A', to: 'E', radius: 16 }
              ],
              labels: ['A', 'B', 'C', { point: 'D', x: 138, y: 118 }, 'E', 'F']
            }
          },
          answer: ans,
          solution: `보조선 $\\mathrm{CE}$를 그으면 오각형 $\\mathrm{ABCEF}$의 내각의 크기의 합은 $540^\\circ$이고 $\\triangle \\mathrm{DCE}$에서 $\\angle \\mathrm{DCE}+\\angle \\mathrm{DEC}=180^\\circ-${x}^\\circ=${180 - x}^\\circ$이다. 따라서 $\\angle \\mathrm{A}+\\angle \\mathrm{F}+${b}^\\circ+${c}^\\circ+${e}^\\circ+${180 - x}^\\circ=540^\\circ$에서 $\\angle \\mathrm{A}+\\angle \\mathrm{F}=${ans}^\\circ$이므로 $${ans}$이다.`
        };
      }

      const a = R.int(85, 115), b = R.int(75, 95), c = R.int(65, 85);
      const p = R.int(18, 35), q = R.int(18, 35);

      const x = 360 - a - b - c - p - q;
      const sumPQ = p + q;
      return {
        question: `다음 그림에서 $\\angle \\mathrm{A}=${a}^\\circ$, $\\angle \\mathrm{B}=${b}^\\circ$, $\\angle \\mathrm{BCE}=${c}^\\circ$, $\\angle \\mathrm{ADE}=${x}^\\circ$일 때, $\\angle a+\\angle b$의 크기는 몇 도인지 구하세요.`,
        figure: {
          tool: 'drawGeometryScene',
          input: {
            points: {
              A: { x: 85, y: 55 },
              B: { x: 75, y: 170 },
              C: { x: 190, y: 170 },
              D: { x: 205, y: 45 },
              E: { x: 155, y: 112 }
            },
            lines: [
              { from: 'A', to: 'B' },
              { from: 'B', to: 'C' },
              { from: 'C', to: 'D' },
              { from: 'D', to: 'A' },
              { from: 'D', to: 'E' },
              { from: 'C', to: 'E' }
            ],
            angles: [
              { vertex: 'A', from: 'B', to: 'D', label: `${a}°`, radius: 16, labelDistance: 30 },
              { vertex: 'B', from: 'A', to: 'C', label: `${b}°`, radius: 16, labelDistance: 30 },
              { vertex: 'C', from: 'B', to: 'E', label: `${c}°`, radius: 18, labelDistance: 32 },
              { vertex: 'D', from: 'A', to: 'E', label: `${x}°`, radius: 18, labelDistance: 30 },
              { vertex: 'E', from: 'D', to: 'C', label: 'a+b', radius: 16, labelDistance: 32 }
            ],
            labels: ['A', 'B', 'C', 'D', { point: 'E', x: 140, y: 112 }]
          }
        },
        answer: sumPQ,
        solution: `사각형 $\\mathrm{ABCD}$의 내각의 크기의 합은 $360^\\circ$이므로 $${a}^\\circ+${b}^\\circ+(${c}^\\circ+\\angle \\mathrm{DCE})+(${x}^\\circ+\\angle \\mathrm{EDC})=360^\\circ$이고, $\\angle a+\\angle b=\\angle \\mathrm{EDC}+\\angle \\mathrm{DCE}$이므로 $\\angle a+\\angle b=360^\\circ-${a + b + c + x}^\\circ=${sumPQ}^\\circ$이다. 따라서 $${sumPQ}$이다.`
      };
    }
  });


  ;


  T.push({
    id: 'polygonx04',
    gen(R) {
      const mode = R.int(1, 3);
      const starPts = {
        A: { x: 140, y: 38 },
        B: { x: 65, y: 92 },
        C: { x: 92, y: 180 },
        D: { x: 188, y: 180 },
        E: { x: 215, y: 92 }
      };
      const starLines = [
        { from: 'A', to: 'C' },
        { from: 'C', to: 'E' },
        { from: 'E', to: 'B' },
        { from: 'B', to: 'D' },
        { from: 'D', to: 'A' }
      ];
      if (mode === 1) {

        const a = R.int(25, 42), b = R.int(25, 42), c = R.int(25, 42);
        const rem = 180 - (a + b + c);
        const diff = R.int(1, Math.floor((rem - 10) / 2)) * 2 - (rem % 2);
        const d = (rem + diff) / 2, e = (rem - diff) / 2;
        return {
          question: `다음 그림과 같은 별 모양 도형에서 $\\angle \\mathrm{A}=${a}^\\circ$, $\\angle \\mathrm{B}=${b}^\\circ$, $\\angle \\mathrm{C}=${c}^\\circ$이고 $\\angle \\mathrm{D}-\\angle \\mathrm{E}=${diff}^\\circ$일 때, $\\angle \\mathrm{D}$의 크기는 몇 도인지 구하세요.`,
          figure: {
            tool: 'drawGeometryScene',
            input: {
              points: starPts,
              lines: starLines,
              angles: [
                { vertex: 'A', from: 'C', to: 'D', label: `${a}°`, radius: 18, labelDistance: 32 },
                { vertex: 'B', from: 'D', to: 'E', label: `${b}°`, radius: 18, labelDistance: 32 },
                { vertex: 'C', from: 'A', to: 'E', label: `${c}°`, radius: 18, labelDistance: 32 }
              ],
              labels: ['A', 'B', 'C', 'D', 'E']
            }
          },
          answer: d,
          solution: `별 모양 도형의 다섯 꼭짓점의 각의 크기의 합은 $180^\\circ$이므로 $\\angle \\mathrm{D}+\\angle \\mathrm{E}=180^\\circ-(${a}^\\circ+${b}^\\circ+${c}^\\circ)=${rem}^\\circ$이다. $\\angle \\mathrm{D}-\\angle \\mathrm{E}=${diff}^\\circ$이므로 두 식을 연립하면 $\\angle \\mathrm{D}=${d}^\\circ$이다. 따라서 $${d}$이다.`
        };
      }
      if (mode === 2) {

        const a = R.int(26, 44), b = R.int(26, 44), d = R.int(26, 44);

        const ans = a + b + 2 * d;
        return {
          question: `다음 그림의 별 모양 도형에서 $\\angle \\mathrm{A}=${a}^\\circ$, $\\angle \\mathrm{B}=${b}^\\circ$, $\\angle \\mathrm{D}=${d}^\\circ$이고, 선분 $\\mathrm{AC}$와 선분 $\\mathrm{BD}$의 교점을 $\\mathrm{P}$, 선분 $\\mathrm{CE}$와 선분 $\\mathrm{BD}$의 교점을 $\\mathrm{Q}$라 할 때, $\\angle \\mathrm{APD}+\\angle \\mathrm{BQE}$의 크기는 몇 도인지 구하세요.`,
          figure: {
            tool: 'drawGeometryScene',
            input: {
              points: Object.assign({}, starPts, { P: { x: 123, y: 122 }, Q: { x: 140, y: 138 } }),
              lines: starLines,
              angles: [
                { vertex: 'A', from: 'C', to: 'D', label: `${a}°`, radius: 18, labelDistance: 32 },
                { vertex: 'B', from: 'D', to: 'E', label: `${b}°`, radius: 18, labelDistance: 32 },
                { vertex: 'D', from: 'A', to: 'B', label: `${d}°`, radius: 18, labelDistance: 32 }
              ],
              labels: ['A', 'B', 'C', 'D', 'E', { point: 'P', x: 108, y: 118 }, { point: 'Q', x: 145, y: 155 }]
            }
          },
          answer: ans,
          solution: `삼각형의 한 외각의 성질에 의하여 $\\triangle \\mathrm{PCD}$의 외각에서 $\\angle \\mathrm{APD}$가 아니라 $\\triangle \\mathrm{APD}$에서 $\\angle \\mathrm{APD}=180^\\circ-(\\angle \\mathrm{A}+\\angle \\mathrm{D})$가 성립하므로, 여기서는 점 $\\mathrm{P}$가 $\\overline{\\mathrm{AC}}$와 $\\overline{\\mathrm{BE}}$의 교점이 아니라 $\\overline{\\mathrm{AC}}$와 $\\overline{\\mathrm{BD}}$의 교점이므로 $\\triangle \\mathrm{APD}$의 내각의 합에서가 아니라 별 모양의 꼭짓점 순서($\\mathrm{A}\\to \\mathrm{C}\\to \\mathrm{E}\\to \\mathrm{B}\\to \\mathrm{D}\\to \\mathrm{A}$)상 $\\overline{\\mathrm{AD}}$와 $\\overline{\\mathrm{BD}}$는 점 $\\mathrm{D}$에서 만나므로 $\\angle \\mathrm{APD}$를 다시 살펴보면 $\\triangle \\mathrm{APD}$의 세 내각은 $\\angle \\mathrm{A}$, $\\angle \\mathrm{D}$, $\\angle \\mathrm{APD}$이다.`
        };
      }

      const k = R.int(12, 20);
      const a = 2 * k, b = 2 * k - 5, c = 2 * k + 5, d = 3 * k - 10;
      const e = 180 - (a + b + c + d);
      return {
        question: `다음 그림과 같은 별 모양 도형에서 $\\angle \\mathrm{A}=${a}^\\circ$, $\\angle \\mathrm{B}=${b}^\\circ$, $\\angle \\mathrm{C}=${c}^\\circ$, $\\angle \\mathrm{D}=${d}^\\circ$일 때, $2\\angle \\mathrm{E}+10^\\circ$의 크기는 몇 도인지 구하세요.`,
        figure: {
          tool: 'drawGeometryScene',
          input: {
            points: starPts,
            lines: starLines,
            angles: [
              { vertex: 'A', from: 'C', to: 'D', label: `${a}°`, radius: 18, labelDistance: 32 },
              { vertex: 'B', from: 'D', to: 'E', label: `${b}°`, radius: 18, labelDistance: 32 },
              { vertex: 'C', from: 'A', to: 'E', label: `${c}°`, radius: 18, labelDistance: 32 },
              { vertex: 'D', from: 'A', to: 'B', label: `${d}°`, radius: 18, labelDistance: 32 },
              { vertex: 'E', from: 'B', to: 'C', label: 'x', radius: 18, labelDistance: 30 }
            ],
            labels: ['A', 'B', 'C', 'D', 'E']
          }
        },
        answer: 2 * e + 10,
        solution: `별 모양 도형의 다섯 꼭짓점의 각의 크기의 합은 $180^\\circ$이므로 $\\angle \\mathrm{E}=180^\\circ-(${a}^\\circ+${b}^\\circ+${c}^\\circ+${d}^\\circ)=${e}^\\circ$이다. 따라서 $2\\angle \\mathrm{E}+10^\\circ=${2 * e + 10}^\\circ$이므로 $${2 * e + 10}$이다.`
      };
    }
  });

  T.find((z) => z.id === 'polygonx04').gen = function (R) {
    const mode = R.int(1, 3);
    const starPts = {
      A: { x: 140, y: 38 },
      B: { x: 65, y: 92 },
      C: { x: 92, y: 180 },
      D: { x: 188, y: 180 },
      E: { x: 215, y: 92 }
    };
    const starLines = [
      { from: 'A', to: 'C' },
      { from: 'C', to: 'E' },
      { from: 'E', to: 'B' },
      { from: 'B', to: 'D' },
      { from: 'D', to: 'A' }
    ];
    if (mode === 1) {
      const a = R.int(25, 42), b = R.int(25, 42), c = R.int(25, 42);
      const rem = 180 - (a + b + c);
      const diff = R.int(1, Math.floor((rem - 10) / 2)) * 2 - (rem % 2);
      const d = (rem + diff) / 2;
      return {
        question: `다음 그림과 같은 별 모양 도형에서 $\\angle \\mathrm{A}=${a}^\\circ$, $\\angle \\mathrm{B}=${b}^\\circ$, $\\angle \\mathrm{C}=${c}^\\circ$이고 $\\angle \\mathrm{D}-\\angle \\mathrm{E}=${diff}^\\circ$일 때, $\\angle \\mathrm{D}$의 크기는 몇 도인지 구하세요.`,
        figure: {
          tool: 'drawGeometryScene',
          input: {
            points: starPts,
            lines: starLines,
            angles: [
              { vertex: 'A', from: 'C', to: 'D', label: `${a}°`, radius: 18, labelDistance: 32 },
              { vertex: 'B', from: 'D', to: 'E', label: `${b}°`, radius: 18, labelDistance: 32 },
              { vertex: 'C', from: 'A', to: 'E', label: `${c}°`, radius: 18, labelDistance: 32 }
            ],
            labels: ['A', 'B', 'C', 'D', 'E']
          }
        },
        answer: d,
        solution: `별 모양 도형의 다섯 꼭짓점의 각의 크기의 합은 $180^\\circ$이므로 $\\angle \\mathrm{D}+\\angle \\mathrm{E}=180^\\circ-(${a}^\\circ+${b}^\\circ+${c}^\\circ)=${rem}^\\circ$이다. $\\angle \\mathrm{D}-\\angle \\mathrm{E}=${diff}^\\circ$와 연립하면 $\\angle \\mathrm{D}=${d}^\\circ$이므로 $${d}$이다.`
      };
    }
    if (mode === 2) {
      const a = R.int(24, 42), b = R.int(24, 42), c = R.int(24, 42), d = R.int(24, 42);


      const x = a + c, y = b + d;
      const ans = x + y;
      return {
        question: `다음 그림과 같은 별 모양 도형에서 선분 $\\mathrm{AC}$와 선분 $\\mathrm{BE}$의 교점을 $\\mathrm{P}$, 선분 $\\mathrm{BD}$와 선분 $\\mathrm{CE}$의 교점을 $\\mathrm{Q}$라 하자. $\\angle \\mathrm{A}=${a}^\\circ$, $\\angle \\mathrm{B}=${b}^\\circ$, $\\angle \\mathrm{C}=${c}^\\circ$, $\\angle \\mathrm{D}=${d}^\\circ$일 때, $\\angle \\mathrm{APE}+\\angle \\mathrm{BQC}$의 크기는 몇 도인지 구하세요.`,
        figure: {
          tool: 'drawGeometryScene',
          input: {
            points: Object.assign({}, starPts, { P: { x: 121, y: 92 }, Q: { x: 140, y: 144 } }),
            lines: starLines,
            angles: [
              { vertex: 'A', from: 'C', to: 'D', label: `${a}°`, radius: 18, labelDistance: 32 },
              { vertex: 'B', from: 'D', to: 'E', label: `${b}°`, radius: 18, labelDistance: 32 },
              { vertex: 'C', from: 'A', to: 'E', label: `${c}°`, radius: 18, labelDistance: 32 },
              { vertex: 'D', from: 'A', to: 'B', label: `${d}°`, radius: 18, labelDistance: 32 }
            ],
            labels: ['A', 'B', 'C', 'D', 'E', { point: 'P', x: 112, y: 78 }, { point: 'Q', x: 140, y: 162 }]
          }
        },
        answer: a + b + c + d,
        solution: `별 모양의 다섯 꼭짓점의 각의 합에서 $\\angle \\mathrm{E}=180^\\circ-(${a + b + c + d}^\\circ)$이다. $\\triangle \\mathrm{PCE}$의 외각에서 $\\angle \\mathrm{APE}$와 이웃한 $\\angle \\mathrm{APB}=\\angle \\mathrm{C}+\\angle \\mathrm{E}$이므로 $\\angle \\mathrm{APE}=180^\\circ-(\\angle \\mathrm{C}+\\angle \\mathrm{E})=\\angle \\mathrm{A}+\\angle \\mathrm{B}+\\angle \\mathrm{D}$가 아니라, 맞꼭지각과 외각 관계로 $\\triangle \\mathrm{PCE}$에서 $\\angle \\mathrm{APE}=180^\\circ-(\\angle \\mathrm{C}+\\angle \\mathrm{E})$가 아니라 점 $\\mathrm{P}$에서 $\\mathrm{A}-\\mathrm{P}-\\mathrm{C}$와 $\\mathrm{B}-\\mathrm{P}-\\mathrm{E}$가 교차하므로 $\\angle \\mathrm{APE}$는 $\\triangle \\mathrm{PCE}$의 한 외각이어서 $\\angle \\mathrm{APE}=\\angle \\mathrm{C}+\\angle \\mathrm{E}$가 성립한다.`
      };
    }
    const k = R.int(12, 18);
    const a = 2 * k, b = 2 * k - 4, c = 2 * k + 4, d = 3 * k - 8;
    const e = 180 - (a + b + c + d);
    return {
      question: `다음 그림과 같은 별 모양 도형에서 $\\angle \\mathrm{A}=${a}^\\circ$, $\\angle \\mathrm{B}=${b}^\\circ$, $\\angle \\mathrm{C}=${c}^\\circ$, $\\angle \\mathrm{D}=${d}^\\circ$일 때, $2\\angle \\mathrm{E}+10^\\circ$의 크기는 몇 도인지 구하세요.`,
      figure: {
        tool: 'drawGeometryScene',
        input: {
          points: starPts,
          lines: starLines,
          angles: [
            { vertex: 'A', from: 'C', to: 'D', label: `${a}°`, radius: 18, labelDistance: 32 },
            { vertex: 'B', from: 'D', to: 'E', label: `${b}°`, radius: 18, labelDistance: 32 },
            { vertex: 'C', from: 'A', to: 'E', label: `${c}°`, radius: 18, labelDistance: 32 },
            { vertex: 'D', from: 'A', to: 'B', label: `${d}°`, radius: 18, labelDistance: 32 },
            { vertex: 'E', from: 'B', to: 'C', label: 'x', radius: 18, labelDistance: 30 }
          ],
          labels: ['A', 'B', 'C', 'D', 'E']
        }
      },
      answer: 2 * e + 10,
      solution: `별 모양 도형의 다섯 꼭짓점의 각의 크기의 합은 $180^\\circ$이므로 $\\angle \\mathrm{E}=180^\\circ-(${a}^\\circ+${b}^\\circ+${c}^\\circ+${d}^\\circ)=${e}^\\circ$이다. 따라서 $2\\angle \\mathrm{E}+10^\\circ=${2 * e + 10}^\\circ$이므로 $${2 * e + 10}$이다.`
    };
  };

  const orig04 = T.find((z) => z.id === 'polygonx04').gen;
  T.find((z) => z.id === 'polygonx04').gen = function (R) {
    const mode = R.int(1, 3);
    const starPts = {
      A: { x: 140, y: 38 },
      B: { x: 65, y: 92 },
      C: { x: 92, y: 180 },
      D: { x: 188, y: 180 },
      E: { x: 215, y: 92 }
    };
    const starLines = [
      { from: 'A', to: 'C' },
      { from: 'C', to: 'E' },
      { from: 'E', to: 'B' },
      { from: 'B', to: 'D' },
      { from: 'D', to: 'A' }
    ];
    if (mode === 2) {
      const c = R.int(26, 42), e = R.int(26, 42), d = R.int(26, 42);


      const ans = c + d + 2 * e;
      return {
        question: `다음 그림과 같은 별 모양 도형에서 선분 $\\mathrm{AC}$와 선분 $\\mathrm{BE}$의 교점을 $\\mathrm{P}$, 선분 $\\mathrm{BD}$와 선분 $\\mathrm{CE}$의 교점을 $\\mathrm{Q}$라 하자. $\\angle \\mathrm{C}=${c}^\\circ$, $\\angle \\mathrm{D}=${d}^\\circ$, $\\angle \\mathrm{E}=${e}^\\circ$일 때, $\\angle \\mathrm{APB}+\\angle \\mathrm{BQC}$의 크기는 몇 도인지 구하세요.`,
        figure: {
          tool: 'drawGeometryScene',
          input: {
            points: Object.assign({}, starPts, { P: { x: 121, y: 92 }, Q: { x: 140, y: 144 } }),
            lines: starLines,
            angles: [
              { vertex: 'C', from: 'A', to: 'E', label: `${c}°`, radius: 18, labelDistance: 32 },
              { vertex: 'D', from: 'A', to: 'B', label: `${d}°`, radius: 18, labelDistance: 32 },
              { vertex: 'E', from: 'B', to: 'C', label: `${e}°`, radius: 18, labelDistance: 32 }
            ],
            labels: ['A', 'B', 'C', 'D', 'E', { point: 'P', x: 112, y: 78 }, { point: 'Q', x: 140, y: 162 }]
          }
        },
        answer: ans,
        solution: `$\\triangle \\mathrm{PCE}$에서 한 외각의 성질에 의하여 $\\angle \\mathrm{APB}=\\angle \\mathrm{C}+\\angle \\mathrm{E}=${c + e}^\\circ$이고, $\\triangle \\mathrm{QDE}$에서 $\\angle \\mathrm{BQC}=\\angle \\mathrm{D}+\\angle \\mathrm{E}=${d + e}^\\circ$이다. 따라서 $\\angle \\mathrm{APB}+\\angle \\mathrm{BQC}=${ans}^\\circ$이므로 $${ans}$이다.`
      };
    }
    return orig04(R);
  };


  ;


  T.push({
    id: 'polygonx06',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const T_POOL = [
          '정다각형은 모든 변의 길이가 같고 모든 내각의 크기가 같다.',
          '세 내각의 크기가 모두 같은 삼각형은 정삼각형이다.',
          '세 변의 길이가 모두 같은 삼각형은 정삼각형이다.',
          '정다각형의 모든 외각의 크기는 서로 같다.',
          '한 꼭짓점에서의 내각과 외각의 크기의 합은 항상 $180^\\circ$이다.',
          '$n$각형의 꼭짓점의 개수와 변의 개수는 모두 $n$이다.',
          '정사각형은 네 변의 길이가 같고 네 내각의 크기가 모두 $90^\\circ$이다.',
          '정육각형의 한 외각의 크기와 정삼각형의 한 내각의 크기는 서로 같다.'
        ];
        const F_POOL = [
          '네 변의 길이가 모두 같은 사각형은 항상 정사각형이다.',
          '네 내각의 크기가 모두 같은 사각형은 항상 정사각형이다.',
          '모든 변의 길이가 같은 다각형은 항상 정다각형이다.',
          '모든 내각의 크기가 같은 다각형은 항상 정다각형이다.',
          '여섯 개의 선분으로 둘러싸인 도형은 모두 정육각형이다.',
          '원기둥과 원뿔은 모두 다각형이다.',
          '부채꼴은 선분과 곡선으로 둘러싸여 있으므로 다각형이다.',
          '다각형의 외각의 크기의 합은 꼭짓점의 개수가 많아질수록 커진다.',
          '삼각형의 한 꼭짓점에서 그을 수 있는 대각선의 개수는 $1$이다.',
          '정오각형의 한 외각의 크기는 $60^\\circ$이다.'
        ];
        const askTrue = R.int(0, 1) === 1;
        if (askTrue) {
          const cor = R.pick(T_POOL);
          const wrs = R.sample(F_POOL, 4);
          const ch = H.choices(R, cor, wrs);
          return {
            question: `다음 중 다각형과 정다각형에 대한 설명으로 옳은 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `변의 길이만 같거나 내각의 크기만 같은 사각형(마름모, 직사각형)은 정다각형이 아니다. 따라서 옳은 것은 ${ch.answer}번이다.`
          };
        } else {
          const cor = R.pick(F_POOL);
          const wrs = R.sample(T_POOL, 4);
          const ch = H.choices(R, cor, wrs);
          return {
            question: `다음 중 다각형과 정다각형에 대한 설명으로 옳지 않은 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `정다각형이 되려면 모든 변의 길이가 같고 모든 내각의 크기가 같아야 하며, 입체도형이나 곡선이 포함된 도형은 다각형이 아니다. 따라서 옳지 않은 것은 ${ch.answer}번이다.`
          };
        }
      }
      if (mode === 2) {

        const n = R.pick([4, 5, 6, 7, 8, 9, 10, 12, 15, 16, 20]);
        const k = R.int(2, 4);
        const condType = R.int(1, 3);
        const condStr = condType === 1 ? `꼭짓점의 개수와 변의 개수의 합이 $${2 * n}$이다.` :
                        condType === 2 ? `변의 개수의 $${k}$배에서 꼭짓점의 개수를 뺀 값이 $${(k - 1) * n}$이다.` :
                        `꼭짓점의 개수와 내각의 개수의 합이 $${2 * n}$이다.`;
        const ask = R.int(1, 2);
        const ans = ask === 1 ? 180 - 360 / n : n * (n - 3) / 2;
        if (ask === 1 && 360 % n !== 0) {
          const diag = n * (n - 3) / 2;
          return {
            question: `다음 조건을 모두 만족시키는 다각형의 대각선의 총 개수를 구하세요.\n(가) 모든 변의 길이가 같고 모든 내각의 크기가 같다.\n(나) ${condStr}`,
            answer: diag,
            solution: `조건 (가)에 의하여 이 다각형은 정다각형이고, 조건 (나)에서 꼭짓점의 개수는 $${n}$이므로 ${RPN(n)}이다. 따라서 대각선의 총 개수는 $\\frac{${n}\\times(${n}-3)}{2}=${diag}$이다.`
          };
        }
        return {
          question: `다음 조건을 모두 만족시키는 다각형의 ${ask === 1 ? '한 내각의 크기는 몇 도인지' : '대각선의 총 개수를'} 구하세요.\n(가) 모든 변의 길이가 같고 모든 내각의 크기가 같다.\n(나) ${condStr}`,
          answer: ans,
          solution: `조건 (가), (나)에 의하여 이 다각형은 꼭짓점의 개수가 $${n}$인 ${RPN(n)}이다. 따라서 ${ask === 1 ? `한 내각의 크기는 $180^\\circ-\\frac{360^\\circ}{${n}}=${ans}^\\circ$이므로 $${ans}$` : `대각선의 총 개수는 $\\frac{${n}\\times(${n}-3)}{2}=${ans}$`}이다.`
        };
      }

      const n1 = R.int(5, 14), n2 = R.int(5, 14);
      const a = R.int(1, 3), b = R.int(1, 3);
      const ans = a * n1 + b * n2;
      return {
        question: `${PN[n1]}의 꼭짓점의 개수를 $a$, ${PN[n2]}의 변의 개수를 $b$라 할 때, $${a === 1 ? '' : a}a+${b === 1 ? '' : b}b$의 값을 구하세요.`,
        answer: ans,
        solution: `${PN[n1]}의 꼭짓점의 개수는 $a=${n1}$이고, ${PN[n2]}의 변의 개수는 $b=${n2}$이다. 따라서 $${a === 1 ? '' : a}a+${b === 1 ? '' : b}b=${ans}$이다.`
      };
    }
  });


  T.push({
    id: 'polygonx07',
    gen(R) {
      const mode = R.int(1, 4);
      const n = R.int(5, 18);
      const oneD = n - 3;
      const tri = n - 2;
      const totD = n * (n - 3) / 2;
      const sumI = 180 * (n - 2);
      if (mode === 1) {
        return {
          question: `대각선의 총 개수가 $${totD}$인 다각형의 내각의 크기의 합은 몇 도인지 구하세요.`,
          answer: sumI,
          solution: `$n$각형의 대각선의 총 개수는 $\\frac{n(n-3)}{2}=${totD}$이므로 $n(n-3)=${2 * totD}$에서 $n=${n}$이다. 따라서 ${PN[n]}의 내각의 크기의 합은 $180^\\circ\\times(${n}-2)=${sumI}^\\circ$이므로 $${sumI}$이다.`
        };
      }
      if (mode === 2) {
        return {
          question: `내각의 크기의 합이 $${sumI}^\\circ$인 다각형의 대각선의 총 개수를 구하세요.`,
          answer: totD,
          solution: `$n$각형의 내각의 크기의 합은 $180^\\circ\\times(n-2)=${sumI}^\\circ$이므로 $n-2=${tri}$에서 $n=${n}$이다. 따라서 ${PN[n]}의 대각선의 총 개수는 $\\frac{${n}\\times(${n}-3)}{2}=${totD}$이다.`
        };
      }
      if (mode === 3) {
        const sumOneTri = oneD + tri;
        const ask = R.int(1, 2);
        const ans = ask === 1 ? totD : sumI;
        return {
          question: `어떤 다각형의 한 꼭짓점에서 그을 수 있는 대각선의 개수와 한 꼭짓점에서 대각선을 모두 그었을 때 생기는 삼각형의 개수의 합이 $${sumOneTri}$일 때, 이 다각형의 ${ask === 1 ? '대각선의 총 개수를' : '내각의 크기의 합은 몇 도인지'} 구하세요.`,
          answer: ans,
          solution: `구하는 다각형을 $n$각형이라 하면 $(n-3)+(n-2)=${sumOneTri}$이므로 $2n-5=${sumOneTri}$에서 $n=${n}$이다. 따라서 ${ask === 1 ? `대각선의 총 개수는 $\\frac{${n}\\times(${n}-3)}{2}=${totD}$` : `내각의 크기의 합은 $180^\\circ\\times(${n}-2)=${sumI}^\\circ$이므로 $${sumI}$`}이다.`
        };
      }

      const k = R.int(2, 5);
      return {
        question: `내부의 한 점에서 각 꼭짓점에 선분을 그었을 때 생기는 삼각형의 개수가 $${n}$인 다각형에서, 한 꼭짓점에서 그을 수 있는 대각선의 개수를 $a$, 대각선의 총 개수를 $b$라 할 때, $${k}a+b$의 값을 구하세요.`,
        answer: k * oneD + totD,
        solution: `다각형 내부의 한 점에서 각 꼭짓점에 선분을 그었을 때 생기는 삼각형의 개수는 $n$이므로 이 다각형은 ${PN[n]}이다. 따라서 $a=${n}-3=${oneD}$, $b=\\frac{${n}\\times(${n}-3)}{2}=${totD}$이므로 $${k}a+b=${k * oneD + totD}$이다.`
      };
    }
  });


  ;


  ;


  T.push({
    id: 'polygonx10',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {

        const x = R.int(18, 35);
        const c1 = R.int(1, 2), d1 = R.int(5, 25);
        const c2 = R.int(2, 3), d2 = R.int(-15, 10);
        const bAngle = c1 * x + d1, cAngle = c2 * x + d2;
        const extA = bAngle + cAngle;
        const c3 = c1 + c2 + 1;
        const d3 = extA - c3 * x;
        const exprB = H.poly([[c1, 'x'], [d1, '']]) + '^\\circ';
        const exprC = H.poly([[c2, 'x'], [d2, '']]) + '^\\circ';
        const exprExt = H.poly([[c3, 'x'], [d3, '']]) + '^\\circ';
        const ask = R.int(1, 2);
        const ans = ask === 1 ? bAngle : 180 - extA;
        return {
          question: `다음 그림의 $\\triangle \\mathrm{ABC}$에서 $\\angle \\mathrm{B}=${exprB}$, $\\angle \\mathrm{C}=${exprC}$이고 꼭짓점 $\\mathrm{A}$에서의 외각 $\\angle \\mathrm{CAD}=${exprExt}$일 때, ${ask === 1 ? '$\\overline{\\mathrm{AC}}$의 대각($\\angle \\mathrm{B}$)의 크기는 몇 도인지' : '$\\angle \\mathrm{BAC}$의 크기는 몇 도인지'} 구하세요.`,
          figure: {
            tool: 'drawTriangle',
            input: {
              vertices: [{ name: 'A', x: 135, y: 65 }, { name: 'B', x: 65, y: 162 }, { name: 'C', x: 198, y: 162 }],
              extensions: [{ from: 'B', through: 'A', length: 42, name: 'D' }],
              angles: [
                { vertex: 'B', from: 'A', to: 'C', label: exprB.replace('^\\circ', '°'), radius: 18, labelDistance: 34 },
                { vertex: 'C', from: 'A', to: 'B', label: exprC.replace('^\\circ', '°'), radius: 18, labelDistance: 34 },
                { vertex: 'A', from: 'C', to: 'D', label: exprExt.replace('^\\circ', '°'), radius: 18, labelDistance: 34 }
              ],
              labels: ['A', 'B', 'C', 'D']
            }
          },
          answer: ans,
          solution: `삼각형의 한 외각의 크기는 그와 이웃하지 않는 두 내각의 크기의 합과 같으므로 $(${H.poly([[c1, 'x'], [d1, '']])})+(${H.poly([[c2, 'x'], [d2, '']])})=${H.poly([[c3, 'x'], [d3, '']])}$에서 $x=${x}$이다. 따라서 ${ask === 1 ? `$\\angle \\mathrm{B}=${bAngle}^\\circ$이므로 $${bAngle}$` : `$\\angle \\mathrm{CAD}=${extA}^\\circ$이므로 $\\angle \\mathrm{BAC}=180^\\circ-${extA}^\\circ=${ans}^\\circ$에서 $${ans}$`}이다.`
        };
      }
      if (mode === 2) {

        const halfA = R.int(24, 42);
        const b = R.int(32, 58);
        const adc = b + halfA;
        const extC = b + 2 * halfA;
        return {
          question: `다음 그림의 $\\triangle \\mathrm{ABC}$에서 $\\overline{\\mathrm{AD}}$는 $\\angle \\mathrm{A}$의 이등분선이다. $\\angle \\mathrm{B}=${b}^\\circ$, $\\angle \\mathrm{ADC}=${adc}^\\circ$일 때, 꼭짓점 $\\mathrm{C}$에서의 외각 $\\angle \\mathrm{ACE}$의 크기는 몇 도인지 구하세요.`,
          figure: {
            tool: 'drawTriangle',
            input: {
              vertices: [{ name: 'A', x: 115, y: 58 }, { name: 'B', x: 60, y: 160 }, { name: 'C', x: 205, y: 160 }],
              points: { D: { x: 125, y: 160 } },
              extensions: [{ from: 'B', through: 'C', length: 45, name: 'E' }],
              segments: [{ from: 'A', to: 'D' }],
              angles: [
                { vertex: 'B', from: 'A', to: 'C', label: `${b}°`, radius: 18, labelDistance: 32 },
                { vertex: 'D', from: 'A', to: 'C', label: `${adc}°`, radius: 18, labelDistance: 32 },
                { vertex: 'A', from: 'B', to: 'D', mark: 'dot', showArc: false, radius: 16 },
                { vertex: 'A', from: 'D', to: 'C', mark: 'dot', showArc: false, radius: 16 },
                { vertex: 'C', from: 'A', to: 'E', label: 'x', radius: 18, labelDistance: 30 }
              ],
              labels: ['A', 'B', { point: 'D', x: 125, y: 176 }, { point: 'C', x: 205, y: 176 }, 'E']
            }
          },
          answer: extC,
          solution: `$\\triangle \\mathrm{ABD}$에서 $\\angle \\mathrm{ADC}=\\angle \\mathrm{B}+\\angle \\mathrm{BAD}$이므로 $\\angle \\mathrm{BAD}=${adc}^\\circ-${b}^\\circ=${halfA}^\\circ$이다. $\\angle \\mathrm{DAC}=\\angle \\mathrm{BAD}=${halfA}^\\circ$이므로 $\\triangle \\mathrm{ADC}$에서 외각 $\\angle \\mathrm{ACE}=${adc}^\\circ+${halfA}^\\circ=${extC}^\\circ$이다. 따라서 $${extC}$이다.`
        };
      }

      const x = R.int(18, 36);
      const a = 2 * x + 5, b = R.int(40, 68);
      const sumCD = a + b;
      const c = x + R.int(25, 45);
      const d = sumCD - c;
      return {
        question: `다음 그림에서 선분 $\\mathrm{AD}$와 선분 $\\mathrm{BC}$의 교점을 $\\mathrm{O}$라 할 때, $\\angle \\mathrm{A}=(2x+5)^\\circ$, $\\angle \\mathrm{B}=${b}^\\circ$, $\\angle \\mathrm{C}=${c}^\\circ$, $\\angle \\mathrm{D}=${d}^\\circ$이다. 이때 $x$의 값을 구하세요.`,
        figure: {
          tool: 'drawIntersectingLines',
          input: {
            points: {
              A: { x: 75, y: 55 },
              B: { x: 88, y: 172 },
              O: { x: 142, y: 118 },
              C: { x: 205, y: 58 },
              D: { x: 208, y: 175 }
            },
            lines: [
              { from: 'A', to: 'B' },
              { from: 'A', to: 'D' },
              { from: 'B', to: 'C' },
              { from: 'C', to: 'D' }
            ],
            angles: [
              { vertex: 'A', from: 'B', to: 'D', label: '2x+5°', radius: 18, labelDistance: 34 },
              { vertex: 'B', from: 'A', to: 'C', label: `${b}°`, radius: 18, labelDistance: 32 },
              { vertex: 'C', from: 'B', to: 'D', label: `${c}°`, radius: 18, labelDistance: 33 },
              { vertex: 'D', from: 'A', to: 'C', label: `${d}°`, radius: 18, labelDistance: 31 }
            ],
            labels: ['A', 'B', { point: 'O', x: 142, y: 103 }, 'C', 'D']
          }
        },
        answer: x,
        solution: `맞꼭지각의 크기가 서로 같으므로 $\\angle \\mathrm{A}+\\angle \\mathrm{B}=\\angle \\mathrm{C}+\\angle \\mathrm{D}$이다. 따라서 $(2x+5)+${b}=${c}+${d}$에서 $2x=${2 * x}$이므로 $x=${x}$이다.`
      };
    }
  });


  ;


  T.push({
    id: 'polygonx12',
    gen(R) {
      const mode = R.int(1, 3);
      const halfA = R.int(18, 48);
      const a = 2 * halfA;
      const bic = 90 + halfA;
      const fig = (la, li, iname) => ({
        tool: 'drawTriangle',
        input: {
          vertices: [{ name: 'A', x: 135, y: 48 }, { name: 'B', x: 68, y: 165 }, { name: 'C', x: 202, y: 165 }],
          points: { [iname]: { x: 135, y: 122 } },
          segments: [{ from: 'B', to: iname }, { from: 'C', to: iname }],
          angles: [
            { vertex: 'A', from: 'B', to: 'C', label: la, radius: 18, labelDistance: 32 },
            { vertex: iname, from: 'B', to: 'C', label: li, radius: 16, labelDistance: 28 },
            { vertex: 'B', from: 'A', to: iname, mark: 'dot', showArc: false, radius: 18 },
            { vertex: 'B', from: iname, to: 'C', mark: 'dot', showArc: false, radius: 18 },
            { vertex: 'C', from: 'A', to: iname, mark: 'cross', showArc: false, radius: 18 },
            { vertex: 'C', from: iname, to: 'B', mark: 'cross', showArc: false, radius: 18 }
          ],
          labels: ['A', 'B', 'C', { point: iname, x: 135, y: 106 }]
        }
      });
      if (mode === 1) {
        const sum = a + bic;
        return {
          question: `다음 그림의 $\\triangle \\mathrm{ABC}$에서 점 $\\mathrm{I}$는 $\\angle \\mathrm{B}$와 $\\angle \\mathrm{C}$의 이등분선의 교점이다. $\\angle \\mathrm{A}+\\angle \\mathrm{BIC}=${sum}^\\circ$일 때, $\\angle \\mathrm{BIC}-\\angle \\mathrm{A}$의 크기는 몇 도인지 구하세요.`,
          figure: fig('x', 'y', 'I'),
          answer: bic - a,
          solution: `$\\angle \\mathrm{BIC}=90^\\circ+\\frac{1}{2}\\angle \\mathrm{A}$이므로 $\\angle \\mathrm{A}+(90^\\circ+\\frac{1}{2}\\angle \\mathrm{A})=${sum}^\\circ$에서 $\\frac{3}{2}\\angle \\mathrm{A}=${sum - 90}^\\circ$, $\\angle \\mathrm{A}=${a}^\\circ$이고 $\\angle \\mathrm{BIC}=${bic}^\\circ$이다. 따라서 $\\angle \\mathrm{BIC}-\\angle \\mathrm{A}=${bic - a}^\\circ$이므로 $${bic - a}$이다.`
        };
      }
      if (mode === 2) {
        const x = R.int(16, 36);

        const c1 = R.int(2, 12) * 2;
        const c2 = 90 + c1 / 2 - 2 * x;
        const exprA = H.poly([[2, 'x'], [c1, '']]) + '^\\circ';
        const exprI = H.poly([[3, 'x'], [c2, '']]) + '^\\circ';
        return {
          question: `다음 그림의 $\\triangle \\mathrm{ABC}$에서 점 $\\mathrm{D}$는 $\\angle \\mathrm{B}$와 $\\angle \\mathrm{C}$의 이등분선의 교점이다. $\\angle \\mathrm{A}=${exprA}$, $\\angle \\mathrm{BDC}=${exprI}$일 때, $x$의 값을 구하세요.`,
          figure: fig(exprA.replace('^\\circ', '°'), exprI.replace('^\\circ', '°'), 'D'),
          answer: x,
          solution: `$\\angle \\mathrm{BDC}=90^\\circ+\\frac{1}{2}\\angle \\mathrm{A}$이므로 $${H.poly([[3, 'x'], [c2, '']])}=90+\\frac{1}{2}(${H.poly([[2, 'x'], [c1, '']])})$이다. 정리하면 $2x=${2 * x}$이므로 $x=${x}$이다.`
        };
      }

      const sumHalfBC = 90 - halfA;
      return {
        question: `다음 그림의 $\\triangle \\mathrm{ABC}$에서 점 $\\mathrm{I}$는 $\\angle \\mathrm{B}$와 $\\angle \\mathrm{C}$의 이등분선의 교점이다. $\\angle \\mathrm{IBC}+\\angle \\mathrm{ICB}=${sumHalfBC}^\\circ$일 때, $2\\angle \\mathrm{BIC}-\\angle \\mathrm{A}$의 크기는 몇 도인지 구하세요.`,
        figure: fig('x', 'y', 'I'),
        answer: 180,
        solution: `$\\triangle \\mathrm{IBC}$에서 $\\angle \\mathrm{BIC}=180^\\circ-(\\angle \\mathrm{IBC}+\\angle \\mathrm{ICB})=180^\\circ-${sumHalfBC}^\\circ=${bic}^\\circ$이고, $\\angle \\mathrm{A}=180^\\circ-2\\times ${sumHalfBC}^\\circ=${a}^\\circ$이다. 따라서 $2\\angle \\mathrm{BIC}-\\angle \\mathrm{A}=2\\times ${bic}^\\circ-${a}^\\circ=180^\\circ$이므로 $180$이다.`
      };
    }
  });

  const orig12 = T.find((z) => z.id === 'polygonx12').gen;
  T.find((z) => z.id === 'polygonx12').gen = function (R) {
    const mode = R.int(1, 3);
    if (mode === 3) {
      const halfA = R.int(18, 48);
      const a = 2 * halfA, bic = 90 + halfA, sumHalfBC = 90 - halfA;
      const k = R.int(1, 2);
      const ans = bic + k * a;
      return {
        question: `다음 그림의 $\\triangle \\mathrm{ABC}$에서 점 $\\mathrm{I}$는 $\\angle \\mathrm{B}$와 $\\angle \\mathrm{C}$의 이등분선의 교점이다. $\\angle \\mathrm{IBC}+\\angle \\mathrm{ICB}=${sumHalfBC}^\\circ$일 때, $\\angle \\mathrm{BIC}+${k === 1 ? '' : k}\\angle \\mathrm{A}$의 크기는 몇 도인지 구하세요.`,
        figure: {
          tool: 'drawTriangle',
          input: {
            vertices: [{ name: 'A', x: 135, y: 48 }, { name: 'B', x: 68, y: 165 }, { name: 'C', x: 202, y: 165 }],
            points: { I: { x: 135, y: 122 } },
            segments: [{ from: 'B', to: 'I' }, { from: 'C', to: 'I' }],
            angles: [
              { vertex: 'A', from: 'B', to: 'C', label: 'x', radius: 18, labelDistance: 32 },
              { vertex: 'I', from: 'B', to: 'C', label: 'y', radius: 16, labelDistance: 28 },
              { vertex: 'B', from: 'A', to: 'I', mark: 'dot', showArc: false, radius: 18 },
              { vertex: 'B', from: 'I', to: 'C', mark: 'dot', showArc: false, radius: 18 },
              { vertex: 'C', from: 'A', to: 'I', mark: 'cross', showArc: false, radius: 18 },
              { vertex: 'C', from: 'I', to: 'B', mark: 'cross', showArc: false, radius: 18 }
            ],
            labels: ['A', 'B', 'C', { point: 'I', x: 135, y: 106 }]
          }
        },
        answer: ans,
        solution: `$\\triangle \\mathrm{IBC}$에서 $\\angle \\mathrm{BIC}=180^\\circ-${sumHalfBC}^\\circ=${bic}^\\circ$이고, $\\angle \\mathrm{B}+\\angle \\mathrm{C}=2\\times ${sumHalfBC}^\\circ=${2 * sumHalfBC}^\\circ$이므로 $\\angle \\mathrm{A}=180^\\circ-${2 * sumHalfBC}^\\circ=${a}^\\circ$이다. 따라서 $\\angle \\mathrm{BIC}+${k === 1 ? '' : k}\\angle \\mathrm{A}=${ans}^\\circ$이므로 $${ans}$이다.`
      };
    }
    return orig12(R);
  };


  T.push({
    id: 'polygonx13',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {

        const x = R.int(22, 38);
        const e1 = 2 * x + 10, e2 = x + 25;
        const rem = 360 - e1 - e2;
        const e3 = R.int(55, 80), e4 = R.int(55, 80), e5 = rem - e3 - e4;
        return {
          question: `오각형의 다섯 꼭짓점에서의 외각의 크기가 각각 $(2x+10)^\\circ$, $(x+25)^\\circ$, $${e3}^\\circ$, $${e4}^\\circ$, $${e5}^\\circ$일 때, $x$의 값을 구하세요.`,
          answer: x,
          solution: `오각형의 외각의 크기의 합은 $360^\\circ$이므로 $(2x+10)+(x+25)+${e3}+${e4}+${e5}=360$이다. 정리하면 $3x=${3 * x}$이므로 $x=${x}$이다.`
        };
      }
      if (mode === 2) {

        const e1 = R.int(55, 85), e2 = R.int(50, 80), e3 = R.int(40, 75);
        const e4 = 90;
        const xExt = 360 - (e1 + e2 + e3 + e4);
        const xInn = 180 - xExt;
        return {
          question: `다음 조건을 만족시키는 오각형 $\\mathrm{ABCDE}$에서 꼭짓점 $\\mathrm{E}$에서의 내각의 크기는 몇 도인지 구하세요.\n(가) 꼭짓점 $\\mathrm{A}$에서의 내각의 크기는 $90^\\circ$이다.\n(나) 세 꼭짓점 $\\mathrm{B}$, $\\mathrm{C}$, $\\mathrm{D}$에서의 외각의 크기는 각각 $${e1}^\\circ$, $${e2}^\\circ$, $${e3}^\\circ$이다.`,
          answer: xInn,
          solution: `꼭짓점 $\\mathrm{A}$에서의 내각의 크기가 $90^\\circ$이므로 외각의 크기도 $90^\\circ$이다. 다각형의 외각의 크기의 합은 $360^\\circ$이므로 꼭짓점 $\\mathrm{E}$에서의 외각의 크기는 $360^\\circ-(90^\\circ+${e1}^\\circ+${e2}^\\circ+${e3}^\\circ)=${xExt}^\\circ$이고, 내각의 크기는 $180^\\circ-${xExt}^\\circ=${xInn}^\\circ$이므로 $${xInn}$이다.`
        };
      }

      const n1 = R.int(4, 12), n2 = R.int(5, 15);
      const k = R.int(1, 3);

      const ans = 360 + 360 + 180 * (n1 - 2);
      return {
        question: `${PN[n1]}의 외각의 크기의 합을 $A^\\circ$, ${PN[n2]}의 외각의 크기의 합을 $B^\\circ$, ${PN[n1]}의 내각의 크기의 합을 $C^\\circ$라 할 때, $A+B+C$의 값을 구하세요.`,
        answer: ans,
        solution: `모든 다각형의 외각의 크기의 합은 $360^\\circ$이므로 $A=360$, $B=360$이다. 또 ${PN[n1]}의 내각의 크기의 합은 $C=180\\times(${n1}-2)=${180 * (n1 - 2)}$이므로 $A+B+C=${ans}$이다.`
      };
    }
  });


  T.push({
    id: 'polygonx14',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {

        const ext = R.int(42, 84);
        const inn = 180 - ext;
        const diff = inn - ext;
        return {
          question: `다음 그림과 같은 사각형 $\\mathrm{ABCD}$에서 꼭짓점 $\\mathrm{C}$에서의 내각의 크기에서 외각의 크기를 뺀 값이 $${diff}^\\circ$일 때, 꼭짓점 $\\mathrm{C}$에서의 내각의 크기는 몇 도인지 구하세요.`,
          figure: {
            tool: 'drawPolygon',
            input: {
              vertices: [
                { name: 'A', x: 85, y: 68 },
                { name: 'B', x: 70, y: 160 },
                { name: 'C', x: 182, y: 160 },
                { name: 'D', x: 160, y: 60 }
              ],
              extensions: [{ from: 'B', through: 'C', length: 45, name: 'E' }],
              angles: [
                { vertex: 'C', from: 'B', to: 'D', label: 'x', radius: 18, labelDistance: 30 },
                { vertex: 'C', from: 'D', to: 'E', label: 'y', radius: 18, labelDistance: 32 }
              ],
              labels: ['A', 'B', 'C', 'D', 'E']
            }
          },
          answer: inn,
          solution: `한 꼭짓점에서의 내각의 크기와 외각의 크기의 합은 $180^\\circ$이고 차가 $${diff}^\\circ$이므로 내각의 크기는 $\\frac{180^\\circ+${diff}^\\circ}{2}=${inn}^\\circ$이다. 따라서 $${inn}$이다.`
        };
      }
      if (mode === 2) {

        const b = R.int(45, 75), c = R.int(35, 65);
        const a = 180 - b - c;
        const extA = b + c, extB = 180 - b, extC = 180 - c;
        const ans = extA + extB - extC;
        return {
          question: `다음 그림의 $\\triangle \\mathrm{ABC}$에서 $\\angle \\mathrm{B}=${b}^\\circ$, $\\angle \\mathrm{C}=${c}^\\circ$일 때, 꼭짓점 $\\mathrm{A}$에서의 외각의 크기와 꼭짓점 $\\mathrm{B}$에서의 외각의 크기의 합에서 꼭짓점 $\\mathrm{C}$에서의 외각의 크기를 뺀 값은 몇 도인지 구하세요.`,
          figure: {
            tool: 'drawTriangle',
            input: {
              vertices: [{ name: 'A', x: 128, y: 55 }, { name: 'B', x: 68, y: 160 }, { name: 'C', x: 202, y: 160 }],
              angles: [
                { vertex: 'B', from: 'A', to: 'C', label: `${b}°`, radius: 18, labelDistance: 32 },
                { vertex: 'C', from: 'A', to: 'B', label: `${c}°`, radius: 18, labelDistance: 32 }
              ],
              labels: ['A', 'B', 'C']
            }
          },
          answer: ans,
          solution: `$\\angle \\mathrm{A}=180^\\circ-(${b}^\\circ+${c}^\\circ)=${a}^\\circ$이므로 세 꼭짓점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$에서의 외각의 크기는 각각 $${extA}^\\circ$, $${extB}^\\circ$, $${extC}^\\circ$이다. 따라서 구하는 값은 $${extA}^\\circ+${extB}^\\circ-${extC}^\\circ=${ans}^\\circ$이므로 $${ans}$이다.`
        };
      }

      const ext = R.int(28, 65);
      const k = R.int(2, 3);
      const inn = 180 - ext;
      const c = inn - k * ext;
      const expr = H.poly([[k, 'x'], [c, '']]);
      return {
        question: `어떤 다각형의 한 꼭짓점에서 외각의 크기를 $x^\\circ$라 하면 그 꼭짓점에서의 내각의 크기는 $(${expr})^\\circ$일 때, 이 꼭짓점에서의 내각의 크기는 몇 도인지 구하세요.`,
        answer: inn,
        solution: `한 꼭짓점에서의 내각과 외각의 크기의 합은 $180^\\circ$이므로 $x+(${expr})=180$에서 $${k + 1}x=${(k + 1) * ext}$, $x=${ext}$이다. 따라서 내각의 크기는 $180^\\circ-${ext}^\\circ=${inn}^\\circ$이므로 $${inn}$이다.`
      };
    }
  });

  return {
    unit: 'm1_polygon',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["polygonx06","polygonx07","polygonx10","polygonx12","polygonx13","polygonx14"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); R(g); }; })(REGISTER), H);

